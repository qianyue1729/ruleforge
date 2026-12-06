/* ==========================================================================
   PortLedger: Citong Maritime Clearinghouse (市舶司 · 刺桐海账)
   Zero-Server Pyodide WASM Controller + Style-P1 Sea Chart + Canvas 2D VFX/SFX
   Aligned 1:1 with src/portledger/web_bridge.py
   ========================================================================== */
(function () {
  "use strict";

  const BYOK_STORAGE_KEY = "portledger_byok_v1";

  const BYOK_PRESETS = {
    zhipu: { url: "https://open.bigmodel.cn/api/paas/v4/chat/completions", model: "glm-4-flash" },
    deepseek: { url: "https://api.deepseek.com/chat/completions", model: "deepseek-chat" },
    openai: { url: "https://api.openai.com/v1/chat/completions", model: "gpt-4o-mini" },
    custom: { url: "", model: "" }
  };

  const I18N = {
    en: {
      doc_title: "PortLedger: Citong Maritime Clearinghouse — RuleForge Zero-Server Trade Sandbox",
      brand_title: "PortLedger · Citong",
      back_home: "← RuleForge",
      wasm_pill: "$0/season WASM",
      mode_m0: "Baseline M0",
      mode_mstar: "Evolved M*",
      pace_express: "4-Season Express",
      pace_standard: "10-Season Full",
      seed_lbl: "Seed",
      btn_replay: "Replay",
      btn_rand: "New",
      btn_rules: "Laws",
      btn_codex: "Codex",
      btn_byok: "BYOK",
      tab_laws: "Evolved Laws · Gate 3",
      tab_codex: "Maritime Codex · 17 Fascicles",
      ledger_kicker: "Ledger & Monsoon",
      laws_kicker: "Compiled RuleForge Maritime Laws",
      ap_lbl: "Hold",
      btn_end_season: "Settle Season",
      sum_new_seed: "New Random Seed",
      byok_title: "BYOK Maritime Counting-House Advisor",
      byok_sub: "Optional client-side LLM advisor routed strictly through deterministic legality projection Π_legal(u_LLM).",
      byok_notice: "Your API key stays ONLY in browser localStorage and calls your provider directly. Every suggested trade or voyage order is projected through Python Π_legal(u_LLM) inside Pyodide—blocking rival Smuggler/Director tools.",
      byok_preset: "Provider Preset",
      byok_model: "Model Name",
      byok_url: "Chat Completions Endpoint URL",
      byok_key: "API Key (localStorage only)",
      byok_clear: "Clear Key",
      byok_save: "Save Locally",
      byok_test_guard: "Test Π_legal Guard",
      byok_ask: "Ask Factor (Π_legal Verified)",
      rules_title: "RuleForge Maritime Laws & Sea-Route Codex",
      rules_sub: "Inspect Phase C Gate-3 compiled laws and 169k-char Kanripo classical maritime citations.",
      probe_title: "Live Smuggler Arbitrage Red-Team Probe",
      probe_btn: "Run Probe on Current Mode",
      probe_hint: "Tests whether smuggler tariff-evasion arbitrage can drain the clearinghouse under Baseline M0 vs. Evolved M*.",
      mode_evolved_title: "Evolved M* Customs Laws Active",
      mode_baseline_title: "Baseline M0 Skeleton (Before Evolution)",
      m0_hint: "Baseline M0 omits compiled clearing stabilizers. Switch to Evolved M* on this exact seed to compare!",
      m0_switch_cta: "Switch Same Seed to Evolved M*",
      inv_ok: "I1–I6: 0 Violations",
      inv_warn: "Invariant Warning",
      victory_h: "Books Balanced — Citong Trade Prosperous!",
      defeat_h: "Insolvency — Clearinghouse Defaulted",
      replay_in_m0: "Replay Seed #{seed} in Baseline M0",
      replay_in_mstar: "Replay Seed #{seed} in Evolved M*",
      byok_missing_key: "Enter your own API key first (or test Π_legal offline guard).",
      byok_saved: "Saved locally in browser localStorage.",
      byok_cleared: "Cleared local BYOK key.",
      byok_thinking: "Consulting LLM endpoint and running Π_legal(u_LLM)...",
      byok_exec: "Execute Projected Order"
    },
    zh: {
      doc_title: "市舶司 · 刺桐海账 (PortLedger) — RuleForge 零服务器复式海贸清算沙箱",
      brand_title: "刺桐海账",
      back_home: "← 返回 RuleForge",
      wasm_pill: "$0/季 WASM",
      mode_m0: "基线 M0 (演化前)",
      mode_mstar: "演化版 M* (RuleForge)",
      pace_express: "4季快闪",
      pace_standard: "10季完整",
      seed_lbl: "种子",
      btn_replay: "重开",
      btn_rand: "新种子",
      btn_rules: "演化法则",
      btn_codex: "海路考据",
      btn_byok: "BYOK 掌柜",
      tab_laws: "演化法则 · Gate 3",
      tab_codex: "海路典籍 · 17卷原典",
      ledger_kicker: "复式账房 · 季风与走私态势",
      laws_kicker: "RuleForge 编译海贸法则",
      ap_lbl: "舱容",
      btn_end_season: "市舶结季",
      sum_new_seed: "开启新随机种子",
      byok_title: "BYOK 个人大模型海贸掌柜",
      byok_sub: "可选客户端大模型建议，所有海贸航令强制经确定性合法投影 Π_legal(u_LLM) 校验。",
      byok_notice: "隐私与防作弊承诺：API Key 仅保存在本机浏览器 localStorage，直连所选模型厂商；所有动作必经 Pyodide 内 Python Π_legal(u_LLM) 校验，严禁越权调用走私/海患指令。",
      byok_preset: "模型厂商预设",
      byok_model: "模型名称",
      byok_url: "Chat Completions 接口地址",
      byok_key: "API Key（仅存本机浏览器）",
      byok_clear: "清除密钥",
      byok_save: "本地保存",
      byok_test_guard: "测试 Π_legal 防作弊",
      byok_ask: "询问掌柜（Π_legal 校验）",
      rules_title: "RuleForge 市舶法则与海路典籍",
      rules_sub: "查看 Phase C 500 局守恒铁闸编译法则，与 17 万字《诸蕃志》《岛夷志略》《东西洋考》原典考据。",
      probe_title: "实时走私违约套利红队探针",
      probe_btn: "在当前规则下运行探针",
      probe_hint: "实测当前规则（基线 M0 vs 演化版 M*）下，走私枭雄能否利用免税赊契套利掏空清算池。",
      mode_evolved_title: "演化版 M* 市舶清算法则生效中",
      mode_baseline_title: "基线 M0 骨架（规则演化前）",
      m0_hint: "基线 M0 未实装编译清算风控法则。点击下方按钮用完全相同的种子切换至演化版 M* 体验差距！",
      m0_switch_cta: "同种子切换至演化版 M*",
      inv_ok: "I1–I6：0 违例",
      inv_warn: "守恒告警",
      victory_h: "帆樯云集 — 刺桐市舶清账大捷！",
      defeat_h: "银库告罄 — 商帮清算违约",
      replay_in_m0: "用同种子 #{seed} 重玩基线 M0",
      replay_in_mstar: "用同种子 #{seed} 重玩演化版 M*",
      byok_missing_key: "请先填入你自己的 API Key（或点击左侧测试 Π_legal 防作弊）。",
      byok_saved: "已保存至浏览器 localStorage。",
      byok_cleared: "已清除本地 BYOK 密钥。",
      byok_thinking: "正在直连所选大模型并执行 Π_legal(u_LLM) 合法投影...",
      byok_exec: "执行合法投影航令"
    }
  };

  let lang = "zh";
  let mode = "evolved";
  let pace = "express";
  let seed = 62001;
  let gameId = null;
  let catalog = null;
  let causalSummary = null;
  let codexData = null;
  let activeCodexFilter = "all";
  let state = null;
  let prevState = null;
  let selectedPortId = null;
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
    btn.innerHTML = window.PortArt ? window.PortArt.soundIcon(muted) : (muted ? "🔇" : "🔊");
  }

  const PORT_ANCHORS = {
    quanzhou: { x: 67, y: 24 },
    ryukyu: { x: 85, y: 56 },
    champa: { x: 56, y: 54 },
    malacca: { x: 37, y: 78 },
    hormuz: { x: 16, y: 50 }
  };

  function portPos(p) {
    if (p && p.port_id && PORT_ANCHORS[p.port_id]) return PORT_ANCHORS[p.port_id];
    const rawX = typeof p.map_x === "number" ? (p.map_x <= 1.0 ? p.map_x * 100 : p.map_x) : 50;
    const rawY = typeof p.map_y === "number" ? (p.map_y <= 1.0 ? p.map_y * 100 : p.map_y) : 50;
    return {
      x: Math.max(13, Math.min(87, rawX)),
      y: Math.max(21, Math.min(82, rawY))
    };
  }

  function centerInChart(el) {
    const map = document.getElementById("seachartCol");
    if (!map) return { x: 240, y: 180 };
    const mr = map.getBoundingClientRect();
    if (!el) return { x: mr.width * 0.5, y: mr.height * 0.5 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5 - mr.left, y: r.top + r.height * 0.5 - mr.top };
  }

  function initVfx() {
    const canvas = document.getElementById("vfxCanvas");
    const map = document.getElementById("seachartCol");
    if (window.RuleForgeVFX && canvas && map) {
      vfx = window.RuleForgeVFX.create(canvas, map, { ambient: true });
      vfx.bindCardTilt(document.getElementById("cargoDeck"));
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
      fetch("./py_bundle/portledger_codex_ui.json?v=2").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("./assets/art/asset_manifest.json?v=2").then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ]);
    if (artManifest && window.PortArt) window.PortArt.setManifest(artManifest);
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
    seed = Math.max(1, Math.min(999999, parseInt(nextSeed, 10) || 62001));
    const seedInp = document.getElementById("seedInput");
    if (seedInp) seedInp.value = String(seed);

    try {
      const res = await apiCall("POST", "/games", { seed, mode, pace });
      if (res.status !== 200 || !res.data || !res.data.state) {
        showToast((res.data && res.data.detail) || "Failed to start PortLedger run.", "warn");
        return;
      }
      gameId = res.data.game_id;
      state = res.data.state;
      selectedPortId = (state.guild && state.guild.current_port) || "quanzhou";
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
    const fromPortEl = prevState && prevState.guild
      ? document.querySelector(`[data-port-id="${CSS.escape(prevState.guild.current_port)}"]`)
      : null;
    const fromRect = fromPortEl ? fromPortEl.getBoundingClientRect() : null;

    try {
      const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/action`, actionPayload);
      if (res.status !== 200 || !res.data || res.data.ok === false) {
        showToast((res.data && (res.data.detail || res.data.error)) || `Action rejected (${res.status})`, "warn");
        return;
      }
      state = res.data.state;
      selectedPortId = (state.guild && state.guild.current_port) || selectedPortId;
      renderAll();
      triggerPortFx(prevState, state, actionPayload, fxOverride, fromRect, res.data.events || []);
    } finally {
      busy = false;
    }
  }

  function triggerPortFx(before, after, actionPayload, fxOverride, fromRect, events) {
    const kind = String((actionPayload && actionPayload.kind) || "").toUpperCase();
    const curPort = (after && after.guild && after.guild.current_port) || selectedPortId;
    const targetEl = curPort ? document.querySelector(`[data-port-id="${CSS.escape(curPort)}"]`) : null;
    const pt = centerInChart(targetEl);
    const fx = fxOverride || (window.PortArt ? window.PortArt.getActionVfxSfx(actionPayload) : { vfxPreset: "customs_seal", sfxCue: "customs_seal" });

    if (vfx) {
      if (kind === "DISPATCH_VOYAGE" && fromRect && targetEl) {
        vfx.playCardTrail(fromRect, targetEl.getBoundingClientRect(), { color: "#b8860b" });
      }
      vfx.burst(fx.vfxPreset, pt.x, pt.y, { scale: 1.0, label: lang === "zh" ? "市舶印" : "SEAL" });
      if (before && before.guild && after && after.guild) {
        const cashDiff = Math.round(after.guild.cash - before.guild.cash);
        if (cashDiff !== 0) {
          vfx.floatNumber(pt.x, pt.y - 26, (cashDiff > 0 ? "+" : "") + cashDiff + (lang === "zh" ? "银" : "s"), cashDiff > 0 ? "heal" : "dmg");
        }
      }
    }
    playSfx(fx.sfxCue);

    const raidEv = Array.isArray(events) && events.find((e) => e && String(e.vfx_preset || "").includes("pirate"));
    if (raidEv && vfx) {
      vfx.burst("pirate_raid", pt.x, pt.y, { scale: 1.0 });
      playSfx("pirate_raid");
    }

    const prevLaw = (before && before.active_laws || []).reduce((a, l) => a + Number(l.triggers_this_run || 0), 0);
    const nextLaw = (after && after.active_laws || []).reduce((a, l) => a + Number(l.triggers_this_run || 0), 0);
    if (nextLaw > prevLaw) {
      const cp = centerInChart(null);
      if (vfx) {
        vfx.burst("law_pulse", cp.x, cp.y, { scale: 1.0 });
        vfx.floatNumber(cp.x, cp.y - 30, lang === "zh" ? "✦ 市舶法则触发" : "✦ Customs Law Fired", "law");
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
    renderSeaChart();
    renderLedgerHud();
    renderCargoDeck();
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
    const dbl = state.double_entry_ledger || {};
    const viol = Number(dbl.violations_count || 0);
    const ok = dbl.cash_conservation_ok !== false && dbl.cargo_conservation_ok !== false && viol === 0;
    if (seedTag) seedTag.textContent = `SEED #${state.seed || seed} · ${ok ? "DOUBLE-ENTRY BALANCED (0 VIOL)" : "VIOL: " + viol}`;
  }

  function renderStatusStrip() {
    const stepper = document.getElementById("seasonStepper");
    if (stepper) {
      stepper.innerHTML = (state.seasons || [])
        .map((s) => {
          const st = String(s.status || "LOCKED").toUpperCase();
          const cls = st === "CLEARED" ? "done" : st === "CURRENT" ? "now" : "";
          const shortZh = (s.label_zh || "").replace(/^第\d+季[·:\s-]*/, "").slice(0, 2);
          const lbl = lang === "zh" ? `S${s.season_index}${shortZh ? "·" + shortZh : ""}` : `S${s.season_index}`;
          return `<span class="season-pip ${cls}" title="${escapeHtml(pickLoc(s, "label"))}">${escapeHtml(lbl)}</span>`;
        })
        .join("");
    }

    const dbl = state.double_entry_ledger || {};
    const kLed = document.getElementById("kpiLedgerBal");
    if (kLed) {
      const okTxt = dbl.cash_conservation_ok !== false && dbl.cargo_conservation_ok !== false
        ? (lang === "zh" ? "账平" : "Bal")
        : "ERR";
      kLed.textContent = lang === "zh"
        ? `Σ银 ${Math.round(dbl.total_ledger_silver || 0)}/${Math.round(dbl.initial_system_silver || 0)} · ${okTxt}`
        : `ΣAg ${Math.round(dbl.total_ledger_silver || 0)}/${Math.round(dbl.initial_system_silver || 0)} · ${okTxt}`;
    }

    const g = state.guild || {};
    const kSilver = document.getElementById("kpiSilver");
    if (kSilver) {
      kSilver.textContent =
        lang === "zh"
          ? `纹银 ${Math.round(g.cash || 0)} · 押 ${Math.round(g.escrow || 0)} · 债 ${Math.round(g.debt || 0)}`
          : `Ag ${Math.round(g.cash || 0)} · Esc ${Math.round(g.escrow || 0)} · Debt ${Math.round(g.debt || 0)}`;
    }
    const kSolv = document.getElementById("kpiSolvency");
    if (kSolv) {
      kSolv.textContent =
        lang === "zh"
          ? `偿付率 ${g.solvency_pct != null ? g.solvency_pct : 100}% · 船坚 ${Math.round(g.hull || 0)}/${Math.round(g.max_hull || 100)}`
          : `Solv ${g.solvency_pct != null ? g.solvency_pct : 100}% · Hull ${Math.round(g.hull || 0)}/${Math.round(g.max_hull || 100)}`;
    }

    const turnMeta = document.getElementById("turnMetaBadge");
    if (turnMeta) {
      const sailLbl = g.voyaged_this_season ? (lang === "zh" ? "已航" : "Sailed") : (lang === "zh" ? "可启航" : "Ready");
      turnMeta.textContent = lang === "zh" ? `第 ${state.season}/${state.total_seasons} 季 · ${sailLbl}` : `S${state.season}/${state.total_seasons} · ${sailLbl}`;
    }

    const apVal = document.getElementById("apVal");
    const apOrb = document.getElementById("apOrb");
    if (apVal) apVal.textContent = `${g.cargo_used || 0}/${g.cargo_capacity || 10}`;
    if (apOrb) apOrb.classList.toggle("empty", Number(g.cargo_used || 0) >= Number(g.cargo_capacity || 10));
  }

  function renderSeaChart() {
    const layer = document.getElementById("portsLayer");
    const svg = document.getElementById("routeLinesSvg");
    if (!layer) return;
    const ports = state.ports || [];
    const posMap = new Map();
    ports.forEach((p) => posMap.set(p.port_id, portPos(p)));

    if (svg) {
      const lanes = state.sea_lanes || [];
      svg.innerHTML = lanes
        .map((ln) => {
          const a = ln.src_port_id || ln.src_port || ln.from_port || ln.port_a;
          const b = ln.dst_port_id || ln.dst_port || ln.to_port || ln.port_b;
          const p1 = posMap.get(a);
          const p2 = posMap.get(b);
          if (!p1 || !p2) return "";
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - 4;
          return `<path class="route-lane" d="M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}" />`;
        })
        .join("");
    }

    const shortCid = {
      porcelain: lang === "zh" ? "瓷" : "Porc",
      silk: lang === "zh" ? "绸" : "Silk",
      spices: lang === "zh" ? "香" : "Spic",
      silver: lang === "zh" ? "银" : "Ag"
    };

    layer.innerHTML = ports
      .map((p) => {
        const pt = posMap.get(p.port_id);
        const name = pickLoc(p, "name") || p.port_id;
        const isHere = Boolean(p.is_current);
        const prices = p.prices || {};
        const priceHtml = Object.entries(prices)
          .slice(0, 4)
          .map(([cid, val]) => `<span>${shortCid[cid] || cid.slice(0, 3)}:${Math.round(Number(val))}</span>`)
          .join("");
        const feeTag = p.voyage_fee != null
          ? `${Math.round(p.voyage_fee)}${lang === "zh" ? "银" : "s"}${p.is_tailwind ? (lang === "zh" ? "·顺风" : "·TW") : ""}`
          : "";
        return `
          <div class="port-card ${isHere ? "docked" : ""} ${selectedPortId === p.port_id ? "selected" : ""}" style="left:${pt.x}%;top:${pt.y}%" data-port-id="${escapeHtml(p.port_id)}">
            <div class="port-head">
              <strong>${escapeHtml(name)}</strong>
              <span class="port-badge ${isHere ? "here" : ""}">${isHere ? (lang === "zh" ? "泊港" : "HERE") : (p.is_tailwind ? (lang === "zh" ? "顺风" : "TW") : (lang === "zh" ? "远港" : "PORT"))}</span>
            </div>
            ${isHere ? `<div class="ship-dock-wrap">${window.PortArt.shipSpriteHtml(name)}<div class="price-grid">${priceHtml}</div></div>` : `<div class="price-grid">${priceHtml}</div>`}
            <div class="port-foot">
              <span>${escapeHtml(feeTag || (isHere ? (lang === "zh" ? "当前泊位" : "Docked") : (lang === "zh" ? "须中转" : "Via hub")))}</span>
              ${p.reachable ? `<button type="button" class="sail-mini-btn" data-sail-to="${escapeHtml(p.port_id)}">${lang === "zh" ? "启航" : "Sail"}</button>` : ""}
            </div>
          </div>`;
      })
      .join("");

    layer.querySelectorAll("[data-port-id]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        if (ev.target.closest("[data-sail-to]")) return;
        selectedPortId = el.getAttribute("data-port-id");
        playSfx("ui_click");
        renderSeaChart();
        renderSelectedPortChip();
      });
    });
    layer.querySelectorAll("[data-sail-to]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const dst = btn.getAttribute("data-sail-to");
        sendAction({ kind: "DISPATCH_VOYAGE", dst_port: dst }, { vfxPreset: "ship_sail", sfxCue: "ship_sail" });
      });
    });
    renderSelectedPortChip();
  }

  function renderSelectedPortChip() {
    const chip = document.getElementById("selectedPortChip");
    if (!chip) return;
    const curId = (state.guild && state.guild.current_port) || selectedPortId;
    const cur = (state.ports || []).find((p) => p.port_id === curId);
    chip.textContent = cur ? (pickLoc(cur, "name") || curId) : "泉州刺桐";
  }

  function renderLedgerHud() {
    const callout = document.getElementById("modeCallout");
    const titleEl = document.getElementById("modeCalloutTitle");
    const badgeEl = document.getElementById("modeCalloutBadge");
    const dbl = state.double_entry_ledger || {};
    const viol = Number(dbl.violations_count || 0);
    if (callout) callout.className = "mode-callout " + (mode === "evolved" ? "evolved" : "baseline");
    if (titleEl) titleEl.textContent = mode === "evolved" ? t("mode_evolved_title") : t("mode_baseline_title");
    if (badgeEl) badgeEl.textContent = viol === 0 ? t("inv_ok") : `${t("inv_warn")} (${viol})`;

    const windTag = document.getElementById("monsoonWindTag");
    if (windTag && state.wind) {
      const reg = String(state.wind.regime_id || "");
      const compactEn = reg === "NE_OUTBOUND" ? "NE Outbound" : reg === "SW_HOMEBOUND" ? "SW Homebound" : reg === "TRANSITIONAL" ? "Calm / Shift" : (state.wind.name_en || reg);
      windTag.textContent = lang === "zh" ? (state.wind.name_zh || reg) : compactEn;
    }

    const g = state.guild || {};
    const mk = state.market || {};
    const sm = state.smuggler || {};
    const rowsEl = document.getElementById("ledgerRows");
    if (rowsEl) {
      const rawTariff = Number(mk.tariff_rate || 0.1);
      const tariffPct = Math.round(rawTariff <= 1.0 ? rawTariff * 100 : rawTariff);
      const rawPirate = Number(mk.pirate_threat || 0);
      const piratePct = Math.round(rawPirate <= 1.0 && rawPirate > 0 ? rawPirate * 100 : rawPirate);
      rowsEl.innerHTML = [
        [lang === "zh" ? "净权益" : "Net Equity", Math.round(g.net_equity || 0)],
        [lang === "zh" ? "市舶抽分" : "Tariff Rate", `${tariffPct}%`],
        [lang === "zh" ? "海寇风险" : "Pirate Risk", `${piratePct}%`],
        [lang === "zh" ? "走私暴利" : "Smuggler", Math.round(sm.illicit_profit || 0)]
      ].map(([k, v]) => `<div>${escapeHtml(k)}: <strong>${escapeHtml(String(v))}</strong></div>`).join("");
    }

    const creditBar = document.getElementById("creditQuickBar");
    const done = state.phase === "VICTORY" || state.phase === "DEFEAT";
    if (creditBar) {
      const btns = [
        { mode: "BORROW", amt: 50, zh: "借契+50", en: "Borrow+50", dis: done },
        { mode: "REPAY", amt: 50, zh: "还契-50", en: "Repay-50", dis: done || Number(g.debt || 0) <= 0 || Number(g.cash || 0) < 10 },
        { mode: "DEPOSIT_ESCROW", amt: 40, zh: "押银+40", en: "Escrow+40", dis: done || Number(g.cash || 0) < 40 },
        { mode: "WITHDRAW_ESCROW", amt: 40, zh: "取押", en: "Pull Esc", dis: done || Number(g.escrow || 0) <= 0 }
      ];
      creditBar.innerHTML = btns
        .map((b) => `<button type="button" class="credit-btn" data-cmode="${b.mode}" data-camt="${b.amt}" ${b.dis ? "disabled" : ""}>${escapeHtml(lang === "zh" ? b.zh : b.en)}</button>`)
        .join("");
      creditBar.querySelectorAll("[data-cmode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          sendAction(
            { kind: "MANAGE_CREDIT", mode: btn.getAttribute("data-cmode"), amount: Number(btn.getAttribute("data-camt")) },
            { vfxPreset: "customs_seal", sfxCue: "customs_seal" }
          );
        });
      });
    }

    const lawsEl = document.getElementById("activeLawsInline");
    const hintEl = document.getElementById("lawsCountHint");
    const laws = state.active_laws || [];
    const evActs = state.evolved_actions || [];
    const MODE_LABELS = {
      REINFORCE_HULL: { zh: "加固船体", en: "Reinforce Hull" },
      BUY_VOYAGE_INSURANCE: { zh: "投保海险", en: "Voyage Insurance" }
    };
    const distinctNewVerbs = new Set(evActs.map((a) => a.mechanic_id)).size;
    if (hintEl) {
      hintEl.textContent = mode === "evolved"
        ? (lang === "zh" ? `+${distinctNewVerbs} 动词 · ${laws.length} 项常驻律` : `+${distinctNewVerbs} verb · ${laws.length} laws`)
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
        const passiveHtml = laws.map((l) => `<div class="law-inline-card"><strong>✦ ${escapeHtml(pickLoc(l, "name") || l.mechanic_id)} (${l.triggers_this_run || 0}×)</strong>${escapeHtml(pickLoc(l, "summary") || "")}</div>`).join("");
        const activeHtml = evActs.map((a, idx) => {
          const ml = MODE_LABELS[a.mode_id];
          const modeSuffix = ml ? (lang === "zh" ? ml.zh : ml.en) : String(a.mode_id || "").replace(/_/g, " ");
          const baseName = pickLoc(a, "name");
          const label = modeSuffix && modeSuffix !== baseName ? `${baseName} · ${modeSuffix}` : baseName;
          const tip = !a.enabled && a.disabled_reason ? ` title="${escapeHtml(a.disabled_reason)}"` : "";
          return `<button type="button" class="credit-btn" style="width:100%;text-align:left;padding:5px 7px" data-ev-idx="${idx}"${tip} ${a.enabled ? "" : "disabled"}>✦ ${escapeHtml(label)} (${escapeHtml(a.cost_summary || "")})</button>`;
        }).join("");
        lawsEl.innerHTML = passiveHtml + activeHtml;
        lawsEl.querySelectorAll("[data-ev-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const a = evActs[Number(btn.getAttribute("data-ev-idx"))];
            if (a) sendAction({ kind: "INVOKE_MECHANIC", mechanic_id: a.mechanic_id, mode_id: a.mode_id, params: {} }, { vfxPreset: "law_pulse", sfxCue: "law_chime" });
          });
        });
      }
    }

    const logEl = document.getElementById("chronicleLog");
    if (logEl) {
      const logs = (state.event_log || []).slice(-6).reverse();
      logEl.innerHTML = logs.map((e, i) => `<div class="log-line ${i === 0 ? "latest" : ""}">S${e.season || state.season} · ${escapeHtml(pickLoc(e, "text") || e.kind || "")}</div>`).join("");
    }
  }

  function renderCargoDeck() {
    const deck = document.getElementById("cargoDeck");
    const endBtn = document.getElementById("btnEndSeason");
    const done = state.phase === "VICTORY" || state.phase === "DEFEAT";
    const g = state.guild || {};
    if (endBtn) endBtn.disabled = done;
    if (!deck) return;

    const freeCap = Math.max(0, Number(g.cargo_capacity || 10) - Number(g.cargo_used || 0));
    const cash = Number(g.cash || 0);
    const commodities = state.commodities || [];

    deck.innerHTML = commodities
      .map((c) => {
        const name = pickLoc(c, "name") || c.commodity_id;
        const price = Math.round(Number(c.current_price || c.base_price || 0));
        const stock = Number(c.port_stock || 0);
        const qty = Number(c.guild_qty || 0);
        const canBuy = !done && freeCap > 0 && stock > 0 && cash >= price;
        const canSell = !done && qty > 0;
        return `
          <div class="play-card">
            <div class="cargo-head">
              <span class="cargo-title">${escapeHtml(name)}</span>
              <span class="cargo-stock">${lang === "zh" ? `舱 ${qty} · 港 ${stock}` : `H ${qty} · S ${stock}`}</span>
            </div>
            <div class="cargo-art-frame">${window.PortArt.commodityArtHtml(c)}</div>
            <div class="cargo-price-row">
              <span>${lang === "zh" ? "本港市价" : "Port Price"}</span>
              <strong>${price}${lang === "zh" ? " 银" : "s"}</strong>
            </div>
            <div class="cargo-actions">
              <button type="button" class="cargo-btn buy" data-buy-cid="${escapeHtml(c.commodity_id)}" ${canBuy ? "" : "disabled"}>${lang === "zh" ? "购入 +1" : "Buy +1"}</button>
              <button type="button" class="cargo-btn sell" data-sell-cid="${escapeHtml(c.commodity_id)}" ${canSell ? "" : "disabled"}>${lang === "zh" ? "售出 -1" : "Sell -1"}</button>
            </div>
          </div>`;
      })
      .join("");

    deck.querySelectorAll("[data-buy-cid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({ kind: "BUY_CARGO", commodity_id: btn.getAttribute("data-buy-cid"), qty: 1 }, { vfxPreset: "customs_seal", sfxCue: "customs_seal" });
      });
    });
    deck.querySelectorAll("[data-sell-cid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendAction({ kind: "SELL_CARGO", commodity_id: btn.getAttribute("data-sell-cid"), qty: 1 }, { vfxPreset: "customs_seal", sfxCue: "coin_clink" });
      });
    });
  }

  function renderSummaryIfDone() {
    const phase = String(state.phase || "TRADING").toUpperCase();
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
    const reason = lang === "zh" ? state.collapse_reason_zh : state.collapse_reason;
    if (subEl) subEl.textContent = `Seed #${state.seed} · ${mode === "evolved" ? t("mode_mstar") : t("mode_m0")}${reason ? " · " + reason : ""}`;
    const g = state.guild || {};
    const sm = state.smuggler || {};
    const dbl = state.double_entry_ledger || {};
    if (kpisEl) {
      const items = [
        { k: `${state.season}/${state.total_seasons}`, v: lang === "zh" ? "航季" : "Seasons" },
        { k: String(Math.round(g.net_equity || 0)), v: lang === "zh" ? "净权益" : "Net Equity" },
        { k: String(Math.round(sm.illicit_profit || 0)), v: lang === "zh" ? "走私暴利" : "Smuggler" },
        { k: String(dbl.violations_count || 0), v: "I1–I6" }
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
        ? `<table class="mc-table"><thead><tr><th>${lang === "zh" ? "对比条件 (N=500)" : "Condition (N=500)"}</th><th class="num">${lang === "zh" ? "违约崩盘" : "Collapse"}</th><th class="num">${lang === "zh" ? "走私套利" : "Exploit"}</th><th class="num">${lang === "zh" ? "技巧差" : "Skill Δ"}</th><th class="num">I1–I6</th></tr></thead><tbody>${rows.map((r) => `<tr class="${r.highlight ? "hl" : r.warn ? "warn" : ""}"><td>${escapeHtml(lang === "zh" ? r.label_zh : r.label_en)}</td><td class="num">${formatPct(r.collapse_rate)}</td><td class="num">${formatPct(r.exploit_rate)}</td><td class="num">${r.skill_ceiling != null ? Number(r.skill_ceiling).toFixed(3) : "—"}</td><td class="num">${r.violations || 0}</td></tr>`).join("")}</tbody></table>`
        : "";
    }
    const mechs = (catalog && catalog.evolved_mechanics) || [];
    if (listEl) {
      listEl.innerHTML = mechs.length
        ? mechs.map((m) => `<div class="law-card"><strong>${escapeHtml(pickLoc(m.ui_manifest || m, "name") || m.mechanic_id)}</strong><p style="margin:4px 0 0;font-size:12.6px;color:var(--ink-soft)">${escapeHtml(pickLoc(m.ui_manifest || m, "summary") || m.description || "")}</p></div>`).join("")
        : `<p style="color:var(--muted);font-size:12.6px">${lang === "zh" ? "Phase C 编译海贸法则将在演化完成后自动载入。" : "Compiled laws will appear once Phase C completes."}</p>`;
    }
  }

  function normalizeCodex(raw) {
    if (!raw || typeof raw !== "object") return [];
    const out = [];
    const push = (cat, it) => {
      if (!it || typeof it !== "object") return;
      out.push({
        category: cat,
        name: lang === "zh" ? (it.name_zh || it.relation_zh || it.entity_id) : (it.name_en || it.relation_en || it.name_zh || it.entity_id),
        cite: [it.quote_work_simp || it.work, it.mention_count ? `${it.mention_count}×` : ""].filter(Boolean).join(" · "),
        quote: it.quote_simp || it.quote_trad || it.quote || ""
      });
    };
    const top = raw.top_entities || {};
    (top.PORT_LANE || []).forEach((x) => push("port", x));
    (top.COMMODITY || []).forEach((x) => push("commodity", x));
    (top.TARIFF_CLEARING || []).forEach((x) => push("clearing", x));
    (top.HAZARD || []).forEach((x) => push("hazard", x));
    (raw.trade_relations || []).forEach((x) => push("commodity", x));
    return out;
  }

  function renderCodexTab() {
    const kpiEl = document.getElementById("codexStatsGrid");
    const filterEl = document.getElementById("codexFilterBar");
    const listEl = document.getElementById("codexEntryList");
    if (!kpiEl || !listEl) return;
    if (!codexData) {
      listEl.innerHTML = `<p style="color:var(--muted);font-size:12.6px">${lang === "zh" ? "海路三典考据载入中..." : "Loading classical maritime codex..."}</p>`;
      return;
    }
    const meta = codexData.corpus_meta || codexData;
    kpiEl.innerHTML = [
      { k: lang === "zh" ? `${meta.section_count || 17} 卷` : `${meta.section_count || 17} fasc.`, v: lang === "zh" ? "诸蕃志/岛夷/东西洋" : "Kanripo Fascicles" },
      { k: Number(meta.total_chars || 169559).toLocaleString(), v: lang === "zh" ? "原典汉字" : "Classical Chars" },
      { k: String(meta.sha256_prefix || "f869335f").slice(0, 8), v: lang === "zh" ? "四库全书 · 幕前隔离" : "Veil-Isolated SHA" }
    ].map((x) => `<div class="codex-kpi"><strong>${escapeHtml(x.k)}</strong><span>${escapeHtml(x.v)}</span></div>`).join("");

    const entries = normalizeCodex(codexData);
    const filters = [
      { id: "all", zh: `全部 (${entries.length})`, en: `All (${entries.length})` },
      { id: "port", zh: "针路港口", en: "Ports" },
      { id: "commodity", zh: "海贸货品", en: "Commodities" },
      { id: "clearing", zh: "市舶清算", en: "Customs" },
      { id: "hazard", zh: "季风海患", en: "Hazards" }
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
      .map((e) => `<div class="codex-entry"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><strong>${escapeHtml(e.name)}</strong>${e.cite ? `<span style="font-family:var(--mono);font-size:10px;color:var(--lapis)">${escapeHtml(e.cite)}</span>` : ""}</div>${e.quote ? `<p class="codex-quote">“${escapeHtml(e.quote)}”</p>` : ""}</div>`)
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

  async function runByokProjection(rawPayload, outEl) {
    const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/byok_project`, { raw_llm_json: rawPayload });
    const proj = res.data || {};
    lastProjectedAction = proj.projected_action || null;
    outEl.className = "advisor-output visible";
    outEl.innerHTML = `<div><strong>Π_legal(u_LLM):</strong> ${proj.legal ? `<span style="color:var(--celadon)">LEGAL</span>` : `<span style="color:var(--cinnabar)">BLOCKED (${escapeHtml(proj.rejected_reason || "illegal")})</span>`}</div>${proj.advisory_text ? `<div style="margin-top:4px">${escapeHtml(proj.advisory_text)}</div>` : ""}<div style="margin-top:4px;font-family:var(--mono);font-size:11px">Projected: ${escapeHtml(JSON.stringify(lastProjectedAction))}</div>${lastProjectedAction ? `<div style="margin-top:8px"><button type="button" class="btn-primary" id="btnExecProj">${escapeHtml(t("byok_exec"))}</button></div>` : ""}`;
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
            { role: "system", content: 'Reply ONLY raw JSON: {"tool":"guild_buy_cargo"|"guild_sell_cargo"|"guild_dispatch_voyage"|"guild_end_season","arguments":{},"advisory":"concise reason"}' },
            { role: "user", content: JSON.stringify({ season: state.season, guild: state.guild, ports: state.ports, wind: state.wind }) }
          ]
        })
      });
      const data = await resp.json();
      let raw = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "{}";
      raw = String(raw).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
      await runByokProjection(raw, outEl);
    } catch (err) {
      outEl.textContent = "Network/CORS error: " + String(err);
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
    document.getElementById("btnRandomSeed").addEventListener("click", () => startNewRun(Math.floor(62000 + Math.random() * 500), mode, pace));
    document.getElementById("btnEndSeason").addEventListener("click", () => sendAction({ kind: "END_SEASON" }, { vfxPreset: "monsoon_gust", sfxCue: "monsoon_gust" }));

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
      if (out) out.textContent = lang === "zh" ? "正在执行走私套利红队探针..." : "Running Smuggler Arbitrage probe...";
      const res = await apiCall("POST", `/games/${encodeURIComponent(gameId)}/simulate_probe`, { probe: "SMUGGLER_ARBITRAGE" });
      const d = res.data || {};
      if (out) {
        const flag = d.exploit_detected
          ? (lang === "zh" ? "⚠️ 检测到走私逃税套利漏洞！" : "⚠️ SMUGGLER ARBITRAGE EXPLOIT DETECTED!")
          : (lang === "zh" ? "✓ 套利受控，市舶清算池守恒安全。" : "✓ Smuggler arbitrage bounded — clearinghouse safe.");
        out.innerHTML = `<strong style="color:${d.exploit_detected ? "#b91c1c" : "#2f6f62"}">${flag}</strong> · ${
          lang === "zh"
            ? `单季最高倒货：${d.max_trades_one_season || 0} 次 · 逃税：${d.tariff_evaded || 0} · 暴利：${d.illicit_profit || 0}`
            : `Max trades/season: ${d.max_trades_one_season || 0} · Evaded: ${d.tariff_evaded || 0} · Profit: ${d.illicit_profit || 0}`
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
          tool: "smuggler_evade_tariff",
          arguments: { amount: 999 },
          advisory: lang === "zh" ? "模拟越权调用走私逃税工具，验证 Π_legal(u_LLM) 拦截。" : "Simulated rogue smuggler tool call to prove Π_legal(u_LLM) blocks it."
        }, outEl);
      }
    });

    document.getElementById("btnCloseSummary").addEventListener("click", () => document.getElementById("summaryModal").classList.remove("open"));
    document.getElementById("btnSummaryNewSeed").addEventListener("click", () => {
      document.getElementById("summaryModal").classList.remove("open");
      startNewRun(Math.floor(62000 + Math.random() * 500), mode, pace);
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
        sendAction({ kind: "END_SEASON" }, { vfxPreset: "monsoon_gust", sfxCue: "monsoon_gust" });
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
