[简体中文](README.md) | [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Fan Deng Bookstore Monthly Close Assistant" src="assets/banner-light.svg" width="100%">
</picture>

# Fan Deng Bookstore Monthly Close Assistant

> Human judgment where it matters, AI automation everywhere else: Step 1 cleans POS & Kingdee exports and highlights suspect prices in yellow; staff fix only those rows, drop the file back, and Step 2 finalizes all 15 sheets while learning your corrections.

- **Interactive Blueprint Site**: [https://yuxuan6426.github.io/fandeng-bookstore-psi/](https://yuxuan6426.github.io/fandeng-bookstore-psi/) (bilingual ZH/EN, Light/Dark themes, 1-click WorkBuddy prompt copy)

## A Real Store Story

Closing the books for a modern bookstore-cafe is uniquely tricky: books, drinks, stationery, crafts, and community events all mix together. Even worse, POS exports occasionally show corrupted purchase prices (zero cost or full retail price), while Kingdee procurement sheets must be sorted into Drinks vs. Daily Supplies and mapped to sales lines. Staff used to hunt through hundreds of rows by hand and then rebuild fragile summary formulas across 11 linked sheets.

Instead of forcing AI to guess prices blindly, this open-source assistant splits the job cleanly in two. First, drop your raw exports into one folder—AI cleans duplicates, categorizes Kingdee purchases, and highlights suspect POS prices in yellow. Staff review only those highlighted lines, add corporate split or invoice notes, and drop the edited workbook back into the exact same folder. Ask WorkBuddy again and it automatically builds the 15-sheet print-ready finance pack matching every original store header—and learns your verified costs so next month takes even fewer edits.

> [!IMPORTANT]
> **Zero Private Store Data**: This repository contains pure AI skill workflows and business logic only—**no real store invoices, stock counts, or financial reports are ever included**. Everything runs locally on your own monthly folder.

---

## Before vs. After

### Before: Month-End Overtime & Fragile Spreadsheets

- Corrupted zero-cost or full-price POS lines hide inside hundreds of inventory rows
- Kingdee procurement requires splitting Drinks vs. Daily Supplies while filtering pending/return rows
- Hand-picked cell sums across 11 sheets break silently whenever lines are added or removed
- Staff end up correcting the same publisher discounts and stationery costs month after month

### After: One Folder In, Finance-Ready Books Out

- Step 1 cleans everything and highlights suspect prices in yellow so staff focus only on exceptions
- Two-layer Kingdee categorization and return/pending separation happen automatically with audit tabs
- Drop the edited file back to get all 15 sheets matching exact store headers with live dynamic sums
- Learns verified prices and publisher discounts from your edits—confirm once, pre-filled next month

---

## One-Sentence Setup in WorkBuddy

No coding or terminal commands required. Paste this single sentence into **WorkBuddy** (or Claude Code, Codex, or Antigravity) to install the assistant permanently on your computer:

```text
Please install https://github.com/yuxuan6426/fandeng-bookstore-psi.git into the permanent folder D:\ASC\suites\fandeng-bookstore-psi (or ~/ASC/suites/fandeng-bookstore-psi on macOS/Linux), follow its guide to initialize and register it in my skills list, and let me know once it is ready.
```

### Every Month-End: Share One Folder, Pick Up Ready Books

Put all of this month's raw spreadsheets into one folder and share its path. Finished workbooks appear automatically in a sibling `<folder>_产出` directory while your original files stay untouched:

```text
Please use fandeng-bookstore-psi to prepare this month's store finance pack from the folder `D:\StoreReports\2026-12-FanDeng`. Write the finished files into the sibling output folder and summarize key totals plus anything I should double-check.
```

> Example: `D:\StoreReports\2026-12-FanDeng` → ready outputs in `D:\StoreReports\2026-12-FanDeng_产出`

### Gets Smarter With Your Store Every Month

Every time you finish Step 2, AI compares raw POS prices against your verified corrections and summarizes recurring item costs and publisher discounts for you in plain language. Confirm once in chat, and next month's Step 1 fills them in before you even open the sheet.

Once you approve what it noticed, one short reply locks the learning in:

```text
I approve the verified item costs and publisher discounts you summarized from my edits. Please remember them permanently so next month pre-fills them automatically.
```

---

## How It Works at a Glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/architecture-en-light.svg">
  <img alt="Fan Deng Bookstore Monthly Close Assistant Workflow Blueprint" src="assets/architecture-en-light.svg" width="100%">
</picture>

---

## What Appears in the Sibling Output Folder

- **Step 1 · Yellow-Flagged Review Draft**
  Pre-cleaned draft workbook plus an anomaly summary sheet pointing straight to suspect prices.
- **Revenue Summary & 4 Sales Tabs**
  Books, Drinks, Stationery, and Other sales routed cleanly with live dynamic payment summaries.
- **Stationery, Books & Crafts Ledgers**
  Preserves every staff price correction, split payment, and invoice note with live closing totals.
- **Daily, Master Inventory & Drink Rollups**
  Ordered across all 11 familiar store tabs with cell-for-cell header parity for finance.
- **4 Kingdee Audit Tabs & Learned Rules**
  Appends full two-layer Kingdee traceability plus suggested price & discount rules to save.

---

## Day 1 to Month 6: How Store Life Changes

- **Day 1 · Ready in One Sentence**
  Paste one sentence in WorkBuddy to bring the two-step bookstore close workflow onto your machine.
- **Month 1 · First Human-AI Relay**
  Fix only the highlighted POS glitches, drop the file back, get the 15-sheet print-ready book, and save your first rules.
- **Month 6 · Fewer Edits Every Single Month**
  Recurring publisher discounts and item costs fill themselves in automatically—leaving just a handful of new items to check.

---

## Three-Store Open-Source Family

Born from real operations across three different retail formats, split into three independent repositories so each store grows its own business memory cleanly:

- [`molly-store-psi`](https://github.com/yuxuan6426/molly-store-psi) — Molly Tea Monthly Close Assistant
- [`paris-baguette-psi`](https://github.com/yuxuan6426/paris-baguette-psi) — Paris Baguette Monthly Close Assistant
- [`fandeng-bookstore-psi`](https://github.com/yuxuan6426/fandeng-bookstore-psi) — Fan Deng Bookstore Monthly Close Assistant (this repository)

---

<details>
<summary>Developer & Automation Reference (CLI)</summary>

Requires **Node.js `>=20`** and **Python `>=3.10`**:

```bash
# 1. Clone into a fixed permanent folder (never a temporary session directory)
git clone https://github.com/yuxuan6426/fandeng-bookstore-psi.git ~/ASC/suites/fandeng-bookstore-psi
cd ~/ASC/suites/fandeng-bookstore-psi

# 2. Initialize the isolated runtime and bind into your local skills directory
node asc.mjs pulse
node asc.mjs bind --host ~/.agents/skills

# 3. Process one monthly input folder -> sibling <folder>_产出
node run-folder.mjs "D:\StoreReports\2026-12-FanDeng"

# 4. Save confirmed learning safely
node evolve.mjs --proposal "<path/to/proposal.json>" --harness "WorkBuddy" --model "<Model>"
```

See [GUIDE.md](GUIDE.md) and [domain/guide.md](domain/guide.md) for technical documentation.

</details>

---

## License

Licensed under the [Apache License 2.0](LICENSE).
