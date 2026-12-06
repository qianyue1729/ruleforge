/* ==========================================================================
   RuleForge Visual Foundry — Reusable Canvas 2D VFX Runtime (ruleforge_vfx.js)
   Zero dependencies, 60fps DPR-aware Canvas 2D overlay for Style-A Xuan Gongbi
   & multi-genre RuleForge web games.

   Public API (window.RuleForgeVFX):
     - create(canvasEl, arenaEl, opts) -> controller
     - controller.burst(preset, x, y, opts)
         presets: 'sword_slash' | 'lightning_whip' | 'seal_slam' | 'banner_ward'
                  | 'treasure_burst' | 'fire_hood' | 'curse_mist' | 'law_pulse'
                  | 'water_surge' | 'sluice_ripple' | 'drought_heat' | 'levee_shield'
                  | 'ship_sail' | 'monsoon_gust' | 'pirate_raid' | 'customs_seal'
     - controller.playCardTrail(fromRect, toRect, opts)
     - controller.floatNumber(x, y, text, tone)
     - controller.screenShake(dx, dy, durationMs)
     - controller.hitStop(durationMs)
     - controller.bindCardTilt(containerEl)
     - controller.destroy()
   ========================================================================== */
(function (global) {
  "use strict";

  const MINERAL = {
    celadon: "#0f766e",
    celadonGlow: "#26a69a",
    cinnabar: "#c83b31",
    cinnabarGlow: "#e85d4f",
    gold: "#c7963e",
    goldBright: "#f3d286",
    indigo: "#2c528c",
    azurite: "#1d5f8a",
    foam: "#e3f4f6",
    verdigris: "#1b8a7a",
    sand: "#d49b4b",
    ink: "#6a4a8a",
    paper: "#f3ead2"
  };

  function prefersReducedMotion() {
    return typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function create(canvasEl, arenaEl, opts) {
    if (!canvasEl || !arenaEl) {
      return {
        burst() {},
        playCardTrail() {},
        floatNumber() {},
        screenShake() {},
        hitStop() {},
        bindCardTilt() {},
        resize() {},
        destroy() {}
      };
    }

    const ctx = canvasEl.getContext("2d");
    const reduced = prefersReducedMotion();
    const ambientEnabled = !(opts && opts.ambient === false) && !reduced;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = 0;
    let lastTs = 0;
    let hitStopUntil = 0;
    let destroyed = false;

    const particles = [];
    const slashes = [];
    const rings = [];
    const bolts = [];
    const trails = [];
    const floats = [];
    const ambient = [];
    const stamps = [];

    function initAmbient() {
      ambient.length = 0;
      if (!ambientEnabled) return;
      const count = 26;
      for (let i = 0; i < count; i++) {
        ambient.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.1 + Math.random() * 2.1,
          vx: (Math.random() - 0.35) * 9,
          vy: -4 - Math.random() * 10,
          alpha: 0.16 + Math.random() * 0.34,
          phase: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? MINERAL.celadonGlow : MINERAL.goldBright
        });
      }
    }

    function resize() {
      const rect = arenaEl.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvasEl.width = Math.round(width * dpr);
      canvasEl.height = Math.round(height * dpr);
      canvasEl.style.width = width + "px";
      canvasEl.style.height = height + "px";
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (ambient.length === 0) initAmbient();
    }

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(arenaEl);
    window.addEventListener("resize", resize);
    resize();

    function spawnSparks(x, y, count, color, speedMin, speedMax, sizeMin, sizeMax, life) {
      if (reduced) return;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = speedMin + Math.random() * (speedMax - speedMin);
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          drag: 0.92,
          gravity: 55,
          r: sizeMin + Math.random() * (sizeMax - sizeMin),
          color: Array.isArray(color) ? color[i % color.length] : color,
          age: 0,
          life: life * (0.72 + Math.random() * 0.56),
          shape: i % 4 === 0 ? "diamond" : "circle"
        });
      }
    }

    function burst(preset, x, y, burstOpts) {
      const p = String(preset || "sword_slash").toLowerCase();
      const scale = (burstOpts && burstOpts.scale) || 1;
      if (reduced) {
        rings.push({ x, y, r0: 14, r1: 58 * scale, color: MINERAL.gold, width: 3, age: 0, life: 0.25 });
        return;
      }

      if (p === "sword_slash") {
        slashes.push({ x, y, angle: -0.65 + (Math.random() - 0.5) * 0.4, radius: 66 * scale, color: MINERAL.cinnabar, core: MINERAL.goldBright, age: 0, life: 0.30 });
        slashes.push({ x: x + 8, y: y - 6, angle: 0.55, radius: 48 * scale, color: MINERAL.celadon, core: MINERAL.paper, age: 0, life: 0.26 });
        spawnSparks(x, y, 18, [MINERAL.cinnabar, MINERAL.goldBright, MINERAL.ink], 90, 260, 2, 4.5, 0.44);
        rings.push({ x, y, r0: 8, r1: 54 * scale, color: MINERAL.cinnabar, width: 3, age: 0, life: 0.28 });
        hitStop(42);
      } else if (p === "lightning_whip") {
        for (let b = 0; b < 3; b++) {
          const pts = [];
          const sx = x + (b - 1) * 44;
          const sy = Math.max(10, y - 135);
          const segs = 7;
          for (let s = 0; s <= segs; s++) {
            const t = s / segs;
            pts.push({
              x: sx + (x - sx) * t + (s > 0 && s < segs ? (Math.random() - 0.5) * 34 : 0),
              y: sy + (y - sy) * t
            });
          }
          bolts.push({ pts, color: b === 1 ? MINERAL.goldBright : MINERAL.gold, glow: MINERAL.cinnabar, age: 0, life: 0.34 });
        }
        rings.push({ x, y, r0: 12, r1: 74 * scale, color: MINERAL.gold, width: 4, age: 0, life: 0.34 });
        spawnSparks(x, y, 22, [MINERAL.goldBright, MINERAL.cinnabarGlow, MINERAL.paper], 110, 310, 2, 4, 0.48);
        hitStop(50);
      } else if (p === "seal_slam") {
        rings.push({ x, y, r0: 12, r1: 112 * scale, color: MINERAL.cinnabar, width: 6, age: 0, life: 0.44, double: true });
        rings.push({ x, y, r0: 6, r1: 78 * scale, color: MINERAL.gold, width: 3.5, age: 0, life: 0.36 });
        spawnSparks(x, y, 28, [MINERAL.cinnabar, MINERAL.gold, MINERAL.ink], 80, 290, 2.5, 5.5, 0.55);
        hitStop(55);
      } else if (p === "banner_ward") {
        rings.push({ x, y, r0: 20, r1: 88 * scale, color: MINERAL.celadon, width: 4, age: 0, life: 0.48, oct: true });
        rings.push({ x, y, r0: 12, r1: 68 * scale, color: MINERAL.goldBright, width: 2.5, age: 0, life: 0.42, oct: true });
        spawnSparks(x, y, 16, [MINERAL.celadonGlow, MINERAL.goldBright, MINERAL.paper], 40, 145, 2, 4, 0.52);
      } else if (p === "treasure_burst") {
        rings.push({ x, y, r0: 10, r1: 84 * scale, color: MINERAL.gold, width: 3.5, age: 0, life: 0.40 });
        spawnSparks(x, y, 24, [MINERAL.goldBright, MINERAL.gold, MINERAL.celadonGlow], 75, 240, 2.5, 5, 0.56);
      } else if (p === "fire_hood") {
        rings.push({ x, y, r0: 14, r1: 96 * scale, color: MINERAL.cinnabarGlow, width: 4.5, age: 0, life: 0.46 });
        for (let i = 0; i < 28; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 45 + Math.random() * 195;
          particles.push({
            x: x + (Math.random() - 0.5) * 28,
            y: y + (Math.random() - 0.5) * 20,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 95,
            drag: 0.94,
            gravity: -60,
            r: 2.5 + Math.random() * 5,
            color: i % 3 === 0 ? MINERAL.goldBright : MINERAL.cinnabarGlow,
            age: 0,
            life: 0.52 + Math.random() * 0.25,
            shape: "circle"
          });
        }
        hitStop(45);
      } else if (p === "curse_mist") {
        rings.push({ x, y, r0: 14, r1: 82 * scale, color: MINERAL.ink, width: 3.5, age: 0, life: 0.50 });
        for (let i = 0; i < 20; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 30 + Math.random() * 110;
          particles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 30,
            drag: 0.95,
            gravity: -15,
            r: 5 + Math.random() * 8,
            color: i % 3 === 0 ? MINERAL.cinnabar : MINERAL.ink,
            age: 0,
            life: 0.58 + Math.random() * 0.22,
            shape: "mist"
          });
        }
      } else if (p === "law_pulse") {
        rings.push({ x, y, r0: 18, r1: Math.max(width, height) * 0.46, color: MINERAL.celadon, width: 4, age: 0, life: 0.65, oct: true });
        rings.push({ x, y, r0: 10, r1: Math.max(width, height) * 0.34, color: MINERAL.gold, width: 2.5, age: 0, life: 0.55 });
        spawnSparks(x, y, 24, [MINERAL.celadonGlow, MINERAL.goldBright], 80, 260, 2, 4.5, 0.6);
      } else if (p === "water_surge") {
        // Rushing Qinglv azurite wave arcs + splashing foam droplets
        slashes.push({ x: x - 10, y, angle: -0.25, radius: 68 * scale, color: MINERAL.azurite, core: MINERAL.foam, age: 0, life: 0.42 });
        slashes.push({ x: x + 12, y: y + 8, angle: 0.35, radius: 52 * scale, color: MINERAL.verdigris, core: MINERAL.foam, age: 0, life: 0.36 });
        rings.push({ x, y, r0: 12, r1: 86 * scale, color: MINERAL.azurite, width: 4, age: 0, life: 0.48, double: true });
        spawnSparks(x, y, 26, [MINERAL.azurite, MINERAL.verdigris, MINERAL.foam], 70, 230, 2, 4.8, 0.54);
        screenShake(4, 2.5, 160);
      } else if (p === "sluice_ripple") {
        // Concentric celadon water ripples + shimmering droplet diamonds
        rings.push({ x, y, r0: 8, r1: 72 * scale, color: MINERAL.verdigris, width: 3.2, age: 0, life: 0.56, double: true });
        rings.push({ x, y, r0: 4, r1: 48 * scale, color: MINERAL.foam, width: 2, age: 0, life: 0.44 });
        spawnSparks(x, y, 16, [MINERAL.verdigris, MINERAL.foam, MINERAL.goldBright], 35, 130, 1.8, 3.8, 0.50);
      } else if (p === "drought_heat") {
        // Shimmering sandstone-ochre heatwave rings + rising dry dust motes
        rings.push({ x, y, r0: 14, r1: 84 * scale, color: MINERAL.sand, width: 3.5, age: 0, life: 0.58 });
        rings.push({ x, y, r0: 8, r1: 58 * scale, color: MINERAL.cinnabarGlow, width: 2.2, age: 0, life: 0.48 });
        for (let i = 0; i < 20; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 24 + Math.random() * 95;
          particles.push({
            x: x + (Math.random() - 0.5) * 38,
            y: y + (Math.random() - 0.5) * 20,
            vx: Math.cos(ang) * spd * 0.6,
            vy: -40 - Math.random() * 90,
            drag: 0.95,
            gravity: -24,
            r: 2.4 + Math.random() * 4.2,
            color: i % 3 === 0 ? MINERAL.cinnabarGlow : MINERAL.sand,
            age: 0,
            life: 0.58 + Math.random() * 0.25,
            shape: "mist"
          });
        }
      } else if (p === "levee_shield") {
        // Solid stone embankment octagonal ward + golden-jade mortar sparks
        rings.push({ x, y, r0: 16, r1: 82 * scale, color: MINERAL.gold, width: 4.5, age: 0, life: 0.50, oct: true });
        rings.push({ x, y, r0: 10, r1: 62 * scale, color: MINERAL.celadon, width: 2.6, age: 0, life: 0.44, oct: true });
        spawnSparks(x, y, 20, [MINERAL.gold, MINERAL.goldBright, MINERAL.celadonGlow], 50, 165, 2.2, 4.4, 0.52);
      } else if (p === "ship_sail") {
        // Compass-rose wake ripples + billowing gold/azurite wind streaks
        rings.push({ x, y, r0: 10, r1: 66 * scale, color: MINERAL.azurite, width: 3, age: 0, life: 0.48 });
        slashes.push({ x, y: y - 10, angle: -0.35, radius: 56 * scale, color: MINERAL.gold, core: MINERAL.paper, age: 0, life: 0.36 });
        spawnSparks(x, y, 18, [MINERAL.foam, MINERAL.goldBright, MINERAL.azurite], 55, 175, 1.8, 4, 0.50);
      } else if (p === "monsoon_gust") {
        // Diagonal monsoon shear ribbons across sea chart + rain streaks
        for (let b = 0; b < 4; b++) {
          const sy = y + (b - 1.5) * 28;
          const pts = [];
          for (let s = 0; s <= 5; s++) {
            const u = s / 5;
            pts.push({
              x: x - 110 * scale + u * 220 * scale,
              y: sy + u * 48 * scale + Math.sin(u * Math.PI * 2 + b) * 10
            });
          }
          bolts.push({ pts, color: MINERAL.foam, glow: MINERAL.azurite, age: 0, life: 0.44 });
        }
        spawnSparks(x, y, 22, [MINERAL.azurite, MINERAL.foam, MINERAL.indigo], 110, 260, 1.8, 3.6, 0.48);
        screenShake(4.5, 2, 170);
      } else if (p === "pirate_raid") {
        // Crimson cutlass cross-slash + cannon smoke puffs + burning embers
        slashes.push({ x, y, angle: -0.75, radius: 60 * scale, color: MINERAL.cinnabar, core: MINERAL.goldBright, age: 0, life: 0.32 });
        slashes.push({ x, y, angle: 0.75, radius: 54 * scale, color: MINERAL.ink, core: MINERAL.cinnabarGlow, age: 0, life: 0.30 });
        rings.push({ x, y, r0: 10, r1: 80 * scale, color: MINERAL.cinnabar, width: 4, age: 0, life: 0.40 });
        spawnSparks(x, y, 24, [MINERAL.cinnabar, MINERAL.goldBright, MINERAL.ink], 85, 265, 2.2, 5, 0.52);
        hitStop(46);
        screenShake(7, 3.5, 200);
      } else if (p === "customs_seal") {
        // Crisp cinnabar Ming customs square chop stamp impact + brass sparks
        stamps.push({ x, y, size: 54 * scale, color: MINERAL.cinnabar, label: (burstOpts && burstOpts.label) || "市舶印", age: 0, life: 0.62 });
        rings.push({ x, y, r0: 14, r1: 76 * scale, color: MINERAL.gold, width: 3.4, age: 0, life: 0.42 });
        spawnSparks(x, y, 20, [MINERAL.cinnabar, MINERAL.goldBright, MINERAL.gold], 60, 195, 2, 4.2, 0.48);
        hitStop(36);
      } else if (p === "bagua_vortex") {
        // Fengshen 2.0 · Bagua Furnace: imploding octagram rings + golden/jade sparks, then a bright flare
        for (let i = 0; i < 4; i++) {
          rings.push({ x, y, r0: (150 - i * 26) * scale, r1: 10, color: i % 2 ? MINERAL.celadonGlow : MINERAL.goldBright, width: 3.4 - i * 0.4, age: -i * 0.07, life: 0.55, oct: true });
        }
        rings.push({ x, y, r0: 8, r1: 120 * scale, color: MINERAL.goldBright, width: 5, age: -0.5, life: 0.5, oct: true, double: true });
        spawnSparks(x, y, 34, [MINERAL.goldBright, MINERAL.celadonGlow, MINERAL.gold, MINERAL.paper], 90, 300, 2.2, 5, 0.7);
        hitStop(48);
        screenShake(3.5, 3.5, 190);
      } else if (p === "treasure_seize") {
        // Fengshen 2.0 · Luobao Jinqian seizes a hovering Treasure out of the sky
        rings.push({ x, y, r0: 10, r1: 96 * scale, color: MINERAL.goldBright, width: 4.5, age: 0, life: 0.46, double: true });
        slashes.push({ x, y, angle: -1.2, radius: 74 * scale, color: MINERAL.gold, core: MINERAL.paper, age: 0, life: 0.34 });
        slashes.push({ x, y, angle: 1.2, radius: 64 * scale, color: MINERAL.celadonGlow, core: MINERAL.paper, age: 0, life: 0.3 });
        spawnSparks(x, y, 30, [MINERAL.goldBright, MINERAL.gold, MINERAL.paper], 70, 260, 2.4, 5.2, 0.62);
        hitStop(40);
      } else if (p === "gate_shatter") {
        // Fengshen 2.0 · Array Gate broken: cinnabar shock rings + gold shards + camera shake
        rings.push({ x, y, r0: 10, r1: 128 * scale, color: MINERAL.cinnabar, width: 6, age: 0, life: 0.5, double: true });
        rings.push({ x, y, r0: 6, r1: 92 * scale, color: MINERAL.goldBright, width: 3.6, age: 0, life: 0.42, oct: true });
        spawnSparks(x, y, 40, [MINERAL.cinnabar, MINERAL.goldBright, MINERAL.gold, MINERAL.paper], 110, 340, 2.4, 6, 0.66);
        hitStop(62);
        screenShake(6, 5, 230);
      }
    }

    function playCardTrail(fromRect, toRect, trailOpts) {
      if (reduced || !fromRect || !toRect) return;
      const arenaRect = arenaEl.getBoundingClientRect();
      const sx = fromRect.left + fromRect.width / 2 - arenaRect.left;
      const sy = fromRect.top + fromRect.height / 2 - arenaRect.top;
      const ex = toRect.left + toRect.width / 2 - arenaRect.left;
      const ey = toRect.top + toRect.height / 2 - arenaRect.top;
      const cx = (sx + ex) / 2 + (sy > ey ? -45 : 45);
      const cy = Math.min(sy, ey) - 65;
      const color = (trailOpts && trailOpts.color) || MINERAL.gold;
      trails.push({ sx, sy, cx, cy, ex, ey, color, age: 0, life: 0.34 });
    }

    function floatNumber(x, y, text, tone) {
      const palette = {
        dmg: { fill: MINERAL.cinnabar, stroke: MINERAL.paper, size: 30 },
        blk: { fill: MINERAL.indigo, stroke: MINERAL.paper, size: 25 },
        heal: { fill: MINERAL.celadon, stroke: MINERAL.paper, size: 26 },
        law: { fill: MINERAL.gold, stroke: MINERAL.ink, size: 21 }
      };
      const cfg = palette[tone] || palette.dmg;
      floats.push({
        x: x + (Math.random() - 0.5) * 24,
        y,
        text: String(text || ""),
        fill: cfg.fill,
        stroke: cfg.stroke,
        size: cfg.size,
        age: 0,
        life: 1.05
      });
    }

    function hitStop(durationMs) {
      if (reduced) return;
      hitStopUntil = Math.max(hitStopUntil, performance.now() + Math.min(90, Number(durationMs) || 50));
    }

    function screenShake(dx, dy, durationMs) {
      if (reduced || !arenaEl) return;
      const ms = Math.min(360, Number(durationMs) || 190);
      const start = performance.now();
      const magX = Number(dx) || 6;
      const magY = Number(dy) || 3;
      function stepShake(now) {
        const p = (now - start) / ms;
        if (p >= 1 || destroyed) {
          arenaEl.style.transform = "";
          return;
        }
        const decay = 1 - p;
        const ox = (Math.random() * 2 - 1) * magX * decay;
        const oy = (Math.random() * 2 - 1) * magY * decay;
        arenaEl.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px)`;
        requestAnimationFrame(stepShake);
      }
      requestAnimationFrame(stepShake);
    }

    function drawOctagon(cx, cy, r) {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI / 4) * i + Math.PI / 8;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    function frame(ts) {
      if (destroyed) return;
      rafId = requestAnimationFrame(frame);
      if (!ctx) return;

      const rawDt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      const dt = ts < hitStopUntil ? rawDt * 0.12 : rawDt;

      ctx.clearRect(0, 0, width, height);

      // 1. Ambient floating gold-leaf dust
      for (let i = 0; i < ambient.length; i++) {
        const a = ambient[i];
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.phase += dt * 1.8;
        if (a.y < -10) { a.y = height + 10; a.x = Math.random() * width; }
        if (a.x < -10) a.x = width + 10;
        if (a.x > width + 10) a.x = -10;
        const pulse = a.alpha * (0.65 + 0.35 * Math.sin(a.phase));
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Calligraphic card flight trails
      for (let i = trails.length - 1; i >= 0; i--) {
        const tr = trails[i];
        tr.age += dt;
        const t = tr.age / tr.life;
        if (t >= 1) { trails.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 4.5 * (1 - t * 0.6);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tr.sx, tr.sy);
        ctx.quadraticCurveTo(tr.cx, tr.cy, tr.ex, tr.ey);
        ctx.stroke();
        // Moving spark head
        const u = Math.min(1, t * 1.4);
        const inv = 1 - u;
        const hx = inv * inv * tr.sx + 2 * inv * u * tr.cx + u * u * tr.ex;
        const hy = inv * inv * tr.sy + 2 * inv * u * tr.cy + u * u * tr.ey;
        ctx.fillStyle = MINERAL.goldBright;
        ctx.beginPath();
        ctx.arc(hx, hy, 5.5 * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Shockwave & Bagua rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const rg = rings[i];
        rg.age += dt;
        const t = rg.age / rg.life;
        if (t >= 1) { rings.splice(i, 1); continue; }
        if (t < 0) continue; // delayed ring (staggered presets)
        const ease = 1 - Math.pow(1 - t, 3);
        const r = rg.r0 + (rg.r1 - rg.r0) * ease;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.88;
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = rg.width * (1 - t * 0.55);
        if (rg.oct) {
          drawOctagon(rg.x, rg.y, r);
        } else {
          ctx.beginPath();
          ctx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
          ctx.stroke();
          if (rg.double) {
            ctx.lineWidth = Math.max(1, rg.width * 0.45 * (1 - t));
            ctx.beginPath();
            ctx.arc(rg.x, rg.y, r * 0.72, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 4. Sword slash ink arcs
      for (let i = slashes.length - 1; i >= 0; i--) {
        const sl = slashes[i];
        sl.age += dt;
        const t = sl.age / sl.life;
        if (t >= 1) { slashes.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(sl.x, sl.y);
        ctx.rotate(sl.angle);
        ctx.globalAlpha = 1 - t;
        ctx.strokeStyle = sl.color;
        ctx.lineWidth = 10 * (1 - t * 0.65);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(0, 0, sl.radius, -1.1 + t * 0.5, 0.9 + t * 0.4);
        ctx.stroke();
        ctx.strokeStyle = sl.core;
        ctx.lineWidth = 3.5 * (1 - t * 0.6);
        ctx.beginPath();
        ctx.arc(0, 0, sl.radius - 2, -0.9 + t * 0.5, 0.75 + t * 0.4);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Thunder whip lightning bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const bl = bolts[i];
        bl.age += dt;
        const t = bl.age / bl.life;
        if (t >= 1) { bolts.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = 1 - t;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = bl.glow;
        ctx.lineWidth = 6 * (1 - t * 0.5);
        ctx.beginPath();
        bl.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();
        ctx.strokeStyle = bl.color;
        ctx.lineWidth = 2.4 * (1 - t * 0.4);
        ctx.stroke();
        ctx.restore();
      }

      // 6. Mineral & ink particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.age += dt;
        const t = pt.age / pt.life;
        if (t >= 1) { particles.splice(i, 1); continue; }
        pt.vx *= Math.pow(pt.drag, dt * 60);
        pt.vy = pt.vy * Math.pow(pt.drag, dt * 60) + pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        ctx.save();
        ctx.globalAlpha = (1 - t) * (pt.shape === "mist" ? 0.36 : 0.92);
        ctx.fillStyle = pt.color;
        if (pt.shape === "diamond") {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(Math.PI / 4);
          const s = pt.r * (1 - t * 0.35);
          ctx.fillRect(-s, -s, s * 2, s * 2);
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * (pt.shape === "mist" ? 1 + t * 0.8 : 1 - t * 0.3), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 7. Cinnabar imperial chop stamps (customs_seal)
      for (let i = stamps.length - 1; i >= 0; i--) {
        const st = stamps[i];
        st.age += dt;
        const t = st.age / st.life;
        if (t >= 1) { stamps.splice(i, 1); continue; }
        const sc = t < 0.16 ? 1.45 - (t / 0.16) * 0.45 : 1 + t * 0.06;
        const alpha = t > 0.62 ? Math.max(0, (1 - t) / 0.38) : 0.92;
        const half = st.size * 0.5;
        ctx.save();
        ctx.translate(st.x, st.y);
        ctx.scale(sc, sc);
        ctx.rotate(-0.07);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "rgba(255, 250, 244, 0.85)";
        ctx.fillRect(-half, -half, st.size, st.size);
        ctx.strokeStyle = st.color;
        ctx.lineWidth = 3.2;
        ctx.strokeRect(-half, -half, st.size, st.size);
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-half + 4, -half + 4, st.size - 8, st.size - 8);
        ctx.fillStyle = st.color;
        ctx.font = `700 ${Math.round(st.size * 0.27)}px "Ma Shan Zheng", "Kalam", serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(st.label, 0, 1);
        ctx.restore();
      }

      // 8. Calligraphic floating damage / block numbers
      for (let i = floats.length - 1; i >= 0; i--) {
        const fl = floats[i];
        fl.age += dt;
        const t = fl.age / fl.life;
        if (t >= 1) { floats.splice(i, 1); continue; }
        const rise = 46 * (1 - Math.pow(1 - t, 2.2));
        const popScale = t < 0.16 ? 0.8 + (t / 0.16) * 0.36 : 1.16 - ((t - 0.16) / 0.84) * 0.16;
        ctx.save();
        ctx.globalAlpha = t > 0.65 ? Math.max(0, (1 - t) / 0.35) : 1;
        ctx.translate(fl.x, fl.y - rise);
        ctx.scale(popScale, popScale);
        ctx.font = `700 ${fl.size}px "Ma Shan Zheng", "Kalam", serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = fl.stroke;
        ctx.strokeText(fl.text, 0, 0);
        ctx.fillStyle = fl.fill;
        ctx.fillText(fl.text, 0, 0);
        ctx.restore();
      }
    }

    rafId = requestAnimationFrame(frame);

    function bindCardTilt(containerEl) {
      if (!containerEl || reduced) return;
      containerEl.addEventListener("mousemove", (ev) => {
        const card = ev.target.closest(".play-card");
        if (!card || card.disabled) return;
        const r = card.getBoundingClientRect();
        const nx = (ev.clientX - r.left) / Math.max(1, r.width);
        const ny = (ev.clientY - r.top) / Math.max(1, r.height);
        const rx = ((0.5 - ny) * 14).toFixed(2);
        const ry = ((nx - 0.5) * 16).toFixed(2);
        card.style.setProperty("--mx", (nx * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (ny * 100).toFixed(1) + "%");
        card.style.setProperty("--tilt-rx", rx + "deg");
        card.style.setProperty("--tilt-ry", ry + "deg");
      });
      containerEl.addEventListener("mouseout", (ev) => {
        const card = ev.target.closest(".play-card");
        if (card && !card.contains(ev.relatedTarget)) {
          card.style.removeProperty("--tilt-rx");
          card.style.removeProperty("--tilt-ry");
        }
      });
    }

    function destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", resize);
    }

    return {
      burst,
      playCardTrail,
      floatNumber,
      screenShake,
      hitStop,
      bindCardTilt,
      resize,
      destroy
    };
  }

  global.RuleForgeVFX = { create, MINERAL };
})(window);
