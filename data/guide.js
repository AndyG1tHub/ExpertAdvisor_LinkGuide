/*
 * 教程内容配置：日常修改文字、步骤和截图，只需要编辑这个文件。
 * images 中的 id 对应原截图编号，例如 "3.4.1" 对应 assets/screenshots/3.4.1.png。
 * 尚未补图的编号可以先保留，页面会自动显示待补充位置。
 * paragraphs 是普通文字；paragraphsByVersion 是分版本正文；help 是排查说明。
 * help 默认折叠；需要默认展开的单项可设置 open: true。
 * platforms 中 ready 表示该平台已有教程；新增分支的格式见本目录外的 README.md。
 */
window.MT_GUIDE = {
  platforms: [
    { id: "windows", name: "Windows", ready: true },
    { id: "macos", name: "macOS", ready: false }
  ],
  chapters: [
    { id: "install", title: "下载与安装" },
    { id: "login", title: "登录交易账户" },
    { id: "ea", title: "连接 EA" }
  ],
  // * 为当前平台下的通用版本；MT4 / MT5 可分别配置。
  tutorials: {
    windows: {
      install: {
        "*": {
          intro: "先准备好交易终端，再继续登录和连接 EA。以下为 Windows 安装流程。",
          steps: [
            { id: "download", title: "获取安装包", summary: "在下载中心选择 Windows 版本", paragraphs: ["打开官网或 App，在侧边栏点击“下载中心”，可选择对应版本（安卓 / iOS / Mac / Windows）下载 MT。", "以下以 Windows 为例：选择 Windows 版本下载，下载后得到安装包。"], images: [{ id: "1.1", caption: "下载后的安装包" }] },
            { id: "extract", title: "解压并打开安装程序", summary: "找到压缩包中的 .exe 文件", paragraphs: ["找到下载好的压缩包并解压，然后打开其中的安装程序 .exe 文件。"], images: [{ id: "1.2", caption: "解压后，找到安装程序" }] },
            { id: "protection", title: "处理安装提示", summary: "出现 Windows 保护提示时", paragraphs: ["如果出现 Windows 安装保护提示，先点击“更多信息”（截图 1.2.1），再点击“仍要运行”（截图 1.2.2）。"], images: [{ id: "1.2.1", caption: "点击“更多信息”" }, { id: "1.2.2", caption: "点击“仍要运行”" }] },
            { id: "finish-install", title: "完成安装", summary: "选择语言和安装位置", paragraphs: ["根据安装界面选择语言、安装位置，然后点击“安装”完成安装。"], images: [{ id: "1.3", caption: "选择语言、安装位置并安装" }] }
          ]
        }
      },
      login: {
        "*": {
          intro: "确认交易终端版本，再使用你的交易账号登录。",
          steps: [
            { id: "open-login", title: "打开账户登录窗口", summary: "文件 / 登录到交易账号", paragraphs: ["在交易终端主界面左上角点击“文件”，再选择“登录到交易账号”。"], imagesByVersion: { MT4: [{ id: "2.1", caption: "MT4：登录到交易账户" }], MT5: [{ id: "2.2", caption: "MT5：登录交易账户" }] } },
            { id: "credentials", title: "找到交易账号", summary: "在首页的“交易账户”中查看", paragraphs: ["交易账号在客户中心“首页”下面的“交易账户”中查看。", "密码是 CRM 的注册密码。"], images: [{ id: "2.3", caption: "在首页找到交易账户" }] },
            {
              id: "server", title: "选择对应的服务器",
              summary: "根据版本和账户类型选择",
              paragraphsByVersion: {
                MT4: [
                  "服务器选择客户中心网页提示的服务器。",
                  "MT4：真实账户选择“Wisuno-Live”，模拟账户选择“Wisuno-Demo”（截图 2.4）。",
                  "建议勾选“保存密码”，以便以后快速登录。"
                ],
                MT5: [
                  "服务器选择客户中心网页提示的服务器。",
                  "MT5：选择“Wisuno-MT5”（截图 2.5）。",
                  "建议勾选“保存密码”，以便以后快速登录。"
                ]
              },
              accountSelector: true,
              serverByVersion: {
                MT4: { live: "Wisuno-Live", demo: "Wisuno-Demo" },
                MT5: { live: "Wisuno-MT5", demo: "Wisuno-MT5" }
              },
              imagesByVersion: {
                MT4: [{ id: "2.4", caption: "MT4 服务器选择" }],
                MT5: [{ id: "2.5", caption: "MT5 服务器选择" }]
              }
            }
          ]
        }
      },
      ea: {
        MT4: {
          intro: "以下以“黄金猎鹰”的 MT4 版本为例。请先完成交易终端安装和账户登录，再按顺序连接 EA。",
          steps: [
            { id: "data-folder", title: "打开数据文件夹", summary: "在 MT4 的“文件”菜单中打开", paragraphs: ["打开 MT4，在左上角点击“文件”，再选择“打开数据文件夹”。"], trail: ["文件", "打开数据文件夹"], images: [{ id: "3.1", caption: "从“文件”菜单打开数据文件夹" }] },
            {
              id: "copy-ea", title: "放入 EA 程序文件",
              summary: "将 MT4 版本的 .ex4 文件放入 Experts",
              paragraphs: ["在打开的数据文件夹中，进入“MQL4”，再进入“Experts”。将“黄金猎鹰”的 MT4 版本 .ex4 文件复制并粘贴到这里。"],
              path: "MQL4 / Experts",
              tip: "请使用与 MT4 对应的 .ex4 文件。",
              images: [{ id: "3.2", caption: "将 .ex4 文件放入 MQL4 / Experts 文件夹" }]
            },
            {
              id: "refresh", title: "刷新导航列表",
              summary: "让新加入的 EA 出现在导航中",
              paragraphs: ["回到 MT4 窗口，在“导航”中选择刷新，就会出现对应的 EA 程序。"],
              images: [{ id: "3.3", caption: "在导航的“EA 交易”列表中右键刷新" }],
              help: [{
                title: "如果左侧没有“导航”窗口",
                open: false,
                text: "如果左侧没有“导航”，在“显示”菜单中勾选打开。截图中的菜单项名称为“导航器”（截图 3.3.1）。",
                images: [{ id: "3.3.1", caption: "在“显示”菜单中打开导航器" }]
              }]
            },
            {
              id: "attach", title: "将 EA 加载到图表",
              summary: "拖动到对应的交易品种图表",
              paragraphs: ["在“导航”的“EA 交易”下找到程序，将它拖动到对应的交易图表上。"],
              help: [
                {
                  title: "如果右侧“交易品种”没有黄金",
                  open: false,
                  text: "如果右侧“交易品种”没有黄金，打开“显示”中的“交易产品列表”，在“交易品种”中找到“Metal”下的“XAUUSD”，并设为显示。截图中对应的名称为“交易品种列表”和“Metals”（截图 3.3.2）。",
                  images: [{ id: "3.3.2", caption: "在 Metals 分类中显示黄金 XAUUSD" }]
                },
                {
                  title: "如果没有“交易品种”窗口",
                  open: false,
                  text: "如果没有“交易品种”窗口，同样在“显示”菜单中打开。截图中对应的菜单项为“市场报价”（截图 3.3.3）。",
                  images: [{ id: "3.3.3", caption: "在“显示”菜单中打开市场报价" }]
                }
              ]
            },
            {
              id: "permission", title: "允许 EA 自动交易",
              summary: "在弹出窗口中完成权限设置",
              paragraphs: ["在弹出的设置对话框中，进入“常用”，勾选“允许实时自动交易”。"],
              trail: ["EA 设置", "常用", "允许实时自动交易"],
              images: [
                { id: "3.4.1", caption: "EA 设置窗口：关于" },
                { id: "3.4.2", caption: "在“常用”中勾选“允许实时自动交易”" },
                { id: "3.4.3", caption: "EA 的输入参数界面" }
              ]
            },
            {
              id: "enable", title: "开启自动交易",
              summary: "完成最后一个开关设置",
              paragraphs: ["点击 MT4 上方交易工具栏中的“自动交易”，就可以开始自动交易了。"],
              images: [{ id: "3.5", caption: "在工具栏中开启自动交易" }]
            }
          ]
        },
        MT5: {
          intro: "以下以“黄金猎鹰”的 MT5 版本为例。先准备好对应的 .ex5 文件，并完成 MT5 安装和账户登录，再按顺序连接 EA。",
          steps: [
            {
              id: "data-folder", title: "打开数据文件夹",
              summary: "在 MT5 的“文件”菜单中打开",
              paragraphs: ["打开 MT5，在左上角点击“文件”，再选择“打开数据文件夹”。"],
              trail: ["文件", "打开数据文件夹"],
              images: [{ id: "4.1", caption: "MT5：打开数据文件夹" }]
            },
            {
              id: "copy-ea", title: "放入 EA 程序文件",
              summary: "将 MT5 版本的 .ex5 文件放入 Experts",
              paragraphs: ["在打开的数据文件夹中，进入“MQL5”，再进入“Experts”。将准备好的“黄金猎鹰”MT5 版本 .ex5 文件复制并粘贴到这里。"],
              path: "MQL5 / Experts",
              images: [{ id: "4.2", caption: "将 .ex5 文件放入 MQL5 / Experts 文件夹" }]
            },
            {
              id: "refresh", title: "刷新导航列表",
              summary: "让新加入的 EA 出现在导航器中",
              paragraphs: ["回到 MT5 窗口，在“导航器”的 EA 列表中右键选择“刷新”，然后展开列表，找到刚刚放入的 EA 程序。该分类在不同界面中可能显示为“EA 交易”“智能交易系统”或“Expert Advisors”。"],
              images: [{ id: "4.3", caption: "在 MT5 导航器中刷新 EA 列表" }],
              help: [{
                title: "如果左侧没有“导航”窗口",
                open: false,
                text: "在顶部“查看”菜单中打开“导航”，也可按 Ctrl+N 打开，然后在 EA 列表中刷新。这个窗口也称为“导航器”。",
                images: [{ id: "4.3.1", caption: "在“查看”菜单中打开“导航”" }]
              }]
            },
            {
              id: "attach", title: "将 EA 加载到图表",
              summary: "拖动到对应的交易品种图表",
              paragraphs: ["先打开要使用的交易品种图表，再在“导航器”的 EA 列表中找到程序，将它拖动到该图表上。"],
              help: [
                {
                  title: "如果“市场报价”中没有黄金",
                  open: false,
                  text: "在“市场报价”窗口中右键，打开“交易品种”（Symbols），也可从“查看”菜单进入。搜索“XAUUSD”，找到对应的黄金品种后双击，将它加入报价列表，再打开该品种的图表。也可以从贵金属分类中查找，本截图中的分类为“Metals”，具体分类名称以当前服务器显示为准。",
                  images: [{ id: "4.3.2", caption: "在 MT5 的交易品种列表中显示黄金 XAUUSD" }]
                },
                {
                  title: "如果没有“市场报价”窗口",
                  open: false,
                  text: "在顶部“查看”菜单中打开“市场报价”，也可按 Ctrl+M 打开交易品种报价列表。",
                  images: [{ id: "4.3.3", caption: "在“查看”菜单中打开市场报价" }]
                }
              ]
            },
            {
              id: "permission", title: "允许 EA 算法交易",
              summary: "在 EA 属性中完成权限和参数设置",
              paragraphs: [
                "在弹出的 EA 属性窗口中，进入“普通”选项卡，勾选“允许算法交易”。其他版本可能显示为“常用”“常规”或“通用”；如果交易权限名称为“允许自动交易”，选择对应选项。",
                "在“输入”选项卡（部分版本称“输入参数”）中按 EA 配套说明核对参数，然后点击“确定”，将 EA 加载到图表。"
              ],
              trail: ["EA 属性", "普通", "允许算法交易"],
              images: [
                { id: "4.4.1", caption: "MT5 的 EA 属性窗口：普通" },
                { id: "4.4.2", caption: "“允许算法交易”选项的位置" },
                { id: "4.4.3", caption: "“输入”选项卡中的 EA 参数" }
              ]
            },
            {
              id: "enable", title: "开启算法交易",
              summary: "启用 MT5 工具栏中的算法交易开关",
              paragraphs: [
                "点击 MT5 上方工具栏中的“算法交易”（Algo Trading），使按钮处于启用状态，EA 就可以按它的策略运行。部分版本的按钮名称为“自动交易”。",
                "图表右上角可查看已加载的 EA 名称和状态图标。如果仍未启用，打开“工具”中的“选项”，在“EA 交易 / 智能交易系统”设置中确认允许算法交易，同时确认该 EA 自己的交易权限也已开启。"
              ],
              images: [{ id: "4.5", caption: "MT5 工具栏中的“算法交易”开关" }]
            }
          ]
        }
      }
    }
  }
};
