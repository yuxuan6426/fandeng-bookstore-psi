[简体中文](README.md) · [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="樊登书店月结助手" width="100%">
</picture>

# 樊登书店门店月结助手

先把疑似错价交给店员复核，再将复核结果、采购退货和库存变动归到同一份月报。

**分两次处理**　·　[操作图解](https://yuxuan6426.github.io/fandeng-bookstore-psi/)　·　[业务用法](domain/guide.md)　·　[规则说明](domain/okf/index.md)

## 交给 AI 助手

> 请从 https://github.com/yuxuan6426/fandeng-bookstore-psi 把 fandeng-bookstore-psi 克隆到固定永久目录，检查依赖，执行 pulse 和 audit。先告诉我合成样例的结果，再读取我指定的月结目录。保留原件，指出资料缺口、待确认事项和输出路径。请把门店数据和学习记录留在本机。

## 跑一次月结

1. **准备资料**　POS 销售统计、书籍库存或入库表、采购入库单。第二次加入人工复核工作底稿。 请放到源码目录之外的独立文件夹。
2. **核对数据**　逐笔核对异常进价、折扣、收款渠道和退货。将复核后的“人工复核工作底稿.xlsx”放回输入目录，重新执行原命令。
3. **查看结果**　在输入目录旁边的 `_产出` 文件夹查看结果。第一步生成标黄底稿。第二步输出财务工作簿、核对报告和规则提案。完整样例包含 15 张工作表。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-zh-dark.svg">
  <img src="assets/architecture-zh-light.svg" alt="樊登书店资料、复核与月结流程" width="100%">
</picture>

## 安装与验证

准备 Git、Node.js 24 或以上版本，以及 Python 3.10 或以上版本。使用固定永久目录，放在宿主的技能发现目录之外。请保留 `.git` 目录，任务恢复和规则版本核对会用到它。

```bash
git clone https://github.com/yuxuan6426/fandeng-bookstore-psi.git
cd fandeng-bookstore-psi
node asc.mjs pulse
node asc.mjs audit
```

首次运行按哈希锁定的版本安装依赖到 `.local/runtime`。`pulse` 和 `audit` 使用合成样例自检，成功时返回 `ok: true`。离线环境可在 `ASC_WHEELHOUSE` 指定所需的 wheel 目录，`PSI_PYTHON` 可指定 Python 可执行文件。

将下方路径换成本机输入目录，年月填入目标账期。处理完后核对 `status` 为 `delivered`、产物路径和差异报告。

```bash
node run-folder.mjs "../月结资料" --year 2026 --month 11
```

如果要在宿主里发现这个 Skill，请按 [GUIDE](GUIDE.md) 用 `bind` 生成一个入口。同名入口已存在时先核对来源。

## 门店配置与隐私

公开仓库提供通用方法、示例规则和虚构业务数据。公开版不预设任何供货方的采购条件。缺少依据时，标价仅作待核对参考。复核后再采用对应成本。

- 从 [示例配置](examples/fandeng_rules.json) 选取所需字段，在本机创建 `.local/fandeng_rules.json`。对象按字段合并，数组整项替换。使用前核对 [默认配置](domain/fandeng_rules.json) 和门店口径。
- 负责人确认提案后，`evolve.mjs` 将规则和经验写入 `.local/ledger/` 的独立 Git 仓库。该仓库没有远端，学习需要本机 Git 已配置提交身份。主仓库保留空白规则。
- 请单独私备本机配置、`.local/ledger/`（包括内部的 `.git`）、业务原件和输出。升级前先完成备份。对外分享时只使用干净的公开仓库。请勿向公开 Issue 上传工作簿、日志、完整报表或未脱敏的截图。

## 同系列

[茉莉奶白](https://github.com/yuxuan6426/molly-store-psi) · [巴黎贝甜](https://github.com/yuxuan6426/paris-baguette-psi) · [三店合辑](https://github.com/yuxuan6426/yonglian-commercial-ops-skills) · [Apache-2.0](LICENSE)
