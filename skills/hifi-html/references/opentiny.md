# 在 OpenTiny 项目中使用

[OpenTiny](https://github.com/opentiny) 包含多个项目。先读工作区的 package.json、锁文件、路由和一个相似页面，按用户要的交付物选择。

## 可双击的 HTML

用户要求用真实 TinyVue 时，若技能包含 assets/vendor/tiny.js，可按同级 libraries.md 的 tiny 组直接离线打包。核对组件范围和主题。

从已有项目提取颜色变量、密度、栅格、菜单层级、字段与状态约定，用 HTML/CSS/JS 实现对应行为。输出里说明原型使用原生模拟。若明确要求实际组件，使用项目中已安装的版本构建后内联产物，检查字体、动态块、公共路径及 file:// 加载。无法内联时明确指出限制，不把裸模块导入写进离线成品。

|现有页面|独立原型的等价行为|
|---|---|
|TinyPro 列表与详情|沿用实际导航、页签和面包屑层级。可用 hash 保存当前视图，返回恢复列表条件|
|TinyVue Grid、Pager|语义表格配排序按钮，先过滤再排序再分页，按稳定 ID 选择行。更换条件校正页码|
|Form、FormItem、Select|复用标签、必填条件和错误消息。提交聚焦首个错误，取消还原原值|
|DialogBox、Drawer|用 dialog 管理焦点和退出。编辑临时副本，确认后一次性更新来源数据|

## 工程内实现

- [TinyVue](https://github.com/opentiny/tiny-vue) 同时支持 Vue 2 和 Vue 3。遵循项目现有注册、主题和按需加载方式。以下为已使用 Vue 3 和 @opentiny/vue 的页面片段，合并进现有组件时避免重复注册。

```vue
<script setup>
import { ref } from 'vue'
import { Button as TinyButton } from '@opentiny/vue'
const saved = ref(false)
</script>
<template>
  <TinyButton type="primary" @click="saved = !saved">
    {{ saved ? '取消收藏' : '收藏项目' }}
  </TinyButton>
</template>
```

- 复杂表格、表单事件以当前依赖的类型声明和仓库示例为准。已装官方 [tiny-vue-skill](https://github.com/opentiny/agent-skills) 时可查它的组件资料。无需为使用本技能安装它。
- [TinyPro](https://github.com/opentiny/tiny-pro) 中沿用现成的路由、权限、i18n 和 mock 层，只接入需求涉及的模块，使用项目已有命令验证。
- [GenUI SDK](https://github.com/opentiny/genui-sdk) 适合运行时渲染模型生成的界面。用户明确需要这种能力时核对本地 renderer、materials 与 schema 版本，限制可用组件和动作。单次生成 HTML 无须模型服务。不要在浏览器嵌入密钥或执行模型给出的脚本字符串。
