# 按需使用离线组件库

完整技能已包含浏览器发行文件和第三方声明。仅需 Node.js 18+ 调用 pack.mjs，无需安装 npm 依赖或使用 CDN。浏览器打开成品无需 Node.js。没有 Node.js 时可以直接编写原生 HTML。**不要把压缩库、生成的单文件或锁文件读入模型上下文**，只读这份索引和所需的短源码。

## 选择库

在源 index.html 的 head 中、样式槽之前，加一条声明。例如只做报表可用 `<!-- hifi:libs charts -->`。多个名称用空格隔开。未声明的库不会加载。按库组打包，组内的功能一起内联。由 pack.mjs 自动附带 NOTICES.txt。

|名称|浏览器全局对象|按场景选择|
|---|---|---|
|tiny|Vue 3.5.47、TinyVue 3.32.0|复杂表格、分页、树、日期、表单和弹层。已含 Vue 编译器和配套 CSS。|
|charts|echarts 6.1.0|需要坐标轴、悬停提示、缩放或数据联动时使用。简单进度条优先原生元素。|
|map|L 1.9.4|Leaflet 平移缩放、图层和矢量要素。库本身不含地理数据。|
|icons|lucide 1.90.0|图标较多时统一使用。仅一两个图标可直接内联 SVG。|

### 最小可运行示例

源 index.html 如下。Vue 的 DOM 模板必须用短横线标签且显式闭合。模板是程序的一部分，外部输入当数据处理。

```html
<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<!-- hifi:libs tiny -->
<!-- hifi:styles -->
<title>任务分配</title>
</head>
<body>
<div id="app" v-cloak>
  <tiny-input v-model="query" placeholder="搜索任务" clearable></tiny-input>
  <tiny-grid :data="filtered" row-id="id">
    <tiny-grid-column field="name" title="任务"></tiny-grid-column>
    <tiny-grid-column title="状态"><template #default="{row}">
      <tiny-button @click="toggle(row.id)">{{row.done?'恢复':'完成'}}</tiny-button>
    </template></tiny-grid-column>
  </tiny-grid>
</div>
<!-- hifi:script -->
</body>
</html>
```

app.js 中使用稳定 ID，向网格传行副本，避免持久化内部属性。

```js
const {ref,computed}=Vue
Vue.createApp({setup(){
  const query=ref(''), rows=ref([{id:1,name:'复核范围',done:false}])
  const filtered=computed(()=>rows.value.filter(r=>r.name.includes(query.value.trim())).map(r=>({...r})))
  function toggle(id){const r=rows.value.find(x=>x.id===id); r.done=!r.done}
  return {query,filtered,toggle}
}}).use(TinyVue).mount('#app')
```

style.css 可从 `[v-cloak]{display:none} #app{max-width:880px;margin:5vw auto}` 起步。独立网页可用 TinyVue 的 CSS 变量适配品牌色。已存在 Vue 工程时用该工程的组件引入方案，不要再注入第二份 Vue。

### 已注册的 49 个 TinyVue 组件

名称在 JS 中加 Tiny 前缀，HTML 中使用 tiny- 前缀，例如 GridColumn 对应 tiny-grid-column。

- 输入与选择：Button、Input、Numeric、Select、Option、Checkbox、CheckboxGroup、Radio、RadioGroup、RadioButton、Switch、DatePicker、TimePicker、Slider、Rate、Search、Transfer。
- 表单与数据：Form、FormItem、Grid、GridColumn、Pager、Tree、Progress、Steps、TimeLine。
- 布局与导航：Tabs、TabItem、Collapse、CollapseItem、Breadcrumb、BreadcrumbItem、Dropdown、DropdownMenu、DropdownItem、Link、Carousel、CarouselItem、Card。
- 反馈与信息：Tag、Badge、Alert、DialogBox、Drawer、Popover、Tooltip、Popconfirm、Skeleton、UserHead。

当前是选用组件集合。需要其他组件时先查项目已有依赖。表格先过滤，再排序、分页。Drawer 用 v-model:visible 控制，草稿与原值分开。**不要存储 TinyGrid 注入行对象的内部字段**，保存时显式列出业务字段，刷新后按 ID 校验首行及页码。

### 图表、地图、图标

- charts 用 `echarts.init(el)`，容器定高，数据变化用 setOption，容器变化用 resize，销毁时 dispose。单位、日期、筛选范围要与表和导出文件一致。
- map 离线用 `L.map(el,{crs:L.CRS.Simple})` 配合内嵌 SVG 图像与模拟局部坐标。使用真实经纬度数据时去掉 Simple，区分 GeoJSON 的经纬顺序和 Leaflet 的纬经顺序，按实际数据范围 fitBounds。禁止默默连接外部瓦片。默认图标若依赖文件路径，改用 circleMarker 或含 data URI 的图标。
- 图表和地图都应等容器真正可见后初始化。Vue 使用 v-cloak 时在 onMounted 回调中先 await Vue.nextTick()。切换隐藏页签后给 Leaflet 调用 invalidateSize()，再设置范围。切勿把 HTML 字符串中的任意用户输入交给弹层，优先用 textContent。
- icons 可用 `lucide.createIcons({icons:lucide.icons})` 渲染 `<i data-lucide="search"></i>`，Vue 中参照下方示例的 Glyph 渲染函数，避免重复改写框架管理的节点。纯图标按钮添加 aria-label。
- [空间服务监控源码](../assets/console/index.html) 与同目录 app.js、style.css 展示了四库联动。改造时复制三份源文件到项目目录，移除不需要的区域、逻辑和库名，使用自己的数据模型、风格和存储键。

参照 [TinyVue](https://github.com/opentiny/tiny-vue)、[Vue](https://github.com/vuejs/core)、[ECharts](https://echarts.apache.org/handbook/en/basics/import/)、[Leaflet](https://leafletjs.com/examples/quick-start/) 与 [Lucide](https://lucide.dev/guide/packages/lucide) 的文档。
