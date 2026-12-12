# 场景与视觉决策

优先沿用用户指定的风格、设计系统和截图。没有明确指定时，运行 `node "<skill>/scripts/plan.mjs" "需求摘要"` 获取候选。匹配仅基于中英文关键词，不上传内容。冲突时按用户的主要动作裁决。例如“地图服务监控”以运维为主时用 `--scene operations`，空间查询为主时用 `--scene geo`。用户指定风格用 `--theme` 覆盖。无法运行 Node 时手动查阅 [场景](../assets/scenes.json) 和 [主题](../assets/themes.json)。匹配不到模板时按任务定制。

在 head 中、样式槽之前加一条 `<!-- hifi:theme research -->`。在 CSS 里主动使用变量，打包器不会重写原有 CSS。只有主题切换器才需要 `<!-- hifi:theme bento all -->` 和 `document.documentElement.dataset.theme = 'linear'`。单主题在 html 上标明相同的 data-theme 可启用定制选择器。

```css
body { margin:0; background:var(--hf-bg); color:var(--hf-ink); font:15px/1.6 var(--hf-display) }
main { width:min(92%,var(--hf-max)); margin:auto; gap:var(--hf-gap) }
article { background:var(--hf-panel); border:1px solid var(--hf-line); border-radius:var(--hf-radius); box-shadow:var(--hf-shadow) }
small { color:var(--hf-muted) }
button { color:var(--hf-on); background:var(--hf-accent); transition:transform var(--hf-duration) ease }
button:hover { transform:translateY(-1px) }
:focus-visible { outline:3px solid var(--hf-accent); outline-offset:3px }
aside { background:var(--hf-soft) }
```

|键|视觉语言|构图与操作|
|---|---|---|
|minimal|Apple 风格极简|主物件居中，标题宽松，单一主按钮。焦点切换保留所选参数。|
|linear|Linear 风格协作|窄导航、紧凑行、快捷筛选与侧栏检查器。键盘可达。|
|enterprise|企业中台|高密度表格、组合筛选、稳定 ID、分页与详情抽屉。|
|screen|科技大屏|深蓝底、青色高亮、主图占半幅，异常与单位常显。|
|geo|GIS 工作台|地图常驻。可收起工具栏、图例和坐标，小屏避免遮住选点。|
|research|科研阅读|衬线标题、长文栏、对齐数据、图注与来源。|
|bento|模块展陈|跨列主卡、并列副卡，按信息优先级重排。|
|material|Material 风格移动|触控优先，圆角操作与选择态，底部栏避开安全区。|

主题是原创建议，品牌名只表达风格方向。除变量外要落实布局差异。控件实现 hover、focus-visible、active、disabled、错误与忙碌反馈；触屏不能依赖悬停。尊重减少动画偏好。
