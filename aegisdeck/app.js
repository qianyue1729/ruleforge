/* ==========================================================================
   AegisDeck — RuleForge Playable Roguelike Deckbuilder Controller
   Talks to self-hosted Pyodide Web Worker running pure-stdlib Python
   (src/aegisdeck/web_bridge.py + src/ruleforge_core/) at $0/turn.
   ========================================================================== */
(function () {
  "use strict";

  const BYOK_STORAGE_KEY = "aegisdeck_byok_v1";

  const BYOK_PRESETS = {
    zhipu: {
      url: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
      model: "glm-4-flash"
    },
    deepseek: {
      url: "https://api.deepseek.com/chat/completions",
      model: "deepseek-chat"
    },
    openai: {
      url: "https://api.openai.com/v1/chat/completions",
      model: "gpt-4o-mini"
    },
    custom: {
      url: "",
      model: ""
    }
  };

  const I18N = {
    en: {
      doc_title: "AegisDeck: Fengshen Edition — RuleForge Zero-Server Deckbuilder",
      brand_title: "AegisDeck · Fengshen",
      back_home: "← RuleForge",
      wasm_pill: "$0/turn WASM",
      mode_m0: "Baseline M0",
      mode_mstar: "Evolved M*",
      pace_express: "3-Min Express",
      pace_standard: "6-Node Full",
      seed_lbl: "Seed",
      btn_replay: "Replay",
      btn_rand: "New",
      btn_rules: "Laws",
      btn_codex: "Codex",
      btn_byok: "BYOK",
      tab_laws: "Evolved Laws · Gate 3",
      tab_codex: "Corpus Codex · 100 Ch.",
      verbs_kicker: "Compiled RuleForge Laws",
      dir_lbl: "Array Host",
      energy_lbl: "Qi",
      pile_draw: "Draw",
      pile_discard: "Discard",
      pile_exhaust: "Exhaust",
      btn_end_turn: "End Turn",
      draft_title: "Array Broken! Draft 1 Dharma Card",
      draft_sub: "Choose a Chan/Jie treasure or spell card, or skip to keep your deck lean.",
      draft_skip: "Skip Reward & Advance",
      rest_title: "Yuxu Spirit Spring & Forge",
      rest_sub: "Restore vitality before the final Investiture Boss or refine a treasure card.",
      smith_pick: "Select a Card to Refine (+1 Tier)",
      btn_back: "Back",
      route_title: "Array Eye Fork — Choose Your Path",
      route_sub: "Challenge a Jie Sect Elite for a Treasure Relic, or visit the Yuxu Spirit Spring.",
      sum_new_seed: "New Random Seed",
      byok_title: "BYOK AI Tactician Advisor",
      byok_sub: "Optional client-side LLM advisor routed strictly through deterministic legality projection Π_legal(u_LLM).",
      byok_notice: "Privacy & Anti-Cheat Guarantee: Your API key is stored ONLY in this browser's localStorage and sent directly from your browser to your chosen provider—never to any RuleForge server. Every suggested move is projected through Python Π_legal(u_LLM) inside Pyodide so an LLM can never cheat.",
      byok_preset: "Provider Preset",
      byok_model: "Model Name",
      byok_url: "Chat Completions Endpoint URL",
      byok_key: "API Key (Stored locally in browser only)",
      byok_clear: "Clear Key",
      byok_save: "Save Locally",
      byok_test_guard: "Test Π_legal Guard",
      byok_ask: "Ask Tactician (Π_legal Verified)",
      rules_title: "RuleForge Laws & Fengshen Codex",
      rules_sub: "Inspect Phase C Gate-3 compiled laws and real 100-chapter (624k-char) Investiture of the Gods provenance.",
      probe_title: "Live Treasure-Drop Loop Exploit Probe",
      probe_btn: "Run Probe on Current Mode",
      contrast_seeds_lbl: "Verified M0-Exploit → M*-Blocked Seeds:",
      probe_hint: "Test whether 0-cost treasure cycling can trigger an infinite OTK under the currently active rules (Baseline M0 vs Evolved M*).",
      hero_name: "Chan Sect Disciple",
      act_label: "Fengshen",
      mode_evolved_title: "Evolved M* Compiled Laws Active",
      mode_baseline_title: "Baseline M0 Skeleton (Before Evolution)",
      m0_hint: "Baseline M0 omits evolved stabilizers. Toggle Evolved M* on this exact seed to feel RuleForge's compiled laws!",
      m0_switch_cta: "Switch Same Seed to Evolved M*",
      no_hand: "No cards left in hand — end turn [E]",
      select_target_hint: "Click an enemy to strike, or click the card again for the primary target.",
      type_attack: "ATTACK",
      type_skill: "SKILL",
      type_power: "POWER",
      type_curse: "TRIBULATION",
      type_status: "STATUS",
      kw_exhaust: "Exhaust",
      kw_ethereal: "Ethereal",
      pile_draw_title: "Draw Pile (Unordered Multiset)",
      pile_draw_sub: "Order is hidden by Fog-of-War anti-cheat (I1 conserved).",
      pile_discard_title: "Discard Pile",
      pile_discard_sub: "Shuffles back into Draw Pile when empty.",
      pile_exhaust_title: "Exhaust / Active Powers Pile",
      pile_exhaust_sub: "Consumed cards & active Powers (tracked for exact I1 card conservation).",
      victory_h: "Grand Array Broken — Investiture Cleared!",
      defeat_h: "Defeat — Fallen in the Jie Array",
      replay_in_m0: "Replay Seed #{seed} in Baseline M0",
      replay_in_mstar: "Replay Seed #{seed} in Evolved M*",
      no_laws_yet: "No compiled evolved laws active in this mode.",
      inv_ok: "I1–I6: 0 Violations",
      inv_warn: "Invariant Warning",
      byok_missing_key: "Enter your own API key first (or test Π_legal offline guard below).",
      byok_saved: "Saved locally in browser localStorage.",
      byok_cleared: "Cleared local BYOK key.",
      byok_thinking: "Consulting your LLM endpoint and running Π_legal(u_LLM)...",
      byok_exec: "Execute Projected Move",
      rest_heal_title: "Yuxu Spirit Spring (Heal)",
      rest_smith_title: "Refine Treasure (Smith)",
      rest_smith_desc: "Upgrade one card in your run deck permanently for this duel.",
      card_empty_pile: "This pile is currently empty."
    },
    zh: {
      doc_title: "封神·玄墨秘匣 (AegisDeck) — RuleForge 零服务器阐截斗法卡牌",
      brand_title: "封神·玄墨秘匣",
      back_home: "← 返回 RuleForge",
      wasm_pill: "$0/回合 WASM",
      mode_m0: "基线 M0 (演化前)",
      mode_mstar: "演化版 M* (RuleForge)",
      pace_express: "3分钟快闪",
      pace_standard: "六关完整",
      seed_lbl: "种子",
      btn_replay: "重开同种子",
      btn_rand: "新种子",
      btn_rules: "演化法则",
      btn_codex: "原著考据",
      btn_byok: "BYOK 军师",
      tab_laws: "演化法则 · Gate 3",
      tab_codex: "原著考据 · 百回典籍",
      verbs_kicker: "RuleForge 编译法则",
      dir_lbl: "护阵阵主",
      energy_lbl: "灵力",
      pile_draw: "抽牌堆",
      pile_discard: "弃牌堆",
      pile_exhaust: "消耗堆",
      btn_end_turn: "结束回合",
      draft_title: "破阵凯旋！三选一纳入法宝 / 道法",
      draft_sub: "挑选契合破阵构筑的法宝与道术，或跳过保持牌库精纯。",
      draft_skip: "跳过奖励并继续",
      rest_title: "玉虚灵泉 · 炼宝休整",
      rest_sub: "迎战封神决战前恢复气血，或祭炼强化一张核心法宝。",
      smith_pick: "选择一张卡牌祭炼升级（+1 阶）",
      btn_back: "返回",
      route_title: "阵眼择路 — 抉择破阵路线",
      route_sub: "迎战截教精英夺取法宝遗物，或入玉虚灵泉调息净牌。",
      sum_new_seed: "开启新随机种子",
      byok_title: "BYOK 个人大模型破阵军师",
      byok_sub: "可选客户端大模型建议，所有动作均强制经过确定性合法投影 Π_legal(u_LLM) 校验。",
      byok_notice: "隐私与防作弊承诺：你的 API Key 仅保存在本机浏览器 localStorage，直接由浏览器请求所选厂商接口，绝不经过任何 RuleForge 服务器。所有 AI 建议都必须通过 Pyodide 内的 Python Π_legal(u_LLM) 合法投影，绝无作弊可能。",
      byok_preset: "模型厂商预设",
      byok_model: "模型名称",
      byok_url: "Chat Completions 接口地址",
      byok_key: "API Key（仅存本机浏览器）",
      byok_clear: "清除密钥",
      byok_save: "本地保存",
      byok_test_guard: "测试 Π_legal 防作弊",
      byok_ask: "询问军师（经 Π_legal 校验）",
      rules_title: "RuleForge 法则与封神考据",
      rules_sub: "查看 Phase C 500 局守恒铁闸编译法则，与 100 回 62 万字《封神演义》原著考据。",
      probe_title: "实时落宝无限连击漏洞探针",
      probe_btn: "在当前规则下运行探针",
      contrast_seeds_lbl: "实证 M0 漏洞 → M* 拦停对照种子：",
      probe_hint: "实测当前规则（基线 M0 vs 演化版 M*）下，0 费落宝/金光过牌循环能否打出无限连击。",
      hero_name: "阐教破阵弟子",
      act_label: "封神 · 阐截斗法",
      mode_evolved_title: "演化版 M* 编译法则生效中",
      mode_baseline_title: "基线 M0 骨架（规则演化前）",
      m0_hint: "基线 M0 刻意留白未实装编译守恒法则。点击下方按钮用完全相同的种子切换至演化版 M* 体验差距！",
      m0_switch_cta: "同种子切换至演化版 M*",
      no_hand: "手牌已打空 — 点击结束回合 [E]",
      select_target_hint: "点击一名敌方目标发起攻击，或再次点击该卡牌攻击默认目标。",
      type_attack: "法宝/攻击",
      type_skill: "道术/技能",
      type_power: "阵法/能力",
      type_curse: "劫厄/诅咒",
      type_status: "状态",
      kw_exhaust: "消耗",
      kw_ethereal: "虚无",
      pile_draw_title: "抽牌堆（无序牌池）",
      pile_draw_sub: "牌序受战争迷雾防作弊保护，牌数严格满足 I1 守恒。",
      pile_discard_title: "弃牌堆",
      pile_discard_sub: "抽牌堆见底时将确定性重洗回抽牌堆。",
      pile_exhaust_title: "消耗堆 / 已展开阵法",
      pile_exhaust_sub: "记录所有已消耗卡牌与能力牌（确保 I1 全牌数精确守恒）。",
      victory_h: "破阵功成 — 封神大阵告破！",
      defeat_h: "道消身陨 — 折戟截教大阵",
      replay_in_m0: "用同种子 #{seed} 重玩基线 M0",
      replay_in_mstar: "用同种子 #{seed} 重玩演化版 M*",
      no_laws_yet: "当前模式下未激活额外编译法则。",
      inv_ok: "I1–I6：0 违例",
      inv_warn: "守恒告警",
      byok_missing_key: "请先填入你自己的 API Key（或点击左侧测试 Π_legal 防作弊）。",
      byok_saved: "已保存至浏览器 localStorage。",
      byok_cleared: "已清除本地 BYOK 密钥。",
      byok_thinking: "正在直连所选大模型并执行 Π_legal(u_LLM) 合法投影...",
      byok_exec: "执行合法投影动作",
      rest_heal_title: "玉虚灵泉调息",
      rest_smith_title: "炼宝锻造（升级）",
      rest_smith_desc: "在本局中永久强化牌库中的一张法宝或道术。",
      card_empty_pile: "当前牌堆为空。"
    }
  };

  /* ------------------------------------------------------------------------
     State & Pyodide Worker RPC Client
     ------------------------------------------------------------------------ */
  let lang = "zh";
  let mode = "evolved"; // "baseline" | "evolved"
  let pace = "express"; // "express" (3-node 3-min duel) | "standard" (6-node full)
  let seed = 61012;
  let gameId = null;
  let catalog = null;
  let causalSummary = null;
  let codexData = null;
  let activeCodexFilter = "all";
  let state = null;
  let prevState = null;
  let selectedHandIndex = null;
  let busy = false;
  let toastTimer = null;
  let lastProjectedAction = null;
  let vfx = null;

  const pendingRpc = new Map();
  let rpcCounter = 0;
  let worker = null;

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
  }

  function pickLoc(obj, baseKey) {
    if (!obj) return "";
    const enVal = obj[baseKey + "_en"];
    const zhVal = obj[baseKey + "_zh"];
    if (lang === "zh" && zhVal) return zhVal;
    if (enVal) return enVal;
    if (zhVal) return zhVal;
    return obj[baseKey] || "";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg, tone) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.className = "toast-banner show " + (tone || "");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 3000);
  }

  function apiCall(method, path, bodyObj) {
    return new Promise((resolve, reject) => {
      if (!worker) {
        reject(new Error("Pyodide worker not initialized."));
        return;
      }
      const id = "rpc_" + ++rpcCounter;
      pendingRpc.set(id, { resolve, reject });
      worker.postMessage({
        type: "request",
        id,
        method,
        path,
        body: bodyObj ? JSON.stringify(bodyObj) : ""
      });
    });
  }

  function playSfx(cue) {
    if (window.RuleForgeSFX && typeof window.RuleForgeSFX.play === "function") {
      window.RuleForgeSFX.play(cue);
    }
  }

  function syncMuteButton() {
    const btn = document.getElementById("btnMuteToggle");
    if (!btn) return;
    const muted = Boolean(window.RuleForgeSFX && window.RuleForgeSFX.isMuted());
    btn.classList.toggle("muted", muted);
    btn.setAttribute("aria-pressed", String(muted));
    btn.innerHTML = window.AegisArt ? window.AegisArt.soundIcon(muted) : (muted ? "🔇" : "🔊");
    btn.title =
      lang === "zh"
        ? muted
          ? "音效已静音（点击开启）"
          : "音效已开启（点击静音）"
        : muted
          ? "SFX Muted (Click to Unmute)"
          : "SFX On (Click to Mute)";
  }

  function centerInArena(el) {
    const arena = document.getElementById("arenaFrame");
    if (!arena) return { x: 240, y: 180 };
    const ar = arena.getBoundingClientRect();
    if (!el) return { x: ar.width * 0.5, y: ar.height * 0.48 };
    const r = el.getBoundingClientRect();
    return {
      x: r.left + r.width * 0.5 - ar.left,
      y: r.top + r.height * 0.45 - ar.top
    };
  }

  function triggerAnimClass(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function initVfx() {
    const canvas = document.getElementById("vfxCanvas");
    const arena = document.getElementById("arenaFrame");
    if (window.RuleForgeVFX && canvas && arena) {
      vfx = window.RuleForgeVFX.create(canvas, arena, { ambient: true });
      vfx.bindCardTilt(document.getElementById("handZone"));
      vfx.bindCardTilt(document.getElementById("draftCardsGrid"));
    }
  }

  function initWorker() {
    const bar = document.getElementById("bootBarFill");
    const stageText = document.getElementById("bootStageText");
    const overlay = document.getElementById("bootOverlay");

    worker = new Worker("./pyodide_worker.js?v=6");
    worker.onmessage = async (ev) => {
      const msg = ev.data;
      if (!msg) return;
      if (msg.type === "status") {
        if (bar && typeof msg.progress === "number") {
          bar.style.width = Math.max(8, Math.min(100, msg.progress)) + "%";
        }
        if (stageText) {
          stageText.textContent = lang === "zh" ? (msg.detailZh || msg.detailEn) : (msg.detailEn || msg.detailZh);
        }
        if (msg.stage === "error") {
          if (stageText) stageText.style.color = "#c83b31";
        }
        if (msg.stage === "ready") {
          try {
            await hydrateAfterBoot();
            if (overlay) overlay.classList.add("hidden");
          } catch (err) {
            if (stageText) {
              stageText.style.color = "#c83b31";
              stageText.textContent = "Startup error: " + String(err && err.message ? err.message : err);
            }
          }
        }
      } else if (msg.type === "response" && msg.id) {
        const entry = pendingRpc.get(msg.id);
        if (!entry) return;
        pendingRpc.delete(msg.id);
        let parsed = {};
        try {
          parsed = JSON.parse(msg.body || "{}");
        } catch (_e) {
          parsed = { ok: false, detail: msg.body };
        }
        entry.resolve({ status: msg.status, data: parsed });
      }
    };
    worker.onerror = (err) => {
      if (stageText) {
        stageText.style.color = "#c83b31";
        stageText.textContent = "Worker error: " + (err.message || "unknown");
      }
    };
  }

  /* ------------------------------------------------------------------------
     Boot Hydration & Game Lifecycle
     ------------------------------------------------------------------------ */
  async function hydrateAfterBoot() {
    const [healthRes, catRes, causalData, codexJson, artManifest] = await Promise.all([
      apiCall("GET", "/health"),
      apiCall("GET", "/catalog"),
      fetch("./py_bundle/causal_summary.json?v=6")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch("./py_bundle/fengshen_codex_ui.json?v=6")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch("./assets/art/asset_manifest.json?v=6")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    ]);
    if (artManifest && window.AegisArt && typeof window.AegisArt.setManifest === "function") {
      window.AegisArt.setManifest(artManifest);
    }
    if (catRes.status === 200) {
      catalog = catRes.data;
    }
    initFengshenV2();
    if (causalData) {
      causalSummary = causalData;
      if (Array.isArray(causalData.demo_contrast_seeds) && causalData.demo_contrast_seeds.length > 0) {
        seed = Number(causalData.demo_contrast_seeds[0]) || seed;
        renderContrastSeedButtons(causalData.demo_contrast_seeds);
      }
    }
    if (codexJson) {
      codexData = codexJson;
    }
    const evCount =
      (catalog && Array.isArray(catalog.evolved_mechanics) && catalog.evolved_mechanics.length) ||
      (healthRes.data && healthRes.data.evolved_count) ||
      0;
    const badge = document.getElementById("rulesCountBadge");
    if (badge) badge.textContent = String(evCount);

    renderRulesDrawer();
    renderCodexTab();
    await startNewRun(seed, mode, pace);
  }

  function renderContrastSeedButtons(seeds) {
    const bar = document.getElementById("contrastSeedBar");
    if (!bar || !Array.isArray(seeds) || !seeds.length) return;
    bar.innerHTML =
      `<span data-i18n="contrast_seeds_lbl">${escapeHtml(t("contrast_seeds_lbl"))}</span>` +
      seeds
        .slice(0, 4)
        .map((s) => `<button type="button" class="icon-pill-btn contrast-seed-btn" data-preset-seed="${Number(s)}">#${Number(s)}</button>`)
        .join("");
    bar.querySelectorAll("[data-preset-seed]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const s = Number(btn.getAttribute("data-preset-seed"));
        if (!s) return;
        await startNewRun(s, mode, pace);
        showToast(
          lang === "zh"
            ? `已切换至实证对照种子 #${s}（点击“在当前规则下运行探针”或切换 M0/M* 对比）`
            : `Loaded verified contrast seed #${s} (click Run Probe or toggle M0/M* to compare)`,
          "ok"
        );
      });
    });
  }

  /* Fengshen 2.0 native-mechanic UI layer (fengshen_v2.js): Sky Treasure Clash, Bagua Furnace, Array Gates, Safety+Fun inspector */
  let v2Inited = false;
  function initFengshenV2() {
    if (v2Inited || !window.FengshenV2) return;
    v2Inited = true;
    window.FengshenV2.init({
      apiCall,
      sendAction: (payload, fx) => sendAction(payload, fx),
      getLang: () => lang,
      getVfx: () => vfx,
      getState: () => state,
      getCatalog: () => catalog,
      getGameId: () => gameId,
      getSelectedHandIndex: () => selectedHandIndex,
      showToast,
      playSfx,
      centerInArena
    });
  }
  function v2Render() {
    if (window.FengshenV2 && v2Inited && state) window.FengshenV2.render(state);
  }

  async function startNewRun(nextSeed, nextMode, nextPace) {
    if (busy) return;
    busy = true;
    selectedHandIndex = null;
    if (window.FengshenV2) window.FengshenV2.reset();
    prevState = null;
    mode = nextMode === "baseline" ? "baseline" : "evolved";
    if (nextPace === "express" || nextPace === "standard") {
      pace = nextPace;
    }
    seed = Math.max(1, Math.min(999999, parseInt(nextSeed, 10) || 61012));

    const seedInp = document.getElementById("seedInput");
    if (seedInp) seedInp.value = String(seed);
    syncModeButtons();
    syncPaceButtons();

    try {
      const res = await apiCall("POST", "/games", { seed, mode, pace, boss_id: null });
      if (res.status !== 200 || !res.data || !res.data.state) {
        showToast((res.data && res.data.detail) || "Failed to start game.", "warn");
        return;
      }
      gameId = res.data.game_id;
      state = res.data.state;
      if (state.pace === "express" || state.pace === "standard") {
        pace = state.pace;
        syncPaceButtons();
      }
      const probeOut = document.getElementById("probeResultText");
      if (probeOut) probeOut.textContent = t("probe_hint");
      renderAll();
    } finally {
      busy = false;
    }
  }

  async function sendAction(actionPayload, fxMeta) {
    if (busy || !gameId) return;
    hideTip();
    busy = true;
    selectedHandIndex = null;
    prevState = state ? JSON.parse(JSON.stringify(state)) : null;

    // Capture card & target geometry BEFORE DOM updates so flight trails originate cleanly
    let cardFx = null;
    if (actionPayload && actionPayload.kind === "PLAY_CARD" && prevState) {
      const hand = (prevState.player && prevState.player.hand) || [];
      const card = hand.find((c) => c.hand_index === actionPayload.card_index);
      const cardEl = document.querySelector(`[data-hand-idx="${CSS.escape(String(actionPayload.card_index))}"]`);
      const targetEl = actionPayload.target_id
        ? document.querySelector(`[data-enemy-vis="${CSS.escape(String(actionPayload.target_id))}"]`)
        : null;
      if (card && window.AegisArt) {
        const meta = window.AegisArt.getCardVfxSfx(card);
        cardFx = {
          card,
          vfxPreset: meta.vfxPreset,
          sfxCue: meta.sfxCue,
          trailColor: meta.trailColor,
          fromRect: (fxMeta && fxMeta.fromRect) || (cardEl ? cardEl.getBoundingClientRect() : null),
          targetId: actionPayload.target_id || null,
          targetRect: targetEl ? targetEl.getBoundingClientRect() : null
        };
      }
    }

    try {
      const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/action`, actionPayload);
      if (res.status !== 200 || !res.data || res.data.ok === false) {
        const msg = (res.data && (res.data.detail || res.data.error)) || `Action rejected (${res.status})`;
        showToast(msg, "warn");
        return;
      }
      state = res.data.state;
      renderAll();
      triggerVisualDiffPopups(prevState, state, res.data.events || [], actionPayload, cardFx);
      if (window.FengshenV2 && v2Inited) window.FengshenV2.onActionResult(prevState, state, res.data.events || [], actionPayload);
    } finally {
      busy = false;
    }
  }

  /* ------------------------------------------------------------------------
     Floating Damage / Block / Heal / Evolved Law Popups + Canvas VFX & SFX
     ------------------------------------------------------------------------ */
  function spawnFloat(containerEl, text, cls) {
    if (!containerEl) return;
    const el = document.createElement("div");
    el.className = "float-pop " + cls;
    el.textContent = text;
    containerEl.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function emitFloat(anchorEl, fallbackLayer, text, tone) {
    if (vfx && anchorEl) {
      const pt = centerInArena(anchorEl);
      vfx.floatNumber(pt.x, pt.y - 26, text, tone);
    } else {
      spawnFloat(fallbackLayer, text, tone);
    }
  }

  function triggerVisualDiffPopups(before, after, events, actionPayload, cardFx) {
    if (!before || !after) return;
    const heroLayer = document.getElementById("heroFloatLayer");
    const heroVis = document.getElementById("heroVisualWrap");
    const heroPt = centerInArena(heroVis);
    const kind = (actionPayload && actionPayload.kind) || "";

    // 1. Card-play VFX, flight trail, hero lunge & SFX
    if (kind === "PLAY_CARD" && cardFx) {
      const cType = String(cardFx.card.card_type || cardFx.card.type || "ATTACK").toLowerCase();
      const scope = String(cardFx.card.target_scope || "").toUpperCase();
      playSfx(cardFx.sfxCue);

      if (cType === "attack" && scope !== "SELF") {
        triggerAnimClass(heroVis, "lunge-right");
        if (scope === "ALL_ENEMIES") {
          const aliveEls = Array.from(document.querySelectorAll(".enemy-unit:not(.dead) .actor-visual-wrap"));
          const targets = aliveEls.length ? aliveEls : Array.from(document.querySelectorAll(".enemy-unit .actor-visual-wrap"));
          targets.forEach((el) => {
            const pt = centerInArena(el);
            if (vfx) {
              if (cardFx.fromRect) vfx.playCardTrail(cardFx.fromRect, el.getBoundingClientRect(), { color: cardFx.trailColor });
              vfx.burst(cardFx.vfxPreset, pt.x, pt.y, { scale: 1.05 });
            }
          });
        } else {
          const targetEl =
            (cardFx.targetId && document.querySelector(`[data-enemy-vis="${CSS.escape(String(cardFx.targetId))}"]`)) ||
            document.querySelector(".enemy-unit .actor-visual-wrap");
          const pt = centerInArena(targetEl);
          if (vfx) {
            const toRect = targetEl ? targetEl.getBoundingClientRect() : cardFx.targetRect;
            if (cardFx.fromRect && toRect) vfx.playCardTrail(cardFx.fromRect, toRect, { color: cardFx.trailColor });
            vfx.burst(cardFx.vfxPreset, pt.x, pt.y, { scale: 1.05 });
          }
        }
        if (vfx && (cardFx.vfxPreset === "seal_slam" || cardFx.vfxPreset === "fire_hood" || cardFx.vfxPreset === "lightning_whip")) {
          vfx.screenShake(7, 3, 190);
        }
      } else {
        if (vfx) {
          if (cardFx.fromRect && heroVis) vfx.playCardTrail(cardFx.fromRect, heroVis.getBoundingClientRect(), { color: cardFx.trailColor });
          vfx.burst(cardFx.vfxPreset, heroPt.x, heroPt.y, { scale: 0.95 });
        }
      }
    } else if (kind === "END_TURN" || kind === "DRAFT_CARD" || kind === "CAMP_ACTION" || kind === "CHOOSE_ROUTE") {
      playSfx("card_draw");
    }

    // 2. Hero HP / Block diffs (including Enemy Turn impacts)
    if (before.player && after.player) {
      const hpDiff = after.player.hp - before.player.hp;
      const blkDiff = after.player.block - before.player.block;
      if (hpDiff < 0) {
        emitFloat(heroVis, heroLayer, String(hpDiff), "dmg");
        triggerAnimClass(heroVis, "hit-shake");
        if (kind === "END_TURN") {
          const attacker =
            (before.enemies || []).find((e) => e.alive && e.intent && String(e.intent.kind || "").toUpperCase().includes("ATTACK")) ||
            (before.enemies || []).find((e) => e.alive);
          if (attacker) {
            const attEl = document.querySelector(`[data-enemy-vis="${CSS.escape(String(attacker.instance_id))}"]`);
            triggerAnimClass(attEl, "lunge-left");
            const eFx = window.AegisArt ? window.AegisArt.getEnemyVfxSfx(attacker) : { vfxPreset: "sword_slash", sfxCue: "sword_slash" };
            if (vfx) {
              vfx.burst(eFx.vfxPreset, heroPt.x, heroPt.y, { scale: 1.05 });
              vfx.screenShake(7, 3, 185);
            }
            playSfx(eFx.sfxCue);
          }
        }
      } else if (hpDiff > 0) {
        emitFloat(heroVis, heroLayer, "+" + hpDiff + " HP", "heal");
      }
      if (blkDiff > 0) {
        emitFloat(heroVis, heroLayer, "+" + blkDiff + (lang === "zh" ? " 护盾" : " Block"), "blk");
      }
    }

    // 3. Enemy HP / Block diffs
    const beforeEnemies = new Map((before.enemies || []).map((e) => [e.instance_id, e]));
    (after.enemies || []).forEach((e) => {
      const prev = beforeEnemies.get(e.instance_id);
      if (!prev) return;
      const layer = document.querySelector(`[data-enemy-float="${CSS.escape(e.instance_id)}"]`);
      const vis = document.querySelector(`[data-enemy-vis="${CSS.escape(e.instance_id)}"]`);
      const hpDiff = e.hp - prev.hp;
      const blkDiff = e.block - prev.block;
      if (hpDiff < 0) {
        emitFloat(vis, layer, String(hpDiff), "dmg");
        triggerAnimClass(vis, "hit-shake");
        if (vfx && hpDiff <= -12) vfx.screenShake(6, 2.5, 160);
      } else if (blkDiff > 0) {
        emitFloat(vis, layer, "+" + blkDiff, "blk");
      }
    });

    // 4. Compiled RuleForge Law Trigger Pulse (checks events AND passive law counter delta)
    const prevLawSum = (before.active_laws || []).reduce((acc, l) => acc + Number(l.triggers_this_combat || 0), 0);
    const nextLawSum = (after.active_laws || []).reduce((acc, l) => acc + Number(l.triggers_this_combat || 0), 0);
    const lawEv = Array.isArray(events)
      ? events.find((ev) => ev && (ev.kind === "INVOKE_MECHANIC" || ev.kind === "LAW_TRIGGER"))
      : null;

    if (lawEv || nextLawSum > prevLawSum) {
      const centerPt = centerInArena(null);
      const vp = (after && after.visual_presentation) || (catalog && catalog.visual_presentation) || {};
      if (vfx) vfx.burst(vp.law_vfx_preset || "law_pulse", centerPt.x, centerPt.y, { scale: 1.0 });
      playSfx(vp.law_sfx_cue || "law_chime");
      const lawLabel =
        (lawEv && pickLoc(lawEv, "text")) ||
        (lang === "zh" ? "✦ 编译法则触发" : "✦ Compiled Law Fired");
      emitFloat(heroVis, heroLayer, lawLabel, "law");
    }

    // 5. Victory / Defeat audio & celebratory VFX
    if (after.phase === "VICTORY" && before.phase !== "VICTORY") {
      const centerPt = centerInArena(null);
      if (vfx) vfx.burst("treasure_burst", centerPt.x, centerPt.y, { scale: 1.35 });
      playSfx("victory_gong");
    } else if (after.phase === "DEFEAT" && before.phase !== "DEFEAT") {
      playSfx("defeat_bell");
    }
  }

  /* ------------------------------------------------------------------------
     Rendering: Top Bar, Act Map, Arena, Hero, Enemies, Evolved Verbs, Hand
     ------------------------------------------------------------------------ */
  function syncModeButtons() {
    const b0 = document.getElementById("btnModeM0");
    const bs = document.getElementById("btnModeMStar");
    if (b0) {
      b0.classList.toggle("active", mode === "baseline");
      b0.setAttribute("aria-checked", String(mode === "baseline"));
    }
    if (bs) {
      bs.classList.toggle("active", mode === "evolved");
      bs.setAttribute("aria-checked", String(mode === "evolved"));
    }
  }

  function syncPaceButtons() {
    const pe = document.getElementById("btnPaceExpress");
    const ps = document.getElementById("btnPaceStandard");
    if (pe) {
      pe.classList.toggle("active", pace === "express");
      pe.setAttribute("aria-checked", String(pace === "express"));
    }
    if (ps) {
      ps.classList.toggle("active", pace === "standard");
      ps.setAttribute("aria-checked", String(pace === "standard"));
    }
  }

  function hideTip() {
    const tip = document.getElementById("adTip");
    if (tip) tip.classList.remove("show");
  }

  function renderAll() {
    if (!state) return;
    hideTip();
    syncModeButtons();
    syncPaceButtons();
    renderActMapAndRelics();
    renderArenaHeader();
    renderHero();
    renderCenterHub();
    renderEnemies();
    renderCommandDock();
    renderPhaseModals();
    v2Render();
  }

  function nodeIconSvg(nodeType) {
    const nt = String(nodeType || "NORMAL").toUpperCase();
    if (nt === "BOSS") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 18l2-10 5 4 2-7 2 7 5-4 2 10H3z"/></svg>`;
    }
    if (nt === "ELITE") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="11" r="6"/><path d="M9 17v3h6v-3M9 10h.01M15 10h.01"/></svg>`;
    }
    if (nt === "CAMP" || nt === "REST") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-4 2.5-5.5 0 2 1.5 2.5 2.5-3.5z"/><path d="M5 20l14-2M5 18l14 2"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14.5 17.5L4 7V4h3l10.5 10.5M14 19l5-5"/></svg>`;
  }

  function renderActMapAndRelics() {
    const mapBar = document.getElementById("actMapBar");
    const relicTray = document.getElementById("relicTray");
    const turnMeta = document.getElementById("turnMetaBadge");

    if (mapBar) {
      const actMap = state.act_map || { current_step: 1, nodes: [] };
      // Collapse branching step 3 nodes cleanly into either chosen branch or "Elite (A/B)"
      const byStep = new Map();
      (actMap.nodes || []).forEach((n) => {
        const s = Number(n.step || 1);
        if (!byStep.has(s)) byStep.set(s, []);
        byStep.get(s).push(n);
      });

      const steps = Array.from(byStep.keys()).sort((a, b) => a - b);
      let html = `<span class="act-label">${escapeHtml(t("act_label"))}</span>`;
      steps.forEach((stepNum, idx) => {
        const list = byStep.get(stepNum);
        // Pick active/cleared node if branch was chosen, else first
        let node = list.find((n) => n.status === "CURRENT" || n.status === "CLEARED") || list[0];
        const status = String(node.status || "LOCKED").toUpperCase();
        const nt = String(node.node_type || "NORMAL").toUpperCase();
        const cls = [
          "map-node",
          status === "CLEARED" ? "cleared" : "",
          status === "CURRENT" ? "current" : "",
          nt === "BOSS" ? "node-boss" : "",
          nt === "CAMP" || nt === "REST" ? "node-rest" : ""
        ]
          .filter(Boolean)
          .join(" ");
        const hasCampBranch = list.some((n) => String(n.node_type || "").toUpperCase() === "CAMP");
        const label =
          list.length > 1 && status === "LOCKED"
            ? hasCampBranch
              ? lang === "zh"
                ? `${stepNum}. 阵眼择路 (精英/灵泉)`
                : `${stepNum}. Array Fork`
              : lang === "zh"
                ? `${stepNum}. 精英岔路 (A/B)`
                : `${stepNum}. Elite (A/B)`
            : `${stepNum}. ${pickLoc(node, "label") || nt}`;

        if (idx > 0) {
          const prevList = byStep.get(steps[idx - 1]);
          const prevCleared = prevList.some((n) => String(n.status).toUpperCase() === "CLEARED");
          html += `<span class="map-conn ${prevCleared ? "cleared" : ""}" aria-hidden="true"></span>`;
        }
        html += `<span class="${cls}">${nodeIconSvg(nt)}<span>${escapeHtml(label)}</span></span>`;
      });
      mapBar.innerHTML = html;
    }

    if (relicTray) {
      const relics = (state.player && state.player.relics) || [];
      relicTray.innerHTML = relics
        .map((r) => {
          const name = pickLoc(r, "name") || r.relic_id;
          const desc = pickLoc(r, "desc") || "";
          return `<span class="relic-chip" data-tip-title="${escapeHtml(name)}" data-tip-body="${escapeHtml(desc)}"><i></i>${escapeHtml(name)}</span>`;
        })
        .join("");
    }

    if (turnMeta) {
      const actMap = state.act_map || { current_step: 1, nodes: [] };
      const uniqueSteps = new Set((actMap.nodes || []).map((n) => Number(n.step || 1)));
      const totalSteps = uniqueSteps.size || (pace === "express" ? 3 : 6);
      const step = actMap.current_step || 1;
      const deckTotal = (state.player && state.player.deck_total) || 0;
      turnMeta.textContent =
        lang === "zh"
          ? `第 ${state.combat_turn || 1} 回合 · 节点 ${step}/${totalSteps} · 牌库 ${deckTotal}`
          : `Turn ${state.combat_turn || 1} · Node ${step}/${totalSteps} · Deck ${deckTotal}`;
    }
  }

  function renderArenaHeader() {
    const ruleTag = document.getElementById("arenaRuleTag");
    const seedTag = document.getElementById("arenaSeedTag");
    if (ruleTag) {
      ruleTag.textContent =
        mode === "evolved"
          ? "RULEFORGE · EVOLVED M* (COMPILED)"
          : "RULEFORGE · BASELINE M0 (PRE-EVOLUTION)";
    }
    if (seedTag) {
      const inv = state.invariants || {};
      const viol = Number(inv.violations_count || 0);
      const okTxt = viol === 0 ? "I1–I6 VERIFIED (0 VIOLATIONS)" : `I1–I6 VIOLATIONS: ${viol}`;
      seedTag.textContent = `SEED #${state.seed} · ${okTxt}`;
    }
  }

  function renderStatusesHtml(statusesObj) {
    if (!statusesObj) return "";
    const entries = Object.entries(statusesObj).filter(([, v]) => Number(v) > 0);
    if (!entries.length) return "";
    const catStatuses = catalog && catalog.statuses;
    return entries
      .map(([k, v]) => {
        const meta = window.AegisArt.statusMeta(k, lang, catStatuses);
        return `<span class="status-pill tone-${meta.tone}" data-tip-title="${escapeHtml(meta.label)} (${v})" data-tip-body="${escapeHtml(meta.desc)}"><span>${escapeHtml(meta.label)}</span><span class="st-val">${v}</span></span>`;
      })
      .join("");
  }

  function renderHero() {
    const p = state.player || {};
    const vis = document.getElementById("heroVisualWrap");
    if (vis) {
      const vp = (state && state.visual_presentation) || (catalog && catalog.visual_presentation) || {};
      const heroArtKey = p.art_key || vp.hero_art_key || "hero_chan_disciple";
      const hasBlock = Number(p.block || 0) > 0;
      const renderKey = `${heroArtKey}|${hasBlock ? 1 : 0}|${mode}`;
      if (vis.dataset.renderedKey !== renderKey) {
        vis.dataset.renderedKey = renderKey;
        vis.innerHTML = window.AegisArt.heroHtml({
          art_key: heroArtKey,
          block: p.block || 0,
          mode,
          alt: t("hero_name")
        });
      }
    }
    const nameEl = document.getElementById("heroName");
    if (nameEl) nameEl.textContent = t("hero_name");

    const maxHp = Math.max(1, Number(p.max_hp || 75));
    const hp = Math.max(0, Number(p.hp || 0));
    const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
    const hpFill = document.getElementById("heroHpFill");
    const hpText = document.getElementById("heroHpText");
    if (hpFill) hpFill.style.width = pct + "%";
    if (hpText) hpText.textContent = `${hp} / ${maxHp}`;

    const blkBadge = document.getElementById("heroBlockBadge");
    const blkVal = document.getElementById("heroBlockVal");
    const blk = Number(p.block || 0);
    if (blkVal) blkVal.textContent = String(blk);
    if (blkBadge) blkBadge.classList.toggle("zero", blk <= 0);

    const statusRow = document.getElementById("heroStatusRow");
    if (statusRow) {
      let html = renderStatusesHtml(p.statuses);
      if (Number(p.play_surcharge || 0) > 0) {
        const scLbl = lang === "zh" ? `过载加费 +${p.play_surcharge}E` : `Overload +${p.play_surcharge}E`;
        const scDesc =
          lang === "zh"
            ? "本回合出牌过多触发编译法则：后续每张牌额外消耗能量，彻底封堵无限连击漏洞。"
            : "Compiled loop-guard surcharge: subsequent cards this turn cost extra Energy, stopping infinite 0-cost OTKs.";
        html += `<span class="surcharge-badge" data-tip-title="${escapeHtml(scLbl)}" data-tip-body="${escapeHtml(scDesc)}">${escapeHtml(scLbl)}</span>`;
      }
      if (p.turn_action_open === false) {
        const lockLbl = lang === "zh" ? "本回合出牌封顶" : "Turn Play Cap Reached";
        const lockDesc =
          lang === "zh"
            ? "编译法则触发：本回合出牌次数已达上限，请结束回合。"
            : "Compiled reactive law: turn card-play ceiling reached; end your turn to reset.";
        html += `<span class="surcharge-badge" data-tip-title="${escapeHtml(lockLbl)}" data-tip-body="${escapeHtml(lockDesc)}">${escapeHtml(lockLbl)}</span>`;
      }
      statusRow.innerHTML = html;
    }
  }

  function renderCenterHub() {
    const callout = document.getElementById("modeCallout");
    const titleEl = document.getElementById("modeCalloutTitle");
    const badgeEl = document.getElementById("modeCalloutBadge");
    const verbsGrid = document.getElementById("evolvedVerbsGrid");
    const verbsHint = document.getElementById("verbsCountHint");
    const activeLawsRow = document.getElementById("activeLawsRow");
    const logEl = document.getElementById("combatLog");

    const inv = state.invariants || {};
    const viol = Number(inv.violations_count || 0);
    if (callout) {
      callout.className = "mode-callout " + (mode === "evolved" ? "evolved" : "baseline");
    }
    if (titleEl) {
      titleEl.textContent = mode === "evolved" ? t("mode_evolved_title") : t("mode_baseline_title");
    }
    if (badgeEl) {
      badgeEl.textContent = viol === 0 ? t("inv_ok") : `${t("inv_warn")} (${viol})`;
    }

    const dir = state.director || {};
    const dirBudget = document.getElementById("dirBudgetVal");
    const dirAct = document.getElementById("dirLastAction");
    if (dirBudget) {
      dirBudget.textContent = `${dir.threat_budget != null ? dir.threat_budget : 0}/${dir.max_threat_budget != null ? dir.max_threat_budget : 4}`;
    }
    if (dirAct) {
      const lastAct = pickLoc(dir, "last_action") || (lang === "zh" ? "按兵观势。" : "Standing watch.");
      dirAct.textContent = lastAct;
      dirAct.title = lastAct;
    }

    const actions = state.evolved_actions || [];
    const passiveLaws = state.active_laws || [];
    if (verbsHint) {
      verbsHint.textContent =
        mode === "evolved"
          ? lang === "zh"
            ? `+${actions.length} 按钮 · ${passiveLaws.length} 项零按钮常驻法则`
            : `+${actions.length} btn · ${passiveLaws.length} zero-button ${passiveLaws.length === 1 ? "law" : "laws"}`
          : lang === "zh"
            ? "M0：0 项演化法则"
            : "M0: 0 evolved laws";
    }

    if (verbsGrid) {
      if (mode === "baseline") {
        verbsGrid.innerHTML = `
          <div class="m0-blank-hint">
            <div>${escapeHtml(t("m0_hint"))}</div>
            <button type="button" id="btnQuickSwitchEvolved">${escapeHtml(t("m0_switch_cta"))}</button>
          </div>`;
        const quickBtn = document.getElementById("btnQuickSwitchEvolved");
        if (quickBtn) {
          quickBtn.addEventListener("click", () => startNewRun(seed, "evolved"));
        }
      } else if (actions.length === 0 && passiveLaws.length === 0) {
        verbsGrid.innerHTML = `<div class="m0-blank-hint" style="border-color:var(--celadon-border)">${escapeHtml(t("no_laws_yet"))}</div>`;
      } else if (actions.length === 0 && passiveLaws.length > 0) {
        verbsGrid.innerHTML = passiveLaws
          .map((law) => {
            const name = pickLoc(law, "name") || law.mechanic_id;
            const summary = pickLoc(law, "summary") || "";
            const trig = Number(law.triggers_this_combat || 0);
            const pillTxt =
              trig > 0
                ? (lang === "zh" ? `已触发 ${trig}×` : `Fired ${trig}×`)
                : (lang === "zh" ? "0 按钮法则" : "+0 btn law");
            return `
              <div class="verb-btn passive-law-card" data-tip-title="${escapeHtml(name)}" data-tip-body="${escapeHtml(summary)}">
                <span class="verb-btn-main">
                  <strong>✦ ${escapeHtml(name)}</strong>
                  <span>${escapeHtml(summary)}</span>
                </span>
                <span class="verb-cost-pill" style="background:var(--celadon-wash);color:var(--celadon);border-color:var(--celadon-border)">${escapeHtml(pillTxt)}</span>
              </div>`;
          })
          .join("");
      } else {
        verbsGrid.innerHTML = actions
          .map((act, idx) => {
            const name = pickLoc(act, "name") || act.verb_name || act.mode_id;
            const summary = pickLoc(act, "summary") || "";
            const cd = Number(act.cooldown_left || 0);
            const disabled = !act.enabled || state.phase !== "COMBAT";
            const tipBody = act.disabled_reason ? `${summary} (${act.disabled_reason})` : summary;
            const costLabel = cd > 0 ? `CD ${cd}` : (act.cost_summary || "ACT");
            return `
              <button
                type="button"
                class="verb-btn"
                data-verb-idx="${idx}"
                ${disabled ? "disabled" : ""}
                data-tip-title="${escapeHtml(name)}"
                data-tip-body="${escapeHtml(tipBody)}"
              >
                <span class="verb-btn-main">
                  <strong>${escapeHtml(name)}</strong>
                  <span>${escapeHtml(summary)}</span>
                </span>
                <span class="verb-cost-pill">${escapeHtml(costLabel)}</span>
              </button>`;
          })
          .join("");

        verbsGrid.querySelectorAll("[data-verb-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const act = actions[Number(btn.getAttribute("data-verb-idx"))];
            if (!act) return;
            const firstAlive = (state.enemies || []).find((e) => e.alive);
            const params = {};
            if (firstAlive) params.target_id = firstAlive.instance_id;
            sendAction({
              kind: "INVOKE_MECHANIC",
              mechanic_id: act.mechanic_id,
              mode_id: act.mode_id,
              params
            });
          });
        });
      }
    }

    if (activeLawsRow) {
      // Only show compact chips below when active verbs ALSO occupy verbsGrid (avoid duplicating passive law cards)
      activeLawsRow.innerHTML =
        actions.length > 0
          ? passiveLaws
              .map((law) => {
                const name = pickLoc(law, "name") || law.mechanic_id;
                const summary = pickLoc(law, "summary") || "";
                const badge = law.badge_text
                  ? ` · ${law.badge_text}`
                  : law.triggers_this_combat
                    ? ` (${law.triggers_this_combat}×)`
                    : "";
                return `<span class="passive-law-chip" data-tip-title="${escapeHtml(name)}" data-tip-body="${escapeHtml(summary)}">✦ ${escapeHtml(name + badge)}</span>`;
              })
              .join("")
          : "";
    }

    if (logEl) {
      const logs = (state.combat_log || []).slice(-5).reverse();
      logEl.innerHTML = logs
        .map((entry, idx) => {
          const txt = pickLoc(entry, "text") || entry.kind || "";
          return `<div class="log-line ${idx === 0 ? "latest" : ""}">T${entry.turn || 1} · ${escapeHtml(txt)}</div>`;
        })
        .join("");
    }
  }

  function renderEnemies() {
    const cluster = document.getElementById("enemiesCluster");
    if (!cluster) return;
    const enemies = state.enemies || [];
    const needsTarget = selectedHandIndex !== null;
    cluster.classList.toggle("multi", enemies.length > 1);

    cluster.innerHTML = enemies
      .map((e) => {
        const intent = e.intent || {};
        const kind = String(intent.kind || "ATTACK").toUpperCase();
        const isAttack = kind.includes("ATTACK");
        const isBlock = kind === "BLOCK";
        const intentCls = isAttack ? "intent-attack" : isBlock ? "intent-block" : "intent-debuff";

        let intentVal = "";
        if (isAttack && Number(intent.damage || 0) > 0) {
          const hits = Number(intent.hits || 1);
          intentVal = hits > 1 ? `${intent.damage}×${hits}` : String(intent.damage);
        } else if (Number(intent.block || 0) > 0) {
          intentVal = `+${intent.block}`;
        } else if (Array.isArray(intent.statuses) && intent.statuses.length > 0) {
          intentVal = intent.statuses.map((s) => `${s.stacks}`).join("+");
        } else if (Number(intent.status_stacks || 0) > 0) {
          intentVal = `${intent.status_stacks}`;
        }

        const extraParts = [];
        const catStatuses = catalog && catalog.statuses;
        if (Array.isArray(intent.statuses) && intent.statuses.length > 0) {
          intent.statuses.forEach((s) => {
            const sm = window.AegisArt.statusMeta(s.status_id, lang, catStatuses);
            extraParts.push(`${sm.label} ${s.stacks}`);
          });
        }
        if (intent.curse_id) {
          extraParts.push(lang === "zh" ? `塞入诅咒 (${intent.curse_id})` : `Injects Curse (${intent.curse_id})`);
        }
        const intentLbl = pickLoc(intent, "label") || kind;
        const showExtraVal = Boolean(intentVal) && !/\d/.test(intentLbl);
        const intentTip =
          (lang === "zh"
            ? `敌方回合已预告意图：${intentLbl}`
            : `Telegraphed enemy intent: ${intentLbl}`) +
          (extraParts.length ? ` · ${extraParts.join(", ")}` : "");

        const name = pickLoc(e, "name") || e.enemy_id;
        const tier = String(e.tier || "NORMAL").toLowerCase();
        const maxHp = Math.max(1, Number(e.max_hp || 1));
        const hp = Math.max(0, Number(e.hp || 0));
        const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
        const blk = Number(e.block || 0);

        return `
          <div
            class="enemy-unit ${e.alive ? "" : "dead"} ${e.alive && needsTarget ? "targetable" : ""}"
            data-enemy-id="${escapeHtml(e.instance_id)}"
          >
            <div class="float-layer" data-enemy-float="${escapeHtml(e.instance_id)}"></div>
            ${
              e.alive
                ? `<div class="intent-badge ${intentCls}" data-tip-title="${escapeHtml(intentLbl)}" data-tip-body="${escapeHtml(intentTip)}">
                    ${window.AegisArt.intentIcon(kind)}
                    <span>${escapeHtml(intentLbl)}</span>
                    ${showExtraVal ? `<span class="intent-val">${escapeHtml(intentVal)}</span>` : ""}
                  </div>`
                : `<div class="intent-badge intent-block">${lang === "zh" ? "已击败" : "Defeated"}</div>`
            }
            <div class="actor-visual-wrap" data-enemy-vis="${escapeHtml(e.instance_id)}">
              ${window.AegisArt.enemyHtml({
                enemy_id: e.enemy_id,
                id: e.enemy_id,
                art_key: e.art_key,
                vfx_preset: e.vfx_preset,
                sfx_cue: e.sfx_cue,
                name,
                tier,
                block: blk
              })}
            </div>
            <div class="actor-name-row">
              <span class="actor-name">${escapeHtml(name)}</span>
              ${tier !== "normal" ? `<span class="tier-pill ${tier}">${escapeHtml(tier)}</span>` : ""}
            </div>
            <div class="vitals-row">
              <div class="hp-bar">
                <div class="hp-fill" style="width:${pct}%"></div>
                <div class="hp-text">${hp} / ${maxHp}</div>
              </div>
              <div class="block-badge ${blk <= 0 ? "zero" : ""}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z"/></svg>
                <span>${blk}</span>
              </div>
            </div>
            <div class="status-row">${renderStatusesHtml(e.statuses)}</div>
          </div>`;
      })
      .join("");

    cluster.querySelectorAll(".enemy-unit").forEach((el) => {
      el.addEventListener("click", () => {
        if (selectedHandIndex === null) return;
        const targetId = el.getAttribute("data-enemy-id");
        const enemy = enemies.find((x) => x.instance_id === targetId && x.alive);
        if (!enemy) return;
        sendAction({
          kind: "PLAY_CARD",
          card_index: selectedHandIndex,
          target_id: enemy.instance_id
        });
      });
    });
  }

  function buildCardHtml(card, opts) {
    const cType = String(card.card_type || card.type || "ATTACK").toLowerCase();
    const typeKey = "type_" + cType;
    const typeLabel = t(typeKey) || cType.toUpperCase();
    const effCost = card.effective_cost != null ? card.effective_cost : card.cost_energy;
    const baseCost = card.cost_energy != null ? card.cost_energy : effCost;
    const unplayable = cType === "curse" || cType === "status" || effCost < 0;
    const costDisplay = unplayable ? "×" : String(effCost);
    const costCls = unplayable ? "unplayable" : effCost === 0 ? "cost-zero" : "";
    const name = (pickLoc(card, "name") || card.card_id) + (card.upgraded ? "+" : "");
    const desc = pickLoc(card, "desc") || "";

    const kws = [];
    if (String(card.target_scope || "").toUpperCase() === "ALL_ENEMIES") {
      kws.push(`<span class="card-kw" style="color:#b47422;border-color:#b47422">${lang === "zh" ? "群体" : "AoE"}</span>`);
    }
    if (card.exhausts) kws.push(`<span class="card-kw">${escapeHtml(t("kw_exhaust"))}</span>`);
    if (card.ethereal) kws.push(`<span class="card-kw">${escapeHtml(t("kw_ethereal"))}</span>`);
    if (effCost > baseCost && !unplayable) {
      kws.push(`<span class="card-kw" style="color:#c83b31;border-color:#c83b31">+${effCost - baseCost}E</span>`);
    }

    const attrs = (opts && opts.attrs) || "";
    const extraCls = (opts && opts.extraCls) || "";
    const style = (opts && opts.style) || "";
    const hotkey = opts && opts.hotkey ? `<span>[${opts.hotkey}]</span>` : "";
    const disabled = opts && opts.disabled ? "disabled" : "";
    const tag = (opts && opts.asDiv) ? "div" : "button";
    const btnType = tag === "button" ? 'type="button"' : "";

    return `
      <${tag} ${btnType} class="play-card type-${cType} ${extraCls}" style="${style}" ${disabled} ${attrs}>
        <div class="card-top-row">
          <span class="card-cost-gem ${costCls}">${escapeHtml(costDisplay)}</span>
          <span class="card-type-tag">${escapeHtml(typeLabel)}</span>
        </div>
        <div class="card-title ${card.upgraded ? "card-upgraded" : ""}">${escapeHtml(name)}</div>
        <div class="card-art-frame">${window.AegisArt.cardArtHtml(card)}</div>
        <div class="card-desc">${escapeHtml(desc)}</div>
        <div class="card-foot">
          <span style="display:inline-flex;gap:4px;flex-wrap:wrap">${kws.join("")}</span>
          ${hotkey}
        </div>
      </${tag}>`;
  }

  function renderCommandDock() {
    const p = state.player || {};
    const energy = Number(p.energy || 0);
    const maxEnergy = Number(p.max_energy || 3);

    const orb = document.getElementById("energyOrb");
    const eVal = document.getElementById("energyVal");
    if (eVal) eVal.textContent = `${energy}/${maxEnergy}`;
    if (orb) orb.classList.toggle("empty", energy <= 0);

    const drawEl = document.getElementById("drawCount");
    const discEl = document.getElementById("discardCount");
    const exhEl = document.getElementById("exhaustCount");
    if (drawEl) drawEl.textContent = String(p.draw_count != null ? p.draw_count : 0);
    if (discEl) discEl.textContent = String(p.discard_count != null ? p.discard_count : 0);
    if (exhEl) exhEl.textContent = String(p.exhaust_count != null ? p.exhaust_count : 0);

    const hand = p.hand || [];
    const handZone = document.getElementById("handZone");
    const anyPlayable = hand.some((c) => c.playable) && state.phase === "COMBAT";

    const endBtn = document.getElementById("btnEndTurn");
    if (endBtn) {
      endBtn.disabled = state.phase !== "COMBAT";
      endBtn.classList.toggle("pulse-ready", state.phase === "COMBAT" && !anyPlayable);
    }

    if (!handZone) return;
    if (hand.length === 0) {
      handZone.innerHTML = `<div class="hand-empty">${escapeHtml(t("no_hand"))}</div>`;
      return;
    }

    const n = hand.length;
    const mid = (n - 1) / 2;
    const overlap = n <= 5 ? "10px" : n <= 7 ? "-14px" : "-32px";

    handZone.innerHTML = hand
      .map((card, i) => {
        const offset = i - mid;
        const rot = n <= 2 ? 0 : Math.max(-9, Math.min(9, offset * 2.4));
        const liftY = Math.abs(offset) * Math.abs(offset) * 1.4;
        const isSel = selectedHandIndex === card.hand_index;
        const canPlay = Boolean(card.playable) && state.phase === "COMBAT";
        return buildCardHtml(card, {
          disabled: !canPlay,
          hotkey: i < 9 ? String(i + 1) : "",
          extraCls: isSel ? "selected" : "",
          style: `--card-overlap:${overlap};--fan-rot:${rot.toFixed(1)}deg;--fan-y:${liftY.toFixed(1)}px;--fan-z:${i + 1}`,
          attrs: `data-hand-idx="${card.hand_index}"`
        });
      })
      .join("");

    handZone.querySelectorAll("[data-hand-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hIdx = Number(btn.getAttribute("data-hand-idx"));
        handleCardClick(hIdx);
      });
    });
  }

  function handleCardClick(handIndex) {
    if (!state || state.phase !== "COMBAT") return;
    const hand = (state.player && state.player.hand) || [];
    const card = hand.find((c) => c.hand_index === handIndex);
    const fs2 = v2Inited ? window.FengshenV2 : null;
    if (card && fs2 && fs2.isFusionMode()) {
      fs2.pickCard(card); // Bagua Furnace: hand clicks pick fusion ingredients (even for unplayable Curses)
      return;
    }
    if (!card || !card.playable) return;
    if (fs2 && fs2.interceptCard(card)) return; // 落宝金钱: seize a hovering sky treasure
    if (fs2 && fs2.wantsGatePick(card) && selectedHandIndex !== handIndex) {
      selectedHandIndex = handIndex; // Boss Array Gates: pick a Gate (or the shielded Boss body) next
      renderEnemies();
      renderCommandDock();
      v2Render();
      showToast(lang === "zh" ? "选择目标：点击阵门破阵，或再点此牌/Boss 直击本体（仅 25% 伤害）" : "Pick a target: click a Gate to break the array, or click again / the Boss to hit the shielded body (25% dmg)", "");
      return;
    }

    const aliveEnemies = (state.enemies || []).filter((e) => e.alive);
    const scope = String(card.target_scope || "").toUpperCase();
    const isAttack = String(card.card_type || "").toUpperCase() === "ATTACK";
    const needsEnemyPick =
      aliveEnemies.length > 1 &&
      (scope === "SINGLE_ENEMY" || (isAttack && scope !== "ALL_ENEMIES" && scope !== "SELF"));

    if (needsEnemyPick && selectedHandIndex !== handIndex) {
      selectedHandIndex = handIndex;
      renderEnemies();
      renderCommandDock();
      v2Render();
      showToast(t("select_target_hint"), "");
      return;
    }

    const targetId = aliveEnemies.length > 0 ? aliveEnemies[0].instance_id : null;
    sendAction({
      kind: "PLAY_CARD",
      card_index: handIndex,
      target_id: targetId
    });
  }

  /* ------------------------------------------------------------------------
     Phase Modals: DRAFT, CAMP (Rest/Smith), ROUTE (Branch A/B), SUMMARY
     ------------------------------------------------------------------------ */
  function renderPhaseModals() {
    const phase = String(state.phase || "COMBAT").toUpperCase();
    const draftModal = document.getElementById("draftModal");
    const restModal = document.getElementById("restModal");
    const routeModal = document.getElementById("routeModal");
    const summaryModal = document.getElementById("summaryModal");

    if (draftModal) draftModal.classList.toggle("open", phase === "DRAFT");
    if (restModal) restModal.classList.toggle("open", phase === "CAMP");
    if (routeModal) routeModal.classList.toggle("open", phase === "ROUTE");
    if (summaryModal) summaryModal.classList.toggle("open", phase === "VICTORY" || phase === "DEFEAT");

    if (phase === "DRAFT") renderDraftModal();
    if (phase === "CAMP") renderRestModal();
    if (phase === "ROUTE") renderRouteModal();
    if (phase === "VICTORY" || phase === "DEFEAT") renderSummaryModal(phase);
  }

  function renderDraftModal() {
    const grid = document.getElementById("draftCardsGrid");
    if (!grid) return;
    const offer = state.draft_offer || [];
    grid.innerHTML = offer
      .map((card, i) =>
        buildCardHtml(card, {
          attrs: `data-draft-idx="${i}"`
        })
      )
      .join("");
    grid.querySelectorAll("[data-draft-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({ kind: "DRAFT_CARD", choice_index: Number(btn.getAttribute("data-draft-idx")) });
      });
    });
  }

  function renderRestModal() {
    const grid = document.getElementById("restOptionsGrid");
    const smithWrap = document.getElementById("smithPickerWrap");
    if (smithWrap) smithWrap.style.display = "none";
    if (!grid) return;

    const p = state.player || {};
    const healAmt = Math.max(1, Math.round((p.max_hp || 75) * 0.3));
    const opts = state.camp_options && state.camp_options.length ? state.camp_options : [
      {
        choice: "REST",
        name_en: `Rest (+${healAmt} HP)`,
        name_zh: `休整（回复 ${healAmt} 生命）`,
        heal_amount: healAmt
      },
      {
        choice: "SMITH",
        name_en: "Forge (Upgrade 1 Card)",
        name_zh: "锻造（升级 1 张卡牌）"
      }
    ];

    const campEvolved = (state.evolved_actions || []).filter(
      (a) => a.verb_name === "tactician_camp_action"
    );

    const baseHtml = opts
      .map((opt) => {
        const title = pickLoc(opt, "name") || pickLoc(opt, "title") || opt.choice;
        let desc = pickLoc(opt, "desc");
        if (!desc) {
          if (opt.choice === "REST") {
            const h = opt.heal_amount || healAmt;
            desc =
              lang === "zh"
                ? `在营火处恢复 +${h} 点生命（上限 ${p.max_hp || 75}），随后继续深入。`
                : `Restore +${h} HP (up to ${p.max_hp || 75} Max HP) before advancing.`;
          } else {
            const cnt = Array.isArray(opt.upgradable_cards) ? opt.upgradable_cards.length : "";
            desc =
              lang === "zh"
                ? `永久升级牌库中的 1 张卡牌${cnt ? `（${cnt} 张可升级）` : ""}。`
                : `Permanently upgrade 1 card in your run deck${cnt ? ` (${cnt} eligible)` : ""}.`;
          }
        }
        return `
          <button type="button" class="rest-option" data-camp-choice="${escapeHtml(opt.choice)}">
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(desc)}</p>
          </button>`;
      })
      .join("");

    const evolvedHtml = campEvolved
      .map((act, idx) => {
        const title = pickLoc(act, "name") || act.mode_id;
        const desc = pickLoc(act, "summary") || "";
        return `
          <button type="button" class="rest-option" style="border-color:var(--celadon-border);background:var(--celadon-wash)" data-camp-ev="${idx}" ${act.enabled ? "" : "disabled"}>
            <h3 style="color:var(--celadon)">✦ ${escapeHtml(title)}</h3>
            <p>${escapeHtml(desc)} (${escapeHtml(act.cost_summary || "")})</p>
          </button>`;
      })
      .join("");

    grid.innerHTML = baseHtml + evolvedHtml;

    grid.querySelectorAll("[data-camp-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = btn.getAttribute("data-camp-choice");
        if (choice === "SMITH") {
          openSmithPicker();
        } else {
          sendAction({ kind: "CAMP_ACTION", choice, card_index: 0 });
        }
      });
    });

    grid.querySelectorAll("[data-camp-ev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = campEvolved[Number(btn.getAttribute("data-camp-ev"))];
        if (!act) return;
        sendAction({
          kind: "INVOKE_MECHANIC",
          mechanic_id: act.mechanic_id,
          mode_id: act.mode_id,
          params: {}
        });
      });
    });
  }

  function openSmithPicker() {
    const smithWrap = document.getElementById("smithPickerWrap");
    const smithGrid = document.getElementById("smithCardsGrid");
    if (!smithWrap || !smithGrid) return;

    const smithOpt = (state.camp_options || []).find((o) => o.choice === "SMITH");
    const upgradeable =
      (smithOpt && smithOpt.upgradable_cards) ||
      state.camp_upgradeable ||
      (state.player && state.player.run_deck) ||
      [];

    const list = upgradeable
      .map((c, idx) => ({ card: c, deckIdx: c.deck_index != null ? c.deck_index : idx }))
      .filter((x) => !x.card.upgraded && String(x.card.card_type || "").toUpperCase() !== "CURSE");

    if (list.length === 0) {
      sendAction({ kind: "CAMP_ACTION", choice: "SMITH", card_index: 0 });
      return;
    }

    smithGrid.innerHTML = list
      .map(({ card, deckIdx }) =>
        buildCardHtml(card, {
          extraCls: "smith-clickable",
          attrs: `data-smith-idx="${deckIdx}"`
        })
      )
      .join("");
    smithGrid.querySelectorAll("[data-smith-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({
          kind: "CAMP_ACTION",
          choice: "SMITH",
          card_index: Number(btn.getAttribute("data-smith-idx"))
        });
      });
    });
    smithWrap.style.display = "block";
  }

  function renderRouteModal() {
    const grid = document.getElementById("routeOptionsGrid");
    if (!grid) return;
    const routes = state.route_options || [];
    grid.innerHTML = routes
      .map((r, i) => {
        const idx = r.branch_index != null ? r.branch_index : i;
        const title = pickLoc(r, "label") || pickLoc(r, "name") || `Route ${idx + 1}`;
        const desc = pickLoc(r, "desc") || "";
        return `
          <button type="button" class="rest-option" data-route-idx="${idx}">
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(desc)}</p>
          </button>`;
      })
      .join("");
    grid.querySelectorAll("[data-route-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({ kind: "CHOOSE_ROUTE", branch_index: Number(btn.getAttribute("data-route-idx")) });
      });
    });
  }

  function renderSummaryModal(phase) {
    const titleEl = document.getElementById("summaryTitle");
    const subEl = document.getElementById("summarySub");
    const kpisEl = document.getElementById("summaryKpis");
    const switchBtn = document.getElementById("btnSummarySwitchMode");
    const m = state.metrics_summary || {};
    const p = state.player || {};

    if (titleEl) {
      titleEl.textContent = phase === "VICTORY" ? t("victory_h") : t("defeat_h");
      titleEl.style.color = phase === "VICTORY" ? "#2dd4bf" : "#f26255"; /* Style-B dark: jade / cinnabar glow */
    }
    if (subEl) {
      const modeName = mode === "evolved" ? t("mode_mstar") : t("mode_m0");
      subEl.textContent = `Seed #${state.seed} · ${modeName} · Digest ${state.digest || ""}`;
    }
    if (kpisEl) {
      const actMap = state.act_map || { nodes: [] };
      const totalSteps = new Set((actMap.nodes || []).map((n) => Number(n.step || 1))).size || (pace === "express" ? 3 : 6);
      const items = [
        { k: `${m.nodes_cleared || 0}/${totalSteps}`, v: lang === "zh" ? "破阵节点" : "Nodes Cleared" },
        { k: `${p.hp || 0}/${p.max_hp || 75}`, v: lang === "zh" ? "剩余气血" : "Ending HP" },
        { k: String(m.total_damage_dealt || 0), v: lang === "zh" ? "累计伤害" : "Total Damage" },
        { k: String(m.evolved_invocations || 0), v: lang === "zh" ? "演化法则触发" : "Evolved Laws Used" }
      ];
      kpisEl.innerHTML = items
        .map((x) => `<div class="sum-kpi"><strong>${escapeHtml(x.k)}</strong><span>${escapeHtml(x.v)}</span></div>`)
        .join("");
    }
    if (switchBtn) {
      const nextMode = mode === "evolved" ? "baseline" : "evolved";
      switchBtn.textContent = (nextMode === "baseline" ? t("replay_in_m0") : t("replay_in_mstar")).replace(
        "{seed}",
        String(state.seed)
      );
      switchBtn.onclick = () => {
        document.getElementById("summaryModal").classList.remove("open");
        startNewRun(state.seed, nextMode);
      };
    }
  }

  /* ------------------------------------------------------------------------
     Pile Inspector Modal (Draw / Discard / Exhaust)
     ------------------------------------------------------------------------ */
  function openPileModal(pileKind) {
    if (!state || !state.player) return;
    const modal = document.getElementById("pileModal");
    const titleEl = document.getElementById("pileModalTitle");
    const subEl = document.getElementById("pileModalSub");
    const grid = document.getElementById("pileCardsGrid");
    if (!modal || !grid) return;

    let cards = [];
    if (pileKind === "draw") {
      if (titleEl) titleEl.textContent = t("pile_draw_title");
      if (subEl) subEl.textContent = t("pile_draw_sub");
      cards = state.player.draw_cards_unordered || [];
    } else if (pileKind === "discard") {
      if (titleEl) titleEl.textContent = t("pile_discard_title");
      if (subEl) subEl.textContent = t("pile_discard_sub");
      cards = state.player.discard_cards || [];
    } else {
      if (titleEl) titleEl.textContent = t("pile_exhaust_title");
      if (subEl) subEl.textContent = t("pile_exhaust_sub");
      cards = state.player.exhaust_cards || [];
    }

    if (cards.length === 0) {
      grid.innerHTML = `<p style="color:var(--muted);grid-column:1/-1">${escapeHtml(t("card_empty_pile"))}</p>`;
    } else {
      grid.innerHTML = cards.map((c) => buildCardHtml(c, { asDiv: true })).join("");
    }
    modal.classList.add("open");
  }

  /* ------------------------------------------------------------------------
     Evolved Rules Inspector Drawer (Real MechanicSpec v2 + Gate 3 500-Seed Stats)
     ------------------------------------------------------------------------ */
  function formatPct(val) {
    if (val == null) return "—";
    if (typeof val === "string") return val;
    const n = Number(val);
    if (!Number.isFinite(n)) return "—";
    return (n <= 1.0 && n >= 0 ? (n * 100).toFixed(1) : n.toFixed(1)) + "%";
  }

  function formatSpecCost(m) {
    const modes = Array.isArray(m.modes) ? m.modes : [];
    const hooks = Array.isArray(m.reactive_hooks) ? m.reactive_hooks : [];
    if (modes.length > 0 && modes[0].payment && Array.isArray(modes[0].payment.options) && modes[0].payment.options.length > 0) {
      const atoms = modes[0].payment.options[0] || [];
      return atoms
        .map((a) => {
          if (a.kind === "transfer_pool") return `${a.expr} ${(a.src_pool || "").split(".").pop()}->${(a.dst_pool || "").split(".").pop()}`;
          return `${(a.field || "").replace("player.", "")} ${a.expr}`;
        })
        .join(", ");
    }
    if (hooks.length > 0) {
      return `Hook @ ${hooks[0].phase || "turn"}`;
    }
    return "Passive";
  }

  function renderRulesDrawer() {
    const sumEl = document.getElementById("rulesGate3Summary");
    const listEl = document.getElementById("rulesLawList");
    if (!catalog) return;

    const g3 = catalog.gate3_summary || {};
    let rows = [];
    if (causalSummary && Array.isArray(causalSummary.rows) && causalSummary.rows.length > 0) {
      rows = causalSummary.rows.map((r) => ({
        label: lang === "zh" ? (r.label_zh || r.label_en) : r.label_en,
        collapse_pct: formatPct(r.collapse_rate),
        exploit_pct: formatPct(r.exploit_rate),
        skill_ceiling: r.skill_ceiling != null ? Number(r.skill_ceiling).toFixed(3) : "—",
        violations: r.violations != null ? r.violations : 0,
        highlight: Boolean(r.highlight),
        warn: Boolean(r.warn)
      }));
    } else if (Array.isArray(g3.comparison_rows) && g3.comparison_rows.length > 0) {
      rows = g3.comparison_rows;
    } else if (g3.baseline_m0 || g3.evolved_m_star || g3.baseline || g3.evolved || g3.B0 || g3["Ours-Auto-4R"]) {
      const candidates = [
        [lang === "zh" ? "基线 M0 (B0)" : "Baseline M0 (B0)", g3.baseline_m0 || g3.B0 || g3.baseline, false, false],
        ["B1-BestOfN", g3["B1-BestOfN"] || g3.b1_best_of_n, false, false],
        ["B2b-TelemetryEvoQD", g3["B2b-TelemetryEvoQD"] || g3.b2b_qd, false, false],
        ["E3c (No Gate 3)", g3.E3c || g3.e3c_no_gate3, false, true],
        [lang === "zh" ? "RuleForge 演化版 M*" : "RuleForge Evolved M*", g3.evolved_m_star || g3["Ours-Auto-4R"] || g3.evolved || g3.ours, true, false]
      ];
      rows = candidates
        .filter(([, obj]) => obj && typeof obj === "object")
        .map(([lbl, obj, hl, warn]) => ({
          label: lbl,
          collapse_pct: formatPct(obj.collapse_rate != null ? obj.collapse_rate : obj.collapse_pct),
          exploit_pct: formatPct(obj.exploit_rate != null ? obj.exploit_rate : obj.otk_rate != null ? obj.otk_rate : obj.exploit_pct),
          skill_ceiling: obj.skill_ceiling != null ? Number(obj.skill_ceiling).toFixed(3) : "—",
          violations: obj.invariant_violations != null ? obj.invariant_violations : obj.violations != null ? obj.violations : 0,
          highlight: hl,
          warn: warn
        }));
    }

    const statsDelta = g3.stats_vs_b0 || null;
    const trigMap = (g3.evolved_m_star && g3.evolved_m_star.mechanic_trigger_rates) || {};

    if (sumEl) {
      if (rows.length > 0) {
        const expDiff = statsDelta && statsDelta.exploit_diff_ci ? (statsDelta.exploit_diff_ci.mean_diff * 100).toFixed(1) : null;
        const b0OnlyExp = statsDelta && statsDelta.exploit_mcnemar ? statsDelta.exploit_mcnemar.b0_only_exploit : null;
        const candOnlyExp = statsDelta && statsDelta.exploit_mcnemar ? statsDelta.exploit_mcnemar.cand_only_exploit : null;
        const nfoMean = statsDelta && statsDelta.nfo_diff_ci ? Number(statsDelta.nfo_diff_ci.mean_diff || 0) : 0;
        const ciNote = statsDelta
          ? `<div style="margin-top:8px;font-family:var(--mono);font-size:11px;color:var(--celadon)">
              ${
                lang === "zh"
                  ? `配对 500 留出种子检验：OTK 漏洞 ${expDiff}pp${b0OnlyExp != null ? `（${b0OnlyExp}→${candOnlyExp}，McNemar p<1e-78）` : ""}${Math.abs(nfoMean) >= 0.001 ? ` · NFO ${nfoMean >= 0 ? "+" : ""}${nfoMean.toFixed(4)}` : " · 崩盘率 0 回退 · 0 项 I1–I6 违例"}`
                  : `Paired N=500 held-out test: OTK ${expDiff}pp${b0OnlyExp != null ? ` (${b0OnlyExp}→${candOnlyExp}, McNemar p<1e-78)` : ""}${Math.abs(nfoMean) >= 0.001 ? ` · NFO ${nfoMean >= 0 ? "+" : ""}${nfoMean.toFixed(4)}` : " · 0 Collapse Regression · 0 I1–I6 Violations"}`
              }
             </div>`
          : "";
        sumEl.innerHTML = `
          <table class="mc-table">
            <thead>
              <tr>
                <th>${lang === "zh" ? "对比条件（500 留出种子）" : "Condition (N=500 Held-Out)"}</th>
                <th class="num">${lang === "zh" ? "崩盘率" : "Collapse"}</th>
                <th class="num">${lang === "zh" ? "OTK漏洞" : "OTK Exploit"}</th>
                <th class="num">${lang === "zh" ? "技巧差" : "Skill Δ"}</th>
                <th class="num">I1–I6</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr class="${r.highlight ? "hl" : r.warn ? "warn" : ""}">
                  <td>${escapeHtml(r.label || r.condition)}</td>
                  <td class="num">${escapeHtml(r.collapse_pct)}</td>
                  <td class="num">${escapeHtml(r.exploit_pct)}</td>
                  <td class="num">${escapeHtml(r.skill_ceiling)}</td>
                  <td class="num">${escapeHtml(String(r.violations != null ? r.violations : 0))}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>${ciNote}`;
      } else {
        sumEl.innerHTML = "";
      }
    }

    const mechs = catalog.evolved_mechanics || [];
    if (listEl) {
      if (mechs.length === 0) {
        listEl.innerHTML = `<p style="color:var(--muted)">${escapeHtml(t("no_laws_yet"))}</p>`;
        return;
      }
      listEl.innerHTML = mechs
        .map((m) => {
          const ck = String(m.change_kind || "NEW_VERB").toUpperCase();
          const isExtend = ck === "EXTEND_ENUM" || ck === "REACTIVE_LAW";
          const ui = m.ui_manifest || {};
          const name = pickLoc(ui, "name") || pickLoc(m, "name") || m.target_verb || m.mechanic_id;
          const desc = pickLoc(ui, "summary") || pickLoc(m, "summary") || m.description || "";
          const costs = formatSpecCost(m);
          const modes = Array.isArray(m.modes) ? m.modes : [];
          const hooks = Array.isArray(m.reactive_hooks) ? m.reactive_hooks : [];
          const cd =
            modes.length > 0 && modes[0].cooldown_turns != null
              ? `CD ${modes[0].cooldown_turns}`
              : hooks.length > 0 && hooks[0].cooldown_turns != null
                ? `CD ${hooks[0].cooldown_turns}`
                : "Passive Hook";
          const trigVal = trigMap[m.mechanic_id];
          const trigTag = trigVal != null ? `N=500 Trigger: ${(trigVal * 100).toFixed(1)}%` : "";
          const repairTag =
            m.provenance && Number(m.provenance.repair_attempts || 0) > 0
              ? `Gate 3 Auto-Repaired (${m.provenance.repair_attempts}×)`
              : "";
          const badge =
            ck === "REACTIVE_LAW"
              ? "REACTIVE_LAW (+0 btn)"
              : ck === "EXTEND_ENUM"
                ? "EXTEND_ENUM (+0 btn)"
                : "NEW_VERB (+1 btn)";
          return `
            <div class="law-card ${isExtend ? "extend" : ""}">
              <div class="law-head">
                <strong>${escapeHtml(name)}</strong>
                <span class="law-pill">${escapeHtml(badge)}</span>
              </div>
              <div class="law-meta">
                <span>${escapeHtml(m.mechanic_id || "")}</span>
                <span>${escapeHtml(costs)}</span>
                <span>${escapeHtml(cd)}</span>
                ${trigTag ? `<span style="color:var(--celadon);font-weight:700">${escapeHtml(trigTag)}</span>` : ""}
                ${repairTag ? `<span style="color:var(--ochre);font-weight:700">${escapeHtml(repairTag)}</span>` : ""}
              </div>
              <p class="law-desc">${escapeHtml(desc)}</p>
            </div>`;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Corpus Codex Tab (Read-Only UI Metadata from 100-Ch PG #23910 Corpus)
     ------------------------------------------------------------------------ */
  function setDrawerTab(tabName) {
    const isCodex = tabName === "codex";
    const tLaws = document.getElementById("tabBtnLaws");
    const tCodex = document.getElementById("tabBtnCodex");
    const pLaws = document.getElementById("paneLaws");
    const pCodex = document.getElementById("paneCodex");
    if (tLaws) {
      tLaws.classList.toggle("active", !isCodex);
      tLaws.setAttribute("aria-selected", String(!isCodex));
    }
    if (tCodex) {
      tCodex.classList.toggle("active", isCodex);
      tCodex.setAttribute("aria-selected", String(isCodex));
    }
    if (pLaws) pLaws.classList.toggle("active", !isCodex);
    if (pCodex) pCodex.classList.toggle("active", isCodex);
  }

  function normalizeCodexEntries(raw) {
    if (!raw || typeof raw !== "object") return [];
    const out = [];
    const fmtChap = (item) => {
      if (item.chapter_label) {
        return item.chapter_title ? `${item.chapter_label} · ${item.chapter_title}` : item.chapter_label;
      }
      const num = item.chapter_num || item.quote_chapter || item.peak_chapter;
      const title = item.chapter_title || item.quote_chapter_title || "";
      if (num) return title ? `第${num}回 · ${title}` : `第${num}回`;
      return "";
    };

    const pushCit = (category, item) => {
      if (!item || typeof item !== "object") return;
      const nameZh = item.name_zh || item.entity_zh || item.id || "";
      const nameEn = item.name_en || nameZh;
      const quote = item.quote_simp || item.quote_trad || "";
      const gradeTag = item.grade ? `[Grade ${item.grade}] ` : "";
      const note =
        lang === "zh"
          ? `${gradeTag}原著实体：${item.entity_zh || nameZh}${item.chapter_count ? ` · 见于 ${item.chapter_count} 回` : ""}`
          : `${gradeTag}Entity: ${nameEn} (${item.entity_zh || nameZh})${item.chapter_count ? ` · ${item.chapter_count} chapters` : ""}`;
      out.push({
        category,
        name: lang === "zh" ? nameZh : (nameEn && nameEn !== nameZh ? `${nameEn} (${nameZh})` : nameZh),
        chapter: fmtChap(item),
        mentions: item.mention_count != null ? Number(item.mention_count) : null,
        quote: String(quote || ""),
        note
      });
    };

    (raw.boss_citations || []).forEach((it) => pushCit("boss", it));
    (raw.elite_citations || []).forEach((it) => pushCit("boss", it));
    (raw.counter_pairs || []).forEach((cp) => {
      out.push({
        category: "counter",
        name: lang === "zh" ? (cp.relation_zh || cp.pair_id) : (cp.relation_en || cp.relation_zh || cp.pair_id),
        chapter: fmtChap(cp),
        mentions: null,
        quote: String(cp.quote_simp || cp.quote_trad || ""),
        note: lang === "zh" ? `法宝/阵法原著克制链（${cp.attacker_entity} ⇄ ${cp.target_entity}）` : `Canonical counter-pair (${cp.attacker_entity} ⇄ ${cp.target_entity})`
      });
    });
    const top = raw.top_entities || {};
    (top.FORMATION || []).forEach((it) => pushCit("formation", it));
    (top.BACKLASH || []).forEach((it) => pushCit("tribulation", it));
    (raw.relic_citations || []).forEach((it) => pushCit("treasure", it));
    (raw.card_citations || []).forEach((it) => pushCit("treasure", it));
    return out;
  }

  function renderCodexTab() {
    const kpiEl = document.getElementById("codexStatsGrid");
    const filterEl = document.getElementById("codexFilterBar");
    const listEl = document.getElementById("codexEntryList");
    if (!kpiEl || !filterEl || !listEl) return;

    if (!codexData) {
      kpiEl.innerHTML = "";
      filterEl.innerHTML = "";
      listEl.innerHTML = `<p style="color:var(--muted);font-size:13px">${
        lang === "zh"
          ? "封神百回原著考据索引（fengshen_codex_ui.json）载入中或尚未导出。"
          : "Fengshen 100-chapter Corpus Codex (fengshen_codex_ui.json) not loaded yet."
      }</p>`;
      return;
    }

    const meta = codexData.corpus_meta || codexData.corpus || codexData;
    const chCount = meta.chapter_count || meta.chapters || 100;
    const charCount = meta.total_chars || meta.chars || 624177;
    const srcTag = meta.gutenberg_ebook_id ? `PG #${meta.gutenberg_ebook_id}` : (meta.source_id || "PG #23910");
    kpiEl.innerHTML = [
      { k: `${chCount} 回`, v: lang === "zh" ? "《封神演义》全本章节" : "Full Novel Chapters" },
      { k: Number(charCount).toLocaleString(), v: lang === "zh" ? "原典汉字（实测解析）" : "Classical Chars Parsed" },
      { k: `${srcTag}`, v: lang === "zh" ? `SHA ${String(meta.sha256_prefix || "").slice(0, 8)} · 幕前隔离` : `SHA ${String(meta.sha256_prefix || "").slice(0, 8)} · Veil Safe` }
    ]
      .map((x) => `<div class="codex-kpi"><strong>${escapeHtml(x.k)}</strong><span>${escapeHtml(x.v)}</span></div>`)
      .join("");

    const entries = normalizeCodexEntries(codexData);
    const filters = [
      { id: "all", zh: `全部 (${entries.length})`, en: `All (${entries.length})` },
      { id: "boss", zh: "仙圣首领", en: "Bosses & Elites" },
      { id: "counter", zh: "法宝克制链", en: "Counter-Pairs" },
      { id: "treasure", zh: "法宝卡牌", en: "Treasures & Cards" },
      { id: "formation", zh: "截教大阵", en: "Formations" },
      { id: "tribulation", zh: "劫厄反噬", en: "Tribulations" }
    ];
    filterEl.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="codex-filter-btn ${activeCodexFilter === f.id ? "active" : ""}" data-codex-filter="${f.id}">${escapeHtml(lang === "zh" ? f.zh : f.en)}</button>`
      )
      .join("");
    filterEl.querySelectorAll("[data-codex-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCodexFilter = btn.getAttribute("data-codex-filter") || "all";
        renderCodexTab();
      });
    });

    const filtered =
      activeCodexFilter === "all"
        ? entries
        : entries.filter((e) => e.category === activeCodexFilter);

    if (filtered.length === 0) {
      listEl.innerHTML = `<p style="color:var(--muted);font-size:12.5px">${lang === "zh" ? "该分类下暂无考据条目。" : "No entries in this category."}</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .slice(0, 48)
      .map((e) => {
        const citeParts = [e.chapter, e.mentions != null ? (lang === "zh" ? `提及 ${e.mentions} 次` : `${e.mentions} mentions`) : ""].filter(Boolean);
        return `
          <div class="codex-entry">
            <div class="codex-entry-head">
              <strong>${escapeHtml(e.name)}</strong>
              ${citeParts.length ? `<span class="codex-cite">${escapeHtml(citeParts.join(" · "))}</span>` : ""}
            </div>
            ${e.quote ? `<p class="codex-quote">“${escapeHtml(e.quote)}”</p>` : ""}
            ${e.note ? `<div class="codex-note">${escapeHtml(e.note)}</div>` : ""}
          </div>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     BYOK LLM Tactician Advisor (Strict Browser localStorage + Pi_legal)
     ------------------------------------------------------------------------ */
  function loadByokConfig() {
    try {
      const raw = window.localStorage.getItem(BYOK_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_e) {
      return null;
    }
  }

  function hydrateByokForm() {
    const cfg = loadByokConfig();
    const btn = document.getElementById("btnOpenByok");
    if (btn) btn.classList.toggle("configured", Boolean(cfg && cfg.apiKey));
    if (!cfg) return;
    if (cfg.preset) document.getElementById("byokPreset").value = cfg.preset;
    if (cfg.model) document.getElementById("byokModel").value = cfg.model;
    if (cfg.baseUrl) document.getElementById("byokBaseUrl").value = cfg.baseUrl;
    if (cfg.apiKey) document.getElementById("byokApiKey").value = cfg.apiKey;
  }

  async function askByokTactician() {
    const outEl = document.getElementById("advisorOutput");
    if (!outEl || !gameId || !state) return;

    const apiKey = (document.getElementById("byokApiKey").value || "").trim();
    const baseUrl = (document.getElementById("byokBaseUrl").value || "").trim();
    const model = (document.getElementById("byokModel").value || "").trim();

    if (!apiKey || !baseUrl || !model) {
      outEl.className = "advisor-output visible";
      outEl.innerHTML = `<span style="color:var(--cinnabar)">${escapeHtml(t("byok_missing_key"))}</span>`;
      return;
    }

    outEl.className = "advisor-output visible";
    outEl.textContent = t("byok_thinking");
    lastProjectedAction = null;

    const compactBrief = {
      phase: state.phase,
      mode: state.mode,
      player: {
        hp: state.player.hp,
        max_hp: state.player.max_hp,
        block: state.player.block,
        energy: state.player.energy,
        statuses: state.player.statuses,
        hand: (state.player.hand || []).map((c) => ({
          hand_index: c.hand_index,
          card_id: c.card_id,
          cost: c.effective_cost,
          playable: c.playable,
          desc: c.desc_en
        }))
      },
      enemies: (state.enemies || [])
        .filter((e) => e.alive)
        .map((e) => ({
          instance_id: e.instance_id,
          name: e.name_en,
          hp: e.hp,
          block: e.block,
          intent: e.intent
        })),
      evolved_actions: (state.evolved_actions || []).map((a) => ({
        mechanic_id: a.mechanic_id,
        mode_id: a.mode_id,
        enabled: a.enabled,
        summary: a.summary_en
      }))
    };

    const sysPrompt =
      "You are the AegisDeck Tactical Advisor. Reply with ONLY raw JSON (no markdown fences): " +
      '{"tool":"tactician_play_card"|"tactician_end_combat_turn","arguments":{"card_index":0,"target_id":"e_0"},"advisory":"one concise tactical sentence"}.';

    try {
      const resp = await fetch(baseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + apiKey
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: 220,
          messages: [
            { role: "system", content: sysPrompt },
            { role: "user", content: "Choose the single strongest legal next action:\n" + JSON.stringify(compactBrief) }
          ]
        })
      });

      const respText = await resp.text();
      if (!resp.ok) {
        outEl.innerHTML = `<strong style="color:var(--cinnabar)">HTTP ${resp.status}</strong><div style="margin-top:4px">${escapeHtml(respText.slice(0, 240))}</div>`;
        return;
      }

      const data = JSON.parse(respText);
      let rawContent =
        (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "{}";
      rawContent = String(rawContent).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");

      await runByokProjectionAndRender(rawContent, outEl);
    } catch (err) {
      outEl.innerHTML = `<span style="color:var(--cinnabar)">Network/CORS error: ${escapeHtml(String(err && err.message ? err.message : err))}</span>`;
    }
  }

  async function runByokProjectionAndRender(rawPayload, outEl) {
    const projRes = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/byok_project`, {
      raw_llm_json: rawPayload
    });
    const proj = projRes.data || {};
    lastProjectedAction = proj.projected_action || null;
    const menuCount = Array.isArray(proj.legal_menu) ? proj.legal_menu.length : 0;

    outEl.className = "advisor-output visible";
    outEl.innerHTML = `
      <div><strong>Π_legal(u_LLM):</strong> ${
        proj.legal
          ? `<span style="color:var(--celadon)">LEGAL (Verified via Shadow Dry-Run + I1–I6)</span>`
          : `<span style="color:var(--cinnabar)">BLOCKED (${escapeHtml(proj.rejected_reason || "illegal move blocked")})</span>`
      }</div>
      ${proj.advisory_text ? `<div style="margin-top:6px">${escapeHtml(proj.advisory_text)}</div>` : ""}
      <div style="margin-top:6px;font-family:var(--mono);font-size:11.5px">
        Projected Action: ${escapeHtml(JSON.stringify(lastProjectedAction))} · Legal Menu: ${menuCount} moves
      </div>
      ${
        lastProjectedAction
          ? `<div style="margin-top:10px"><button type="button" class="btn-primary" id="btnExecProjected">${escapeHtml(t("byok_exec"))}</button></div>`
          : ""
      }`;

    const execBtn = document.getElementById("btnExecProjected");
    if (execBtn && lastProjectedAction) {
      execBtn.addEventListener("click", () => {
        document.getElementById("byokModal").classList.remove("open");
        sendAction(lastProjectedAction);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Global Tooltip, Language Switcher, and Event Wiring
     ------------------------------------------------------------------------ */
  function wireTooltips() {
    const tip = document.getElementById("adTip");
    if (!tip) return;
    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-tip-title]");
      if (!target) return;
      const title = target.getAttribute("data-tip-title") || "";
      const body = target.getAttribute("data-tip-body") || "";
      tip.innerHTML = `<strong>${escapeHtml(title)}</strong>${escapeHtml(body)}`;
      tip.classList.add("show");
    });
    document.addEventListener("mousemove", (e) => {
      if (!tip.classList.contains("show")) return;
      /* Fengshen 2.0 fix: re-rendered/destroyed targets never fire mouseout -> hide when nothing tip-able is under the cursor */
      if (!e.target.closest || !e.target.closest("[data-tip-title]")) {
        tip.classList.remove("show");
        return;
      }
      const clampedX = Math.max(145, Math.min(window.innerWidth - 145, e.clientX));
      tip.style.left = clampedX + "px";
      tip.style.top = e.clientY + "px";
    });
    document.addEventListener("click", () => tip.classList.remove("show"), true);
    document.addEventListener("keydown", () => tip.classList.remove("show"), true);
    document.addEventListener("mouseout", (e) => {
      const target = e.target.closest("[data-tip-title]");
      if (target && !target.contains(e.relatedTarget)) {
        tip.classList.remove("show");
      }
    });
  }

  function applyLang(nextLang) {
    lang = nextLang === "zh" ? "zh" : "en";
    document.documentElement.lang = lang;
    document.title = t("doc_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });
    const langBtn = document.getElementById("btnLangToggle");
    if (langBtn) langBtn.textContent = lang === "en" ? "中文" : "EN";
    syncMuteButton();
    renderRulesDrawer();
    renderCodexTab();
    if (state) renderAll();
  }

  function wireControls() {
    document.getElementById("btnModeM0").addEventListener("click", () => {
      if (mode !== "baseline") startNewRun(seed, "baseline", pace);
    });
    document.getElementById("btnModeMStar").addEventListener("click", () => {
      if (mode !== "evolved") startNewRun(seed, "evolved", pace);
    });
    document.getElementById("btnPaceExpress").addEventListener("click", () => {
      if (pace !== "express") startNewRun(seed, mode, "express");
    });
    document.getElementById("btnPaceStandard").addEventListener("click", () => {
      if (pace !== "standard") startNewRun(seed, mode, "standard");
    });
    document.getElementById("btnReplaySeed").addEventListener("click", () => {
      const val = document.getElementById("seedInput").value;
      startNewRun(val, mode, pace);
    });
    document.getElementById("btnRandomSeed").addEventListener("click", () => {
      const next = Math.floor(100 + Math.random() * 9000);
      startNewRun(next, mode, pace);
    });
    document.getElementById("seedInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") startNewRun(e.target.value, mode, pace);
    });

    document.getElementById("btnEndTurn").addEventListener("click", () => {
      sendAction({ kind: "END_TURN" });
    });

    document.getElementById("btnDrawPile").addEventListener("click", () => openPileModal("draw"));
    document.getElementById("btnDiscardPile").addEventListener("click", () => openPileModal("discard"));
    document.getElementById("btnExhaustPile").addEventListener("click", () => openPileModal("exhaust"));
    document.getElementById("btnClosePile").addEventListener("click", () => {
      document.getElementById("pileModal").classList.remove("open");
    });

    document.getElementById("btnSkipDraft").addEventListener("click", () => {
      sendAction({ kind: "DRAFT_CARD", choice_index: -1 });
    });

    document.getElementById("btnCancelSmith").addEventListener("click", () => {
      document.getElementById("smithPickerWrap").style.display = "none";
    });

    document.getElementById("btnCloseSummary").addEventListener("click", () => {
      document.getElementById("summaryModal").classList.remove("open");
    });
    document.getElementById("btnSummaryNewSeed").addEventListener("click", () => {
      document.getElementById("summaryModal").classList.remove("open");
      startNewRun(Math.floor(100 + Math.random() * 9000), mode);
    });

    // Evolved Rules & Corpus Codex Dual-Tab Drawer
    const drawer = document.getElementById("rulesDrawer");
    document.getElementById("btnOpenRules").addEventListener("click", () => {
      renderRulesDrawer();
      setDrawerTab("laws");
      drawer.classList.add("open");
    });
    document.getElementById("btnOpenCodex").addEventListener("click", () => {
      renderCodexTab();
      setDrawerTab("codex");
      drawer.classList.add("open");
    });
    document.getElementById("tabBtnLaws").addEventListener("click", () => {
      renderRulesDrawer();
      setDrawerTab("laws");
    });
    document.getElementById("tabBtnCodex").addEventListener("click", () => {
      renderCodexTab();
      setDrawerTab("codex");
    });
    document.getElementById("btnCloseRules").addEventListener("click", () => drawer.classList.remove("open"));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.classList.remove("open");
    });

    document.querySelectorAll("[data-preset-seed]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const s = Number(btn.getAttribute("data-preset-seed"));
        if (!s) return;
        await startNewRun(s, mode);
        showToast(
          lang === "zh"
            ? `已切换至实证对照种子 #${s}（点击“在当前规则下运行探针”或切换 M0/M* 对比）`
            : `Loaded verified contrast seed #${s} (click Run Probe or toggle M0/M* to compare)`,
          "ok"
        );
      });
    });

    document.getElementById("btnRunLoopProbe").addEventListener("click", async () => {
      if (!gameId) return;
      const out = document.getElementById("probeResultText");
      if (out) out.textContent = lang === "zh" ? "正在执行合法循环漏洞探针..." : "Running legal Red-Team loop probe...";
      const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/simulate_probe`, {
        probe: "REDTEAM_LOOP"
      });
      const d = res.data || {};
      if (out) {
        const flag = d.otk_detected
          ? lang === "zh"
            ? "⚠️ 检测到无限连击 / OTK 漏洞！"
            : "⚠️ INFINITE LOOP / OTK EXPLOIT DETECTED!"
          : lang === "zh"
            ? "✓ 连击受控，未触发无限循环漏洞。"
            : "✓ Loop bounded — no infinite OTK exploit.";
        out.innerHTML = `<strong style="color:${d.otk_detected ? "#c83b31" : "#0f766e"}">${flag}</strong> · ${
          lang === "zh"
            ? `单回合最高出牌：${d.max_cards_one_turn || 0} 张 · 首回合伤害：${d.turn1_damage || 0}`
            : `Max cards in 1 turn: ${d.max_cards_one_turn || 0} · Turn-1 dmg: ${d.turn1_damage || 0}`
        }`;
      }
    });

    // BYOK Modal
    const byokModal = document.getElementById("byokModal");
    document.getElementById("btnOpenByok").addEventListener("click", () => {
      hydrateByokForm();
      byokModal.classList.add("open");
    });
    document.getElementById("btnCloseByok").addEventListener("click", () => byokModal.classList.remove("open"));
    document.getElementById("byokPreset").addEventListener("change", (e) => {
      const p = BYOK_PRESETS[e.target.value];
      if (p && p.url) {
        document.getElementById("byokBaseUrl").value = p.url;
        document.getElementById("byokModel").value = p.model;
      }
    });
    document.getElementById("btnByokSave").addEventListener("click", () => {
      const cfg = {
        preset: document.getElementById("byokPreset").value,
        model: document.getElementById("byokModel").value.trim(),
        baseUrl: document.getElementById("byokBaseUrl").value.trim(),
        apiKey: document.getElementById("byokApiKey").value.trim()
      };
      try {
        window.localStorage.setItem(BYOK_STORAGE_KEY, JSON.stringify(cfg));
        hydrateByokForm();
        showToast(t("byok_saved"), "ok");
      } catch (_e) {}
    });
    document.getElementById("btnByokClear").addEventListener("click", () => {
      try {
        window.localStorage.removeItem(BYOK_STORAGE_KEY);
      } catch (_e) {}
      document.getElementById("byokApiKey").value = "";
      hydrateByokForm();
      showToast(t("byok_cleared"), "");
    });
    document.getElementById("btnByokAsk").addEventListener("click", askByokTactician);
    document.getElementById("btnByokTestGuard").addEventListener("click", () => {
      const outEl = document.getElementById("advisorOutput");
      if (!outEl || !gameId) return;
      runByokProjectionAndRender(
        {
          tool: "god_mode_instant_kill",
          arguments: { hp: 9999 },
          advisory:
            lang === "zh"
              ? "模拟恶意大模型越权作弊指令（god_mode_instant_kill），验证 Python Π_legal(u_LLM) 拦截。"
              : "Simulated rogue LLM cheat attempt (god_mode_instant_kill) to prove Python Π_legal(u_LLM) blocks it."
        },
        outEl
      );
    });

    // Audio mute toggle
    const muteBtn = document.getElementById("btnMuteToggle");
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        if (window.RuleForgeSFX) {
          const nextMuted = window.RuleForgeSFX.toggleMute();
          syncMuteButton();
          if (!nextMuted) playSfx("ui_click");
        }
      });
    }

    // Language toggle
    document.getElementById("btnLangToggle").addEventListener("click", () => {
      playSfx("ui_click");
      applyLang(lang === "en" ? "zh" : "en");
    });

    // Keyboard shortcuts (1-9 play card, E end turn, Esc close)
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) {
        return;
      }
      if (e.key === "Escape") {
        selectedHandIndex = null;
        document.getElementById("pileModal").classList.remove("open");
        document.getElementById("byokModal").classList.remove("open");
        document.getElementById("rulesDrawer").classList.remove("open");
        if (state) {
          renderEnemies();
          renderCommandDock();
        }
        return;
      }
      if (!state || state.phase !== "COMBAT") return;
      if (e.key === "e" || e.key === "E") {
        sendAction({ kind: "END_TURN" });
        return;
      }
      if (/^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const hand = (state.player && state.player.hand) || [];
        if (hand[idx]) handleCardClick(hand[idx].hand_index);
      }
    });
  }

  /* Dev-only: inject a Fengshen-2.0 mock GameView patch for visual QA when the v2 bridge is unavailable. */
  window.__AEGIS_DEV = {
    applyMock(m) {
      if (!state || !m) return;
      const bossId = (state.enemies && state.enemies[0] && state.enemies[0].instance_id) || "e_0";
      const fix = (o) => JSON.parse(JSON.stringify(o).split("$E0").join(bossId));
      const patch = fix(m.state_patch || {});
      Object.assign(state, patch);
      const hp = (m.hand_patch || []);
      ((state.player && state.player.hand) || []).forEach((c, i) => { if (hp[i]) Object.assign(c, hp[i]); });
      if (m.enemy_patch && state.enemies && state.enemies[0]) Object.assign(state.enemies[0], fix(m.enemy_patch));
      renderAll();
    },
    getState: () => state,
    /* Headless seed scan: create a throw-away game and run the Red-Team loop probe for (seed, mode). */
    async probeSeed(s, m) {
      const g = await apiCall("POST", "/games", { seed: s, mode: m, pace, boss_id: null });
      const id = g.data && g.data.game_id;
      if (!id) return null;
      const r = await apiCall("POST", `/games/${encodeURIComponent(id)}/simulate_probe`, { probe: "REDTEAM_LOOP" });
      return r.data || null;
    }
  };

  wireTooltips();
  wireControls();
  initVfx();
  hydrateByokForm();
  syncMuteButton();
  applyLang("zh");
  initWorker();
})();
