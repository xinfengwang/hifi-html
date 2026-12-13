# 离线浏览器验收与修复

仅在本机对可信任的生成文件运行。脚本使用工作项目可解析的 Playwright 和 Chrome 或 Chromium，不上传截图。HTML 成品无需 Playwright。运行前确认输入文件、测试步骤和输出目录，截图可能包含输入内容，用虚构数据。不要把未授权的页面或文件塞进自动测试。没有浏览器工具时如实说明限制。

```sh
node "<skill>/scripts/review.cjs" result.html --out checks/first --size 1440x900,390x844 --flow flow.json --fix
```

- 按实际项目编写步骤。JSON 根为数组，每步 action 支持 click、fill、select、key、visible、hidden、text、count、back、reload。selector 为唯一的 Playwright 选择器，value 为输入、目标文本、选项值或个数。text 为包含匹配。每个视口从独立上下文开始。示例 [山行用例](../assets/roam/flow.json) 仅用于相应模板。
- 无 flow 时只进行首屏检查。至少提供一条主路径，空状态、取消、长文本、刷新或窄屏导航另测。可在两个独立输出目录用不同 flow。断言可观察结果，不能只点按钮。
- report.json 记录脚本异常、控制台错误、外部请求、页面横向溢出、图片解码、重复 ID、缺名按钮与空链接等。退出 0 表示最终检查无所列问题，1 表示仍有发现，2 表示工具或输入问题。脚本按启发式检查，不能证明所有交互都正确。
- visualNotes 是首屏视觉复查建议，单独列出多层大圆角、重复等尺寸容器、密集渐变、套话和小号长文等线索。它不参与退出码或自动修复。请结合截图判断，商品网格、印刷预览、插画或品牌要求都可能是合理例外。没有提示也不代表视觉已经合格。
- 有 PNG 参考图时在第一项写相同的宽高并加 `--reference reference.png`。检查像素差异图（红色表示任一 RGB 通道偏差大于 25）和 changedRatio。尺寸不同会注明跳过。字体抗锯齿、时间和动画会影响比值，不作为还原度分数。先按同尺寸截图比较结构、首行、对齐和裁切，再处理颜色。
- `--fix` 仅尝试在新的输出目录写一份 repaired.html，补 viewport 或常见内容宽度约束，并复跑同一组步骤。原件不变。确认截图无退化再把必要修复移入源文件。不要把隐藏横向滚动当成修复。
- 仍有问题时，定位第一条失败断言和截图，直接修复源文件，重新打包并复跑。优先处理阻断操作和数据错误，再处理视觉细节。对有争议的告警手动复查。最终交付经过验证的版本，说明未覆盖项。

最小步骤示例

```json
[
  {"action":"fill","selector":"#search","value":"不存在的项目"},
  {"action":"visible","selector":".empty"},
  {"action":"click","selector":"[data-reset]"},
  {"action":"count","selector":".card","value":6}
]
```
