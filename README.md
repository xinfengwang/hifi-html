# HiFi HTML

把一句需求、一张截图或一份 PRD 交给 Codex 或 Claude Code，生成**可以操作、可以离线打开的单文件 HTML 原型**。把成品发给同事，对方用浏览器就能试。

**[在线体验四个示例](https://xinfengwang.github.io/hifi-html/start.html)** · [下载标准版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html.zip) · [下载轻量版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-lite.zip) · [查看技能指令](skills/hifi-html/SKILL.md)

## 先试一个例子

在 [云图 GIS 工作台](https://xinfengwang.github.io/hifi-html/) 搜索 **博物馆**，点开蓝色图标，选择 **周边分析**，把半径从 1,500 米调到 5,000 米。观察地图上的圆和结果列表如何同步变化。还可以添加自己的标记，导出 GeoJSON。

[![云图 GIS 工作台，左侧切换图层，右侧地图支持查找、标绘、测距和测面](examples/gis.png)](https://xinfengwang.github.io/hifi-html/)

想生成类似页面，可以在 Codex 里复制这段需求。

```text
$hifi-html 做一个中文地理信息中台，以地图为主，左侧管理图层。
支持搜索设施、开关图层、测距测面、标绘和周边分析。
调整半径时同步更新地图与点位列表，允许导出 GeoJSON。
用虚构城市和模拟数据，手机端把图层收进抽屉，交付一个离线 HTML。
```

想直接拿到图中的成品，可在 [GIS 源文件页](https://github.com/xinfengwang/hifi-html/blob/main/index.html) 点击 **Download raw file**，再用浏览器打开下载的 `index.html`。示例使用模拟坐标，量测结果仅供体验。

## 安装

### 用一条命令安装

已安装 Node.js 和 npm 时，可用 [Skills CLI](https://github.com/vercel-labs/skills) 安装标准版。按提示选择目标助手。加 `-g` 可跨项目使用。

```sh
npx skills add xinfengwang/hifi-html --skill hifi-html
```

### 或直接下载 ZIP

| 版本 | 下载大小 | 适合的需求 |
| --- | ---: | --- |
| [标准版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html.zip) | 约 1.21 MiB | 带 49 个 TinyVue 组件，以及 ECharts、Leaflet、Lucide。适合管理台、地图和数据分析 |
| [轻量版](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-lite.zip) | 约 41 KiB | 原生 HTML、CSS 和 JS，包含 GIS 和项目工作台模板。适合轻量演示 |
| [完整体验包](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-kit.zip) | 约 4.88 MiB | 含两个安装包、四个示例和维护工具。解压后双击 `start.html` |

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

手动复制和打开示例不需要 Node.js。使用随附打包器或本地安装脚本需要 Node.js 18+，无需在项目中执行 `npm install`。调用模型可能需要联网。

## 更多可操作的示例

| 在线示例 | 试一试 | 技术选型 |
| --- | --- | --- |
| [空间服务监控](https://xinfengwang.github.io/hifi-html/examples/console.html) | 筛选“高延迟”，观察地图、趋势图和列表，再导出 CSV | Vue 3、TinyVue、ECharts、Leaflet、Lucide |
| [Forma 项目空间](https://xinfengwang.github.io/hifi-html/examples/studio.html) | 新建项目，添加并勾选任务，点击“审核通过” | 原生 JS、SVG、本地存储 |
| [松间咖啡](https://xinfengwang.github.io/hifi-html/examples/coffee.html) | 选冰饮、大杯、两杯，核对 ¥56，提交后查看模拟取餐号 | 移动优先布局、联动插画 |

[![空间服务监控，展示地图、图表和可筛选表格](examples/console.png)](https://xinfengwang.github.io/hifi-html/examples/console.html)

<details>
<summary>查看项目管理和移动点单截图</summary>

[![Forma 项目空间](examples/studio.png)](https://xinfengwang.github.io/hifi-html/examples/studio.html)

<a href="https://xinfengwang.github.io/hifi-html/examples/coffee.html"><img src="examples/coffee.png" width="320" alt="松间咖啡自取点单页"></a>
</details>

所有示例均使用模拟数据。标记、项目或服务配置在浏览器允许时保存在本机。建议使用虚构内容，示例不会发起真实支付或服务发布。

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

<details>
<summary>从源码复现示例和构建安装包</summary>

以下命令从仓库根目录执行。使用 `--force` 会替换对应的示例文件。

```sh
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/gis index.html --force
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/console examples/console.html --force
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/studio examples/studio.html --force
node skills/hifi-html/scripts/pack.mjs --check index.html
python tools/release.py
```

静态检查只覆盖常见外链和脚本语法。浏览器测试需要本机安装 Playwright 和 Chrome。分发打包脚本使用 Python 3 标准库。

```sh
node tools/smoke.cjs
node tools/check-gis.cjs
node tools/check-libs.cjs
node tools/measure.cjs
```

仅更新内置库时需要进入 `tools/vendor` 执行 `npm ci --ignore-scripts` 和 `node build.mjs`。更新后检查许可、API 和示例，再生成安装包。

</details>
