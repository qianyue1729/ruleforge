/* ==========================================================================
   AegisDeck: Fengshen Edition (封神演义 · 阐截斗法)
   Bespoke Warm Xuan-Paper & Mineral-Ink SVG Illustration Library
   Hand-drawn artwork for 阐教破阵弟子, 闻仲, 三霄娘娘, 通天教主, 赵公明,
   十天君, 吕岳, 罗宣, 魔家四将, and iconic 封神法宝 card emblems.
   ========================================================================== */
(function (global) {
  "use strict";

  const PALETTE = {
    ink: "#1c1917",
    inkSoft: "#3a404b",
    paper: "#fffdf9",
    cream: "#f5efe1",
    celadon: "#0f766e",
    celadonLight: "#d9f0ec",
    cinnabar: "#c83b31",
    cinnabarLight: "#fdeae8",
    ochre: "#b47422",
    ochreLight: "#f9ecd3",
    indigo: "#2c528c",
    indigoLight: "#e7eef8",
    slate: "#676d78"
  };

  /* ------------------------------------------------------------------------
     1. Hero Illustration — 阐教破阵弟子 (Chan Sect Disciple)
     Crane-feather robe, Lotus Daoist crown, Apricot-Yellow Banner (杏黄旗),
     Bagua shield aura when Block > 0, and immortal flying sword stylus.
     ------------------------------------------------------------------------ */
  function heroSvg(opts) {
    const hasBlock = (opts && opts.block > 0) || false;
    const isEvolved = (opts && opts.mode === "evolved") || false;
    const shieldStroke = isEvolved ? PALETTE.celadon : PALETTE.ochre;
    const auraOpacity = hasBlock ? "1" : "0";

    return `
    <svg class="actor-svg hero-svg" viewBox="0 0 216 218" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Ink-wash ground shadow -->
      <ellipse cx="106" cy="198" rx="64" ry="10" fill="rgba(28,25,23,0.10)" />
      <!-- Celadon/Ochre Eight-Trigram (Bagua) Shield Aura when Block > 0 -->
      <g class="hero-shield-aura" style="opacity:${auraOpacity}">
        <polygon points="106,28 164,52 188,110 164,168 106,192 48,168 24,110 48,52" stroke="${shieldStroke}" stroke-width="2.2" stroke-dasharray="8 5" fill="${isEvolved ? "rgba(15,118,110,0.06)" : "rgba(180,116,34,0.06)"}" filter="url(#adRough)" />
      </g>
      <!-- Floating Apricot-Yellow Banner (杏黄旗) behind left shoulder -->
      <g class="float-card-a" filter="url(#adRough)">
        <line x1="34" y1="36" x2="46" y2="128" stroke="#1c1917" stroke-width="2.2" stroke-linecap="round" />
        <path d="M35 40 Q14 48 16 74 Q30 70 40 78 Z" fill="#f9ecd3" stroke="#b47422" stroke-width="2" stroke-linejoin="round" />
        <circle cx="27" cy="59" r="3.4" fill="#c83b31" />
      </g>
      <!-- Floating Jade Talisman Card (玉虚灵符) behind right shoulder -->
      <g class="float-card-b" filter="url(#adRough)">
        <rect x="160" y="50" width="24" height="36" rx="4" transform="rotate(14 172 68)" fill="#f3faf8" stroke="#0f766e" stroke-width="1.9" />
        <path d="M167 60 L177 62 M172 56 L170 76 M166 70 Q172 67 177 72" stroke="#0f766e" stroke-width="1.5" stroke-linecap="round" />
      </g>
      <!-- Daoist Robes & Flowing Sleeves -->
      <g filter="url(#adRough)">
        <path d="M56 190 L69 104 Q106 88 143 104 L156 190 Q106 198 56 190 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" stroke-linejoin="round" />
        <!-- Wide crane-wing Daoist lapel -->
        <path d="M70 104 L106 136 L142 104 L148 134 Q106 150 64 134 Z" fill="${isEvolved ? "#e5f4f1" : "#f7efe0"}" stroke="#1c1917" stroke-width="2.1" stroke-linejoin="round" />
        <path d="M84 114 L122 152" stroke="${isEvolved ? PALETTE.celadon : PALETTE.ochre}" stroke-width="2.4" stroke-linecap="round" />
        <path d="M74 146 Q106 156 138 146" stroke="${isEvolved ? PALETTE.celadon : PALETTE.cinnabar}" stroke-width="3.2" stroke-linecap="round" />
        <!-- Calm Immortal Face & Lotus Hairpin Crown (莲花道冠) -->
        <circle cx="106" cy="76" r="21" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" />
        <path d="M86 68 Q106 54 126 68" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <!-- Topknot & Jade Hairpin -->
        <path d="M95 56 Q106 38 117 56 Z" fill="#1c1917" />
        <line x1="88" y1="47" x2="124" y2="47" stroke="#b47422" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="106" cy="46" r="3.4" fill="${isEvolved ? PALETTE.celadon : PALETTE.cinnabar}" />
        <!-- Serene resolute eyes -->
        <path d="M93 76 Q98 73 102 76" stroke="#1c1917" stroke-width="2.2" stroke-linecap="round" />
        <path d="M110 76 Q115 73 119 76" stroke="#1c1917" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="97.5" cy="80.5" r="2" fill="#1c1917" />
        <circle cx="114.5" cy="80.5" r="2" fill="#1c1917" />
        <!-- Left Hand holding Engraved Taiji/Bagua Ward Buckler -->
        <g transform="translate(116 114)">
          <circle cx="28" cy="36" r="28" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" />
          <circle cx="28" cy="36" r="21" fill="${isEvolved ? "#d9f0ec" : "#f9ecd3"}" stroke="${shieldStroke}" stroke-width="1.8" />
          <!-- Yin-Yang Taiji curve -->
          <path d="M28 17 A19 19 0 0 1 28 55 A9.5 9.5 0 0 1 28 36 A9.5 9.5 0 0 0 28 17 Z" fill="${shieldStroke}" opacity="0.88" />
          <circle cx="28" cy="26.5" r="3" fill="#fffdf9" />
          <circle cx="28" cy="45.5" r="3" fill="${shieldStroke}" />
        </g>
        <!-- Right Hand wielding Immortal Flying Sword / Brush Blade -->
        <path d="M58 130 L34 148 L42 155 L65 138" fill="#fffdf9" stroke="#1c1917" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M26 94 L46 160" stroke="#1c1917" stroke-width="3" stroke-linecap="round" />
        <path d="M21 76 L32 96 L22 98 Z" fill="#0f766e" stroke="#1c1917" stroke-width="1.6" stroke-linejoin="round" />
        <path d="M36 146 L52 141" stroke="#b47422" stroke-width="2.8" stroke-linecap="round" />
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     2. Fengshen Enemy & Boss Archetype Illustrations (Language-Invariant IDs)
     ------------------------------------------------------------------------ */
  function pickEnemyArchetype(enemy) {
    const idKey = String((enemy && enemy.id) || "").toLowerCase();
    const metaKey = [enemy && enemy.archetype, enemy && enemy.tier, enemy && enemy.role]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const raw = (idKey + " " + metaKey).trim();

    // 3 Iconic Fengshen Act Bosses
    if (raw.includes("tongtian") || raw.includes("zhuxian") || raw.includes("patriarch")) {
      return "boss_tongtian";
    }
    if (raw.includes("sanxiao") || raw.includes("san_xiao") || raw.includes("huanghe") || raw.includes("yunxiao") || raw.includes("qiongxiao") || raw.includes("bixiao") || raw.includes("three_immortal") || raw.includes("three_sister")) {
      return "boss_sanxiao";
    }
    if (raw.includes("wenzhong") || raw.includes("wen_zhong") || raw.includes("taishi") || raw.includes("juelong") || raw.includes("grand_preceptor")) {
      return "boss_wenzhong";
    }
    if (raw.includes("boss") || raw.includes("sovereign") || raw.includes("leviathan") || raw.includes("chronos")) {
      return "boss_tongtian";
    }

    // Iconic Jie Sect Elites & Minions
    if (raw.includes("zhao_gongming") || raw.includes("gongming") || raw.includes("dinghai") || raw.includes("pearl")) {
      return "zhao_gongming";
    }
    if (raw.includes("lvyue") || raw.includes("lv_yue") || raw.includes("wenhuang") || raw.includes("plague") || raw.includes("poison") || raw.includes("venom") || raw.includes("blight") || raw.includes("miasma")) {
      return "lvyue_plague";
    }
    if (raw.includes("luoxuan") || raw.includes("luo_xuan") || raw.includes("huoling") || raw.includes("fire") || raw.includes("ember") || raw.includes("cinder") || raw.includes("burn") || raw.includes("yan")) {
      return "luoxuan_fire";
    }
    if (raw.includes("tianjun") || raw.includes("shijue") || raw.includes("shitianjun") || raw.includes("shen_gongbao") || raw.includes("qin_wan") || raw.includes("yuan_jiao") || raw.includes("yao_bin") || raw.includes("wang_bian") || raw.includes("zhang_shao") || raw.includes("hongsha") || raw.includes("luohun") || raw.includes("hex") || raw.includes("scribe") || raw.includes("ritual") || raw.includes("curse")) {
      return "tianjun_banner";
    }
    if (raw.includes("moli") || raw.includes("mo_li") || raw.includes("yu_yuan") || raw.includes("brute") || raw.includes("iron") || raw.includes("shield") || raw.includes("juggernaut") || raw.includes("bulwark") || raw.includes("heavy") || raw.includes("warder") || raw.includes("titan") || raw.includes("general")) {
      return "moli_guardian";
    }
    if (raw.includes("crossbow") || raw.includes("archer") || raw.includes("sniper") || raw.includes("bow") || raw.includes("deng_chan") || raw.includes("deng_chanyu") || raw.includes("stone")) {
      return "archer";
    }
    if (raw.includes("raider") || raw.includes("stalker") || raw.includes("hound") || raw.includes("swift") || raw.includes("assassin") || raw.includes("blade") || raw.includes("tuxing") || raw.includes("yin_jiao") || raw.includes("yu_hua") || raw.includes("zhang_kui") || raw.includes("gaolan")) {
      return "raider";
    }
    if (raw.includes("elite")) {
      return "zhao_gongming";
    }

    // Language-invariant fallback hash strictly on enemy.id
    let h = 0;
    for (let i = 0; i < idKey.length; i++) h = (h * 31 + idKey.charCodeAt(i)) >>> 0;
    const pool = ["tianjun_banner", "moli_guardian", "raider", "lvyue_plague", "luoxuan_fire", "archer"];
    return pool[h % pool.length];
  }

  function enemySvg(enemy) {
    const kind = pickEnemyArchetype(enemy);
    const hasBlock = (enemy && enemy.block > 0) || false;
    const aura = hasBlock
      ? `<ellipse cx="110" cy="112" rx="76" ry="80" stroke="#2c528c" stroke-width="2.2" stroke-dasharray="7 5" fill="rgba(44,82,140,0.05)" filter="url(#adRough)" />`
      : "";

    // BOSS 1: 通天教主 · 诛仙剑阵 (Four Immortal-Slaying Swords Halo)
    if (kind === "boss_tongtian") {
      return `
      <svg class="actor-svg enemy-svg enemy-boss" viewBox="0 0 226 222" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="113" cy="204" rx="78" ry="11" fill="rgba(200,59,49,0.14)" />
        ${aura}
        <g filter="url(#adRough)">
          <!-- Grand Zhuxian Sword Array Circle -->
          <circle cx="113" cy="98" r="76" stroke="#c83b31" stroke-width="2.3" stroke-dasharray="10 5 3 5" opacity="0.82" />
          <circle cx="113" cy="98" r="64" stroke="#b47422" stroke-width="1.5" opacity="0.65" />
          <!-- Four Immortal-Slaying Flying Swords (诛仙/戮仙/陷仙/绝仙) -->
          <g transform="translate(26 36) rotate(-35)"><path d="M0 0 L8 -18 L16 0 L10 38 L6 38 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="1.9" /><line x1="0" y1="32" x2="16" y2="32" stroke="#1c1917" stroke-width="2" /></g>
          <g transform="translate(186 28) rotate(35)"><path d="M0 0 L8 -18 L16 0 L10 38 L6 38 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="1.9" /><line x1="0" y1="32" x2="16" y2="32" stroke="#1c1917" stroke-width="2" /></g>
          <g transform="translate(18 118) rotate(-70)"><path d="M0 0 L7 -15 L14 0 L9 32 L5 32 Z" fill="#f9ecd3" stroke="#b47422" stroke-width="1.8" /><line x1="0" y1="26" x2="14" y2="26" stroke="#1c1917" stroke-width="1.8" /></g>
          <g transform="translate(198 106) rotate(70)"><path d="M0 0 L7 -15 L14 0 L9 32 L5 32 Z" fill="#f9ecd3" stroke="#b47422" stroke-width="1.8" /><line x1="0" y1="26" x2="14" y2="26" stroke="#1c1917" stroke-width="1.8" /></g>
          <!-- Patriarch Towering Robe -->
          <path d="M52 194 L68 96 Q113 78 158 96 L174 194 Q113 204 52 194 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="3" stroke-linejoin="round" />
          <path d="M68 98 L113 136 L158 98 L150 154 L113 172 L76 154 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="2.1" />
          <!-- Patriarch Head, Whisker & High Dao Crown -->
          <circle cx="113" cy="70" r="22" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" />
          <path d="M96 52 L104 28 L113 38 L122 28 L130 52 Z" fill="#1c1917" stroke="#b47422" stroke-width="1.8" stroke-linejoin="round" />
          <circle cx="113" cy="44" r="4" fill="#c83b31" />
          <line x1="99" y1="67" x2="108" y2="70" stroke="#c83b31" stroke-width="2.6" stroke-linecap="round" />
          <line x1="127" y1="67" x2="118" y2="70" stroke="#c83b31" stroke-width="2.6" stroke-linecap="round" />
          <path d="M104 86 Q113 108 122 86" stroke="#1c1917" stroke-width="2.4" fill="none" />
          <!-- Qingping Sword held across chest -->
          <line x1="56" y1="138" x2="170" y2="122" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="113" cy="130" r="6" fill="#c83b31" stroke="#1c1917" stroke-width="1.8" />
        </g>
      </svg>`;
    }

    // BOSS 2: 闻仲 · 绝龙岭太师 (Third Eye + Twin Golden Ridged Maces 雌雄双鞭)
    if (kind === "boss_wenzhong") {
      return `
      <svg class="actor-svg enemy-svg enemy-boss" viewBox="0 0 224 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="112" cy="202" rx="74" ry="10" fill="rgba(180,116,34,0.16)" />
        ${aura}
        <g filter="url(#adRough)">
          <!-- Storm Lightning Halo -->
          <path d="M36 62 L52 46 L46 66 L64 52" stroke="#b47422" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M188 62 L172 46 L178 66 L160 52" stroke="#b47422" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Imperial Armored Mantle -->
          <path d="M48 192 L64 96 Q112 78 160 96 L176 192 Q112 200 48 192 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="3" stroke-linejoin="round" />
          <path d="M64 98 L112 120 L160 98 L152 154 L112 168 L72 154 Z" fill="#f9ecd3" stroke="#b47422" stroke-width="2.2" />
          <!-- Imperial Grand Preceptor Crown & Beard -->
          <circle cx="112" cy="74" r="22" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" />
          <path d="M88 58 L94 34 L112 44 L130 34 L136 58 Z" fill="#f9ecd3" stroke="#1c1917" stroke-width="2.4" stroke-linejoin="round" />
          <!-- Iconic Glowing Vertical Third Eye (闻太师天眼) -->
          <path d="M112 56 Q117 63 112 70 Q107 63 112 56 Z" fill="#c83b31" stroke="#1c1917" stroke-width="1.4" />
          <circle cx="112" cy="63" r="1.8" fill="#fffdf9" />
          <!-- Stern eyes & silver beard -->
          <line x1="96" y1="74" x2="106" y2="76" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round" />
          <line x1="128" y1="74" x2="118" y2="76" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round" />
          <path d="M100 88 L112 114 L124 88" fill="#e7e2d8" stroke="#1c1917" stroke-width="1.8" stroke-linejoin="round" />
          <!-- Twin Golden Ridged Maces (雌雄双鞭) -->
          <g stroke="#1c1917" stroke-width="2.2">
            <rect x="36" y="64" width="12" height="114" rx="4" transform="rotate(-12 42 121)" fill="#f9ecd3" stroke="#b47422" stroke-width="2.4" />
            <line x1="34" y1="84" x2="48" y2="81" stroke="#1c1917" /><line x1="37" y1="102" x2="51" y2="99" stroke="#1c1917" /><line x1="40" y1="120" x2="54" y2="117" stroke="#1c1917" />
            <rect x="176" y="64" width="12" height="114" rx="4" transform="rotate(12 182 121)" fill="#f9ecd3" stroke="#b47422" stroke-width="2.4" />
            <line x1="176" y1="81" x2="190" y2="84" stroke="#1c1917" /><line x1="173" y1="99" x2="187" y2="102" stroke="#1c1917" /><line x1="170" y1="117" x2="184" y2="120" stroke="#1c1917" />
          </g>
        </g>
      </svg>`;
    }

    // BOSS 3: 三霄娘娘 · 九曲黄河阵 (Three Halos + Primordial Golden Dipper 混元金斗 + River Waves)
    if (kind === "boss_sanxiao") {
      return `
      <svg class="actor-svg enemy-svg enemy-boss" viewBox="0 0 226 222" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="113" cy="204" rx="80" ry="11" fill="rgba(180,116,34,0.16)" />
        ${aura}
        <g filter="url(#adRough)">
          <!-- Nine-Bend Yellow River swirling ribbon (九曲黄河纹) -->
          <path d="M24 166 Q66 144 113 166 T202 162" stroke="#b47422" stroke-width="3" fill="none" stroke-linecap="round" />
          <path d="M30 180 Q72 158 113 180 T196 176" stroke="#c83b31" stroke-width="2" fill="none" stroke-dasharray="6 4" />
          <!-- Left & Right Sisters (琼霄 / 碧霄 silhouettes) -->
          <path d="M38 176 L48 116 Q60 106 72 116 L80 176 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2" />
          <circle cx="60" cy="96" r="13" fill="#fffdf9" stroke="#1c1917" stroke-width="2" />
          <path d="M146 176 L154 116 Q166 106 178 116 L188 176 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2" />
          <circle cx="166" cy="96" r="13" fill="#fffdf9" stroke="#1c1917" stroke-width="2" />
          <!-- Center Eldest Sister Yunxiao (云霄娘娘) -->
          <circle cx="113" cy="84" r="44" stroke="#b47422" stroke-width="1.8" stroke-dasharray="6 4" />
          <path d="M78 190 L90 104 Q113 90 136 104 L148 190 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" />
          <path d="M90 108 Q113 126 136 108 L130 156 L113 166 L96 156 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="1.8" />
          <circle cx="113" cy="82" r="17" fill="#fffdf9" stroke="#1c1917" stroke-width="2.4" />
          <circle cx="107" cy="82" r="2" fill="#1c1917" /><circle cx="119" cy="82" r="2" fill="#1c1917" />
          <!-- Levitating Primordial Golden Dipper (混元金斗) overhead -->
          <path d="M92 34 L134 34 L126 58 Q113 64 100 58 Z" fill="#f9ecd3" stroke="#b47422" stroke-width="2.5" stroke-linejoin="round" />
          <ellipse cx="113" cy="34" rx="21" ry="5" fill="#fffdf9" stroke="#b47422" stroke-width="2" />
          <path d="M104 24 Q113 14 122 24" stroke="#c83b31" stroke-width="2" fill="none" />
        </g>
      </svg>`;
    }

    // ELITE: 赵公明 / 定海珠 (Orbiting Sea-Calming Pearls)
    if (kind === "zhao_gongming") {
      return `
      <svg class="actor-svg enemy-svg enemy-elite" viewBox="0 0 216 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="108" cy="198" rx="64" ry="10" fill="rgba(44,82,140,0.14)" />
        ${aura}
        <g filter="url(#adRough)">
          <!-- Orbiting 24 Sea-Calming Pearls Halo (定海珠) -->
          <circle cx="108" cy="86" r="62" stroke="#2c528c" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.6" />
          <circle cx="52" cy="60" r="8" fill="#d9f0ec" stroke="#0f766e" stroke-width="2" />
          <circle cx="164" cy="60" r="8" fill="#d9f0ec" stroke="#0f766e" stroke-width="2" />
          <circle cx="46" cy="104" r="7" fill="#e7eef8" stroke="#2c528c" stroke-width="2" />
          <circle cx="170" cy="104" r="7" fill="#e7eef8" stroke="#2c528c" stroke-width="2" />
          <circle cx="108" cy="24" r="9" fill="#f9ecd3" stroke="#b47422" stroke-width="2.2" />
          <!-- Martial Immortal Body -->
          <path d="M58 190 L72 96 Q108 82 144 96 L158 190 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.8" stroke-linejoin="round" />
          <path d="M72 100 L108 122 L144 100 L138 156 L108 168 L78 156 Z" fill="#e7eef8" stroke="#2c528c" stroke-width="2.1" />
          <circle cx="108" cy="72" r="20" fill="#1c1917" />
          <path d="M90 60 Q108 42 126 60" stroke="#b47422" stroke-width="3" fill="none" />
          <line x1="97" y1="71" x2="105" y2="74" stroke="#f9ecd3" stroke-width="2.6" stroke-linecap="round" />
          <line x1="119" y1="71" x2="111" y2="74" stroke="#f9ecd3" stroke-width="2.6" stroke-linecap="round" />
          <!-- Iron Whip -->
          <line x1="42" y1="158" x2="78" y2="122" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" />
        </g>
      </svg>`;
    }

    // 十天君 · 阵幡阵主 (Ten-Formation Banner Master)
    if (kind === "tianjun_banner") {
      return `
      <svg class="actor-svg enemy-svg" viewBox="0 0 212 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="106" cy="198" rx="58" ry="9" fill="rgba(28,25,23,0.11)" />
        ${aura}
        <g filter="url(#adRough)">
          <circle cx="106" cy="72" r="46" stroke="#c83b31" stroke-width="1.8" stroke-dasharray="5 5" opacity="0.65" />
          <path d="M64 190 L80 96 L106 86 L132 96 L148 190 Q106 198 64 190 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M84 104 L106 184 L128 104" fill="#fdeae8" stroke="#c83b31" stroke-width="1.8" />
          <!-- High Daoist Hood -->
          <path d="M80 92 L106 34 L132 92 Z" fill="#1c1917" stroke="#1c1917" stroke-width="2.2" stroke-linejoin="round" />
          <circle cx="98" cy="76" r="3.2" fill="#f9ecd3" /><circle cx="114" cy="76" r="3.2" fill="#f9ecd3" />
          <!-- Tall Soul-Capturing Formation Banner (落魂幡 / 阵幡) -->
          <line x1="154" y1="40" x2="146" y2="188" stroke="#1c1917" stroke-width="2.8" stroke-linecap="round" />
          <path d="M154 44 L184 52 L178 108 L150 98 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="2.1" stroke-linejoin="round" />
          <path d="M162 60 L174 64 M167 56 L165 90" stroke="#1c1917" stroke-width="1.8" stroke-linecap="round" />
        </g>
      </svg>`;
    }

    // 吕岳 · 瘟癀阵 (Plague Immortal with Bronze Censer Gourd)
    if (kind === "lvyue_plague") {
      return `
      <svg class="actor-svg enemy-svg" viewBox="0 0 212 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="106" cy="198" rx="58" ry="9" fill="rgba(15,118,110,0.14)" />
        ${aura}
        <g filter="url(#adRough)">
          <path d="M62 84 Q54 62 68 48 Q76 38 66 26" stroke="#0f766e" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round" />
          <path d="M148 86 Q158 66 144 50" stroke="#0f766e" stroke-width="2" stroke-linecap="round" />
          <path d="M62 188 L70 102 Q106 84 142 102 L150 188 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" stroke-linejoin="round" />
          <circle cx="106" cy="74" r="21" fill="#e9f5f2" stroke="#1c1917" stroke-width="2.5" />
          <circle cx="98" cy="72" r="3" fill="#0f766e" /><circle cx="114" cy="72" r="3" fill="#0f766e" />
          <path d="M98 84 Q106 80 114 84" stroke="#0f766e" stroke-width="2" fill="none" />
          <!-- Plague Gourd (瘟丹葫芦) -->
          <circle cx="152" cy="126" r="12" fill="#d9f0ec" stroke="#0f766e" stroke-width="2.2" />
          <circle cx="152" cy="150" r="17" fill="#d9f0ec" stroke="#0f766e" stroke-width="2.4" />
          <circle cx="148" cy="152" r="3.5" fill="#0f766e" /><circle cx="158" cy="144" r="2.6" fill="#0f766e" />
        </g>
      </svg>`;
    }

    // 罗宣 · 焰中仙 (Flame Immortal with Fire Crows)
    if (kind === "luoxuan_fire") {
      return `
      <svg class="actor-svg enemy-svg" viewBox="0 0 212 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="106" cy="198" rx="60" ry="9" fill="rgba(200,59,49,0.14)" />
        ${aura}
        <g filter="url(#adRough)">
          <!-- Flame Crest Crown -->
          <path d="M74 66 Q82 32 98 52 Q106 20 116 52 Q132 32 138 66" fill="#fdeae8" stroke="#c83b31" stroke-width="2.4" stroke-linejoin="round" />
          <path d="M60 188 L72 98 Q106 82 140 98 L152 188 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M74 106 L106 130 L138 106 L132 154 L106 168 L80 154 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="2" />
          <circle cx="106" cy="76" r="19" fill="#fffdf9" stroke="#1c1917" stroke-width="2.4" />
          <line x1="94" y1="74" x2="103" y2="77" stroke="#c83b31" stroke-width="2.6" stroke-linecap="round" />
          <line x1="118" y1="74" x2="109" y2="77" stroke="#c83b31" stroke-width="2.6" stroke-linecap="round" />
          <!-- Fire Gourd / 万鸦壶 -->
          <path d="M36 126 Q48 108 60 126 Q64 148 48 156 Q32 148 36 126 Z" fill="#f9ecd3" stroke="#c83b31" stroke-width="2.2" />
          <path d="M44 104 Q48 88 56 98" stroke="#c83b31" stroke-width="2.2" fill="none" stroke-linecap="round" />
        </g>
      </svg>`;
    }

    // 魔家四将 / 重甲铁卫 (Heavy Armored Guardian)
    if (kind === "moli_guardian") {
      return `
      <svg class="actor-svg enemy-svg" viewBox="0 0 212 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="106" cy="198" rx="68" ry="10" fill="rgba(28,25,23,0.12)" />
        ${aura}
        <g filter="url(#adRough)">
          <path d="M44 190 L54 94 Q106 74 158 94 L168 190 Z" fill="#f5efe1" stroke="#1c1917" stroke-width="3" stroke-linejoin="round" />
          <path d="M46 102 L74 86 L80 124 L48 128 Z" fill="#e7eef8" stroke="#2c528c" stroke-width="2.2" />
          <path d="M166 102 L138 86 L132 124 L164 128 Z" fill="#e7eef8" stroke="#2c528c" stroke-width="2.2" />
          <rect x="82" y="50" width="48" height="42" rx="10" fill="#fffdf9" stroke="#1c1917" stroke-width="2.8" />
          <line x1="88" y1="70" x2="124" y2="70" stroke="#1c1917" stroke-width="4" stroke-linecap="round" />
          <circle cx="98" cy="70" r="2.2" fill="#c83b31" /><circle cx="114" cy="70" r="2.2" fill="#c83b31" />
          <!-- Chaos Umbrella / Tower Shield -->
          <path d="M36 112 L78 112 L74 178 L57 190 L40 178 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.8" />
          <line x1="57" y1="120" x2="57" y2="180" stroke="#2c528c" stroke-width="2.5" />
          <line x1="160" y1="62" x2="150" y2="168" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" />
          <polygon points="160,46 172,70 148,70" fill="#b47422" stroke="#1c1917" stroke-width="2" />
        </g>
      </svg>`;
    }

    if (kind === "archer") {
      return `
      <svg class="actor-svg enemy-svg" viewBox="0 0 212 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="106" cy="198" rx="58" ry="9" fill="rgba(28,25,23,0.11)" />
        ${aura}
        <g filter="url(#adRough)">
          <path d="M128 96 L146 66 L156 72 L138 104 Z" fill="#f9ecd3" stroke="#b47422" stroke-width="2" />
          <path d="M74 190 L84 102 L126 100 L140 190 L118 190 L108 148 L94 190 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" stroke-linejoin="round" />
          <circle cx="106" cy="76" r="19" fill="#fffdf9" stroke="#1c1917" stroke-width="2.5" />
          <path d="M74 66 Q106 46 138 66 Q106 74 74 66 Z" fill="#1c1917" />
          <circle cx="99" cy="79" r="2.6" fill="#c83b31" /><circle cx="112" cy="79" r="2.6" fill="#c83b31" />
          <line x1="30" y1="120" x2="96" y2="124" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" />
          <path d="M52 88 Q36 120 52 152" stroke="#b47422" stroke-width="3" fill="none" stroke-linecap="round" />
          <polygon points="22,120 35,114 35,126" fill="#c83b31" stroke="#1c1917" stroke-width="1.5" />
        </g>
      </svg>`;
    }

    // Default: Agile Jie Sect Dual-Blade Skirmisher (截教剑客)
    return `
    <svg class="actor-svg enemy-svg" viewBox="0 0 212 216" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="106" cy="198" rx="58" ry="9" fill="rgba(28,25,23,0.11)" />
      ${aura}
      <g filter="url(#adRough)">
        <path d="M116 92 Q156 82 178 96 Q158 108 122 104 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="2" />
        <path d="M68 188 L82 102 L126 98 L142 188 L120 188 L106 144 L90 188 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" stroke-linejoin="round" />
        <circle cx="106" cy="74" r="20" fill="#fffdf9" stroke="#1c1917" stroke-width="2.6" />
        <path d="M87 76 Q106 84 125 76 L122 90 Q106 96 90 90 Z" fill="#1c1917" />
        <line x1="93" y1="69" x2="102" y2="72" stroke="#c83b31" stroke-width="2.6" stroke-linecap="round" />
        <line x1="119" y1="69" x2="110" y2="72" stroke="#c83b31" stroke-width="2.6" stroke-linecap="round" />
        <path d="M74 128 Q38 110 34 76 Q52 94 78 118 Z" fill="#fffdf9" stroke="#c83b31" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M134 126 Q168 116 178 86 Q158 104 130 116 Z" fill="#fffdf9" stroke="#1c1917" stroke-width="2.4" stroke-linejoin="round" />
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     3. Enemy Intent Telegraph Icons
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

  /* ------------------------------------------------------------------------
     4. Hand-Drawn Fengshen Treasure & Spell Card Emblems
     ------------------------------------------------------------------------ */
  function cardArtSvg(card) {
    const type = String((card && card.type) || (card && card.card_type) || "attack").toLowerCase();
    const idName = String((card && (card.id || card.card_id || card.name)) || "").toLowerCase();

    // Curse / Tribulation Seal (落魂/红砂/削三花/滞灵)
    if (type === "curse" || type === "status" || idName.includes("curse") || idName.includes("luohun") || idName.includes("hongsha") || idName.includes("sanhua") || idName.includes("daze")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="8" width="36" height="42" rx="4" fill="#efece5" stroke="#1c1917" stroke-width="1.8" stroke-dasharray="4 2" />
        <path d="M36 19 L56 39 M56 19 L36 39" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="46" cy="29" r="7" fill="#fffdf9" stroke="#c83b31" stroke-width="1.8" />
      </svg>`;
    }
    // 落宝金钱 (Treasure-Falling Winged Coin — 0-cost cycle!)
    if (idName.includes("luobao") || idName.includes("coin") || idName.includes("siphon") || idName.includes("gold_coin")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 28 Q12 18 26 20 M70 28 Q80 18 66 20" stroke="#b47422" stroke-width="2" stroke-linecap="round" />
        <circle cx="46" cy="29" r="19" fill="#f9ecd3" stroke="#b47422" stroke-width="2.2" />
        <rect x="40" y="23" width="12" height="12" fill="#fffdf9" stroke="#1c1917" stroke-width="1.8" />
      </svg>`;
    }
    // 番天印 (Sky-Turning Seal)
    if (idName.includes("fantian") || idName.includes("seal") || idName.includes("heavy") || idName.includes("cleave") || idName.includes("sunder")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="26" y="20" width="40" height="26" rx="4" fill="#fdeae8" stroke="#c83b31" stroke-width="2.2" />
        <path d="M36 20 L40 10 H52 L56 20" fill="#f9ecd3" stroke="#1c1917" stroke-width="2" stroke-linejoin="round" />
        <line x1="34" y1="33" x2="58" y2="33" stroke="#c83b31" stroke-width="2.2" stroke-linecap="round" />
      </svg>`;
    }
    // 九龙神火罩 / 三昧真火 (Fire Cage / Burn)
    if (idName.includes("jiulong") || idName.includes("fire") || idName.includes("cinder") || idName.includes("ember") || idName.includes("burn") || idName.includes("flame")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M26 46 C26 20 35 12 46 12 C57 12 66 20 66 46 Z" fill="#fdeae8" stroke="#c83b31" stroke-width="2.1" />
        <path d="M46 21 Q53 30 46 40 Q39 30 46 21 Z" fill="#b47422" stroke="#c83b31" stroke-width="1.5" />
      </svg>`;
    }
    // 瘟毒 / 化血 (Poison / Alchemy Gourd)
    if (idName.includes("poison") || idName.includes("venom") || idName.includes("toxic") || idName.includes("wen") || idName.includes("plague")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="46" cy="19" r="8" fill="#d9f0ec" stroke="#0f766e" stroke-width="1.9" />
        <circle cx="46" cy="36" r="13" fill="#d9f0ec" stroke="#0f766e" stroke-width="2.1" />
        <circle cx="42" cy="37" r="2.6" fill="#0f766e" /><circle cx="51" cy="33" r="2" fill="#0f766e" />
      </svg>`;
    }
    // 纵地金光 / 瞬锋 / 过牌 (Golden Light Dash / Draw)
    if (idName.includes("zongdi") || idName.includes("flicker") || idName.includes("spark") || idName.includes("rebound") || idName.includes("draw") || idName.includes("scroll") || idName.includes("haste")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="46" cy="29" r="20" fill="#f9ecd3" stroke="#b47422" stroke-width="1.8" />
        <path d="M50 11 L36 31 H46 L42 47 L58 27 H48 Z" fill="#b47422" stroke="#1c1917" stroke-width="1.5" stroke-linejoin="round" />
      </svg>`;
    }
    // 定海珠 / 乾坤圈 (Pearls / Ring)
    if (idName.includes("dinghai") || idName.includes("qiankun") || idName.includes("pearl") || idName.includes("ring")) {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="46" cy="29" r="18" stroke="#b47422" stroke-width="3.2" fill="#fdf6e6" />
        <circle cx="30" cy="20" r="5" fill="#d9f0ec" stroke="#0f766e" stroke-width="1.6" />
        <circle cx="62" cy="38" r="5" fill="#d9f0ec" stroke="#0f766e" stroke-width="1.6" />
      </svg>`;
    }
    // Power (Taiji Bagua / Immortal Stance)
    if (type === "power") {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="46,7 68,20 68,38 46,51 24,38 24,20" fill="#f9ecd3" stroke="#b47422" stroke-width="2" />
        <circle cx="46" cy="29" r="10" fill="#fffdf9" stroke="#b47422" stroke-width="2" />
        <circle cx="46" cy="29" r="3.6" fill="#c83b31" />
      </svg>`;
    }
    // Skill (Apricot Banner / Celadon Ward)
    if (type === "skill") {
      return `
      <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M46 8 L66 16 V30 C66 41 56 48 46 51 C36 48 26 41 26 30 V16 Z" fill="#d9f0ec" stroke="#0f766e" stroke-width="2.1" stroke-linejoin="round" />
        <path d="M46 16 L58 21 V29 C58 36 52 41 46 43 C40 41 34 36 34 29 V21 Z" fill="#fffdf9" stroke="#0f766e" stroke-width="1.5" />
      </svg>`;
    }
    // Default Attack: Immortal Flying Sword / 打神鞭
    return `
    <svg class="card-emblem" viewBox="0 0 92 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 46 Q46 18 72 12" stroke="#fdeae8" stroke-width="12" stroke-linecap="round" />
      <path d="M26 44 L66 13" stroke="#c83b31" stroke-width="3" stroke-linecap="round" />
      <path d="M58 11 L69 11 L65 22" stroke="#c83b31" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M23 36 L34 47" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round" />
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     5. Fengshen Status Metadata (Bilingual + Dynamic Catalog Override)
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
    heroSvg,
    enemySvg,
    intentIcon,
    cardArtSvg,
    statusMeta
  };
})(window);
