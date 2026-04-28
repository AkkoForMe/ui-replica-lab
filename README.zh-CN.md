# ui-replica-lab

AI 辅助 UI 截图复刻工作流：把一张 UI 截图变成可分阶段确认、可叠图对比、
可调参数、可交接的复刻结果。

英文版：[README.md](README.md)

```text
原图 -> 分阶段复刻 -> 叠图对比 -> 实验台调参 -> 图片资产交接 -> 最终导出
```

`ui-replica-lab` 不是一次性的截图转代码生成器。它适合原图本身就很重要的场景：
AI 先搭出第一版，人再对照原图审查；复杂视觉可以作为图片资产保留，周围的文本、
布局和 UI 外壳继续通过分阶段复刻保持可编辑。

## 预览

| 实验台 | 叠图对比 | 最终交付 |
| --- | --- | --- |
| ![包含阶段选择、图层控件和 JSON 导出的实验台](docs/images/workbench.png) | ![包含阶段选择和透明度滑块的叠图对比页](docs/images/compare.png) | ![最终导出的复刻页面](docs/images/final.png) |

## 前置要求

- Node.js `^20.19.0` 或 `>=22.12.0`
- npm

## 快速开始：复刻你自己的截图

在仓库根目录下，复制干净的 starter 模板：

PowerShell：

```powershell
Copy-Item -Recurse templates/replica-starter projects/my-replica
cd projects/my-replica
npm install
```

macOS/Linux：

```bash
cp -R templates/replica-starter projects/my-replica
cd projects/my-replica
npm install
```

用你的截图替换 starter 里的占位原图：

```text
projects/my-replica/public/images/original.png
```

建议保持这个文件名不变。starter 已经在这个位置放了一个占位图，所以替换前
也能干净构建。实验台、对比页、文档和 AI 交接都会默认把项目内的
`public/images/original.png` 当成原图。

运行本地实验台：

```bash
npm run dev
```

打开：

```text
http://127.0.0.1:5173/
```

然后对你的 AI 编程助手说：

```text
请按这个仓库的 docs/REPLICA_PROTOCOL.md 和 prompts/main-prompt.md，
分阶段复刻 projects/my-replica/public/images/original.png。
可编辑图层默认值放在 src/data/elements.js。
每个阶段让我在实验台确认。
用 compare.html 做叠图检查。
最终导出到 exports/final.html，并更新 FINAL.md 和 exports/manifest.json。
```

你也可以在聊天里直接粘贴或上传截图，但先保存到稳定路径会更稳：浏览器、
实验台、叠图对比页和之后的新 AI 会话都能引用同一个原图位置。

不要把 `examples/qingxi-replica` 当成新项目模板。它是已经完成的公开 demo，
里面故意保留了 qingxi 专属的阶段文件、最终导出、元数据和图片资产。

## 审查和调参

实验台是这个工作流里的人类确认界面。你可以在里面：

- 切换复刻阶段
- 把复刻结果叠在原图上
- 点击画布图层，或从下拉框选择图层
- 调整位置、尺寸、透明度、圆角、字体、颜色、字距、行距等参数
- 复制导出的 JSON，再发给 AI 固化

AI 应该把确认后的参数写回 `src/data/elements.js`，更新对应的 `stages/`
静态检查点，然后再进入下一阶段。

你也可以不用控件，直接用自然语言描述调整，例如“标题下移 8px”或“卡片颜色
再暖一点”。AI 应该把这些调整应用到同一份可编辑图层数据里。

## 试运行公开 Demo

查看仓库内的 qingxi 示例：

```bash
cd examples/qingxi-replica
npm install
npm run dev
```

打开实验台：

```text
http://127.0.0.1:5173/
```

常用示例文件：

```text
examples/qingxi-replica/public/images/original.png
examples/qingxi-replica/PROCESS.md
examples/qingxi-replica/compare.html
examples/qingxi-replica/exports/final.html
examples/qingxi-replica/exports/manifest.json
```

qingxi 示例使用生成的虚构资产，可以作为公开 demo 发布。

如果要把 demo 发布到静态服务器：

```bash
npm run build:demo
```

把 `deploy/qingxi-demo/` 作为站点根目录上传即可。详见
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)。

## 这个 Demo 证明了什么

`examples/qingxi-replica` 不只是最终页面，它保留了完整证据链：

- `public/images/original.png` 是原图
- `stages/` 保存每个已确认阶段
- `compare.html` 可以把任意阶段叠在原图上检查
- `src/data/elements.js` 保存可编辑图层默认值
- `public/images/hero-card-art.png` 演示图片资产交接
- `exports/final.html` 是最终交付文件
- `FINAL.md` 和 `exports/manifest.json` 帮助新会话或协作者接手

## 核心思路

这个项目把复刻过程保留下来，而不是只留下一个最终 HTML。

1. 把参考截图放进项目。
2. 让 AI 分析画布、图层、颜色、字体和缺失资产。
3. 按小阶段复刻截图，每个阶段都经过确认。
4. 通过实验台或自然语言调整图层。
5. 把确认后的阶段固化为静态检查点。
6. 将最终结果导出为 `exports/final.html`。

复杂视觉可以作为图片资产放到 `public/images/`，再以可编辑的
`kind: "image"` 图层插回画面。文字、布局和 UI 外壳尽量继续保留为可编辑图层。

## 最终交付约定

每个复刻项目最终应该包含：

```text
FINAL.md
exports/final.html
exports/manifest.json
```

`exports/final.html` 是正式交付文件。`stages/` 里的文件是阶段检查点，不是最终
交付物。

## 仓库结构

```text
ui-replica-lab/
  README.md
  README.zh-CN.md
  CONTRIBUTING.md
  LICENSE
  docs/
    DEPLOYMENT.md
    REPLICA_PROTOCOL.md
    FINAL_OUTPUT.md
    WORKBENCH.md
    images/
  prompts/
    main-prompt.md
  scripts/
    build-demo.mjs
  templates/
    replica-starter/
  skills/
    ui-replica/
      SKILL.md
  examples/
    qingxi-replica/
  projects/
    .gitkeep
```

`examples/qingxi-replica` 是可以公开展示的示例。本地或私有截图项目应该放在
`projects/` 下，这个目录默认不会提交到 git。

## 贡献

见 [CONTRIBUTING.md](CONTRIBUTING.md)。简短版：不要提交私有截图或有版权风险
的素材；公开示例要能复现；提交 PR 前请先跑示例构建。

## 许可证

MIT。见 [LICENSE](LICENSE)。

仓库内的 `examples/qingxi-replica` 资产是生成的虚构公开 demo 资产，可随本仓库
一起使用。私有截图或有版权风险的参考图应放在 `projects/` 或其他本地路径，不要
提交到公开示例里。
