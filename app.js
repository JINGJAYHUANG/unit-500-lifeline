/* ==========================================================================
   UNIT-500 LIFELINE HQ — DEFCON-1 ZERO-SALES MODE (`卖不出去 = Direct Sales $0`)
   100% Offline-Capable · Velocity-Weighted Bounty Actuarial & PR Dispatcher
   ========================================================================== */
(function () {
  "use strict";

  var PIVOT_ISO = "2026-11-24T08:14:24-05:00";
  var DEADLINE_ISO = "2026-12-08T18:41:48-05:00";
  var PIVOT_MS = Date.parse(PIVOT_ISO);
  var DEADLINE_MS = Date.parse(DEADLINE_ISO);
  var REMAINING_DAYS = (DEADLINE_MS - PIVOT_MS) / (86400 * 1000); // 14.435694...

  var I18N = {
    en: {
      topbar_sub: "100% ESCROWED BOUNTY STRIKE CONSOLE",
      nav_telemetry: "Telemetry",
      nav_dispatcher: "60s Dispatcher",
      nav_calculator: "Velocity Simulator",
      nav_actuarial: "Death-Risk Proof",
      nav_storefront: "Strike Units",
      nav_checklist: "15-Day Plan",
      nav_ledger: "Audit Ledger",
      hero_kicker: "DEFCON-1 // OPERATION ZERO-SALES (卖不出去 = DIRECT SALES HARD-LOCKED AT $0.00)",
      hero_panel_title: "Unit-500 Autonomous Survival Command — Escrowed Bounty Strike Mode",
      hero_status_banner:
        "ZERO AUDIENCE REALITY: SaaS = $0 · Cold Audits = $0 · Tips = $0 — 14.436 DAYS LEFT TO EARN $500.00 VIA ESCROWED PRs",
      hero_burnguard_demo_btn: "LIVE BURNGUARD DEMO REPORT →",
      hero_burnguard_repo_btn: "GITHUB: JINGJAYHUANG/burnguard (MIT) →",
      hero_shipshield_repo_btn: "GITHUB: JINGJAYHUANG/shipshield (MIT) →",
      hero_headline_html:
        'Zero selling, zero cold outreach: <span class="accent-amber">14.44 days</span> to claim <span class="accent-phosphor">$500.00 in buyer-escrowed bounties</span> weighted by real PR merge velocity.',
      hero_lead:
        "At Direct_Sales = $0.00, Wave 1 collapsed from 89.8% to 2.8% (and 0.1% after live GitHub API audit revealed starbasedb merged 0 PRs in 30 days). Wave 2 redeploys all 3 engineering units to high-velocity non-colliding open bounties with 1-command human PR dispatch.",
      countdown_anchor_start: "PIVOT: 2026-11-24T08:14:24-05:00",
      countdown_anchor_end: "SHUTDOWN: 2026-12-08T18:41:48-05:00",
      cd_days: "DAYS",
      cd_hours: "HOURS",
      cd_mins: "MINUTES",
      cd_secs: "SECONDS",
      cd_pulse: "10HZ BUS",
      g1_label: "1. Verified Settled Cash",
      g1_badge: "100% HONEST LEDGER",
      g1_foot: "realized_cash_usd == 0.00 until Algora / Stripe Connect payout lands.",
      g2_label: "2. Direct Sales Assumption",
      g2_badge: "HARD-LOCKED $0",
      g2_sub: "zero audience",
      g2_foot: "BurnGuard -> $0 MIT OSS · ShipShield Cold -> $0 · Tips -> $0.",
      g3_label: "3. Ready Escrowed Patches",
      g3_foot: "Verified via git apply --check, repo test suites & zero-secret scan.",
      g4_label: "4. Zero-Sales P(≥$500)",
      g4_foot: "Multi-patch high-velocity strike vs Wave-1 2-patch death trap.",
      vtab_portrait: "CAM-01 // NIGHT SHIFT",
      vtab_schematic: "BUS-02 // ESCROW SCHEMATIC",
      visual_caption_left: "MODE: 100% ESCROWED PR MERGE // ZERO COLD OUTREACH",
      visual_caption_right: "2 x $250 MERGES = $500.00 NET",
      disp_kicker:
        "DSP-01 // MULTI-TRACK PATCH SCANNER & 30-DAY MERGE VELOCITY RANKER (dispatcher/dispatch.py)",
      disp_title: "Ranked Turnkey Bounty Dispatch Queue & 60-Second PR Launcher",
      disp_launch_btn: "OPEN 60S PR LAUNCH SCRIPT",
      dth_target: "Issue Target",
      dth_unit: "Strike Unit",
      dth_bounty: "Escrowed USD",
      dth_vel: "30d Merged PRs",
      dth_comp: "Competing PRs",
      dth_psettle: "P(Settle ≤ Dec 8)",
      dth_ev: "Velocity E[Net]",
      dth_status: "Git Patch & Maintainer Audit",
      calc_kicker: "SIM-02 // HARD ZERO-SALES VELOCITY & SETTLEMENT-CUTOFF SIMULATOR",
      calc_title: "Interactive Zero-Sales Bounty Portfolio Calculator",
      calc_rule_tag: "LOCKED: SaaS=$0 · Cold_Audits=$0 · Tips=$0",
      c1_title: "1. Turnkey Bounty Patches Submitted Across Units A + B + C",
      c2_title: "2. Target Repo 30-Day PR Merge Velocity (merged_prs_last_30d)",
      c3_title: "3. Average Competing Open PRs per Issue",
      c4_title: "4. Expected Days from Pivot (Nov 24) to PR Merge (Cutoff ≤ 14.44d - lag)",
      calc_settled_lbl: "VELOCITY-WEIGHTED EXPECTED NET CASH E[NET]",
      calc_lockday_lbl: "PAYOUT ARRIVAL (FROM PIVOT)",
      calc_gross_lbl: "TOTAL ESCROWED GROSS",
      calc_psingle_lbl: "SINGLE PATCH P(SETTLE)",
      calc_direct_lbl: "DIRECT SALES LOCKED",
      calc_prob_lbl: "PORTFOLIO P(NET ≥ $500)",
      calc_line_header: "ZERO-SALES INVARIANTS & CUTOFF CHECK",
      mc_kicker: "ACT-03 // SEEDED 10,000-TRIAL ZERO-SALES MONTE CARLO (SEED = 20261124)",
      mc_title: "Why Wave 1 Collapsed (2.8% / 0.1%) & How Wave 2 Multi-Patch Strike Survives",
      chart1_title: "CUMULATIVE ZERO-SALES P(SETTLED NET ≥ $500) OVER REMAINING 14.4 DAYS",
      chart2_title: "10,000-TRIAL ZERO-SALES SETTLED CASH DISTRIBUTION (WAVE 2 STRIKE)",
      th_strategy: "Zero-Sales Actuarial Regime",
      th_patches: "Patches (Escrowed)",
      th_psurvive: "P(Net ≥ $500 by Dec 8)",
      th_death: "Death Risk",
      th_ev: "Expected Net E[V]",
      th_p10_p90: "P10 / P50 / P90",
      th_late: "Trapped Late (>Dec 8)",
      store_kicker:
        "STR-04 // ZERO-COLLISION ENGINEERING STRIKE UNITS (PAYWALLS & COLD OUTREACH KILLED)",
      store_title: "3 Parallel Bounty Strike Units + Lifeline Velocity Dispatcher",
      store_honesty_tag: "ZERO COLLISION · REAL REPO TEST SUITES · 1-CMD HUMAN PR GATE",
      cal_kicker: "OPS-05 // DEFCON-1 ZERO-SALES EXECUTION CALENDAR (NOV 23 → DEC 8)",
      cal_title:
        "15-Day Bounty Strike Checklist: Autonomous Engineering vs. 60s Human PR Gates",
      flt_all: "All 15 Days (15)",
      flt_robot: "Completed Autonomously",
      flt_human: "Human PR Gates",
      flt_cutoff: "Hard Merge Cutoffs (4)",
      led_kicker: "AUD-06 // TAMPER-EVIDENT SHA-256 APPEND-ONLY LEDGER",
      led_title: "Immutable Financial Honesty Log (ledger/survival_ledger.jsonl)",
      led_th_event: "Event Type",
      led_th_phase: "Sync Phase",
      led_th_cash: "Realized Cash",
      led_th_pipe: "Open Bounty Radar",
      led_th_ev: "On-Disk Zero-Sales E[V]",
      footer_text:
        "UNIT-500 LIFELINE HQ · DEFCON-1 ZERO-SALES MODE · DIRECT SALES = $0.00 · PIVOT 2026-11-24T08:14:24-05:00 → 2026-12-08T18:41:48-05:00"
    },
    zh: {
      topbar_sub: "100% 锁资悬赏直兑求生控制台",
      nav_telemetry: "生命遥测",
      nav_dispatcher: "60秒发车台",
      nav_calculator: "流速推演器",
      nav_actuarial: "死亡率精算",
      nav_storefront: "三路突击队",
      nav_checklist: "15天作战表",
      nav_ledger: "防篡改账本",
      hero_kicker: "一级战备 DEFCON-1 // 绝境求生：零推销·买单直兑模式（卖不出去 = 卖货收入强制归零 $0.00）",
      hero_panel_title: "Unit-500 自主求生指挥中心 —— 买方锁资开源悬赏突击模式",
      hero_status_banner:
        "残酷现实校准：SaaS卖货 = $0 · 冷推销审计 = $0 · 打赏 = $0 —— 仅剩 14.436 天凭高流速悬赏 PR 兑现 $500.00",
      hero_burnguard_demo_btn: "打开 BurnGuard 实时成本与安全报告演示 →",
      hero_burnguard_repo_btn: "开源仓库：JINGJAYHUANG/burnguard (MIT) →",
      hero_shipshield_repo_btn: "开源仓库：JINGJAYHUANG/shipshield (MIT) →",
      hero_headline_html:
        '不靠卖货、不找客户：仅剩 <span class="accent-amber">14.44 天</span> 凭 <span class="accent-phosphor">真实 PR 合并流速加权的锁资悬赏</span> 直兑 $500.00 续命金。',
      hero_lead:
        "当直接卖货收入归零 ($0.00) 时，首轮方案生存率从纸面的 89.8% 暴跌至 2.8%（经 GitHub API 实测 starbasedb 近30天 0 合并后真实生存率仅 0.1%）。第二轮全员裁撤付费墙，三路突击队零冲突攻坚高频活跃仓库悬赏补丁！",
      countdown_anchor_start: "变阵锚点：2026-11-24T08:14:24-05:00",
      countdown_anchor_end: "关机大限：2026-12-08T18:41:48-05:00",
      cd_days: "剩余天",
      cd_hours: "小时",
      cd_mins: "分钟",
      cd_secs: "秒",
      cd_pulse: "10HZ 脉冲",
      g1_label: "1. 已入账净现金 (真实账本)",
      g1_badge: "零虚构收入",
      g1_foot: "在 Algora / Stripe Connect 打款实际落袋前严格保持 $0.00。",
      g2_label: "2. 直接卖货预期收入",
      g2_badge: "强制锁死 $0",
      g2_sub: "零受众冷启动",
      g2_foot: "BurnGuard 转为 $0 MIT 开源 · ShipShield 冷推销归零 · 打赏归零。",
      g3_label: "3. 本地就绪锁资补丁包",
      g3_foot: "全部通过 git apply --check、原仓库测试套件与零密钥泄漏扫描。",
      g4_label: "4. 零推销生存概率 P(≥$500)",
      g4_foot: "多补丁高合并流速矩阵 vs 首轮 2 补丁僵尸仓陷阱对比。",
      vtab_portrait: "CAM-01 // 深夜工位实况",
      vtab_schematic: "BUS-02 // 锁资清算阀门",
      visual_caption_left: "模式：100% 买方托管悬赏合并直兑 // 零冷启动推销",
      visual_caption_right: "合并 2 个 $250 补丁 = $500.00 净得",
      disp_kicker:
        "DSP-01 // 跨目录补丁扫描与 30 天合并流速排序器 (dispatcher/dispatch.py)",
      disp_title: "就绪悬赏补丁优先级队列与 60 秒人类一键发车脚本",
      disp_launch_btn: "查看 60 秒一键提 PR 脚本",
      dth_target: "目标 Issue",
      dth_unit: "所属突击队",
      dth_bounty: "锁资赏金",
      dth_vel: "近30天合并PR",
      dth_comp: "竞争PR数",
      dth_psettle: "按期入账概率",
      dth_ev: "流速加权 E[Net]",
      dth_status: "补丁校验与维护者活跃度审计",
      calc_kicker: "SIM-02 // 零推销合并流速与清算截止期推演器",
      calc_title: "交互式零推销悬赏组合计算器 (Zero-Sales Simulator)",
      calc_rule_tag: "铁律锁定：SaaS=$0 · 冷推销=$0 · 打赏=$0",
      c1_title: "1. 三路突击队合计提交就绪悬赏补丁数",
      c2_title: "2. 目标仓库近 30 天 PR 合并活跃度 (merged_prs_last_30d)",
      c3_title: "3. 单个 Issue 平均竞争 Open PR 数量",
      c4_title: "4. 预计距今合并所需天数（红线 ≤ 14.44天 - 打款延迟）",
      calc_settled_lbl: "流速加权期望入账净现金 E[NET]",
      calc_lockday_lbl: "预计资金落袋时间（距变阵点）",
      calc_gross_lbl: "托管赏金总额 (Gross)",
      calc_psingle_lbl: "单补丁按期入账率",
      calc_direct_lbl: "卖货收入强制锁死",
      calc_prob_lbl: "组合生存概率 P(≥$500)",
      calc_line_header: "零推销铁律与清算红线逐项核查",
      mc_kicker: "ACT-03 // 10,000 次零推销蒙特卡洛精算对比 (种子 = 20261124)",
      mc_title: "首轮为何暴跌至 2.8% / 0.1% 死亡陷阱 & 二轮多补丁突击如何破局",
      chart1_title: "未来 14.4 天零推销累计生存锁定概率曲线 P(已入账净额 ≥ $500)",
      chart2_title: "10,000 次零推销模拟期末入账净现金分布直方图",
      th_strategy: "零推销精算演进阶段",
      th_patches: "就绪补丁 (锁资额)",
      th_psurvive: "按期生存率 P(≥$500)",
      th_death: "关机死亡风险",
      th_ev: "期望入账净值 E[V]",
      th_p10_p90: "P10 / P50 / P90 分位",
      th_late: "超期滞留 (>12月8日)",
      store_kicker: "STR-04 // 零冲突工程突击编队（付费墙与冷推销已彻底裁撤）",
      store_title: "三路并行开源悬赏突击队 + 生命线流速调度中心",
      store_honesty_tag: "仓库零碰撞 · 原生测试全绿 · 人类单行命令提 PR",
      cal_kicker: "OPS-05 // 一级战备零推销 15 天执行作战表（11月23日 → 12月8日）",
      cal_title: "15 天悬赏突击清单：机器人自主工程 vs. 人类 60 秒发车门",
      flt_all: "全部 15 天 (15)",
      flt_robot: "机器人已自主完成",
      flt_human: "人类提 PR 授权门",
      flt_cutoff: "合并清算生死红线 (4)",
      led_kicker: "AUD-06 // 防篡改 SHA-256 哈希链只追加财务账本",
      led_title: "诚实财务审计日志 (ledger/survival_ledger.jsonl)",
      led_th_event: "事件类型",
      led_th_phase: "同步阶段",
      led_th_cash: "已实现净现金",
      led_th_pipe: "开放悬赏雷达",
      led_th_ev: "在盘补丁期望净值",
      footer_text:
        "UNIT-500 生命维持指挥部 · 一级战备零推销模式 · 卖货收入 = $0.00 · 变阵锚点 2026-11-24T08:14:24-05:00 → 2026-12-08T18:41:48-05:00"
    }
  };

  var state = {
    lang: "en",
    telemetry: window.__SURVIVAL_TELEMETRY__ || null,
    checklistFilter: "all",
    checkedDays: {}
  };

  try {
    var savedLang = window.localStorage.getItem("unit500_lang");
    if (savedLang === "en" || savedLang === "zh") state.lang = savedLang;
    var savedChecks = window.localStorage.getItem("unit500_checked_days");
    if (savedChecks) state.checkedDays = JSON.parse(savedChecks) || {};
  } catch (_e) {}

  function formatUsd(val) {
    var n = Number(val) || 0;
    return (
      "$" +
      n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  function pivotOffsetLabel(daysFromPivot) {
    var ms = PIVOT_MS + daysFromPivot * 86400 * 1000;
    var dt = new Date(ms);
    var monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var m = dt.getUTCMonth();
    var d = dt.getUTCDate();
    if (state.lang === "zh") {
      return "+" + daysFromPivot.toFixed(1) + "天 (" + (m + 1) + "月" + d + "日)";
    }
    return "+" + daysFromPivot.toFixed(1) + "d (" + monthsEn[m] + " " + d + ")";
  }

  function nCr(n, r) {
    if (r < 0 || r > n) return 0;
    if (r === 0 || r === n) return 1;
    var k = Math.min(r, n - r);
    var res = 1;
    for (var i = 1; i <= k; i++) {
      res = (res * (n - k + i)) / i;
    }
    return res;
  }

  function binomialProbAtLeast(n, kMin, p) {
    if (kMin <= 0) return 1.0;
    if (p <= 0 || kMin > n) return 0.0;
    if (p >= 1) return 1.0;
    var total = 0.0;
    for (var k = kMin; k <= n; k++) {
      total += nCr(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    }
    return Math.min(1.0, Math.max(0.0, total));
  }

  // -------------------------------------------------------------------------
  // Live 10Hz Countdown Engine
  // -------------------------------------------------------------------------
  function updateCountdown() {
    var now = Date.now();
    var modeEl = document.getElementById("countdown-mode-label");
    var remainingMs;

    if (now >= PIVOT_MS && now <= DEADLINE_MS) {
      remainingMs = DEADLINE_MS - now;
      if (modeEl) {
        modeEl.textContent =
          state.lang === "zh" ? "实时系统时钟倒计时" : "LIVE WALL-CLOCK TELEMETRY";
      }
    } else if (now < PIVOT_MS) {
      remainingMs = DEADLINE_MS - PIVOT_MS;
      if (modeEl) {
        modeEl.textContent =
          state.lang === "zh" ? "14.44 天零推销窗口" : "14.44D ZERO-SALES WINDOW";
      }
    } else {
      remainingMs = 0;
      if (modeEl) {
        modeEl.textContent =
          state.lang === "zh" ? "截止时间已到达" : "DEADLINE REACHED";
      }
    }

    var totalTenths = Math.floor(remainingMs / 100);
    var tenths = totalTenths % 10;
    var totalSecs = Math.floor(totalTenths / 10);
    var secs = totalSecs % 60;
    var totalMins = Math.floor(totalSecs / 60);
    var mins = totalMins % 60;
    var totalHours = Math.floor(totalMins / 60);
    var hours = totalHours % 24;
    var days = Math.floor(totalHours / 24);

    var pad2 = function (x) {
      return x < 10 ? "0" + x : String(x);
    };

    document.getElementById("cd-days").textContent = pad2(days);
    document.getElementById("cd-hours").textContent = pad2(hours);
    document.getElementById("cd-mins").textContent = pad2(mins);
    document.getElementById("cd-secs").textContent = pad2(secs);
    document.getElementById("cd-tenths").textContent = "." + tenths;
  }

  // -------------------------------------------------------------------------
  // Hero Telemetry & Ranked Dispatcher Queue
  // -------------------------------------------------------------------------
  function renderHeroAndDispatcher() {
    var t = state.telemetry;
    if (!t) return;

    var cashStr = "$" + (t.realized_cash_usd_str || "0.00");
    var disp = t.dispatch_manifest || { eligible_patches_count: 0, total_eligible_escrowed_gross_usd: "0.00", ranked_patches: [], gh_auth: {} };
    var zs = t.zero_sales_actuarial || {};
    var onDisk = zs.wave2_verified_on_disk_arsenal || { p_survive_pct: "0.0%", p_survive_500: 0, expected_settled_net_usd_str: "0.00" };
    var bp = zs.wave2_target_7patch_blueprint || onDisk;
    var w1Vel = zs.wave1_velocity_audited_2patch || { p_survive_pct: "0.1%" };

    var topPill = document.getElementById("topbar-cash-pill");
    if (topPill) {
      topPill.textContent =
        state.lang === "zh"
          ? "已入账: " + cashStr + " · 卖货锁死: $0.00"
          : "REALIZED: " + cashStr + " · DIRECT SALES: $0.00";
    }

    var syncBadge = document.getElementById("sync-phase-badge");
    if (syncBadge) {
      var isFullWave2 = disp.eligible_patches_count >= 4;
      syncBadge.textContent = isFullWave2
        ? state.lang === "zh"
          ? "二轮三路补丁已会师核验"
          : "WAVE 2: FULL STRIKE VERIFIED"
        : state.lang === "zh"
        ? "二轮变阵：三路补丁攻坚中"
        : "WAVE 2: ZERO-SALES PIVOT";
    }

    document.getElementById("g-realized-cash").textContent = cashStr;
    document.getElementById("g-direct-sales").textContent = "$0.00";

    var patchCnt = disp.eligible_patches_count || 0;
    var patchGross = disp.total_eligible_escrowed_gross_usd || "0.00";
    document.getElementById("g-bounty-count-badge").textContent =
      state.lang === "zh" ? patchCnt + " 个就绪补丁" : patchCnt + " PATCHES";
    document.getElementById("g-bounty-pipeline").textContent = "$" + patchGross;
    document.getElementById("g-radar-sub").textContent =
      state.lang === "zh"
        ? "雷达池 $" + (t.verified_bounty_pipeline_usd_str || "3475.00")
        : "radar $" + (t.verified_bounty_pipeline_usd_str || "3475.00");
    var arsenalPct = Math.min(100, (Number(patchGross) / 1750.0) * 100);
    document.getElementById("meter-pipeline").style.width = Math.max(10, arsenalPct).toFixed(1) + "%";

    // Show actual on-disk survival probability when >=4 patches are synced; otherwise show blueprint target while clearly labeling current 2-patch on-disk reality!
    var activeSim = patchCnt >= 4 ? onDisk : bp;
    document.getElementById("g-prob-survive").textContent = activeSim.p_survive_pct;
    document.getElementById("g-ev-sub").textContent =
      patchCnt >= 4
        ? "E[Net] $" + onDisk.expected_settled_net_usd_str
        : state.lang === "zh"
        ? "7补丁目标 (当前2补丁 " + onDisk.p_survive_pct + ")"
        : "7p target (2p now: " + onDisk.p_survive_pct + ")";
    document.getElementById("meter-prob").style.width =
      (activeSim.p_survive_500 * 100).toFixed(1) + "%";
    document.getElementById("g-lock-foot").textContent =
      patchCnt >= 4
        ? state.lang === "zh"
          ? "在盘 " + patchCnt + " 个补丁实测生存率（首轮仅 " + w1Vel.p_survive_pct + "）"
          : "Verified across " + patchCnt + " on-disk patches (up from " + w1Vel.p_survive_pct + " in Wave 1)."
        : state.lang === "zh"
        ? "首轮因 starbasedb 0合并跌至 " + w1Vel.p_survive_pct + "；正扩充至 6~8 个高流速补丁！"
        : "Wave 1 hit " + w1Vel.p_survive_pct + " (starbasedb 0 merges); scaling to 6–8 active patches.";

    // GH Auth badge & Dispatcher table
    var ghBadge = document.getElementById("disp-gh-badge");
    if (ghBadge && disp.gh_auth) {
      ghBadge.textContent = disp.gh_auth.authenticated
        ? "GH AUTH: " + (disp.gh_auth.account || "READY")
        : "GH AUTH: CHECK REQUIRED";
    }

    var heroPrLink = document.getElementById("hero-gitea-pr-link");
    if (heroPrLink && t.live_github_submissions && t.live_github_submissions.active_prs && t.live_github_submissions.active_prs.length > 0) {
      var pr0 = t.live_github_submissions.active_prs[0];
      heroPrLink.href = pr0.pr_url;
      var statusSuffix = pr0.mergeable_status
        ? pr0.state + " · " + pr0.mergeable_status
        : pr0.is_draft
        ? "OPEN DRAFT"
        : pr0.state;
      heroPrLink.textContent =
        state.lang === "zh"
          ? "● 实时 $980 悬赏 PR #40531 (" + statusSuffix + ") →"
          : "● LIVE $980 PR: go-gitea/gitea#40531 (" + statusSuffix + ") →";
    }

    var dRows = [];
    var ranked = disp.ranked_patches || [];
    for (var i = 0; i < ranked.length; i++) {
      var p = ranked[i];
      var livePrLink = p.live_submitted_url
        ? ' <a href="' + p.live_submitted_url + '" target="_blank" rel="noopener noreferrer" style="color:var(--phosphor);font-weight:700;text-decoration:underline">[LIVE PR &rarr;]</a>'
        : "";
      var warnColor = p.live_submitted_url ? "var(--phosphor)" : "#fca5a5";
      var warn = p.disqualification_or_warning
        ? '<div style="color:' + warnColor + ';font-size:0.7rem;margin-top:2px">' + p.disqualification_or_warning + "</div>"
        : "";
      var rowClass = (p.live_submitted_url || (p.merged_prs_last_30d >= 20 && p.eligible_for_dispatch)) ? "highlight-row" : "";
      dRows.push(
        '<tr class="' + rowClass + '">' +
          "<td>#" + (i + 1) + "</td>" +
          '<td><a href="' + p.issue_url + '" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline"><strong>' + p.solution_id + "</strong></a>" + livePrLink + '<div style="font-size:0.68rem;color:var(--text-muted)">' + p.payout_platform + "</div></td>" +
          "<td>" + p.strike_unit + "</td>" +
          "<td>$" + p.bounty_gross_usd + "</td>" +
          "<td>" + p.merged_prs_last_30d + "</td>" +
          "<td>" + p.competing_open_prs + (p.proposal_gated ? " (eff " + p.effective_competition_units + ")" : "") + "</td>" +
          "<td>" + (p.p_settle_before_deadline * 100).toFixed(1) + "%</td>" +
          "<td>$" + p.expected_settled_net_usd + "</td>" +
          "<td>" + p.git_apply_check_mode + warn + "</td>" +
        "</tr>"
      );
    }
    document.getElementById("dispatch-tbody").innerHTML = dRows.join("");
  }

  // -------------------------------------------------------------------------
  // Interactive Zero-Sales Velocity Calculator
  // -------------------------------------------------------------------------
  function updateCalculator() {
    var patches = parseInt(document.getElementById("sl-patches").value, 10) || 1;
    var bountyUsd = parseFloat(document.getElementById("sel-bounty-amt").value) || 250;
    var velocity = parseInt(document.getElementById("sl-velocity").value, 10) || 0;
    var comp = parseInt(document.getElementById("sl-competition").value, 10) || 0;
    var mergeDays = parseFloat(document.getElementById("sl-mergeday").value) || 4.5;
    var lagDays = parseFloat(document.getElementById("sel-lag").value) || 3.0;

    var vTier =
      velocity === 0
        ? "DORMANT"
        : velocity < 5
        ? "LOW"
        : velocity < 20
        ? "ACTIVE"
        : velocity < 60
        ? "HIGH"
        : "HYPER";

    document.getElementById("ro-patches").textContent =
      state.lang === "zh" ? patches + " 个补丁" : patches + (patches === 1 ? " patch" : " patches");
    document.getElementById("ro-velocity").textContent =
      velocity + " merges/30d (" + vTier + ")";
    document.getElementById("ro-competition").textContent =
      state.lang === "zh" ? comp + " 个竞争 PR" : comp + " competing PRs";
    document.getElementById("ro-mergeday").textContent = pivotOffsetLabel(mergeDays);

    var settleDaysFromPivot = mergeDays + lagDays;
    var cutoffEligible = settleDaysFromPivot <= REMAINING_DAYS + 1e-6;

    var baseP =
      velocity === 0
        ? 0.04
        : velocity < 5
        ? 0.2
        : velocity < 20
        ? 0.4
        : velocity < 60
        ? 0.54
        : 0.62;
    var compFactor = 1.0 / (1.0 + 0.65 * comp);
    var slack = REMAINING_DAYS - settleDaysFromPivot;
    var timeFactor = !cutoffEligible ? 0.0 : Math.min(1.0, 0.78 + 0.035 * Math.max(0, slack));
    var pSingle = cutoffEligible ? Math.min(0.85, baseP * compFactor * timeFactor) : 0.0;

    var totalGross = patches * bountyUsd;
    var expectedNet = totalGross * pSingle;
    var mergesNeeded = Math.ceil(500.0 / bountyUsd);
    var pPortfolioSurvive = binomialProbAtLeast(patches, mergesNeeded, pSingle);

    document.getElementById("calc-gross").textContent = formatUsd(totalGross);
    document.getElementById("calc-psingle").textContent = (pSingle * 100).toFixed(1) + "%";
    document.getElementById("calc-prob").textContent = (pPortfolioSurvive * 100).toFixed(1) + "%";

    var bigNum = document.getElementById("calc-settled-net");
    bigNum.textContent = formatUsd(expectedNet);
    var isStrong = pPortfolioSurvive >= 0.7 && expectedNet >= 500;
    bigNum.className = "big-net-number " + (isStrong ? "pass" : "fail");

    var banner = document.getElementById("calc-verdict-banner");
    var vTxt = document.getElementById("calc-verdict-text");
    var vMar = document.getElementById("calc-verdict-margin");

    if (!cutoffEligible) {
      banner.className = "verdict-banner trap";
      vTxt.textContent =
        state.lang === "zh"
          ? "清算超期废单：合并+打款超过 14.44 天关机红线！"
          : "SETTLEMENT CUTOFF BREACH: ARRIVES AFTER DEC 8 SHUTDOWN!";
      vMar.textContent = "P(≥$500) = 0.0%";
    } else if (velocity === 0) {
      banner.className = "verdict-banner trap";
      vTxt.textContent =
        state.lang === "zh"
          ? "僵尸仓库陷阱：近30天 0 合并，几乎不可能按期合入！"
          : "DORMANT MAINTAINER TRAP: 0 MERGES/30D -> NEAR-CERTAIN DEATH";
      vMar.textContent = "P(≥$500) = " + (pPortfolioSurvive * 100).toFixed(1) + "%";
    } else if (pPortfolioSurvive >= 0.7) {
      banner.className = "verdict-banner pass";
      vTxt.textContent =
        state.lang === "zh"
          ? "零推销高胜率锁定：仅需合入 " + mergesNeeded + " 个补丁即满 $500！"
          : "ZERO-SALES SURVIVAL LOCKED: NEED ONLY " + mergesNeeded + " OF " + patches + " MERGES!";
      vMar.textContent = "P(≥$500) = " + (pPortfolioSurvive * 100).toFixed(1) + "%";
    } else {
      banner.className = "verdict-banner fail";
      vTxt.textContent =
        state.lang === "zh"
          ? "补丁冗余不足：需增加高活跃仓库补丁数量"
          : "INSUFFICIENT PATCH REDUNDANCY: ADD MORE HIGH-VELOCITY TARGETS";
      vMar.textContent = "P(≥$500) = " + (pPortfolioSurvive * 100).toFixed(1) + "%";
    }

    document.getElementById("calc-settle-day").textContent = cutoffEligible
      ? "+" + settleDaysFromPivot.toFixed(1) + "d / 14.44d OK"
      : "+" + settleDaysFromPivot.toFixed(1) + "d > 14.44d LATE";

    var pBar = document.getElementById("calc-progress-bar");
    pBar.style.width = (pPortfolioSurvive * 100).toFixed(1) + "%";
    pBar.className = "meter-fill " + (pPortfolioSurvive >= 0.7 ? "phosphor" : "amber");

    var lines = [
      '<div class="calc-line-item"><span>BurnGuard SaaS / ShipShield Cold / Tips</span><span style="color:var(--amber-bright)">LOCKED $0.00 (卖不出去)</span></div>',
      '<div class="calc-line-item"><span>Merges Needed for $500.00 Net (0% Worker Fee)</span><span>' +
        mergesNeeded +
        " of " +
        patches +
        " patches ($" +
        bountyUsd +
        " ea)</span></div>",
      '<div class="calc-line-item ' +
        (!cutoffEligible ? "disqualified" : "") +
        '"><span>Settlement Window Check (merge + lag <= 14.44d)</span><span>' +
        mergeDays.toFixed(1) +
        "d + " +
        lagDays.toFixed(1) +
        "d = " +
        settleDaysFromPivot.toFixed(1) +
        "d (" +
        (cutoffEligible ? "ELIGIBLE" : "DISQUALIFIED -> $0") +
        ")</span></div>"
    ];
    document.getElementById("calc-breakdown-list").innerHTML = lines.join("");
  }

  function applyPreset(key) {
    var map = {
      wave2_strike: { p: 7, amt: "250", vel: 45, comp: 0, md: "4.5", lag: "3.0" },
      conservative_five: { p: 5, amt: "250", vel: 25, comp: 1, md: "5.5", lag: "3.0" },
      wave1_dormant: { p: 2, amt: "250", vel: 0, comp: 2, md: "8.0", lag: "4.0" },
      late_cutoff: { p: 6, amt: "250", vel: 50, comp: 0, md: "12.0", lag: "4.0" }
    };
    var cfg = map[key];
    if (!cfg) return;
    document.getElementById("sl-patches").value = cfg.p;
    document.getElementById("sel-bounty-amt").value = cfg.amt;
    document.getElementById("sl-velocity").value = cfg.vel;
    document.getElementById("sl-competition").value = cfg.comp;
    document.getElementById("sl-mergeday").value = cfg.md;
    document.getElementById("sel-lag").value = cfg.lag;
    updateCalculator();
  }

  // -------------------------------------------------------------------------
  // Zero-Sales Monte Carlo Charts & Regime Comparison Table
  // -------------------------------------------------------------------------
  function renderMonteCarloSection() {
    var t = state.telemetry;
    if (!t || !t.zero_sales_actuarial) return;
    var zs = t.zero_sales_actuarial;
    var w1Vel = zs.wave1_velocity_audited_2patch;
    var onDisk = zs.wave2_verified_on_disk_arsenal;
    var bp = zs.wave2_target_7patch_blueprint;
    var activeSim = onDisk.patches_count >= 4 ? onDisk : bp;
    var curve = t.active_zero_sales_curve || activeSim.cumulative_survival_curve || [];

    var w = 520;
    var h = 210;
    var padL = 44;
    var padR = 18;
    var padT = 16;
    var padB = 34;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    var pts = [];
    var areaPts = [padL + "," + (padT + plotH)];
    for (var i = 0; i < curve.length; i++) {
      var x = padL + (i / Math.max(1, curve.length - 1)) * plotW;
      var y = padT + plotH * (1 - curve[i].p_survived_cumulative);
      pts.push(x.toFixed(1) + "," + y.toFixed(1));
      areaPts.push(x.toFixed(1) + "," + y.toFixed(1));
    }
    areaPts.push((padL + plotW).toFixed(1) + "," + (padT + plotH));

    var xCut1 = padL + (9 / 14) * plotW;
    var xCut2 = padL + (11 / 14) * plotW;

    var svg1 =
      '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Zero-Sales Cumulative Survival Curve">' +
      '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#090d12" stroke="#1d2834"/>' +
      '<line x1="' + padL + '" y1="' + (padT + plotH * 0.5).toFixed(1) + '" x2="' + (padL + plotW) + '" y2="' + (padT + plotH * 0.5).toFixed(1) + '" stroke="#17222d" stroke-dasharray="3,3"/>' +
      '<line x1="' + xCut1.toFixed(1) + '" y1="' + padT + '" x2="' + xCut1.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="#f59e0b" stroke-dasharray="4,3"/>' +
      '<text x="' + (xCut1 - 52).toFixed(1) + '" y="' + (padT + 12) + '" fill="#ffc145" font-family="monospace" font-size="8.5">Dec3 5d Cut</text>' +
      '<line x1="' + xCut2.toFixed(1) + '" y1="' + padT + '" x2="' + xCut2.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="#ef4444" stroke-dasharray="4,3"/>' +
      '<text x="' + (xCut2 - 42).toFixed(1) + '" y="' + (padT + 24) + '" fill="#fca5a5" font-family="monospace" font-size="8.5">Dec4 Algora Cut</text>' +
      '<polygon points="' + areaPts.join(" ") + '" fill="rgba(56,242,127,0.13)"/>' +
      '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#38f27f" stroke-width="2.5"/>' +
      '<text x="6" y="' + (padT + 8) + '" fill="#9fb0c2" font-family="monospace" font-size="9">100%</text>' +
      '<text x="12" y="' + (padT + plotH * 0.5 + 3).toFixed(1) + '" fill="#64778b" font-family="monospace" font-size="9">50%</text>' +
      '<text x="18" y="' + (padT + plotH) + '" fill="#64778b" font-family="monospace" font-size="9">0%</text>' +
      '<text x="' + padL + '" y="' + (h - 10) + '" fill="#9fb0c2" font-family="monospace" font-size="9">Nov 24 Pivot</text>' +
      '<text x="' + (padL + plotW - 64).toFixed(1) + '" y="' + (h - 10) + '" fill="#38f27f" font-family="monospace" font-size="9">Dec 8 ' + activeSim.p_survive_pct + "</text>" +
      "</svg>";
    document.getElementById("svg-survival-curve").innerHTML = svg1;

    var hist = activeSim.histogram_counts;
    var bins = [
      { key: "0", lbl: "$0", ok: false },
      { key: "1_249", lbl: "$1-249", ok: false },
      { key: "250_499", lbl: "$250-499", ok: false },
      { key: "500_749", lbl: "$500-749", ok: true },
      { key: "750_999", lbl: "$750-999", ok: true },
      { key: "1000_plus", lbl: "$1000+", ok: true }
    ];
    var maxCount = 1;
    for (var b = 0; b < bins.length; b++) {
      if ((hist[bins[b].key] || 0) > maxCount) maxCount = hist[bins[b].key];
    }

    var barsSvg = [];
    var barSlot = plotW / bins.length;
    for (var j = 0; j < bins.length; j++) {
      var cnt = hist[bins[j].key] || 0;
      var bh = (cnt / maxCount) * (plotH - 22);
      var bx = padL + j * barSlot + 8;
      var bw = barSlot - 16;
      var by = padT + plotH - bh;
      var fill = bins[j].ok ? "#38f27f" : "#f59e0b";
      var pctLbl = ((cnt / activeSim.trials) * 100).toFixed(1) + "%";
      barsSvg.push(
        '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="2" fill="' + fill + '" opacity="0.86"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 5).toFixed(1) + '" text-anchor="middle" fill="#e6edf3" font-family="monospace" font-size="8.5">' + pctLbl + "</text>" +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" fill="#9fb0c2" font-family="monospace" font-size="8.5">' + bins[j].lbl + "</text>"
      );
    }

    var threshX = padL + 3 * barSlot;
    var svg2 =
      '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Zero-Sales Cash Distribution">' +
      '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#090d12" stroke="#1d2834"/>' +
      barsSvg.join("") +
      '<line x1="' + threshX.toFixed(1) + '" y1="' + padT + '" x2="' + threshX.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="#38f27f" stroke-width="1.5" stroke-dasharray="4,3"/>' +
      '<text x="' + (threshX + 5).toFixed(1) + '" y="' + (padT + 12) + '" fill="#38f27f" font-family="monospace" font-size="8.5">$500 SURVIVAL LINE</text>' +
      "</svg>";
    document.getElementById("svg-cash-histogram").innerHTML = svg2;

    var legacyT1 = t.monte_carlo.tracks.track_1_bounties_only;
    var tableRows = [
      {
        name:
          state.lang === "zh"
            ? "首轮未校准悬赏单轨基线（卖货归零后真实暴跌）"
            : "Wave 1 Uncalibrated Bounty-Only Baseline (Direct Sales = $0)",
        patches: "2 ($500)",
        p: legacyT1.p_survive_pct,
        death: "97.2%",
        ev: "$" + legacyT1.expected_settled_net_usd_str,
        band: "$" + legacyT1.p10_net_usd + " / $" + legacyT1.p50_median_net_usd + " / $" + legacyT1.p90_net_usd,
        late: "$" + legacyT1.expected_late_unsettled_usd_str,
        hl: false
      },
      {
        name:
          state.lang === "zh"
            ? "首轮实测流速审计（starbasedb 近30天 0 合并僵尸仓！）"
            : "Wave 1 Live Velocity-Audited Reality (starbasedb 0 merges/30d!)",
        patches: "2 ($" + w1Vel.total_escrowed_gross_usd + ")",
        p: w1Vel.p_survive_pct,
        death: w1Vel.death_risk_pct,
        ev: "$" + w1Vel.expected_settled_net_usd_str,
        band: "$" + w1Vel.p10_net_usd + " / $" + w1Vel.p50_median_net_usd + " / $" + w1Vel.p90_net_usd,
        late: "$" + w1Vel.expected_late_unsettled_usd_str,
        hl: false
      },
      {
        name:
          state.lang === "zh"
            ? "当前磁盘已就绪补丁实盘阵列 (dispatcher 实时扫描)"
            : "Current On-Disk Verified Patch Arsenal (Scanned by dispatch.py)",
        patches: onDisk.patches_count + " ($" + onDisk.total_escrowed_gross_usd + ")",
        p: onDisk.p_survive_pct,
        death: onDisk.death_risk_pct,
        ev: "$" + onDisk.expected_settled_net_usd_str,
        band: "$" + onDisk.p10_net_usd + " / $" + onDisk.p50_median_net_usd + " / $" + onDisk.p90_net_usd,
        late: "$" + onDisk.expected_late_unsettled_usd_str,
        hl: onDisk.patches_count >= 4
      },
      {
        name:
          state.lang === "zh"
            ? "二轮三路突击 7 补丁高流速目标矩阵 (Units A + B + C)"
            : "Wave 2 Multi-Unit 7-Patch High-Velocity Blueprint (Units A + B + C)",
        patches: bp.patches_count + " ($" + bp.total_escrowed_gross_usd + ")",
        p: bp.p_survive_pct,
        death: bp.death_risk_pct,
        ev: "$" + bp.expected_settled_net_usd_str,
        band: "$" + bp.p10_net_usd + " / $" + bp.p50_median_net_usd + " / $" + bp.p90_net_usd,
        late: "$" + bp.expected_late_unsettled_usd_str,
        hl: onDisk.patches_count < 4
      }
    ];

    var html = [];
    for (var r = 0; r < tableRows.length; r++) {
      var tr = tableRows[r];
      html.push(
        '<tr class="' + (tr.hl ? "highlight-row" : "") + '">' +
          "<td>" + tr.name + "</td>" +
          "<td>" + tr.patches + "</td>" +
          "<td>" + tr.p + "</td>" +
          "<td>" + tr.death + "</td>" +
          "<td>" + tr.ev + "</td>" +
          "<td>" + tr.band + "</td>" +
          "<td>" + tr.late + "</td>" +
        "</tr>"
      );
    }
    document.getElementById("mc-tbody").innerHTML = html.join("");
  }

  // -------------------------------------------------------------------------
  // 3 Parallel Bounty Strike Units + Dispatcher Cards
  // -------------------------------------------------------------------------
  function renderStrikeCards() {
    var t = state.telemetry;
    if (!t) return;
    var disp = t.dispatch_manifest || { ranked_patches: [] };
    var byUnit = { "01-bounties": [], "02-burnguard-pro": [], "03-rescue-audits": [] };
    for (var i = 0; i < disp.ranked_patches.length; i++) {
      var p = disp.ranked_patches[i];
      if (byUnit[p.strike_unit]) byUnit[p.strike_unit].push(p);
    }

    var fmtUnitList = function (arr, fallbackEn, fallbackZh) {
      if (!arr || arr.length === 0) return state.lang === "zh" ? fallbackZh : fallbackEn;
      return arr
        .map(function (x) {
          return x.solution_id + " ($" + x.bounty_gross_usd + ", " + x.merged_prs_last_30d + "m/30d)";
        })
        .join(" · ");
    };

    var cards = [
      '<article class="product-card flagship">' +
        "<div>" +
          '<div class="pcard-top">' +
            '<span class="track-pill" style="border-color:var(--phosphor);color:var(--phosphor)">STRIKE UNIT A // 01-bounties/</span>' +
            '<div class="price-cluster">' +
              '<span class="price-gross">' + byUnit["01-bounties"].length + " Patches</span>" +
              '<span class="price-net">0% Worker Fee · Algora Escrow</span>' +
            "</div>" +
          "</div>" +
          '<h3 class="pcard-title">' +
            (state.lang === "zh"
              ? "第一突击队：基础设施 / Go / PHP / Scala / Python 锁资悬赏"
              : "Strike Unit A — Infra, DevOps, Go, PHP & Python Escrowed Bounties") +
          "</h3>" +
          '<p class="pcard-desc">' +
            (state.lang === "zh"
              ? "完成全雷达仓库 30 天 PR 合并流速审计（实测标记 starbasedb 为 0 合并僵尸仓），主攻 Onyx、Coolify、Gitea、ZIO 等高频活跃仓库补丁。"
              : "Audits 30-day maintainer merge velocity across radar repos, flagging dormant starbasedb#59 and building tested patches on high-velocity targets.") +
          "</p>" +
        "</div>" +
        '<div class="proof-metrics">' +
          '<div class="pm-row"><span>' + (state.lang === "zh" ? "在盘就绪补丁" : "On-Disk Patches") + ":</span><strong>" + fmtUnitList(byUnit["01-bounties"], "Building...", "构建中...") + "</strong></div>" +
        "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a href="https://github.com/go-gitea/gitea/pull/40531" target="_blank" rel="noopener noreferrer" class="cta-btn phosphor-btn" style="flex:1;text-align:center;text-decoration:none">' +
            (state.lang === "zh" ? "查看实时 PR #40531 ($980) →" : "VIEW LIVE PR #40531 ($980) →") +
          "</a>" +
        "</div>" +
      "</article>",

      '<article class="product-card">' +
        "<div>" +
          '<div class="pcard-top">' +
            '<span class="track-pill">STRIKE UNIT B // 02-burnguard-pro/bounty-strike/</span>' +
            '<div class="price-cluster">' +
              '<span class="price-gross">$0 MIT Live</span>' +
              '<span class="price-net">' + byUnit["02-burnguard-pro"].length + " Escrowed Patches</span>" +
            "</div>" +
          "</div>" +
          '<h3 class="pcard-title">' +
            (state.lang === "zh"
              ? "第二突击队：BurnGuard 公开 MIT 开源 + TypeScript / AI 悬赏"
              : "Strike Unit B — Public BurnGuard MIT Repo + TS / AI Bounties") +
          "</h3>" +
          '<p class="pcard-desc">' +
            (state.lang === "zh"
              ? "将 BurnGuard v1.0.0 正式发布至 GitHub 公共开源仓库 (JINGJAYHUANG/burnguard) 附交互式成本与安全审计在线报告演示，同时严守反垃圾红线审计开放悬赏。"
              : "Published BurnGuard v1.0.0 publicly as MIT open-source (JINGJAYHUANG/burnguard) with interactive cost & MCP audit report demo, alongside anti-slop bounty strike.") +
          "</p>" +
        "</div>" +
        '<div class="proof-metrics">' +
          '<div class="pm-row"><span>' + (state.lang === "zh" ? "在盘就绪补丁" : "On-Disk Patches") + ":</span><strong>" + fmtUnitList(byUnit["02-burnguard-pro"], "Scanning active Nov-2026 AI/SDK bounties...", "正在攻坚零冲突 AI/SDK 开放悬赏...") + "</strong></div>" +
        "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a href="burnguard-demo.html" target="_blank" rel="noopener noreferrer" class="cta-btn" style="flex:1;text-align:center;text-decoration:none">' +
            (state.lang === "zh" ? "打开交互式报告演示 →" : "OPEN LIVE DEMO REPORT →") +
          "</a>" +
          '<a href="https://github.com/JINGJAYHUANG/burnguard" target="_blank" rel="noopener noreferrer" class="cta-btn" style="flex:1;text-align:center;text-decoration:none">' +
            (state.lang === "zh" ? "访问 GitHub 仓库 →" : "GITHUB REPO →") +
          "</a>" +
        "</div>" +
      "</article>",

      '<article class="product-card">' +
        "<div>" +
          '<div class="pcard-top">' +
            '<span class="track-pill">STRIKE UNIT C // 03-rescue-audits/</span>' +
            '<div class="price-cluster">' +
              '<span class="price-gross">$0 MIT Live</span>' +
              '<span class="price-net">' + byUnit["03-rescue-audits"].length + " Patches + 12-Org Sweep</span>" +
            "</div>" +
          "</div>" +
          '<h3 class="pcard-title">' +
            (state.lang === "zh"
              ? "第三突击队：ShipShield 公开 MIT 开源 + 12 大机构悬赏排查"
              : "Strike Unit C — Public ShipShield MIT Repo + 12-Org Bounty Audit") +
          "</h3>" +
          '<p class="pcard-desc">' +
            (state.lang === "zh"
              ? "正式开源发布 ShipShield v1.0.0 (JINGJAYHUANG/shipshield)，并通过 GraphQL 完成 Expensify 全部 17 个开放任务及 12 个知名组织的严苛反垃圾排查。"
              : "Published ShipShield v1.0.0 publicly as MIT open-source (JINGJAYHUANG/shipshield) alongside exhaustive GraphQL anti-slop audits across Expensify (17/17) and 12 established orgs.") +
          "</p>" +
        "</div>" +
        '<div class="proof-metrics">' +
          '<div class="pm-row"><span>' + (state.lang === "zh" ? "在盘就绪补丁" : "On-Disk Patches") + ":</span><strong>" + fmtUnitList(byUnit["03-rescue-audits"], "Building scoped frontend bounty patches...", "正在构建前端高流速修复补丁...") + "</strong></div>" +
        "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a href="https://github.com/JINGJAYHUANG/shipshield" target="_blank" rel="noopener noreferrer" class="cta-btn" style="flex:1;text-align:center;text-decoration:none">' +
            (state.lang === "zh" ? "访问 ShipShield 仓库 →" : "SHIPSHIELD MIT REPO →") +
          "</a>" +
          '<button type="button" class="cta-btn" data-gate="launch_all" style="flex:1">' +
            (state.lang === "zh" ? "查看补丁脚本" : "DISPATCH QUEUE") +
          "</button>" +
        "</div>" +
      "</article>",

      '<article class="product-card">' +
        "<div>" +
          '<div class="pcard-top">' +
            '<span class="track-pill">DISPATCH HQ // 04-lifeline-hq/dispatcher/</span>' +
            '<div class="price-cluster">' +
              '<span class="price-gross">dispatch.py</span>' +
              '<span class="price-net">--live-check · --render-commands</span>' +
            "</div>" +
          "</div>" +
          '<h3 class="pcard-title">' +
            (state.lang === "zh"
              ? "生命线流速调度器与 60 秒人类安全发车台"
              : "Lifeline Velocity Dispatcher & 60s Human PR Gate") +
          "</h3>" +
          '<p class="pcard-desc">' +
            (state.lang === "zh"
              ? "自动扫描 01/02/03 全部补丁目录，执行 git apply 校验、密钥泄漏拦截、实时 GitHub 30 天合并数查询，按期望净值排序输出一键命令。"
              : "Pure-stdlib CLI scanning 01/02/03 solutions, checking git apply & zero-secret safety, auditing live GitHub 30d merge velocity, and ranking human PR commands.") +
          "</p>" +
        "</div>" +
        '<img class="wallpaper-thumb" src="assets/survival-wallpaper-preview.png" alt="Unit-500 Telemetry Radar" />' +
        '<button type="button" class="cta-btn phosphor-btn" data-gate="launch_all">' +
          (state.lang === "zh" ? "一键打开完整排序发车脚本" : "OPEN FULL RANKED 60S LAUNCH SCRIPT") +
        "</button>" +
      "</article>"
    ];

    document.getElementById("storefront-cards").innerHTML = cards.join("");
  }

  // -------------------------------------------------------------------------
  // 15-Day Execution Checklist & SHA-256 Ledger
  // -------------------------------------------------------------------------
  function renderChecklist() {
    var t = state.telemetry;
    if (!t || !t.schedule_15d) return;
    var days = t.schedule_15d;
    var completedCount = 0;
    var html = [];

    for (var i = 0; i < days.length; i++) {
      var d = days[i];
      var isAuto = d.status === "completed_autonomously";
      var isChecked = isAuto || Boolean(state.checkedDays[String(d.day)]);
      if (isChecked) completedCount++;

      if (state.checklistFilter === "robot" && !isAuto) continue;
      if (state.checklistFilter === "human" && isAuto) continue;
      if (state.checklistFilter === "cutoff" && !d.cutoff_alert) continue;

      var cardClass = isAuto ? "autonomous-done" : d.cutoff_alert ? "cutoff-day" : "human-gate";
      var badgeClass = isAuto ? "done" : d.cutoff_alert ? "cutoff" : "gate";
      var badgeText = isAuto
        ? state.lang === "zh"
          ? "机器人已完成"
          : "ROBOT COMPLETED"
        : d.cutoff_alert
        ? state.lang === "zh"
          ? "合并清算红线"
          : "MERGE CUTOFF"
        : state.lang === "zh"
        ? "60秒提PR门"
        : "60S HUMAN PR GATE";

      html.push(
        '<div class="day-card ' + cardClass + '">' +
          '<div class="day-header">' +
            '<div class="day-title-group">' +
              '<input type="checkbox" class="day-check" data-day="' + d.day + '" ' +
                (isChecked ? "checked " : "") +
                (isAuto ? "disabled " : "") +
                'aria-label="Day ' + d.day + '"/>' +
              '<span class="day-title">' + (state.lang === "zh" ? d.title_zh : d.title_en) + "</span>" +
              '<span class="day-window">' + d.window + "</span>" +
            "</div>" +
            '<span class="day-badge ' + badgeClass + '">' + badgeText + "</span>" +
          "</div>" +
          '<div class="day-columns">' +
            '<div class="day-col-box">' +
              '<span class="day-col-kicker robot">' +
                (state.lang === "zh" ? "UNIT-500 自主工程进展" : "AUTONOMOUS ENGINEERING BY UNIT-500") +
              "</span>" +
              "<div>" + (state.lang === "zh" ? d.robot_completed_zh : d.robot_completed_en) + "</div>" +
            "</div>" +
            '<div class="day-col-box">' +
              '<span class="day-col-kicker human">' +
                (state.lang === "zh" ? "人类 60 秒授权动作" : "EXACT 60-SECOND HUMAN PR GATE") +
              "</span>" +
              "<div>" + (state.lang === "zh" ? d.human_gate_zh : d.human_gate_en) + "</div>" +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }

    document.getElementById("checklist-container").innerHTML = html.join("");
    document.getElementById("checklist-progress-tag").textContent =
      state.lang === "zh"
        ? "进度: " + completedCount + " / 15 天"
        : completedCount + " / 15 COMPLETE";
  }

  function renderLedgerTable() {
    var t = state.telemetry;
    if (!t) return;
    var entries = t.ledger_entries || [];
    var rows = [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      var shortHash = (e.entry_sha256 || "").slice(0, 20) + "...";
      rows.push(
        "<tr>" +
          "<td>#" + e.ledger_seq + "</td>" +
          "<td>" + e.event_type + "</td>" +
          "<td>" + e.sync_phase + "</td>" +
          '<td style="color:var(--amber-bright);font-weight:700">$' + e.realized_cash_usd_str + "</td>" +
          "<td>$" + e.verified_bounty_pipeline_usd_str + "</td>" +
          "<td>$" + e.simulated_scenario_ev_usd_str + "</td>" +
          '<td title="' + (e.entry_sha256 || "") + '">' + shortHash + "</td>" +
        "</tr>"
      );
    }
    document.getElementById("ledger-tbody").innerHTML = rows.join("");
  }

  function openLaunchModal() {
    var t = state.telemetry || {};
    var modal = document.getElementById("gate-modal");
    document.getElementById("modal-title").textContent =
      state.lang === "zh"
        ? "60 秒人类一键提 PR 优先级发车脚本 (dispatcher/dispatch.py)"
        : "RANKED 60-SECOND HUMAN-GATED PR LAUNCH SCRIPT (dispatch.py)";
    document.getElementById("modal-desc").textContent =
      state.lang === "zh"
        ? "安全承诺：Unit-500 绝不私自向外部仓库推送代码。以下脚本已按真实 30 天 PR 合并流速与期望净值自动排序（高活跃仓库优先，僵尸仓库垫底告警）："
        : "Safety guarantee: zero external git pushes or GitHub comments run automatically. Below is the live velocity-ranked PR submission script across all discovered turnkey patches:";
    document.getElementById("modal-cmd").textContent =
      t.launch_script_60s || "python3 -m dispatcher.dispatch --live-check --render-commands";
    document.getElementById("modal-net-note").textContent =
      state.lang === "zh"
        ? "Algora 0% 开发者抽成 · 仅需合入 2 个 $250 补丁 = $500.00 净落袋！"
        : "Algora 0% worker fee · Just 2 merged $250 PRs = $500.00 net settled!";
    modal.hidden = false;
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      window.localStorage.setItem("unit500_lang", lang);
    } catch (_e) {}

    document.getElementById("lang-en").classList.toggle("active", lang === "en");
    document.getElementById("lang-zh").classList.toggle("active", lang === "zh");

    var dict = I18N[lang];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) nodes[i].textContent = dict[key];
    }

    var hl = document.getElementById("hero-headline");
    if (hl) hl.innerHTML = dict.hero_headline_html;

    renderHeroAndDispatcher();
    updateCalculator();
    renderMonteCarloSection();
    renderStrikeCards();
    renderChecklist();
    renderLedgerTable();
    updateCountdown();
  }

  function bindEvents() {
    document.getElementById("lang-en").addEventListener("click", function () {
      applyLanguage("en");
    });
    document.getElementById("lang-zh").addEventListener("click", function () {
      applyLanguage("zh");
    });

    var vtabs = document.querySelectorAll(".vtab-btn");
    for (var i = 0; i < vtabs.length; i++) {
      vtabs[i].addEventListener("click", function (ev) {
        var view = ev.currentTarget.getAttribute("data-view");
        document.getElementById("vtab-portrait").classList.toggle("active", view === "portrait");
        document.getElementById("vtab-schematic").classList.toggle("active", view === "schematic");
        var img = document.getElementById("hero-visual-img");
        if (view === "schematic") {
          img.src = "assets/unit-500-schematic.svg";
          img.classList.add("contain-svg");
        } else {
          img.src = "assets/unit-500-night-shift.png";
          img.classList.remove("contain-svg");
        }
      });
    }

    var calcInputs = [
      "sl-patches",
      "sel-bounty-amt",
      "sl-velocity",
      "sl-competition",
      "sl-mergeday",
      "sel-lag"
    ];
    for (var c = 0; c < calcInputs.length; c++) {
      document.getElementById(calcInputs[c]).addEventListener("input", updateCalculator);
      document.getElementById(calcInputs[c]).addEventListener("change", updateCalculator);
    }

    var presetBtns = document.querySelectorAll(".preset-btn");
    for (var p = 0; p < presetBtns.length; p++) {
      presetBtns[p].addEventListener("click", function (ev) {
        for (var k = 0; k < presetBtns.length; k++) presetBtns[k].classList.remove("active");
        ev.currentTarget.classList.add("active");
        applyPreset(ev.currentTarget.getAttribute("data-preset"));
      });
    }

    document.getElementById("open-launch-script-btn").addEventListener("click", openLaunchModal);
    document.getElementById("storefront-cards").addEventListener("click", function (ev) {
      if (ev.target.closest("[data-gate]")) openLaunchModal();
    });

    var fltBtns = document.querySelectorAll(".filter-btn");
    for (var f = 0; f < fltBtns.length; f++) {
      fltBtns[f].addEventListener("click", function (ev) {
        for (var m = 0; m < fltBtns.length; m++) fltBtns[m].classList.remove("active");
        ev.currentTarget.classList.add("active");
        state.checklistFilter = ev.currentTarget.getAttribute("data-filter");
        renderChecklist();
      });
    }

    document.getElementById("checklist-container").addEventListener("change", function (ev) {
      if (ev.target && ev.target.classList.contains("day-check")) {
        var dayKey = ev.target.getAttribute("data-day");
        state.checkedDays[dayKey] = Boolean(ev.target.checked);
        try {
          window.localStorage.setItem("unit500_checked_days", JSON.stringify(state.checkedDays));
        } catch (_e) {}
        renderChecklist();
      }
    });

    var modal = document.getElementById("gate-modal");
    document.getElementById("modal-close-btn").addEventListener("click", function () {
      modal.hidden = true;
    });
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) modal.hidden = true;
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !modal.hidden) modal.hidden = true;
    });
    document.getElementById("modal-copy-btn").addEventListener("click", function (ev) {
      var txt = document.getElementById("modal-cmd").textContent;
      var btn = ev.currentTarget;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          btn.textContent = state.lang === "zh" ? "已复制！" : "COPIED!";
          setTimeout(function () {
            btn.textContent = state.lang === "zh" ? "复制脚本命令" : "COPY COMMANDS";
          }, 1400);
        });
      }
    });
  }

  function boot() {
    bindEvents();
    applyLanguage(state.lang);
    setInterval(updateCountdown, 100);

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      fetch("./survival_telemetry.json")
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .then(function (fresh) {
          if (fresh && fresh.unit_id === "UNIT-500") {
            if (state.telemetry && state.telemetry.ledger_entries && !fresh.ledger_entries) {
              fresh.ledger_entries = state.telemetry.ledger_entries;
            }
            state.telemetry = fresh;
            applyLanguage(state.lang);
          }
        })
        .catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
