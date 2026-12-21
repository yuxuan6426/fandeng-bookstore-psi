[简体中文](README.md) · [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="Fandeng Bookstore monthly close" width="100%">
</picture>

# Fandeng Bookstore monthly close

Flag unusual costs for review, then combine corrected sales, purchasing and inventory in one report.

**Two passes** · [Visual guide](https://yuxuan6426.github.io/fandeng-bookstore-psi/?lang=en) · [Workflow](domain/guide.md) · [Rule notes](domain/okf/index.md)

## For an AI assistant

> Clone https://github.com/yuxuan6426/fandeng-bookstore-psi into a permanent directory outside Skill discovery roots. Run pulse and audit and show the demo results. Process only the folder I select. Keep originals, reports and learned rules local. List missing inputs and pending decisions.

## From input to review

1. **Collect the inputs.** POS sales, book inventory and purchase receipts. Add the reviewed workbook for the second pass. Use a dedicated folder outside the source tree.
2. **Review the data.** Check flagged costs, discounts, payment channels and returns. Put the reviewed file named 人工复核工作底稿.xlsx in the input folder and repeat the command.
3. **Read the results.** Find the sibling folder ending in `_产出`. A review draft first. The second pass creates the finance workbook, reconciliation and proposed rules. The full demo has 15 sheets.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-en-dark.svg">
  <img src="assets/architecture-en-light.svg" alt="Fandeng Bookstore review workflow" width="100%">
</picture>

## Installation

Use Git, Node.js 24+ and Python 3.10+. Clone into a permanent location outside host discovery roots and keep the Git metadata. The engine recognizes Chinese workbook headers. Follow the filenames in the [workflow guide](domain/guide.md).

```bash
git clone https://github.com/yuxuan6426/fandeng-bookstore-psi.git
cd fandeng-bookstore-psi
node asc.mjs pulse
node asc.mjs audit
```

The first pulse installs hash-pinned dependencies under `.local/runtime`. Both commands check synthetic workbooks and report `ok: true` on success. Set `PSI_PYTHON` for a specific interpreter or `ASC_WHEELHOUSE` for offline installation.

```bash
node run-folder.mjs "../monthly-input" --year 2026 --month 11
```

Check for `delivered` and read the reconciliation before using the output. For optional host registration, follow [GUIDE.md](GUIDE.md).

## Store-specific rules

No supplier terms are assumed. A list price may be shown as a provisional reference. Check it against the purchase record. The release includes general methods and invented fixtures. Place overrides in `.local/fandeng_rules.json` using the [example](examples/fandeng_rules.json) and the [defaults](domain/fandeng_rules.json). Objects merge by field and arrays replace the full list.

Reviewed changes are committed to a separate, local-only repository under `.local/ledger/` using your Git identity. Back up its hidden Git directory, local profiles, inputs and results privately. Share a fresh clone of the public version. Keep workbooks, logs and unredacted screenshots out of public issues.

[All three skills](https://github.com/yuxuan6426/yonglian-commercial-ops-skills) · [Apache-2.0](LICENSE)
