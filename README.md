# MT 连接 EA · 图文操作教程

双击 `index.html` 或 `打开教程.cmd`，即可在浏览器中使用，不需要安装依赖、不需要联网。

这是正常的分支讲解教程。原文件夹里的素材保持原样，网页使用独立复制的素材。

## 文件分工

| 路径 | 用途 |
| --- | --- |
| `index.html` | 页面结构 |
| `css/styles.css` | 所有样式，按区域分节，窄屏适配单独放在末尾 |
| `js/app.js` | 系统识别、版本切换、步骤目录、浏览位置、截图放大等交互 |
| `data/guide.js` | **日常编辑入口：教程文字、分支、步骤、截图编号** |
| `data/images.js` | 图片编号和实际文件名的对应关系，更新工具自动生成 |
| `assets/screenshots/` | 复制的截图，沿用 `1.2.1.png` 等原始文件名 |
| `source/000init.txt` | 原始文稿的备份，供对照整理 |
| `tools/sync-assets.ps1` | 从上一级原素材文件夹复制新增的编号图片 |

## 当前分支

- 首次识别桌面系统，可手动切换；再次打开保留上次选择。手机或无法识别的设备默认查看 Windows 教程。
- Windows：提供下载与安装、MT4 / MT5 登录、MT4 / MT5 连接 EA。
- MT4 和 MT5 的 EA 连接各有六个步骤，沿用“黄金猎鹰”作为示例；MT5 需要准备对应的 `.ex5` 文件。
- 系统仅保留 Windows / macOS；macOS 标记“待补充”，已删除 iOS / Android 分支。
- 章节使用顶部标签切换，步骤目录只显示编号和标题。已移除顶部连接示意图、预览标记、英文装饰、常见问题区和页脚。
- 点击步骤目录中的标题直接切换；已移除完成勾选框、底部步骤计数、上下步按钮、完成页面和进度提示。
- 教程正文按 `000init.txt` 完整整理；导航、黄金品种和交易品种窗口的排查说明默认折叠，点击标题查看完整解释和配图。
- 正文随屏幕宽度展开，截图和大图窗口按图片比例适应可用空间，减少两侧白边。
- 记住各分支上次浏览的步骤，不记录完成状态。
- 教程不会下载或运行程序，也不会连接真实交易账户。

## 继续补图片

1. 继续把图片放在原目录 `MTeaTrain`，保留原编号，例如 `3.1.png`、`3.4.1.png`。
2. 双击本目录的 `更新图片.cmd`，它会复制图片并更新图片清单。不会改动原目录。
3. 刷新网页。旧的“网页服务器提示”独立截图位置已移除，服务器选择的解释仍完整保留。MT4 服务器截图为 `2.4`，MT5 为 `2.5`。当前 30 张图片均已关联。

MT5 的 EA 说明已补到原目录 `000init.txt` 和网页，新增截图沿用同样的数字命名格式：`4.1`、`4.2`、`4.3`、`4.3.1`、`4.3.2`、`4.3.3`、`4.4.1`、`4.4.2`、`4.4.3`、`4.5`。十张图片均已从本机 MT5 真实界面截取，文字中的“导航”“普通”“输入”等名称也已按截图对应调整。后续更换图片时，保留同名文件，运行 `更新图片.cmd` 即可。

也可直接把图片放入 `assets/screenshots/`，然后运行 `更新图片.cmd` 登记编号。支持 `.png`、`.jpg`、`.jpeg`、`.webp`，也可以在 `data/images.js` 中手动登记文件名。图片编号必须唯一，不要让同一编号对应多个扩展名。网页会先根据图片清单判断图片是否存在，避免缺图时破图或页面跳动。

更新工具会复制最新版 txt 到 `source/000init.txt`，**不会自动把自由格式 txt 转换为教程步骤**。网页文字以 `data/guide.js` 为准，这样可避免新增文稿时意外改变分支关系。你可以继续补充原 txt，后续据此整理进入配置。

## 修改文字、步骤与分支

打开 `data/guide.js`，所有内容按系统 → 章节 → MT 版本排列。

```js
// 一个步骤的格式：id 应保持唯一且稳定。
{
  id: "data-folder",
  title: "打开数据文件夹",
  paragraphs: ["这里填写操作说明。", "需要时可以继续添加段落。"],
  images: [{ id: "3.1", caption: "从“文件”菜单打开数据文件夹" }]
}
```

- `images` 可放多张截图，只填编号，不用改照片文件名。
- 简洁版目录只显示 `title`；旧配置中的 `summary`、`trail` 不再显示。
- `tip` 可添加提示；`help` 可添加折叠的排查说明。
- `imagesByVersion` 可在同一步分别使用 MT4 / MT5 截图。
- `paragraphsByVersion` 可在同一步分别填写 MT4 / MT5 的完整正文。
- `help` 默认折叠，当前配置为 `open: false`；需要某一项默认展开时，再设为 `open: true`。
- `tutorials.windows.ea.MT4` 和 `tutorials.windows.ea.MT5` 分别保存两个版本的 EA 教程。
- 补 macOS 时，在 `tutorials` 中添加 `macos`，结构参考 `windows`，再把 `platforms` 对应项的 `ready` 改为 `true`。
- `install`、`login`、`ea` 是三个章节；`"*"` 表示 MT4 / MT5 通用内容，也可以分别配置版本。
- 修改后保存、刷新浏览器即可，无需构建。

网页会把配置中的文字当普通文本显示。文稿中的操作说明仅作为教程内容，不会被执行。

## MT5 操作核对资料

MT5 分支按照 MetaTrader 5 帮助核对目录、文件格式、加载方式和权限；页面仍使用原有教程结构。

- [数据文件夹、MQL5 / Experts 和 EX5 格式](https://www.metatrader5.com/zh/terminal/help/algotrading/autotrading)
- [EA 加载到图表、参数和自动交易开关](https://www.metatrader5.com/zh/terminal/help/algotrading/trade_robots_indicators)
- [交易品种和市场报价列表](https://www.metatrader5.com/zh/terminal/help/trading/market_watch)
- [导航器、市场报价的快捷键](https://www.metatrader5.com/zh/terminal/help/start_advanced/hotkeys)
