# HiFi HTML 3.1

简体中文 · [English](README.en.md)　｜　[在线体验](https://xinfengwang.github.io/hifi-html/start.html) · [试用八种风格](https://xinfengwang.github.io/hifi-html/start.html#styles) · [下载标准版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html.zip) · [下载轻量版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-lite.zip)

**不用懂前端框架，用一句话生成可以操作的高保真 HTML。**

给 Codex 或 Claude Code [安装技能](#安装) 后，说清楚你想让用户做什么就能开始。也可以附上截图、产品文档或现有项目。默认交付一个 HTML 文件，双击就能试，断网也能演示。

```text
$hifi-html 做一个周末旅行预订页，能选日期和人数、看总价，订完还能取消。
```

[![山行实录，切换主题、选路线、改成两人并提交模拟预订](examples/walkthrough.gif)](https://xinfengwang.github.io/hifi-html/examples/roam.html)

**[亲手试一次山行预订](https://xinfengwang.github.io/hifi-html/examples/roam.html)**　选“山野”，打开第一条路线，人数调到 2，核对总价 ¥1,360。用虚构昵称预订，刷新后取消，返回原日期查看余量恢复。发现、收藏、路线详情、填写预订、回执和订单这六个视图都在同一个 HTML 里。

## 在同一份原型上继续改

试完第一版，带上刚生成的 HTML，在同一个会话里继续描述改动。下面三句话可以按需要分别使用。

| 想做什么 | 可以直接说 |
| --- | --- |
| 改设计 | 手机上把总价和预订按钮固定在底部，别挡住最后一条路线，其他布局保持不变。 |
| 补交互 | 选到满员日期时显示余位为零，给出下一个可订日期，保留我刚选的人数。 |
| 交给开发 | 按这份 HTML 列出页面、组件、字段和验收步骤，标明哪些数据需要后端提供。 |

有现成工程时，可以再说“把预订页接进当前项目，复用现有组件，保留 HTML 供对照”。原型里的模拟订单适合评审流程，正式上线还要接入实际库存、权限和订单服务。

## 3.1 新增纸间校样

[打开杂志审校工作台](https://xinfengwang.github.io/hifi-html/examples/proof.html)，点正文里的“冷杉”定位意见。标为已解决后，切到“全部”可以重新打开。稿件、插画和意见均为示例内容。

[![纸间审校工作区，左侧选页，中间校样，右侧处理意见](examples/proof.png)](https://xinfengwang.github.io/hifi-html/examples/proof.html)

新版优先按任务布局。旅客预订时先看日期、人数和价格，运营人员审核退款时先看待处理记录和审核动作。可选的浏览器检查会在 `visualNotes` 中提示装饰重复、文案空泛和小字号长文等问题，供设计复核。

## 主要能力

| 能力 | 使用方式 |
| --- | --- |
| [八种视觉风格](https://xinfengwang.github.io/hifi-html/start.html#styles) | 对同一应用切换极简、Linear、企业中台、科技大屏、GIS、科研、Bento 和 Material，比较排版、密度与配色 |
| [十类场景](skills/hifi-html/assets/scenes.json) | 根据中英文关键词推荐布局、主流程和验收条件。覆盖地理信息、运营、旅行、零售、预约、审批、仓储、科研、协作和品牌展示。可手动指定 |
| [多页面交互](skills/hifi-html/references/flows.md) | 单文件内用地址栏片段导航，共享状态，支持浏览器前进和后退 |
| 业务规则 | 预订按日期计算库存。监控中新服务从零次调用开始，无采样时不显示虚构延迟 |
| [可选浏览器检查](skills/hifi-html/references/review.md) | 在多个屏宽运行操作步骤，输出截图和报告。可比对参考 PNG，在副本中尝试修复 viewport 和常见宽度问题 |

## 安装

### 用一条命令安装

已安装 Node.js 和 npm 时，可用 [Skills CLI](https://github.com/vercel-labs/skills) 安装标准版。按提示选择目标助手。加 `-g` 可跨项目使用。

```sh
npx skills add xinfengwang/hifi-html --skill hifi-html
```

### 或直接下载 ZIP

| 版本 | 下载大小 | 适合的需求 |
| --- | ---: | --- |
| [标准版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html.zip) | 约 1.26 MiB | 带 49 个 TinyVue 组件，以及 ECharts、Leaflet、Lucide。适合管理台、地图和数据分析 |
| [轻量版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-lite.zip) | 约 87 KiB | 原生 HTML、CSS 和 JS，保留主题、场景、多页面示例与检查脚本，省去第三方库。适合轻量演示 |
| [完整体验包](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-kit.zip) | 约 6.3 MiB | 含两个安装包、六个示例和维护工具。解压后双击 `start.html` |

标准版和轻量版同名，选一个即可。解压后将整个 `hifi-html` 文件夹放到下表中的一个位置。已有同名技能时先备份旧版。

| 助手 | 个人技能目录 | 仅当前项目 | 调用方式 |
| --- | --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/` | `.agents/skills/` | `$hifi-html` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` | `.claude/skills/` | `/hifi-html` |

Windows 用户可在资源管理器地址栏输入 `%USERPROFILE%\.agents\skills`。以 Codex 为例，安装后应能找到 `~/.agents/skills/hifi-html/SKILL.md`。新建会话后输入调用词和需求。若仍找不到，检查是否多套了一层同名文件夹。

下载了完整体验包或克隆了仓库，也可在解压目录或仓库根目录任选一条执行。安装脚本只复制技能，遇到同名目录会停止。

```sh
node install.mjs codex
node install.mjs claude
```

手动复制和打开示例不需要 Node.js。使用场景规划器、随附打包器或本地安装脚本需要 Node.js 18+，无需在项目中执行 `npm install`。调用模型可能需要联网。

## 六个在线示例

| 在线示例 | 试一试 | 技术选型 |
| --- | --- | --- |
| [纸间校样](https://xinfengwang.github.io/hifi-html/examples/proof.html) | 切换稿件、定位原文、导出审校意见 | 原生 JS、Canvas 插画、本地存储 |
| [山行 Roam](https://xinfengwang.github.io/hifi-html/examples/roam.html) | 改日期、选人数、预订、刷新、取消 | 多页面路由、主题切换、本地存储 |
| [云图 GIS](https://xinfengwang.github.io/hifi-html/) | 搜索“博物馆”，调整周边分析半径，导出 GeoJSON | 原生 SVG、模拟地理数据 |
| [空间服务监控](https://xinfengwang.github.io/hifi-html/examples/console.html) | 筛选“高延迟”，观察地图、趋势图和列表，再导出 CSV | Vue 3、TinyVue、ECharts、Leaflet、Lucide |
| [Forma 项目空间](https://xinfengwang.github.io/hifi-html/examples/studio.html) | 新建项目，添加并勾选任务，点击“审核通过” | 原生 JS、SVG、本地存储 |
| [松间咖啡](https://xinfengwang.github.io/hifi-html/examples/coffee.html) | 选冰饮、大杯、两杯，核对 ¥56，提交后查看模拟取餐号 | 移动优先布局、联动插画 |

[![空间服务监控，展示地图、图表和可筛选表格](examples/console.png)](https://xinfengwang.github.io/hifi-html/examples/console.html)

<details>
<summary>查看项目管理和移动点单截图</summary>

[![Forma 项目空间](examples/studio.png)](https://xinfengwang.github.io/hifi-html/examples/studio.html)

<a href="https://xinfengwang.github.io/hifi-html/examples/coffee.html"><img src="examples/coffee.png" width="320" alt="松间咖啡自取点单页"></a>
</details>

所有示例均使用模拟数据。订单、标记、项目或服务配置在浏览器允许时保存在本机。建议使用虚构内容，示例不会发起真实支付或服务发布。

[![云图 GIS 工作台，左侧切换图层，右侧地图支持查找、标绘、测距和测面](examples/gis.png)](https://xinfengwang.github.io/hifi-html/)

想生成类似页面，可以在 Codex 里复制这段需求。

```text
$hifi-html 做一个中文地理信息中台，以地图为主，左侧管理图层。
支持搜索设施、开关图层、测距测面、标绘和周边分析。
调整半径时同步更新地图与点位列表，允许导出 GeoJSON。
用虚构城市和模拟数据，手机端把图层收进抽屉，交付一个离线 HTML。
```

想直接拿到图中的成品，可在 [GIS 源文件页](https://github.com/xinfengwang/hifi-html/blob/main/index.html) 点击 **Download raw file**，再用浏览器打开下载的 `index.html`。示例使用模拟坐标，量测结果仅供体验。

## 如何让结果更贴近项目

- **参考截图**　附上设计图和目标屏幕宽度，说明点击按钮后应发生什么。可以要求助手列出对截图外流程的推断。
- **已有工程**　指定要参考的页面、主题和组件。只想做演示时写明“保留原工程，另存一个 HTML”。要接入项目时明确要求“沿用现有技术栈，直接修改工程”。
- **数据联动**　给出一条能检查的规则，例如“切换仓库后，库存图、缺货清单和导出的 CSV 必须来自同一批数据”。

## 组件与体积

打包器按库组内联依赖。纯原生页面不加载这些库。GIS 示例约 54 KiB，包含四组库的监控示例约 4.55 MiB。一个组内的组件一起加载，请按需求选择。

- [组件清单和最小代码示例](skills/hifi-html/references/libraries.md)
- [OpenTiny 工程接入说明](skills/hifi-html/references/opentiny.md)
- [第三方组件版本与许可声明](skills/hifi-html/assets/vendor/NOTICES.txt)

HiFi HTML 是独立社区项目，采用 [Agent Skills](https://agentskills.io/specification) 目录结构。标准版包含 [TinyVue](https://github.com/opentiny/tiny-vue) 的选用组件。也可查阅 [OpenTiny 官方技能](https://github.com/opentiny/agent-skills)。

## 在本机复现

从仓库或体验包的根目录执行。第一条命令只输出规划建议。第二条把附带的山行模板打包成 `demo.html`，已有同名文件时会停止。第三条检查常见外链和脚本语法。最后一条可选，需要本机的 Playwright 与 Chrome 或 Chromium。

```sh
node skills/hifi-html/scripts/plan.mjs "多页面旅行预订" --theme bento
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/roam demo.html
node skills/hifi-html/scripts/pack.mjs --check demo.html
node skills/hifi-html/scripts/review.cjs demo.html --flow skills/hifi-html/assets/roam/flow.json --out hifi-review
```

浏览器检查只用于可信的本地文件。山行用例有 16 个步骤，其他项目要修改选择器与断言。加 `--fix` 后，工具会对可处理的问题生成修复副本并复测。请在截图和实际操作中确认结果。模型调用可能需要联网，示例和打包器可以离线运行。

<details>
<summary>从源码复现示例和构建安装包</summary>

以下命令从仓库根目录执行。使用 `--force` 会替换对应的示例文件。

```sh
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/gis index.html --force
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/console examples/console.html --force
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/studio examples/studio.html --force
node skills/hifi-html/scripts/pack.mjs --check index.html
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/roam examples/roam.html --force
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/proof examples/proof.html --force
python tools/release.py
```

静态检查只覆盖常见外链和脚本语法。浏览器测试需要本机安装 Playwright 和 Chrome。分发打包脚本使用 Python 3 标准库。

```sh
node tools/smoke.cjs
node tools/check-gis.cjs
node tools/check-libs.cjs
node tools/check-v3.cjs
node tools/check-site.cjs
node tools/check-design.cjs
node tools/measure.cjs
```

仅更新内置库时需要进入 `tools/vendor` 执行 `npm ci --ignore-scripts` 和 `node build.mjs`。更新后检查许可、API 和示例，再生成安装包。

</details>
