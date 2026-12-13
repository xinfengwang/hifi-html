# HiFi HTML 3.1

[简体中文](README.md) · English　｜　[Live demos](https://xinfengwang.github.io/hifi-html/start.html) · [Try eight themes](https://xinfengwang.github.io/hifi-html/start.html#styles) · [Standard ZIP](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html.zip) · [Lite ZIP](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-lite.zip)

**Turn one sentence into an interactive, high-fidelity HTML prototype. No frontend framework knowledge required.**

[Install the skill](#install) in Codex or Claude Code and describe what someone should be able to do. You can also attach a screenshot, a spec or an existing project. The default output is a single HTML file you can open offline.

```text
$hifi-html Make a weekend trip page where I can pick a date and party size, see the total, book and cancel.
```

[![Roam recording showing theme switching, trip selection, pricing and booking](examples/walkthrough.gif)](https://xinfengwang.github.io/hifi-html/examples/roam.html)

**[Try Roam](https://xinfengwang.github.io/hifi-html/examples/roam.html)** · Open the first mountain trip, change the party size to two and check the total of ¥1,360. Book with a fictional nickname, reload, cancel and check that the seats return to the original date. The demos have Chinese interfaces. Ask your agent for any interface language.

## Install

With Node.js and npm, run the following command and select your agent. Add `-g` for a global install.

```sh
npx skills add xinfengwang/hifi-html --skill hifi-html
```

For manual installation, choose one edition and extract the entire `hifi-html` folder into one of the directories below. Back up an existing installation before updating. Open a new session and check that `hifi-html/SKILL.md` sits directly under the skills directory.

| Agent | Personal directory | Project directory | Invocation |
| --- | --- | --- | --- |
| Codex | `~/.agents/skills/` | `.agents/skills/` | `$hifi-html` |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` | `/hifi-html` |

- [Standard](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html.zip) includes 49 TinyVue components plus ECharts, Leaflet and Lucide. The packer inlines only the selected library groups. A native page can skip every group.
- [Lite](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-lite.zip) keeps the themes, scenario planner, native examples and review tools. It omits third-party bundles and the monitoring template.
- [Offline kit](https://github.com/xinfengwang/hifi-html/releases/latest/download/hifi-html-kit.zip) contains both ZIPs, six runnable demos, source and maintenance tools. Open `start.html`. From the kit or repository root, `node install.mjs codex` or `node install.mjs claude` copies Standard into a new personal skill directory.

Manual installation and viewing the output need no Node.js. The bundled installer, planner and packer use Node.js 18+ with no package installation. Your agent may need a network connection for model inference.

## Keep working on the same prototype

Give the agent the current HTML and ask for one change at a time.

- **Refine the design.** “Keep the total and booking button visible on mobile without covering the last trip.”
- **Extend the flow.** “If the selected date is sold out, suggest the next available date and keep the party size.”
- **Prepare for development.** “List the views, components, data fields and acceptance tests. Identify which actions need a backend.”

When you're ready, ask the agent to integrate the approved page into your existing project and reuse its components. Keep the original HTML for comparison. Production booking still requires real inventory, authorization and order services.

## What you can try

| Demo | Interaction |
| --- | --- |
| [Print proof](https://xinfengwang.github.io/hifi-html/examples/proof.html) | Locate comments in the manuscript, resolve and reopen them, then export the notes. |
| [Roam](https://xinfengwang.github.io/hifi-html/examples/roam.html) | Navigate six linked views, switch themes, book and cancel. |
| [GIS workspace](https://xinfengwang.github.io/hifi-html/) | Search for 博物馆, change the analysis radius and export GeoJSON. |
| [Service monitor](https://xinfengwang.github.io/hifi-html/examples/console.html) | Filter the map, chart and table together. New services start with zero calls and no invented latency. |
| [Forma](https://xinfengwang.github.io/hifi-html/examples/studio.html) | Create a project, add tasks and check the progress indicator. |
| [Coffee pickup](https://xinfengwang.github.io/hifi-html/examples/coffee.html) | Order two large iced drinks and check the ¥56 total. |

[![Geospatial workspace with layers, map and analysis tools](examples/gis.png)](https://xinfengwang.github.io/hifi-html/)

All data is simulated. Use fictitious inputs. Where available, browser storage keeps local changes. The demos have no payment processing or backend synchronization.

## Design for the task

[Try the print proof](https://xinfengwang.github.io/hifi-html/examples/proof.html) in your browser. Select highlighted text to locate the matching comment, resolve it, reopen it or export the notes. The editorial content is fictional.

The planner separates the task (`surface` and `composition`) from the visual theme. Booking a trip and reviewing refund requests need different layouts. The browser report adds optional `visualNotes` for repetitive containers, excessive decoration, generic copy and small text. Use the screenshot and brief to decide whether to change the design.

## How it works

1. The local [planner](skills/hifi-html/scripts/plan.mjs) matches English and Chinese keywords against [ten scenarios](skills/hifi-html/assets/scenes.json). It suggests a starting point, workflow and checks. Override with `--scene` or `--theme`. Run with `--list` for available keys.
2. The agent adapts layout, typography and controls using [eight themes](skills/hifi-html/assets/themes.json). Explicit requirements and reference designs take priority.
3. For a multi-view workflow, the agent uses hash navigation and shared state. Check totals, inventory, reloads and cancellations across views.
4. The packer embeds styles, scripts and optional library groups. The optional review tool exercises trusted local files, captures screenshots and reports issues.

Run these commands from the kit or repository root. The first prints a plan. The second builds the supplied example and stops if the target exists. The third checks external references and script syntax.

```sh
node skills/hifi-html/scripts/plan.mjs "Multi-page travel booking" --theme bento
node skills/hifi-html/scripts/pack.mjs skills/hifi-html/assets/roam demo.html
node skills/hifi-html/scripts/pack.mjs --check demo.html
node skills/hifi-html/scripts/review.cjs demo.html --flow skills/hifi-html/assets/roam/flow.json --out hifi-review
```

The last command requires Playwright and Chrome or Chromium. Adapt the 16-step flow to your own selectors and assertions. Use `--reference image.png` with a matching first viewport to inspect pixel differences. With `--fix`, the tool can try viewport and common width fixes on a copy, then retest it. Review screenshots and business logic manually before delivery.

[Skill instructions](skills/hifi-html/SKILL.md) · [Offline libraries](skills/hifi-html/references/libraries.md) · [Third-party notices](skills/hifi-html/assets/vendor/NOTICES.txt) · [Releases](https://github.com/xinfengwang/hifi-html/releases)

HiFi HTML is an independent community project using the [Agent Skills](https://agentskills.io/specification) format and selected components from [OpenTiny TinyVue](https://github.com/opentiny/tiny-vue).
