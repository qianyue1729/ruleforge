/* ==========================================================================
   HydroPolis: Anlan Water City (安澜水城 · 治水舆图)
   Style-H1 Song-Ming Blue-Green Hydraulic Cartography (song_hydraulic_isometric)
   Asset-backed WebP renderer for map_anlan_basin & 4 Gongbi hydraulic policies.
   ========================================================================== */
(function (global) {
  "use strict";

  const ART_VER = "?v=1";

  const PALETTE = {
    paperBg: "#f8f4ea",
    paperWarm: "#ede5d2",
    ink: "#1c2220",
    inkMuted: "#55615c",
    riverIndigo: "#1e4b6e",
    canalCeladon: "#2f6f62",
    malachite: "#1f7a5c",
    leveeOchre: "#a16207",
    gold: "#b8860b",
    cinnabar: "#b91c1c"
  };

  const ASSETS = {
    map_anlan_basin: { relpath: "assets/art/map_anlan_basin.webp", vfx: "water_surge", sfx: "water_surge" },
    policy_weir_divert: { relpath: "assets/art/policy_weir_divert.webp", vfx: "sluice_ripple", sfx: "sluice_chime" },
    policy_waterwheel_ration: { relpath: "assets/art/policy_waterwheel_ration.webp", vfx: "drought_heat", sfx: "drought_heat" },
    policy_levee_fortify: { relpath: "assets/art/policy_levee_fortify.webp", vfx: "levee_shield", sfx: "levee_thud" },
    policy_water_audit: { relpath: "assets/art/policy_water_audit.webp", vfx: "law_pulse", sfx: "customs_seal" }
  };

  function setManifest(manifestObj) {
    if (!manifestObj || !manifestObj.assets) return;
    Object.entries(manifestObj.assets).forEach(([id, entry]) => {
      if (entry && entry.relpath) {
        ASSETS[id] = {
          relpath: entry.relpath,
          vfx: entry.vfx_preset || (ASSETS[id] && ASSETS[id].vfx) || "sluice_ripple",
          sfx: entry.sfx_cue || (ASSETS[id] && ASSETS[id].sfx) || "sluice_chime"
        };
      }
    });
  }

  function assetUrl(artKey) {
    const entry = ASSETS[artKey] || ASSETS.policy_weir_divert;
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

  function resolvePolicyArtKey(action) {
    if (action && action.art_key && ASSETS[action.art_key]) return action.art_key;
    const raw = String((action && (action.verb || action.action_id || action.id || action.name_en || action.kind)) || "").toLowerCase();
    if (raw.includes("levee") || raw.includes("fortify") || raw.includes("dike") || raw.includes("embank") || raw.includes("repair")) {
      return "policy_levee_fortify";
    }
    if (raw.includes("audit") || raw.includes("crackdown") || raw.includes("hoard") || raw.includes("tax") || raw.includes("debt") || raw.includes("bond") || raw.includes("law")) {
      return "policy_water_audit";
    }
    if (raw.includes("ration") || raw.includes("irrigat") || raw.includes("wheel") || raw.includes("drought") || raw.includes("alloc")) {
      return "policy_waterwheel_ration";
    }
    return "policy_weir_divert";
  }

  function policyArtHtml(action) {
    const key = resolvePolicyArtKey(action);
    const alt = (action && (action.name_zh || action.name_en || action.label_zh || action.label_en || key)) || key;
    return `<img class="policy-art-img" src="${assetUrl(key)}" alt="${escapeAttr(alt)}" loading="eager" decoding="async" draggable="false" />`;
  }

  function getActionVfxSfx(action) {
    const key = resolvePolicyArtKey(action);
    const def = ASSETS[key] || ASSETS.policy_weir_divert;
    return {
      artKey: key,
      vfxPreset: (action && action.vfx_preset) || def.vfx || "sluice_ripple",
      sfxCue: (action && action.sfx_cue) || def.sfx || "sluice_chime"
    };
  }

  function soundIcon(muted) {
    if (muted) {
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  global.HydroArt = {
    PALETTE,
    ASSETS,
    setManifest,
    assetUrl,
    resolvePolicyArtKey,
    policyArtHtml,
    getActionVfxSfx,
    soundIcon
  };
})(window);
