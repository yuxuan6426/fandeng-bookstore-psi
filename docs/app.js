const I18N = {
  "zh": {
    "nav_story": "门店故事",
    "nav_flow": "一图看懂",
    "nav_prompt": "一句话接入",
    "nav_compare": "以前 vs 现在",
    "nav_evolve": "越用越懂",
    "nav_family": "三店家族",
    "btn_repo": "GitHub 仓库",
    "sheet_meta_left": "门店月结 · 公开示例 · Apache-2.0",
    "sheet_pill": "分两次处理",
    "hero_title": "樊登书店月结助手",
    "hero_lead": "先把疑似错价交给店员复核，再将复核结果、采购退货和库存变动归到同一份月报。",
    "cta_prompt": "复制 WorkBuddy 一句话接入词",
    "cta_flow": "一图看懂怎么用",
    "cta_source": "打开 GitHub 仓库",
    "io1_tag": "第 1 步",
    "io1_title": "把当月资料放进一个文件夹",
    "io1_desc": "POS 销售统计、书籍库存或入库表、采购入库单。第二次加入人工复核工作底稿。",
    "io2_tag": "第 2 步",
    "io2_title": "在同级目录查看结果",
    "io2_desc": "第一步生成标黄底稿。第二步输出财务工作簿、核对报告和规则提案。完整样例包含 15 张工作表。",
    "io3_tag": "第 3 步",
    "io3_title": "核对后再应用规则",
    "io3_desc": "逐笔核对异常进价、折扣、收款渠道和退货。将复核后的“人工复核工作底稿.xlsx”放回输入目录，重新执行原命令。",
    "arch_kicker": "02 · 一图看懂全流程",
    "arch_title": "资料如何变成可复核的月报",
    "arch_caption": "纯矢量高清流程图（自动跟随语言与深浅色主题切换）",
    "arch_open": "新窗口查看高清原图 ↗",
    "prompt_kicker": "03 · WORKBUDDY 一句话工作台",
    "prompt_title": "把这段话交给你的 AI 助手",
    "tab_onboard": "1. 首次一句接入",
    "tab_monthly": "2. 运行月结",
    "tab_evolve": "3. 确认规则",
    "btn_copy": "复制这句话",
    "copied_msg": "已复制！直接粘贴发给 WorkBuddy 即可。",
    "prompts": {
      "onboard": {
        "meta": "安装与合成数据验证",
        "text": "请从 https://github.com/yuxuan6426/fandeng-bookstore-psi 把 fandeng-bookstore-psi 克隆到固定永久目录，检查依赖，执行 pulse 和 audit。先告诉我合成样例的结果，再读取我指定的月结目录。保留原件，指出资料缺口、待确认事项和输出路径。请把门店数据和学习记录留在本机。"
      },
      "monthly": {
        "meta": "把路径和年月替换为目标目录与账期",
        "text": "用 fandeng-bookstore-psi 处理我指定的月结资料目录，先核对账期与所需输入。请保留原件，在同级目录输出，告诉我哪些数据需要确认。逐笔核对异常进价、折扣、收款渠道和退货。将复核后的“人工复核工作底稿.xlsx”放回输入目录，重新执行原命令。"
      },
      "evolve": {
        "meta": "先看差异和影响范围",
        "text": "请列出建议保存的规则及来源。等我确认后再通过 evolve.mjs 保存到独立的本机规则库，请勿上传资料、输出文件或规则。"
      }
    },
    "cmp_kicker": "04 · 操作对照",
    "cmp_title": "手工核对和工具辅助",
    "before_h": "手工整理",
    "after_h": "使用本机助手",
    "deliv_h": "旁边的产出文件夹里，你会直接拿到什么",
    "evolve_kicker": "05 · 从第 1 天到第 6 个月",
    "evolve_title": "从首次安装到下月复用",
    "t0_t": "01 · 先验环境",
    "t0_d": "把源码放到固定目录，运行 pulse 和 audit。先用虚构样例验证环境和表格公式。",
    "t1_t": "02 · 核对当期",
    "t1_d": "逐笔核对异常进价、折扣、收款渠道和退货。将复核后的“人工复核工作底稿.xlsx”放回输入目录，重新执行原命令。",
    "t2_t": "03 · 下月复用",
    "t2_d": "只在本机保存已确认的规则。下月检查回填结果，遇到新编码再复核。",
    "family_kicker": "06 · 三店独立开源家族",
    "family_title": "一店一仓库，各按自己的节奏越用越聪明",
    "f_molly_t": "茉莉奶白门店月结助手",
    "f_molly_d": "把订货明细分成食品和物耗，核对配送费、盘点差异与跨月结存。",
    "f_pb_t": "巴黎贝甜门店月结助手",
    "f_pb_d": "按跨月账期归集日营收，合并食品和物耗盘点，单独核对挂账与采购。",
    "f_fd_t": "樊登书店月结助手",
    "f_fd_d": "先把疑似错价交给店员复核，再将复核结果、采购退货和库存变动归到同一份月报。",
    "footer_left": "© 2026 缪雨轩 (yuxuan6426) · Apache-2.0 开源 · 通用方法与合成样例",
    "footer_right": "公开示例 · 门店配置留在本机",
    "b0": "收银导出的文创和书籍偶发 0 成本或全价错账，要在上千行里肉眼一条条排查",
    "b1": "金蝶采购既要先分“日耗/饮品”，又要剔除待审单据和退货，手工拆表极易出错",
    "b2": "人工改完价格后，收入汇总和库存汇总靠手工逐格点选相加，增删一行就会漏算",
    "b3": "同一个出版社的真实折扣、同一款文创的复核进价，每个月都要重复手动改一遍",
    "a0": "第一步自动合并去重并把疑似错价整行标黄，店员只盯真正需要判断的少数几行",
    "a1": "金蝶两层分类自动完成，已审核与待审单据、退换货负金额清清楚楚分离留痕",
    "a2": "复核完成后，按收款渠道建立收入公式，按库存明细核对结存。",
    "a3": "AI 自动比对你的改价动作提炼经验，你确认一次后下个月自动回填，越用越省心",
    "d0_n": "第一步 · 标黄人工复核底稿",
    "d0_d": "洗干净的多表工作底稿 + 疑似错项清单页，标黄直指异常成本与折扣，零摩擦复核",
    "d1_n": "收入汇总 & 4 张分类收入明细",
    "d1_d": "书籍、饮品、文创产品、其他全业态分明，汇总表全部升级为动态联动活公式，增删行零漏算",
    "d2_n": "文创 / 书籍 / 拼豆 3 张库存明细",
    "d2_d": "根据已提供的复核明细承接成本、折扣与备注，逐项核对期末结存。",
    "d3_n": "日耗 / 数据库存 / 饮品成本 3 张总控表",
    "d3_d": "与上述工作表严格按门店熟悉的 11 张原顺序排列，核心表头逐格一致，财务上手零适应成本",
    "d4_n": "4 张金蝶两层分类溯源表 + 核对学习建议",
    "d4_d": "末尾附金蝶日耗/饮品、售卖细分与审核汇总 4 张底账，并附本次人工改价提炼出的可记忆经验"
  },
  "en": {
    "nav_story": "Story",
    "nav_flow": "How It Works",
    "nav_prompt": "Prompts",
    "nav_compare": "Before & After",
    "nav_evolve": "Growth",
    "nav_family": "Store Family",
    "btn_repo": "GitHub",
    "sheet_meta_left": "MONTHLY CLOSE · PUBLIC EXAMPLE · APACHE-2.0",
    "sheet_pill": "Two passes",
    "hero_title": "Fandeng Bookstore Monthly Close",
    "hero_lead": "Flag unusual costs for review, then combine corrected sales, purchasing and inventory in one report.",
    "cta_prompt": "Copy WorkBuddy Setup Prompt",
    "cta_flow": "See How It Works",
    "cta_source": "View on GitHub",
    "io1_tag": "STEP 01",
    "io1_title": "Drop Raw Files Into One Folder",
    "io1_desc": "POS sales, book inventory and purchase receipts. Add the reviewed workbook for the second pass.",
    "io2_tag": "STEP 02",
    "io2_title": "Review the output",
    "io2_desc": "A review draft first. The second pass creates the finance workbook, reconciliation and proposed rules. The full demo has 15 sheets.",
    "io3_tag": "STEP 03",
    "io3_title": "Confirm local rules",
    "io3_desc": "Check flagged costs, discounts, payment channels and returns. Put the reviewed file named 人工复核工作底稿.xlsx in the input folder and repeat the command.",
    "arch_kicker": "02 · HOW IT WORKS AT A GLANCE",
    "arch_title": "From inputs to a reviewable report",
    "arch_caption": "Crisp pure-vector diagram (switches automatically with language and theme)",
    "arch_open": "Open Full Vector Diagram ↗",
    "prompt_kicker": "03 · WORKBUDDY ONE-SENTENCE PROMPTS",
    "prompt_title": "Instructions for your AI assistant",
    "tab_onboard": "1. Set Up Once",
    "tab_monthly": "2. Run a close",
    "tab_evolve": "3. Review changes",
    "btn_copy": "Copy Prompt",
    "copied_msg": "Copied! Paste directly into WorkBuddy.",
    "prompts": {
      "onboard": {
        "meta": "Install and verify with synthetic workbooks",
        "text": "Clone https://github.com/yuxuan6426/fandeng-bookstore-psi into a permanent directory outside Skill discovery roots. Run pulse and audit and show the demo results. Process only the folder I select. Keep originals, reports and learned rules local. List missing inputs and pending decisions."
      },
      "monthly": {
        "meta": "Specify your folder and accounting period",
        "text": "Use fandeng-bookstore-psi with the folder I select. Verify the period and inputs. Preserve originals and report any missing data. Check flagged costs, discounts, payment channels and returns. Put the reviewed file named 人工复核工作底稿.xlsx in the input folder and repeat the command."
      },
      "evolve": {
        "meta": "Review the impact first",
        "text": "Explain each proposed rule and where it came from. Wait for approval, then use evolve.mjs to store it in the local ledger. Keep all materials and reports private."
      }
    },
    "cmp_kicker": "04 · WORKFLOW",
    "cmp_title": "Manual and assisted review",
    "before_h": "Manual checks",
    "after_h": "With this skill",
    "deliv_h": "What You Receive in the Sibling Output Folder",
    "evolve_kicker": "05 · DAY 1 TO MONTH 6",
    "evolve_title": "From setup to the next close",
    "t0_t": "01 · Environment",
    "t0_d": "Use a permanent directory. Run pulse and audit to check dependencies and formulas on synthetic data.",
    "t1_t": "02 · Check the period",
    "t1_d": "Check flagged costs, discounts, payment channels and returns. Put the reviewed file named 人工复核工作底稿.xlsx in the input folder and repeat the command.",
    "t2_t": "03 · Next cycle",
    "t2_d": "Keep approved rules local. Check the next report and review any new items.",
    "family_kicker": "06 · THREE-STORE OPEN-SOURCE FAMILY",
    "family_title": "One Repository per Store Format, Growing Independently",
    "f_molly_t": "Molly Tea Monthly Close Assistant",
    "f_molly_d": "Separate ingredients from supplies, reconcile delivery fees and carry closing balances forward.",
    "f_pb_t": "Paris Baguette Monthly Close Assistant",
    "f_pb_d": "Group revenue by the cutoff period, merge food and supply counts, and check charges and purchases.",
    "f_fd_t": "Fandeng Bookstore",
    "f_fd_d": "Flag unusual costs for review, then combine corrected sales, purchasing and inventory in one report.",
    "footer_left": "© 2026 缪雨轩 (yuxuan6426) · Apache-2.0 · Pure skill workflows only — zero private store data",
    "footer_right": "Public examples · Local store settings",
    "b0": "Corrupted zero-cost or full-price POS lines hide inside hundreds of inventory rows",
    "b1": "Kingdee procurement requires splitting Drinks vs. Daily Supplies while filtering pending/return rows",
    "b2": "Hand-picked cell sums across 11 sheets break silently whenever lines are added or removed",
    "b3": "Staff end up correcting the same publisher discounts and stationery costs month after month",
    "a0": "Step 1 cleans everything and highlights suspect prices in yellow so staff focus only on exceptions",
    "a1": "Two-layer Kingdee categorization and return/pending separation happen automatically with audit tabs",
    "a2": "Group approved payments by channel and check inventory balances.",
    "a3": "Learns verified prices and publisher discounts from your edits—confirm once, pre-filled next month",
    "d0_n": "Step 1 · Yellow-Flagged Review Draft",
    "d0_d": "Pre-cleaned draft workbook plus an anomaly summary sheet pointing straight to suspect prices.",
    "d1_n": "Revenue Summary & 4 Sales Tabs",
    "d1_d": "Books, Drinks, Stationery, and Other sales routed cleanly with live dynamic payment summaries.",
    "d2_n": "Stationery, Books & Crafts Ledgers",
    "d2_d": "Use the supplied inventory tabs to carry reviewed costs, discounts and notes forward.",
    "d3_n": "Daily, Master Inventory & Drink Rollups",
    "d3_d": "Ordered across all 11 familiar store tabs with cell-for-cell header parity for finance.",
    "d4_n": "4 Kingdee Audit Tabs & Learned Rules",
    "d4_d": "Appends full two-layer Kingdee traceability plus suggested price & discount rules to save."
  }
};

