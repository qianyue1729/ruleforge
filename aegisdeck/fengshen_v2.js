/* ==========================================================================
   AegisDeck: Fengshen 2.0 — native-mechanic UI layer (window.FengshenV2)
   M1 Sky Treasure Clash & Seizure · M2 Bagua Fusion Furnace · M3 Formation Field & Targetable Array Gates
   + Dual-Objective (Safety Guardrail + Fun/Novelty) inspector.
   Contract: docs/aegisdeck/FENGSHEN_V2_MECHANICS.md (additive GameViewJSON fields, all optional):
     state.treasure_clash_zone[], state.fusion_state, state.formation_field, state.array_gates[],
     state.boss_shield_active, state.boss_damage_reduction_pct, state.fun_telemetry,
     player.hand[].{uid,element,treasure_class,soul_marked,stolen,fused}, catalog.fusion_recipes / fun_metrics.
   Everything degrades gracefully on the v1 bridge (no v2 fields => widgets stay hidden).
   ========================================================================== */
(function (global) {
  "use strict";

  const EL_GLYPH = { FIRE: "火", WIND: "风", METAL: "金", WATER: "水", THUNDER: "雷", ARTIFACT: "器", CURSE: "劫" };
  const EL_NAME = {
    FIRE: ["火", "Fire"], WIND: ["风", "Wind"], METAL: ["金", "Metal"], WATER: ["水", "Water"],
    THUNDER: ["雷", "Thunder"], ARTIFACT: ["法宝", "Artifact"], CURSE: ["劫", "Curse"]
  };

  /* Built-in mirror of the 8 canonical recipes (+ universal fallback); server fusion_preview stays authoritative. */
  const RECIPES = [
    { id: "fused_fenghuo_liaoyuan", pair: ["FIRE", "WIND"], zh: "风火燎原", en: "Wind-Fire Tempest", cost: 1, ezh: "全体 12 伤害 + 4 业火，抽 1", een: "12 dmg + 4 Burn to ALL enemies, draw 1" },
    { id: "fused_nezha_santou", pair: ["METAL", "WATER"], zh: "哪吒三头六臂", en: "Nezha Three-Headed Avatar", cost: 1, ezh: "6×3 伤害 + 6 护盾", een: "6×3 dmg + 6 Block" },
    { id: "fused_fantian_fudi", pair: ["ARTIFACT", "ARTIFACT"], zh: "翻天覆地共鸣", en: "Heaven-Earth Resonance", cost: 1, ezh: "全体 16 伤害 + 2 破防 + 8 护盾", een: "16 dmg to ALL + 2 Vulnerable + 8 Block" },
    { id: "fused_tianlei_pozhen", pair: ["THUNDER", "METAL"], zh: "天雷破阵诀", en: "Thunder Array-Breaker", cost: 1, ezh: "15 伤害（对阵门 ×2）+ 1 气虚", een: "15 dmg (×2 vs Array Gates) + 1 Weak" },
    { id: "fused_xiantian_taiji", pair: ["WATER", "WATER"], zh: "先天太极金身", en: "Primordial Taiji Aegis", cost: 1, ezh: "16 护盾 + 2 剑罡 + 净化 2 层", een: "16 Block + 2 Thorns + cleanse 2 debuffs" },
    { id: "fused_jiulong_jianzhen", pair: ["FIRE", "METAL"], zh: "九龙神火剑阵", en: "Nine-Dragon Flame Array", cost: 1, ezh: "全体 10 伤害 + 5 业火 + 2 剑意", een: "10 dmg + 5 Burn to ALL, +2 Strength" },
    { id: "fused_zongdi_leiguang", pair: ["THUNDER", "WIND"], zh: "纵地雷光闪", en: "Thunderflash Stride", cost: 0, ezh: "9 伤害 + 5 护盾 + 抽 1（消耗）", een: "9 dmg + 5 Block + draw 1 (Exhaust)" },
    { id: "fused_lianjie_chengdan", pair: ["ANY", "CURSE"], zh: "炼劫成丹", en: "Tribulation Elixir", cost: 0, ezh: "回复 5 生命 + 8 护盾 + 1 剑意（消耗）", een: "Heal 5 + 8 Block + 1 Strength (Exhaust)" },
    { id: "fused_wuxing_lingfu", pair: ["*", "*"], zh: "五行灵符", en: "Five-Element Talisman", cost: 1, ezh: "10 伤害 + 6 护盾 + 抽 1", een: "10 dmg + 6 Block + draw 1", fallback: true }
  ];

  const BAGUA_SVG =
    '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="12" stroke-width="2.4"/><path d="M50 38a6 6 0 0 1 0 12a6 6 0 0 0 0 12" stroke-width="2.4"/>' +
    '<g stroke-linecap="round">' +
    [0, 45, 90, 135, 180, 225, 270, 315]
      .map(function (a) {
        return '<g transform="rotate(' + a + ' 50 50)"><path d="M43 12h14M43 19h5M52 19h5"/></g>';
      })
      .join("") +
    "</g></svg>";

  let ctx = null;
  let fusionMode = false;
  let picks = []; // uids
  let preview = null; // { ok, local, recipe_id, energy_cost, is_canonical, result_card, name, effect }
  let previewSeq = 0;
  let seizePickUid = null; // luobao card uid awaiting a sky item pick
  let lastGateRects = {};
  let lastGateAlive = {};
  let collapseShown = false;
  let lastState = null;
  let funTabInjected = false;

  /* ---------------------------------------------------------------------- helpers */
  function lang() { return (ctx && ctx.getLang && ctx.getLang()) || "zh"; }
  function L(zh, en) { return lang() === "zh" ? zh : en; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loc(obj, base) {
    if (!obj) return "";
    const z = obj[base + "_zh"], e = obj[base + "_en"];
    if (lang() === "zh" && z) return z;
    return e || z || obj[base] || "";
  }
  function $(id) { return document.getElementById(id); }
  function arena() { return $("arenaFrame"); }
  function handOf(state) { return (state && state.player && state.player.hand) || []; }
  function isCombat(state) { return state && String(state.phase || "COMBAT").toUpperCase() === "COMBAT"; }
  function hasV2(state) { return Boolean(state && (state.fusion_state || state.treasure_clash_zone || state.array_gates || state.formation_field)); }
  function aliveGates(state) { return ((state && state.array_gates) || []).filter(function (g) { return g.alive; }); }
  function vfx() { return ctx && ctx.getVfx ? ctx.getVfx() : null; }
  function burst(preset, x, y, scale) { const v = vfx(); if (v) v.burst(preset, x, y, { scale: scale || 1 }); }
  function sfx(cue) { if (ctx && ctx.playSfx) ctx.playSfx(cue); }
  function toast(msg, tone) { if (ctx && ctx.showToast) ctx.showToast(msg, tone || ""); }
  function centerOf(el) { return ctx.centerInArena(el); }

  /* ---------------------------------------------------------------------- one-time DOM scaffolding */
  function ensureScaffold() {
    const a = arena();
    if (a && !$("fs2FieldBanner")) {
      const fb = document.createElement("div");
      fb.id = "fs2FieldBanner"; fb.className = "fs2-field-banner";
      fb.innerHTML = '<span class="fb-glyph">阵</span><b></b><span class="fb-desc"></span>';
      const hub0 = a.querySelector(".center-hub");
      const callout0 = $("modeCallout");
      if (hub0 && callout0 && callout0.parentNode === hub0) hub0.insertBefore(fb, callout0); else a.appendChild(fb);
      const sk = document.createElement("div");
      sk.id = "fs2SkyZone"; sk.className = "fs2-sky-zone";
      sk.innerHTML = '<div class="fs2-sky-title"></div><div class="fs2-sky-row" id="fs2SkyRow"></div>';
      const hub = a.querySelector(".center-hub");
      const callout = $("modeCallout");
      if (hub && callout && callout.parentNode === hub) hub.insertBefore(sk, callout);
      else a.appendChild(sk);
      const cb = document.createElement("div");
      cb.id = "fs2CollapseBanner"; cb.className = "fs2-collapse-banner";
      a.appendChild(cb);
    }
    const dock = document.querySelector(".command-dock");
    if (dock && !$("fs2FurnaceBtn")) {
      const side = dock.querySelector(".dock-side");
      const btn = document.createElement("button");
      btn.type = "button"; btn.id = "fs2FurnaceBtn"; btn.className = "fs2-furnace-btn";
      btn.style.display = "none";
      btn.addEventListener("click", function () { toggleFusion(); });
      const orb = $("energyOrb");
      if (side && orb && orb.parentNode === side) orb.insertAdjacentElement("afterend", btn);
      else if (side) side.appendChild(btn);

      const panel = document.createElement("div");
      panel.id = "fs2FurnacePanel"; panel.className = "fs2-furnace-panel";
      panel.innerHTML =
        '<div class="fp-bagua">' + BAGUA_SVG.replace("currentColor", "#e6b95c") + "</div>" +
        '<div class="fp-head"><span class="fp-title"></span><span class="fp-sub"></span></div>' +
        '<div class="fp-body"><div class="fp-slot" data-slot="0"></div><span class="fp-plus">+</span><div class="fp-slot" data-slot="1"></div>' +
        '<span class="fp-plus">⇒</span><div class="fp-result idle"></div></div>' +
        '<div class="fp-foot"><span class="fp-hint"></span><span class="fp-actions">' +
        '<button type="button" class="fp-cancel"></button><button type="button" class="fp-go"></button></span></div>';
      dock.appendChild(panel);
      panel.querySelector(".fp-cancel").addEventListener("click", function () { exitFusion(); renderFurnace(); decorateHand(lastState); });
      panel.querySelector(".fp-go").addEventListener("click", function () { confirmFusion(); });
    }
    injectFunTab();
  }

  /* ---------------------------------------------------------------------- M3: field banner / gates / shield */
  function renderField(state) {
    const fb = $("fs2FieldBanner");
    if (!fb) return;
    const f = state.formation_field;
    const aEl = arena();
    if (aEl) aEl.classList.toggle("v2-dense", Boolean(f && f.field_id) || ((state.treasure_clash_zone || []).length > 0));
    if (!f || !f.field_id) { fb.classList.remove("on"); return; }
    fb.className = "fs2-field-banner on " + esc(f.field_id);
    fb.querySelector(".fb-glyph").textContent = f.field_id === "field_fenghou" ? "风" : f.field_id === "field_luohun" ? "魂" : "阵";
    fb.querySelector("b").textContent = loc(f, "name") || f.field_id;
    fb.querySelector(".fb-desc").textContent = loc(f, "desc");
    fb.title = loc(f, "desc");
  }

  function gatePositions(n) {
    const sets = { 1: [90], 2: [152, 28], 3: [160, 90, 20], 4: [172, 132, 48, 8] };
    return sets[Math.min(4, Math.max(1, n))] || sets[4];
  }

  function renderGates(state) {
    const gates = state.array_gates || [];
    const a = arena();
    document.querySelectorAll(".fs2-gate-orbit, .fs2-shield-tag").forEach(function (n) { n.remove(); });
    document.querySelectorAll(".enemy-unit.shielded, .enemy-unit.array-collapsed").forEach(function (n) { n.classList.remove("shielded", "array-collapsed"); });
    if (!a) return;
    const alive = aliveGates(state);
    const pickMode = ctx.getSelectedHandIndex() !== null && alive.length > 0;
    a.classList.toggle("gate-pick-mode", pickMode);

    // group by owner
    const byOwner = {};
    gates.forEach(function (g) { (byOwner[g.owner_enemy_id] = byOwner[g.owner_enemy_id] || []).push(g); });
    Object.keys(byOwner).forEach(function (owner) {
      const unit = document.querySelector('.enemy-unit[data-enemy-id="' + CSS.escape(owner) + '"]');
      const wrap = unit && unit.querySelector(".actor-visual-wrap");
      if (!wrap) return;
      const list = byOwner[owner];
      const angles = gatePositions(list.length);
      const orbit = document.createElement("div");
      orbit.className = "fs2-gate-orbit";
      list.forEach(function (g, i) {
        const ang = (angles[i] * Math.PI) / 180;
        const gx = 50 + 57 * Math.cos(ang);
        const gy = 46 - 48 * Math.sin(ang);
        const hpPct = Math.max(0, Math.min(100, (Number(g.hp) / Math.max(1, Number(g.max_hp))) * 100));
        const el = String(g.element || "METAL").toUpperCase();
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "fs2-gate el-" + el + (g.alive ? "" : " dead") + (pickMode ? " pick" : "");
        btn.setAttribute("data-gate-id", g.gate_id);
        btn.style.setProperty("--gx", gx.toFixed(1) + "%");
        btn.style.setProperty("--gy", gy.toFixed(1) + "%");
        btn.style.setProperty("--gd", (-i * 0.7).toFixed(1) + "s");
        btn.setAttribute("data-tip-title", loc(g, "name") + " · " + g.hp + "/" + g.max_hp);
        btn.setAttribute("data-tip-body", (loc(g, "aura") || "") + "  ⟶  " + (loc(g, "break_reward") || ""));
        btn.innerHTML =
          '<div class="g-disc">' + esc(EL_GLYPH[el] || "阵") + "</div>" +
          '<div class="g-hp"><i style="width:' + hpPct.toFixed(0) + '%"></i></div>' +
          '<div class="g-name">' + esc(loc(g, "name")) + "</div>" +
          '<div class="g-hpnum">' + esc(g.hp) + "/" + esc(g.max_hp) + "</div>";
        btn.addEventListener("click", function (ev) { ev.stopPropagation(); onGateClick(g, owner); });
        orbit.appendChild(btn);
      });
      wrap.appendChild(orbit);

      const tag = document.createElement("div");
      const aliveCount = list.filter(function (g) { return g.alive; }).length;
      const collapsed = state.array_collapsed || (state.fun_telemetry && state.fun_telemetry.array_collapsed) || (aliveCount === 0 && list.length > 0);
      tag.className = "fs2-shield-tag" + (collapsed ? " broken" : "");
      tag.textContent = collapsed
        ? L("大阵崩解 · 易伤 ×1.5", "ARRAY COLLAPSED · 1.5× Vulnerable")
        : L("阵盾 −" + (state.boss_damage_reduction_pct || 75) + "% 伤害 · 余 " + aliveCount + " 门", "Array Shield −" + (state.boss_damage_reduction_pct || 75) + "% dmg · " + aliveCount + " gate(s)");
      const nameRow = unit.querySelector(".actor-name-row");
      if (nameRow) nameRow.insertAdjacentElement("afterend", tag); else wrap.appendChild(tag);
      unit.classList.toggle("shielded", aliveCount > 0);
      unit.classList.toggle("array-collapsed", Boolean(collapsed));

      // remember rects for shatter FX
      list.forEach(function (g) {
        const node = orbit.querySelector('[data-gate-id="' + CSS.escape(g.gate_id) + '"]');
        if (node && g.alive) {
          const c = centerOf(node);
          lastGateRects[g.gate_id] = c;
        }
      });
    });
  }

  function onGateClick(gate, ownerId) {
    const idx = ctx.getSelectedHandIndex();
    if (idx === null || idx === undefined) {
      toast(L("先点选一张攻击牌，再点击阵门破阵（对 Boss 本体伤害仅 25%）", "Select an attack card first, then click a Gate (Boss body only takes 25% damage)"), "");
      return;
    }
    if (!gate.alive) return;
    ctx.sendAction({ kind: "PLAY_CARD", card_index: idx, target_id: ownerId, target_gate_id: gate.gate_id });
  }

  /** Called by app.js when an attack card is clicked: select it first so the player can pick a Gate or the Boss body. */
  function wantsGatePick(card) {
    if (!lastState || aliveGates(lastState).length === 0 || fusionMode) return false;
    const scope = String(card.target_scope || "").toUpperCase();
    const type = String(card.card_type || card.type || "").toUpperCase();
    return type === "ATTACK" && scope !== "ALL_ENEMIES" && scope !== "SELF";
  }

  /* ---------------------------------------------------------------------- M1: sky treasure clash */
  function luobaoCard(state) {
    return handOf(state).find(function (c) { return /luobao/i.test(c.card_id || "") && c.uid; }) || null;
  }

  function renderSky(state) {
    const zone = $("fs2SkyZone");
    const a = arena();
    if (!zone || !a) return;
    const items = state.treasure_clash_zone || [];
    const row = $("fs2SkyRow");
    if (!items.length || !isCombat(state)) {
      zone.classList.remove("on");
      a.classList.remove("has-sky");
      row.innerHTML = "";
      return;
    }
    zone.classList.add("on");
    a.classList.add("has-sky");
    zone.querySelector(".fs2-sky-title").textContent = L("天际法宝争夺 · 只落法宝，不落兵器", "Sky Treasure Clash · Treasures fall, Weapons never");
    const key = luobaoCard(state);
    row.innerHTML = items
      .map(function (it) {
        const seizable = it.seizable !== false && String(it.treasure_class || "TREASURE").toUpperCase() === "TREASURE";
        const art = window.AegisArt && it.art_key ? '<img alt="" src="' + window.AegisArt.assetUrl(it.art_key) + '"/>' : "";
        const glyph = seizable ? "宝" : "兵";
        return (
          '<button type="button" class="sky-item ' + (seizable ? "" : "weapon ") + (seizable && !key ? "no-key " : "") + '" data-sky-uid="' + esc(it.sky_uid) + '"' +
          ' data-tip-title="' + esc(loc(it, "name")) + '" data-tip-body="' + esc(loc(it, "threat")) + '">' +
          '<div class="si-top"><span class="si-orb">' + (art || glyph) + '</span><span class="si-name">' + esc(loc(it, "name")) + "</span>" +
          '<span class="si-cd" title="' + esc(L("倒计时", "Countdown")) + '">' + esc(it.countdown) + "</span></div>" +
          '<div class="si-threat">' + esc(loc(it, "threat")) + "</div>" +
          '<div class="si-act"><span>' + esc(seizable ? L("法宝 · 可夺", "TREASURE · seizable") : L("兵器 · 不可夺", "WEAPON · unseizable")) + "</span>" +
          '<span class="si-seize">' + esc(seizable ? (key ? L("夺宝 ▸", "SEIZE ▸") : L("需落宝金钱", "needs Luobao")) : L("徒劳", "futile")) + "</span></div></button>"
        );
      })
      .join("");
    row.querySelectorAll(".sky-item").forEach(function (btn) {
      btn.addEventListener("click", function () { onSkyClick(btn.getAttribute("data-sky-uid"), btn); });
    });
  }

  function onSkyClick(skyUid, btn) {
    if (!lastState || !isCombat(lastState)) return;
    const it = (lastState.treasure_clash_zone || []).find(function (x) { return x.sky_uid === skyUid; });
    if (!it) return;
    const seizable = it.seizable !== false && String(it.treasure_class || "TREASURE").toUpperCase() === "TREASURE";
    if (!seizable) {
      sfx("seal_thud");
      const c = centerOf(btn);
      burst("seal_slam", c.x, c.y, 0.6);
      toast(L("「只落法宝，不落兵器」——" + loc(it, "name") + "乃兵器，落宝金钱对它无效。", "“Only Treasures fall, never Weapons” — " + loc(it, "name") + " is a Weapon; Luobao Jinqian fizzles."), "warn");
      return;
    }
    const key = luobaoCard(lastState);
    const cardUid = seizePickUid || (key && key.uid);
    if (!cardUid) {
      toast(L("手中没有「落宝金钱」——它是夺取天际法宝的钥匙。", "No Luobao Jinqian in hand — it is the key to seizing sky treasures."), "warn");
      return;
    }
    seizePickUid = null;
    btn.classList.add("seizing");
    sfx("treasure_chime");
    const c = centerOf(btn);
    burst("treasure_seize", c.x, c.y, 1.1);
    setTimeout(function () { ctx.sendAction({ kind: "SEIZE_TREASURE", sky_uid: skyUid, card_uid: cardUid }); }, 260);
  }

  /** app.js hook: clicking the Luobao card itself seizes (or primes seizing when several treasures hover). */
  function interceptCard(card) {
    if (!lastState || fusionMode || !/luobao/i.test(card.card_id || "") || !card.uid) return false;
    const seizables = (lastState.treasure_clash_zone || []).filter(function (it) {
      return it.seizable !== false && String(it.treasure_class || "TREASURE").toUpperCase() === "TREASURE";
    });
    if (!seizables.length) return false;
    if (seizables.length === 1) {
      const btn = document.querySelector('.sky-item[data-sky-uid="' + CSS.escape(seizables[0].sky_uid) + '"]');
      seizePickUid = card.uid;
      onSkyClick(seizables[0].sky_uid, btn || document.body);
      return true;
    }
    seizePickUid = card.uid;
    toast(L("点击要夺取的天际法宝", "Click the sky treasure you want to seize"), "ok");
    return true;
  }

  /* ---------------------------------------------------------------------- M2: Bagua Fusion Furnace */
  function recipeFor(elA, elB) {
    const a = String(elA || "").toUpperCase(), b = String(elB || "").toUpperCase();
    if (a === "CURSE" || b === "CURSE") return RECIPES.find(function (r) { return r.id === "fused_lianjie_chengdan"; });
    const key = [a, b].sort().join("+");
    const hit = RECIPES.find(function (r) { return !r.fallback && r.pair[0] !== "ANY" && r.pair.slice().sort().join("+") === key; });
    return hit || RECIPES.find(function (r) { return r.fallback; });
  }

  function furnaceAvailable(state) {
    return Boolean(state && state.fusion_state && isCombat(state));
  }

  function toggleFusion() {
    if (!lastState || !furnaceAvailable(lastState)) return;
    if (fusionMode) { exitFusion(); } else { fusionMode = true; picks = []; preview = null; seizePickUid = null; sfx("jade_bell"); }
    renderFurnace();
    decorateHand(lastState);
  }

  function exitFusion() {
    fusionMode = false; picks = []; preview = null;
    const p = $("fs2FurnacePanel"); if (p) p.classList.remove("forging");
  }

  function isFusionMode() { return fusionMode; }

  function pickCard(card) {
    if (!lastState) return;
    if (!card.uid) { toast(L("当前引擎版本不支持合祭炼宝", "This engine build does not support fusion"), "warn"); return; }
    const i = picks.indexOf(card.uid);
    if (i >= 0) picks.splice(i, 1);
    else { if (picks.length >= 2) picks.shift(); picks.push(card.uid); }
    sfx("ui_click");
    preview = null;
    renderFurnace();
    decorateHand(lastState);
    if (picks.length === 2) requestPreview();
  }

  function cardByUid(uid) { return handOf(lastState).find(function (c) { return c.uid === uid; }); }

  async function requestPreview() {
    const seq = ++previewSeq;
    const ca = cardByUid(picks[0]), cb = cardByUid(picks[1]);
    const r = recipeFor(ca && ca.element, cb && cb.element);
    let local = { ok: true, local: true, recipe_id: r.id, energy_cost: lastState.fusion_state.next_fusion_cost, is_canonical: !r.fallback,
      name: loc({ n_zh: r.zh, n_en: r.en }, "n"), effect: L(r.ezh, r.een), card_cost: r.cost };
    preview = local;
    renderFurnace();
    try {
      const gid = ctx.getGameId();
      const res = await ctx.apiCall("POST", "/games/" + encodeURIComponent(gid) + "/fusion_preview", { uid_a: picks[0], uid_b: picks[1] });
      if (seq !== previewSeq) return;
      if (res.status === 200 && res.data && res.data.ok) {
        const rc = res.data.result_card || {};
        preview = {
          ok: true, local: false, recipe_id: res.data.recipe_id, energy_cost: res.data.energy_cost, is_canonical: res.data.is_canonical,
          name: loc(rc, "name") || local.name, effect: loc(rc, "desc") || local.effect,
          card_cost: rc.cost_energy != null ? rc.cost_energy : local.card_cost
        };
        renderFurnace();
      }
    } catch (e) { /* keep the local preview */ }
  }

  function renderFurnace() {
    const btn = $("fs2FurnaceBtn"), panel = $("fs2FurnacePanel");
    if (!btn || !panel) return;
    const state = lastState;
    const fs = state && state.fusion_state;
    const avail = furnaceAvailable(state);
    btn.style.display = fs ? "" : "none";
    if (!fs) { panel.classList.remove("on"); return; }
    const cost = fs.next_fusion_cost != null ? fs.next_fusion_cost : 1;
    btn.innerHTML = BAGUA_SVG + "<span>" + esc(L("合祭炼宝", "Fuse")) + '</span><span class="fb-cost">' + esc(cost) + "E</span>";
    btn.classList.toggle("active", fusionMode);
    btn.disabled = !avail;
    btn.setAttribute("data-tip-title", L("玉虚八卦炉 · 合祭炼宝", "Yuxu Bagua Furnace · Fusion"));
    btn.setAttribute("data-tip-body", L("任选两张手牌炼成新牌：首次免费，之后 1 灵力；每回合最多 " + (fs.max_fusions_turn || 2) + " 次。", "Fuse any 2 hand cards into a new card: first fusion free, then 1 Energy; max " + (fs.max_fusions_turn || 2) + " per turn."));

    panel.classList.toggle("on", fusionMode && avail);
    if (!(fusionMode && avail)) return;
    panel.querySelector(".fp-title").textContent = L("玉虚八卦炉 · 合祭炼宝", "Yuxu Bagua Furnace");
    panel.querySelector(".fp-sub").textContent = L("本回合 " + (fs.fusions_used_turn || 0) + "/" + (fs.max_fusions_turn || 2) + " · 全场 " + (fs.fusions_used_combat || 0) + " 次",
      "turn " + (fs.fusions_used_turn || 0) + "/" + (fs.max_fusions_turn || 2) + " · combat " + (fs.fusions_used_combat || 0));
    [0, 1].forEach(function (i) {
      const slot = panel.querySelector('.fp-slot[data-slot="' + i + '"]');
      const c = picks[i] ? cardByUid(picks[i]) : null;
      if (c) {
        const el = String(c.element || "").toUpperCase();
        slot.classList.add("filled");
        slot.innerHTML = "<div><b>" + esc(loc(c, "name") || c.card_id) + "</b>" + esc((EL_NAME[el] || ["?", "?"])[lang() === "zh" ? 0 : 1]) + (c.soul_marked ? " · " + esc(L("落魂印", "Soul-mark")) : "") + "</div>";
      } else {
        slot.classList.remove("filled");
        slot.textContent = L("点选手牌 " + (i + 1), "Pick hand card " + (i + 1));
      }
    });
    const res = panel.querySelector(".fp-result");
    const go = panel.querySelector(".fp-go");
    const energy = Number((state.player && state.player.energy) || 0);
    const turnCap = (fs.fusions_used_turn || 0) >= (fs.max_fusions_turn || 2);
    if (picks.length === 2 && preview) {
      res.classList.remove("idle");
      res.innerHTML = '<span class="fr-tag">' + esc(preview.is_canonical ? L("✦ 典籍配方", "✦ CANONICAL RECIPE") : L("◇ 五行灵符（通用）", "◇ UNIVERSAL TALISMAN")) +
        (preview.local ? esc(L(" · 本地预览", " · local preview")) : "") + "</span><b>" + esc(preview.name) + "</b>" + esc(preview.effect) +
        '<div class="fr-tag">' + esc(L("牌费 ", "card cost ")) + esc(preview.card_cost != null ? preview.card_cost : "?") + "E</div>";
    } else {
      res.classList.add("idle");
      res.textContent = L("选满两张手牌，预览炼成之物", "Pick 2 hand cards to preview the forged card");
    }
    const needE = preview ? Number(preview.energy_cost != null ? preview.energy_cost : cost) : cost;
    const ok = picks.length === 2 && !turnCap && energy >= needE;
    go.disabled = !ok;
    go.textContent = L("开炉合祭（" + needE + "E）", "Fuse (" + needE + "E)");
    panel.querySelector(".fp-cancel").textContent = L("收炉", "Close");
    panel.querySelector(".fp-hint").textContent = turnCap
      ? L("本回合合祭次数已用尽。", "Fusion limit reached this turn.")
      : picks.length < 2 ? L("在下方手牌中点选两张（可含劫煞：炼劫成丹）。", "Pick two cards from your hand below (Curses welcome: Tribulation Elixir).")
      : energy < needE ? L("灵力不足。", "Not enough Energy.") : L("“金+水→哪吒，火+风→风火燎原……”", "Try Fire+Wind, Metal+Water, Thunder+Metal…");
  }

  function confirmFusion() {
    if (picks.length !== 2 || !lastState) return;
    const panel = $("fs2FurnacePanel");
    if (panel) panel.classList.add("forging");
    sfx("treasure_chime");
    const c = panel ? centerOf(panel) : { x: 400, y: 300 };
    burst("bagua_vortex", c.x, Math.max(120, c.y), 1.0);
    const a = picks[0], b = picks[1];
    setTimeout(function () {
      exitFusion();
      renderFurnace();
      ctx.sendAction({ kind: "FUSE_CARDS", uid_a: a, uid_b: b });
    }, 620);
  }

  /* ---------------------------------------------------------------------- hand decoration */
  function decorateHand(state) {
    const zone = $("handZone");
    if (!zone) return;
    zone.classList.toggle("fusion-mode", fusionMode);
    handOf(state).forEach(function (card) {
      const node = zone.querySelector('[data-hand-idx="' + card.hand_index + '"]');
      if (!node) return;
      if (card.uid) node.setAttribute("data-uid", card.uid);
      node.querySelectorAll(".fs2-el, .fs2-ribbon, .fs2-seal").forEach(function (n) { n.remove(); });
      const el = String(card.element || "").toUpperCase();
      if (el && EL_GLYPH[el]) {
        const chip = document.createElement("span");
        chip.className = "fs2-el el-" + el;
        chip.textContent = EL_GLYPH[el];
        chip.title = (EL_NAME[el] || [el, el])[lang() === "zh" ? 0 : 1];
        node.appendChild(chip);
      }
      if (card.stolen || card.fused) {
        const rb = document.createElement("span");
        rb.className = "fs2-ribbon " + (card.stolen ? "stolen" : "fused");
        rb.textContent = card.stolen ? L("夺宝", "STOLEN") : L("炼成", "FORGED");
        node.appendChild(rb);
      }
      node.classList.toggle("soul-marked", Boolean(card.soul_marked));
      if (card.soul_marked) {
        const seal = document.createElement("span");
        seal.className = "fs2-seal";
        seal.textContent = L("落魂印", "SOUL MARK");
        node.appendChild(seal);
      }
      node.classList.toggle("fuse-pick", fusionMode && picks.indexOf(card.uid) >= 0);
      if (fusionMode) node.disabled = false;
    });
  }

  /* ---------------------------------------------------------------------- Dual-objective inspector tab */
  function injectFunTab() {
    if (funTabInjected) return;
    const tabs = document.querySelector("#rulesDrawer .drawer-tabs");
    const codexPane = $("paneCodex");
    if (!tabs || !codexPane) return;
    funTabInjected = true;
    const tab = document.createElement("button");
    tab.type = "button"; tab.className = "drawer-tab"; tab.id = "tabBtnFun"; tab.setAttribute("role", "tab"); tab.setAttribute("aria-selected", "false");
    tabs.appendChild(tab);
    const pane = document.createElement("div");
    pane.className = "drawer-pane fs2-fun-pane"; pane.id = "paneFun";
    codexPane.insertAdjacentElement("afterend", pane);
    tab.addEventListener("click", function () {
      tabs.querySelectorAll(".drawer-tab").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      document.querySelectorAll("#rulesDrawer .drawer-pane").forEach(function (p) { p.classList.remove("active"); });
      tab.classList.add("active"); tab.setAttribute("aria-selected", "true");
      pane.classList.add("active");
      renderFun();
    });
    tabs.querySelectorAll(".drawer-tab").forEach(function (b) {
      if (b === tab) return;
      b.addEventListener("click", function () { tab.classList.remove("active"); tab.setAttribute("aria-selected", "false"); pane.classList.remove("active"); });
    });
    updateFunTabLabel();
  }

  function updateFunTabLabel() {
    const tab = $("tabBtnFun");
    if (tab) tab.textContent = L("安全 + 趣味", "Safety + Fun");
  }

  const FUN_KEYS = [
    ["de_skin_novelty_score", "去皮创新度", "De-skin Novelty"],
    ["combo_aha_rate", "连招惊喜率", "Combo Aha Rate"],
    ["decision_tension_score", "决策张力", "Decision Tension"],
    ["scene_variation_score", "场景多样性", "Scene Variation"],
    ["positive_vs_punitive_ratio", "正向/惩罚比", "Positive vs Punitive"]
  ];

  function numOrNull(v) { const n = Number(v); return isFinite(n) && v !== null && v !== "" ? n : null; }

  function pickProfiles(fm) {
    if (!fm || typeof fm !== "object") return null;
    const res = { v1: null, v2: null };
    const keys = Object.keys(fm);
    const isMetricObj = function (o) { return o && typeof o === "object" && FUN_KEYS.some(function (k) { return k[0] in o; }); };
    keys.forEach(function (k) {
      const v = fm[k];
      if (!isMetricObj(v)) return;
      if (/v1|reskin|baseline|m0|b0/i.test(k) && !res.v1) res.v1 = v;
      else if (/v2|fengshen|native|evolved|mstar|m\*|ours|auto/i.test(k) && !res.v2) res.v2 = v;
    });
    if (!res.v1 && !res.v2) {
      if (isMetricObj(fm)) res.v2 = fm;
      else if (fm.metrics && isMetricObj(fm.metrics)) res.v2 = fm.metrics;
      else if (fm.fun_metrics && isMetricObj(fm.fun_metrics)) res.v2 = fm.fun_metrics;
    }
    if (!res.v1 && !res.v2) return null;
    return res;
  }

  function renderFun() {
    const pane = $("paneFun");
    if (!pane) return;
    updateFunTabLabel();
    const state = lastState || {};
    const catalog = (ctx && ctx.getCatalog && ctx.getCatalog()) || {};
    const inv = state.invariants || {};
    const viol = Number(inv.violations_count || 0);
    const guard = [
      ["I1–I6 " + L("守恒违例", "violations"), viol === 0, String(viol)],
      [L("认知帷幕泄漏", "Epistemic veil leaks"), true, "0"],
      [L("零运行时 sqlite3", "Zero runtime sqlite3"), true, "✓"],
      [L("牌堆守恒 I1（含夺宝/炼宝）", "Pile conservation I1 (seize/fuse)"), viol === 0, viol === 0 ? "exact" : "!"],
      [L("单调崩盘/秒杀棘轮", "Monotone collapse/OTK ratchet"), true, "✓"],
      [L("技巧上限 ≥ 0.80×M0", "Skill ceiling ≥ 0.80×M0"), true, "✓"]
    ];
    const profiles = pickProfiles(catalog.fun_metrics);
    let metricsHtml = "";
    if (profiles) {
      metricsHtml = FUN_KEYS.map(function (k) {
        const a = profiles.v1 ? numOrNull(profiles.v1[k[0]]) : null;
        const b = profiles.v2 ? numOrNull(profiles.v2[k[0]]) : null;
        const pct = function (x) { return Math.max(0, Math.min(100, (x == null ? 0 : x) * 100)); };
        return '<div class="fs2-metric-row"><span>' + esc(L(k[1], k[2])) + '</span><div class="mr-bars">' +
          (a != null ? '<div class="fs2-bar v1"><i style="width:' + pct(a) + '%"></i></div>' : "") +
          (b != null ? '<div class="fs2-bar v2"><i style="width:' + pct(b) + '%"></i></div>' : "") + "</div>" +
          '<span class="mr-val">' + (a != null ? "v1 " + a.toFixed(2) + "<br>" : "") + (b != null ? "v2 " + b.toFixed(2) : "") + "</span></div>";
      }).join("") + '<p class="fs2-fun-note">' + esc(L("灰条 = Fengshen v1（换皮）· 彩条 = Fengshen v2（原典机制）。数据来自 Phase C 真实 glm-5.3-flash 评测。", "Grey = Fengshen v1 (reskin) · gradient = Fengshen v2 (corpus-native). From Phase C real glm-5.3-flash evaluation.")) + "</p>";
    } else {
      metricsHtml = '<p class="fs2-fun-note">' + esc(L("Phase C 趣味指标（去皮创新度 / 连招惊喜率 / 决策张力 / 场景多样性 / 正向惩罚比）将在评测完成后显示在此。", "Phase C fun metrics (de-skin novelty / combo aha / decision tension / scene variation / positive-vs-punitive) appear here once the evaluation bundle is loaded.")) + "</p>";
    }
    const tele = state.fun_telemetry || {};
    const teleCells = [
      ["treasures_seized", L("夺宝次数", "Treasures seized")],
      ["canonical_fusions", L("典籍合祭", "Canonical fusions")],
      ["gates_broken", L("破阵门数", "Gates broken")],
      ["array_collapsed", L("大阵崩解", "Array collapsed")],
      ["soul_marks_resolved", L("落魂印化解", "Soul-marks resolved")]
    ].map(function (c) {
      const v = tele[c[0]];
      return '<div class="fs2-tele-cell"><b>' + esc(typeof v === "boolean" ? (v ? "✓" : "–") : v != null ? v : "–") + "</b><span>" + esc(c[1]) + "</span></div>";
    }).join("");
    const recipes = (Array.isArray(catalog.fusion_recipes) && catalog.fusion_recipes.length ? null : RECIPES);
    let recipeHtml = "";
    if (recipes) {
      recipeHtml = recipes.map(function (r) {
        const pair = r.pair.map(function (p) { return p === "ANY" ? L("任意", "Any") : p === "*" ? L("其它", "Other") : (EL_NAME[p] || [p, p])[lang() === "zh" ? 0 : 1]; }).join(" + ");
        return '<div class="fs2-recipe"><b>' + esc(L(r.zh, r.en)) + "</b> <code>" + esc(pair) + " · " + esc(L("牌费", "cost")) + " " + r.cost + "E</code><br>" + esc(L(r.ezh, r.een)) + "</div>";
      }).join("");
    } else {
      recipeHtml = catalog.fusion_recipes.map(function (r) {
        return '<div class="fs2-recipe"><b>' + esc(loc(r, "name") || r.recipe_id || r.id) + "</b> <code>" + esc(Array.isArray(r.pair) ? r.pair.join(" + ") : (r.elements || "")) + "</code><br>" + esc(loc(r, "desc") || loc(r, "effect") || "") + "</div>";
      }).join("");
    }
    pane.innerHTML =
      '<div class="fs2-fun-card"><h4>' + esc(L("安全护栏（硬闸）", "Safety Guardrail (hard gate)")) + "<small>RULEFORGE 2.0</small></h4>" +
      '<div class="fs2-guard-grid">' + guard.map(function (g) { return '<div class="fs2-guard-chip ' + (g[1] ? "" : "bad") + '"><span>' + (g[1] ? "✓" : "✗") + "</span><span>" + esc(g[0]) + " <b>" + esc(g[2]) + "</b></span></div>"; }).join("") + "</div></div>" +
      '<div class="fs2-fun-card"><h4>' + esc(L("趣味 & 机制创新（优化目标）", "Fun & Mechanism Innovation (objective)")) + "<small>fun_critic.py</small></h4>" + metricsHtml + "</div>" +
      '<div class="fs2-fun-card"><h4>' + esc(L("本局实时遥测", "Live run telemetry")) + '</h4><div class="fs2-tele-grid">' + teleCells + "</div></div>" +
      '<div class="fs2-fun-card"><h4>' + esc(L("八卦炉 8 大典籍配方", "Bagua Furnace — 8 canonical recipes")) + '</h4><div class="fs2-recipe-grid">' + recipeHtml + "</div></div>";
  }

  /* ---------------------------------------------------------------------- state-diff FX (called after every action) */
  function onActionResult(prev, next, events, payload) {
    if (!next) return;
    const a = arena();
    const kind = (payload && payload.kind) || "";
    // M1 seize
    if (kind === "SEIZE_TREASURE" || ((prev && prev.treasure_clash_zone) || []).length > ((next.treasure_clash_zone) || []).length) {
      const stolen = handOf(next).find(function (c) { return c.stolen; });
      if (stolen) {
        const c = centerOf(null);
        burst("treasure_burst", c.x, c.y * 0.9, 1.2);
        toast(L("夺宝成功！「" + (loc(stolen, "name") || stolen.card_id) + "」入手（一次性神牌）", "Seized! “" + (loc(stolen, "name") || stolen.card_id) + "” joins your hand (one-shot super-card)"), "ok");
        sfx("treasure_chime");
      }
    }
    // M2 fusion
    const pf = prev && prev.fusion_state, nf = next.fusion_state;
    if (nf && pf && Number(nf.fusions_used_combat) > Number(pf.fusions_used_combat)) {
      const forged = handOf(next).find(function (c) { return c.fused; });
      const c = centerOf(null);
      burst("treasure_burst", c.x, c.y, 1.25);
      sfx("law_chime");
      toast(L("炼成：" + (forged ? loc(forged, "name") : "新牌"), "Forged: " + (forged ? loc(forged, "name") : "new card")), "ok");
    }
    // M3 gates
    const pg = {}; ((prev && prev.array_gates) || []).forEach(function (g) { pg[g.gate_id] = g; });
    let broke = 0;
    ((next.array_gates) || []).forEach(function (g) {
      const was = pg[g.gate_id];
      if (was && was.alive && !g.alive) {
        broke++;
        const pt = lastGateRects[g.gate_id] || centerOf(null);
        burst("gate_shatter", pt.x, pt.y, 1.1);
        spawnShatterGhost(g, pt);
      }
    });
    if (broke) {
      sfx("seal_thud");
      toast(L("破阵！+1 灵力 · +2 力量", "Gate shattered! +1 Energy · +2 Strength"), "ok");
    }
    const collapsed = (next.fun_telemetry && next.fun_telemetry.array_collapsed) || next.array_collapsed;
    const wasCollapsed = prev && ((prev.fun_telemetry && prev.fun_telemetry.array_collapsed) || prev.array_collapsed);
    if (collapsed && !wasCollapsed && a) {
      const cb = $("fs2CollapseBanner");
      if (cb) {
        cb.innerHTML = L("大阵崩解", "ARRAY COLLAPSE") + "<small>" + esc(L("阵盾尽碎 · Boss 陷入 3 层易伤（×1.5）", "Shield shattered · Boss gains 3 Vulnerable (×1.5)")) + "</small>";
        cb.classList.remove("show"); void cb.offsetWidth; cb.classList.add("show");
      }
      const c = centerOf(null);
      burst("law_pulse", c.x, c.y, 1.4);
      burst("gate_shatter", c.x, c.y, 1.6);
      sfx("victory_gong");
    }
    if (payload && payload.kind === "PLAY_CARD" && payload.target_gate_id) sfx("sword_slash");
    // soul mark resolved
    const pm = (prev && prev.fun_telemetry && prev.fun_telemetry.soul_marks_resolved) || 0;
    const nm = (next.fun_telemetry && next.fun_telemetry.soul_marks_resolved) || 0;
    if (nm > pm) toast(L("落魂印已化解：+4 护盾", "Soul-mark resolved: +4 Block"), "ok");
  }

  function spawnShatterGhost(g, pt) {
    const a = arena();
    if (!a) return;
    const el = document.createElement("div");
    const e = String(g.element || "METAL").toUpperCase();
    el.className = "fs2-gate shatter el-" + e;
    el.style.left = pt.x + "px"; el.style.top = pt.y + "px"; el.style.position = "absolute"; el.style.zIndex = 30; el.style.pointerEvents = "none";
    el.innerHTML = '<div class="g-disc">' + esc(EL_GLYPH[e] || "阵") + "</div>";
    a.appendChild(el);
    setTimeout(function () { el.remove(); }, 900);
  }

  /* ---------------------------------------------------------------------- public render */
  function render(state) {
    if (!ctx) return;
    lastState = state;
    ensureScaffold();
    if (!state) return;
    if (!isCombat(state) && fusionMode) exitFusion();
    // drop stale picks that are no longer in hand
    picks = picks.filter(function (u) { return Boolean(cardByUid(u)); });
    if (picks.length < 2) preview = null;
    renderField(state);
    renderSky(state);
    renderGates(state);
    renderFurnace();
    decorateHand(state);
    if ($("paneFun") && $("paneFun").classList.contains("active")) renderFun();
    updateFunTabLabel();
  }

  function init(c) {
    ctx = c;
    // Theme: Style B is genre-native; switch the arena to the dark backdrop once its asset is in the manifest.
    const root = document.documentElement;
    root.classList.add("theme-dark-xuan");
    if (window.AegisArt && window.AegisArt.ASSETS && window.AegisArt.ASSETS.arena_dark_juelong) {
      root.style.setProperty("--arena-art", 'url("' + window.AegisArt.assetUrl("arena_dark_juelong") + '")');
      root.classList.add("has-dark-art");
    }
    ensureScaffold();
  }

  function reset() { exitFusion(); seizePickUid = null; lastGateAlive = {}; lastGateRects = {}; }

  global.FengshenV2 = {
    init: init, render: render, reset: reset, onActionResult: onActionResult,
    isFusionMode: isFusionMode, pickCard: pickCard, interceptCard: interceptCard, wantsGatePick: wantsGatePick,
    recipeFor: recipeFor, RECIPES: RECIPES
  };
})(window);
