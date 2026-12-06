/* ==========================================================================
   PortLedger: Citong Maritime Clearinghouse (市舶司 · 刺桐海账)
   Style-P1 Ming Compass-Route Sea Chart & Counting-House Ledger (ming_maritime_seachart)
   Asset-backed WebP renderer for chart_citong_nanyang, ship_treasure_junk, and 4 commodities.
   ========================================================================== */
(function (global) {
  "use strict";

  const ART_VER = "?v=1";

  const PALETTE = {
    paperBg: "#f4ecdc",
    paperWarm: "#e8dac0",
    ink: "#1f1a16",
    inkMuted: "#5c5145",
    seaLapis: "#1b4965",
    porcelainCeladon: "#2f6f62",
    giltBrass: "#b8860b",
    goldBright: "#e6b84c",
    sealCinnabar: "#b91c1c",
    spiceOchre: "#9a5b13"
  };

  const ASSETS = {
    chart_citong_nanyang: { relpath: "assets/art/chart_citong_nanyang.webp", vfx: "monsoon_gust", sfx: "monsoon_gust" },
    ship_treasure_junk: { relpath: "assets/art/ship_treasure_junk.webp", vfx: "ship_sail", sfx: "ship_sail" },
    cargo_porcelain: { relpath: "assets/art/cargo_porcelain.webp", vfx: "customs_seal", sfx: "customs_seal" },
    cargo_silk: { relpath: "assets/art/cargo_silk.webp", vfx: "ship_sail", sfx: "ship_sail" },
    cargo_spices: { relpath: "assets/art/cargo_spices.webp", vfx: "pirate_raid", sfx: "pirate_raid" },
    cargo_silver: { relpath: "assets/art/cargo_silver.webp", vfx: "customs_seal", sfx: "customs_seal" }
  };

  function setManifest(manifestObj) {
    if (!manifestObj || !manifestObj.assets) return;
    Object.entries(manifestObj.assets).forEach(([id, entry]) => {
      if (entry && entry.relpath) {
        ASSETS[id] = {
          relpath: entry.relpath,
          vfx: entry.vfx_preset || (ASSETS[id] && ASSETS[id].vfx) || "customs_seal",
          sfx: entry.sfx_cue || (ASSETS[id] && ASSETS[id].sfx) || "customs_seal"
        };
      }
    });
  }

  function assetUrl(artKey) {
    const entry = ASSETS[artKey] || ASSETS.cargo_silver;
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

  function resolveCommodityArtKey(item) {
    if (item && item.art_key && ASSETS[item.art_key]) return item.art_key;
    const raw = String((item && (item.commodity_id || item.id || item.name_en || item.kind)) || "").toLowerCase();
    if (raw.includes("porcelain") || raw.includes("china") || raw.includes("ceramic") || raw.includes("ci")) return "cargo_porcelain";
    if (raw.includes("silk") || raw.includes("brocade") || raw.includes("si") || raw.includes("chou")) return "cargo_silk";
    if (raw.includes("spice") || raw.includes("pepper") || raw.includes("clove") || raw.includes("incense") || raw.includes("xiang")) return "cargo_spices";
    return "cargo_silver";
  }

  function commodityArtHtml(item) {
    const key = resolveCommodityArtKey(item);
    const alt = (item && (item.name_zh || item.name_en || key)) || key;
    return `<img class="cargo-art-img" src="${assetUrl(key)}" alt="${escapeAttr(alt)}" loading="eager" decoding="async" draggable="false" />`;
  }

  function shipSpriteHtml(alt) {
    return `<img class="ship-sprite-img" src="${assetUrl("ship_treasure_junk")}" alt="${escapeAttr(alt || "Ming Treasure Junk")}" decoding="async" draggable="false" />`;
  }

  function getActionVfxSfx(action) {
    const raw = String((action && (action.vfx_preset || action.kind || action.verb || action.id)) || "").toLowerCase();
    if (action && action.vfx_preset) {
      return { vfxPreset: action.vfx_preset, sfxCue: action.sfx_cue || action.vfx_preset };
    }
    if (raw.includes("sail") || raw.includes("dispatch") || raw.includes("voyage")) {
      return { vfxPreset: "ship_sail", sfxCue: "ship_sail" };
    }
    if (raw.includes("monsoon") || raw.includes("storm")) {
      return { vfxPreset: "monsoon_gust", sfxCue: "monsoon_gust" };
    }
    if (raw.includes("raid") || raw.includes("pirate") || raw.includes("smuggl")) {
      return { vfxPreset: "pirate_raid", sfxCue: "pirate_raid" };
    }
    return { vfxPreset: "customs_seal", sfxCue: "customs_seal" };
  }

  function soundIcon(muted) {
    if (muted) {
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  global.PortArt = {
    PALETTE,
    ASSETS,
    setManifest,
    assetUrl,
    resolveCommodityArtKey,
    commodityArtHtml,
    shipSpriteHtml,
    getActionVfxSfx,
    soundIcon
  };
})(window);
