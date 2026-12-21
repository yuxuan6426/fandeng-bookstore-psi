[简体中文](README.md) · **English**　/　Review-first close　/　[Product Page](https://yuxuan6426.github.io/fandeng-bookstore-psi/?lang=en)　/　[Workflow Guide](domain/guide.md)　/　[Apache-2.0](LICENSE)

# Fandeng Bookstore Monthly Close Skill

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-en-dark.svg">
  <img src="assets/cover-en-light.svg" alt="Fandeng Bookstore Monthly Close Skill" width="100%">
</picture>

Deduplicate POS sales, apply two-layer purchase classification and highlight suspect unit costs for staff review, then compile verified figures, returns and inventory into one finance workbook.

**This repository is the CLI and AI-agent skill edition** (headless workflow with local rule persistence). If you prefer an interactive desktop and Web workbench with attachment versioning, see [**Fandeng Bookstore Store Workbench (Bot)**](https://github.com/yuxuan6426/fandeng-psi-bot) ([Product Page](https://yuxuan6426.github.io/fandeng-psi-bot/?lang=en)).

## Run with an AI assistant

Copy this prompt into any AI coding or desktop assistant that can read local files and run commands (Codex, Claude Code, Antigravity, etc.):

```text
Clone https://github.com/yuxuan6426/fandeng-bookstore-psi into a permanent directory outside Skill discovery roots (D:/StoreLab/fandeng-bookstore-psi on Windows or ~/StoreLab/fandeng-bookstore-psi on macOS/Linux).
Verify dependencies and run synthetic self-checks with `node asc.mjs pulse` and `node asc.mjs audit`, then show me the results.
Process only the monthly folder I select. Keep original files untouched and report missing inputs, items requiring confirmation and output paths.
Keep all store data, local overrides and confirmed rules strictly on this machine.
```

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/flow-en-dark.svg">
  <img src="assets/flow-en-light.svg" alt="Fandeng Bookstore Monthly Close Flow" width="100%">
</picture>

1. **Prepare POS and order files** — Place POS sales exports, stock or receipt sheets and purchase receipts in a dedicated folder outside the source tree; add the reviewed draft for stage two.
2. **Verify highlighted rows** — Stage one deduplicates sales and flags suspect costs, discounts and returns. Confirm true costs and payment types in `人工复核工作底稿.xlsx`, return it to the folder and rerun.
3. **Export workbook and rule notes** — Open the sibling `_产出` folder for the linked multi-sheet finance workbook (books, stationery, drinks and crafts), reconciliation report and local rule proposals.

## Local installation and check

Requires Git, Node.js 24+ and Python 3.10+. Clone into a permanent location outside host discovery roots and keep `.git` metadata. Workbook headers follow Chinese retail accounting labels (see [Workflow Guide](domain/guide.md)).

```bash
git clone https://github.com/yuxuan6426/fandeng-bookstore-psi.git ~/StoreLab/fandeng-bookstore-psi
cd ~/StoreLab/fandeng-bookstore-psi
node asc.mjs pulse
node asc.mjs audit
```

The first run installs hash-pinned Python dependencies into `.local/runtime` and validates formulas against synthetic workbooks (`ok: true`). Set `PSI_PYTHON` for a custom interpreter or `ASC_WHEELHOUSE` for offline wheels.

```bash
node run-folder.mjs "../monthly-input" --year 2026 --month 11
```

Confirm `status: delivered` and inspect the reconciliation report before forwarding files. For host skill registration, see [GUIDE.md](GUIDE.md) and [Rule Notes](domain/okf/index.md).

## Store configuration and data boundary

No supplier terms or publisher discounts are preset. When cost evidence is missing, list price acts only as a placeholder until staff confirm actual purchase cost.

- **Local overrides**: Create `.local/fandeng_rules.json` using fields from the [example config](examples/fandeng_rules.json) and [defaults](domain/fandeng_rules.json) (objects merge by key; arrays replace in full).
- **Local rule ledger**: After review, `evolve.mjs` commits confirmed rules into a standalone local-only Git repository under `.local/ledger/` using your local Git identity. The public repository keeps blank defaults.
- **Privacy and backup**: Back up local overrides, `.local/ledger/`, raw files and reports privately. Keep real spreadsheets, logs and unredacted screenshots out of public issues.

## Dual edition and sibling stores

- **[Fandeng Bookstore Store Workbench (Bot)](https://github.com/yuxuan6426/fandeng-psi-bot)** `Desktop & Web Workbench` · [Product Page](https://yuxuan6426.github.io/fandeng-psi-bot/?lang=en)  
  Interactive chat workbench edition for the same store format with monthly folders, conflict retention and versioned sign-off.
- **[Molly Tea Skill](https://github.com/yuxuan6426/molly-store-psi)** `Skill Suite` · [Product Page](https://yuxuan6426.github.io/molly-store-psi/?lang=en)  
  Calendar-month order consolidation, food/supply split and 9-digit SKU protection
- **[Paris Baguette Skill](https://github.com/yuxuan6426/paris-baguette-psi)** `Skill Suite` · [Product Page](https://yuxuan6426.github.io/paris-baguette-psi/?lang=en)  
  26th–25th cutoff close, merged-date charges and dual stock count rollup
