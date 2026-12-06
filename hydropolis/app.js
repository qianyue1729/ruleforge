/* ==========================================================================
   HydroPolis: Anlan Water City (安澜水城 · 治水舆图)
   Zero-Server Pyodide WASM Controller + Style-H1 Map Overlay + Canvas 2D VFX/SFX
   Aligned 1:1 with src/hydropolis/web_bridge.py
   ========================================================================== */
(function () {
  "use strict";

  const BYOK_STORAGE_KEY = "hydropolis_byok_v1";

  const BYOK_PRESETS = {
    zhipu: { url: "https://open.bigmodel.cn/api/paas/v4/chat/completions", model: "glm-4-flash" },
    deepseek: { url: "https://api.deepseek.com/chat/completions", model: "deepseek-chat" },
    openai: { url: "https://api.openai.com/v1/chat/completions", model: "gpt-4o-mini" },
    custom: { url: "", model: "" }
  };

  const WEIR_OPTIONS = [
    { id: "BALANCED", zh: "均衡", en: "Bal." },
    { id: "IRRIGATION", zh: "灌田", en: "Farm" },
    { id: "CITY_PRIORITY", zh: "保城", en: "City" },
    { id: "SPILLWAY", zh: "泄洪", en: "Spill" }
  ];

  const SECTOR_OPTIONS = [
    { id: "CITY", zh: "城堤", en: "City" },
    { id: "FARMLAND", zh: "圩田", en: "Farm" },
    { id: "WEIR", zh: "鱼嘴", en: "Weir" }
  ];

  const I18N = {
    en: {
      doc_title: "HydroPolis: Anlan Water City — RuleForge Zero-Server Civic Hydrology",
      brand_title: "HydroPolis · Anlan",
      back_home: "← RuleForge",
      wasm_pill: "$0/season WASM",
      mode_m0: "Baseline M0",
      mode_mstar: "Evolved M*",
      pace_express: "6-Season Express",
      pace_standard: "12-Season Full",
      seed_lbl: "Seed",
      btn_replay: "Replay",
      btn_rand: "New",
      btn_rules: "Laws",
      btn_codex: "Codex",
      btn_byok: "BYOK",
      tab_laws: "Evolved Laws · Gate 3",
      tab_codex: "Hydrology Codex · 80 Fascicles",
      forecast_lbl: "Hydrology Forecast & Hoarder Pressure",
      laws_kicker: "Compiled RuleForge Water Laws",
      ap_lbl: "Decrees",
      target_all: "Anlan Basin",
      btn_end_season: "Next Season",
      sum_new_seed: "New Random Seed",
      byok_title: "BYOK Civic Hydrology Advisor",
      byok_sub: "Optional client-side LLM advisor routed strictly through deterministic legality projection Π_legal(u_LLM).",
      byok_notice: "Your API key stays ONLY in browser localStorage and calls your provider directly. Every suggested decree is projected through Python Π_legal(u_LLM) inside Pyodide—blocking rival Monsoon/Hoarder tools.",
      byok_preset: "Provider Preset",
      byok_model: "Model Name",
      byok_url: "Chat Completions Endpoint URL",
      byok_key: "API Key (localStorage only)",
      byok_clear: "Clear Key",
      byok_save: "Save Locally",
      byok_test_guard: "Test Π_legal Guard",
      byok_ask: "Ask River Commissioner (Π_legal)",
      rules_title: "RuleForge Water Laws & Hydraulic Codex",
      rules_sub: "Inspect Phase C Gate-3 compiled laws and 714k-char Kanripo classical river-engineering citations.",
      probe_title: "Live Hoarder Arbitrage Red-Team Probe",
      probe_btn: "Run Probe on Current Mode",
      probe_hint: "Tests whether aggressive water hoarding can drain basin canals & profit illicitly under Baseline M0 vs. Evolved M*.",
      mode_evolved_title: "Evolved M* Hydraulic Laws Active",
      mode_baseline_title: "Baseline M0 Skeleton (Before Evolution)",
      m0_hint: "Baseline M0 omits compiled conservation stabilizers. Switch to Evolved M* on this exact seed to compare!",
      m0_switch_cta: "Switch Same Seed to Evolved M*",
      inv_ok: "I1–I6: 0 Violations",
      inv_warn: "Invariant Warning",
      victory_h: "Basin Stabilized — Anlan Secured!",
      defeat_h: "Basin Collapse — Flood or Drought Crisis",
      replay_in_m0: "Replay Seed #{seed} in Baseline M0",
      replay_in_mstar: "Replay Seed #{seed} in Evolved M*",
      byok_missing_key: "Enter your own API key first (or test Π_legal offline guard).",
      byok_saved: "Saved locally in browser localStorage.",
      byok_cleared: "Cleared local BYOK key.",
      byok_thinking: "Consulting LLM endpoint and running Π_legal(u_LLM)...",
      byok_exec: "Execute Projected Decree"
    },
    zh: {
      doc_title: "安澜水城 · 治水舆图 (HydroPolis) — RuleForge 零服务器水利守恒沙箱",
      brand_title: "安澜水城",
      back_home: "← 返回 RuleForge",
      wasm_pill: "$0/季 WASM",
      mode_m0: "基线 M0 (演化前)",
      mode_mstar: "演化版 M* (RuleForge)",
      pace_express: "6季快闪",
      pace_standard: "12季完整",
      seed_lbl: "种子",
      btn_replay: "重开",
      btn_rand: "新种子",
      btn_rules: "演化法则",
      btn_codex: "治水考据",
      btn_byok: "BYOK 河督",
      tab_laws: "演化法则 · Gate 3",
      tab_codex: "治水典籍 · 80卷原典",
      forecast_lbl: "水情预报 & 豪右囤水",
      laws_kicker: "RuleForge 编译水政法则",
      ap_lbl: "政令",
      target_all: "安澜流域",
      btn_end_season: "推进下季",
      sum_new_seed: "开启新随机种子",
      byok_title: "BYOK 个人大模型治水参赞",
      byok_sub: "可选客户端大模型建议，所有治水政令强制经过确定性合法投影 Π_legal(u_LLM) 校验。",
      byok_notice: "隐私与防作弊承诺：API Key 仅保存在本机浏览器 localStorage，直接由浏览器发往所选厂商接口；所有建议必经 Pyodide 内 Python Π_legal(u_LLM) 校验，严禁越权调用天时/豪右指令。",
      byok_preset: "模型厂商预设",
      byok_model: "模型名称",
      byok_url: "Chat Completions 接口地址",
      byok_key: "API Key（仅存本机浏览器）",
      byok_clear: "清除密钥",
      byok_save: "本地保存",
      byok_test_guard: "测试 Π_legal 防作弊",
      byok_ask: "询问河督（Π_legal 校验）",
      rules_title: "RuleForge 水政法则与治水典籍",
      rules_sub: "查看 Phase C 500 局守恒铁闸编译法则，与 71 万字《河防通议》《河防一览》《农政全书》原典考据。",
      probe_title: "实时豪右囤水套利红队探针",
      probe_btn: "在当前规则下运行探针",
      probe_hint: "实测当前规则（基线 M0 vs 演化版 M*）下，豪右囤水套利能否吸干流域水库并牟取暴利。",
      mode_evolved_title: "演化版 M* 治水法则生效中",
      mode_baseline_title: "基线 M0 骨架（规则演化前）",
      m0_hint: "基线 M0 未实装编译守恒水政法则。点击下方按钮用完全相同的种子切换至演化版 M* 体验差距！",
      m0_switch_cta: "同种子切换至演化版 M*",
      inv_ok: "I1–I6：0 违例",
      inv_warn: "守恒告警",
      victory_h: "河清海晏 — 安澜水城平安度汛！",
      defeat_h: "堤溃库竭 — 流域治水失守",
      replay_in_m0: "用同种子 #{seed} 重玩基线 M0",
      replay_in_mstar: "用同种子 #{seed} 重玩演化版 M*",
      byok_missing_key: "请先填入你自己的 API Key（或点击左侧测试 Π_legal 防作弊）。",
      byok_saved: "已保存至浏览器 localStorage。",
      byok_cleared: "已清除本地 BYOK 密钥。",
      byok_thinking: "正在直连所选大模型并执行 Π_legal(u_LLM) 合法投影...",
      byok_exec: "执行合法投影政令"
    }
  };

  let lang = "zh";
  let mode = "evolved";
  let pace = "express";
  let seed = 63149;
  let gameId = null;
  let catalog = null;
  let causalSummary = null;
  let codexData = null;
  let activeCodexFilter = "all";
  let state = null;
  let prevState = null;
  let selectedNodeId = "n_weir";
  let busy = false;
  let toastTimer = null;
  let lastProjectedAction = null;
  let vfx = null;

  const pendingRpc = new Map();
  let rpcCounter = 0;
  let worker = null;

  function t(key) { return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key; }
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
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function showToast(msg, tone) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.className = "toast-banner show " + (tone || "");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  }
  function playSfx(cue) {
    if (window.RuleForgeSFX && typeof window.RuleForgeSFX.play === "function") window.RuleForgeSFX.play(cue);
  }
  function syncMuteButton() {
    const btn = document.getElementById("btnMuteToggle");
    if (!btn) return;
    const muted = Boolean(window.RuleForgeSFX && window.RuleForgeSFX.isMuted());
    btn.classList.toggle("muted", muted);
    btn.setAttribute("aria-pressed", String(muted));
    btn.innerHTML = window.HydroArt ? window.HydroArt.soundIcon(muted) : (muted ? "🔇" : "🔊");
  }

  function nodePos(n) {
    const rawX = typeof n.map_x === "number" ? (n.map_x <= 1.0 ? n.map_x * 100 : n.map_x) : 50;
    const rawY = typeof n.map_y === "number" ? (n.map_y <= 1.0 ? n.map_y * 100 : n.map_y) : 50;
    return {
      x: Math.max(13, Math.min(87, rawX)),
      y: Math.max(19, Math.min(83, rawY))
    };
  }

  function centerInMap(el) {
    const map = document.getElementById("basinMapCol");
    if (!map) return { x: 240, y: 180 };
    const mr = map.getBoundingClientRect();
    if (!el) return { x: mr.width * 0.5, y: mr.height * 0.5 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5 - mr.left, y: r.top + r.height * 0.5 - mr.top };
  }

  function initVfx() {
    const canvas = document.getElementById("vfxCanvas");
    const map = document.getElementById("basinMapCol");
    if (window.RuleForgeVFX && canvas && map) {
      vfx = window.RuleForgeVFX.create(canvas, map, { ambient: true });
      vfx.bindCardTilt(document.getElementById("policyDeck"));
    }
  }

  function apiCall(method, path, bodyObj) {
    return new Promise((resolve, reject) => {
      if (!worker) { reject(new Error("Pyodide worker not initialized.")); return; }
      const id = "rpc_" + ++rpcCounter;
      pendingRpc.set(id, { resolve, reject });
      worker.postMessage({ type: "request", id, method, path, body: bodyObj ? JSON.stringify(bodyObj) : "" });
    });
  }

  function initWorker() {
    const bar = document.getElementById("bootBarFill");
    const stageText = document.getElementById("bootStageText");
    const overlay = document.getElementById("bootOverlay");

    worker = new Worker("./pyodide_worker.js?v=2");
    worker.onmessage = async (ev) => {
      const msg = ev.data;
      if (!msg) return;
      if (msg.type === "status") {
        if (bar && typeof msg.progress === "number") bar.style.width = Math.max(8, Math.min(100, msg.progress)) + "%";
        if (stageText) stageText.textContent = lang === "zh" ? (msg.detailZh || msg.detailEn) : (msg.detailEn || msg.detailZh);
        if (msg.stage === "error" && stageText) stageText.style.color = "#b91c1c";
        if (msg.stage === "ready") {
          try {
            await hydrateAfterBoot();
            if (overlay) overlay.classList.add("hidden");
          } catch (err) {
            if (stageText) { stageText.style.color = "#b91c1c"; stageText.textContent = "Startup error: " + String(err && err.message ? err.message : err); }
          }
        }
      } else if (msg.type === "response" && msg.id) {
        const entry = pendingRpc.get(msg.id);
        if (!entry) return;
        pendingRpc.delete(msg.id);
        let parsed = {};
        try { parsed = JSON.parse(msg.body || "{}"); } catch (_e) { parsed = { ok: false, detail: msg.body }; }
        entry.resolve({ status: msg.status, data: parsed });
      }
    };
  }

  async function hydrateAfterBoot() {
    const [healthRes, catRes, causalData, codexJson, artManifest] = await Promise.all([
      apiCall("GET", "/health"),
      apiCall("GET", "/catalog"),
      fetch("./py_bundle/causal_summary.json?v=2").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("./py_bundle/hydropolis_codex_ui.json?v=2").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("./assets/art/asset_manifest.json?v=2").then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ]);
    if (artManifest && window.HydroArt) window.HydroArt.setManifest(artManifest);
    if (catRes.status === 200) catalog = catRes.data;
    if (causalData) {
      causalSummary = causalData;
      if (Array.isArray(causalData.demo_contrast_seeds) && causalData.demo_contrast_seeds.length > 0) {
        seed = Number(causalData.demo_contrast_seeds[0]) || seed;
        renderContrastSeedButtons(causalData.demo_contrast_seeds);
      }
    }
    if (codexJson) codexData = codexJson;
    else {
      const codexRes = await apiCall("GET", "/codex").catch(() => ({ status: 404 }));
      if (codexRes && codexRes.status === 200 && codexRes.data) codexData = codexRes.data.codex || codexRes.data;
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
      `<span>${lang === "zh" ? "实证对照种子：" : "Verified contrast seeds:"}</span>` +
      seeds.slice(0, 4).map((s) => `<button type="button" class="icon-pill-btn" data-preset-seed="${Number(s)}">#${Number(s)}</button>`).join("");
    bar.querySelectorAll("[data-preset-seed]").forEach((btn) => {
      btn.addEventListener("click", () => startNewRun(Number(btn.getAttribute("data-preset-seed")), mode, pace));
    });
  }

  async function startNewRun(nextSeed, nextMode, nextPace) {
    if (busy) return;
    busy = true;
    prevState = null;
    mode = nextMode === "baseline" ? "baseline" : "evolved";
    if (nextPace === "express" || nextPace === "standard") pace = nextPace;
    seed = Math.max(1, Math.min(999999, parseInt(nextSeed, 10) || 63149));
    const seedInp = document.getElementById("seedInput");
    if (seedInp) seedInp.value = String(seed);

    try {
      const res = await apiCall("POST", "/games", { seed, mode, pace });
      if (res.status !== 200 || !res.data || !res.data.state) {
        showToast((res.data && res.data.detail) || "Failed to start HydroPolis run.", "warn");
        return;
      }
      gameId = res.data.game_id;
      state = res.data.state;
      const probeOut = document.getElementById("probeResultText");
      if (probeOut) probeOut.textContent = t("probe_hint");
      renderAll();
    } finally {
      busy = false;
    }
  }

  async function sendAction(actionPayload, fxOverride) {
    if (busy || !gameId) return;
    busy = true;
    prevState = state ? JSON.parse(JSON.stringify(state)) : null;
    try {
      const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/action`, actionPayload);
      if (res.status !== 200 || !res.data || res.data.ok === false) {
        showToast((res.data && (res.data.detail || res.data.error)) || `Action rejected (${res.status})`, "warn");
        return;
      }
      state = res.data.state;
      renderAll();
      triggerHydroFx(prevState, state, actionPayload, fxOverride, res.data.turn_events || []);
    } finally {
      busy = false;
    }
  }

  function triggerHydroFx(before, after, actionPayload, fxOverride, turnEvents) {
    const kind = String((actionPayload && actionPayload.kind) || "").toUpperCase();
    let anchorNodeId = selectedNodeId || "n_weir";
    if (kind === "SET_WEIR") anchorNodeId = "n_weir";
    else if (kind === "FORTIFY_LEVEE") {
      const sec = String(actionPayload.sector || "CITY").toUpperCase();
      anchorNodeId = sec === "FARMLAND" ? "n_farmland" : sec === "WEIR" ? "n_weir" : "n_city";
    }
    const targetEl = document.querySelector(`[data-node-id="${CSS.escape(anchorNodeId)}"]`);
    const pt = centerInMap(targetEl);
    const fx = fxOverride || (window.HydroArt ? window.HydroArt.getActionVfxSfx(actionPayload) : { vfxPreset: "sluice_ripple", sfxCue: "sluice_chime" });
    if (vfx) {
      vfx.burst(fx.vfxPreset, pt.x, pt.y, { scale: 1.0 });
      const wOpt = WEIR_OPTIONS.find((w) => w.id === actionPayload.mode);
      const wLbl = wOpt ? (lang === "zh" ? wOpt.zh : wOpt.en) : actionPayload.mode;
      const labelMap = {
        SET_WEIR: lang === "zh" ? `分水·${wLbl}` : `Weir ${wLbl}`,
        FORTIFY_LEVEE: lang === "zh" ? "加筑堤防" : "Levee +",
        DREDGE_SILT: lang === "zh" ? "疏浚清淤" : "Dredged",
        ISSUE_BOND: lang === "zh" ? "+库银债" : "+Bond",
        END_SEASON: lang === "zh" ? `第 ${after.season} 季` : `Season ${after.season}`
      };
      if (labelMap[kind]) vfx.floatNumber(pt.x, pt.y - 24, labelMap[kind], kind === "ISSUE_BOND" ? "law" : "blk");
    }
    playSfx(fx.sfxCue);

    const prevLaw = (before && before.active_laws || []).reduce((a, l) => a + Number(l.triggers_this_run || 0), 0);
    const nextLaw = (after && after.active_laws || []).reduce((a, l) => a + Number(l.triggers_this_run || 0), 0);
    const lawEv = Array.isArray(turnEvents) && turnEvents.find((e) => e && e.kind === "REACTIVE_LAW");
    if (nextLaw > prevLaw || lawEv) {
      const cp = centerInMap(null);
      if (vfx) {
        vfx.burst("law_pulse", cp.x, cp.y, { scale: 1.0 });
        vfx.floatNumber(cp.x, cp.y - 30, lang === "zh" ? "✦ 水政法则触发" : "✦ Water Law Fired", "law");
      }
      playSfx("law_chime");
    }
    const phase = String((after && after.phase) || "").toUpperCase();
    const prevPhase = String((before && before.phase) || "").toUpperCase();
    if (phase === "VICTORY" && prevPhase !== "VICTORY") playSfx("victory_gong");
    if (phase === "DEFEAT" && prevPhase !== "DEFEAT") playSfx("defeat_bell");
  }

  function renderAll() {
    if (!state) return;
    syncModeAndPace();
    renderStatusStrip();
    renderBasinMap();
    renderSideHud();
    renderPolicyDeck();
    renderSummaryIfDone();
  }

  function syncModeAndPace() {
    const b0 = document.getElementById("btnModeM0");
    const bs = document.getElementById("btnModeMStar");
    if (b0) { b0.classList.toggle("active", mode === "baseline"); b0.setAttribute("aria-checked", String(mode === "baseline")); }
    if (bs) { bs.classList.toggle("active", mode === "evolved"); bs.setAttribute("aria-checked", String(mode === "evolved")); }
    const pe = document.getElementById("btnPaceExpress");
    const ps = document.getElementById("btnPaceStandard");
    if (pe) { pe.classList.toggle("active", pace === "express"); pe.setAttribute("aria-checked", String(pace === "express")); }
    if (ps) { ps.classList.toggle("active", pace === "standard"); ps.setAttribute("aria-checked", String(pace === "standard")); }

    const ruleTag = document.getElementById("arenaRuleTag");
    const seedTag = document.getElementById("arenaSeedTag");
    if (ruleTag) ruleTag.textContent = mode === "evolved" ? "RULEFORGE · EVOLVED M* (COMPILED)" : "RULEFORGE · BASELINE M0 (PRE-EVOLUTION)";
    const inv = state.invariants || {};
    const viol = Number(inv.violations_count || 0);
    if (seedTag) seedTag.textContent = `SEED #${state.seed || seed} · ${inv.water_conservation_ok !== false && viol === 0 ? "MASS CONSERVED (0 VIOL)" : "VIOL: " + viol}`;
  }

  function renderStatusStrip() {
    const tl = state.timeline || { current_season: state.season || 1, total_seasons: state.total_seasons || 6, seasons: [] };
    const stepper = document.getElementById("seasonStepper");
    if (stepper) {
      stepper.innerHTML = (tl.seasons || [])
        .map((s) => {
          const st = String(s.status || "LOCKED").toUpperCase();
          const cls = st === "CLEARED" ? "done" : st === "CURRENT" || st === "FAILED" ? "now" : "";
          const lbl = lang === "zh"
            ? `S${s.season}·${(s.label_zh || "").replace(/^第\d+季[·:\s-]*/, "").slice(0, 2) || s.season}`
            : `S${s.season}`;
          return `<span class="season-pip ${cls}" title="${escapeHtml(pickLoc(s, "label"))}">${escapeHtml(lbl)}</span>`;
        })
        .join("");
    }

    const inv = state.invariants || {};
    const kMass = document.getElementById("kpiMassBal");
    if (kMass) {
      const exp = inv.expected_water != null ? Number(inv.expected_water).toFixed(0) : "--";
      const act = inv.actual_water != null ? Number(inv.actual_water).toFixed(0) : "--";
      kMass.textContent = lang === "zh" ? `ΔV 守恒 ${act}/${exp}m³` : `ΔV Bal ${act}/${exp}m³`;
    }

    const c = state.city || {};
    const kTreas = document.getElementById("kpiTreasury");
    if (kTreas) {
      kTreas.textContent =
        lang === "zh"
          ? `库银 ${c.treasury} · 债 ${c.debt}/${c.debt_ceiling} · 民生 ${c.welfare}`
          : `Treas ${c.treasury} · Debt ${c.debt}/${c.debt_ceiling} · Wel ${c.welfare}`;
    }

    const h = state.hoarder || {};
    const kHoard = document.getElementById("kpiHoarder");
    if (kHoard) {
      kHoard.textContent =
        lang === "zh"
          ? `豪右蓄池 ${h.cistern_vol || 0}m³ · 暴利 ${h.illicit_profit || 0}`
          : `Hoarder ${h.cistern_vol || 0}m³ · Profit ${h.illicit_profit || 0}`;
    }

    const turnMeta = document.getElementById("turnMetaBadge");
    if (turnMeta) {
      turnMeta.textContent =
        lang === "zh"
          ? `第 ${state.season}/${state.total_seasons} 季 · 政令 ${c.mayor_ap}/${c.max_mayor_ap}`
          : `Season ${state.season}/${state.total_seasons} · AP ${c.mayor_ap}/${c.max_mayor_ap}`;
    }

    const apVal = document.getElementById("apVal");
    const apOrb = document.getElementById("apOrb");
    if (apVal) apVal.textContent = `${c.mayor_ap}/${c.max_mayor_ap}`;
    if (apOrb) apOrb.classList.toggle("empty", Number(c.mayor_ap || 0) <= 0);
  }

  function renderBasinMap() {
    const layer = document.getElementById("basinNodesLayer");
    const svg = document.getElementById("flowLinksSvg");
    if (!layer) return;
    const nodes = state.nodes || [];
    const posMap = new Map();
    nodes.forEach((n) => posMap.set(n.node_id, nodePos(n)));

    if (svg) {
      const channels = state.channels || [];
      svg.innerHTML = channels
        .map((ch) => {
          const p1 = posMap.get(ch.src_node_id);
          const p2 = posMap.get(ch.dst_node_id);
          if (!p1 || !p2) return "";
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - 4;
          const w = Math.max(0.55, Math.min(1.4, 0.55 + Number(ch.last_flow || 0) / 80));
          return `<path class="flow-edge" style="stroke-width:${w.toFixed(2)}" d="M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}" />`;
        })
        .join("");
    }

    layer.innerHTML = nodes
      .map((n) => {
        const pt = posMap.get(n.node_id);
        const name = pickLoc(n, "name") || n.node_id;
        const pct = Math.max(0, Math.min(100, Number(n.fill_ratio || 0) * 100));
        const band = String(n.status_band || "SAFE").toUpperCase();
        const flood = band === "FLOOD_RISK";
        const drought = band === "DROUGHT";
        const fillCls = flood ? "flood" : drought ? "drought" : "";
        const badgeLbl = flood ? (lang === "zh" ? "汛警" : "FLOOD") : drought ? (lang === "zh" ? "旱警" : "DRY") : (lang === "zh" ? "安澜" : "SAFE");
        const cardCls = [
          "basin-node-card",
          selectedNodeId === n.node_id ? "selected" : "",
          flood ? "alert-flood" : drought ? "alert-drought" : ""
        ].filter(Boolean).join(" ");
        return `
          <button type="button" class="${cardCls}" style="left:${pt.x}%;top:${pt.y}%" data-node-id="${escapeHtml(n.node_id)}">
            <div class="node-head">
              <strong>${escapeHtml(name)}</strong>
              <span class="node-role">${escapeHtml(badgeLbl)}</span>
            </div>
            <div class="water-meter">
              <div class="water-fill ${fillCls}" style="width:${pct.toFixed(0)}%"></div>
              <span>${Math.round(n.vol)} / ${Math.round(n.cap)} m³</span>
            </div>
            <div class="node-meta-row">
              <span>${lang === "zh" ? `安澜线 ${Math.round(n.safe_min)}–${Math.round(n.safe_max)}` : `Safe ${Math.round(n.safe_min)}–${Math.round(n.safe_max)}`}</span>
              <span>${Math.round(pct)}%</span>
            </div>
          </button>`;
      })
      .join("");

    layer.querySelectorAll("[data-node-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedNodeId = btn.getAttribute("data-node-id");
        playSfx("ui_click");
        renderBasinMap();
        renderSelectedTargetChip();
      });
    });
    renderSelectedTargetChip();
  }

  function renderSelectedTargetChip() {
    const chip = document.getElementById("selectedNodeChip");
    if (!chip) return;
    const c = state.city || {};
    const cur = (state.nodes || []).find((n) => n.node_id === selectedNodeId);
    const modeLbl = WEIR_OPTIONS.find((w) => w.id === c.weir_mode);
    const wm = modeLbl ? (lang === "zh" ? modeLbl.zh : modeLbl.en) : c.weir_mode;
    chip.textContent = cur ? `${pickLoc(cur, "name")} · ${wm}` : t("target_all");
  }

  function renderSideHud() {
    const callout = document.getElementById("modeCallout");
    const titleEl = document.getElementById("modeCalloutTitle");
    const badgeEl = document.getElementById("modeCalloutBadge");
    const viol = Number((state.invariants && state.invariants.violations_count) || 0);
    if (callout) callout.className = "mode-callout " + (mode === "evolved" ? "evolved" : "baseline");
    if (titleEl) titleEl.textContent = mode === "evolved" ? t("mode_evolved_title") : t("mode_baseline_title");
    if (badgeEl) badgeEl.textContent = viol === 0 ? t("inv_ok") : `${t("inv_warn")} (${viol})`;

    const climTag = document.getElementById("seasonClimateTag");
    const fBody = document.getElementById("forecastBody");
    const fc = state.forecast || {};
    const c = state.city || {};
    const mon = state.monsoon || {};
    if (climTag) {
      climTag.textContent =
        pickLoc(fc, "band") ||
        (lang === "zh" ? `堤 ${c.levee} · 淤 ${c.silt}` : `Levee ${c.levee} · Silt ${c.silt}`);
    }
    if (fBody) {
      const fcLine =
        pickLoc(fc, "summary") ||
        (fc.inflow_low != null
          ? (lang === "zh" ? `预计来水 ${fc.inflow_low}–${fc.inflow_high} m³ · 堤防 ${c.levee} · 淤沙 ${c.silt}` : `Expected inflow ${fc.inflow_low}–${fc.inflow_high} m³ · Levee ${c.levee} · Silt ${c.silt}`)
          : `${lang === "zh" ? "堤防" : "Levee"} ${c.levee} · ${lang === "zh" ? "淤沙" : "Silt"} ${c.silt}`);
      const monLine = pickLoc(mon, "last_action") || "";
      fBody.textContent = monLine ? `${fcLine} · ${monLine}` : fcLine;
    }

    const lawsEl = document.getElementById("activeLawsInline");
    const hintEl = document.getElementById("lawsCountHint");
    const laws = state.active_laws || [];
    const evActs = state.evolved_actions || [];
    if (hintEl) {
      hintEl.textContent =
        mode === "evolved"
          ? lang === "zh"
            ? `+${evActs.length} 按钮 · ${laws.length} 项常驻法则`
            : `+${evActs.length} btn · ${laws.length} laws`
          : "M0: 0";
    }
    if (lawsEl) {
      if (mode === "baseline") {
        lawsEl.innerHTML = `<div class="m0-blank-hint"><div>${escapeHtml(t("m0_hint"))}</div><button type="button" id="btnQuickEvolved">${escapeHtml(t("m0_switch_cta"))}</button></div>`;
        const qb = document.getElementById("btnQuickEvolved");
        if (qb) qb.addEventListener("click", () => startNewRun(seed, "evolved", pace));
      } else if (laws.length === 0 && evActs.length === 0) {
        lawsEl.innerHTML = `<div class="law-inline-card">${lang === "zh" ? "Phase C 编译法则就绪后将在此展示。" : "Compiled laws will appear after Phase C completes."}</div>`;
      } else {
        const passiveHtml = laws
          .map((l) => `<div class="law-inline-card"><strong>✦ ${escapeHtml(pickLoc(l, "name") || l.mechanic_id)} (${l.triggers_this_run || 0}×)</strong>${escapeHtml(pickLoc(l, "summary") || "")}</div>`)
          .join("");
        const activeHtml = evActs
          .map((a, idx) => `<button type="button" class="sub-act-btn" style="width:100%;text-align:left;padding:6px 8px" data-ev-idx="${idx}" ${a.enabled ? "" : "disabled"}><strong>✦ ${escapeHtml(pickLoc(a, "name"))}</strong> (${escapeHtml(a.cost_summary || "")})</button>`)
          .join("");
        lawsEl.innerHTML = passiveHtml + activeHtml;
        lawsEl.querySelectorAll("[data-ev-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const a = evActs[Number(btn.getAttribute("data-ev-idx"))];
            if (a) sendAction({ kind: "EVOLVED_ACTION", mechanic_id: a.mechanic_id, mode_id: a.mode_id, params: {} }, { vfxPreset: "law_pulse", sfxCue: "law_chime" });
          });
        });
      }
    }

    const logEl = document.getElementById("chronicleLog");
    if (logEl) {
      const logs = (state.event_log || []).slice(-6).reverse();
      logEl.innerHTML = logs
        .map((e, i) => `<div class="log-line ${i === 0 ? "latest" : ""}">S${e.season || state.season} · ${escapeHtml(pickLoc(e, "text") || e.kind || "")}</div>`)
        .join("");
    }
  }

  function renderPolicyDeck() {
    const deck = document.getElementById("policyDeck");
    const endBtn = document.getElementById("btnEndSeason");
    const done = state.phase === "VICTORY" || state.phase === "DEFEAT";
    const c = state.city || {};
    if (endBtn) {
      endBtn.disabled = done;
      endBtn.classList.toggle("pulse-ready", !done && Number(c.mayor_ap || 0) <= 0);
    }
    if (!deck) return;

    const policies = (state.mayor_policies || []).filter((p) => p.policy_id !== "mayor_end_season");
    deck.innerHTML = policies
      .map((p) => {
        const name = pickLoc(p, "name") || p.policy_id;
        const desc = pickLoc(p, "desc") || "";
        const costTxt = p.treasury_cost > 0
          ? (lang === "zh" ? `${Math.round(p.treasury_cost)}银` : `-${Math.round(p.treasury_cost)}T`)
          : (lang === "zh" ? "筹银" : "+Bond");
        const artObj = p.policy_id === "mayor_dredge_silt" && p.art_key === "policy_weir_divert"
          ? Object.assign({}, p, { art_key: "policy_waterwheel_ration" })
          : p;
        const dis = !p.enabled || done;

        if (p.policy_id === "mayor_set_weir") {
          return `
            <div class="play-card ${dis ? "is-disabled" : ""}">
              <div class="policy-head">
                <span class="policy-title">${escapeHtml(name)}</span>
                <span class="policy-cost">${escapeHtml(costTxt)}</span>
              </div>
              <div class="policy-art-frame">${window.HydroArt.policyArtHtml(artObj)}</div>
              <div class="policy-desc">${escapeHtml(desc)}</div>
              <div class="sub-actions-row">
                ${WEIR_OPTIONS.map((w) => `<button type="button" class="sub-act-btn ${c.weir_mode === w.id ? "active-mode" : ""}" data-weir-mode="${w.id}" ${dis ? "disabled" : ""}>${escapeHtml(lang === "zh" ? w.zh : w.en)}</button>`).join("")}
              </div>
            </div>`;
        }
        if (p.policy_id === "mayor_fortify_levee") {
          return `
            <div class="play-card ${dis ? "is-disabled" : ""}">
              <div class="policy-head">
                <span class="policy-title">${escapeHtml(name)}</span>
                <span class="policy-cost">${escapeHtml(costTxt)}</span>
              </div>
              <div class="policy-art-frame">${window.HydroArt.policyArtHtml(artObj)}</div>
              <div class="policy-desc">${escapeHtml(desc)}</div>
              <div class="sub-actions-row">
                ${SECTOR_OPTIONS.map((s) => `<button type="button" class="sub-act-btn ${c.fortified_sector === s.id ? "active-mode" : ""}" data-levee-sec="${s.id}" ${dis ? "disabled" : ""}>${escapeHtml(lang === "zh" ? s.zh : s.en)}</button>`).join("")}
              </div>
            </div>`;
        }
        const kind = p.policy_id === "mayor_dredge_silt" ? "DREDGE_SILT" : "ISSUE_BOND";
        return `
          <button type="button" class="play-card clickable" data-direct-kind="${kind}" data-vfx="${escapeHtml(p.vfx_preset || "")}" data-sfx="${escapeHtml(p.sfx_cue || "")}" ${dis ? "disabled" : ""}>
            <div class="policy-head">
              <span class="policy-title">${escapeHtml(name)}</span>
              <span class="policy-cost">${escapeHtml(costTxt)}</span>
            </div>
            <div class="policy-art-frame">${window.HydroArt.policyArtHtml(artObj)}</div>
            <div class="policy-desc">${escapeHtml(desc)}</div>
          </button>`;
      })
      .join("");

    deck.querySelectorAll("[data-weir-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({ kind: "SET_WEIR", mode: btn.getAttribute("data-weir-mode") }, { vfxPreset: "sluice_ripple", sfxCue: "sluice_chime" });
      });
    });
    deck.querySelectorAll("[data-levee-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({ kind: "FORTIFY_LEVEE", sector: btn.getAttribute("data-levee-sec") }, { vfxPreset: "levee_shield", sfxCue: "levee_thud" });
      });
    });
    deck.querySelectorAll("[data-direct-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-direct-kind");
        sendAction({ kind: k }, { vfxPreset: btn.getAttribute("data-vfx") || "sluice_ripple", sfxCue: btn.getAttribute("data-sfx") || "customs_seal" });
      });
    });
  }

  function renderSummaryIfDone() {
    const phase = String(state.phase || "PLANNING").toUpperCase();
    const isDone = phase === "VICTORY" || phase === "DEFEAT";
    const modal = document.getElementById("summaryModal");
    if (modal) modal.classList.toggle("open", isDone);
    if (!isDone) return;

    const titleEl = document.getElementById("summaryTitle");
    const subEl = document.getElementById("summarySub");
    const kpisEl = document.getElementById("summaryKpis");
    const switchBtn = document.getElementById("btnSummarySwitchMode");
    if (titleEl) {
      titleEl.textContent = phase === "VICTORY" ? t("victory_h") : t("defeat_h");
      titleEl.style.color = phase === "VICTORY" ? "#2f6f62" : "#b91c1c";
    }
    if (subEl) subEl.textContent = `Seed #${state.seed} · ${mode === "evolved" ? t("mode_mstar") : t("mode_m0")}${state.defeat_reason ? " · " + state.defeat_reason : ""}`;
    const m = state.metrics_summary || {};
    const c = state.city || {};
    if (kpisEl) {
      const items = [
        { k: `${m.seasons_cleared || 0}/${state.total_seasons}`, v: lang === "zh" ? "度汛季数" : "Seasons" },
        { k: String(c.treasury != null ? c.treasury : 0), v: lang === "zh" ? "结余库银" : "Treasury" },
        { k: String((state.hoarder && state.hoarder.illicit_profit) || 0), v: lang === "zh" ? "豪右暴利" : "Hoarder Profit" },
        { k: String((state.invariants && state.invariants.violations_count) || 0), v: "I1–I6" }
      ];
      kpisEl.innerHTML = items.map((x) => `<div class="sum-kpi"><strong>${escapeHtml(x.k)}</strong><span>${escapeHtml(x.v)}</span></div>`).join("");
    }
    if (switchBtn) {
      const nextMode = mode === "evolved" ? "baseline" : "evolved";
      switchBtn.textContent = (nextMode === "baseline" ? t("replay_in_m0") : t("replay_in_mstar")).replace("{seed}", String(state.seed));
      switchBtn.onclick = () => { modal.classList.remove("open"); startNewRun(state.seed, nextMode, pace); };
    }
  }

  function formatPct(v) {
    if (v == null) return "—";
    const n = Number(v);
    if (!Number.isFinite(n)) return String(v);
    return (n <= 1 && n >= 0 ? (n * 100).toFixed(1) : n.toFixed(1)) + "%";
  }

  function renderRulesDrawer() {
    const sumEl = document.getElementById("rulesGate3Summary");
    const listEl = document.getElementById("rulesLawList");
    const rows = (causalSummary && causalSummary.rows) || [];
    if (sumEl) {
      sumEl.innerHTML = rows.length
        ? `<table class="mc-table"><thead><tr><th>${lang === "zh" ? "对比条件 (N=500)" : "Condition (N=500)"}</th><th class="num">${lang === "zh" ? "崩盘" : "Collapse"}</th><th class="num">${lang === "zh" ? "囤水套利" : "Exploit"}</th><th class="num">${lang === "zh" ? "技巧差" : "Skill Δ"}</th><th class="num">I1–I6</th></tr></thead><tbody>${rows.map((r) => `<tr class="${r.highlight ? "hl" : r.warn ? "warn" : ""}"><td>${escapeHtml(lang === "zh" ? r.label_zh : r.label_en)}</td><td class="num">${formatPct(r.collapse_rate)}</td><td class="num">${formatPct(r.exploit_rate)}</td><td class="num">${r.skill_ceiling != null ? Number(r.skill_ceiling).toFixed(3) : "—"}</td><td class="num">${r.violations || 0}</td></tr>`).join("")}</tbody></table>`
        : "";
    }
    const mechs = (catalog && catalog.evolved_mechanics) || [];
    if (listEl) {
      listEl.innerHTML = mechs.length
        ? mechs.map((m) => `<div class="law-card"><strong>${escapeHtml(pickLoc(m.ui_manifest || m, "name") || m.mechanic_id)}</strong><p style="margin:4px 0 0;font-size:12.6px;color:var(--ink-soft)">${escapeHtml(pickLoc(m.ui_manifest || m, "summary") || m.description || "")}</p></div>`).join("")
        : `<p style="color:var(--muted);font-size:12.6px">${lang === "zh" ? "Phase C 编译水政法则将在演化完成后自动载入。" : "Compiled laws will appear once Phase C completes."}</p>`;
    }
  }

  function normalizeCodex(raw) {
    if (!raw || typeof raw !== "object") return [];
    const out = [];
    const push = (cat, it) => {
      if (!it || typeof it !== "object") return;
      out.push({
        category: cat,
        name: lang === "zh" ? (it.name_zh || it.title_zh || it.entity_id) : (it.name_en || it.name_zh || it.entity_id),
        cite: [it.quote_work || it.work, it.mention_count ? `${it.mention_count}×` : ""].filter(Boolean).join(" · "),
        quote: it.quote_simp || it.quote_trad || it.quote || "",
        note: pickLoc(it, "summary") || pickLoc(it, "desc") || ""
      });
    };
    const top = raw.top_entities || {};
    (top.STRUCTURE || []).forEach((x) => push("structure", x));
    (top.PHENOMENON || []).forEach((x) => push("hazard", x));
    (top.GOVERNANCE || []).forEach((x) => push("governance", x));
    (top.ENGINEER || []).forEach((x) => push("engineer", x));
    (top.INSTITUTION || []).forEach((x) => push("governance", x));
    (raw.engineering_principles || []).forEach((x) => push("governance", x));
    return out;
  }

  function renderCodexTab() {
    const kpiEl = document.getElementById("codexStatsGrid");
    const filterEl = document.getElementById("codexFilterBar");
    const listEl = document.getElementById("codexEntryList");
    if (!kpiEl || !listEl) return;
    if (!codexData) {
      listEl.innerHTML = `<p style="color:var(--muted);font-size:12.6px">${lang === "zh" ? "治水三典考据载入中..." : "Loading classical hydrology codex..."}</p>`;
      return;
    }
    const meta = codexData.corpus_meta || codexData;
    kpiEl.innerHTML = [
      { k: lang === "zh" ? `${meta.section_count || 80} 卷` : `${meta.section_count || 80} fasc.`, v: lang === "zh" ? "四库水利合编" : "Kanripo Fascicles" },
      { k: Number(meta.total_chars || 714357).toLocaleString(), v: lang === "zh" ? "原典汉字" : "Classical Chars" },
      { k: String(meta.sha256_prefix || "2ee072eb").slice(0, 8), v: lang === "zh" ? "河防通议/一览/农政" : "Veil-Isolated SHA" }
    ].map((x) => `<div class="codex-kpi"><strong>${escapeHtml(x.k)}</strong><span>${escapeHtml(x.v)}</span></div>`).join("");

    const entries = normalizeCodex(codexData);
    const filters = [
      { id: "all", zh: `全部 (${entries.length})`, en: `All (${entries.length})` },
      { id: "structure", zh: "水利工程", en: "Structures" },
      { id: "hazard", zh: "水旱灾象", en: "Hazards" },
      { id: "governance", zh: "治水方略", en: "Governance" },
      { id: "engineer", zh: "治河名臣", en: "Engineers" }
    ];
    if (filterEl) {
      filterEl.innerHTML = filters
        .map((f) => `<button type="button" class="codex-filter-btn ${activeCodexFilter === f.id ? "active" : ""}" data-cf="${f.id}">${escapeHtml(lang === "zh" ? f.zh : f.en)}</button>`)
        .join("");
      filterEl.querySelectorAll("[data-cf]").forEach((btn) => {
        btn.addEventListener("click", () => { activeCodexFilter = btn.getAttribute("data-cf") || "all"; renderCodexTab(); });
      });
    }
    const shown = activeCodexFilter === "all" ? entries : entries.filter((e) => e.category === activeCodexFilter);
    listEl.innerHTML = shown
      .slice(0, 42)
      .map((e) => `<div class="codex-entry"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><strong>${escapeHtml(e.name)}</strong>${e.cite ? `<span style="font-family:var(--mono);font-size:10px;color:var(--indigo)">${escapeHtml(e.cite)}</span>` : ""}</div>${e.quote ? `<p class="codex-quote">“${escapeHtml(e.quote)}”</p>` : ""}${e.note ? `<div style="font-size:11.2px;color:var(--muted)">${escapeHtml(e.note)}</div>` : ""}</div>`)
      .join("");
  }

  function setDrawerTab(tab) {
    const isCodex = tab === "codex";
    document.getElementById("tabBtnLaws").classList.toggle("active", !isCodex);
    document.getElementById("tabBtnCodex").classList.toggle("active", isCodex);
    document.getElementById("paneLaws").classList.toggle("active", !isCodex);
    document.getElementById("paneCodex").classList.toggle("active", isCodex);
  }

  function loadByok() { try { return JSON.parse(window.localStorage.getItem(BYOK_STORAGE_KEY) || "null"); } catch (_e) { return null; } }
  function hydrateByokForm() {
    const cfg = loadByok();
    const btn = document.getElementById("btnOpenByok");
    if (btn) btn.classList.toggle("configured", Boolean(cfg && cfg.apiKey));
    if (!cfg) return;
    if (cfg.preset) document.getElementById("byokPreset").value = cfg.preset;
    if (cfg.model) document.getElementById("byokModel").value = cfg.model;
    if (cfg.baseUrl) document.getElementById("byokBaseUrl").value = cfg.baseUrl;
    if (cfg.apiKey) document.getElementById("byokApiKey").value = cfg.apiKey;
  }

  async function runByokProjection(rawPayloadObj, outEl) {
    const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/byok_project`, { raw_llm_json: rawPayloadObj });
    const proj = res.data || {};
    lastProjectedAction = proj.projected_action || null;
    outEl.className = "advisor-output visible";
    outEl.innerHTML = `<div><strong>Π_legal(u_LLM):</strong> ${proj.legal ? `<span style="color:var(--celadon)">LEGAL</span>` : `<span style="color:var(--cinnabar)">BLOCKED (${escapeHtml(proj.reason || "illegal")})</span>`}</div>${proj.advisory_text ? `<div style="margin-top:4px">${escapeHtml(proj.advisory_text)}</div>` : ""}<div style="margin-top:4px;font-family:var(--mono);font-size:11px">Projected: ${escapeHtml(JSON.stringify(lastProjectedAction))}</div>${lastProjectedAction ? `<div style="margin-top:8px"><button type="button" class="btn-primary" id="btnExecProj">${escapeHtml(t("byok_exec"))}</button></div>` : ""}`;
    const eb = document.getElementById("btnExecProj");
    if (eb && lastProjectedAction) {
      eb.addEventListener("click", () => { document.getElementById("byokModal").classList.remove("open"); sendAction(lastProjectedAction); });
    }
  }

  async function askByok() {
    const outEl = document.getElementById("advisorOutput");
    if (!outEl || !gameId || !state) return;
    const apiKey = document.getElementById("byokApiKey").value.trim();
    const baseUrl = document.getElementById("byokBaseUrl").value.trim();
    const model = document.getElementById("byokModel").value.trim();
    if (!apiKey || !baseUrl || !model) { outEl.className = "advisor-output visible"; outEl.textContent = t("byok_missing_key"); return; }
    outEl.className = "advisor-output visible";
    outEl.textContent = t("byok_thinking");
    try {
      const resp = await fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: 200,
          messages: [
            { role: "system", content: 'Reply ONLY raw JSON: {"tool_name":"mayor_set_weir"|"mayor_fortify_levee"|"mayor_dredge_silt"|"mayor_issue_bond"|"mayor_end_season","arguments":{},"advisory":"concise reason"}' },
            { role: "user", content: JSON.stringify({ season: state.season, city: state.city, nodes: state.nodes, forecast: state.forecast }) }
          ]
        })
      });
      const data = await resp.json();
      let raw = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "{}";
      raw = String(raw).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
      await runByokProjection(JSON.parse(raw), outEl);
    } catch (err) {
      outEl.textContent = "Network/Parse error: " + String(err);
    }
  }

  function applyLang(nextLang) {
    lang = nextLang === "zh" ? "zh" : "en";
    document.documentElement.lang = lang;
    document.title = t("doc_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });
    const lb = document.getElementById("btnLangToggle");
    if (lb) lb.textContent = lang === "en" ? "中文" : "EN";
    syncMuteButton();
    renderRulesDrawer();
    renderCodexTab();
    if (state) renderAll();
  }

  function wireControls() {
    document.getElementById("btnModeM0").addEventListener("click", () => mode !== "baseline" && startNewRun(seed, "baseline", pace));
    document.getElementById("btnModeMStar").addEventListener("click", () => mode !== "evolved" && startNewRun(seed, "evolved", pace));
    document.getElementById("btnPaceExpress").addEventListener("click", () => pace !== "express" && startNewRun(seed, mode, "express"));
    document.getElementById("btnPaceStandard").addEventListener("click", () => pace !== "standard" && startNewRun(seed, mode, "standard"));
    document.getElementById("btnReplaySeed").addEventListener("click", () => startNewRun(document.getElementById("seedInput").value, mode, pace));
    document.getElementById("btnRandomSeed").addEventListener("click", () => startNewRun(Math.floor(63000 + Math.random() * 500), mode, pace));
    document.getElementById("btnEndSeason").addEventListener("click", () => sendAction({ kind: "END_SEASON" }, { vfxPreset: "water_surge", sfxCue: "water_surge" }));

    const drawer = document.getElementById("rulesDrawer");
    document.getElementById("btnOpenRules").addEventListener("click", () => { renderRulesDrawer(); setDrawerTab("laws"); drawer.classList.add("open"); });
    document.getElementById("btnOpenCodex").addEventListener("click", () => { renderCodexTab(); setDrawerTab("codex"); drawer.classList.add("open"); });
    document.getElementById("tabBtnLaws").addEventListener("click", () => setDrawerTab("laws"));
    document.getElementById("tabBtnCodex").addEventListener("click", () => setDrawerTab("codex"));
    document.getElementById("btnCloseRules").addEventListener("click", () => drawer.classList.remove("open"));
    drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.classList.remove("open"); });

    document.getElementById("btnRunProbe").addEventListener("click", async () => {
      if (!gameId) return;
      const out = document.getElementById("probeResultText");
      if (out) out.textContent = lang === "zh" ? "正在执行豪右囤水套利红队探针..." : "Running Hoarder Arbitrage probe...";
      const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/simulate_probe`, { probe: "HOARDER_ARBITRAGE", pace: "standard" });
      const d = res.data || {};
      if (out) {
        const flag = d.exploit_triggered
          ? (lang === "zh" ? "⚠️ 检测到豪右囤水暴利套利漏洞！" : "⚠️ HOARDER SIPHON EXPLOIT DETECTED!")
          : (lang === "zh" ? "✓ 套利受控，水库与公渠守恒安全。" : "✓ Hoarder siphon bounded — basin safe.");
        out.innerHTML = `<strong style="color:${d.exploit_triggered ? "#b91c1c" : "#2f6f62"}">${flag}</strong> · ${
          lang === "zh"
            ? `单季最高盗引：${d.max_siphons_one_season || 0} 次 · 暴利：${d.illicit_profit || 0} · 囤水：${d.cistern_vol || 0}m³`
            : `Max siphons/season: ${d.max_siphons_one_season || 0} · Illicit profit: ${d.illicit_profit || 0} · Cistern: ${d.cistern_vol || 0}m³`
        }`;
      }
    });

    const byokModal = document.getElementById("byokModal");
    document.getElementById("btnOpenByok").addEventListener("click", () => { hydrateByokForm(); byokModal.classList.add("open"); });
    document.getElementById("btnCloseByok").addEventListener("click", () => byokModal.classList.remove("open"));
    document.getElementById("byokPreset").addEventListener("change", (e) => {
      const p = BYOK_PRESETS[e.target.value];
      if (p && p.url) { document.getElementById("byokBaseUrl").value = p.url; document.getElementById("byokModel").value = p.model; }
    });
    document.getElementById("btnByokSave").addEventListener("click", () => {
      try {
        window.localStorage.setItem(BYOK_STORAGE_KEY, JSON.stringify({
          preset: document.getElementById("byokPreset").value,
          model: document.getElementById("byokModel").value.trim(),
          baseUrl: document.getElementById("byokBaseUrl").value.trim(),
          apiKey: document.getElementById("byokApiKey").value.trim()
        }));
        hydrateByokForm();
        showToast(t("byok_saved"), "ok");
      } catch (_e) {}
    });
    document.getElementById("btnByokClear").addEventListener("click", () => {
      try { window.localStorage.removeItem(BYOK_STORAGE_KEY); } catch (_e) {}
      document.getElementById("byokApiKey").value = "";
      hydrateByokForm();
      showToast(t("byok_cleared"), "");
    });
    document.getElementById("btnByokAsk").addEventListener("click", askByok);
    document.getElementById("btnByokTestGuard").addEventListener("click", () => {
      const outEl = document.getElementById("advisorOutput");
      if (outEl && gameId) {
        runByokProjection({
          tool_name: "hoarder_siphon_canal",
          arguments: { vol: 999 },
          advisory: lang === "zh" ? "模拟越权调用对手豪右盗引工具，验证 Π_legal 拦截。" : "Simulated rogue rival hoarder tool call to prove Π_legal blocks it."
        }, outEl);
      }
    });

    document.getElementById("btnCloseSummary").addEventListener("click", () => document.getElementById("summaryModal").classList.remove("open"));
    document.getElementById("btnSummaryNewSeed").addEventListener("click", () => {
      document.getElementById("summaryModal").classList.remove("open");
      startNewRun(Math.floor(63000 + Math.random() * 500), mode, pace);
    });
    document.getElementById("btnMuteToggle").addEventListener("click", () => {
      if (window.RuleForgeSFX) {
        const m = window.RuleForgeSFX.toggleMute();
        syncMuteButton();
        if (!m) playSfx("ui_click");
      }
    });
    document.getElementById("btnLangToggle").addEventListener("click", () => {
      playSfx("ui_click");
      applyLang(lang === "en" ? "zh" : "en");
    });
    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "Escape") {
        document.getElementById("byokModal").classList.remove("open");
        document.getElementById("rulesDrawer").classList.remove("open");
      } else if (e.key === "e" || e.key === "E") {
        sendAction({ kind: "END_SEASON" }, { vfxPreset: "water_surge", sfxCue: "water_surge" });
      }
    });
  }

  wireControls();
  initVfx();
  hydrateByokForm();
  syncMuteButton();
  applyLang("zh");
  initWorker();
})();