(function initBlueprintSite() {
  const html = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = 'onboard';

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const archImg = document.getElementById('arch-img');
  const archLink = document.getElementById('arch-link');
  const promptMeta = document.getElementById('prompt-meta');
  const promptText = document.getElementById('prompt-text');
  const copyBtn = document.getElementById('copy-prompt');
  const copyStatus = document.getElementById('copy-status');
  const tabBtns = Array.from(document.querySelectorAll('[data-prompt-tab]'));

  function updateDiagram() {
    const src = `assets/architecture-${lang}-${theme}.svg`;
    if (archImg) archImg.setAttribute('src', src);
    if (archLink) archLink.setAttribute('href', src);
  }

  function updatePrompt() {
    const dict = I18N[lang];
    const item = dict.prompts[activeTab];
    if (promptMeta) promptMeta.textContent = item.meta;
    if (promptText) promptText.textContent = item.text;
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.promptTab === activeTab);
    });
    if (copyStatus) copyStatus.textContent = '';
  }

  function applyState() {
    const dict = I18N[lang];
    html.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    html.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && key in dict) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    if (themeBtn) themeBtn.textContent = theme === 'light' ? 'DARK' : 'LIGHT';
    updateDiagram();
    updatePrompt();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'zh' ? 'en' : 'zh';
      applyState();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      applyState();
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.promptTab || 'onboard';
      updatePrompt();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = I18N[lang].prompts[activeTab].text;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      if (copyStatus) copyStatus.textContent = I18N[lang].copied_msg;
    });
  }

  applyState();
})();
