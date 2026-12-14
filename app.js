/* ==========================================================================
   RuleForge — Warm Hand-Drawn Minimalist Motion, 5-Stage Storyboard,
   1:1 Harness Sketch Mapper, 10M-Char Atlas Explorer & Bilingual Engine
   ========================================================================== */

(function () {
  "use strict";

  const DATA = {
    en: {
      doc_title: "PlayEvolve — World-Side Recursive Self-Improvement from Knowledge to $0/Turn Playable Worlds",
      pop_btn: "Master plan",
      pop_head: "PlayEvolve · Research to Market",
      pop_sub: "6-Stage Trajectory",
      nav_play: "Live 3D Build",

      hero_kicker: "World-Side Recursive Self-Improvement · 4 Playable Worlds Live at $0/Turn",
      hero_l1: "Don’t Let LLMs Run Worlds.",
      hero_l2: "Let Them Evolve the Laws.",
      hero_sub:
        "PlayEvolve (formerly RuleForge) flips Recursive Self-Improvement (RSI) from agents to playable worlds: ingesting 11.5M+ characters of unstructured human knowledge into deterministic sandboxes, evolving conservation-verified, fun-maximized mechanics via adversarial multi-agent self-play, and compiling four orthogonal genres into zero-server WebAssembly builds at $0/turn.",
      hero_authors: "PlayEvolve Research Collective · ACL / NeurIPS Technical Monograph & Live World Suite",
      hero_affil:
        "4 Orthogonal Genres (SLG · Deck · Hydrology · Trade) · 1,500 Held-Out MC Seeds + 135 Live LLM Runs (0 API Errors) · 5.6× Native Fun Uplift · $0/Turn Pyodide WASM",
      b1: "11.5M+ Chars → 111 Tables",
      b2: "World-Side RSI Compiler",
      b3: "500-Seed Gate 3 Ratchet",
      b4: "$0/Turn WASM + Π_legal BYOK",
      hi1_l: "Zero-Server WASM Runtime",
      hi1_s: "vs. $$$/turn runtime LLM burn",
      hi2_l: "Native Mechanism Fun Uplift",
      hi2_s: "0.169 → 0.945 · Dual #1 (0.811)",
      hi3_l: "1,500 Held-Out MC Seeds",
      hi3_s: "vs. E3c w/o Gate 3: 54–986 viol.",
      hi4_l: "Live Orthogonal Genres",
      hi4_s: "11.5M+ chars → 111 SQLite tables",
      res_shock: "Markets & Academia Thesis",
      res_proof: "4-Genre Proof",
      res_ledger: "Verified Ledger",
      res_map: "Harness 1:1 Map",
      res_sandbox: "10M Sandbox",
      res_demo: "Launch 3D Xiande",
      res_aegis: "Play Fengshen 2.0",
      res_hydro: "Play HydroPolis",
      res_port: "Play PortLedger",
      res_crowd: "Crowd-Eval",

      sw_k: "Capital Markets Re-Rating × Academic Paradigm Flip",
      sw_h: "One compiler. Two tectonic shocks.",
      sw_p:
        "Every first-generation AI game and world model puts frontier inference inside the runtime loop—destroying software gross margins with per-turn GPU burn while inviting mid-game exploits. PlayEvolve moves intelligence strictly to compile time, simultaneously rewriting game-industry unit economics and flipping AI’s hottest RSI wave from agents to worlds.",
      sw_tab_both: "Both Perspectives",
      sw_tab_mkt: "Global Capital Markets ($0/Turn Economics)",
      sw_tab_acad: "AI Academia (World-Side RSI)",

      mkt_badge: "Primary & Secondary Markets · Unit-Economics Discontinuity",
      mkt_h: "Breaking the Runtime-LLM Gross-Margin Trap in the $200B+ Interactive Industry",
      mkt_p:
        "Traditional AAA development locks $50M–$300M into 3–5 year hand-crafted cycles, while Gen-1 runtime LLM / video world models incur variable API/GPU COGS on every player turn—turning viral growth into runaway compute loss. PlayEvolve pays a one-time compile budget (0.34M–0.91M Flash tokens per domain) and ships a 0.55–0.99 MB deterministic WebAssembly engine with $0/turn marginal inference cost and software-grade gross margins at infinite DAU.",
      ec_dau: "Daily Active Players (DAU)",
      ec_turns: "Turns / Player / Day",
      ec_cost: "Runtime LLM Cost / Turn*",
      ec_r1: "Gen-1 Runtime LLM / World Model",
      ec_r1_s: "Variable per-turn GPU/API inference burn",
      ec_r2: "PlayEvolve Compiled WASM",
      ec_r2_s: "0.55–0.99 MB static client · 1-time compile",
      ec_note: "*Illustrative industry benchmark assumption vs. verified PlayEvolve $0/turn client-side Pyodide WASM runtime (Phase C compile uses 0.34M–0.91M Flash tokens/game).",
      mt1_k: "PRIMARY MARKETS · AI-NATIVE STUDIOS",
      mt1_h: "Software Gross Margins Return to AI Games",
      mt1_p: "Eliminating per-turn server GPU burn removes the #1 structural blocker keeping institutional VCs cautious on AI-native gaming—scaling from 10K to 10M DAU without negative unit economics.",
      mt2_k: "SECONDARY MARKETS · IP & PUBLISHERS",
      mt2_h: "Unlock Dormant Books & Lore Into Playables",
      mt2_p: "Compiles multi-million-word novels, chronicles, and IP bibles into genre-native playable builds with 500-seed pre-launch exploit verification—compressing live-ops balance risks from months to hours.",
      mt3_k: "ENTERPRISE · DIGITAL TWINS & CLEARING",
      mt3_h: "Beyond Games: Auditable Multi-Agent Simulators",
      mt3_p: "The exact same zero-dependency kernel compiles finite-volume civic hydrology (HydroPolis) and closed double-entry clearinghouses (PortLedger)—proving general industrial utility.",

      acad_badge: "AI & NLP Academia · Flipping Recursive Self-Improvement",
      acad_h: "From Agent-Side RSI to World-Side RSI: A Four-Way Paradigm Reckoning",
      acad_p:
        "The 2026 RSI wave (Dream-RSI, RSI-Env, EnvHarness) evolves agent policies while worlds stay frozen or synthetic; generative world models (EvoWorld, EvolvingWorld) keep LLMs/video models at runtime with zero conservation guarantees. PlayEvolve establishes World-Side RSI: conflicting veiled agents recursively self-improve the environment’s deterministic laws and sandbox schema itself.",
      pt_c0: "Dimension",
      pt_c1: "Hand-Coded Engines / PCG",
      pt_c2: "Runtime LLM & Video Worlds",
      pt_c3: "Agent-Side RSI (2026 Wave)",
      pt_c4: "PlayEvolve (World-Side RSI · Ours)",
      pt_r1_0: "What Evolves?",
      pt_r1_1: "Frozen at launch; static action verbs",
      pt_r1_2: "Ephemeral pixels / free-form prose",
      pt_r1_3: "Agent policy, prompts, or toy gym tasks",
      pt_r1_4: "Deterministic world laws (MechanicSpec v2) + Sandbox schema (M1–M3)",
      pt_r2_0: "Knowledge Scale",
      pt_r2_1: "Manual sliders; cannot encode 10M chars",
      pt_r2_2: "Short context; severe hallucination",
      pt_r2_3: "Synthetic benchmarks / coding repos",
      pt_r2_4: "11.5M+ chars across 4 primary corpora → 111 audited SQLite tables",
      pt_r3_0: "Conservation & Anti-Cheat",
      pt_r3_1: "Hard-coded; brittle to novel exploits",
      pt_r3_2: "Fails: mid-game cheat writing & ledger drift",
      pt_r3_3: "Reward-hacking without world conservation gate",
      pt_r3_4: "500-seed Gate 3 Ratchet: 0 I1–I6 viol. (vs. E3c 54–986 viol.)",
      pt_r4_0: "Anti-Reskin Fun",
      pt_r4_1: "Handcrafted over 3–5 years",
      pt_r4_2: "Novelty collapses into incoherence",
      pt_r4_3: "Unmeasured (agent score only)",
      pt_r4_4: "Bidirectional SandboxFeedback + 5-axis Fun Critic (5.6× uplift)",
      pt_r5_0: "Runtime Cost & Replay",
      pt_r5_1: "$0/turn, deterministic",
      pt_r5_2: "$$$/turn GPU/API, non-reproducible",
      pt_r5_3: "Training loop only, no playable world",
      pt_r5_4: "$0/turn Pyodide WASM · bit-identical · Π_legal BYOK",

      ab1_h: "1. Gate 3 Conservation Is Causally Mandatory Across Every Topology",
      ab1_p: "Bypassing Gate 3 (E3c) fails catastrophically in a genre-specific signature across all 3 non-SLG worlds: 986 conservation violations in HydroPolis, 54 violations + 50.6% OTK in Fengshen 2.0, and 100.0% arbitrage explosion in PortLedger—vs. 0 violations for PlayEvolve across all 1,500 held-out seeds.",
      ab2_h: "2. Safety Alone Breeds Boring Reskins — Bidirectional Feedback Unlocks 5.6× Fun",
      ab2_p: "Patching Fengshen v1 with punitive caps alone left Fun at 0.169. Closing a formal SandboxFeedbackProposal (M1 Sky Seizure, M2 Bagua Fusion, M3 Boss Array Gates) raised 5-axis Fun 5.6× to 0.9452 and achieved #1 Dual Score (0.8110), while unsafe B0/B1/E3c zero out to 0.000.",
      ab3_h: "3. Offline Quality-Diversity Suffers a Severe Proxy Goodhart Gap",
      ab3_p: "In HydroPolis, offline B2b-TelemetryEvoQD overfits MC proxy metrics yet leaves 27.4% hoarder exploit open and degrades live LLM MPB (0.603 → 0.694), whereas adversarial self-play (PlayEvolve) crushes exploit to 0.2% (257→1, McNemar p=0.0).",
      ab4_h: "4. Zero-Drift Visual Independence & Instant Public Verification",
      ab4_p: "Stage 3 Visual Foundry decouples each game’s art bible from the portal (Dark Xuan-Ink, Song-Ming Hydraulic, Ming Sea Chart, 3D Song Ink) with exact 0.0000 simulation drift across 500 seeds—inspectable right now in any browser.",

      cg_k: "Proof By Shipped Reality · Zero Vaporware",
      cg_h: "Four orthogonal worlds. Live in your browser right now.",
      cg_p:
        "Don’t take a PDF table on faith: click any of the four worlds below to play both Baseline M0 and Evolved M* on identical locked seeds, inspect 111 audited corpus tables, and run live red-team exploit probes at $0/turn.",
      wd1_k: "Domain 3 · Fengshen 2.0",
      wd1_h: "AegisDeck: Fengshen 2.0",
      wd1_s: "OTK 53.8%→30.8% (p=0.0) · Fun 5.6× (0.945) · Dual 0.811 #1 · 0 viol. (E3c: 54v)",
      wd2_k: "Domain 2 · Zero-Combat Hydrology",
      wd2_h: "HydroPolis: Anlan Basin",
      wd2_s: "Exploit 51.4%→0.2% (p=0.0) · Col 36.2%→30.4% · +0 Btn · 0 viol. (E3c: 986v)",
      wd3_k: "Domain 4 · Double-Entry Clearing",
      wd3_h: "PortLedger: Citong",
      wd3_s: "Col 40.8%→26.0% · Exp 56.4%→27.2% (E3c: 100%!) · Gate 4 Closed R3 · 0 viol.",
      wd4_k: "Domain 1 · 3D Grand Strategy",
      wd4_h: "Xiande 954 (3D SLG)",
      wd4_s: "10M+ chars → 64 tables · 98.08% R10 self-suff. · T-702 33.6%→2.2% · R10 0.0% bankr.",
      wd_play: "Play Live ↗",
      wd_spec: "Spec",
      cx1_h: "Cross-genre exploit collapse (N=500 held-out seeds / domain)",
      cx1_s: "PlayEvolve slashes exploits across hydrology, deckbuilding, and maritime clearing with 0 violations—while removing Gate 3 (E3c) triggers 986v, 54v, or 100.0% exploit explosion.",
      cx2_h: "Safety + 5-axis Fun dual objective (Fengshen v1 → v2, N=120)",
      cx2_s: "Bidirectional SandboxFeedback lifts Fun 5.6× (0.169→0.945); hard safety guardrails zero out B0/B1/E3c so PlayEvolve ranks #1 Dual (0.811).",
      tbl_cross_h: "Table 1 · 3-Genre Automated Causal Benchmark (N=1,500 Held-Out MC Seeds + 135 Live LLM Runs · glm-5.3-flash · 0 API Errors)",
      tbl_xiande_h: "Table 2 · Flagship Pilot (Xiande 954 · 10-Round Semi-Automated Campaign & 500-Seed Conservation Audits)",

      sec_comic: "Two pillars, sketched in five frames",
      hint_scroll: "keep scrolling ↓",
      stages: [
        {
          cap: 'pillar 1: ingest <span class="teal">10M+ chars</span> into a 1:1 sandbox',
          sub: "Traditional game studios cannot hand-read ten million characters of classical chronicles. ZCode audits primary Five Dynasties records (A/B/C confidence) directly into a 64-table SQLite atlas and 48×34 deterministic hex theater."
        },
        {
          cap: 'customize every <span class="teal">Agent Harness</span> layer 1:1',
          sub: "We split a single AGENTS.md/CLAUDE.md into 5–7 conflicting 954 CE historical personas behind a strict regex veil, routed through mcp_gateway (3-tier fog + 422 self-heal) and stateless ActorLedger memos (88% peak cache, 5.5–9× faster)."
        },
        {
          cap: 'let real friction file <span class="red">0-AP petitions</span>',
          sub: "With the famous Xiande Roster Audit deliberately withheld from v0.1, sovereigns hit a real 33% hollow-troop wall and file 0-AP friction tickets bound to real pain events, irreversible costs, and rival counterplays—never taking effect mid-game (0.0% cheat rate)."
        },
        {
          cap: 'a 500-game ratchet rejects <span class="red">hidden collapse</span>',
          sub: "Even when win-rate shift looked flat (0.4%), our offline 500-seed Monte Carlo gate caught hidden arrears spikes (11.4% in R03; 33.6% in T-702) and forced a 25,000 treasury redline—driving production arrears down to 0.4% with zero violations."
        },
        {
          cap: 'PlayEvolve: <span class="teal">compile once, play forever</span>',
          sub: "Surviving laws compile into pure-stdlib Python running in-browser across 4 playable worlds via Pyodide WASM at $0/turn—zero backend servers, zero runtime hallucination, plus an optional legality-projected Π_legal BYOK shell."
        }
      ],

      sec_map_k: "Architecture · 1:1 Structural Mapping",
      sec_map_h: "Game engine as customized Agent Harness",
      sec_map_p:
        "RuleForge maps all 8 layers of standard coding harnesses (Claude Code, Codex, OpenHands) 1-to-1 onto game world engineering—reusing 6 battle-tested layers while introducing 2 decisive paradigm mutations. Click any row to inspect the codebase mapping.",
      f_all: "All 8 layers",
      f_direct: "6 direct mappings",
      f_mut: "★ 2 paradigm mutations",
      ins_std: "Standard Agent Harness",
      ins_game: "RuleForge 1:1 Counterpart",
      ins_why: "Key architectural delta",

      fp_k: "Mandatory 4-Stage Game-Forging Pipeline",
      fp_h: "Stage 0 Style & Stack Lock → Visual Foundry Delivery",
      fp_p: "All 4 live RuleForge genres—3D grand strategy (Xiande 954), 2D roguelike deckbuilder (AegisDeck Fengshen), zero-combat civic hydrology (HydroPolis), and double-entry maritime trade (PortLedger)—execute the exact same 4 locked stages with 0.0000 simulation drift.",
      fp0_h: "Art Style & Tech Stack Lock",
      fp0_p: "Commit to a genre-specific visual style bible (Song Ink 3D · Ming Gongbi · Song-Ming Hydraulic · Ming Sea Chart) and runtime stack before Stage 1.",
      fp1_h: "1:1 Corpus World Sandbox",
      fp1_p: "Compile primary classical texts into auditable SQLite atlases (64 / 16 / 15 / 16 tables across 4 domains) sealed behind strict epistemic veils.",
      fp2_h: "Compile-Time Rule Evolution",
      fp2_p: "Let multi-agent friction file 0-AP petitions and compile only laws surviving the 500-seed Gate-3 conservation ratchet across all 4 genres.",
      fp3_h: "Visual Foundry & Static CDN",
      fp3_p: "Process alpha-matted 2D WebP art (0.23–0.42 MB/game) or Tripo+Blender 3D GLB, wire Canvas 2D VFX + Web Audio SFX, and ship at $0/turn.",

      sec_p1_k: "Pillar 1 · Corpus-Grounded World Sandbox",
      sec_p1_h: "10M+ characters of history, modeled 1:1",
      sec_p1_p:
        "Instead of hand-typing abstract '+10% tax / -5 unrest' sliders, ZCode compiles ten million characters of primary tenth-century chronicles into an auditable 64-table world database and 1,632-tile operational hex sandbox.",
      c_trad_tag: "Traditional Game Dev",
      c_trad_h: "Hand-typed abstract sliders",
      c_trad_p:
        "Small design teams cannot manually encode regional currency zones, 46 flood/locust chronologies, 12 documented mutiny prototypes, and physical grain convoys—leaving historical mechanics shallow and disconnected.",
      c_ours_tag: "RuleForge × ZCode Corpus Harness",
      c_ours_h: "1:1 multi-dimensional historical sandbox",
      c_ours_p:
        "Cross-auditing Zizhi Tongjian, Old & New Five Dynasties, Liao, and Song chronicles with A/B/C confidence grades yields 185 strategic nodes, 359 edges, 68 rulers, 46 disasters, and 41 operational corps grounded to 954-02.",

      sec_tel_k: "Pillar 2 · Self-Evolution Measured",
      sec_tel_h: "Ten live rounds & 500-game conservation audits",
      sec_tel_p:
        "Every number below is reconciled programmatically from persisted round JSON logs (logs/harness_rounds/) and 500-seed runs on src/theater/. Hover any bar for full round details.",
      kpi1_l: "chronicle chars to SQLite tables",
      kpi2_l: "R10 rule self-sufficiency (20 verbs)",
      kpi3_l: "arrears via 25k MC ratchet",
      kpi4_l: "compiled 32.58 MB WASM runtime",
      c1_h: "Sawtooth crisis-gap convergence across 4 pressure stages",
      lg_1: "New pressure unlocked",
      lg_2: "Post-compile convergence",
      c1_s:
        "Crisis gap rate (%) spikes when new environmental pressure unlocks, then collapses below 2% once compiled into the engine (R08 adjusted after 32 SSL errors).",
      c2_h: "500-game conservation ratchet (arrears)",
      c2_s:
        "Later Zhou arrears >= 3 turns across 500 paired seeds: R03 (11.4% warning despite 0.4% win-rate shift) and T-702 (33.6% collapse) prove why Gate 3 is mandatory.",
      c3_h: "9 compiled laws · 24,945 MC triggers",
      c3_s:
        "500-game FULL_WORLD share (%): 7 core workhorse laws (9.1%–25.0%) vs. 2 situational vassal safety valves (1.8%, 0.4%). 5 of 9 required zero new UI buttons.",

      sec_show_k: "Emergent Counterplay & Playable Build",
      sec_show_h: "From crisis to counterplay, live in 3D",
      sec_show_p:
        "Under the strict 954-02 temporal veil, agents never saw post-954 history—yet real scarcity drove them to independently rediscover five genuine Xiande-era reforms, each bound to an irreversible cost and rival counterplay, now running live in our 3D WebGL2 build.",
      l1_h: "Hollow roster → Audit ⇄ Backlash",
      l2_h: "Coin drain → Land census ⇄ Unrest",
      l3_h: "Blockade → Trade fair ⇄ 25% Raid",
      l4_h: "Vassal escort ⇄ Censorate impeach",
      g1_h: "1. Compiled Song-ink 3D grand-strategy sandbox",
      g1_p:
        "All 9 evolved institutions compile directly into our pure-stdlib theater engine and Song-ink 3D map (32 historical cities, 11 passes, 7 fords, 41 corps)—no backend GPU or runtime API server required.",
      g2_h: "2. Macro decrees interlocked with tactical hex siege",
      g2_p:
        "Macro governance couples tightly with tactical hex logistics: purging hollow rosters stabilizes payroll so frontier armies can field trebuchets, bridge rivers, and sustain long sieges without mutiny.",
      g3_h: "3. Zero-server WASM deployment + legality-projected BYOK",
      rt1_h: "Static HTML + WASM",
      rt1_p:
        "Runs the exact authoritative Python rules engine inside a self-hosted Pyodide v0.27.4 Web Worker (~5.8s cold boot, $0/turn at infinite scale).",
      rt2_h: "BYOK cannot cheat",
      rt2_p:
        "Optional personal GLM / DeepSeek / OpenAI keys stored strictly in browser localStorage steer diplomacy through deterministic legality projection P_legal(u_LLM).",
      rt3_h: "6-step live tutorial",
      rt3_p:
        "Built-in Song Xuan-paper commander walkthrough ready for immediate public crowdsourced double-blind A/B playtesting (Protocol E8).",
      cta_play: "Launch Live 3D Build ↗",
      cta_ledger: "Inspect Full Ledger",
      ag_kicker: "Multi-Genre Proof · Domain 2 · Fengshen 2.0 (Style B)",
      ag_h: "4. AegisDeck: Fengshen 2.0 — Corpus-Native Roguelike Deckbuilder",
      ag_tag: "PG #23910 (100 Ch. · 624k Chars) → 16-Table Atlas (113 A/B/C Rows) · Held-Out N=500: OTK 53.8%→30.8% (p=0.0) · Collapse 41.8%→39.8% · Fun 0.169→0.945 (5.6×) · Dual 0.811 #1 · +0 Buttons · 0 Violations (E3c: 54 Viol)",
      ag_p: "Fengshen 1.0 was a reskinned deckbuilder, so PlayEvolve (v2) de-skinned it: three structural mechanics distilled from the novel — Sky Treasure Clash & Seizure (“only Treasures fall, never Weapons”), the Bagua Fusion Furnace (8 canonical element recipes), and Ten-Formation fields with targetable Boss Array Gates — mutate the sandbox schema itself through a SandboxFeedbackProposal. Ours-Auto-4R then evolved zero-button laws under a Safety + Fun dual objective: held-out OTK exploits fell from 53.8% to 30.8% (McNemar p=0.0; seed #61012 drops 11→7 cards/turn), collapse from 41.8% to 39.8%, composite Fun rose 0.169→0.945 (5.6×) with 0 violations — while bypassing Gate 3 (E3c) tripped 54 I1–I6 violations.",
      ag_n1_h: "Sky Treasure Clash & Seizure",
      ag_n1_p: "Enemies launch hovering Treasures (Pearl Umbrella, Dinghai Pearl, Hunyuan Jindou); Luobao Jinqian seizes them as one-shot super-cards — Weapons fizzle, by canon.",
      ag_n2_h: "Bagua Fusion Furnace",
      ag_n2_p: "Fuse any 2 hand cards across 8 element recipes (Wind-Fire Tempest, Nezha Avatar, Curse → Elixir…) with exact pile conservation (I1) and a live recipe preview.",
      ag_n3_h: "Array Gates + Safety/Fun Inspector",
      ag_n3_p: "Shatter targetable Boss Sword Gates to collapse the 75% array shield, then inspect Safety + Fun metrics, the Corpus Codex and Π_legal BYOK.",
      cta_aegis: "Play Fengshen 2.0 (3-Min Duel) ↗",
      hy_kicker: "Multi-Genre Proof · Domain 3 Zero-Combat Hydrology (Style H1)",
      hy_h: "5. HydroPolis: Anlan Water City — Zero-Combat Continuous Flow-Graph Sandbox",
      hy_tag: "Kanripo 80 Fasc. (714k Chars) → 15-Table Atlas · Held-Out N=500: Exploit 51.4%→0.2% (p<1e-70) · Col 36.2%→30.4% · +0 Buttons · 0 Violations (E3c: 986 Viol)",
      hy_p: "Proving RuleForge generalizes beyond combat games altogether: we compiled 80 fascicles (714,357 chars) of classical Song-Ming hydraulic treatises (《河防通议》《河防一览》《农政全书》) into a 15-table mass-conserving flow-graph sandbox (ΔV_in − ΔV_out = ΔS). Ours-Auto-4R compiled 3 zero-button reactive water laws cutting hoarder siphon exploits from 51.4% to 0.2% (257→1, p=0.0) and collapse from 36.2% to 30.4% with 0 violations—whereas bypassing Gate 3 (E3c) caused 986 invariant violations!",
      hy_n1_h: "714k-char Hydraulic Atlas",
      hy_n1_p: "Parsed 80 Kanripo Siku Quanshu fascicles into 15 FK-normalized tables covering weirs, silt channels, levees, flood schedules, and drought bylaws behind a strict veil.",
      hy_n2_h: "3 Zero-Button Water Laws",
      hy_n2_p: "Compiled Cistern Quota Reclamation (mass-conserving op='transfer'), Seasonal Preventive Dredge (treasury-paid I6 compliance), and Resale Fee Cap with +0 UI bloat.",
      hy_n3_h: "Seed #63149 · M0 vs M*",
      hy_n3_p: "Replay locked seed #63149 across 6-season Express or 12-season Full mode, run the live Hoarder red-team probe, browse the 80-fascicle Codex, or test Π_legal BYOK.",
      cta_hydro: "Play HydroPolis (Anlan Basin) ↗",
      pl_kicker: "Multi-Genre Proof · Domain 4 Double-Entry Maritime Trade (Style P1)",
      pl_h: "6. PortLedger: Citong Maritime Clearinghouse — Multi-Agent Double-Entry Sea Trade",
      pl_tag: "Kanripo 17 Fasc. (169k Chars) → 16-Table Atlas · Held-Out N=500: Col 40.8%→26.0% · Exp 56.4%→27.2% (E3c: 100.0%!) · NFO 0.676→0.755 · 0 Violations",
      pl_p: "Proving RuleForge governs closed-ledger multi-agent economies: compiled 17 fascicles (169,559 chars) of classical maritime chronicles (《诸蕃志》《岛夷志略》《东西洋考》) into a 5-port double-entry clearinghouse (ΣΔCash ≤ 0, zero self-minting). Ours-Auto-4R closed Gate 4 by Round 3—discovering Voyage Insurance & Clearing Stamp Law to cut collapse from 40.8% to 26.0% and exploit from 56.4% to 27.2% while raising NFO (0.676→0.755) and Skill (0.559→0.637). Bypassing Gate 3 (E3c) exploded exploit rate to 100.0%!",
      pl_n1_h: "169k-char Nanyang Atlas",
      pl_n1_p: "Grounded 5 Maritime Silk Road ports (Citong, Ryukyu, Champa, Malacca, Hormuz), 4 conserved commodities, monsoon winds, and customs tariffs in 16 auditable SQLite tables.",
      pl_n2_h: "Insurance + Stamp Law",
      pl_n2_p: "Emergent Pre-Dispatch Hazard Prep (hull reinforcement & voyage insurance) plus reactive Clearing Stamp Law preserve exact 10,000-tael double-entry silver balance.",
      pl_n3_h: "Seed #62001 · M0 vs M*",
      pl_n3_p: "Sail the Ming Treasure Junk in 4-season Express or 10-season Full mode, test the live Smuggler arbitrage probe on locked seed #62001, inspect 17-fascicle citations, or run BYOK.",
      cta_port: "Play PortLedger (Citong Sea Chart) ↗",

      sec_res_k: "Verified Evidence · Disk-Reconciled",
      sec_res_h: "All verified results",
      tbl_toggle: "Click to collapse / expand verified telemetry tables",
      tbl_foot:
        "Reconciled programmatically from logs/harness_rounds/ (voided R09 outage excluded; R08 reflects 237 effective wakeups after 32 SSL errors). Systems speedup: reasoning_effort='low' cut step latency from 92–164s to 15–20s (5.5–9×) while prefix caching rose from 19.56% to 38.03% (88% peak).",

      sec_road_k: "Public Research Program · 9.15/10 Protocol",
      sec_road_h: "Open benchmark & six-stage roadmap",
      sec_road_p:
        "This sketchbook is Step 1 of our trajectory from arXiv preprint and crowdsourced playtests to a cross-model NeurIPS StrategyArena benchmark and commercial World Compiler SDK. Our 6-round blind-reviewed experimental protocol (9.15/10, 0 blocking flaws) is frozen and ready.",
      r1_tag: "Stage 01 · Live Now",
      r1_h: "RuleForge site & 3D sandbox",
      r1_p:
        "Public hand-drawn Harness 1:1 mapper, 64-table 954 CE atlas, 10-round verified telemetry, and 32.58 MB zero-server WebGL2 + Pyodide playable world.",
      r1_s: "Shipped · 64-table atlas · 81/81 tests",
      r2_tag: "Stage 02–03 · arXiv + Crowd",
      r2_h: "Causal suite & double-blind arena",
      r2_p:
        "Release arXiv paper with MechanicSpec v2 iso-token baselines (B1-BestOfN, B2b-TelemetryEvoQD), 4-level anti-memorization audit (E5a), and browser A/B playtests (E8).",
      r2_s: "Protocol: 9.15/10 · 0 blocking flaws",
      r3_tag: "Stage 04–06 · NeurIPS & Studio",
      r3_h: "StrategyArena & World Compiler",
      r3_p:
        "Cross-family frontier benchmark (GLM, DeepSeek, Gemini, Claude, GPT) on institutional discovery & EGTA exploitability—scaling into a World Compiler Studio SDK.",
      r3_s: "Target: NeurIPS / CoG · Frontier Leaderboard",

      col_h: "Play the live build, join crowd-eval, or co-run benchmarks",
      col_p:
        "Recruiting strategy playtesters for double-blind v0.1 vs. v1.0.1 evaluation (E8), open-source Harness/DSL contributors, and frontier model evaluation partners.",
      btn_collab: "Copy Collaboration Brief",

      closing_html:
        'Stop prompting runtime game masters. Flip <span class="teal">Recursive Self-Improvement</span> from agents to worlds — let adversarial self-play <span class="red">break</span> every loophole offline, and <span class="teal">compile</span> playable worlds that run forever at $0/turn.',
      sec_cite: "Cite",
      btn_cite: "Copy citation",
      copied: "Copied ✓",
      foot: "PlayEvolve (formerly RuleForge) · World-Side Recursive Self-Improvement · Pure-Static GitHub Pages Release",

      roadmap_items: [
        { num: "01", color: "#0f766e", title: "RuleForge Sketchbook & Live 3D Sandbox", pill: "You are here", pillCls: "live", desc: "Harness 1:1 mapper, 64-table 954 CE atlas, 10-round telemetry & 32.58 MB zero-server WASM build.", href: "#top", current: true },
        { num: "02", color: "#b47422", title: "arXiv Preprint & Open Harness Code", pill: "Up next", pillCls: "next", desc: "Release MechanicSpec v2 DSL, P1–P7 zero-leakage harness, and full reproducible causal ablation suite.", href: "#harness-map" },
        { num: "03", color: "#2c528c", title: "Crowdsourced Double-Blind Arena (E8)", desc: "Browser A/B playtests comparing v0.1 skeleton vs. v1.0.1 evolved laws plus human gold annotations.", href: "#showcase" },
        { num: "04", color: "#0f766e", title: "NeurIPS / IEEE CoG Submission", desc: "Execute the 9.15/10 blind-reviewed protocol: iso-token baselines, 4-level anti-memorization & EGTA.", href: "#roadmap" },
        { num: "05", color: "#b47422", title: "StrategyArena Cross-Model Benchmark", desc: "Public leaderboard scoring frontier labs (GLM, DeepSeek, Gemini, Claude, GPT) on world synthesis.", href: "#roadmap" },
        { num: "06", color: "#c83b31", title: "World Compiler SDK & Venture Studio", desc: "Commercialize Harness-to-World compilation for grand-strategy studios, policy sims & lab evals.", href: "#roadmap" }
      ],

      layers: [
        {
          idx: "01", type: "direct",
          stdShort: "Sandbox & Eval Env", stdSub: "Docker + Unit Tests",
          gameShort: "T-601 Hex Sandbox + world_layer.py", gameSub: "48×34 Hexes · Upgradable Edicts",
          file: "src/theater/ + src/harness/world_layer.py",
          title: "Upgradable Deterministic Sandbox (Evo Env)",
          stdFull: "Docker Container + Fixed Test Suite",
          gameFull: "48×34 Hex Theater + Macro world_layer.py",
          body: "Maps the execution sandbox directly onto a deterministic 1,632-tile historical theater governing marching, physical grain convoys, sieges, seasonal weather, and monthly accounting.",
          diff: "Unlike coding sandboxes whose physics stay frozen, our Evo Env supports safe between-round upgrades via enabled_edicts switches—activating newly compiled laws without rewriting the core.",
          metrics: ["48×34 hex grid", "1.5s/game fast loop", "enabled_edicts switches"]
        },
        {
          idx: "02", type: "mutation",
          stdShort: "AGENTS.md / CLAUDE.md", stdSub: "SOUL.md · Single Prompt",
          gameShort: "Multi-Actor 954 CE Persona Veil", gameSub: "5–7 Conflicting Stakeholders",
          file: "data/era_954_grounding.json",
          title: "★ Mutation 1: Conflict-Driven Multi-Actor AGENTS.md",
          stdFull: "Single AGENTS.md / CLAUDE.md / SOUL.md Instruction File",
          gameFull: "Per-Actor Historical Grounding + assert_chronological_veil()",
          body: "Instead of one cooperative prompt, every sovereign (Chai Rong, Liu Chong, Li Jing) and military clique (Palace Guard, Zhaoyi Frontier) carries its own adversarial 'AGENTS.md' built strictly from pre-954-02 memory, grievances, and blind spots.",
          diff: "Splitting AGENTS.md into rival historical stakeholders makes domestic political pressure self-sustaining, while a hard regex veil blocks all post-954-02 battles, temple names, or reforms.",
          metrics: ["Cutoff: 954-02 strict", "5–7 adversarial actors", "0% spoiler leak"]
        },
        {
          idx: "03", type: "direct",
          stdShort: "Tools & MCP Server", stdSub: "File / Bash / Permissions",
          gameShort: "mcp_gateway.py Permission Router", gameSub: "Role Menus · Fog · 422 Guards",
          file: "src/harness/mcp_gateway.py",
          title: "Role-Scoped MCP Gateway & Anti-Cheat Boundary",
          stdFull: "MCP Server Tool Registry & Access Control",
          gameFull: "mcp_gateway.py (12 Sovereign vs. 4 Vassal Verbs)",
          body: "Dispatches strict role-scoped tool menus (every business verb capped at <= 4 scalar parameters to map cleanly to UI buttons), enforcing 3-tier fog of war, AP budgets, and schema validation.",
          diff: "Illegal calls return informative structured 422 errors straight back into the loop, blocking cross-border leaks while enabling in-turn self-repair.",
          metrics: ["<= 4 scalar args/verb", "3-tier fog of war", "Structured 422 errors"]
        },
        {
          idx: "04", type: "direct",
          stdShort: "Agent Loop", stdSub: "ReAct Tool-Calling Loop",
          gameShort: "agent_loop.py (~190-Line Bounded Loop)", gameSub: "Parallel Calls · 422 Self-Heal",
          file: "src/harness/agent_loop.py",
          title: "Minimal Bounded Tool-Calling Loop",
          stdFull: "Open-Ended ReAct Tool-Calling Loop",
          gameFull: "Bounded 4-Step (Sovereign) / 3-Step (Vassal) Loop",
          body: "Pulls a fog-filtered compact state brief, issues multiple decrees in parallel, repairs any 422 validation errors in-turn, and exits cleanly via finish_turn(memo).",
          diff: "Fixing 4096-token thinking truncation with reasoning_effort='low' slashed step latency from 92–164s down to 15–20s (5.5–9× faster).",
          metrics: ["~190 lines core loop", "5.5–9× latency cut", "15–20s per wakeup"]
        },
        {
          idx: "05", type: "direct",
          stdShort: "MEMORY.md / Compaction", stdSub: "Rolling Transcript",
          gameShort: "ActorLedger + Stateless Wakeup", gameSub: "<=200-Char Memos · 88% Cache",
          file: "logs/harness_rounds/*/ledger_<actor>.json",
          title: "Zero-Overhead ActorLedger & Prefix Stability",
          stdFull: "Rolling Multi-Turn Transcript + Summarizer",
          gameFull: "Stateless Wakeup + Last 5 Self-Written finish_turn(memo) Notes",
          body: "Never snowballs 18–24 turns of raw transcripts. Each wakeup ends with one <= 200-char strategic memo; the next wakeup brings only the fixed persona prefix, last 5 memos, and fresh brief.",
          diff: "Zero extra compaction calls and rock-solid prefixes pushed KV prefix cache hits from 19.56% (R01) to 38.03% (R03, 88% single-call peak).",
          metrics: ["<= 200 char/memo", "38.03% avg cache", "88% peak cache hit"]
        },
        {
          idx: "06", type: "direct",
          stdShort: "Scheduler / Orchestrator", stdSub: "Every-Step LLM",
          gameShort: "Hybrid Fast/Slow Loop Orchestrator", gameSub: "Calm=Code · Crisis=LLM · 3 Threads",
          file: "src/harness/orchestrator.py",
          title: "Event-Triggered Fast/Slow Hybrid Scheduling",
          stdFull: "Invoke Frontier LLM on Every Single Tick",
          gameFull: "Deterministic Fast Loop (1.5s/game) + Crisis Slow Loop",
          body: "Routine marching, supply refresh, and siege attrition run at $0 LLM cost in T-601's deterministic AI. LLMs wake only on immediate crises (mutiny, >15% loss, raided convoy) or cooldown-gated distress.",
          diff: "Focuses inference strictly on macro governance while avoiding wasted hex-pathfinding tokens; runs 3 concurrent sandboxes per round.",
          metrics: ["0 LLM cost on calm turns", "2-turn crisis cooldown", "3 concurrent sandboxes"]
        },
        {
          idx: "07", type: "direct",
          stdShort: "Telemetry & Traces", stdSub: "Trajectory Logs",
          gameShort: "traces.jsonl + macro_events + summary", gameSub: "Turn-Level Reproducible Audit",
          file: "logs/harness_rounds/round_*/",
          title: "Full-Lineage Reproducible Telemetry",
          stdFull: "Execution Traces & Cost Metrics",
          gameFull: "traces.jsonl · macro_events.json · round_summary.json",
          body: "Persists every wakeup trigger, parallel tool call, 422 repair, prefix cache breakdown, wall-clock latency, and logged/rejected petition to structured JSONL.",
          diff: "Guarantees every figure and chart on this site reconciles programmatically back to persisted artifacts with honest anomaly reporting.",
          metrics: ["30 live games logged", "28.13M gross tokens", "100% disk-reconciled"]
        },
        {
          idx: "08", type: "mutation",
          stdShort: "Verifier / Benchmark CI", stdSub: "Prompt/Code Self-Edit",
          gameShort: "0-AP Petition + 4-Gate MC Compiler", gameSub: "Compiles New Env Tools Offline",
          file: "src/harness/compiler.py + policy_sandbox.py",
          title: "★ Mutation 2: Environment-Tool Evolution Compiler",
          stdFull: "Verifier Loop That Only Edits the Agent's Prompt or Policy Code",
          gameFull: "0-AP Offline Petition Channel + 4-Gate Compiler + 500-Seed MC Ratchet",
          body: "Standard self-evolving harnesses optimize how the agent plays a fixed game. RuleForge flips the loop: online actors file 0-AP tickets that NEVER alter the active game; between rounds, the compiler clusters recurring gaps, enforces <=28 verbs (preferring 0-button EXTEND_ENUM), audits 500-seed conservation, and emits MCP_SCHEMA_CHANGELOG.",
          diff: "Paired with a 1-minute human edict approval sheet, it achieves 0.0% cheat rate and blocks hidden collapses (11.4% / 33.6% → 0.4%).",
          metrics: ["0 AP · 0.0% cheat", "500-seed MC ratchet", "1-min human edict sheet"]
        }
      ],

      atlas: [
        {
          id: "geo", tab: "01 · Geography",
          title: "185 Strategic Nodes, 11 Passes & 48×34 Hex Theater",
          desc: "ZCode extracted the full Five Dynasties strategic transport graph from historical geography texts—mapping 33 macro regions, 50 military circuits, 185 cities/forts, 359 corridors, Taihang Eight Passes, and Yellow River fords directly onto 1,632 tactical hexes.",
          facts: [
            { k: "185 / 359", v: "Strategic nodes & corridors" },
            { k: "48 × 34", v: "1,632 odd-r tactical hexes" },
            { k: "32 · 11 · 7", v: "Cities, mountain passes & fords" },
            { k: "50 / 51", v: "Circuits & terrain polylines" }
          ],
          sourceTag: "A-Grade Geography Audit",
          fileTag: "wudai_world_atlas.sqlite",
          bullets: [
            "Tables: nodes (185), edges (359), circuits (50), capitals (23), terrain_features (51), terrain_points (334)",
            "Models Taihang Passes (Hulao, Jingxing, Zhaoyi) and Bianzhou–Shouzhou river logistics directly",
            "Multiscale lossless reducer bridges the 185-node continental atlas and the 48×34 Xiande theater",
            "Sandbox vs. chronicle edge differences (Haizhou, Dengzhou) are transparently audited in sandbox_vs_history"
          ]
        },
        {
          id: "climate", tab: "02 · Climate & Floods",
          title: "46 Historical Flood, Locust & Yellow River Breaches",
          desc: "Environmental pressure is driven by 46 parameterized disaster templates compiled from 907–979 climate chronologies—modeling Yellow River breaches, Jianghuai droughts, locusts, and summer rains that wash out pontoon bridges.",
          facts: [
            { k: "46", v: "Historical disaster templates" },
            { k: "93", v: "Node-level disaster bindings" },
            { k: "100%", v: "Deterministic (type, region, year) reach" },
            { k: "Coupled", v: "Rains wash pontoons & slow marches" }
          ],
          sourceTag: "907–979 Climate Chronology",
          fileTag: "B_environment_climate.md",
          bullets: [
            "Tables: environment_events (46), environment_event_nodes (93)",
            "Captures authentic Xiande crises: Yellow River Eight-Breach repairs (塞八口之决) & Jianghuai drought",
            "Disaster losses feed directly into refugee waves and sovereign emergency-relief friction petitions",
            "Granaries and hydraulic wonders reduce damage via transparent deterministic formulas"
          ]
        },
        {
          id: "econ", tab: "03 · Currency & Trade",
          title: "3 Currency Zones, 8 State Monopolies & 10 Trade Arteries",
          desc: "Tenth-century China split across copper-starved northern states, southern iron/lead-coin regimes, and frontier barter zones. Our atlas encodes 3 currency zones, 14 resources, 8 salt/tea/iron monopolies, and 10 cross-border trade corridors.",
          facts: [
            { k: "3 Zones", v: "Copper, iron/lead & barter" },
            { k: "8 / 14", v: "State monopolies & resources" },
            { k: "10 / 79", v: "Trade corridors & segments" },
            { k: "95", v: "City-level resource occurrences" }
          ],
          sourceTag: "Shihuo Zhi & Tongjian Audit",
          fileTag: "E_economy_monetary.md",
          bullets: [
            "Tables: currency_zones (3), monopoly_policies (8), resources (14), trade_routes (10), cost_model (8)",
            "Grounded in Old Wudai Shihuo Zhi Vol. 146 & Tongjian Vol. 290–291 (salt/yeast laws, camp-field abolition)",
            "Wartime blockades sever salt & horse corridors, pushing actors to rediscover Trade Fairs & Grain Swaps",
            "Chronological fidelity: Later Shu remains copper-zone in 954-02 (iron coins began winter 955)"
          ]
        },
        {
          id: "mil", tab: "04 · Military & Mutinies",
          title: "32 Unit Classes, 12 Mutiny Cases & Live Payroll Bleed",
          desc: "Grounded in 12 documented Five Dynasties mutinies, our engine separates nominal payroll headcount from real combat strength—making 33% hollow rosters and warlord padding (PAD_ROSTER) a living fiscal cancer.",
          facts: [
            { k: "41 Corps", v: "Named Xiande 954 armies" },
            { k: "32 Units", v: "Guards, cavalry, siege & navy" },
            { k: "12 Cases", v: "Documented mutiny prototypes" },
            { k: "33%", v: "Initial Later Zhou hollow bleed" }
          ],
          sourceTag: "Military & Mutiny Corpus",
          fileTag: "F_military_tech_institutions.md",
          bullets: [
            "Tables: units (32), force_profiles (19), mutiny_cases (12), mutiny_triggers (8), khitan_incursions (15)",
            "Audits purge hollow payroll while keeping real_men strictly conserved (zero fake combat buffs)",
            "Unjustified executions spark immediate mutiny; excessive bestowals inflate warlord pride & jealousy",
            "Trebuchets and pontoon bridges depend directly on fiscal solvency and unbroken supply lines"
          ]
        },
        {
          id: "court", tab: "05 · Regimes & 954 Veil",
          title: "20 Regimes, 68 Rulers & 28 Locked Institutional Prototypes",
          desc: "Encodes all 20 regimes and 68 rulers from 907–979 plus 14 empirical mortality/succession benchmarks. For 954 CE evolution, era_954_grounding.json enforces strict front/back separation: pre-954-02 facts enter briefs, while 28 reforms stay locked in BACKEND_AUDIT_ONLY.",
          facts: [
            { k: "20 / 68", v: "Regimes & rulers (907–979)" },
            { k: "28 Laws", v: "Hidden constitution (audit only)" },
            { k: "107", v: "Event archetypes & 66 hooks" },
            { k: "A / B / C", v: "Philological confidence scale" }
          ],
          sourceTag: "Front/Back Visibility Partition",
          fileTag: "era_954_grounding.json (198 KB)",
          bullets: [
            "SOVEREIGN_BRIEF: sovereigns (4), court_and_fanzhen (2), economy_binding (5), diplomacy_baseline (4)",
            "BACKEND_AUDIT_ONLY: institutional_constitution (28) & verbatim Tongjian/Liaoshi source_audit",
            "Active internal vassals (Palace Guard & Zhaoyi) make court politics a true multi-agent game",
            "Zero-spoiler proof: R01 independently rediscovered pol_central_army_review 11× across 3 games"
          ]
        },
        {
          id: "physics", tab: "06 · Anti-Cheat Physics",
          title: "3 Engine-Level Walls Blocking LLM Shortcuts",
          desc: "To guarantee genuine institutional innovation rather than cheap shortcuts, the sandbox seals the three classic AI exploits directly in engine physics: omniscient state peeking, instant gold/grain teleportation, and passive diplomatic puppets.",
          facts: [
            { k: "3-Tier", v: "Exact / noisy (<=3 hex) / UNKNOWN" },
            { k: "35% / 55%", v: "Enemy raid chance & loot loss" },
            { k: "max(1,⌊(d+4)/5⌋)", v: "Physical convoy travel turns" },
            { k: "Live", v: "Rule-driven Khitan intervention" }
          ],
          sourceTag: "Sandbox Boundary Contracts",
          fileTag: "world_layer.py + mcp_gateway.py",
          bullets: [
            "Fog of War: deep enemy cities return UNKNOWN and log INTEL_BLIND friction instead of leaking truth",
            "Physical Grain Convoys: economy_allocate_funds spawns moving hex caravans; half of raided loot goes to enemy",
            "Rule-Driven Khitan Court: accepts tribute & aid pleas using real gold and favorability math",
            "Strict accounting conservation audited across 81 automated tests with 0 invariant violations"
          ]
        }
      ]
    },

    zh: {
      doc_title: "PlayEvolve — 世界侧递归自改进：从非结构化知识编译 $0/回合 可玩世界",
      pop_btn: "六步路线图",
      pop_head: "PlayEvolve · 从学术到市场",
      pop_sub: "六阶段演进蓝图",
      nav_play: "直玩 3D 网页版",

      hero_kicker: "世界侧递归自改进（World-Side RSI）· 四大异构可玩世界 · $0/回合 零后端实机",
      hero_l1: "别让大模型接管世界。",
      hero_l2: "让它自进化世界法则。",
      hero_sub:
        "PlayEvolve（原 RuleForge）将 2026 年最炙手可热的递归自改进（RSI）从「进化智能体」彻底翻转至「进化世界本身」：吞吐逾 1,150 万字非结构化典籍编译为确定性沙箱，以对抗多智能体自博弈递归演化守恒且好玩的底层机制，最终零服务器编译交付四款正交可玩游戏（$0/回合 无限并发）。",
      hero_authors: "PlayEvolve 研究团队 · ACL / NeurIPS 技术专著与四世界公开实机矩阵",
      hero_affil:
        "4 大正交品类（3D SLG · 卡牌 · 零战斗水利 · 复式海贸）· 1,500 保留种子 + 135 局实机（0 报错）· 5.6× 原生趣味跃升 · $0/回合 Pyodide WASM",
      b1: "1,150 万字典籍 → 111 张表",
      b2: "世界侧 RSI 规则编译器",
      b3: "500 局 Gate 3 守恒铁闸",
      b4: "$0/回合 WASM + Π_legal BYOK",
      hi1_l: "零服务器 WASM 实机",
      hi1_s: "对比运行时大模型逐回合烧钱",
      hi2_l: "原生机制趣味跃升",
      hi2_s: "0.169 → 0.945 · 双目标 #1 (0.811)",
      hi3_l: "1,500 留出种子零违例",
      hi3_s: "对比去 Gate 3 (E3c): 54–986 违例",
      hi4_l: "4 款异构世界现已直玩",
      hi4_s: "1,150 万字原典 → 111 张 SQLite 表",
      res_shock: "资本市场与学术冲击",
      res_proof: "四品类硬核实证",
      res_ledger: "全量核验账本",
      res_map: "Harness 1:1 映射",
      res_sandbox: "千万字沙盘",
      res_demo: "启动 3D 显德 954",
      res_aegis: "试玩封神 2.0",
      res_hydro: "试玩安澜水城",
      res_port: "试玩刺桐海账",
      res_crowd: "参与众包评测",

      sw_k: "一二级市场估值重塑 × 学术界范式震荡",
      sw_h: "一套编译器，同时改写游戏经济学与 AI 范式",
      sw_p:
        "第一代 AI 游戏与视频世界模型把昂贵推理锁死在运行时循环里——玩家越活跃算力亏损越大，且局内漏洞与幻觉横生。PlayEvolve 将大模型智能严格前移至编译期，一边打穿 2,000 亿美元互动娱乐产业的毛利困局，一边把学术界 RSI 浪潮从智能体侧翻转至世界侧。",
      sw_tab_both: "双重视角总览",
      sw_tab_mkt: "全球一二级市场（$0/回合 单位经济学）",
      sw_tab_acad: "国际 AI 学术界（世界侧 RSI 范式）",

      mkt_badge: "一二级市场重估逻辑 · $0/回合 单位经济学拐点",
      mkt_h: "彻底终结运行时大模型游戏的「负毛利魔咒」",
      mkt_p:
        "传统 3A 游戏动辄砸入 5,000 万至 3 亿美元、历时 3–5 年手工平衡；而第一代运行时 AI 游戏/世界模型每回合都在烧 GPU/API 变动成本——用户规模越大反而越亏钱。PlayEvolve 仅需极低的一次性编译算力（单品类 34 万–91 万 Flash Token），即产出 0.55–0.99 MB 确定性 WebAssembly 成品，边际推理成本彻底归零（$0/回合），让 AI 原生游戏重获近 100% 软件级高毛利。",
      ec_dau: "日活跃玩家规模（DAU）",
      ec_turns: "单玩家日均回合数",
      ec_cost: "运行时大模型单回合成本*",
      ec_r1: "第一代运行时 LLM / 世界模型",
      ec_r1_s: "每回合变动 GPU / API 算力消耗",
      ec_r2: "PlayEvolve 编译型 WASM 引擎",
      ec_r2_s: "0.55–0.99 MB 纯静态客户端 · 一次编译终身运行",
      ec_note: "*运行时成本为行业测算基准假设；PlayEvolve 实测浏览器 Pyodide WASM 运行时推理成本严格为 $0/回合（一次性编译仅耗 34.5 万–90.8 万 Flash Token/款）。",
      mt1_k: "一级市场 · AI 原生工作室",
      mt1_h: "把软件级高毛利还给 AI 游戏",
      mt1_p: "彻底消除按回合计费的推理 COGS，移除一线机构对 AI 原生游戏最大的单位经济学顾虑——从 1 万到 1,000 万 DAU 零算力雪崩。",
      mt2_k: "二级市场 · 头部大厂与 IP 资产盘活",
      mt2_h: "沉睡百万字 IP 典籍 → 多品类可玩世界",
      mt2_p: "把小说、史料与世界观设定集在数日内编译为多品类实机，并用 500 种子上线前守恒铁闸提前消灭经济崩盘与刷分外挂（51.4%→0.2%，53.8%→30.8%）。",
      mt3_k: "产业外溢 · 政企政策与金融清算数字孪生",
      mt3_h: "超越娱乐：可审计的多智能体仿真内核",
      mt3_p: "完全同一套纯标准库内核已跑通零战斗流域水文（安澜水城）与复式记账海贸清算（刺桐海账），直接外溢至供应链、流域治理与金融风控沙箱。",

      acad_badge: "国际 AI / NLP 学术界 · 翻转递归自改进（RSI）",
      acad_h: "从 Agent-Side RSI 到 World-Side RSI：四条路线的正面对决",
      acad_p:
        "2026 年主流 RSI 研究（Dream-RSI、RSI-Env、EnvHarness）只在固定或玩具环境里迭代智能体策略；生成式世界模型（EvoWorld、EvolvingWorld）把大模型留在运行时而缺乏守恒与反作弊保证。PlayEvolve 开辟「世界侧 RSI」：让受认知帷幕约束的对抗智能体直接递归进化世界法则与沙箱 Schema 本身。",
      pt_c0: "核心维度",
      pt_c1: "传统手工引擎 / PCG",
      pt_c2: "运行时 LLM / 视频世界模型",
      pt_c3: "智能体侧 RSI（2026 主流）",
      pt_c4: "PlayEvolve（世界侧 RSI · 本文）",
      pt_r1_0: "究竟在进化什么？",
      pt_r1_1: "上线即锁死，动作菜单静态不变",
      pt_r1_2: "瞬态像素流 / 自由漂移文本",
      pt_r1_3: "智能体策略、Prompt 或玩具题库",
      pt_r1_4: "确定性世界法则（MechanicSpec v2）+ 沙箱原语 Schema（M1–M3）",
      pt_r2_0: "知识吞吐规模",
      pt_r2_1: "手工拍滑条，难消化千万字文献",
      pt_r2_2: "受限于上下文，高幻觉漂移",
      pt_r2_3: "合成代码库/题库，缺真实领域语料",
      pt_r2_4: "4 部真实文献 1,150 万字+ → 111 张可溯源审计 SQLite 表",
      pt_r3_0: "守恒与防作弊铁闸",
      pt_r3_1: "硬编码，面对新组合漏洞脆弱",
      pt_r3_2: "失效：局内写小作文作弊、账目崩坏",
      pt_r3_3: "缺世界级守恒门控，易发奖励作弊",
      pt_r3_4: "500 种子 Gate 3 铁闸：1,500 种子 0 违例（去铁闸 E3c 爆 54–986 违例）",
      pt_r4_0: "反换皮与趣味优化",
      pt_r4_1: "依赖 3–5 年昂贵人工打磨",
      pt_r4_2: "新鲜感迅速退化为逻辑崩坏",
      pt_r4_3: "不评估（仅看智能体跑分）",
      pt_r4_4: "双向 SandboxFeedback + 5 维趣味评委（5.6× 趣味跃升）",
      pt_r5_0: "运行成本与复现性",
      pt_r5_1: "$0/回合，确定性复现",
      pt_r5_2: "逐回合昂贵 GPU/API，无法逐位复现",
      pt_r5_3: "仅训练闭环，无公开可玩成品",
      pt_r5_4: "$0/回合 Pyodide WASM · 逐位可复现 · Π_legal 防作弊 BYOK",

      ab1_h: "1. 跨品类因果铁证：撤掉 Gate 3 守恒铁闸必遭灾难性失控",
      ab1_p: "在三个正交非 SLG 拓扑上，跳过 Gate 3（E3c）均以品类特有的方式彻底崩盘：安澜水城爆出 986 次守恒违例、封神 2.0 爆出 54 次违例且 OTK 居高不下（50.6%）、刺桐海账套利漏洞直接飙至 100.0%；而 PlayEvolve 1,500 留出种子全量 0 违例。",
      ab2_h: "2. 只求安全只会炼出无聊换皮——双向沙箱回馈解锁 5.6× 趣味跃升",
      ab2_p: "封神 v1 仅靠惩罚封顶虽安全但 5 维趣味仅 0.169。引入双向 SandboxFeedbackProposal（M1 空中夺宝 / M2 八卦合牌 / M3 大阵阵门）后，综合趣味暴涨 5.6× 至 0.9452 并斩获双目标第一（0.8110），而不安全的 B0/B1/E3c 双目标直接清零。",
      ab3_h: "3. 离线质量多样性（QD）遭遇严重的代理指标 Goodhart 失效",
      ab3_p: "在安澜水城中，纯离线 B2b-TelemetryEvoQD 过拟合 MC 代理指标，仍放任 27.4% 囤水套利并把真实大模型 MPB 恶化至 0.694（比基线还差）；而对抗自博弈（PlayEvolve）将套利彻底压至 0.2%（257→1，McNemar p=0.0）。",
      ab4_h: "4. 0.0000 模拟漂移的视觉解耦与 100% 浏览器现场复验",
      ab4_p: "Stage 3 Visual Foundry 让每款游戏拥有独立于官网的品类原生美术（暗墨鎏金、青绿水文、明代海图、宋画 3D），500 种子重跑漂移严格为 0.0000，任何审稿人与投资人打开网页即可现场检验。",

      cg_k: "实机即证 · 拒绝 PPT 空气项目",
      cg_h: "四大异构世界，此刻浏览器直玩",
      cg_p:
        "不必只信论文表格：点击下方任意一款实机游戏，均可锁定同一随机种子一键切换「基线 M0 vs 自进化 M*」、查阅 111 张考据图谱并现场点击红队漏洞探针（全程 $0/回合）。",
      wd1_k: "品类 3 · 封神 2.0 肉鸽卡牌",
      wd1_h: "封神·玄墨秘匣 2.0",
      wd1_s: "OTK 53.8%→30.8% (p=0.0) · 趣味 5.6× (0.945) · 双目标 #1 (0.811) · 0 违例 (E3c: 54v)",
      wd2_k: "品类 2 · 零战斗连续水利",
      wd2_h: "安澜水城 · 治水舆图",
      wd2_s: "囤水套利 51.4%→0.2% (p=0.0) · 崩盘 36.2%→30.4% · +0 钮 · 0 违例 (E3c: 986v)",
      wd3_k: "品类 4 · 复式海贸清算",
      wd3_h: "市舶司 · 刺桐海账",
      wd3_s: "崩盘 40.8%→26.0% · 走私 56.4%→27.2% (E3c: 100%!) · R3 自动收口 · 0 违例",
      wd4_k: "品类 1 · 3D 历史大战略",
      wd4_h: "显德 954（3D SLG）",
      wd4_s: "千万字史料 → 64 表 · R10 自足率 98.08% · T-702 33.6%→2.2% · R10 0.0% 破产",
      wd_play: "立即直玩 ↗",
      wd_spec: "详览",
      cx1_h: "三品类留出种子漏洞压降对照（每域 N=500 留出种子）",
      cx1_s: "PlayEvolve 在水利、卡牌、海贸三域全面压降漏洞且保持 0 违例；撤掉 Gate 3（E3c）则触发 986 违例、54 违例或 100.0% 漏洞爆炸。",
      cx2_h: "安全 + 5 维趣味双目标跃升（封神 v1 → v2，N=120）",
      cx2_s: "双向 SandboxFeedback 使趣味暴涨 5.6×（0.169→0.945）；硬安全护栏将越界/违例方法（B0/B1/E3c）双目标清零，PlayEvolve 夺得第一（0.811）。",
      tbl_cross_h: "表 1 · 三品类全自动因果对照总表（1,500 留出 MC 种子 + 135 局真实大模型对局 · glm-5.3-flash · 0 报错）",
      tbl_xiande_h: "表 2 · 旗舰先导（《显德 954》10 轮半自动演化与 500 种子守恒压测账本）",

      sec_comic: "五幕手绘，看懂双支柱核心思想",
      hint_scroll: "继续向下滚动 ↓",
      stages: [
        {
          cap: '支柱一：研读<span class="teal">千万字史料</span>，1:1 复刻确定性沙盘',
          sub: "传统游戏开发几乎不可能靠人力通读上千万字正史典籍建模沙箱。我们用 ZCode 对《资治通鉴》《新旧五代史》《辽史》《宋史》做 A/B/C 交叉考据，直接编译出 64 张 SQLite 世界图谱表与 48×34 六角格沙盘。"
        },
        {
          cap: '把 <span class="teal">Agent Harness</span> 每一层 1:1 定制进游戏',
          sub: "把单一 AGENTS.md / CLAUDE.md 拆成 5–7 个利益冲突的 954 年断代历史人格，经 mcp_gateway 做三层战争迷雾与 422 自愈校验，配合无状态 ActorLedger 备忘实现 88% 峰值缓存与 5.5–9× 提速。"
        },
        {
          cap: '用真实压迫，逼出 <span class="red">0-AP 摩擦奏疏</span>',
          sub: "在 v0.1 刻意不给「殿前简阅」却保留 33% 虚籍空饷与骄将吃空饷，君主陷入真实两难并零剧透提交 0-AP 结构化提案——锚定真实痛点、不可逆代价与对手反制，且本局永不生效（0.0% 讨外挂作弊率）。"
        },
        {
          cap: '500 局守恒铁闸，拦住<span class="red">表象下的隐蔽崩盘</span>',
          sub: "即便胜率偏移仅 0.4%，离线 500 局蒙特卡洛仍提前抓出了 R03（11.4%）与 T-702（33.6%）的隐蔽破产雷区，强制写入 25,000 国库留底红线，把正式引擎欠饷率压至 0.4%（0 账目违例）。"
        },
        {
          cap: 'PlayEvolve：<span class="teal">编译一次，零成本畅玩永远</span>',
          sub: "活过铁闸的新制编译进纯标准库 Python，跨越四大品类打包为零服务器 Pyodide WASM 网页实机（$0/回合）——零后端算力烧钱、零局内幻觉，可选经合法投影 Π_legal 护航的个人 API 外壳。"
        }
      ],

      sec_map_k: "系统架构 · 与标准 Agent Harness 一对一映射",
      sec_map_h: "把游戏研发，做成 Agent Harness 分层定制",
      sec_map_p:
        "RuleForge 把 Claude Code / Codex / OpenHands 等标准 Agent Harness 的 8 层组件 1:1 映射到游戏工程——沿用 6 层成熟可靠底座，只对「多角色冲突人格」与「离线工具编译闭环」做两处核心范式改造。点击左侧任意一行查看源码对照：",
      f_all: "全部 8 层映射",
      f_direct: "6 层直映复用",
      f_mut: "★ 2 处核心范式改造",
      ins_std: "标准 Agent Harness 组件",
      ins_game: "RuleForge 1:1 对应模块",
      ins_why: "核心改造与架构差异",

      fp_k: "强制四阶段游戏锻造流水线",
      fp_h: "Stage 0 风格与技术栈定调 → Visual Foundry 美术与特效交付",
      fp_p: "4 款完全不同品类的 RuleForge 实机游戏——3D 大战略（显德九五四）、2D 肉鸽卡牌（封神·玄墨秘匣）、零战斗水利沙箱（安澜水城）与复式海贸清算（市舶司·刺桐海账）——共享同一套四阶段锁定流水线与 0.0000 数值漂移隔离。",
      fp0_h: "美术风格 × 技术栈锁定",
      fp0_p: "建模前按品类锁定风格圣经（宋画青绿 3D · 明宣工笔 · 宋明青绿舆图 · 明代针路海图）与纯静态 WASM 运行时。",
      fp1_h: "支柱一 · 1:1 原典沙盘",
      fp1_p: "将千万字史料、百回封神与汉籍水利海贸原典编译为 64 / 16 / 15 / 16 张可审计 SQLite 图谱，硬帷幕隔离幕后信息。",
      fp2_h: "支柱二 · 编译期规则进化",
      fp2_p: "跨 4 大品类由多智能体提交 0-AP 摩擦奏疏，仅编译活过 500 局 Gate 3 守恒铁闸的确定性法则。",
      fp3_h: "Stage 3 视觉工坊与静态交付",
      fp3_p: "经 src/ruleforge_art/ 产出 0.23–0.42 MB/款工笔 WebP 或 3D GLB，接入 Canvas 2D 粒子与 Web Audio 音效，$0/回合直达 CDN。",

      sec_p1_k: "支柱一 · 千万字史料驱动的 1:1 沙箱建模",
      sec_p1_h: "千万字原典史料，1:1 复刻五代沙盘",
      sec_p1_p:
        "告别手工拍脑袋写「税率 +10%、民心 -5」的传统做法——我们用 ZCode 驱动跨典籍考据流水线，将上千万字原典直接编译为可审计的 64 表 SQLite 世界图谱与 1,632 格确定性六角格沙盘。",
      c_trad_tag: "传统大战略游戏研发",
      c_trad_h: "手工抽象滑条，难以消化千万字史料",
      c_trad_p:
        "有限策划人力无法把三大货币区、46 条河决旱蝗年表、12 宗兵变原型与实体粮道劫掠严密耦合进沙箱，历史往往退化为浮于表面的事件文案。",
      c_ours_tag: "RuleForge × ZCode 史料建模 Harness",
      c_ours_h: "多维 1:1 历史沙箱建模",
      c_ours_p:
        "跨《资治通鉴》《新旧五代史》《辽史》《宋史》交叉核验并标注 A/B/C 史料置信度，沉淀 185 战略节点、359 条连通边、68 位君主、46 条灾变与 41 支实兵军团，严格截断于 954 年 2 月。",

      sec_tel_k: "支柱二 · 编译期玩法自进化实测",
      sec_tel_h: "10 轮真机演化与 500 局守恒压测",
      sec_tel_p:
        "以下每根柱子均由磁盘日志（logs/harness_rounds/）与正式引擎 500 局压测（src/theater/）脚本核算生成；鼠标悬停任意柱体可查看该轮原始明细。",
      kpi1_l: "千万字史料沉淀为 64 张表",
      kpi2_l: "R10 规则自足率（20 个动词）",
      kpi3_l: "2.5 万红线铁闸压降欠饷率",
      kpi4_l: "32.58 MB 零服务器实机成本",
      c1_h: "四阶段课程升压下的锯齿缺口收敛曲线",
      lg_1: "新压迫解封（缺口冲高）",
      lg_2: "编译吸收后收敛",
      c1_s:
        "每次放开新维度历史压迫，危机缺口率（%）瞬间冲高暴露真实痛点，编译吸收后迅速跌回 2% 以下（R08 已剔除 32 次 SSL 异常唤醒）。",
      c2_h: "500 局守恒铁闸对照（后周欠饷率）",
      c2_s:
        "后周 500 局期末欠饷 ≥ 3 回合占比：R03（胜率仅差 0.4% 却藏着 11.4% 欠饷风险）与 T-702（无红线打爆至 33.6%）证明守恒铁闸不可或缺。",
      c3_h: "9 项编译新制 · 500 局累计触发 24,945 次",
      c3_s:
        "FULL_WORLD 全维压迫触发占比（%）：7 项主力制度稳定在 9.1%–25.0%，2 项藩镇应急阀兜底（1.8% / 0.4%）；其中 5 项实现 0 新增界面按钮。",

      sec_show_k: "涌现对称反制 × 实机 3D 沙盘",
      sec_show_h: "从危机痛点到对称反制，已实装 3D 可玩",
      sec_show_p:
        "在 954 年时间帷幕严密封锁后世史书的前提下，真实稀缺与内部武将对抗自发逼出了 5 项显德真史制度——每一项都绑定不可逆代价与对手反制，且全部编译落地到浏览器直玩的宋画青绿 3D 沙盘中。",
      l1_h: "虚籍空饷 → 殿前简阅 ⇄ 骄将反扑",
      l2_h: "钱荒隐田 → 检田赈流 ⇄ 豪右民怨",
      l3_h: "商路断绝 → 开官榷场 ⇄ 25% 敌骑袭毁",
      l4_h: "藩镇护商 ⇄ 御史台凭铁证按劾",
      g1_h: "1. 编译落地的宋画青绿 3D 大战略沙盘",
      g1_p:
        "全部 9 项自进化制度 100% 编译进纯标准库权威引擎与宋画青绿 3D 地图（32 座史实城池、11 处雄关、7 处渡口、41 支实兵军团），无需任何 GPU 服务器即可运行。",
      g2_h: "2. 宏观法度与六角格野战围城无缝咬合",
      g2_p:
        "宏观治国与微观战区实打实联动：先通过殿前简阅挤干虚籍稳住军饷，前线精锐才能配重炮、架浮桥、持久围城而不触发欠饷哗变。",
      g3_h: "3. 零服务器网页直玩 + 合法投影 BYOK 外交",
      rt1_h: "纯静态 HTML + WASM",
      rt1_p:
        "完整的 Python 权威规则内核直接在浏览器内置 Pyodide v0.27.4 Web Worker 中本地跑通（约 5.8 秒开玩，无限并发 $0/回合）。",
      rt2_h: "BYOK 外交绝不能作弊",
      rt2_p:
        "玩家选填个人智谱 / DeepSeek / OpenAI Key（仅存本地 localStorage）开启枢密军师与列国传书，全部经合法投影 P_legal(u_LLM) 校验。",
      rt3_h: "6 步实战新手引导",
      rt3_p:
        "内置宋代宣纸手账风 6 步指挥官引导，打开链接即可直接参与公开双盲 v0.1 vs v1.0.1 玩家众包评测（协议 E8）。",
      cta_play: "立刻打开 3D 网页实机 ↗",
      cta_ledger: "查看完整实测账本",
      ag_kicker: "跨品类泛化实证 · 第二款可玩游戏 · 封神 2.0（乙式暗金风）",
      ag_h: "4. 封神 2.0 · 阐截斗法 (AegisDeck) — 原典机制肉鸽卡牌（3 分钟快闪）",
      ag_tag: "PG #23910 百回 624,177 字 → 16 表图谱（113 条 A/B/C 考据）· 500 留出种子：OTK 53.8%→30.8% (p=0.0) · 崩盘 41.8%→39.8% · 趣味 0.169→0.945（5.6×）· 双目标 0.811 #1 · +0 按钮 · 0 违例（E3c：54 违例）",
      ag_p: "封神 1.0 只是换皮的卡牌游戏，PlayEvolve（v2）把它彻底「去皮」：从原著提炼三个结构性机制——落宝夺宝（「只落法宝，不落兵器」）、八卦炉合祭炼宝（8 个典籍五行配方）、十绝阵场地与可指定的 Boss 大阵阵门——并通过 SandboxFeedbackProposal 反向改写沙箱本身。Ours-Auto-4R 随后在「安全 + 趣味」双目标下演化出零按钮法则：500 留出种子 OTK 漏洞 53.8%→30.8%（McNemar p=0.0；种子 #61012 由 11 张压至 7 张）、崩盘 41.8%→39.8%、综合趣味 0.169→0.945（5.6×）且 0 违例；而跳过 Gate 3 的消融 E3c 触发 54 次 I1–I6 违例。",
      ag_n1_h: "落宝夺宝 · 天际法宝争夺",
      ag_n1_p: "敌方祭起混元珍珠伞、定海珠、混元金斗悬于天际；落宝金钱可将其夺为一次性神牌——而兵器按原著必然落空。",
      ag_n2_h: "八卦炉 · 合祭炼宝",
      ag_n2_p: "任选两张手牌，依 8 个五行配方炼成新牌（风火燎原、哪吒三头六臂、炼劫成丹……），牌堆严格守恒（I1）并实时预览。",
      ag_n3_h: "大阵阵门 + 安全/趣味检视器",
      ag_n3_p: "击碎可指定的 Boss 剑门以瓦解 75% 阵盾；抽屉内可查看安全与趣味指标、原著考据与 Π_legal BYOK 军师。",
      cta_aegis: "立刻试玩《封神 2.0》3 分钟快闪 ↗",
      hy_kicker: "跨品类泛化实证 · 第三款零战斗水利沙箱（风格 H1）",
      hy_h: "5. 安澜水城·治水舆图 (HydroPolis) — 零战斗连续水流守恒沙箱",
      hy_tag: "汉籍四库 80 卷 71.4 万字 → 15 表图谱 · 500 留出种子：囤水套利 51.4%→0.2% (p<1e-70) · 崩盘 36.2%→30.4% · +0 按钮 · 0 违例（E3c 暴雷 986 违例）",
      hy_p: "证明 RuleForge 完全超越战斗类游戏：直接解析 80 卷 714,357 字宋明水利原典（《河防通议》《河防一览》《农政全书》），构建 15 表连续水量守恒流图沙箱（ΔV_in − ΔV_out = ΔS）。全自动演化零新增按钮编译出 3 项常驻水政律，将豪右囤水套利从 51.4% 彻底压至 0.2%（257→1, p=0.0）、崩盘率从 36.2% 降至 30.4% 且 0 违例；跳过 Gate 3 的消融 E3c 直接爆出 986 次守恒违例！",
      hy_n1_h: "71 万字水利原典图谱",
      hy_n1_p: "抽取四库全书 80 卷分水堰、淤沙航道、堤防抢险、汛期调度与旱季水权条陈，落盘 15 张外键规范表并严密执行认知帷幕。",
      hy_n2_h: "3 项零按钮常驻水政律",
      hy_n2_p: "演化出《蓄水池配额没收令》（严格水量转移守恒）、《汛前例行疏浚法令》（自付库银满足 I6 无免费午餐）与《水柜转售费封顶法》。",
      hy_n3_h: "同种子 #63149 · M0/M* 对照",
      hy_n3_p: "支持 6 季快闪与 12 季完整模式，一键切换 M0/M* 跑实时豪右囤水红队探针、查阅 80 卷原典考据与本机 Π_legal BYOK 河督。",
      cta_hydro: "立刻试玩《安澜水城》治水舆图 ↗",
      pl_kicker: "跨品类泛化实证 · 第四款复式海贸清算沙箱（风格 P1）",
      pl_h: "6. 市舶司·刺桐海账 (PortLedger) — 多智能体复式海贸清算沙箱",
      pl_tag: "汉籍海路 17 卷 16.9 万字 → 16 表图谱 · 500 留出种子：违约崩盘 40.8%→26.0% · 走私套利 56.4%→27.2%（E3c 飙至 100.0%！）· NFO 0.676→0.755 · 0 违例",
      pl_p: "证明 RuleForge 同样驾驭封闭复式账本经济博弈：解析 17 卷 169,559 字宋明海贸原典（《诸蕃志》《岛夷志略》《东西洋考》），构建五港复式银库清算引擎（ΣΔCash ≤ 0 零自印银两）。Ours-Auto-4R 第 3 轮即收敛收口，涌现「启航前防备（固船/投保）」与「清关印花律」，将崩盘率压降 14.8pp、走私套利压降 29.2pp 并大幅拉升技巧天花板（0.559→0.637）；而跳过 Gate 3 的 E3c 套利漏洞反飙至 100.0%！",
      pl_n1_h: "17 万字南洋针路图谱",
      pl_n1_p: "1:1 落地刺桐泉州、琉球那霸、占城新州、满剌加、忽鲁谟斯五港物价、四类守恒货物、冬夏信风与市舶抽分至 16 张 SQLite 表。",
      pl_n2_h: "海险防备 + 清关印花律",
      pl_n2_p: "涌现新指令「加固船体 / 投保海险」与常驻「清关印花律」，全程死守 10,000 两系统总银本复式借贷平衡（0 违例）。",
      pl_n3_h: "同种子 #62001 · M0/M* 对照",
      pl_n3_p: "驾驶明代福船畅玩 4 季快闪或 10 季完整航程，锁定种子 #62001 实测走私红队探针、查 17 卷海路原典并支持 BYOK 掌柜。",
      cta_port: "立刻试玩《市舶司·刺桐海账》↗",

      sec_res_k: "全量原始证据 · 严禁未实测数据",
      sec_res_h: "全部实测账本",
      tbl_toggle: "点击展开 / 收起完整实测数据总表",
      tbl_foot:
        "所有演化指标由 logs/harness_rounds/ 原始 JSON 脚本核算（已剔除断网作废的 R09；R08 按扣除 32 次 SSL 异常后的 237 次有效唤醒计）。系统优化：启用 reasoning_effort='low' 将单步耗时从 92–164s 压至 15–20s（提速 5.5–9×），前缀缓存从 19.56% 升至 38.03%（峰值 88%）。",

      sec_road_k: "公开研究计划 · 9.15/10 三方盲审协议",
      sec_road_h: "开源 Benchmark 与六阶段演进路线",
      sec_road_p:
        "这个极简手绘主页是我们「学术立旗 → 众包试玩 → NeurIPS 顶会 → 跨基模 StrategyArena → 世界编译引擎创业」的第一步。6 轮零上下文三方盲审打磨的实验协议（9.15/10，0 阻断硬伤）已冻结就绪。",
      r1_tag: "阶段 01 · 已上线",
      r1_h: "RuleForge 官网与实机 3D 沙盘",
      r1_p:
        "公开手绘 Harness 1:1 映射台、64 表 954 年世界图谱、10 轮真机数据与 32.58 MB 零服务器 WebGL2 + Pyodide 实机版。",
      r1_s: "已交付 · 64 表图谱 · 81/81 单测全绿",
      r2_tag: "阶段 02–03 · arXiv 与众包",
      r2_h: "因果消融与双盲众包试玩",
      r2_p:
        "发布 arXiv 论文，补齐 MechanicSpec v2 等 Token 基线（B1-BestOfN、B2b-TelemetryEvoQD）、4 级反背诵检验（E5a）与网页双盲试玩（E8）。",
      r2_s: "实验协议：9.15/10 · 0 阻断硬伤",
      r3_tag: "阶段 04–06 · NeurIPS 与创业",
      r3_h: "StrategyArena 与世界编译 SDK",
      r3_p:
        "面向国内外基模厂商（GLM、DeepSeek、Gemini、Claude、GPT）开放制度发现与反套利（EGTA）评测榜单，并沉淀商用 World Compiler SDK。",
      r3_s: "目标：NeurIPS / CoG · 跨基模榜单",

      col_h: "欢迎试玩实机、加入众包双盲评测或共建跨基模 Benchmark",
      col_p:
        "现公开招募策略玩家参与双盲 v0.1 vs v1.0.1 对战评测（E8）、开源 Harness/DSL 贡献者与基模厂商评测合作伙伴。",
      btn_collab: "复制合作 / 众包联络模板",

      closing_html:
        '告别烧钱且易作弊的运行时大模型裁判。把 <span class="teal">递归自改进（RSI）</span> 从智能体翻转至世界本身——让对抗自博弈在编译期<span class="red">撞碎</span>一切漏洞，把<span class="teal">零成本畅玩永远</span>的可玩世界编译出来。',
      sec_cite: "引用",
      btn_cite: "复制 BibTeX 引用",
      copied: "已复制 ✓",
      foot: "PlayEvolve（原 RuleForge）· 世界侧递归自改进 · GitHub Pages 纯静态公开发布版",

      roadmap_items: [
        { num: "01", color: "#0f766e", title: "RuleForge 手绘官网与 3D 沙盘", pill: "当前所在", pillCls: "live", desc: "Harness 1:1 映射台、64 表 954 史料图谱、10 轮真机数据与 32.58 MB 零服务器实机版。", href: "#top", current: true },
        { num: "02", color: "#b47422", title: "arXiv 论文预印本与开源代码", pill: "下一步", pillCls: "next", desc: "开源 MechanicSpec v2 DSL、P1–P7 零泄露评测 Harness 与完整因果消融脚本。", href: "#harness-map" },
        { num: "03", color: "#2c528c", title: "公开双盲众包试玩场（E8）", desc: "浏览器直接开玩，采集真实玩家对 v0.1 骨架 vs v1.0.1 自进化规则的盲评偏好与标注。", href: "#showcase" },
        { num: "04", color: "#0f766e", title: "NeurIPS / IEEE CoG 顶会投稿", desc: "执行 9.15 分盲审实验协议：等 Token 公平基线、4 级反背诵检验与 EGTA 反套利。", href: "#roadmap" },
        { num: "05", color: "#b47422", title: "StrategyArena 跨基模评测榜单", desc: "面向国内外基模团队（GLM、DeepSeek、Gemini、Claude、GPT）开放世界生成与制度发现基准。", href: "#roadmap" },
        { num: "06", color: "#c83b31", title: "World Compiler SDK 与引擎创业", desc: "面向游戏工作室、政策仿真与基模评测的商用编译期世界引擎与定制化 Harness 平台。", href: "#roadmap" }
      ],

      layers: [
        {
          idx: "01", type: "direct",
          stdShort: "外部执行 / 评测沙箱", stdSub: "Docker 沙箱 + 单元测试集",
          gameShort: "T-601 战区沙盘 + world_layer.py", gameSub: "48×34 六角格 · 可热升规则开关",
          file: "src/theater/ + src/harness/world_layer.py",
          title: "可安全升级规则的确定性演化沙箱（Evo Env）",
          stdFull: "Docker 容器沙箱 + 固定单元测试集",
          gameFull: "48×34 六角格战区引擎 + 宏观 world_layer.py",
          body: "把传统 Agent 沙箱一对一映射为 1,632 格高保真历史战区，覆盖行军补给、实体粮道车队、围城攻防、天时气候与月度财务守恒结算。",
          diff: "传统编程沙箱物理规则固定不动；我们的演化环境在轮间通过 enabled_edicts 开关安全升级新玩法，不破坏底层确定性内核。",
          metrics: ["48×34 六角格", "纯程序 1.5s/局", "enabled_edicts 开关"]
        },
        {
          idx: "02", type: "mutation",
          stdShort: "AGENTS.md / CLAUDE.md", stdSub: "SOUL.md · 单一系统提示词",
          gameShort: "多角色 954 年断代历史人格档案", gameSub: "5–7 位利益冲突的独立主体",
          file: "data/era_954_grounding.json",
          title: "★ 核心改造 1：利益冲突的多角色断代 AGENTS.md",
          stdFull: "单一协作式 AGENTS.md / CLAUDE.md / SOUL.md 设定文件",
          gameFull: "分角色断代史料档案 + 正则时间帷幕 assert_chronological_veil()",
          body: "柴荣、刘崇、李璟以及后周内部侍卫亲军骄将、昭义重镇节度使，各自持有一份独立的「AGENTS.md」，由 ZCode 整理的公元 954 年 2 月前亲历记忆、朝局隐患与性格弱点动态拼装。",
          diff: "把单一 AGENTS.md 拆成彼此博弈的利益集团，环境内部就能自发长出持续对抗压力；加载前正则守卫彻底封锁 954 年 3 月之后的史书剧透。",
          metrics: ["严格截断 954-02", "5–7 个利益冲突角色", "0% 历史剧透"]
        },
        {
          idx: "03", type: "direct",
          stdShort: "工具层与权限边界", stdSub: "Tools / MCP Server",
          gameShort: "mcp_gateway.py 角色权限路由", gameSub: "分权菜单 · 战争迷雾 · 422 校验",
          file: "src/harness/mcp_gateway.py",
          title: "按角色分权与防穿帮的 MCP 网关",
          stdFull: "MCP Server 工具注册表与权限控制层",
          gameFull: "mcp_gateway.py（君主 12 动词 vs 武将集团 4 动词）",
          body: "按角色动态分发不同权限的工具菜单（所有业务工具严格 ≤ 4 个标量参数，直接对应客户端按钮），执行前强制三层战争迷雾过滤、行动点与参数校验。",
          diff: "越权或填错参数一律原样返回中文 422 报错喂回模型自愈，既不崩盘又彻底堵死跨国偷看信息的后门。",
          metrics: ["≤ 4 标量参数/按钮", "三层战争迷雾", "中文 422 自愈报错"]
        },
        {
          idx: "04", type: "direct",
          stdShort: "执行循环", stdSub: "Agent Loop / Tool-Calling",
          gameShort: "agent_loop.py（~190 行轻量受限循环）", gameSub: "并发指令 · 422 自愈 · 步数封顶",
          file: "src/harness/agent_loop.py",
          title: "极简受限单回合工具循环",
          stdFull: "开放式 ReAct 工具调用循环",
          gameFull: "君主 ≤ 4 步 / 武将 ≤ 3 步的受限并发工具循环",
          body: "开局拉取迷雾过滤后的紧凑简报，鼓励单步并发下达多项政经军令；遇 422 规则拦截直接在剩余步数内修正，最后以 finish_turn(memo) 优雅退出。",
          diff: "修复深度思考在 4096 token 处截断后启用 reasoning_effort='low'，单步耗时从 92–164s 压至 15–20s（提速 5.5–9×）。",
          metrics: ["~190 行极简内核", "提速 5.5–9×", "单次唤醒 15–20s"]
        },
        {
          idx: "05", type: "direct",
          stdShort: "记忆与上下文压缩", stdSub: "MEMORY.md / Compaction",
          gameShort: "ActorLedger + 无状态唤醒", gameSub: "≤ 200 字备忘 · 前缀缓存峰值 88%",
          file: "logs/harness_rounds/*/ledger_<actor>.json",
          title: "零额外开销的 ActorLedger 与高缓存命中",
          stdFull: "滚雪球式长对话历史 + 定期摘要压缩",
          gameFull: "无状态唤醒 + 最近 5 条自写 finish_turn(memo) 备忘",
          body: "不把 18–24 回合完整对话滚雪球往下拼；每回合结束在 finish_turn 顺手写一句 ≤ 200 字战略备忘，下次唤醒只带稳定人格前缀 + 最近 5 条备忘 + 当回合简报。",
          diff: "零额外摘要开销且前缀高度稳定，使前缀缓存命中率从第 1 轮 19.56% 逐轮升至 38.03%（单次最高 88%）。",
          metrics: ["≤ 200 字/条备忘", "均值 38.03% 缓存", "单次峰值 88% 命中"]
        },
        {
          idx: "06", type: "direct",
          stdShort: "调度器与多 Agent 编排", stdSub: "Scheduler / Orchestrator",
          gameShort: "程序快环 + 大模型慢环混合调度器", gameSub: "常规走规则 · 危急叫模型 · 3 线程",
          file: "src/harness/orchestrator.py",
          title: "常规走规则、危急叫模型的事件驱动编排",
          stdFull: "每个环境 Tick 都全量调用大模型推理",
          gameFull: "T-601 确定性快环（1.5s/局）+ 危机/季会慢环唤醒",
          body: "常规行军、补给刷新与围城推进由底层确定性 AI 零成本推进；仅在即时危机（抗命、战损 >15%、粮道被劫）或带 2 回合冷却的持续危机时唤醒慢环。",
          diff: "把昂贵推理算力聚焦到宏观治国与外交抉择，避免在寻路微操上空烧 Token，并支持 3 线程并发跑 3 局独立沙盘。",
          metrics: ["平静回合 0 模型成本", "持续危机 2 回合冷却", "3 线程并发沙盘"]
        },
        {
          idx: "07", type: "direct",
          stdShort: "执行轨迹与可观测性", stdSub: "Trajectory Logs / Telemetry",
          gameShort: "traces.jsonl / macro_events / summary", gameSub: "全链路可溯源回合账本",
          file: "logs/harness_rounds/round_*/",
          title: "全量落盘与可编程审计的可观测层",
          stdFull: "Agent 执行轨迹日志与耗时统计",
          gameFull: "traces.jsonl · macro_events.json · round_summary.json",
          body: "全量记录每次唤醒原因、工具调用序列、422 自愈次数、输入/思考/缓存命中 Token、耗时，以及每条合规或被拒的提案。",
          diff: "保证主页上每一项指标都能溯源至磁盘原始回合日志，并诚实标注网络异常（如 R08 的 32 次 SSL 报错）。",
          metrics: ["30 局完整落盘", "2,813 万 Token 账本", "100% 脚本核验"]
        },
        {
          idx: "08", type: "mutation",
          stdShort: "自进化反馈与验收门禁", stdSub: "Verifier / Benchmark CI",
          gameShort: "0-AP 提案 + 四道离线编译器 + MC 铁闸", gameSub: "把环境缺陷编译为新工具",
          file: "src/harness/compiler.py + policy_sandbox.py",
          title: "★ 核心改造 2：编译新环境工具的离线守恒闭环",
          stdFull: "只让 Agent 迭代修改自身 Prompt 或策略代码的 Verifier 环路",
          gameFull: "0-AP 提案通道 + 四道把关编译器 + 500 局蒙特卡洛守恒铁闸",
          body: "传统自进化只改「怎么玩得更强」；RuleForge 反转闭环：局内开放 0 AP、本局永不生效的缺陷工单通道，轮间由编译器按跨局共现、按钮克制预算（≤28，优先 0 新增按钮枚举扩充）与 500 局蒙特卡洛验算，把共现痛点编译为新的环境工具，并生成 MCP_SCHEMA_CHANGELOG。",
          diff: "配合 1 分钟人类《新制入典审批表》把关趣味性，实现 0.0% 讨外挂作弊率，并提前抓出胜率表象下的隐蔽破产风险（11.4% / 33.6% → 0.4%）。",
          metrics: ["0 AP · 0.0% 作弊", "500 局守恒铁闸", "1 分钟人类准奏表"]
        }
      ],

      atlas: [
        {
          id: "geo", tab: "01 · 地理关隘",
          title: "185 个战略节点、11 处雄关与 48×34 六角格战区",
          desc: "ZCode 从历史地理典籍中完整抽出五代十国交通与州府拓扑，将 33 个宏观大区、50 个藩镇军额、185 座州府关津、359 条连通路线、太行八陉与黄河渡口直接落到 1,632 格可执行六角格战区中。",
          facts: [
            { k: "185 / 359", v: "战略节点与交通边拓扑" },
            { k: "48 × 34", v: "1,632 格 odd-r 战区六角格" },
            { k: "32 · 11 · 7", v: "史实城池、雄关与黄河渡口" },
            { k: "50 / 51", v: "藩镇军额与山川地形折线" }
          ],
          sourceTag: "A 级历史地理考据",
          fileTag: "wudai_world_atlas.sqlite",
          bullets: [
            "数据库实体表：nodes (185)、edges (359)、circuits (50)、capitals (23)、terrain_features (51)",
            "精准建模太行八陉（虎牢关、井陉、昭义防线）与汴州—寿州江淮水陆枢纽",
            "无损多尺度收缩器（multiscale_reducer.py）打通 185 节点全国图谱与 48×34 显德战区",
            "沙盘与原典细微出入（海州、邓州归属）在 sandbox_vs_history 中逐条透明标注"
          ]
        },
        {
          id: "climate", tab: "02 · 气候河患",
          title: "46 条 907–979 年史实河决、旱蝗与水患压力源",
          desc: "基于 907–979 年黄河决溢与气候灾害年表编译 46 条参数化灾变模板——涵盖黄河决口、江淮大旱、蝗灾、人工决河与寒潮，实时联动存粮损耗、流民涌现与霖雨冲毁浮桥。",
          facts: [
            { k: "46 条", v: "907–979 史实灾变模板" },
            { k: "93 处", v: "灾变—州府节点空间绑定" },
            { k: "100%", v: "按（类型, 区域, 年份）确定性可达" },
            { k: "实时耦合", v: "霖雨冲毁浮桥并滞缓行军" }
          ],
          sourceTag: "907–979 气候灾害年表",
          fileTag: "B_environment_climate.md",
          bullets: [
            "数据库实体表：environment_events (46)、environment_event_nodes (93)",
            "还原显德元年真实痛点：塞八口之决（黄河决口抢修）与南唐江淮大旱籴米",
            "灾损直接转化为流民与粮荒危机事件，自然倒逼君主长出检田赈流与开仓出粜制度",
            "水利奇观与常平仓建设按确定性公式减免灾损，杜绝黑箱数值跳变"
          ]
        },
        {
          id: "econ", tab: "03 · 货币专卖",
          title: "三大货币分区、8 项国家专卖与 10 条跨国商道",
          desc: "十世纪中国分裂为铜钱钱荒的中原、铁铅币盛行的南方与边地互市区。图谱完整编码 3 大货币区、14 类战略物产、8 项盐铁茶麹专卖制度与 10 条跨国商道，并实装战时封锁与榷场对赌机制。",
          facts: [
            { k: "3 大币区", v: "铜钱区、铁铅币区、边地互市" },
            { k: "8 / 14", v: "盐茶铁专卖政策与战略物产" },
            { k: "10 / 79", v: "跨国商路干线与 79 段路径" },
            { k: "95 处", v: "物产—州府历史产地分布" }
          ],
          sourceTag: "《旧五代史·食货志》考据",
          fileTag: "E_economy_monetary.md",
          bullets: [
            "数据库实体表：currency_zones (3)、monopoly_policies (8)、resources (14)、trade_routes (10)",
            "锚定《旧五代史》卷146 食货志与《通鉴》卷290–291（盐麹法、罢营田、听蜀境通商）",
            "战争切断盐马商路后，逼出「开官榷场（25% 遭敌骑袭毁）」与「0 按钮以粮易钱」制度",
            "严守编年精度：显德元年二月后蜀尚未铸铁钱（始于二年冬），故 954 截面严谨归入铜钱区"
          ]
        },
        {
          id: "mil", tab: "04 · 军制虚籍",
          title: "32 类兵种、12 宗史实兵变原型与动态空饷吸血",
          desc: "从五代十国 12 宗真实牙兵/禁军哗变案例抽取触发机制，在引擎中严格区分「账面兵额（发饷口径）」与「实有精锐（作战口径）」，让 33% 虚籍空饷与骄将吃空饷（PAD_ROSTER）成为活体治理死结。",
          facts: [
            { k: "41 军团", v: "显德元年有名有姓实兵建制" },
            { k: "32 兵种", v: "禁军、契丹铁骑、重械与水师" },
            { k: "12 宗", v: "五代牙兵/禁军哗变史实案例" },
            { k: "33% 虚籍", v: "后周开局逐月吸血财政黑洞" }
          ],
          sourceTag: "军制与兵变史实核查表",
          fileTag: "F_military_tech_institutions.md",
          bullets: [
            "数据库实体表：units (32)、force_profiles (19)、mutiny_cases (12)、khitan_incursions (15)",
            "实兵与账面双轨守恒：简阅汰弱只能挤干虚籍省饷，绝不凭空变出额外战力",
            "无铁证硬砍大将立刻触发哗变，一味砸钱赐帛则养出骄横且引他镇嫉妒",
            "前线攻城重械（抛石机）与架设浮桥高度依赖后方财政与实体粮道不断链"
          ]
        },
        {
          id: "court", tab: "05 · 政权帷幕",
          title: "20 政权、68 位君主与 28 项后台锁定的制度原型库",
          desc: "系统核验 907–979 年全部 20 个政权、68 位君主与 14 项宏观量化不变量。显德元年截面中，era_954_grounding.json 严格执行前后台隔离：仅 954 年 2 月前史实进入简报，28 项后世制度锁死于后台审计库。",
          facts: [
            { k: "20 / 68", v: "五代十国全期政权与君主" },
            { k: "28 项", v: "后台制度宪法库（永不剧透）" },
            { k: "107 项", v: "历史事件原型与 66 个钩子" },
            { k: "A / B / C", v: "逐条原典卷次与置信分级" }
          ],
          sourceTag: "幕前认知 / 幕后审计隔离",
          fileTag: "era_954_grounding.json",
          bullets: [
            "幕前可见（SOVEREIGN_BRIEF）：君主档案、本国朝堂藩镇、经济底盘、外交关系（他国仅见公开面）",
            "幕后锁定（BACKEND_AUDIT_ONLY）：28 项制度原型与《通鉴》《辽史》《新旧五代史》逐条出处",
            "引入后周内部两大独立武将集团，让国内政治从单机滑条升级为鲜活的多智能体博弈",
            "零剧透硬证：第 1 轮在完全屏蔽史书的前提下，3 局 11 次独立重发现 pol_central_army_review"
          ]
        },
        {
          id: "physics", tab: "06 · 反作弊边界",
          title: "引擎层三条铁律，彻底堵死大模型绕路捷径",
          desc: "要逼出有含金量的制度玩法，必须在底层沙箱焊死大模型最爱钻的三个空子：全图开挂偷看敌情、钱粮隔空瞬移、以及木头人式的外交背景板。",
          facts: [
            { k: "三层迷雾", v: "己方精确 / 边境3格模糊 / 未知" },
            { k: "35% / 55%", v: "敌骑巡弋劫粮概率与损耗率" },
            { k: "max(1,⌊(d+4)/5⌋)", v: "实体粮道按六角格距离耗时" },
            { k: "即时结算", v: "规则驱动契丹朝廷实时介入" }
          ],
          sourceTag: "沙箱物理与信息边界契约",
          fileTag: "world_layer.py + mcp_gateway.py",
          bullets: [
            "战争迷雾分层情报：查深处敌城直接返回 UNKNOWN 并记入 INTEL_BLIND 痛点，绝不泄露敌军底牌",
            "实体粮道运输：调拨钱粮必须在地图上建立真实在途车队，遭劫掠时一半物资直接落入敌国府库",
            "规则契丹实时博弈：三国献金请援时按实付筹码与好感度当场调度幽云铁骑，合纵连横有真抓手",
            "全链路账目守恒检查：每一贯铜钱与每一石存粮均经 81 项自动化单测把关，0 违例"
          ]
        }
      ]
    }
  };

  let lang = "en";
  let activeStage = -1;
  let swapTimer = null;
  let activeLayerIdx = 1; // Highlight Mutation 1 (AGENTS.md -> 954 Veil) initially to immediately show the key breakthrough!
  let activeFilter = "all";
  let activeAtlasIdx = 0;

  /* ------------------------------------------------------------------------
     1. Relative Live Demo Link Resolution (works identically on GitHub Pages & staged local preview)
     ------------------------------------------------------------------------ */
  function resolveDemoHref() {
    return "./demo/";
  }
  function resolveAegisHref() {
    return "./aegisdeck/";
  }
  document.querySelectorAll("[data-demo-link]").forEach((a) => {
    a.setAttribute("href", resolveDemoHref());
  });
  document.querySelectorAll("[data-aegis-link]").forEach((a) => {
    a.setAttribute("href", resolveAegisHref());
  });

  /* ------------------------------------------------------------------------
     1B. Dual-Shockwave Perspective Switcher & Interactive $0/Turn Unit-Economics Simulator
     ------------------------------------------------------------------------ */
  const shockMarketsEl = document.getElementById("shockMarkets");
  const shockAcademiaEl = document.getElementById("shockAcademia");
  document.querySelectorAll("[data-shock-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-shock-view") || "both";
      document.querySelectorAll("[data-shock-view]").forEach((b) => b.classList.toggle("active", b === btn));
      if (shockMarketsEl) shockMarketsEl.classList.toggle("hidden", view === "academia");
      if (shockAcademiaEl) shockAcademiaEl.classList.toggle("hidden", view === "markets");
    });
  });

  const dauSlider = document.getElementById("dauSlider");
  const turnsSlider = document.getElementById("turnsSlider");
  const costSlider = document.getElementById("costSlider");
  const dauValEl = document.getElementById("dauVal");
  const turnsValEl = document.getElementById("turnsVal");
  const costValEl = document.getElementById("costVal");
  const econBurnAmt = document.getElementById("econBurnAmt");
  const econOursAmt = document.getElementById("econOursAmt");
  const econBarBurn = document.getElementById("econBarBurn");
  const econSavingPill = document.getElementById("econSavingPill");

  function fmtUSD(v) {
    if (v >= 1e9) return "$" + (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return "$" + (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return "$" + (v / 1e3).toFixed(1) + "K";
    return "$" + v.toFixed(0);
  }

  function updateEconCalc() {
    if (!dauSlider || !turnsSlider || !costSlider) return;
    const dau = Math.round(Math.pow(10, parseFloat(dauSlider.value)));
    const turns = parseInt(turnsSlider.value, 10) || 30;
    const costPerTurn = parseFloat(costSlider.value) || 0.02;
    const monthlyBurn = dau * turns * 30 * costPerTurn;
    const yearlySave = monthlyBurn * 12;

    if (dauValEl) dauValEl.textContent = dau.toLocaleString("en-US");
    if (turnsValEl) turnsValEl.textContent = String(turns);
    if (costValEl) costValEl.textContent = "$" + costPerTurn.toFixed(3);
    if (econBurnAmt) {
      econBurnAmt.textContent = fmtUSD(monthlyBurn) + (lang === "zh" ? " / 月" : " / mo");
    }
    if (econOursAmt) {
      econOursAmt.textContent = lang === "zh" ? "$0 / 月（推理）" : "$0 / mo (API)";
    }
    if (econBarBurn) {
      const pct = Math.min(100, Math.max(18, (Math.log10(Math.max(1000, monthlyBurn)) - 3) * 16.5));
      econBarBurn.style.width = pct.toFixed(1) + "%";
    }
    if (econSavingPill) {
      econSavingPill.textContent =
        (lang === "zh" ? "年省推理成本 " : "Saves ") + fmtUSD(yearlySave) + (lang === "zh" ? " / 年" : " / yr");
    }
  }

  [dauSlider, turnsSlider, costSlider].forEach((el) => {
    if (el) el.addEventListener("input", updateEconCalc);
  });

  /* ------------------------------------------------------------------------
     2. Roadmap Popover
     ------------------------------------------------------------------------ */
  const aosWrap = document.getElementById("aosWrap");
  const aosBtn = document.getElementById("aosBtn");
  const aosPanel = document.getElementById("aosPanel");
  const aosList = document.getElementById("aosList");

  function setAos(open) {
    if (!aosWrap || !aosPanel || !aosBtn) return;
    aosWrap.classList.toggle("open", open);
    aosPanel.classList.toggle("open", open);
    aosBtn.setAttribute("aria-expanded", String(open));
  }

  function renderAos() {
    if (!aosList) return;
    aosList.innerHTML = DATA[lang].roadmap_items
      .map(
        (it) => `
      <a class="aos-item ${it.current ? "active" : ""}" href="${it.href}">
        <span class="aos-badge" style="background:${it.color}">${it.num}</span>
        <div>
          <div class="aos-item-title">
            ${it.title}
            ${it.pill ? `<span class="aos-pill ${it.pillCls}">${it.pill}</span>` : ""}
          </div>
          <div class="aos-item-desc">${it.desc}</div>
        </div>
      </a>`
      )
      .join("");
    aosList.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setAos(false)));
  }

  if (aosBtn) {
    aosBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setAos(!aosWrap.classList.contains("open"));
    });
  }
  document.addEventListener("click", (e) => {
    if (aosWrap && !aosWrap.contains(e.target)) setAos(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setAos(false);
  });

  /* ------------------------------------------------------------------------
     3. Scroll-Pinned 5-Stage Hand-Drawn Storyboard (#pin)
     ------------------------------------------------------------------------ */
  const pinEl = document.getElementById("pin");
  const capWrap = document.getElementById("capw");
  const capTitle = document.getElementById("capTitle");
  const capSub = document.getElementById("capSub");
  const hintEl = document.getElementById("scrollHint");
  const stepBtns = Array.from(document.querySelectorAll("#comicSteps button"));
  const stageLayers = [0, 1, 2, 3, 4].map((i) => document.getElementById("stage-" + i));

  function renderStage(idx, immediate) {
    const clamped = Math.max(0, Math.min(4, idx));
    if (clamped === activeStage && !immediate) return;
    activeStage = clamped;

    stageLayers.forEach((layer, i) => {
      if (layer) layer.classList.toggle("on", i === clamped);
    });
    stepBtns.forEach((b, i) => {
      b.classList.toggle("passed", i < clamped);
      b.classList.toggle("active", i === clamped);
      b.setAttribute("aria-current", i === clamped ? "step" : "false");
    });
    if (hintEl) hintEl.classList.toggle("gone", clamped === 4);

    const st = DATA[lang].stages[clamped];
    if (!capWrap || !capTitle || !capSub || !st) return;

    if (immediate) {
      capTitle.innerHTML = st.cap;
      capSub.textContent = st.sub;
      capWrap.classList.remove("swap");
      return;
    }

    capWrap.classList.add("swap");
    if (swapTimer) clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      capTitle.innerHTML = st.cap;
      capSub.textContent = st.sub;
      capWrap.classList.remove("swap");
    }, 140);
  }

  function updateComicFromScroll() {
    if (!pinEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      renderStage(4, true);
      return;
    }
    const rect = pinEl.getBoundingClientRect();
    const scrollable = Math.max(1, pinEl.offsetHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
    renderStage(Math.floor(progress * 5), false);
  }

  let rafPending = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          updateComicFromScroll();
        });
      }
    },
    { passive: true }
  );

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      if (!pinEl) return;
      const top = pinEl.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, pinEl.offsetHeight - window.innerHeight);
      window.scrollTo({ top: top + (idx + 0.35) * (scrollable / 5), behavior: "smooth" });
      renderStage(idx, false);
    });
  });

  /* ------------------------------------------------------------------------
     4. Section A — 1:1 Agent Harness ↔ Game Engine Sketch Mapper
     ------------------------------------------------------------------------ */
  const layerListEl = document.getElementById("layerList");
  const snTag = document.getElementById("snTag");
  const snFile = document.getElementById("snFile");
  const snTitle = document.getElementById("snTitle");
  const snStd = document.getElementById("snStd");
  const snGame = document.getElementById("snGame");
  const snBody = document.getElementById("snBody");
  const snDiff = document.getElementById("snDiff");
  const snChips = document.getElementById("snChips");

  function renderLayerNote(idx) {
    const layers = DATA[lang].layers;
    const item = layers[idx] || layers[0];
    if (!item) return;
    activeLayerIdx = idx;

    if (snTag) {
      snTag.className = "sn-tag " + (item.type === "mutation" ? "mut" : "direct");
      snTag.textContent =
        item.type === "mutation"
          ? lang === "zh"
            ? "★ 核心范式改造"
            : "★ Core Paradigm Mutation"
          : lang === "zh"
            ? "1:1 工程直映"
            : "1:1 Direct Mapping";
    }
    if (snFile) snFile.textContent = item.file;
    if (snTitle) snTitle.textContent = item.title;
    if (snStd) snStd.textContent = item.stdFull;
    if (snGame) snGame.textContent = item.gameFull;
    if (snBody) snBody.textContent = item.body;
    if (snDiff) snDiff.textContent = item.diff;
    if (snChips) snChips.innerHTML = item.metrics.map((m) => `<span>${m}</span>`).join("");

    if (layerListEl) {
      Array.from(layerListEl.children).forEach((btn, i) => {
        btn.classList.toggle("active", i === idx);
        btn.setAttribute("aria-selected", String(i === idx));
      });
    }
  }

  function renderLayerList() {
    if (!layerListEl) return;
    const layers = DATA[lang].layers;
    layerListEl.innerHTML = layers
      .map((it, i) => {
        const isMut = it.type === "mutation";
        const dimmed = activeFilter !== "all" && it.type !== activeFilter;
        return `
          <button
            type="button"
            role="option"
            aria-selected="${i === activeLayerIdx}"
            class="layer-row ${isMut ? "mutation" : ""} ${i === activeLayerIdx ? "active" : ""} ${dimmed ? "dimmed" : ""}"
            data-layer-idx="${i}"
          >
            <span class="lr-num">${it.idx}</span>
            <span class="lr-col">
              <strong>${it.stdShort}</strong>
              <span>${it.stdSub}</span>
            </span>
            <span class="lr-arr" aria-hidden="true">↔</span>
            <span class="lr-col">
              <strong>${it.gameShort}</strong>
              <span>${it.gameSub}</span>
            </span>
          </button>`;
      })
      .join("");

    layerListEl.querySelectorAll("[data-layer-idx]").forEach((btn) => {
      btn.addEventListener("click", () => renderLayerNote(Number(btn.getAttribute("data-layer-idx"))));
    });
    renderLayerNote(activeLayerIdx);
  }

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      const layers = DATA[lang].layers;
      if (activeFilter !== "all" && layers[activeLayerIdx].type !== activeFilter) {
        const first = layers.findIndex((l) => l.type === activeFilter);
        if (first >= 0) activeLayerIdx = first;
      }
      renderLayerList();
    });
  });

  /* ------------------------------------------------------------------------
     5. Section B — 6-Dimension Historical Atlas Explorer
     ------------------------------------------------------------------------ */
  const atlasTabsEl = document.getElementById("atlasTabs");
  const atlasTitle = document.getElementById("atlasTitle");
  const atlasDesc = document.getElementById("atlasDesc");
  const atlasStats = document.getElementById("atlasStats");
  const atlasSourceTag = document.getElementById("atlasSourceTag");
  const atlasFileTag = document.getElementById("atlasFileTag");
  const atlasBullets = document.getElementById("atlasBullets");

  function renderAtlasSheet(idx) {
    const items = DATA[lang].atlas;
    const it = items[idx] || items[0];
    if (!it) return;
    activeAtlasIdx = idx;

    if (atlasTitle) atlasTitle.textContent = it.title;
    if (atlasDesc) atlasDesc.textContent = it.desc;
    if (atlasStats) {
      atlasStats.innerHTML = it.facts
        .map((f) => `<div class="as-item"><strong>${f.k}</strong><span>${f.v}</span></div>`)
        .join("");
    }
    if (atlasSourceTag) atlasSourceTag.textContent = it.sourceTag;
    if (atlasFileTag) atlasFileTag.textContent = it.fileTag;
    if (atlasBullets) atlasBullets.innerHTML = it.bullets.map((b) => `<li>${b}</li>`).join("");

    if (atlasTabsEl) {
      Array.from(atlasTabsEl.children).forEach((b, i) => {
        b.classList.toggle("active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
      });
    }
  }

  function renderAtlasTabs() {
    if (!atlasTabsEl) return;
    atlasTabsEl.innerHTML = DATA[lang].atlas
      .map(
        (it, i) =>
          `<button type="button" role="tab" aria-selected="${i === activeAtlasIdx}" class="atlas-tab ${i === activeAtlasIdx ? "active" : ""}" data-atlas-idx="${i}">${it.tab}</button>`
      )
      .join("");
    atlasTabsEl.querySelectorAll("[data-atlas-idx]").forEach((btn) => {
      btn.addEventListener("click", () => renderAtlasSheet(Number(btn.getAttribute("data-atlas-idx"))));
    });
    renderAtlasSheet(activeAtlasIdx);
  }

  /* ------------------------------------------------------------------------
     6. Scroll-Triggered Hand-Drawn Spring Bar Charts & Clamped Tooltips
     ------------------------------------------------------------------------ */
  const chartSvgs = Array.from(document.querySelectorAll(".chart svg.down"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("down");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    chartSvgs.forEach((svg) => io.observe(svg));
  } else {
    chartSvgs.forEach((svg) => svg.classList.remove("down"));
  }

  const tipEl = document.getElementById("rfTip");
  if (tipEl) {
    document.querySelectorAll("[data-tip-title]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const title = el.getAttribute("data-tip-title") || "";
        const body = el.getAttribute("data-tip-body") || "";
        tipEl.innerHTML = "<strong>" + title + "</strong>" + body;
        tipEl.classList.add("show");
      });
      el.addEventListener("mousemove", (e) => {
        const clampedX = Math.max(150, Math.min(window.innerWidth - 150, e.clientX));
        tipEl.style.left = clampedX + "px";
        tipEl.style.top = e.clientY + "px";
      });
      el.addEventListener("mouseleave", () => tipEl.classList.remove("show"));
    });
  }

  /* ------------------------------------------------------------------------
     7. Copy BibTeX & Collaboration Brief
     ------------------------------------------------------------------------ */
  function wireCopy(btnId, textFn) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const key = btn.getAttribute("data-i18n");
      const text = textFn();
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      btn.textContent = DATA[lang].copied;
      setTimeout(() => {
        btn.textContent = (key && DATA[lang][key]) || "Copy";
      }, 1800);
    });
  }

  wireCopy("copyCiteBtn", () => {
    const pre = document.getElementById("bibtexCode");
    return pre ? pre.textContent.trim() : "";
  });

  wireCopy("copyCollabBtn", () =>
    [
      "[PlayEvolve — Research / Studio / Venture Inquiry]",
      "Track: (1) Academic Benchmark & ACL/NeurIPS Review / (2) Studio IP-to-World Pilot / (3) Primary & Secondary Market Briefing / (4) Double-Blind Crowd Playtest (E8)",
      "Name / Organization: <Your Name / Lab / Fund / Studio>",
      "Notes: Interested in PlayEvolve World-Side RSI & $0/turn Pyodide WASM world compilation."
    ].join("\n")
  );

  /* ------------------------------------------------------------------------
     8. Instant Bilingual EN / 中文 Toggle & Startup Hydration
     ------------------------------------------------------------------------ */
  const langBtn = document.getElementById("langToggle");

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang === "zh" ? "zh" : "en";
    const dict = DATA[lang];

    if (dict.doc_title) document.title = dict.doc_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    if (langBtn) langBtn.textContent = lang === "en" ? "中文" : "EN";

    renderAos();
    renderLayerList();
    renderAtlasTabs();
    renderStage(activeStage < 0 ? 0 : activeStage, true);
    updateEconCalc();
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => applyLang(lang === "en" ? "zh" : "en"));
  }

  applyLang("en");
  updateComicFromScroll();
})();
