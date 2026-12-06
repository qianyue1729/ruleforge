/* ==========================================================================
   RuleForge Visual Foundry — Reusable Procedural Web Audio SFX (ruleforge_sfx.js)
   Zero audio asset files (0 KB bandwidth), pentatonic mineral-chime & ink-paper
   procedural synthesis with localStorage mute persistence & safe gesture unlock.
   ========================================================================== */
(function (global) {
  "use strict";

  const MUTE_KEY = "ruleforge_sfx_muted_v1";
  let ctx = null;
  let muted = false;

  try {
    muted = window.localStorage.getItem(MUTE_KEY) === "1";
  } catch (_e) {
    muted = false;
  }

  function ensureContext() {
    if (muted) return null;
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
      } catch (_e) {
        return null;
      }
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function noiseBuffer(ac, duration) {
    const len = Math.max(1, Math.floor(ac.sampleRate * duration));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function tone(ac, type, freqStart, freqEnd, startOffset, duration, gainPeak) {
    const now = ac.currentTime + startOffset;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.015, duration * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function filteredNoise(ac, filterType, freq, q, startOffset, duration, gainPeak) {
    const now = ac.currentTime + startOffset;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(ac, duration);
    const flt = ac.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(freq, now);
    flt.Q.setValueAtTime(q, now);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.012, duration * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(flt);
    flt.connect(g);
    g.connect(ac.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  const CUE_ALIASES = {
    seal_thud: "seal_slam",
    thunder_whip: "lightning_whip",
    jade_bell: "banner_ward",
    treasure_chime: "treasure_burst",
    fire_roar: "fire_hood",
    curse_whisper: "curse_mist",
    law_chime: "law_pulse",
    water_splash: "water_surge",
    sluice_chime: "sluice_ripple",
    heat_wind: "drought_heat",
    levee_thud: "levee_shield",
    ship_bell: "ship_sail",
    wind_gust: "monsoon_gust",
    cannon_boom: "pirate_raid",
    wax_seal: "customs_seal",
    abacus_clack: "customs_seal",
    coin_clink: "treasure_burst"
  };

  function play(cue) {
    const ac = ensureContext();
    if (!ac) return;
    const raw = String(cue || "card_draw").toLowerCase().trim();
    const c = CUE_ALIASES[raw] || raw;

    if (c === "card_draw" || c === "ui_click") {
      filteredNoise(ac, "bandpass", 1800, 1.8, 0, 0.07, 0.11);
      tone(ac, "triangle", 520, 680, 0, 0.045, 0.04);
    } else if (c === "sword_slash") {
      filteredNoise(ac, "highpass", 2200, 1.1, 0, 0.13, 0.16);
      tone(ac, "sawtooth", 880, 260, 0, 0.12, 0.08);
      tone(ac, "sine", 1320, 990, 0.02, 0.16, 0.07);
    } else if (c === "seal_slam") {
      tone(ac, "sine", 165, 48, 0, 0.28, 0.24);
      tone(ac, "triangle", 320, 110, 0, 0.22, 0.12);
      filteredNoise(ac, "lowpass", 420, 0.9, 0, 0.18, 0.16);
    } else if (c === "lightning_whip") {
      filteredNoise(ac, "bandpass", 3100, 2.2, 0, 0.16, 0.2);
      tone(ac, "sawtooth", 1480, 240, 0, 0.14, 0.09);
      filteredNoise(ac, "highpass", 4200, 1.5, 0.06, 0.11, 0.12);
    } else if (c === "banner_ward") {
      // Warm Chinese pentatonic jade bell triad (C5 - E5 - G5)
      tone(ac, "sine", 523.25, 523.25, 0, 0.34, 0.10);
      tone(ac, "sine", 659.25, 659.25, 0.04, 0.36, 0.08);
      tone(ac, "sine", 783.99, 783.99, 0.08, 0.42, 0.07);
    } else if (c === "treasure_burst") {
      // Sparkling copper coin chime arpeggio (D5 - F#5 - A5 - D6)
      [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
        tone(ac, "sine", f, f * 1.01, idx * 0.042, 0.22, 0.07);
      });
    } else if (c === "fire_hood") {
      filteredNoise(ac, "bandpass", 650, 0.8, 0, 0.32, 0.19);
      tone(ac, "sawtooth", 240, 95, 0, 0.28, 0.08);
    } else if (c === "curse_mist") {
      tone(ac, "sine", 340, 185, 0, 0.34, 0.09);
      tone(ac, "triangle", 255, 138, 0.05, 0.32, 0.07);
      filteredNoise(ac, "lowpass", 620, 1.4, 0, 0.26, 0.09);
    } else if (c === "law_pulse") {
      tone(ac, "sine", 440, 440, 0, 0.44, 0.11);
      tone(ac, "sine", 659.25, 659.25, 0.06, 0.42, 0.08);
      tone(ac, "triangle", 880, 880, 0.11, 0.38, 0.06);
    } else if (c === "victory_gong") {
      tone(ac, "sine", 220, 212, 0, 1.1, 0.18);
      tone(ac, "triangle", 330, 326, 0, 0.9, 0.09);
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(ac, "sine", f, f, 0.08 + i * 0.06, 0.45, 0.065);
      });
    } else if (c === "defeat_bell") {
      tone(ac, "sine", 196, 174, 0, 0.9, 0.16);
      tone(ac, "triangle", 293.66, 261.63, 0.1, 0.75, 0.08);
    } else if (c === "water_surge") {
      filteredNoise(ac, "bandpass", 520, 0.85, 0, 0.34, 0.18);
      filteredNoise(ac, "highpass", 1800, 1.1, 0.06, 0.18, 0.09);
      tone(ac, "sine", 240, 130, 0, 0.24, 0.08);
    } else if (c === "sluice_ripple") {
      filteredNoise(ac, "bandpass", 1150, 1.5, 0, 0.16, 0.09);
      tone(ac, "sine", 659.25, 783.99, 0.02, 0.26, 0.085);
      tone(ac, "sine", 987.77, 987.77, 0.07, 0.30, 0.06);
    } else if (c === "drought_heat") {
      filteredNoise(ac, "bandpass", 880, 1.3, 0, 0.32, 0.11);
      tone(ac, "triangle", 260, 190, 0, 0.22, 0.07);
    } else if (c === "levee_shield") {
      tone(ac, "sine", 150, 62, 0, 0.24, 0.21);
      tone(ac, "sine", 523.25, 523.25, 0.04, 0.30, 0.08);
      tone(ac, "sine", 783.99, 783.99, 0.09, 0.34, 0.065);
    } else if (c === "ship_sail") {
      filteredNoise(ac, "bandpass", 920, 1.0, 0, 0.24, 0.12);
      tone(ac, "sine", 880, 872, 0.03, 0.28, 0.075);
      tone(ac, "sine", 1318.5, 1310, 0.09, 0.32, 0.055);
    } else if (c === "monsoon_gust") {
      filteredNoise(ac, "bandpass", 640, 1.6, 0, 0.42, 0.17);
      filteredNoise(ac, "highpass", 2400, 0.9, 0.08, 0.28, 0.08);
    } else if (c === "pirate_raid") {
      tone(ac, "sine", 140, 42, 0, 0.32, 0.24);
      filteredNoise(ac, "lowpass", 480, 0.8, 0, 0.28, 0.20);
      tone(ac, "sawtooth", 960, 340, 0.05, 0.14, 0.07);
    } else if (c === "customs_seal") {
      // Crisp wooden abacus bead clacks + cinnabar wax-seal stamp thud
      tone(ac, "triangle", 1520, 1180, 0, 0.035, 0.09);
      tone(ac, "triangle", 1860, 1420, 0.045, 0.035, 0.08);
      tone(ac, "sine", 190, 58, 0.09, 0.22, 0.22);
      filteredNoise(ac, "lowpass", 520, 1.0, 0.09, 0.14, 0.13);
    }
  }

  function isMuted() {
    return muted;
  }

  function setMuted(next) {
    muted = Boolean(next);
    try {
      window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch (_e) {}
    return muted;
  }

  function toggleMute() {
    return setMuted(!muted);
  }

  global.RuleForgeSFX = {
    play,
    isMuted,
    setMuted,
    toggleMute
  };
})(window);
