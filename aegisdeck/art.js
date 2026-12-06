/* ==========================================================================
   AegisDeck: Fengshen Edition (封神演义 · 阐截斗法)
   Style-B Dark Xuan-Ink & Gilded Talisman (dark_xuan_gilded) Asset Library
   Asset-backed WebP renderer (zero stick-figure character/card SVGs) +
   crisp tactical UI icons & bilingual Fengshen status metadata.
   ========================================================================== */
(function (global) {
  "use strict";

  const ART_VER = "?v=6";

  const PALETTE = {
    ink: "#0c1118",
    inkSoft: "#c7bfaa",
    paper: "#111923",
    cream: "#ece4cf",
    celadon: "#14b8a6",
    celadonLight: "#2dd4bf",
    cinnabar: "#ef4444",
    cinnabarLight: "#f26255",
    ochre: "#e6b95c",
    ochreLight: "#f8dd9a",
    gold: "#e6b95c",
    goldBright: "#f8dd9a",
    indigo: "#86a5e8",
    indigoLight: "#cfdcff",
    slate: "#8d98a6"
  };

  /* Verified 12 Style-B dark_xuan_gilded WebP assets emitted by src/ruleforge_art/foundry_2d.py */
  const ASSETS = {
    arena_dark_juelong: { relpath: "assets/art/arena_dark_juelong.webp", vfx: "law_pulse", sfx: "law_chime" },
    hero_chan_dark: { relpath: "assets/art/hero_chan_dark.webp", vfx: "sword_slash", sfx: "sword_slash" },
    boss_wenzhong_dark: { relpath: "assets/art/boss_wenzhong_dark.webp", vfx: "lightning_whip", sfx: "thunder_whip" },
    boss_sanxiao_dark: { relpath: "assets/art/boss_sanxiao_dark.webp", vfx: "treasure_burst", sfx: "treasure_chime" },
    boss_tongtian_dark: { relpath: "assets/art/boss_tongtian_dark.webp", vfx: "sword_slash", sfx: "sword_slash" },
    enemy_jie_guardian_dark: { relpath: "assets/art/enemy_jie_guardian_dark.webp", vfx: "seal_slam", sfx: "seal_thud" },
    card_dark_seal: { relpath: "assets/art/card_dark_seal.webp", vfx: "seal_slam", sfx: "seal_thud" },
    card_dark_sword: { relpath: "assets/art/card_dark_sword.webp", vfx: "sword_slash", sfx: "sword_slash" },
    card_dark_banner: { relpath: "assets/art/card_dark_banner.webp", vfx: "banner_ward", sfx: "jade_bell" },
    card_dark_luobao: { relpath: "assets/art/card_dark_luobao.webp", vfx: "treasure_burst", sfx: "treasure_chime" },
    card_dark_fusion: { relpath: "assets/art/card_dark_fusion.webp", vfx: "treasure_burst", sfx: "treasure_chime" },
    card_dark_curse: { relpath: "assets/art/card_dark_curse.webp", vfx: "curse_mist", sfx: "curse_whisper" }
  };

  /* Legacy Style-A / v1-bridge art_key aliases -> Style-B assets (keeps the v1 Pyodide bridge rendering until v2 ships) */
  const LEGACY_ALIAS = {
    arena_juelong: "arena_dark_juelong",
    hero_chan_disciple: "hero_chan_dark",
    boss_wen_zhong: "boss_wenzhong_dark",
    boss_san_xiao: "boss_sanxiao_dark",
    boss_tongtian: "boss_tongtian_dark",
    elite_zhao_gongming: "enemy_jie_guardian_dark",
    enemy_ten_array_lord: "enemy_jie_guardian_dark",
    enemy_mojia_general: "enemy_jie_guardian_dark",
    card_fantian_seal: "card_dark_seal",
    card_yuxu_sword: "card_dark_sword",
    card_xinghuang_banner: "card_dark_banner",
    card_luobao_coin: "card_dark_luobao",
    card_fire_hood: "card_dark_fusion",
    card_plague_gourd: "card_dark_curse",
    card_taiji_scroll: "card_dark_banner",
    card_curse_tribulation: "card_dark_curse"
  };

  function canonKey(key) {
    if (!key) return null;
    if (ASSETS[key]) return key;
    const a = LEGACY_ALIAS[key];
    return a && ASSETS[a] ? a : null;
  }

  function setManifest(manifestObj) {
    if (!manifestObj || !manifestObj.assets) return;
    Object.entries(manifestObj.assets).forEach(([id, entry]) => {
      if (entry && entry.relpath) {
        ASSETS[id] = {
          relpath: entry.relpath,
          vfx: entry.vfx_preset || (ASSETS[id] && ASSETS[id].vfx) || "sword_slash",
          sfx: entry.sfx_cue || (ASSETS[id] && ASSETS[id].sfx) || "sword_slash"
        };
      }
    });
  }

  function assetUrl(artKey) {
    const entry = ASSETS[canonKey(artKey) || "hero_chan_dark"] || ASSETS.hero_chan_dark;
    const rel = String(entry.relpath || "").replace(/^\.?\//, "");
    return "./" + rel + ART_VER;
  }

  function escapeAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ------------------------------------------------------------------------
     1. Hero Gongbi Portrait — 阐教破阵弟子 (Chan Sect Disciple)
     ------------------------------------------------------------------------ */
  function resolveHeroArtKey(opts) {
    return canonKey(opts && opts.art_key) || "hero_chan_dark";
  }

  function wardHaloSvg(tone) {
    const stroke = tone === "indigo" ? PALETTE.indigo : tone === "ochre" ? PALETTE.ochre : PALETTE.celadon;
    const fill =
      tone === "indigo"
        ? "rgba(44, 82, 140, 0.09)"
        : tone === "ochre"
          ? "rgba(180, 116, 34, 0.09)"
          : "rgba(15, 118, 110, 0.09)";
    return `
      <svg class="actor-ward-halo" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="110,16 176,44 204,110 176,176 110,204 44,176 16,110 44,44" stroke="${stroke}" stroke-width="2.4" stroke-dasharray="9 6" fill="${fill}" />
        <polygon points="110,30 166,54 190,110 166,166 110,190 54,166 30,110 54,54" stroke="${PALETTE.gold}" stroke-width="1.3" opacity="0.72" />
      </svg>`;
  }

  function heroHtml(opts) {
    const hasBlock = Boolean(opts && opts.block > 0);
    const isEvolved = Boolean(opts && opts.mode === "evolved");
    const artKey = resolveHeroArtKey(opts);
    const alt = (opts && opts.alt) || "Chan Sect Disciple";
    return `
      <div class="actor-sprite-stage ${hasBlock ? "has-ward" : ""}">
        <div class="actor-ground-shadow"></div>
        ${hasBlock ? wardHaloSvg(isEvolved ? "celadon" : "ochre") : ""}
        <img class="actor-sprite-img hero-sprite" src="${assetUrl(artKey)}" alt="${escapeAttr(alt)}" decoding="async" draggable="false" />
      </div>`;
  }

  /* ------------------------------------------------------------------------
     2. Fengshen Enemy & Boss Gongbi Portraits (Catalog art_key first + fallback)
     ------------------------------------------------------------------------ */
  function resolveEnemyArtKey(enemy) {
    const direct = canonKey(enemy && enemy.art_key);
    if (direct && direct !== "hero_chan_dark") return direct;
    return canonKey(resolveEnemyArtKeyLegacy(enemy)) || "enemy_jie_guardian_dark";
  }

  function resolveEnemyArtKeyLegacy(enemy) {
    if (enemy && enemy.art_key && LEGACY_ALIAS[enemy.art_key]) {
      return enemy.art_key;
    }
    const raw = [enemy && enemy.enemy_id, enemy && enemy.id, enemy && enemy.tier, enemy && enemy.archetype]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (raw.includes("tongtian") || raw.includes("zhuxian") || raw.includes("patriarch")) return "boss_tongtian";
    if (raw.includes("san_xiao") || raw.includes("sanxiao") || raw.includes("yunxiao") || raw.includes("huanghe")) return "boss_san_xiao";
    if (raw.includes("wen_zhong") || raw.includes("wenzhong") || raw.includes("taishi") || raw.includes("juelong")) return "boss_wen_zhong";
    if (raw.includes("boss")) return "boss_tongtian";
    if (raw.includes("zhao_gongming") || raw.includes("gongming") || raw.includes("kong_xuan") || raw.includes("yu_yuan") || raw.includes("elite")) {
      return "elite_zhao_gongming";
    }
    if (
      raw.includes("tianjun") ||
      raw.includes("shitianjun") ||
      raw.includes("lv_yue") ||
      raw.includes("lvyue") ||
      raw.includes("shen_gongbao") ||
      raw.includes("yao_bin") ||
      raw.includes("luo_xuan") ||
      raw.includes("hongsha") ||
      raw.includes("plague") ||
      raw.includes("curse")
    ) {
      return "enemy_ten_array_lord";
    }
    return "enemy_mojia_general";
  }

  function enemyHtml(enemy) {
    const artKey = resolveEnemyArtKey(enemy);
    const hasBlock = Boolean(enemy && enemy.block > 0);
    const tier = String((enemy && enemy.tier) || "normal").toLowerCase();
    const alt = (enemy && enemy.name) || artKey;
    return `
      <div class="actor-sprite-stage enemy-tier-${escapeAttr(tier)} ${hasBlock ? "has-ward" : ""}">
        <div class="actor-ground-shadow ${tier === "boss" ? "boss-shadow" : ""}"></div>
        ${hasBlock ? wardHaloSvg("indigo") : ""}
        <img class="actor-sprite-img enemy-sprite ${tier === "boss" ? "is-boss" : ""}" src="${assetUrl(artKey)}" alt="${escapeAttr(alt)}" decoding="async" draggable="false" />
      </div>`;
  }

  /* ------------------------------------------------------------------------
     3. Fengshen Card Gongbi Vignettes (Catalog art_key first + deterministic fallback)
     ------------------------------------------------------------------------ */
  function resolveCardArtKey(card) {
    const direct = canonKey(card && card.art_key);
    if (direct) return direct;
    const cid = String((card && (card.card_id || card.id)) || "").toLowerCase();
    if (cid.startsWith("fused_")) return "card_dark_fusion";
    if (cid.startsWith("stolen_")) return "card_dark_luobao";
    return canonKey(resolveCardArtKeyLegacy(card)) || "card_dark_sword";
  }

  function resolveCardArtKeyLegacy(card) {
    if (card && card.art_key && LEGACY_ALIAS[card.art_key]) {
      return card.art_key;
    }
    const type = String((card && (card.card_type || card.type)) || "attack").toLowerCase();
    const id = String((card && (card.card_id || card.id || card.name)) || "").toLowerCase();

    if (type === "curse" || type === "status" || id.includes("curse") || id.includes("hongsha") || id.includes("luohun") || id.includes("sanhua") || id.includes("hunluan")) {
      return "card_curse_tribulation";
    }
    if (id.includes("luobao") || id.includes("coin") || id.includes("zongdi") || id.includes("jinqian") || id.includes("dinghai") || id.includes("qiankun")) {
      return "card_luobao_coin";
    }
    if (id.includes("fantian") || id.includes("seal") || id.includes("yin") || id.includes("dashen") || id.includes("whip") || id.includes("heavy") || id.includes("sunder")) {
      return "card_fantian_seal";
    }
    if (id.includes("jiulong") || id.includes("fire") || id.includes("huo") || id.includes("burn") || id.includes("flame") || id.includes("yan")) {
      return "card_fire_hood";
    }
    if (id.includes("wenhuang") || id.includes("poison") || id.includes("venom") || id.includes("plague") || id.includes("dulan") || id.includes("toxic")) {
      return "card_plague_gourd";
    }
    if (id.includes("taiji") || type === "power") {
      return "card_taiji_scroll";
    }
    if (type === "skill" || id.includes("qi") || id.includes("banner") || id.includes("guard") || id.includes("ward") || id.includes("huntian")) {
      return "card_xinghuang_banner";
    }
    return "card_yuxu_sword";
  }

  function cardArtHtml(card) {
    const artKey = resolveCardArtKey(card);
    const alt = (card && (card.name_zh || card.name_en || card.name || card.card_id)) || artKey;
    return `<img class="card-art-img" src="${assetUrl(artKey)}" alt="${escapeAttr(alt)}" loading="lazy" decoding="async" draggable="false" />`;
  }

  /* ------------------------------------------------------------------------
     4. VFX & SFX Cue Resolvers (Reads backend presentation tags first)
     ------------------------------------------------------------------------ */
  function getCardVfxSfx(card) {
    const artKey = resolveCardArtKey(card);
    const assetDef = ASSETS[artKey] || ASSETS.card_dark_sword;
    const cType = String((card && (card.card_type || card.type)) || "attack").toLowerCase();
    const vfxPreset = (card && card.vfx_preset) || assetDef.vfx || (cType === "skill" ? "banner_ward" : "sword_slash");
    const sfxCue = (card && card.sfx_cue) || assetDef.sfx || vfxPreset;
    const trailColor =
      cType === "attack"
        ? PALETTE.cinnabar
        : cType === "skill"
          ? PALETTE.celadon
          : cType === "power"
            ? PALETTE.gold
            : PALETTE.ink;
    return { vfxPreset, sfxCue, trailColor, artKey };
  }

  function getEnemyVfxSfx(enemy) {
    const artKey = resolveEnemyArtKey(enemy);
    const assetDef = ASSETS[artKey] || ASSETS.enemy_jie_guardian_dark;
    return {
      vfxPreset: (enemy && enemy.vfx_preset) || assetDef.vfx || "sword_slash",
      sfxCue: (enemy && enemy.sfx_cue) || assetDef.sfx || "sword_slash",
      artKey
    };
  }

  /* ------------------------------------------------------------------------
     5. Crisp Tactical UI Icons (Intent Telegraphs & Audio Mute)
     ------------------------------------------------------------------------ */
  function intentIcon(intentType) {
    const t = String(intentType || "attack").toLowerCase();
    if (t.includes("attack") && (t.includes("block") || t.includes("defend"))) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M8 15l8-8M14 7h2v2"/></svg>`;
    }
    if (t.includes("multi") || t.includes("flurry") || t.includes("barrage")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L19 5M15 5h4v4M4 5l15 15M5 15v4h4"/></svg>`;
    }
    if (t.includes("attack") || t.includes("strike") || t.includes("heavy") || t.includes("damage")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>`;
    }
    if (t.includes("block") || t.includes("defend") || t.includes("fortify") || t.includes("guard")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z"/></svg>`;
    }
    if (t.includes("debuff") || t.includes("curse") || t.includes("hex") || t.includes("poison") || t.includes("burn")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M5.6 5.6l2.8 2.8M3 12h4M18.4 5.6l-2.8 2.8M21 12h-4"/><circle cx="12" cy="14" r="5"/></svg>`;
    }
    if (t.includes("buff") || t.includes("escalat") || t.includes("ritual") || t.includes("charge")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/><path d="M5 19h14"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.8-2.5 2-2.5 4M12 17.5h.01"/></svg>`;
  }

  function soundIcon(muted) {
    if (muted) {
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     6. Fengshen Status Metadata (Bilingual + Dynamic Catalog Override)
     ------------------------------------------------------------------------ */
  const STATUS_META = {
    vulnerable: {
      tone: "cinnabar",
      en: { label: "Shattered Guard", desc: "Takes +50% damage from incoming attacks." },
      zh: { label: "破防", desc: "受到的攻击伤害提高 50%。" }
    },
    weak: {
      tone: "indigo",
      en: { label: "Qi Drain", desc: "Deals 25% less attack damage." },
      zh: { label: "气虚", desc: "造成的攻击伤害降低 25%。" }
    },
    frail: {
      tone: "ochre",
      en: { label: "Spirit Stasis", desc: "Gains 25% less Block from cards." },
      zh: { label: "灵滞", desc: "从卡牌获得的护盾降低 25%。" }
    },
    poison: {
      tone: "celadon",
      en: { label: "Plague Venom", desc: "Loses HP equal to stacks at start of turn (ignores Block), decays -1." },
      zh: { label: "瘟毒", desc: "回合开始失去等同层数的生命（无视护盾），随后减 1 层。" }
    },
    burn: {
      tone: "cinnabar",
      en: { label: "Karma Flame", desc: "Takes fire damage at end of turn (Block applies), decays -1." },
      zh: { label: "业火", desc: "回合结束受到火焰伤害（护盾可抵挡），随后减 1 层。" }
    },
    thorns: {
      tone: "ochre",
      en: { label: "Sword Aura", desc: "Deals damage back whenever struck by an attack." },
      zh: { label: "剑罡", desc: "受到攻击时对攻击者反伤。" }
    },
    strength: {
      tone: "cinnabar",
      en: { label: "Sword Intent", desc: "Adds stacks to all attack damage dealt." },
      zh: { label: "剑意", desc: "所有攻击伤害附加等同层数的数值。" }
    },
    ritual: {
      tone: "cinnabar",
      en: { label: "Array Surge", desc: "Gains escalating Sword Intent at end of turn." },
      zh: { label: "蓄阵", desc: "每回合结束持续叠加剑意。" }
    },
    regen: {
      tone: "celadon",
      en: { label: "Golden Body", desc: "Heals HP equal to stacks at end of turn, decays -1." },
      zh: { label: "金身", desc: "回合结束恢复等同层数的生命，随后减 1 层。" }
    }
  };

  function statusMeta(key, lang, catalogStatuses) {
    const k = String(key || "").toLowerCase().replace(/[^a-z0-9_]/g, "");
    const m = STATUS_META[k];
    const l = lang === "zh" ? "zh" : "en";
    const catEntry = catalogStatuses && catalogStatuses[k];
    if (catEntry) {
      return {
        tone: (m && m.tone) || (catEntry.polarity === "BUFF" ? "celadon" : "cinnabar"),
        label: (l === "zh" ? catEntry.name_zh : catEntry.name_en) || (m && m[l].label) || k,
        desc: (m && m[l].desc) || catEntry.formula_note || ""
      };
    }
    if (m) return { tone: m.tone, label: m[l].label, desc: m[l].desc };
    const pretty = String(key || "Status").replace(/_/g, " ");
    return {
      tone: "ink",
      label: pretty.charAt(0).toUpperCase() + pretty.slice(1),
      desc: l === "zh" ? `生效中的状态：${pretty}` : `Active combat status: ${pretty}`
    };
  }

  global.AegisArt = {
    PALETTE,
    ASSETS,
    setManifest,
    assetUrl,
    resolveHeroArtKey,
    resolveEnemyArtKey,
    resolveCardArtKey,
    heroHtml,
    enemyHtml,
    cardArtHtml,
    heroSvg: heroHtml,
    enemySvg: enemyHtml,
    cardArtSvg: cardArtHtml,
    getCardVfxSfx,
    getEnemyVfxSfx,
    intentIcon,
    soundIcon,
    statusMeta
  };
})(window);
