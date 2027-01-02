# 更新日志

CC Switch 的重要版本更新记录。

## [4.0.68] - 2027-01-02

提示词现在可以只写一份，让多个应用共用。用量的趋势图和热力图能按模型或应用拆开，一眼看出用量花在了哪里；Codex 直连时，也可以自动跟随供应商更新模型列表。

这一版还修好了中文 Linux 系统上点输入框就卡死、Claude Code 长对话压缩太晚，以及并行工具调用的参数混在一起等问题，并跟进了 Hermes、OpenClaw、Kimi Code 等十多个应用的新版变化。

---

### 升级前请看

下面三种情况需要自己改一下，其他用户直接升级即可。

- **Claude Code 直连或路由时，使用上下文不到 1M 的模型**：新版 Claude Code 把不认识的模型按 1M 计算，可能压缩得太晚，之后每次对话都报错。已经添加的卡片不会自动改，请编辑供应商，在配置编辑框的 `env` 里加上实际窗口大小，例如 `"CLAUDE_CODE_MAX_CONTEXT_TOKENS": "200000"`。火山 Coding Plan、腾讯 Token Plan、百度千帆 Coding Plan、Ollama 等 20 个预设原来没有写，现在新添加时会自动带上。聚合模式升级后会自动写入，没填窗口的模型按 200K 计算。
- **Pi 和 Step Code 使用 Claude Sonnet 5.5 或 Haiku 5.5**：以前从预设添加的卡片，思考参数是旧写法，请求可能报 400。请从预设重新添加一次。
- **在 OpenClaw 的「Agents 配置」里保存过设置**：新版 OpenClaw 不再支持其中的上下文 Token 数，留着它，之后的配置修改都不会生效。看到提示后，打开并保存一次 Agents 面板即可。

### 共用提示词

[#11001](https://github.com/farion1231/cc-switch/pull/11001)，实现 [#9595](https://github.com/farion1231/cc-switch/issues/9595)，见 [#10107](https://github.com/farion1231/cc-switch/issues/10107)

- **怎么用**：在提示词页的应用下拉框里选「共用」，写好内容，勾选要用它的应用。以后修改一次，所有勾选的应用一起更新。
- **不影响各应用自己的提示词**：共用内容加在文件开头或结尾，各应用原来启用的那条照常保留。一个应用可以勾选多条。
- **在别处改过也不会直接覆盖**：共用内容在 CC Switch 之外被改过时，会让你选择保留修改还是恢复。文件里含有 `cc-switch:shared` 的两行注释用来标记范围，请不要改动。

### 用量统计

- **按模型或应用查看用量**（[#9973](https://github.com/farion1231/cc-switch/pull/9973)，实现 [#9970](https://github.com/farion1231/cc-switch/issues/9970)）：趋势图和热力图可以切换「合计」「按模型」「按应用」。热力图的颜色表示当天占比最高的一项，深浅表示总量。
- **Token 数用「万 / 亿」显示**（[#8642](https://github.com/farion1231/cc-switch/pull/8642)，实现 [#8625](https://github.com/farion1231/cc-switch/issues/8625)）：中文、日文和韩文界面不再混用 K / M / B，托盘面板也一样。
- **Antigravity 压缩对话的用量没有计入**（见 [#11208](https://github.com/farion1231/cc-switch/issues/11208)）：现已补上。已经读取过、之后没有新内容的会话不会补算。
- **Pi 的部分用量没有计入**：包括缓存预热和扩展上报的用量。已经读取过的记录不会补算。
- **Gemini Flash 恢复原价**：Gemini 3.6、3.7 和 3.8 Flash 的优惠价已在 2026 年底结束，内置价格同步更新。自己改过的价格不受影响。
- **年度报告刚升级时内容不全**：现在会等命令和提交次数统计完再打开。更新摘要里的入口，看过报告或点叉关闭后就不再出现；「设置 → 关于」里的入口一直保留。

### Codex

- **直连时自动更新模型列表**（[#10514](https://github.com/farion1231/cc-switch/pull/10514)，实现 [#10515](https://github.com/farion1231/cc-switch/issues/10515)、[#7694](https://github.com/farion1231/cc-switch/issues/7694)）：编辑第三方供应商，打开「直连时由 Codex 自动更新模型列表」，供应商增减模型后不用再手动获取。默认关闭，并且只有供应商提供 Codex 格式的模型列表时才能打开。路由和聚合仍使用卡片里填写的列表。
- **自动审批可以跟随主模型**（见 [#11289](https://github.com/farion1231/cc-switch/issues/11289)）：聚合模式下，审批请求可能发到另一家供应商，有时还会报 401，命令无法批准。在「聚合设置」的「自动审批模型」里选「跟随主模型的供应商」，审批就会发给主模型那一家。默认设置不变，改完需要重启 Codex。
- **并行工具调用的参数混在一起**（[#6461](https://github.com/farion1231/cc-switch/pull/6461)，修复 [#6449](https://github.com/farion1231/cc-switch/issues/6449)）：经路由或聚合使用部分 Chat Completions 供应商时，几个工具调用会被拼成一个，之后整个会话一直报 400。Claude Code 也有同样的问题，都已修复。
- **子 agent 读不到任务时，没有说明原因**（见 [#11253](https://github.com/farion1231/cc-switch/issues/11253)）：部分供应商只返回笼统的报错，现在会提示打开经典子 agent 工具。打开后要新建对话才生效，旧对话不行，不用重启 Codex。
- **把远程 MCP 改成本地命令后，Codex 无法加载配置**：残留的远程登录字段会让整份配置失效，现已修复。
- **Windows 上只装了 Codex 桌面版时，「应用」页显示未安装**（见 [#11277](https://github.com/farion1231/cc-switch/issues/11277)）：现在能正确识别。
- **统一会话历史会失去消息预测**（见 [#11210](https://github.com/farion1231/cc-switch/issues/11210)、[#8317](https://github.com/farion1231/cc-switch/issues/8317)）：统一后的会话在 Codex 桌面版里没有「预测下一条消息」，这是 Codex 的限制，开启前的说明里已经写明。
- **换了 ChatGPT 账号后，旧会话不见了**：会话没有丢，Codex 0.168 起只列出当前账号的会话。[手册](https://github.com/farion1231/cc-switch/blob/main/docs/user-manual/zh/5-faq/5.2-questions.md)里新增了找回方法。

### Claude Code

- **通过 Gemini Native 使用网页搜索，搜不到却不说明**（[#9156](https://github.com/farion1231/cc-switch/pull/9156)，修复 [#9059](https://github.com/farion1231/cc-switch/issues/9059)）：这类供应商目前不支持 Claude Code 自带的网页搜索。以前会显示搜索了 0 次，现在会明确报错。
- **ChatGPT 账号停用的型号可以一键替换**：卡片还在使用 `gpt-5.6-sol` 或 `gpt-5.6-terra` 时会有提示，点「换成新型号」即可。Claude Desktop 也支持，使用 API Key 的卡片不受影响。
- **切换后还带着上一家的设置**：上一家的动态请求头脚本，以及自动模式和网页搜索专用的模型，现在会随供应商一起切换。自己设为全局的模型不受影响。
- **切回官方后，已打开的会话报错**：切换成功时会提示用 `/model` 重选模型；如果报 401，再发一次即可。
- **Key 没错，直连却报 401**：新版 Claude Code 改变了 Key 的发送方式，部分中转不认。把「认证字段」改成 `ANTHROPIC_API_KEY` 即可，表单里已加上说明。

### 其他应用

- **Grok Build 2.x 的会话**（[#11066](https://github.com/farion1231/cc-switch/pull/11066)，实现 [#11065](https://github.com/farion1231/cc-switch/issues/11065)）：会话页现在能看到 2.x 命令行版和桌面版的会话。命令行版的会话可以恢复和删除，桌面版的只能查看。
- **Pi 用 `/login` 登录的渠道**（[#9654](https://github.com/farion1231/cc-switch/pull/9654)，实现 [#6799](https://github.com/farion1231/cc-switch/issues/6799)）：会显示成只读卡片，不再是空白页面。CC Switch 不保存这些登录凭据。
- **WorkBuddy 支持 Responses 格式**（见 [#11254](https://github.com/farion1231/cc-switch/issues/11254)）：编辑供应商时，可以在「接口格式」里选择。
- **Kimi Code**：
  - 唯一的账号正在使用时无法删除，现在可以了（见 [#11256](https://github.com/farion1231/cc-switch/issues/11256)）。
  - 打开 Bedrock 或缺少上下文窗口的供应商时，编辑窗口会崩溃，现已修复。
  - 来自 Kimi Code 模型目录的供应商，Key 和地址改了也不生效，现在会说明要去 Kimi Code 里改。
- **Hermes**：
  - 「Web UI」按钮改用新命令 `hermes webapp`，不再打开无法使用的页面。
  - 有网关记录的会话删不掉，现已修复。
  - 开关或同步 MCP 时，不再清掉你在 Hermes 里设置的其他选项。
- **OpenClaw**：
  - OpenClaw 里有模型允许名单时，新添加的供应商选不了模型，现已修复。
  - 配置文件里有注释时，保存可能破坏文件格式，现已修复。
- **Copilot CLI**：
  - 有一个不认识的供应商类型时，所有卡片都无法保存或移除，现已修复。
  - 停用再启用 MCP，会丢失 OAuth 等设置，现已修复。
- **MiniMax Code**：供应商有多个 Key 时，修改后不生效，现在会改到正在使用的那个。
- **ZCode**：同步 MCP 时，不再清掉你在 ZCode 里设置的超时等选项。
- **OpenCode 和 Oh My Pi**：支持新版的配置写法，不再因此隐藏供应商或拒绝保存。
- **DeepSeek Harness**：表单里的「额外选项」对它不起作用，已经去掉（见 [#11248](https://github.com/farion1231/cc-switch/issues/11248)）。
- **Gemini 协议的供应商**：MiniMax Code、DeepSeek Harness、Qoder CLI 和 ZCode 里原有的这类供应商，现在可以编辑和保存。

### 稳定性

- **Linux AppImage 在中文系统上，点输入框就卡死**（[#8619](https://github.com/farion1231/cc-switch/pull/8619)，修复 [#7746](https://github.com/farion1231/cc-switch/issues/7746)）：没装输入法也会遇到，例如打开「添加供应商」时，现已修复。在 Ubuntu 24.04 上 AppImage 仍不能输入中文，需要的话请用 deb 安装包。
- **启用提示词会覆盖读不出来的原文件**（[#11228](https://github.com/farion1231/cc-switch/pull/11228)，修复 [#11227](https://github.com/farion1231/cc-switch/issues/11227)）：例如 Windows PowerShell 保存的 UTF-16 文件。现在会停止并提示，保留原文件。
- **保存目录设置时，自定义的 CC Switch 数据目录被清空**（[#11232](https://github.com/farion1231/cc-switch/pull/11232)，修复 [#11231](https://github.com/farion1231/cc-switch/issues/11231)）：在移动硬盘没有连接等情况下会发生，现已修复。
- **删除供应商时可能删错**（[#11226](https://github.com/farion1231/cc-switch/pull/11226)，修复 [#11225](https://github.com/farion1231/cc-switch/issues/11225)）：确认窗口还开着，又从托盘切到另一个应用，再点确认会删掉那个应用里 ID 相同的供应商。现在切换应用时会关闭窗口。
- **从云端恢复失败时，Skills 目录没有完整还原**（[#11234](https://github.com/farion1231/cc-switch/pull/11234)，修复 [#11233](https://github.com/farion1231/cc-switch/issues/11233)）：用符号链接管理的 Skill 可能丢失，现已修复。
- **编辑后马上切换，写入的是旧地址或旧 Key**（[#11236](https://github.com/farion1231/cc-switch/pull/11236)，修复 [#11235](https://github.com/farion1231/cc-switch/issues/11235)）：现已修复。
- **故障转移没有换到下一家**（[#11238](https://github.com/farion1231/cc-switch/pull/11238)，修复 [#11237](https://github.com/farion1231/cc-switch/issues/11237)）：CC Switch 自动修正请求并重试后，如果遇到限流、额度用完或 Key 失效，以前会直接报错，现在会继续尝试下一家。
- **导入 SQL 备份后，部分页面仍是旧数据**（[#11240](https://github.com/farion1231/cc-switch/pull/11240)，修复 [#11239](https://github.com/farion1231/cc-switch/issues/11239)）：现在会全部刷新。
- **云端下载前显示文件大小**（[#11244](https://github.com/farion1231/cc-switch/pull/11244)，修复 [#11243](https://github.com/farion1231/cc-switch/issues/11243)）：手册里也写清了哪些改动会触发自动上传。
- **Windows 上配置目录的链接失效时，只显示错误代码**（[#6037](https://github.com/farion1231/cc-switch/pull/6037)，见 [#6030](https://github.com/farion1231/cc-switch/issues/6030)）：现在会说明是哪个目录，以及该怎么处理。

---

### 致谢

感谢以下贡献者：

- 提示词与用量：[@mahelbir](https://github.com/mahelbir)（设计并实现共用提示词）、[@BeamusWayne](https://github.com/BeamusWayne)（提出并实现按应用和模型拆分用量）、[@wwwaker](https://github.com/wwwaker)（实现按模型查看趋势图）、[@Dante-dan](https://github.com/Dante-dan)（实现「万 / 亿」单位）、[@minimote](https://github.com/minimote)（找出「万 / 亿」单位这项改动检查不通过的原因）
- Codex 与路由：[@BingZi-233](https://github.com/BingZi-233)（提出并实现 Codex 自动更新模型列表）、[@Sterbennicht](https://github.com/Sterbennicht)（最早提出这个功能，并测清 Codex 的配置方式）、[@DTSFO](https://github.com/DTSFO)（修复并行工具调用参数混在一起）、[@guishiw](https://github.com/guishiw)（修复 Gemini Native 下的网页搜索）
- 会话与 Pi：[@caochong01](https://github.com/caochong01)（提出并实现查看 Grok Build 2.x 会话）、[@Caho1](https://github.com/Caho1)（提出并实现 Pi 已登录渠道的只读卡片）
- 稳定性：[@zydo](https://github.com/zydo)（发现并修复提示词被覆盖、删错供应商、数据目录被清空等 8 个问题）、[@AquanSpring](https://github.com/AquanSpring)（修复 Linux AppImage 卡死）、[@xyzxiaoma](https://github.com/xyzxiaoma)（发现 Windows 目录链接的问题，并实现新的错误说明）

感谢以下用户报告问题、提出需求和提供线索：

- 提示词与用量：[@MegaWall3](https://github.com/MegaWall3)（提出跨应用共用提示词）、[@fengkaiii](https://github.com/fengkaiii)（提出提示词拆成多条同时启用）、[@xiajialiang](https://github.com/xiajialiang)（建议用中文单位显示 Token 数）、[@FrankArin](https://github.com/FrankArin)（整理了按模型展示用量占比的方案）、[@yjt0907](https://github.com/yjt0907)（发现 Antigravity 用量漏记）
- Codex：[@htk-be](https://github.com/htk-be)（查出并行工具调用被拼成一个）、[@YRApril](https://github.com/YRApril)（提出自动审批跟随主模型的供应商）、[@macon6888](https://github.com/macon6888)（发现旧会话里子 agent 报错，并对比出新会话正常）、[@parisvacation](https://github.com/parisvacation)（发现 Windows 上 Codex 桌面版显示未安装）、[@eugenewang5425](https://github.com/eugenewang5425)（定位到桌面版自带命令行的位置）、[@904908915-eng](https://github.com/904908915-eng)（建议统一会话前说明会失去消息预测）、[@TensorFace](https://github.com/TensorFace)（最早发现统一会话历史影响消息预测）
- Claude Code：[@stone-zhang-22](https://github.com/stone-zhang-22)（定位到 Gemini 下网页搜索失败的原因）、[@ixonya](https://github.com/ixonya)（发现 Claude Desktop 也搜不到，并且没有报错）
- 其他应用：[@cooper1x](https://github.com/cooper1x)（提出 WorkBuddy 支持 Responses 格式）、[@iblueer](https://github.com/iblueer)（发现唯一的 Kimi 账号无法删除）、[@ywsldxk](https://github.com/ywsldxk)（发现 DeepSeek Harness 的额外选项不生效）、[@CyraZm](https://github.com/CyraZm)（补充 Pi 登录渠道不显示的复现）
- Linux：[@Ma0xFly](https://github.com/Ma0xFly)（查清 AppImage 卡死的原因，并给出对照测试）

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.67] - 2026-12-31

年底了，CC Switch 可以为你生成一份年度报告，回顾这一年用 AI 编程的情况，还能存成海报分享。供应商也可以单独设置代理了，需要代理的走代理，其他的不受影响。

Qoder CLI 的缓存命中率只显示一半、费用偏高，Codex 压缩时切换模型后用量记错模型，以及 Skill 导入失败后留下不完整的文件，也都修好了。

---

### 年度报告

[#11190](https://github.com/farion1231/cc-switch/pull/11190)，实现 [#10676](https://github.com/farion1231/cc-switch/issues/10676)

- **在哪里打开**：「设置 → 关于」里的「年度报告」。更新后弹出的更新摘要里也有入口。
- **能看到什么**：全年的 Token 总量、每天的活跃情况、一天里最忙的时段、常用的工具和模型，还有 AI 替你跑了多少条命令、提交了多少次代码。最后会根据使用习惯点亮徽章、生成一段画像，语气可以选「中性」或「锐评」。
- **分享海报**：可以保存成 PNG 或直接复制图片，有浅色和深色两种。
- **数据只来自本机，不上传**：命令只统计类别和次数，不保存内容。
- **统计范围**：命令、提交、MCP、Skill 等次数只包含 Claude Code 和 Codex，并且只能从还在本机的会话日志里统计。更新后第一次统计要读完这些日志，日志多时需要等一会儿。

### 供应商单独设置代理

[#9348](https://github.com/farion1231/cc-switch/pull/9348)、[#11197](https://github.com/farion1231/cc-switch/pull/11197)，见 [#9673](https://github.com/farion1231/cc-switch/issues/9673)

编辑第三方供应商，在「代理地址」里填这家要走的代理，支持 http、https、socks5 和 socks5h，用户名和密码可选。Claude Code、Codex、Grok Build 和 Antigravity 的这一项在「高级选项」里。使用前请注意：

- **全局代理优先**：「设置 → 网络」里填了全局出站代理，各家单独设置的代理就不生效。想按供应商区分，请先清空全局代理。没有单独设置的供应商跟随系统代理。
- **直连模式下，对话不走这个代理**：它只对 CC Switch 发出的请求生效，包括经路由或聚合转发的请求、测速、获取模型列表和用量查询。直连时，Claude Code、Codex 等应用自己连接供应商；想让对话也走代理，请使用路由或聚合模式。

### 用量统计

- **Qoder CLI 的缓存命中率只有实际的一半，费用偏高**（见 [#11187](https://github.com/farion1231/cc-switch/issues/11187)）：使用 Anthropic 协议的供应商时，缓存的 Token 被算了两遍。更新后会自动重新扫描 Qoder 的会话日志并改正，但已经汇总成每日数据的旧记录（默认是 30 天以前的），以及会话日志已经删除的记录，不会改动。
- **Codex 切换模型后，用量记到了新模型上**（见 [#11188](https://github.com/farion1231/cc-switch/issues/11188)）：请求还没结束就切换模型时，比如 `/compact` 压缩期间，这次用量会按新选的模型计价。现在按实际使用的模型记录。已经导入的记录不会改动。
- **导入的模型价格无法保存**（[#11182](https://github.com/farion1231/cc-switch/pull/11182)，修复 [#11181](https://github.com/farion1231/cc-switch/issues/11181)）：从 models.dev 等来源导入的价格超过 4 位小数时，编辑后点保存没有反应。OpenClaw 供应商的模型价格也有同样的问题，都已修复。
- **Claude Code 的用量记录里「模型」一列是空的**（见 [#7160](https://github.com/farion1231/cc-switch/issues/7160)）：部分中转服务不返回模型名，现在会显示为 `unknown`，也不会再和路由记录的同一次请求重复计算。已经导入的空白记录不会改动。

### Skills 与 MCP

- **Skill 导入到一半失败，留下不完整的文件**：以前再次导入会提示成功，实际缺了文件，同一批的其他 Skill 也不会继续导入。现在失败的 Skill 不会留下残缺文件，其余的照常导入，并提示是哪个文件出了问题。
- **更新 Skill 可能丢失自己添加的文件**：更新前的备份失败时，以前仍会继续替换。现在会停止更新，保留原来的文件。
- **Skill 复制中断后，残留文件一直占用空间**（见 [#11202](https://github.com/farion1231/cc-switch/issues/11202)）：复制大型 Skill 时退出 CC Switch，会在应用的 Skills 目录里留下临时文件夹，有用户因此多占了 4.6 GB。现在启动时会自动清理超过 24 小时的残留。
- **粘贴网址就能添加 MCP**（见 [#11207](https://github.com/farion1231/cc-switch/issues/11207)）：教程里只给了一个 MCP 网址时，把它粘贴到「粘贴配置」里就会自动填好，补上名称即可添加。

### 应用与其他

- **OpenCode Go 用于 Claude Code 自动模式时，工具调用被拦下**（[#11196](https://github.com/farion1231/cc-switch/pull/11196)，修复 [#11193](https://github.com/farion1231/cc-switch/issues/11193)）：经路由或聚合使用时，自动模式的安全检查可能因为模型思考太久而得不到结果。现在这一步会关闭思考，平时的对话不受影响。
- **升级会覆盖 mise 安装的工具**（见 [#11194](https://github.com/farion1231/cc-switch/issues/11194)）：用 mise 安装的 DeepSeek Harness 等工具，在「应用」页升级后，mise 里的版本号会和实际版本对不上。现在这些工具只由 mise 升级和卸载。已经对不上的，用 mise 重新安装一次即可。
- **托盘里看不到 ChatGPT 工作区名称**（见 [#11023](https://github.com/farion1231/cc-switch/issues/11023)）：同一邮箱有多个工作区时，如果卡片名称较长，工作区名称会被省略掉。现在会优先显示工作区名称。
- **编辑 Pi 提示词模板后，模板失效**（[#11204](https://github.com/farion1231/cc-switch/pull/11204)）：描述使用 `|-`、`>-` 这类多行写法时，列表里会显示成 `|-`，编辑保存还会破坏文件格式，现已修复。

---

### 致谢

感谢以下贡献者：

- 年度报告：[@funkpopo](https://github.com/funkpopo)（做出第一版年度报告，并实现供应商单独设置代理）、[@Owlbay](https://github.com/Owlbay)（重新设计报告页面和海报，补上作息、命令和提交等统计）
- 代理与路由：[@YUZHEthefool](https://github.com/YUZHEthefool)（发现并修复供应商代理的多处遗漏）、[@allenxu09](https://github.com/allenxu09)（修复 OpenCode Go 下的自动模式）
- 用量与 Pi：[@qiushi-dev](https://github.com/qiushi-dev)（发现并修复价格无法保存）、[@jadelike-wine](https://github.com/jadelike-wine)（发现并修复 Pi 模板的多行描述）

感谢以下用户报告问题、提出需求和提供线索：

- 年度报告：[@Philoovoo](https://github.com/Philoovoo)（提出年度总结报告）、[@syxscott](https://github.com/syxscott)（更早提交过一版年度报告，并最先做了按小时汇总用量）
- 供应商代理：[@zkaifan](https://github.com/zkaifan)（提出内网和外网供应商要走不同的代理）、[@eiffelcn](https://github.com/eiffelcn)（提出为每个供应商选择各自的代理）、[@AutumnNazi](https://github.com/AutumnNazi)（提出按供应商设置是否走代理）、[@chu0119](https://github.com/chu0119)（说明只有开关不够，需要各填各的地址）、[@ximigoo](https://github.com/ximigoo)（提出只让不稳定的供应商走代理）、[@xiuluoshendaren](https://github.com/xiuluoshendaren)（提出按供应商或应用设置代理）、[@kirin233x](https://github.com/kirin233x)（提出不同供应商使用不同代理）、[@yywangvr](https://github.com/yywangvr)（整理了按供应商和按应用设置代理的使用场景）
- 用量统计：[@lianzhichao](https://github.com/lianzhichao)（发现 Qoder 命中率减半、费用偏高，并给出完整数据）、[@aff1cdsd1124](https://github.com/aff1cdsd1124)（定位到 Codex 压缩期间切换模型会记错用量）、[@Jack11111eee](https://github.com/Jack11111eee)（定位到空白模型名的来源，并提交了修复）
- Skills 与 MCP：[@yhpop](https://github.com/yhpop)（发现 Skill 复制中断后的残留文件）、[@viorelbrisc](https://github.com/viorelbrisc)（建议粘贴网址直接添加 MCP）
- 应用与其他：[@SinCircle](https://github.com/SinCircle)（查出自动模式的检查请求耗尽输出长度，并给出对照）、[@maoxiao0314](https://github.com/maoxiao0314)（发现升级会覆盖 mise 安装的版本）、[@yaoyinbear](https://github.com/yaoyinbear)（确认工作区名称的显示效果，并发现托盘里看不到）

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.66] - 2026-12-30

Windows 上现在可以从会话管理里一键恢复会话；隐私过滤可以添加自己的关键词和正则规则；请求显示「未定价」时，点一下就能补上价格。界面新增巴西葡萄牙语。

Claude Code 经路由使用时，上游中途报错被当成正常回答、数据库损坏后 CC Switch 打不开、OpenCode 的历史用量越算越多，也都修好了。

### 升级前请看

这一条只和已经添加了 **Kimi For Coding** 的用户有关。Kimi 正在下线旧模型，而更新不会改动已经保存的供应商，请自己改一次：

- **Claude Desktop**：Kimi 官方说明，从 2026 年 12 月 31 日起，不认识的模型名不再自动换成 Kimi 的模型，旧卡片可能报错。请编辑供应商，把「模型映射」里 Sonnet、Opus、Haiku 的「实际请求模型」都改成 `k3.2-flash`。
- **其他应用**：`kimi-for-coding` 将在 2027 年 1 月 12 日下线。模型名填的是它的，请在这之前改成 `k3.2-flash`；Claude Code 里带 `[1m]` 后缀的，改成 `k3.2-flash[1m]`。

新添加的 Kimi For Coding 默认就是 `k3.2-flash`，不用改。

---

### 会话与隐私过滤

- **Windows 上一键恢复会话**（[#9338](https://github.com/farion1231/cc-switch/pull/9338)，实现 [#9208](https://github.com/farion1231/cc-switch/issues/9208)）：以前只能复制命令，再自己打开终端粘贴。现在点恢复按钮，就会在会话所在的目录打开终端并继续会话。支持 Windows Terminal、PowerShell 和命令提示符，用哪一个取决于设置里的首选终端。Linux 仍然是复制命令。
- **自定义隐私过滤规则**（[#11111](https://github.com/farion1231/cc-switch/pull/11111)、[#11118](https://github.com/farion1231/cc-switch/pull/11118)，实现 [#11087](https://github.com/farion1231/cc-switch/issues/11087)）：在「设置 → 数据 → 隐私过滤器」里点「管理规则」，可以添加关键词或正则，用来保护项目名称、特殊格式的密钥等内容，每条规则都能设置自己的占位符，并当场预览效果。内置规则也可以逐条查看和停用。隐私过滤只在路由和聚合模式下生效。

### 用量与额度

- **「未定价」可以直接补价格**（[#11089](https://github.com/farion1231/cc-switch/pull/11089)，见 [#9200](https://github.com/farion1231/cc-switch/issues/9200)）：打开请求详情，点「未定价」就能新增定价，模型 ID 会自动填好，保存后回到这条请求。`vendor/model`、`model:tag` 这样的完整模型名现在也可以单独定价。
- **额度的重置时间容易看错**（[#11113](https://github.com/farion1231/cc-switch/pull/11113)，修复 [#11112](https://github.com/farion1231/cc-switch/issues/11112)）：有三种以上额度的卡片，以前会把两种额度和一个重置时间挤在同一行。现在每行只显示一种，各带自己的重置时间，点开可以看到全部。Kimi 已经取消的每周额度也不再显示。
- **OpenCode 的历史用量越算越多**（见 [#7674](https://github.com/farion1231/cc-switch/issues/7674)）：有中断过的对话时，超过 30 天的用量每次启动都可能重复累加。现在不会再重复；以前多算的部分不会自动改回来。
- **MiniMax 按量付费的 Key 显示了不存在的套餐额度**：现在不再显示。想看余额，可以在用量查询设置里填写 MiniMax 的 Admin Key。
- **新版 Kimi Code 没有思考强度**（见 [#11117](https://github.com/farion1231/cc-switch/issues/11117)）：请求日志现在能显示思考强度，模型名也不再带供应商前缀。最近 31 天内用过的会话会自动补上。
- **刷新用量统计后，所有供应商都重新查一次余额**（[#11142](https://github.com/farion1231/cc-switch/pull/11142)，修复 [#11141](https://github.com/farion1231/cc-switch/issues/11141)）：现在只按各自设定的间隔查询。
- **积分到期时间**（[#11135](https://github.com/farion1231/cc-switch/pull/11135)，修复 [#11134](https://github.com/farion1231/cc-switch/issues/11134)）：WorkBuddy 和 WorkBuddy Code 不再列出已经不计入余额的套餐。
- **结束日期选今天时少算最后一分钟**（[#11150](https://github.com/farion1231/cc-switch/pull/11150)，修复 [#11149](https://github.com/farion1231/cc-switch/issues/11149)）：用量统计的自定义时间现在会算到当天 23:59:59。

### Claude Code 与 Codex

- **上游中途报错被当成正常回答**（见 [#10666](https://github.com/farion1231/cc-switch/issues/10666)）：经路由使用 OpenAI Chat 或 Gemini Native 格式的供应商时，如果上游回答到一半报错，Claude Code 以前会把半截内容当成完整回答。现在会收到真实的报错，并自动重试。Claude Desktop 也一样。
- **使用 GitHub Copilot 时切换模型失败**（见 [#1678](https://github.com/farion1231/cc-switch/issues/1678)）：少数情况下，用 `/model` 换模型会报 `Empty choices array`，现在可以正常切换。
- **分不清同一邮箱的多个 ChatGPT 工作区**（见 [#11023](https://github.com/farion1231/cc-switch/issues/11023)）：授权中心、Codex 官方卡和托盘现在会在邮箱后面显示工作区名称，查询过一次额度后出现。
- **Windows 上重启 Codex 会关掉其他实例**（[#11044](https://github.com/farion1231/cc-switch/pull/11044)，修复 [#11034](https://github.com/farion1231/cc-switch/issues/11034)）：用独立的 `--user-data-dir` 多开 Codex 时，现在只重启默认的那一个。
- **换账号后没有重启按钮**（见 [#7700](https://github.com/farion1231/cc-switch/issues/7700)）：Codex 的后台守护进程还在用旧账号，提示里却可能没有「重启 Codex 守护进程」。现在无法确认它的状态时，也会显示这个按钮。
- **换到 Kimi 后压缩一直失败**（[#11127](https://github.com/farion1231/cc-switch/pull/11127)，修复 [#11126](https://github.com/farion1231/cc-switch/issues/11126)）：经路由使用 Codex 时，在其他供应商那里压缩过的会话，换到 Kimi For Coding 后现在可以继续压缩。
- **关闭了 WebSocket 的官方卡不能用于路由**（[#11148](https://github.com/farion1231/cc-switch/pull/11148)）：首次导入后现在可以直接选择，不用先编辑保存一次。

### 供应商与应用

- **手动输入模型 ID 也会自动补参数**（[#11104](https://github.com/farion1231/cc-switch/pull/11104)，见 [#10898](https://github.com/farion1231/cc-switch/issues/10898)）：以前大多只有从模型列表里选择才会补。现在 Codex、OpenCode、Pi 等应用里，输完模型 ID 就会填上已知的上下文窗口和最大输出，你填过的值不会改动。
- **获取模型列表失败**（见 [#11155](https://github.com/farion1231/cc-switch/issues/11155)）：地址是 `https://example.com/openai` 这样带路径的，现在会再试一次 `/models`。
- **「应用」页更清楚**（[#11014](https://github.com/farion1231/cc-switch/pull/11014)、[#11140](https://github.com/farion1231/cc-switch/pull/11140)、[#11159](https://github.com/farion1231/cc-switch/pull/11159)，见 [#10691](https://github.com/farion1231/cc-switch/issues/10691)、[#10622](https://github.com/farion1231/cc-switch/issues/10622)、[#11158](https://github.com/farion1231/cc-switch/issues/11158)、[#11119](https://github.com/farion1231/cc-switch/issues/11119)）：同一个应用的桌面版和命令行版合成一行，点名称展开后可以查看、升级和卸载。原来的开关换成了「启用 / 仅隐藏 / 停用」，只想从侧栏去掉时，选「仅隐藏」就行。
- **Grok Build 2.x 的安装和升级**（[#11103](https://github.com/farion1231/cc-switch/pull/11103)）：换成了新的官方安装命令，用新版脚本安装的 Grok Build 也能正确检查更新、升级和卸载。
- **DeepSeek Harness 切换模型失败**（见 [#9330](https://github.com/farion1231/cc-switch/issues/9330)）：会话里换到最大输出接近上下文窗口的模型时，会报 `MODEL_SWITCH_COMPACTION_FAILED`。新添加的预设不再有这个问题；已经添加的，请编辑供应商，清空这些模型的「最大输出 Token」。
- **CodeBuddy CLI 改名为 WorkBuddy Code**（[#11167](https://github.com/farion1231/cc-switch/pull/11167)，见 [#10887](https://github.com/farion1231/cc-switch/issues/10887)）：跟随腾讯官方改名，命令和配置目录不变，已有的供应商不受影响。
- **预设**：新增 Kimi K3.2 Flash。

### 启动、导入与界面

- **数据库损坏后打不开**（见 [#5998](https://github.com/farion1231/cc-switch/issues/5998)）：遇到 `database disk image is malformed` 时，现在会找出最新的可用备份，询问你是否恢复。损坏的文件会保留在原来的目录。另外，界面设为中文时，启动报错窗口不再显示成英文。
- **导入链接后切换失败，会出现重复的供应商**（见 [#10665](https://github.com/farion1231/cc-switch/issues/10665)）：现在会说明已经导入、只是没有切换成功，并给出原因，不用重新导入。
- **导入链接里的图标不显示**（见 [#10455](https://github.com/farion1231/cc-switch/issues/10455)）：Clash Verge、Mihomo 开启 IPv6 fake-ip 时，现在可以正常加载。
- **巴西葡萄牙语**（[#11144](https://github.com/farion1231/cc-switch/pull/11144)）：在「设置 → 通用 → 界面语言」里选择「Português-BR」。
- **界面文字更少**：精简了设置、供应商表单和各种弹窗里的说明，部分内容移到了标题旁的「?」里。
- **新用户跳过教程**：以前会启用全部应用，现在只启用本机检测到的。
- **图标**：Antigravity 的图标在 macOS 上不再发虚（[#11114](https://github.com/farion1231/cc-switch/pull/11114)，修复 [#11109](https://github.com/farion1231/cc-switch/issues/11109)），Kimi 的图标换成了官方配色（见 [#11063](https://github.com/farion1231/cc-switch/issues/11063)）。

---

### 致谢

感谢以下贡献者：

- 会话与隐私过滤：[@qq2514568380](https://github.com/qq2514568380)（Windows 恢复会话）、[@funkpopo](https://github.com/funkpopo)（自定义隐私规则、未定价入口、额度显示、Grok Build 安装）
- 应用与界面：[@iSanae233](https://github.com/iSanae233)（提出并实现桌面版和命令行版合并展示，WorkBuddy Code 改名）、[@wlndysky](https://github.com/wlndysky)（发现隐藏图标容易误解，并改成状态菜单）、[@tiagomateusdev](https://github.com/tiagomateusdev)（巴西葡萄牙语）、[@suspiral](https://github.com/suspiral)（发现并修复 Antigravity 图标发虚）
- 用量与供应商：[@hwl668](https://github.com/hwl668)（发现并修复余额重复查询）、[@yiumanlenong](https://github.com/yiumanlenong)（发现并修复积分到期时间）、[@baituoo](https://github.com/baituoo)（发现并修复当天少算一分钟）、[@lv-xiaoke](https://github.com/lv-xiaoke)（手动输入模型 ID 自动补参数）、[@allenxu09](https://github.com/allenxu09)（参与改进未定价入口）
- Codex：[@ff66ccff](https://github.com/ff66ccff)（Windows 只重启默认实例）、[@RerrentLinden](https://github.com/RerrentLinden)（发现并修复压缩失败）、[@Ming-Sir-69](https://github.com/Ming-Sir-69)（官方卡 WebSocket 识别）

感谢以下用户报告问题、提出需求和提供线索：

- 会话与隐私过滤：[@youyangkeji](https://github.com/youyangkeji)（提出 Windows 一键恢复会话，并给出实现思路）、[@airline233](https://github.com/airline233)（提出自定义隐私规则）
- 用量与额度：[@juxing009](https://github.com/juxing009)（提出在请求记录里直接改价格）、[@CabbageD28](https://github.com/CabbageD28)（发现 Kimi 额度的重置时间会误导）、[@chentianxiong123](https://github.com/chentianxiong123)（定位到 OpenCode 用量被重复计算）、[@honestTai](https://github.com/honestTai)（提出清理旧记录时留标记，防止重复计算）、[@OohLeeGen](https://github.com/OohLeeGen)（定位到新版 Kimi Code 日志缺少思考强度的原因）
- Claude Code 与 Codex：[@zydo](https://github.com/zydo)（定位到中途报错被当成正常结束，并发现导入后切换失败会产生重复供应商）、[@xzjncu](https://github.com/xzjncu)（报告自动模式的安全检查不可用）、[@BuWH](https://github.com/BuWH)（查出 Copilot 会返回空回复）、[@yaoyinbear](https://github.com/yaoyinbear)（提出区分同一邮箱的多个工作区）、[@LtSeed](https://github.com/LtSeed)（发现重启 Codex 会关掉其他实例）、[@spancerxing](https://github.com/spancerxing)（发现换账号后 Codex 仍用旧账号）、[@chenweilin0106](https://github.com/chenweilin0106)（发现 WSL 下缺少重启按钮，并多次复测）
- 供应商与应用：[@lqy007700](https://github.com/lqy007700)（提出按模型名自动补参数）、[@1q18](https://github.com/1q18)（定位到获取模型列表没有尝试 `/models`）、[@WuFan-sl](https://github.com/WuFan-sl)（定位到最大输出过大导致切换失败）、[@killServer0](https://github.com/killServer0)（提出在「应用」页隐藏应用，并提交了实现）、[@hqing8156-prog](https://github.com/hqing8156-prog)（发现「应用」页的安装详情无法收起）、[@lwdreamroom](https://github.com/lwdreamroom)（提醒 WorkBuddy Code 改名和 Kimi 图标更新）
- 启动与导入：[@mumuxingxing1998](https://github.com/mumuxingxing1998)（报告数据库损坏后无法启动）、[@Ketooooooo](https://github.com/Ketooooooo)（定位到 IPv6 fake-ip 下图标被跳过，并提交了修复）、[@Sunne927](https://github.com/Sunne927)（查出另一个同样被跳过的 IPv6 fake-ip 网段）

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.65] - 2026-12-28

Grok Build Desktop（原来的 Cursor）现在可以和 Grok Build CLI 一起管理：切换登录账号、同步第三方 API Key、MCP 和插件，也能统计它的用量。

用量数据可以导出成 Excel 或 CSV。添加 Claude 账号时没走系统代理、Codex 走路由后生图工具消失、llama.cpp 上的 Qwen 模型在 Claude Code 里报错，也都修好了。

### 升级前请看

以下两条只和装了 Grok Build Desktop 的用户有关：

- **会自动开始统计桌面端的用量**：CC Switch 会在 `~/.cursor/hooks.json` 里加一条 hook，每轮对话结束时记下模型和 token 数，不记对话内容，你自己的 hook 不受影响。不需要的话，在用量统计页点齿轮，关掉「Grok Build Desktop 用量」，这一条会一起删掉。
- **Grok Build 的 MCP 和插件会同步到桌面端**：在 CC Switch 里给 Grok Build 启用的 MCP 服务器和插件，以后也会写进桌面端。你自己在桌面端添加的不会被改动。

---

### Grok Build Desktop

- **和 Grok Build CLI 一起管理**（[#10418](https://github.com/farion1231/cc-switch/pull/10418)，见 [#9452](https://github.com/farion1231/cc-switch/issues/9452)）：两者在侧栏共用「Grok Build」入口，「应用」页会显示桌面端的安装状态和版本。
- **切换登录账号**：先在桌面端登录，再到授权中心收录，之后就能在几个账号之间切换。切换前要先关闭桌面端。也可以在 Grok Build 官方卡上联动一个桌面端账号，切到这张卡时一起换。
- **同步第三方供应商**：编辑供应商，打开「同步到 Grok Build Desktop」，切到这张卡时就会把地址、API Key 和模型也写进桌面端，重启桌面端后生效。这个开关默认关闭，打开前请注意：
  - 桌面端的请求连同 Key 都会经过 Grok Build 的服务器，Plus 套餐不能用。
  - 只支持公网可访问的 OpenAI 格式接口，还要先在桌面端打开过一次新版 Agents Window。
  - 桌面端里已经有你自己填的 Key 时，不会改动，会提示你先清空。
- **用量统计**：从升级后开始记录，以前的对话补不回来。子代理的用量可能不全，用自带 Key 跑的子代理统计不到。

### 用量统计

- **导出 Excel 和 CSV**（[#10732](https://github.com/farion1231/cc-switch/pull/10732)，实现 [#10357](https://github.com/farion1231/cc-switch/issues/10357)）：在用量统计页点齿轮，再点「导出…」，可以导出当前筛选的结果，也可以导出全部历史。Excel 里有总览、请求日志，以及按供应商、模型和日期的统计；CSV 只有请求日志。导出只在本机进行，不包含 API Key 和对话内容。
- **火山方舟的模型没有费用**（见 [#11072](https://github.com/farion1231/cc-switch/issues/11072)）：火山返回的模型名把版本号里的点写成了横杠，例如 `kimi-k3-2-flash`，查不到价格就记成了 0。现在可以正确计价，还保留着的请求日志会在升级后自动补算。
- **部分失败的请求被记成成功**（见 [#10960](https://github.com/farion1231/cc-switch/issues/10960)）：上游的流式响应带 `Content-Length` 时，没有正常结束的请求可能被记成 200，空响应则没有记录。现在会如实记录，最后一段用量也不会漏掉。
- **ZCode 关闭思考时**：思考强度以前显示「—」，现在显示 `none`，已导入的记录也会补上。

### Claude Code

- **添加账号时没有走系统代理**（见 [#11062](https://github.com/farion1231/cc-switch/issues/11062)）：没有填写全局出站代理时，浏览器走系统代理，后台换取登录凭据的 Claude Code 却是直连，在受限地区会报 403。现在添加账号、检查登录状态和查询额度都跟随 macOS / Windows 的系统代理，后台运行的 agy 也一样。如果系统只开了 SOCKS 或自动代理（PAC），请在「设置 → 网络」里填写 HTTP(S) 代理地址。
- **llama.cpp、vLLM 上的 Qwen 模型报错**（见 [#7221](https://github.com/farion1231/cc-switch/issues/7221)）：遇到 `System message must be at the beginning` 时，Claude Code 现在会自动换一种方式重试，不用再修改模型的模板。需要经本地路由使用。
- **看不到 GitHub Copilot 模型的思考过程**（见 [#11071](https://github.com/farion1231/cc-switch/issues/11071)）：`gemini-4-neon` 等模型的思考内容现在可以正常显示。

### Codex

- **走路由或聚合后，生图工具消失**（[#8800](https://github.com/farion1231/cc-switch/pull/8800)，修复 [#8797](https://github.com/farion1231/cc-switch/issues/8797)）：供应商配置了 `x-openai-actor-authorization` 请求头时，工具现在会正常出现。更新后请新开一个 Codex 会话。能不能真正生图，还要看供应商是否支持。
- **供应商自定义的请求头**：供应商配置里的其他 `http_headers`，经路由转发时现在也会带上；聚合和故障转移时只发给对应的那一家。

### Antigravity

- **上游流式**（[#10768](https://github.com/farion1231/cc-switch/pull/10768)，见 [#10494](https://github.com/farion1231/cc-switch/issues/10494)）：有些中转只有关掉流式才能用。现在可以在第三方供应商的「高级选项 → 上游流式」里选择，在路由和聚合模式下生效。
- **Helium 和 3.8 Flash 直连时不能切换思考等级**（[#11077](https://github.com/farion1231/cc-switch/pull/11077)，修复 [#11076](https://github.com/farion1231/cc-switch/issues/11076)）：以前表单里能选，选了却不生效。更新后请重新保存一次供应商，再重启 agy。Helium 的模型名要填 `gemini-helium`；如果切换后报错，请先把 agy 升级到 1.6.4 或更新版本。
- **获取模型列表**：现在会带上供应商的自定义请求头。收到拒绝访问的网页时，会提示检查 API 地址和访问限制，不再误报「API Key 无效或无权限」。
- **MCP 同步后连不上**（[#10682](https://github.com/farion1231/cc-switch/pull/10682)，修复 [#10680](https://github.com/farion1231/cc-switch/issues/10680)）：Antigravity 不认 Codex 的部分鉴权字段，以前开关变绿了，请求却没带凭据。现在会提示哪些字段不生效，需要在 Antigravity 里登录，或改用静态 `headers`。为 Codex 设置的工具名单也能正确同步过去了。

### 供应商与界面

- **托盘里余额为 0 或欠费时**（[#11079](https://github.com/farion1231/cc-switch/pull/11079)）：现在和正常余额一样显示在右侧，不再多出一条空的进度条。
- **卡片额度**：有三种额度的卡片，数字之间不再留出多余的空隙。
- **Step Code 显示「来源未知」**（[#11092](https://github.com/farion1231/cc-switch/pull/11092)，修复 [#11091](https://github.com/farion1231/cc-switch/issues/11091)）：用官方脚本安装的 Step Code，在「应用」页里现在会正确显示安装来源。
- **Windows 安装包自动补上文件夹名**（[#11088](https://github.com/farion1231/cc-switch/pull/11088)，修复 [#9143](https://github.com/farion1231/cc-switch/issues/9143)）：安装时点「Change...」选择 `D:\software` 这样的目录，现在会装进 `D:\software\CC Switch`，不会再把文件直接放进所选的目录。
- **StepFun 和 Step Code 的图标**（见 [#11063](https://github.com/farion1231/cc-switch/issues/11063)）：换成了官方的新版。
- **预设**：新增 WahoAI，移除 OspreyAI。已经添加的 OspreyAI 供应商可以继续使用。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（Grok Build Desktop、Windows 安装包）、[@lv-xiaoke](https://github.com/lv-xiaoke)（用量导出）、[@allenxu09](https://github.com/allenxu09)（Antigravity 上游流式、托盘余额）、[@Dante-dan](https://github.com/Dante-dan)（Codex 生图工具）、[@xykyankun](https://github.com/xykyankun)（Antigravity MCP）、[@1clipse](https://github.com/1clipse)（Antigravity 思考等级）、[@AuroraAeon](https://github.com/AuroraAeon)（Step Code 安装来源）的贡献。

感谢 [@HUAJING298](https://github.com/HUAJING298)、[@PrliStrxs](https://github.com/PrliStrxs)、[@SkywalkerHolmes](https://github.com/SkywalkerHolmes)、[@Tridro](https://github.com/Tridro)、[@joeylu0805](https://github.com/joeylu0805)、[@samuelhe52](https://github.com/samuelhe52)、[@billytoe](https://github.com/billytoe)、[@davidche1116](https://github.com/davidche1116)、[@Zeng-Lecheng](https://github.com/Zeng-Lecheng)、[@laphylee](https://github.com/laphylee)、[@codetypess](https://github.com/codetypess)、[@zhangjian94cn](https://github.com/zhangjian94cn)、[@yunhaotx](https://github.com/yunhaotx)、[@Jackzigen](https://github.com/Jackzigen)、[@lwdreamroom](https://github.com/lwdreamroom)、[@lisslulay](https://github.com/lisslulay)、[@AlexanderLIBH](https://github.com/AlexanderLIBH) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.64] - 2026-12-27

现在可以只留下自己用的应用和功能：用不到的应用停用后，CC Switch 不再显示它，也不再读写它的配置；MCP、Skills、路由等功能也可以单独关掉。

新增第 20 个应用 Step Code。Codex 重启 CC Switch 后首条请求报 401、同一账号的多个工作区互相串号，也都修好了。

### 升级前请看

- **升级后会再打开一次使用教程**：这次可以在教程里选择要管理的应用和功能。默认勾选检测到的应用，以及已经在 CC Switch 里使用的应用；**请确认正在用的都勾上了**：没勾的会停用，正在用路由的会退回直连。选错了可以随时在「应用」页重新启用。不想改就在第一步点「跳过」，会保持全部启用。
- **这一版会升级数据库**：升级后，旧版 CC Switch 打不开这个数据库。升级前会自动备份；如果弹出「升级前备份失败」，请先按提示检查磁盘空间和目录权限，再点「重试」。
- **Codex 绑定了 ChatGPT 账号的**：升级这一次，还在运行的 Codex 会话可能再报一次 401，重新发送即可。以后重启或升级不会再出现。
- **Skills 同步方式选了「只用软链接」的**：现在对 Antigravity 也生效，需要 agy 1.6.1 及以上（Windows 要 1.6.2 及以上）。用旧版的请先升级 agy，或改选「自动」。

---

### 只管理你用的应用和功能

- **停用应用**（[#11055](https://github.com/farion1231/cc-switch/pull/11055)，见 [#10655](https://github.com/farion1231/cc-switch/issues/10655)）：「应用」页的开关以前只是从侧栏隐藏，现在会真正停用。停用后，这个应用从侧栏、托盘、MCP / Skills 等处消失，CC Switch 不再读写它的配置，也不再导入它的用量。已有的供应商和它自己的配置文件都原样保留，随时可以重新启用。
- **关掉功能**：在「设置 → 通用 → 功能」里，可以单独关掉 MCP、Skills、提示词、插件、会话、授权中心、用量统计、路由和聚合。数据都会留着。
- **在使用教程里一次选好**：新用户导入配置之前就能选择，没勾的应用不会被读取。只想切换供应商，可以点「只切换供应商」。之后可以在「设置 → 关于 → 使用教程」重新选择。

如果只是不想在侧栏看到某个应用，可以用应用页 ⋯ 菜单里的「在侧栏隐藏」，配置会照常同步。停用过应用之后，以后版本新增的应用默认也不启用。

### Step Code

- **新增 Step Code**（[#10279](https://github.com/farion1231/cc-switch/pull/10279)，实现 [#10265](https://github.com/farion1231/cc-switch/issues/10265)）：阶跃星辰的 AI 编程命令行工具。可以同时启用多个供应商，也可以登录 Step Plan 账号、查看额度、切换账号。MCP、Skills、提示词、会话和用量统计都支持。「应用」页可以直接安装它的命令行版，也提供桌面版下载页和源码构建说明（[#11051](https://github.com/farion1231/cc-switch/pull/11051)）。

### Codex

- **重启 CC Switch 后首条请求报 401**（[#10410](https://github.com/farion1231/cc-switch/pull/10410)，修复 [#10059](https://github.com/farion1231/cc-switch/issues/10059)，见 [#10701](https://github.com/farion1231/cc-switch/issues/10701)）：以前每次重启都会重新换一次登录令牌，正在运行的 Codex 会话因此被拒绝。现在令牌没过期就继续使用。
- **多个工作区的账号串号**（见 [#11023](https://github.com/farion1231/cc-switch/issues/11023)）：在 Codex 里切换工作区后，CC Switch 里同一个人的两个账号可能变成同一个，额度相同，重新登录也会失败。现在每个账号固定在自己的工作区；已经串号的，重新登录原来的工作区就能恢复。
- **500K 上下文窗口**（[#11054](https://github.com/farion1231/cc-switch/pull/11054)）：编辑供应商时，除了 1M，还可以勾选 500K，自动压缩阈值默认 450K。
- **额度窗口已经开始，却显示「周期还没开始」**（见 [#11049](https://github.com/farion1231/cc-switch/issues/11049)）：用量不到 1% 时，现在也会显示重置时间。
- **Codex 装在 WSL 里时没有重启按钮**（见 [#7700](https://github.com/farion1231/cc-switch/issues/7700)）：换账号或模型列表后，Windows 上的 CC Switch 现在能认出 WSL 里正在运行的 Codex，并提供重启。

### 供应商与账号

- **供应商列表启动后一直加载**（[#11040](https://github.com/farion1231/cc-switch/pull/11040)，修复 [#11039](https://github.com/farion1231/cc-switch/issues/11039)）：数据库里积累了大量空闲空间时，启动后的清理会让列表长时间打不开。现在清理期间可以正常使用。
- **升级前备份失败时不再直接升级**（[#8859](https://github.com/farion1231/cc-switch/pull/8859)）：以前备份失败也会继续改动数据库。现在会停下来，让你选择「重试」「不备份，继续升级」或「退出」。
- **Antigravity 登录失败会显示原因**（见 [#11036](https://github.com/farion1231/cc-switch/issues/11036)）：以前只提示登录没有完成。现在 Google 账号需要验证时，会告诉你去哪里完成验证。
- **故障转移一直不切换**（[#10670](https://github.com/farion1231/cc-switch/pull/10670)）：Claude Code 使用 Responses 格式的供应商时，如果上游只发送状态、一直没有内容，现在到了「流式首字节超时」就会换下一家。
- **Command Code**（见 [#11043](https://github.com/farion1231/cc-switch/issues/11043)）：DeepSeek Harness 新增这个预设。Command Code 现在要求套餐请求带会话 ID，经路由使用时会自动补上；WorkBuddy 无法提供，所以移除了它的预设，已经添加的供应商会保留，但套餐请求可能报 400。

### Skills、用量与其他

- **不再误删应用自己的同名 Skill**：某个应用没有勾选 CC Switch 里的一个 Skill，但它自己的目录里有同名的 Skill 时，以前切换供应商或卸载这个 Skill 会把它删掉。现在只清理 CC Switch 放进去的。
- **Antigravity 支持软链接 Skill**（见 [#10949](https://github.com/farion1231/cc-switch/issues/10949)）：同步方式选「只用软链接」时，Antigravity 不再固定使用副本。默认的「自动」不变，仍然是复制。
- **Grok Build 2.0 没有用量**（[#10971](https://github.com/farion1231/cc-switch/pull/10971)，修复 [#10332](https://github.com/farion1231/cc-switch/issues/10332)）：现在可以统计新版 Grok Build 的会话。早期 2.0 版本没有保存用量，仍然无法统计。
- **ZCode 思考强度**（[#11033](https://github.com/farion1231/cc-switch/pull/11033)）：用量里以前总是显示「—」，现在会显示实际强度，已导入的记录也会补上。
- **深链接可以带 Codex 模型列表**（[#10990](https://github.com/farion1231/cc-switch/pull/10990)，实现 [#8522](https://github.com/farion1231/cc-switch/issues/8522)）：网站提供的一键导入链接现在可以附带多个模型，导入前会全部列出来。
- **Windows 临时文件夹里的旧安装包**（见 [#11053](https://github.com/farion1231/cc-switch/issues/11053)）：应用内更新留下的安装包，现在会在更新后自动清理，以前留下的也会一起删掉。

---

### 致谢

感谢 [@allenxu09](https://github.com/allenxu09)（Step Code）、[@iSanae233](https://github.com/iSanae233)（Step Code 安装入口）、[@funkpopo](https://github.com/funkpopo) 和 [@YUZHEthefool](https://github.com/YUZHEthefool)（Step Code 审查与改进）、[@iceforYuri](https://github.com/iceforYuri)（Codex 登录）、[@ssuce885-glitch](https://github.com/ssuce885-glitch)（Codex 500K 上下文）、[@robinbg](https://github.com/robinbg)（供应商列表加载）、[@Ming-Sir-69](https://github.com/Ming-Sir-69)（升级前备份）、[@zishuQ](https://github.com/zishuQ)（故障转移）、[@caochong01](https://github.com/caochong01)（Grok Build 用量）、[@xiangge1208](https://github.com/xiangge1208)（ZCode 思考强度）、[@DreamShang](https://github.com/DreamShang)（深链接）、[@zydo](https://github.com/zydo)（发布流程安全）、[@zujianzhao4-coder](https://github.com/zujianzhao4-coder)（Codex 测试）的贡献。

感谢 [@lwdreamroom](https://github.com/lwdreamroom)、[@lqy007700](https://github.com/lqy007700)、[@AzedL](https://github.com/AzedL)、[@joeylu0805](https://github.com/joeylu0805)、[@yaoyinbear](https://github.com/yaoyinbear)、[@Mioyer](https://github.com/Mioyer)、[@spancerxing](https://github.com/spancerxing)、[@suuuuuu-1](https://github.com/suuuuuu-1)、[@MelatoninFein](https://github.com/MelatoninFein)、[@Yeungyang](https://github.com/Yeungyang)、[@liubote5](https://github.com/liubote5)、[@littlei](https://github.com/littlei)、[@galaxywk223](https://github.com/galaxywk223)、[@kriswyl](https://github.com/kriswyl)、[@hqing8156-prog](https://github.com/hqing8156-prog) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.63] - 2026-12-26

在 Codex 会话中途调整推理强度，经路由使用第三方供应商时现在会真正生效。Windows 上应用内更新后，Claude Code、Codex 等工具不会再突然变成没安装。

修复了保存设置时可能把当前供应商换回旧的那家。Skills 检查更新快了很多，Kimi For Coding 预设也换成了 1M 上下文。

### 升级前请看

- **用 Kimi For Coding 的**：`kimi-for-coding` 现在支持 1M 上下文，但已经添加的供应商不会自动更新。Claude Code 用户请编辑供应商，在配置 JSON 的 `env` 里把 `CLAUDE_CODE_MAX_CONTEXT_TOKENS` 和 `CLAUDE_CODE_AUTO_COMPACT_WINDOW` 都改成 `1048576`，再勾选「声明支持 1M」。也可以用预设重新添加一次。高速版 `kimi-for-coding-highspeed` 仍是 256K，不要改。

---

### Codex

- **中途调整推理强度不生效**（[#11006](https://github.com/farion1231/cc-switch/pull/11006)，修复 [#11005](https://github.com/farion1231/cc-switch/issues/11005)）：在会话里换了推理强度，经路由使用第三方供应商时，请求还是按会话开始时的强度发出。现在会用最新选的强度。用量里记录的强度也一起修正，包括经路由使用的官方账号；以前的记录不会改。
- **退出聚合后，旧会话提示「压缩已中断」**（见 [#8911](https://github.com/farion1231/cc-switch/issues/8911)）：从聚合切到普通路由后，Codex 可能还会用之前聚合里的模型压缩历史，每次发消息都会失败。现在会自动改用你新选的模型。直连不经过 CC Switch，仍需要手动恢复：选一个能用的模型发一条消息（这条仍会报错），再执行 `/compact`，然后完全退出并重开 Codex。
- **换模型后续聊报 400**（[#10615](https://github.com/farion1231/cc-switch/pull/10615)，修复 [#10613](https://github.com/farion1231/cc-switch/issues/10613)）：同一个会话里，先用 Chat、Anthropic 或 Gemini 格式的模型，再换到第三方的原生 Responses 模型，校验严格的供应商会拒绝请求。现在可以接着聊。
- **官方卡的登录过期提示更清楚**（见 [#9120](https://github.com/farion1231/cc-switch/issues/9120)）：没有绑定账号的官方卡用的是 Codex 自己的登录，过期后在授权中心重新登录没有用。现在会写明「Codex 登录已过期」，鼠标悬停可以看到怎么恢复。
- **官方卡的路由字段改了不保存**（[#10953](https://github.com/farion1231/cc-switch/pull/10953)，修复 [#10952](https://github.com/farion1231/cc-switch/issues/10952)）：`model_provider` 等字段由 CC Switch 自动生成，以前改了会提示保存成功，实际没有保存。现在会拒绝保存，并列出是哪些字段。
- **没有提示重启 Codex**（[#10588](https://github.com/farion1231/cc-switch/pull/10588)，见 [#10555](https://github.com/farion1231/cc-switch/issues/10555)）：Codex 带着 `--enable` 这类参数启动时，CC Switch 认不出它正在运行，模型列表变了也不提醒重启。

### Windows

- **应用内更新后，工具变成没安装**（[#10620](https://github.com/farion1231/cc-switch/pull/10620)，修复 [#8891](https://github.com/farion1231/cc-switch/issues/8891)）：更新后自动打开的 CC Switch 会受到系统安装程序的限制，找不到通过 fnm、pnpm、Scoop 或 NVM for Windows 安装的工具，要手动重启一次才恢复。现在会自动解除这个限制。
- **同一个工具被算成两处安装**（见 [#8259](https://github.com/farion1231/cc-switch/issues/8259)）：如果 `.cmd` 文件只是用来启动另一个目录里的同一个工具，现在只算一处，升级时不再问你要改哪一份。
- **关机、注销或安装程序关闭 CC Switch 时崩溃**（见 [#6150](https://github.com/farion1231/cc-switch/issues/6150)）：有时还会留下一个没有窗口和托盘图标的进程。现在会正常退出。

### 供应商与账号

- **保存设置时换回了旧供应商**（[#10761](https://github.com/farion1231/cc-switch/pull/10761)）：开着设置页时从托盘切换供应商，再改任何一项设置，CC Switch 会显示回原来的供应商，和工具实际使用的不一致。
- **CodeBuddy 国内版和国际版互相切换**（[#10654](https://github.com/farion1231/cc-switch/pull/10654)，修复 [#10634](https://github.com/farion1231/cc-switch/issues/10634)）：切换后会要求重新登录，模型列表也还是原来站点的。现在可以正常切换，但切换前要先退出 CodeBuddy。如果忘了退出，请退出后切到另一个账号，再切回来。
- **Kimi For Coding 支持 1M 上下文**（见 [#8895](https://github.com/farion1231/cc-switch/issues/8895)）：Claude Code 的预设以前固定在 256K，勾选「声明支持 1M」也没有用。OpenClaw、Pi、WorkBuddy 等应用的预设也一起更新。
- **Antigravity 切换中断后改错网关**（[#10762](https://github.com/farion1231/cc-switch/pull/10762)）：切换供应商时意外中断，之后编辑原来的供应商，会覆盖新供应商的网关。保存失败时，现在也会恢复原样。
- **新增预设**：LAYSO AI 和 DeepRouter。ZCode 和 CodeBuddy 也补上了其他应用已有的一批预设。

### Skills 与应用页

- **更新选中的 Skills**（[#10973](https://github.com/farion1231/cc-switch/pull/10973)，修复 [#10972](https://github.com/farion1231/cc-switch/issues/10972)）：勾选几个 Skill 后点「更新」，会先检查这几个再更新。以前没点过「检查更新」时，总是提示没有可用的更新。
- **检查更新更快**（[#10973](https://github.com/farion1231/cc-switch/pull/10973)）：没有新提交的仓库不再重复下载。升级到这一版后，第一次检查仍要全部下载一遍，之后就快了。
- **读不了安装目录时显示「检测失败」**（[#10466](https://github.com/farion1231/cc-switch/pull/10466)，见 [#8362](https://github.com/farion1231/cc-switch/issues/8362)）：以前会当成没安装，点「安装」就会多装一份。现在会显示原因和「重试」按钮。

### 用量与会话

- **Codex 持续模式显示成 `disabled`**（见 [#11010](https://github.com/farion1231/cc-switch/issues/11010)）：经路由使用时，请求日志里的思考强度看起来像是关掉了思考。现在显示为 `persistent`，以前的记录也会一起变。
- **MiniMax Code 桌面版的模型显示 unknown**（见 [#8790](https://github.com/farion1231/cc-switch/issues/8790)）：现在会显示实际使用的模型并计算费用，请求日志里以前的记录也会自动补上。
- **补上几个模型的价格**：Muse Wonder 1.0、Muse Spark 1.3、Hy4、Hy4 Flash 和 Doubao Seed 2.2 Turbo。
- **Orca 里的 Antigravity 会话**（[#10592](https://github.com/farion1231/cc-switch/pull/10592)，见 [#10530](https://github.com/farion1231/cc-switch/issues/10530)）：Orca 在 Linux 或 WSL 里运行时，会话页和用量也能看到这些对话了。用 WSL 的，需要先把 Antigravity 的配置目录设为 WSL 里的 `.gemini`。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（Windows 工具检测、CodeBuddy 账号切换）、[@Jackzigen](https://github.com/Jackzigen)（Codex 推理强度）、[@mahelbir](https://github.com/mahelbir)（Skills 更新）、[@mikessslx](https://github.com/mikessslx)（保存设置、Antigravity 切换）、[@wisokywilma552001-web](https://github.com/wisokywilma552001-web)（Codex 换模型续聊）、[@antFaiz5z](https://github.com/antFaiz5z)（Codex 官方卡编辑）、[@YUZHEthefool](https://github.com/YUZHEthefool) 和 [@Owlbay](https://github.com/Owlbay)（应用页检测失败）、[@MysticEEEE](https://github.com/MysticEEEE)（Orca 会话）、[@azharpratama](https://github.com/azharpratama)（Codex 重启提示）、[@zujianzhao4-coder](https://github.com/zujianzhao4-coder)（Codex 测试）、[@GhaziTrueAlpha](https://github.com/GhaziTrueAlpha)（README 链接）的贡献。

感谢 [@per-hap-s](https://github.com/per-hap-s)、[@misaka16180](https://github.com/misaka16180)、[@Hy0IU](https://github.com/Hy0IU)、[@joeylu0805](https://github.com/joeylu0805)、[@AuroraAeon](https://github.com/AuroraAeon)、[@xiaomaozjj666](https://github.com/xiaomaozjj666)、[@dayesann](https://github.com/dayesann)、[@mihucho](https://github.com/mihucho)、[@wuji-labs](https://github.com/wuji-labs)、[@willlllliams](https://github.com/willlllliams)、[@Swcmb](https://github.com/Swcmb)、[@yiumanlenong](https://github.com/yiumanlenong)、[@QWER762](https://github.com/QWER762)、[@SMYQH](https://github.com/SMYQH)、[@CupOfBread](https://github.com/CupOfBread)、[@Dopetaiga](https://github.com/Dopetaiga)、[@lyfuci](https://github.com/lyfuci) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.62] - 2026-12-25

修复了 Codex 会话的两个问题：开着 Codex 时迁移会话历史，之后的对话会丢；聚合里的旧模型用不了时，整个会话卡死。

保存正在使用的 Codex 供应商时，也不会再清掉你在 Codex 里选的设置。用量页的输出速度更接近实际，Ultrafast 请求有了单独的标识和价格。

---

### Codex

- **迁移会话历史后，新对话重启就没了**（见 [#10941](https://github.com/farion1231/cc-switch/issues/10941)）：打开「统一 Codex 会话历史」，或关闭时选择还原，如果 Codex 正开着，之后的对话看起来正常，重启后却不见了。现在开着 Codex 也能正常保存。之前已经丢失的对话，很可能找不回来了。
- **聚合里的旧模型不可用时，会话卡死**（见 [#8911](https://github.com/farion1231/cc-switch/issues/8911)）：换模型后，Codex 有时会先用旧模型压缩历史。旧模型余额不足、限流或已经移出聚合时，每次发消息都会失败。现在会自动改用你新选的模型来压缩。
- **保存供应商后，选好的模型和推理强度没了**（见 [#10969](https://github.com/farion1231/cc-switch/issues/10969)）：直连时保存正在使用的官方卡，哪怕只改了名字，在 Codex 里用 `/model` 选的模型和推理强度也会被清掉。现在会保留，编辑框里也能看到。第三方卡会保留推理强度，模型仍以卡片里填的为准。
- **官方卡可以关掉 WebSocket**（[#8459](https://github.com/farion1231/cc-switch/pull/8459)，修复 [#7959](https://github.com/farion1231/cc-switch/issues/7959)）：打开「统一 Codex 会话历史」后，在官方卡的 config.toml 里把 `supports_websockets` 设为 `false`，保存后会一直保留。网络环境容易断开 WebSocket 时可以试试。
- **Gemini 供应商的工具改为按需加载**（[#10955](https://github.com/farion1231/cc-switch/pull/10955)，见 [#10951](https://github.com/farion1231/cc-switch/issues/10951)）：供应商的上游格式是 Gemini Native 时，以前第一轮就会发出全部 MCP 和插件工具，工具太多时有的供应商会直接报错。
- **Google 官方的 Gemini 供应商报 404**：把预设的上游格式改成 Gemini Native 后，请求地址会拼错，现在可以正常使用。

### 用量

- **输出速度更接近实际**：没开路由时，Claude Code 和 Codex 的速度不再把等待第一个字的时间算进去，以前会明显偏低。已有的记录也会按新算法显示，所以更新后数字会变高。
- **Codex 的 Ultrafast 请求**（见 [#10998](https://github.com/farion1231/cc-switch/issues/10998)）：模型名后面会显示两个叠着的闪电，成本按 Ultrafast 的价格估算。以前会当成标准速度。更新前已经导入的记录不会改。
- **更多应用能看到思考强度**（见 [#10947](https://github.com/farion1231/cc-switch/issues/10947)）：新增 DeepSeek Harness 和 Antigravity，以前的记录也会补上。Antigravity 的强度取自模型名，模型名里没写的仍显示「—」。
- **Oh My Pi 的首字时间**（[#10989](https://github.com/farion1231/cc-switch/pull/10989)）：更新后新导入的请求会显示，以前的记录不补。
- **Antigravity 和 Gemini CLI 的失败请求**（[#10961](https://github.com/farion1231/cc-switch/pull/10961)，修复 [#10960](https://github.com/farion1231/cc-switch/issues/10960)，见 [#10984](https://github.com/farion1231/cc-switch/issues/10984)）：经路由使用时，有的供应商先返回成功，中途才报错，或者只给出思考内容就断开。这类请求以前没有记录，或者被记成成功，现在会记为失败并写明原因。
- **Kimi K3.2 Flash**（见 [#10947](https://github.com/farion1231/cc-switch/issues/10947)）：补上了价格，之前显示未定价的记录会自动补算。

### 供应商与账号

- **OpenCode Go 和 Zen 换了新地址**（[#10583](https://github.com/farion1231/cc-switch/pull/10583)，修复 [#10693](https://github.com/farion1231/cc-switch/issues/10693)）：预设改用官方文档里的新地址。已经添加的供应商不会改动，旧地址目前仍然可用。
- **Claude Opus 5.6 和 Sonnet 5.6**（见 [#11000](https://github.com/farion1231/cc-switch/issues/11000)）：经路由使用时，Claude Desktop 和 Claude Code 会把它们当成旧一代的模型，显示的名称、默认思考强度和输出上限都不对。Claude Code 请更新到 2.1.354 或更高版本，更早的版本不认识这两个模型，输出上限只有 32K。
- **统一供应商的添加按钮**（见 [#10950](https://github.com/farion1231/cc-switch/issues/10950)）：管理页下方恢复了「添加统一供应商」按钮。保存成功但同步失败时，会如实提示，不再说成保存失败。
- **托盘显示 Kimi 官方账号的额度**（见 [#10958](https://github.com/farion1231/cc-switch/issues/10958)）：在托盘面板的 Kimi Code 供应商列表里可以看到，数字是主窗口最近一次查到的。
- **Antigravity 查不到额度时的提示**（见 [#10861](https://github.com/farion1231/cc-switch/issues/10861)）：查额度需要 Antigravity CLI。只装了桌面版时，现在会提示去「应用」页安装，不再让你反复重新登录。
- **Qoder 账号**：授权中心里的 Qoder 换成了和其他服务一样的样式，切换、重新登录和删除都在账号的「…」菜单里。

### 其他

- **Windows 上通过 NVM 安装的工具没有更新提示**（见 [#10995](https://github.com/farion1231/cc-switch/issues/10995)）：使用 NVM for Windows 2.x 时，Claude Code、Codex 等工具可能显示「来源未知」，只能卸载。现在可以正常检查更新和升级了。
- **安装包略小了一些**：压缩了内置图标，去掉了用不到的代码。

---

### 致谢

感谢 [@adamzhang1987](https://github.com/adamzhang1987)（OpenCode 新地址）、[@joeylu0805](https://github.com/joeylu0805)（Antigravity 失败请求）、[@Ming-Sir-69](https://github.com/Ming-Sir-69)（Codex WebSocket 设置）、[@zujianzhao4-coder](https://github.com/zujianzhao4-coder)（Gemini 工具按需加载）、[@RozenScarlet](https://github.com/RozenScarlet)（Oh My Pi 首字时间）的贡献。

感谢 [@KevinYe0725](https://github.com/KevinYe0725)、[@xinxinxiaoxin](https://github.com/xinxinxiaoxin)、[@Matthew-Laplace](https://github.com/Matthew-Laplace)、[@ink1453](https://github.com/ink1453)、[@misaka16180](https://github.com/misaka16180)、[@Turbo176](https://github.com/Turbo176)、[@DDSUN0101](https://github.com/DDSUN0101)、[@Aircat88](https://github.com/Aircat88)、[@MakNooN0301](https://github.com/MakNooN0301)、[@wangtong0622](https://github.com/wangtong0622)、[@Stars-22](https://github.com/Stars-22)、[@Jackzigen](https://github.com/Jackzigen)、[@kimicalvin](https://github.com/kimicalvin)、[@apricityjin](https://github.com/apricityjin)、[@love4terra](https://github.com/love4terra)、[@Laputa1729](https://github.com/Laputa1729) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.61] - 2026-12-23

Claude Code 的聚合模式可以给 Haiku、Sonnet、Opus、Fable 四个档位分别选模型，后台任务和子代理不用再跟着用最贵的那个。

修复了 Codex 经路由使用部分供应商时没有终端和改文件工具，以及 Claude Code 接 DeepSeek 时忘记之前的思考、越跑越慢。Antigravity 切换账号也更可靠了。

---

### 聚合模式

- **Claude Code 的四个档位可以分别选模型**（[#8323](https://github.com/farion1231/cc-switch/pull/8323)，见 [#7889](https://github.com/farion1231/cc-switch/issues/7889)、[#10912](https://github.com/farion1231/cc-switch/issues/10912)）：以前四个档位都指向默认供应商的第一个模型，生成标题这类后台小任务、自动模式的判断和指定了档位的子代理也都用它。现在到「聚合设置 → 模型绑定」里，可以给每个档位选聚合里的任意模型。
  - **不设置也会变**：Haiku、Sonnet 和 Fable 默认改用默认供应商自己的模型映射，没配映射的仍用第一个模型。Opus 不变。
  - 每个档位实际用哪个模型，在「模型绑定」里都能看到。
- **Codex 从聚合切回直连后，旧会话一直报 404**（见 [#10926](https://github.com/farion1231/cc-switch/issues/10926)）：默认供应商是第三方时，在聚合里用过 GPT 模型的会话，切回直连后可以接着聊了。
  - 更新前就有的聚合会话，请先在聚合模式里再发一条消息，然后切回直连。
  - 已经卡住的会话，请选一个当前能用的模型发一条消息（这条仍会报错），再执行 `/compact`，然后完全退出并重开 Codex。

### Codex 与 Claude Code

- **Codex 没有终端和改文件的工具**（见 [#7565](https://github.com/farion1231/cc-switch/issues/7565)）：新版 Codex 换了工具的声明方式，供应商使用 Chat、Anthropic 或 Gemini 格式时，`exec` 和 `apply_patch` 会在转换时丢掉，模型没法执行命令和改文件。现在可以正常使用。
- **Claude Code 接 DeepSeek 时忘记之前的思考**（[#10933](https://github.com/farion1231/cc-switch/pull/10933)，修复 [#10930](https://github.com/farion1231/cc-switch/issues/10930)）：经路由使用 Responses 格式的 DeepSeek 等供应商时，每次调用工具后模型都看不到之前的思考，只能从头再想，耗时明显变长。更新后请新开会话，旧会话里丢掉的思考补不回来。
- **Claude Code 接 Gemini 时历史回复被换掉**（[#10906](https://github.com/farion1231/cc-switch/pull/10906)，修复 [#9462](https://github.com/farion1231/cc-switch/issues/9462)）：对话历史里的某条回复，有时会被另一条不相关的回复顶替。
- **Claude Opus 5.6 和 Sonnet 5.6**：补上了这两个模型的价格。它们不能关闭思考，Codex 经路由使用时如果把推理强度设为 `none`，现在会改用低强度。

### Antigravity

- **切换账号时一起退出第三方网关**（[#10872](https://github.com/farion1231/cc-switch/pull/10872)，见 [#10580](https://github.com/farion1231/cc-switch/issues/10580)）：以前在授权中心切换账号，如果正在用第三方供应商，会提示成功，但请求还是发给第三方。现在会同时换到这个账号的官方供应商。路由和聚合模式下不能切换账号，会提示先退出。
- **切换后又变回原来的账号**（[#10913](https://github.com/farion1231/cc-switch/pull/10913)）：切换时如果正好在后台查询额度，新账号可能会被旧账号覆盖。
- **额度显示成上一个账号的**（[#10908](https://github.com/farion1231/cc-switch/pull/10908)）：1.5.28 之前的 agy 读不了新的登录方式，现在会提示升级，不再显示错误的额度。
- **「使用中」和实际登录的账号不一致**（[#10901](https://github.com/farion1231/cc-switch/pull/10901)）：直连官方时，现在会跟着当前登录的账号走。
- **Windows 上升级总是超时**（[#10924](https://github.com/farion1231/cc-switch/pull/10924)，修复 [#10923](https://github.com/farion1231/cc-switch/issues/10923)）：agy 自带的升级超过 10 分钟就会中断，网速慢时装不上。现在由 CC Switch 直接下载，中断后可以续传，agy 正在运行时也能升级。
- **部分供应商经路由使用时报 404**（[#10895](https://github.com/farion1231/cc-switch/pull/10895)，修复 [#10894](https://github.com/farion1231/cc-switch/issues/10894)）：请求地址以 `/v4` 这类版本号结尾时（如智谱 GLM Coding Plan），不会再多拼一段 `/v1`。
- **用量记到了别的模型上**（[#10763](https://github.com/farion1231/cc-switch/pull/10763)）：提问里提到「Model Selection」时，会被误当成切换了模型。已经导入的用量不会改。

### 应用页

- **识别 OpenCode 桌面版**（[#10845](https://github.com/farion1231/cc-switch/pull/10845)、[#10678](https://github.com/farion1231/cc-switch/pull/10678)，修复 [#10675](https://github.com/farion1231/cc-switch/issues/10675)）：只装了 OpenCode 桌面版时，不再显示未安装。它在应用页里单独占一行，自带的命令行跟着桌面版更新，不能在这里升级或卸载。
- **升级后 Codex 打不开**（[#10931](https://github.com/farion1231/cc-switch/pull/10931)，修复 [#10925](https://github.com/farion1231/cc-switch/issues/10925)）：Codex 刚发布新版的几分钟里，npm 上可能还缺当前系统需要的文件。现在遇到这种情况会保留原来的版本，提示稍后再试。
- **DeepSeek Harness 安装后卡住**（[#10717](https://github.com/farion1231/cc-switch/pull/10717)，见 [#10716](https://github.com/farion1231/cc-switch/issues/10716)）：npm 12 默认不运行依赖的安装脚本，现在安装和升级时会放行它需要的几个。
- **Scoop 全局安装的工具无法升级**（[#10565](https://github.com/farion1231/cc-switch/pull/10565)）：现在可以升级了。没有管理员权限时不会执行，会给出需要手动运行的命令。

### 用量与额度

- **请求日志新增「思考强度」列**：默认显示，不需要可以在表格上方的「请求日志的列」菜单里关掉。
- **OpenRouter 的普通 Key 看不到额度**（[#10632](https://github.com/farion1231/cc-switch/pull/10632)，见 [#7917](https://github.com/farion1231/cc-switch/issues/7917)）：这类 Key 没有权限查账户余额，现在改为显示这个 Key 自己的剩余额度，没有设上限时显示累计用量。
- **MiniMax Code 的顾问用量没有统计**（[#10914](https://github.com/farion1231/cc-switch/pull/10914)）：现在会计入，来源显示为「MiniMax Code (Advisor)」。
- **额度消耗节奏更准**（[#10910](https://github.com/farion1231/cc-switch/pull/10910)，见 [#9404](https://github.com/farion1231/cc-switch/issues/9404)）：小米 MiMo 和火山方舟的套餐改按实际计费周期计算，用完的额度不再显示节奏标签。
- **GitHub Copilot 的额度详情**（[#10911](https://github.com/farion1231/cc-switch/pull/10911)）：额度显示设为「已用」时，悬停详情也会显示已用次数。
- **改过系统时间后用量不再更新**（见 [#10889](https://github.com/farion1231/cc-switch/issues/10889)）：系统时间调快又调回来之后，OpenCode 和 ZCode 的新用量会一直导入不了。

### Skills

- **手动删除的 Skill 一直留在列表里**（见 [#2279](https://github.com/farion1231/cc-switch/issues/2279)）：在 CC Switch 之外删掉文件的 Skill，现在会标出「文件缺失」，可以一次移除这些记录。应用目录里的实际文件会保留。
- **skills.sh 只能看到前 20 条结果**（[#10888](https://github.com/farion1231/cc-switch/pull/10888)）：现在一次最多显示 200 条，去掉了不起作用的「加载更多」。

### 供应商

- **模型列表不完整**：有些供应商的模型列表是分页的，以前只读第一页，例如 DeepInfra 的 91 个模型只能看到 20 个。
- **腾讯 Token Plan 获取模型失败**（[#10869](https://github.com/farion1231/cc-switch/pull/10869)，修复 [#10868](https://github.com/farion1231/cc-switch/issues/10868)）：换成了新的模型列表地址，已经添加的供应商不用改。
- **统一供应商**：模型留空时，不会再把空的模型名写进配置。已经受影响的供应商，重新同步一次就能恢复。预览里的 Codex 地址也和实际写入的一致了。

### 其他

- **SOCKS5 代理**（[#10617](https://github.com/farion1231/cc-switch/pull/10617)、[#7406](https://github.com/farion1231/cc-switch/pull/7406)，见 [#7393](https://github.com/farion1231/cc-switch/issues/7393)）：域名改由代理服务器解析，按域名分流的规则可以生效，也不受本机 DNS 影响。代理测试失败时会显示原因。
- **macOS 托盘面板**（[#10905](https://github.com/farion1231/cc-switch/pull/10905)、[#9839](https://github.com/farion1231/cc-switch/pull/9839)，修复 [#9582](https://github.com/farion1231/cc-switch/issues/9582)）：其他应用全屏时，点托盘图标可以正常打开面板和菜单。使用多个显示器时，面板也能按 Esc 或点别处关闭了。
- **用量设置**（[#10893](https://github.com/farion1231/cc-switch/pull/10893)）：精简了「自动扫描会话日志」的说明。

---

### 致谢

感谢 [@parkavenue9639](https://github.com/parkavenue9639)（聚合模式的档位绑定）、[@funkpopo](https://github.com/funkpopo)（OpenCode 桌面版、Antigravity 账号）、[@jimpablo](https://github.com/jimpablo)（Antigravity 账号切换、额度显示）、[@element-17](https://github.com/element-17)（Antigravity 额度查询）、[@sandy-wangzining](https://github.com/sandy-wangzining)（Antigravity 升级、DeepSeek Harness 安装）、[@Jackzigen](https://github.com/Jackzigen)（DeepSeek 思考内容）、[@abzzyyxcpht](https://github.com/abzzyyxcpht)（Gemini 历史回复）、[@Dopetaiga](https://github.com/Dopetaiga)（Codex 工具）、[@skahsd](https://github.com/skahsd)（Codex 升级检查）、[@haveqqq](https://github.com/haveqqq)（Scoop 升级）、[@thislyc](https://github.com/thislyc)（Antigravity 请求地址）、[@mikessslx](https://github.com/mikessslx)（Antigravity 用量）、[@syxscott](https://github.com/syxscott)（MiniMax Code 用量）、[@likHarvey](https://github.com/likHarvey)（OpenRouter 额度）、[@minimote](https://github.com/minimote)（skills.sh 搜索）、[@Gaojuxin09](https://github.com/Gaojuxin09)（腾讯 Token Plan）、[@lkidc](https://github.com/lkidc) 和 [@SailingLoong](https://github.com/SailingLoong)（SOCKS5 代理）、[@DreamDonghao](https://github.com/DreamDonghao) 和 [@ycl-2004](https://github.com/ycl-2004)（macOS 托盘）、[@allenxu09](https://github.com/allenxu09)（用量设置）的贡献。

感谢 [@maybeclear](https://github.com/maybeclear)、[@zakura0229](https://github.com/zakura0229)、[@rayfalling](https://github.com/rayfalling)、[@Lawrence-Ding-Hare](https://github.com/Lawrence-Ding-Hare)、[@NaimioChan](https://github.com/NaimioChan)、[@QHSsss](https://github.com/QHSsss)、[@xlsyit](https://github.com/xlsyit)、[@wfeng0514](https://github.com/wfeng0514)、[@chenzk14](https://github.com/chenzk14)、[@SunflowerNocturne](https://github.com/SunflowerNocturne)、[@Xavier9896](https://github.com/Xavier9896)、[@yyxmm](https://github.com/yyxmm)、[@BlueOcean223](https://github.com/BlueOcean223)、[@JounQin](https://github.com/JounQin) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.60] - 2026-12-21

切换供应商后，Codex、Claude Desktop 和 Antigravity 的桌面版可以直接在提示里一键重启。会话页能看到新版 OpenClaw 的会话了。

修复了 Codex 接部分第三方供应商时压缩上下文一直失败、会话无法继续。Codex 的长会话经路由发给 ChatGPT 时，上传的数据也少了很多。

---

### 桌面版一键重启

- **切换后直接重启桌面版**（[#10569](https://github.com/farion1231/cc-switch/pull/10569)，见 [#9024](https://github.com/farion1231/cc-switch/issues/9024)、[#10540](https://github.com/farion1231/cc-switch/issues/10540)）：Codex、Claude Desktop 和 Antigravity 的桌面版只在启动时读配置，以前每次切换都要自己退出再打开。现在切换供应商、切换模式或编辑供应商后，如果桌面版的配置有变化，成功提示里会有「重启应用」按钮。
  - 桌面版正在运行时会先弹确认框，因为重启会中断正在进行的任务。可以勾选「不再提示」，之后想恢复，到「设置 → 通用」打开「重启桌面应用前确认」。
  - Codex 页面顶部提示还在用旧配置时，也多了「重启 Codex 桌面版」按钮。
  - 没装桌面版时不会出现按钮。

### Codex

- **接部分第三方供应商时压缩上下文一直失败**（见 [#10850](https://github.com/farion1231/cc-switch/issues/10850)）：有些原生 Responses 供应商校验比较严格，会拒绝 Codex 的压缩请求，报错里有「'tool_choice' is only allowed when 'tools' are specified」，之后每条新消息都会失败。现在经路由使用这些供应商可以正常压缩。
- **长会话上传更少**：Codex 每一轮都会重发整段历史。经路由发给 ChatGPT 的较大请求现在会先压缩，实测上传量约为原来的三分之一。Claude Code 使用 ChatGPT 账号时同样生效，发给其他供应商的请求不变。
- **编辑上下文上限时改坏配置**（[#10839](https://github.com/farion1231/cc-switch/pull/10839)、[#8789](https://github.com/farion1231/cc-switch/pull/8789)，修复 [#10838](https://github.com/farion1231/cc-switch/issues/10838)、[#8784](https://github.com/farion1231/cc-switch/issues/8784)）：`config.toml` 里写成 `1_000_000` 这类格式的数字现在能正确识别，不会再多写一行重复的设置，导致 Codex 读不了配置。`developer_instructions` 里的示例文字也不会再被当成设置改掉。
- **MCP 超时设置不生效**（[#10855](https://github.com/farion1231/cc-switch/pull/10855)，修复 [#10853](https://github.com/farion1231/cc-switch/issues/10853)）：MCP 服务器里的 `toolCallTimeoutMs` 同步到 Codex 时，会换算成 Codex 认识的 `tool_timeout_sec`，启动时不再提示未知字段。

### 会话

- **看不到 OpenClaw 的会话**（[#10866](https://github.com/farion1231/cc-switch/pull/10866)，修复 [#10865](https://github.com/farion1231/cc-switch/issues/10865)）：新版 OpenClaw 把会话改存到 SQLite 数据库，会话页因此是空的。现在可以正常浏览和搜索，旧版留下的会话也还能看。
  - OpenClaw 会归档长时间没有活动的会话，这些会话只显示提示，内容要到 OpenClaw 里看。
  - 存在数据库里的会话不能在 CC Switch 里删除，请在 OpenClaw 里删。
- **会话里的图片不显示**：安装版的会话详情里，图片只显示成一行文字，现在能正常显示了。

### Antigravity

- **聚合模式下模型列表不完整**（[#10760](https://github.com/farion1231/cc-switch/pull/10760)）：默认供应商用 OpenAI 协议、又没有填模型时，列表里现在也会包含聚合的其他供应商的模型。
- **编辑供应商时保存了不能用的设置**（[#10766](https://github.com/farion1231/cc-switch/pull/10766)）：使用 OpenAI 协议时必须填请求地址，模型 ID 重复时会提示。获取模型途中改了地址、协议或 Key，也不会再显示旧地址的结果。
- **官方供应商保存用量设置后开始自动查询**（[#10873](https://github.com/farion1231/cc-switch/pull/10873)，见 [#10580](https://github.com/farion1231/cc-switch/issues/10580)）：每查一次额度都要启动一次 agy，所以默认不自动查询，但在用量设置里直接点保存会把它打开。现在默认间隔显示为 0。如果之前已经被打开，请把「自动查询间隔」改成 0。
- **打开终端时说明权限规则**（[#10758](https://github.com/farion1231/cc-switch/pull/10758)，见 [#10752](https://github.com/farion1231/cc-switch/issues/10752)）：从带 API Key 的供应商打开终端时，agy 会单独保存这家的权限规则，在别处允许过的操作可能还要再确认一次。打开终端的对话框里现在会说明这一点。

### 供应商与预设

以下改动只影响新添加的供应商，已经添加的不会变。

- **Gemini 4 Argon 已停用**：Google 已于 12 月 15 日停用 `gemini-4-argon`，用到它的预设基本都改成了 `gemini-4-carbon`。如果你已经添加的供应商还在用 Argon 并且报错，请编辑供应商，换成 `gemini-4-carbon`。
- **新增预设**：Anthropic API 和 Gemini API（[#10854](https://github.com/farion1231/cc-switch/pull/10854)）。
- **APIKEY.FUN**：预设换成新的 API 地址。

### 其他

- **升级工具前没有检查 Node 版本**（[#10734](https://github.com/farion1231/cc-switch/pull/10734)）：Windows 上用 npm 或 pnpm 安装的工具，以及 macOS、Linux 上用 pnpm 安装的工具，现在升级前也会检查 Node 版本，不满足要求时会直接提示，不会装到一半才失败。
- **「全部升级」的数量看起来不对**：同一个工具装了多份时，收起的那几份里有几处可以升级，现在会写出来。升级确认框也重新排了版，较长的命令会完整显示。
- **自动下载新版本时重复下载**（[#10769](https://github.com/farion1231/cc-switch/pull/10769)）：后台正在下载 CC Switch 新版本时，关于页的更新按钮会显示下载状态，不能再点。
- **文档**：用户手册、攻略和界面里过时的说法已经更新（[#10878](https://github.com/farion1231/cc-switch/pull/10878)），并补充了一键重启、OpenClaw 会话和 Antigravity 额度查询的说明。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（桌面版一键重启、Node 版本检查、文档更新）、[@mikessslx](https://github.com/mikessslx)（Antigravity 模型列表、供应商编辑和权限说明）、[@Jackzigen](https://github.com/Jackzigen)（OpenClaw 会话）、[@kstanghere](https://github.com/kstanghere) 和 [@DasuKake2015](https://github.com/DasuKake2015)（Codex 上下文设置）、[@btsd321](https://github.com/btsd321)（Codex MCP 超时）、[@ssuce885-glitch](https://github.com/ssuce885-glitch)（官方 API 预设）、[@jimpablo](https://github.com/jimpablo)（Antigravity 用量设置）、[@minimote](https://github.com/minimote)（更新按钮）、[@iSanae233](https://github.com/iSanae233)（issue 模板）的贡献，也感谢 [@imysen](https://github.com/imysen) 在 [#9428](https://github.com/farion1231/cc-switch/pull/9428) 里对桌面版重启的探索。

感谢 [@pzw421125](https://github.com/pzw421125)、[@ejaysss](https://github.com/ejaysss)、[@lqy007700](https://github.com/lqy007700)、[@ixkjje3](https://github.com/ixkjje3)、[@halfkite](https://github.com/halfkite)、[@yunhaotx](https://github.com/yunhaotx)、[@youyeyejie](https://github.com/youyeyejie) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.59] - 2026-12-19

DeepSeek 的费用现在按高峰、空闲时段分开计算。内置预设换上了 GLM-5.4、Step 5、Qwen4 Max 和 GPT-6.3 Astra，Claude Code 里几家 1M 上下文的模型也不再被当成 200K。

修复了 Codex 经部分中转压缩上下文时一直失败，以及 Fedora 45 上无法在应用内更新。

### 升级前请看

- **用阶跃星辰 Step Plan 的**：`step-5-preview` 已于 12 月 18 日从 Step Plan 下线，继续用会报错。已经添加的供应商不会自动更新，请编辑供应商，把模型改成 `step-5`。用国内站「StepFun」预设添加的 Claude Code 和 Claude Desktop 供应商，默认就是这个旧模型。
- **用 Fedora 45 的**：v4.0.58 及更早的版本在 Fedora 45 上无法完成应用内更新，请下载 RPM 手动安装一次 v4.0.59，以后就能在应用内更新了。

---

### 用量与费用

- **DeepSeek 峰谷计价**（实现 [#5296](https://github.com/farion1231/cc-switch/issues/5296)）：DeepSeek V4 起的 Flash 和 Pro 在高峰时段的价格是空闲时段的 2 倍，以前不管什么时间都按同一个价格算。现在按请求开始的时间分档，直连和路由都生效。请求日志的成本后面会显示时钟图标，箭头向上是高峰价，向下是空闲价。
  - DeepSeek 官方、阿里云百炼、MiniMax、OpenCode Go、Ollama Cloud、Command Code 和 ClinePass 默认打开。
  - **如果你用的供应商不在上面，但它的 DeepSeek 模型也分峰谷计价，可以自己打开这个开关**：编辑供应商 → 高级选项 →「DeepSeek 峰谷计价」。
  - Claude Code、Claude Desktop、Codex、Grok Build 和 Antigravity 有这个开关，其他应用只按请求地址自动判断。
  - 已经记录的请求不会重新计算。
- **长上下文计价改用图标**：Codex 请求日志里的「长上下文」标签改成了成本后面的小图标，鼠标悬停可以看到加价明细，连续多行时不再那么抢眼。
- **Gemini Helium 定价**（[#10737](https://github.com/farion1231/cc-switch/pull/10737)）：补上 Gemini Helium 的价格，Antigravity 的 Pro 子代理用到它时，费用不再显示为 0。

### 供应商与预设

以下改动只影响新添加的供应商，已经添加的不会变。

- **1M 上下文被当成 200K**（[#9215](https://github.com/farion1231/cc-switch/pull/9215)）：Claude Code 和 Claude Desktop 的 Kimi、火山豆包、Gemini Native、StepFun、Novita AI 预设，以及 Claude Code 的 AtlasCloud 预设，现在都声明了 1M 上下文，不会再过早压缩对话。
- **默认模型更新**（[#9215](https://github.com/farion1231/cc-switch/pull/9215)、[#10749](https://github.com/farion1231/cc-switch/pull/10749)）：
  - 智谱默认改用 GLM-5.4，Claude Code 和 Claude Desktop 的 Haiku 档用更省额度的 GLM-5.3 Flash。
  - 阶跃星辰默认改用 Step 5。
  - 千问AI平台和 QwenCloud 的 Token Plan 默认改用 Qwen4 Max。
  - OpenAI 预设默认改用 GPT-6.2 Sol，并加入 GPT-6.3 Astra；Claude Code 和 Claude Desktop 的 Fable 档用的就是 GPT-6.3 Astra。
  - Claude Code 和 Claude Desktop 的 Gemini Native 预设默认改用 Gemini 4 Hydrogen，输入和输出单价是之前 Gemini 3.8 Flash 的 2 倍。
- **新增预设**：OpenDesign（见 [#8637](https://github.com/farion1231/cc-switch/issues/8637)）和 Vercel Token Pass。

### Codex

- **经部分中转压缩上下文一直失败**（[#10747](https://github.com/farion1231/cc-switch/pull/10747)，修复 [#10746](https://github.com/farion1231/cc-switch/issues/10746)）：有些原生 Responses 中转会直接返回 Codex 能用的压缩结果，CC Switch 却误报「Upstream returned no summary text for the compaction turn」，还照样消耗额度。现在会原样交给 Codex。

### Linux

- **Fedora 45 上应用内更新失败，还重复要密码**（[#10755](https://github.com/farion1231/cc-switch/pull/10755)，修复 [#10754](https://github.com/farion1231/cc-switch/issues/10754)）：Fedora 45 默认拒绝安装没有签名的 RPM。CC Switch 会先用自己的签名校验更新包，通过后再安装；安装出错时直接显示原因，不再让你重输一遍密码。
- **找不到已安装的终端**（[#10736](https://github.com/farion1231/cc-switch/pull/10736)）：系统里没有 `which` 命令时（比如精简安装的 Arch），装在 `~/.local/bin` 等目录的终端现在也能找到。

### 其他

- **DeepSeek Harness 的子代理会话混在会话列表里**（见 [#10740](https://github.com/farion1231/cc-switch/issues/10740)）：会话页不再单独列出子代理的会话，它们的用量照常统计。
- **添加 CodeBuddy 账号时只提示「command not found」**（见 [#10653](https://github.com/farion1231/cc-switch/issues/10653)）：登录要用到 CodeBuddy CLI，只装了 CodeBuddy IDE 不行。现在终端里会说明原因，并提示先到「应用」页安装。
- **安装路径含特殊字符时 CLI 升级失败**（[#10735](https://github.com/farion1231/cc-switch/pull/10735)）：macOS 和 Linux 上，路径里有括号、引号或 `$` 时也能正常升级。
- **文档**：用户手册补充了 DeepSeek 峰谷计价、Fedora 45 的更新方法、子代理会话和 CodeBuddy 登录的说明。

---

### 致谢

感谢 [@zydo](https://github.com/zydo)（预设更新、1M 上下文）、[@DeathFishAtEase](https://github.com/DeathFishAtEase)（Codex 上下文压缩）、[@Lingbou](https://github.com/Lingbou)（Fedora 更新）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Gemini Helium 定价）、[@woodti](https://github.com/woodti)（Linux 终端检测）、[@funkpopo](https://github.com/funkpopo)（安装路径转义）的贡献，也感谢 [@minc-nice-100](https://github.com/minc-nice-100) 在 [#9047](https://github.com/farion1231/cc-switch/pull/9047) 里对分时段计价的探索。

感谢 [@xz0907zx-local](https://github.com/xz0907zx-local)、[@Jinmoli](https://github.com/Jinmoli)、[@brucezheng89](https://github.com/brucezheng89)、[@Joe-Wong](https://github.com/Joe-Wong)、[@SirZzz](https://github.com/SirZzz)、[@nasymonk](https://github.com/nasymonk)、[@wilburzabel](https://github.com/wilburzabel)、[@peak-518](https://github.com/peak-518)、[@wangtong0622](https://github.com/wangtong0622) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.58] - 2026-12-18

这一版的 Codex 和 Grok Build 可以直接接入 Gemini 原生接口。请求日志可以看到每次请求的思考强度，Codex 用了 Fast 模式或按长上下文计价时也会标出来。

修复了几个用起来很明显的问题：GitHub Copilot 供应商下 Claude Code 用 `/model` 换不了模型；新版 Antigravity 读不了 CC Switch 同步的 Skills；「应用」页在部分网络下检查新版本很慢，还会漏报。

---

### Codex 与 Grok Build

- **支持 Gemini Native 上游**（[#10368](https://github.com/farion1231/cc-switch/pull/10368)，实现 [#10300](https://github.com/farion1231/cc-switch/issues/10300)）：只提供 Gemini 原生接口（generateContent）的服务，可以在高级选项里把上游格式选成 Gemini Native，路由和聚合模式都能用。思考签名、用量和缓存统计、上下文压缩都已适配。
- **DeepSeek 模型目录同步官方配置**（[#10687](https://github.com/farion1231/cc-switch/pull/10687)）：Codex 里 DeepSeek 直连的模型目录改为跟 DeepSeek 官方 Codex 配置脚本 v1.7.0 一致，DeepSeek V4 Flash 改用新的指令模板，并恢复按需加载 MCP 工具（Tool Search）。
- **关掉的「旧模型列表」提示又出现**（[#10679](https://github.com/farion1231/cc-switch/pull/10679)）：关掉「Codex 还在用旧的模型列表」提示后，切到别的应用再回来，它不会再出现。只有模型列表真的重新生成（比如直连 → 路由 → 重启 Codex → 直连）或换了账号，才会重新提示。

### Claude Code

- **GitHub Copilot 供应商用 `/model` 换不了模型**（修复 [#10726](https://github.com/farion1231/cc-switch/issues/10726)）：Claude Code 换模型前会先发一条很短的请求，检查新模型能不能用。CC Switch 以前把它当成预热请求，改发给 `gpt-5-mini`，而 Copilot 已经下线了这个模型，所以每次都报 `model not changed`。现在这条请求会发给你选的模型，每次换模型会多用一次 Premium 请求。
- **经 Gemini Native 上游时，部分 MCP 工具让每轮对话都报错**（见 [#10706](https://github.com/farion1231/cc-switch/issues/10706)）：工具参数里有数字或布尔值的枚举时，Gemini 会拒绝整个请求。现在这类工具改用 Gemini 能接受的格式发送，原本正常的工具不受影响。

### Antigravity

- **读不了 CC Switch 同步的 Skills**：agy 1.5.29 起不再读取指向 `~/.gemini/config/skills` 以外的链接，Skill 能列出来，但打开时报「Matches hardcoded system protection boundary rule」。macOS 和 Linux 默认用链接同步，所以 Skill 全都用不了。现在同步到 Antigravity 的 Skill 在所有平台都会复制一份（Windows 以前就是这样），CC Switch 启动时也会把旧版本建的链接换成副本。

### 应用页

- **检查新版本很慢，还会漏报**（[#10695](https://github.com/farion1231/cc-switch/pull/10695)、[#10713](https://github.com/farion1231/cc-switch/pull/10713)、[#10721](https://github.com/farion1231/cc-switch/pull/10721)，修复 [#10692](https://github.com/farion1231/cc-switch/issues/10692)）：有备用来源的 CLI（Claude Code、Codex、OpenCode、CodeBuddy CLI、GitHub Copilot CLI、Hermes），官方来源 2 秒内没响应就同时查备用来源，最多等 15 秒。以前官方来源连不上时，要卡 15 到 30 秒，而且不显示新版本。
- **Windows 上安装或升级失败**（[#10695](https://github.com/farion1231/cc-switch/pull/10695)）：证书吊销检查的服务器连不上时，下载不再直接失败；PowerShell 报错时会显示真正的原因。
- **NVM for Windows 2.x 下 CLI 显示两遍**（见 [#10710](https://github.com/farion1231/cc-switch/issues/10710)）：Claude Code、Codex、OpenCode、DeepSeek Harness 和 Copilot CLI 会多出一行「来源未知」，还能被卸载。现在会识别成同一个安装。
- **DeepSeek Harness 可以一键更新**：DeepSeek Harness 只发布预发布版，以前一律要手动更新。现在预发布版之间可以直接升级到指定版本，不会被换到正式版通道。按钮文字「更新说明」改为「手动更新」。

### 用量与额度

- **请求日志显示思考强度**（[#8220](https://github.com/farion1231/cc-switch/pull/8220)，实现 [#8206](https://github.com/farion1231/cc-switch/issues/8206)）：悬停模型名或打开请求详情，可以看到这次请求的思考强度（如 `high`、`xhigh`）。支持 Codex、Claude Code、Grok Build、Kimi、OpenCode 和 Pi，包括经路由的请求和会话日志导入的记录。
- **标出 Codex 的 Fast 和长上下文计价**：用了 Fast 模式的请求，模型名后面有闪电图标；输入超过 272K token、按长上下文价计费的请求，成本旁边有「长上下文」标签。请求详情里的成本明细会分开列出长上下文价、Fast ×2 和供应商自己的成本倍率。
- **消耗快慢标签更好懂**：「各档额度」里的标签以前写成「宽裕 · 36%」，这个 36% 是周期剩余的时间，放在「剩余 85%」旁边容易看成另一个额度。现在「宽裕」「正常」只显示文字，「偏快」「极快」显示按平均速度大约多久用完，如「约 40m 用完」。还没开始计时的周期（如 Antigravity 的 Claude 额度）算作「宽裕」。卡片上的额度各行也对齐了。
- **速度和首字时间的说明更清楚**（[#10728](https://github.com/farion1231/cc-switch/pull/10728)）：用量页这四项的帮助改成一句定义，再分「路由」和「≈ 估算」两行说明。
- **Mistral Small 4 和 LongCat 的请求费用显示为 0**（见 [#10574](https://github.com/farion1231/cc-switch/issues/10574)）：补上 `mistral-small-2603`、`longcat-2.5` 和 `longcat-2.0` 的价格，并按 Mistral 官网更正 Mistral Small 4 的价格。

### 供应商与预设

- **LongCat 预设默认改用 LongCat-2.5**：LongCat 的文档里现在只有这个模型。它支持读图，最多输出 256K token。已经添加的 LongCat 供应商不受影响。
- **Oh My Pi 新装后启用供应商报「无法安全编辑」**（[#10699](https://github.com/farion1231/cc-switch/pull/10699)，修复 [#10696](https://github.com/farion1231/cc-switch/issues/10696)）：omp 首次生成的配置文件写的是 `providers: {}`，以前 CC Switch 不认。

### 其他

- **含中文引号的 TOML 被改坏**（[#10636](https://github.com/farion1231/cc-switch/pull/10636)，见 [#8559](https://github.com/farion1231/cc-switch/issues/8559)）：本来就合法的 MCP 或 Codex 配置，如果字符串里有 `“` `”`，以前会被改写，参数丢失或无法解析。现在合法的配置原样保留。
- **取消 SQL 导出时不再报错**（[#10640](https://github.com/farion1231/cc-switch/pull/10640)）：在保存对话框里点取消，导出直接结束，不再提示选择文件失败。
- **文档**：贡献指南说明 CI 用 cargo-nextest 跑 Rust 测试、本地仍用 cargo test（[#10639](https://github.com/farion1231/cc-switch/pull/10639)）。用户手册补充 Codex 的 Gemini Native 上游、Fast 和长上下文标识、消耗快慢标签，以及 Antigravity 的 Skills 同步方式。

---

### 致谢

感谢 [@allenxu09](https://github.com/allenxu09)（Gemini Native 上游、速度说明）、[@funkpopo](https://github.com/funkpopo)（思考强度、版本检测）、[@zydo](https://github.com/zydo)（旧模型列表提示、SQL 导出、贡献指南）、[@Jackzigen](https://github.com/Jackzigen)（Oh My Pi 配置）、[@xqnode](https://github.com/xqnode)（TOML 引号）、[@iy88](https://github.com/iy88)（DeepSeek 模型目录）的贡献。

感谢 [@shermanwan](https://github.com/shermanwan)、[@alialrikabi313](https://github.com/alialrikabi313)、[@QianChang927](https://github.com/QianChang927)、[@hoyogang](https://github.com/hoyogang)、[@realvathy](https://github.com/realvathy)、[@GQH666666](https://github.com/GQH666666)、[@Can1017](https://github.com/Can1017)、[@jackmsn001](https://github.com/jackmsn001)、[@hulkbig](https://github.com/hulkbig) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.57] - 2026-12-17

**Kimi For Coding 套餐用户请注意**：`k3` 和 `k3-256k` 将在北京时间 12 月 18 日 20:00 从套餐下线。这一版的 Codex 预设已换成 K3.1 Pro，但不会改动已经添加的供应商。如果你正在用这两个模型，请自己更换，方法见下面的「供应商与预设」。

这一版还修复了 Codex 持续模式（∞）下缓存命中率很低的问题，改进了「应用」页的更新，并支持 DeepSeek Harness 桌面版。模型定价可以改用 modelinfo.dev 作为数据源，额度旁边的消耗快慢标签也可以关闭。

---

### 供应商与预设

- **Kimi 换成 K3.1 Pro**：
  - **Kimi For Coding（Codex）**：`k3` 和 `k3-256k` 换成 `k3.1-pro` 和 `k3.1-pro-highspeed`，默认仍是 `kimi-for-coding`。如果你的供应商里还有 `k3` 或 `k3-256k`，请在编辑页换成新模型。Plus 和 Moderato 套餐的 `k3.1-pro` 只支持 256K 上下文，请把上下文窗口改为 262144，否则超出后会报 403。
  - **Kimi 开放平台**：Codex 预设默认改用 `kimi-k3.1-pro`，`kimi-k3` 仍然保留。K2 系列预计 12 月底全部下线，已从各应用的预设中移除；正在使用 K2 的供应商也请尽快更换。
- **新增 ModelGo 和 OpenKodo 预设**：OpenKodo 还可以在卡片上显示 5 小时、7 天和每月的套餐用量。
- **统一供应商同步失败时的提示**（[#10664](https://github.com/farion1231/cc-switch/pull/10664)）：复制或编辑后，如果已经保存、只是同步到应用失败，以前会提示整个操作失败，列表也不刷新，容易重复添加或改丢内容。现在会说明只是同步失败，并显示最新内容。

### Codex

- **持续模式（∞）下缓存命中率很低**（[#10650](https://github.com/farion1231/cc-switch/pull/10650)，修复 [#10649](https://github.com/farion1231/cc-switch/issues/10649)）：持续模式下，Codex 几乎每次请求都会附带当前时间。转换成 Chat 或 Anthropic 格式时，这段时间会改动开头的系统提示词，让后面整段对话的缓存失效。修复后实测，DeepSeek V4 Pro 的缓存命中率从 35% 提高到 95%，Kimi K3 从 56% 提高到 94%。
- **部分中转站一开始回复就报错，错误信息只有「null」**：有些中转站会在每段数据里带一个空的 `error` 字段，以前会被当成上游出错。

### Claude Code

- **移除两个不再需要的开关**：「显式启用 Tool Search」和「禁用 Artifact 工具」。新版 Claude Code 已默认按需加载 MCP 工具，也修复了 Artifact 工具让部分第三方接口报 400 的问题。已经保存的设置不受影响。
- **上游不支持 Tool Search 时**（见 [#9442](https://github.com/farion1231/cc-switch/issues/9442)）：如果使用 MCP 工具时一直报错，可以在供应商 JSON 的 `env` 里加上 `"ENABLE_TOOL_SEARCH": "false"`。以前在聚合模式下这样设置不生效，现在只要有一个供应商关闭，整个聚合都会关闭。
- **Windows 上切换供应商后残留空的环境变量**（见 [#10625](https://github.com/farion1231/cc-switch/issues/10625)）：`settings.json` 被占用时，清理会失败，而且不再重试。现在会自动重试几次。
- **「关闭 auto mode 服务端检查」有使用期限**：Claude Code 的本机检查将在 2027 年 2 月 16 日前停用，之后这个开关不再起作用。界面和手册里已补充说明。

### 应用页

- **支持 DeepSeek Harness 桌面版**（[#10598](https://github.com/farion1231/cc-switch/pull/10598)，修复 [#10567](https://github.com/farion1231/cc-switch/issues/10567)）：可以看到桌面版的版本和安装路径。桌面版自带的 `dsh` 会跟随桌面版更新，CC Switch 不再为它提供升级，避免用 npm 另装一份。
- **装在自定义目录的 CLI 可以原地升级**（[#10630](https://github.com/farion1231/cc-switch/pull/10630)，修复 [#10626](https://github.com/farion1231/cc-switch/issues/10626)）：以前升级自定义 npm 目录里的 CLI，可能会在默认目录再装一份。
- **GitHub Copilot CLI**（[#10630](https://github.com/farion1231/cc-switch/pull/10630)）：可以识别预发布版和 Windows 安装包（MSI）版。Windows 上新增用 WinGet 安装预发布版；MSI 版有新版本时会显示「更新说明」，需要自己更新。
- **用 Homebrew 安装的 OpenClaw 现在会提示新版本**，并可以直接升级。

### 用量与额度

- **定价可以选择数据源**（[#10623](https://github.com/farion1231/cc-switch/pull/10623)）：除了 models.dev，还可以用 modelinfo.dev 导入和自动同步模型价格，补全模型参数。默认仍是 models.dev。
- **可以关闭消耗快慢标签**（[#10677](https://github.com/farion1231/cc-switch/pull/10677)，见 [#10674](https://github.com/farion1231/cc-switch/issues/10674)）：在「设置 → 通用 → 外观 → 额度消耗节奏」里，可以选择全部显示、仅托盘、仅主界面或关闭。
- **更新内置价格**：补上 Mistral Large 4、DeepSeek V4.1 Flash 1214、MiniMax M4 HighSpeed 和 Step 5 的价格，并按官网价更正部分 Qwen 和阶跃星辰模型的价格。你自己改过的价格不受影响。
- **自动同步价格时漏掉常用的 GPT 模型**：OpenAI 的医疗行业版占掉了大部分自动同步名额，`gpt-6.2-sol` 等通用模型因此不再更新价格。
- **查询 Antigravity 额度时不再弹出浏览器**（[#10246](https://github.com/farion1231/cc-switch/pull/10246)，见 [#10066](https://github.com/farion1231/cc-switch/issues/10066)）：登录状态无法刷新时，会直接提示登录已过期。

### 路由

- **Claude 接入部分 Chat 格式的上游时，Token 用量一直是 0**（[#10673](https://github.com/farion1231/cc-switch/pull/10673)，修复 [#8791](https://github.com/farion1231/cc-switch/issues/8791)）：有些上游会把用量写成字符串、小数或空值，CC Switch 以前读不出来。现在可以正常统计，Zed 等客户端也能收到正确的用量。
- **连接中途断开时不再自动重发请求**（[#10642](https://github.com/farion1231/cc-switch/pull/10642)）：直连上游时，如果请求可能已经送达，CC Switch 不会在底层再发一遍，避免上游重复处理。故障转移不受影响。
- **上游报错后迟迟不返回内容，会卡住故障转移**（[#10641](https://github.com/farion1231/cc-switch/pull/10641)）：现在最多等 10 秒。
- **请求内容不是有效的 JSON 时返回 400**（[#10661](https://github.com/farion1231/cc-switch/pull/10661)）：以前返回 500，客户端会反复重试。

### 界面

- **菜单太长时可以滚动**（见 [#10631](https://github.com/farion1231/cc-switch/issues/10631)）：例如 Skills 页「筛选」里的来源列表，以前超出窗口的部分看不到，也点不到。
- **窗口较矮时，「复制到其他应用」弹窗的按钮被挤出去**（见 [#10652](https://github.com/farion1231/cc-switch/issues/10652)）：现在列表可以滚动，按钮始终可见。删除会话的确认框也做了同样的修改。
- **恢复数据库后显示同步警告**（[#10643](https://github.com/farion1231/cc-switch/pull/10643)）：数据已经恢复，但写入应用配置失败时，以前只提示成功。

### 文档

- 更新用户手册里的 Claude 快捷开关、Codex API Key 保存位置和套餐用量说明，以及贡献指南里的提交前检查（[#10662](https://github.com/farion1231/cc-switch/pull/10662)）。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（modelinfo.dev 数据源、应用页更新和 DeepSeek Harness 桌面版）、[@zydo](https://github.com/zydo)（路由、数据库恢复、统一供应商和文档）、[@Games55k](https://github.com/Games55k)（Antigravity 额度查询，以及 DeepSeek Harness 桌面版的问题定位和最初实现）、[@Jackzigen](https://github.com/Jackzigen)（Codex 持续模式缓存）、[@allenxu09](https://github.com/allenxu09)（额度消耗节奏开关）、[@zishuQ](https://github.com/zishuQ)（流式用量统计）的贡献。

感谢 [@whc2005](https://github.com/whc2005)、[@shihao-hub](https://github.com/shihao-hub)、[@Dopetaiga](https://github.com/Dopetaiga)、[@thre3y](https://github.com/thre3y)、[@talentvane](https://github.com/talentvane)、[@sduwcdd](https://github.com/sduwcdd)、[@yeliqiu](https://github.com/yeliqiu)、[@nil-pointer-panic](https://github.com/nil-pointer-panic)、[@Nijika-jia](https://github.com/Nijika-jia)、[@NagatoYuki94](https://github.com/NagatoYuki94) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.56] - 2026-12-15

这一版主要改进了「应用」页。安装 CLI 时可以从各种官方安装方式里选一种；已经装好的每一份都能看到来源、版本和路径，并用原来的安装方式升级或卸载。供应商表单的「保存」按钮不再变灰，点保存会一次标出所有问题。授权中心可以隐藏用不到的服务，并调整顺序。

Codex 方面修复了四个问题：模型设置了推理强度后 ∞ 持续模式消失、升级 Codex 后新模型的首次请求特别大、DeepSeek 等上游让会话从某一轮起一直报 400，以及重启 Codex 后「旧的模型列表」提示不消失。此外，上游返回的真实错误不再被显示成「格式转换错误」，复制和导出会话时只包含当前视图的内容。

---

### 应用页

- **安装时可以选择安装方式**（[#9781](https://github.com/farion1231/cc-switch/pull/9781)、[#10591](https://github.com/farion1231/cc-switch/pull/10591)、[#10595](https://github.com/farion1231/cc-switch/pull/10595)）：点「安装」会列出这个应用的官方安装方式，例如 curl、Homebrew、npm、pnpm、Yarn、Bun、PowerShell 和 WinGet，按当前平台显示。大部分可以直接安装，也可以复制命令到终端执行；本机没有的包管理器，对应的安装按钮不可点。Claude Desktop、WorkBuddy 和 ZCode 也有了官方下载入口，Claude Desktop 在 macOS 上可以用 Homebrew 直接安装。
- **管理每一份安装**（见 [#8354](https://github.com/farion1231/cc-switch/issues/8354)）：同一个 CLI 装了多份时，工具行 ⋯ 菜单的「管理」会逐份列出安装方式、版本和路径，并可以选择 CC Switch 使用哪一份。页面上的版本、更新提示和升级都跟随选中的那一份。这个选择只影响 CC Switch 内部调用，不影响「打开终端」。
- **升级和卸载改用原来的包管理器**（[#10591](https://github.com/farion1231/cc-switch/pull/10591)）：以前用 pnpm、Bun、Yarn 或 Vite+ 装的 CLI，升级时可能被 npm 另装一份。现在用哪种方式装的，就用哪种方式升级和卸载。
- **其他改动**：应用默认按名称排序，拖动过的顺序会保留；OpenCode 会提示 v2 迁移；Windows 上用 PowerShell 静默安装更稳定。

### 供应商表单

- **「保存」不再变灰**：以前有些表单缺了内容，「保存」会直接变灰，也不说明原因。现在随时可以点：必须修正的问题会全部标红，并跳到第一处；只是可能用不了的问题会列在一个确认框里，点「仍要保存」即可。现在所有供应商都要填写名称。
- **修复编辑时丢内容的问题**：Grok Build 的 config.toml 有语法错误时，改上面的字段会丢掉其他全局设置；OpenCode 和 ZCode 把模型改成已有的 ID，会覆盖原来那个模型；Gemini CLI 和 Antigravity 的 settings.json 写错时，保存会悄悄丢掉改动。现在都不会了。
- **上下文窗口和最大输出 Token 支持简写**：可以直接填 `128k` 或 `1.5M`。
- **Antigravity 和 Claude Desktop 可以设置供应商费用倍率**，对经过路由的请求生效。
- **OpenCode、MiniMax Code 和 DeepSeek Harness 获取模型列表**：使用 Anthropic 或 Gemini 格式的接口时，不再因为认证方式不对而失败。
- **Pi 和 Oh My Pi 的供应商标识可以修改**（[#7172](https://github.com/farion1231/cc-switch/pull/7172)）：先把供应商从应用配置中移除，再编辑标识。
- **WorkBuddy 的接口地址可以重新使用 `${VAR}` 环境变量**；Grok Build 的卡片从环境变量读取 Key 时，不再要求填写 API Key。

### 授权中心

- **隐藏和排序服务**（[#10543](https://github.com/farion1231/cc-switch/pull/10543)，见 [#9657](https://github.com/farion1231/cc-switch/issues/9657)、[#10031](https://github.com/farion1231/cc-switch/issues/10031)）：点右上角的「管理分组」，可以隐藏用不到的服务，也可以拖拽调整顺序。隐藏的服务不再自动查询，也不会让侧栏出现红点。

### Codex

- **设置推理强度后，∞ 持续模式消失**（见 [#10489](https://github.com/farion1231/cc-switch/issues/10489)）：在表单里给 `gpt-6.3-astra` 选了推理强度后，Codex 里的 ∞ 就不见了。现在只要官方模型支持持续模式，就会保留。使用 Chat 格式的上游没有对应的能力，不会显示。
- **升级 Codex 后，新模型的第一次请求特别大**（见 [#10608](https://github.com/farion1231/cc-switch/issues/10608)）：CC Switch 以前只读取一次 Codex 自带的官方模型列表。升级 Codex 后，`gpt-6.3-astra` 这类新模型仍按通用模型处理，第一次请求就会带上全部 MCP 工具定义，占用大量上下文。现在启动 CC Switch 后，以及在应用页升级 Codex 后，都会重新读取。如果用其他方式升级了 Codex，请重启一次 CC Switch，再重启 Codex。
- **接 DeepSeek 等上游时，会话从某一轮起一直报 400**（见 [#10599](https://github.com/farion1231/cc-switch/issues/10599)）：工具还在运行时如果插入了一条用户消息，例如清除目标时，转换后的消息顺序会被 DeepSeek 拒绝，之后每一轮都会失败。现在会先放工具结果，再放这条消息，已经卡住的会话也可以继续。
- **重启 Codex 后，「Codex 还在用旧的模型列表」提示不消失**（见 [#10602](https://github.com/farion1231/cc-switch/issues/10602)）：现在切回 CC Switch 窗口时会重新检查。

### 路由

- **上游的真实错误被显示成「格式转换错误」**（[#7787](https://github.com/farion1231/cc-switch/pull/7787)，修复 [#7581](https://github.com/farion1231/cc-switch/issues/7581)）：有些上游出错时仍返回 HTTP 200，只把错误写在内容里，CC Switch 以前会报 422 格式转换错误。现在会返回 502，并显示上游给出的错误类型和信息。

### 会话

- **复制和导出跟随当前视图**（见 [#10596](https://github.com/farion1231/cc-switch/issues/10596)）：在「对话」视图下复制或导出 Markdown，只包含提问和最终回复；在「改动」视图下只包含提问和文件改动；「全部」不变。
- **「会话记录在哪里」弹窗内容太长时可以滚动**（[#10601](https://github.com/farion1231/cc-switch/pull/10601)）。

### 其他

- **ZCode 重启后卡片名称被改回去**：在 CC Switch 里改过的 ZCode 卡片名称，重启后会保留。
- **Pi 的 LongCat 预设**（[#7201](https://github.com/farion1231/cc-switch/pull/7201)）：思考只提供关闭和开启两档，上下文窗口改为 1048576。
- **用户手册**：深链接一节写明导入供应商需要接口地址和 API Key（[#8133](https://github.com/farion1231/cc-switch/pull/8133)），并更新了应用页、授权中心、保存供应商和会话导出的说明。

---

### 致谢

感谢 [@iSanae233](https://github.com/iSanae233)（应用页的安装方式与多份安装管理）、[@funkpopo](https://github.com/funkpopo)（应用页后续修复）、[@khazic](https://github.com/khazic)（授权中心隐藏与排序）、[@SailingLoong](https://github.com/SailingLoong)（上游错误显示）、[@ramonmi](https://github.com/ramonmi)（Pi 和 Oh My Pi 供应商标识）、[@mantoujun12](https://github.com/mantoujun12)（会话记录弹窗）、[@ffyuuu](https://github.com/ffyuuu)（Pi 的 LongCat 预设）、[@zydo](https://github.com/zydo)（深链接手册）、[@qihangzhang-272](https://github.com/qihangzhang-272)（Codex 模型目录日志）、[@ntdatt812](https://github.com/ntdatt812)（TypeScript 配置）的贡献。

特别感谢 [@Hydrogenated233](https://github.com/Hydrogenated233)：[#10500](https://github.com/farion1231/cc-switch/pull/10500) 最先给出了 Codex 持续模式的实现，这一版的修复以此为基础。

感谢 [@dongyue-19](https://github.com/dongyue-19)、[@WindowsXP-PLUS](https://github.com/WindowsXP-PLUS)、[@jiangtejie](https://github.com/jiangtejie)、[@PorkneckRon](https://github.com/PorkneckRon)、[@hoyogang](https://github.com/hoyogang)、[@Djhhhhhh](https://github.com/Djhhhhhh) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.55] - 2026-12-14

这是一个维护版本。首先修复了部分老用户升级后无法启动的问题。Antigravity 开启 Unified Google Session 后，现在可以正常添加和切换账号。在 Codex 里给声明了音频能力的模型附上音频，现在会作为音频发给上游。Codex 自动关闭网页搜索的名单也重新核对了一遍：MiniMax 和智谱 GLM 不再被关掉。

此外还修复了几个问题：Windows 和 Linux 开着静默启动时，深链接导入弹窗不出现；托盘不显示 Codex OAuth 卡的额度；Windows 上卸载后的 Claude Desktop 仍留在「已安装」里。设置里快速连改两个开关、OpenCode 粘贴 V1 配置、部分预设模型显示未定价等问题也一并修好。用户手册和 README 也已更新，覆盖全部 19 个应用。

---

### 升级与启动

- **升级后报错、无法启动**（见 [#10558](https://github.com/farion1231/cc-switch/issues/10558)）：升级时要重建路由配置表，而部分老数据库的这张表里有空值，复制旧数据就会失败，整个升级回滚，应用打不开。现在复制时遇到空值会用默认值补上，其余值保持不变。

### Antigravity

- **开启 Unified Google Session 后，添加和切换账号都不生效**（[#10556](https://github.com/farion1231/cc-switch/pull/10556)，关闭 [#10496](https://github.com/farion1231/cc-switch/issues/10496)）：agy 1.5.30 和 Antigravity 桌面版 2.40.0 开启 Unified Google Session 后，登录凭据改存在另一个钥匙串条目里，登录命令也换成了 `agy login`。CC Switch 以前一直读旧条目里的旧账号，所以切换不起作用，添加账号也会报「Antigravity CLI 未返回有效的登录链接」。现在开启 Unified 后会读写新条目，应用内登录优先用 `agy login --no-browser`，旧版 agy 照旧使用原来的方式。
- **从会话导入用量时，分支对话把父会话的历史又算了一遍**（[#10537](https://github.com/farion1231/cc-switch/pull/10537)，关闭 [#10536](https://github.com/farion1231/cc-switch/issues/10536)）：分支对话会把父会话的历史步骤复制一份，这些步骤不会再发请求。现在只统计分支之后真正发出的请求，已经重复记进去的用量会在升级后自动清掉。
- **插件页把不是从市场安装的插件显示成「已是最新版本」**（见 [#10570](https://github.com/farion1231/cc-switch/issues/10570)）：从 GitHub 地址、本地目录安装的插件，或从其他工具导入的插件，CC Switch 查不到新版本。现在会提示你回到原来的安装来源去更新，例如在终端重新执行 `agy plugin install <address>`。

### Codex

- **音频附件只发出了一个文件路径**：Codex 只有在模型目录声明了支持音频时，才会把附件当作音频发出。CC Switch 以前写模型目录时会丢掉这项声明；经路由转成 Chat 格式时，音频也会被丢掉，上游只收到文字。现在声明了音频的模型会保留这项能力，转换时也会带上音频。从模型列表选模型时，会按 models.dev 的信息填上音频能力。Xiaomi MiMo、Xiaomi MiMo Token Plan (China) 预设，以及 OpenCode Go 预设里的 MiMo V2.6 Pro，已声明支持音频。CC Switch 不会替没有声明的模型推断，因为不支持音频的上游收到音频会直接报错。
- **网页搜索自动关闭的名单重新核对**（见 [#10519](https://github.com/farion1231/cc-switch/issues/10519)）：Codex 每次请求都会带上网页搜索工具，上游不支持的，CC Switch 会在直连时关掉它，或在路由时去掉它。这次按各家最新文档重新核对：MiniMax 和智谱 GLM 的 Responses 接口已支持网页搜索，不再被关掉；TeleAI 和 Ollama Cloud 改为自动关闭（本机 Ollama 不受影响）。
- **Linux 上只装了 ChatGPT 桌面版时，GPT-6.3 Astra 不出现**（见 [#10554](https://github.com/farion1231/cc-switch/issues/10554)）：获取官方模型列表时要上报 Codex 版本，以前在 Linux 上读不到桌面版自带的 CLI 版本，只能用旧会话里记下的版本，服务端就不返回需要新版本才能用的模型。现在会读取桌面版自带 CLI 的版本。

### 托盘与应用页

- **托盘不显示 Codex OAuth 卡的额度**（见 [#10548](https://github.com/farion1231/cc-switch/issues/10548)）：Codex OAuth 卡用在 Claude Code 或 Claude Desktop 里时（包括托盘面板里的聚合成员），托盘只显示账号，不显示 5 小时和每周额度。现在和主界面一样，显示所绑定账号的额度；没绑定账号的卡显示授权中心默认账号的额度。
- **Windows 上卸载 Claude Desktop 后，应用页仍显示已安装**（见 [#10546](https://github.com/farion1231/cc-switch/issues/10546)）：卸载后数据目录还留着，以前只要有这个目录就算已安装，应用页一直显示「未接入」，而且清不掉。现在改为查系统的已安装程序列表和 MSIX 安装目录。
- **额度的到期时间和重置倒计时停在查询那一刻**（[#10508](https://github.com/farion1231/cc-switch/pull/10508)）：ChatGPT「存下的限额重置」以及 WorkBuddy、CodeBuddy 积分的到期时间，以及档位明细里的重置倒计时，现在会随时间更新；切换界面语言后也会立刻换成新语言。

### 深链接

- **Windows 和 Linux 开着静默启动时，用深链接冷启动不弹导入框**：深链接启动时窗口已经显示，静默启动又把它藏起来，导入框要从托盘打开主界面后才出现。现在用深链接冷启动时不再执行静默启动。macOS 不受影响。
- **带配置的 ZCode 链接报「Invalid app type」**：现在可以正常导入。
- **深链接生成器和站长接入指南覆盖全部应用**：补上了 Claude Desktop、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi、GitHub Copilot CLI、WorkBuddy 和 ZCode，并写明各应用需要的模型和最低版本。

### 其他

- **设置里快速连改两个开关，前一个被写回旧值**（[#10526](https://github.com/farion1231/cc-switch/pull/10526)，关闭 [#10212](https://github.com/farion1231/cc-switch/issues/10212)）：自动保存现在按顺序执行，每次都在上一次保存的结果上修改；开机自启等跟着设置变化的操作，也改为和最新保存的值比较。
- **OpenCode 粘贴含模型列表的 V1 配置，仍提示至少添加一个模型**（见 [#10571](https://github.com/farion1231/cc-switch/issues/10571)）：现在会检查 JSON 里实际要保存的内容，表单里的模型列表也会同步显示粘贴的内容。
- **OpenClaw 的「千问AI平台 Token Plan」预设报 404**（见 [#10542](https://github.com/farion1231/cc-switch/issues/10542)）：预设改用 OpenAI 兼容接口，并按千问公布的档位声明 qwen3.8 的推理强度。已添加的卡片需要重新添加。
- **部分预设的模型在用量统计里显示未定价**（见 [#10574](https://github.com/farion1231/cc-switch/issues/10574)）：DeepSeek Harness 等用到的 `deepseek-v4.1-flash-1017`，Fireworks 把版本号里的点写成 `p` 的模型（如 `glm-5p3`），以及 TokenPlus 的 `minimax/m3.1-flash`，现在都能匹配到价格。
- **MiniMax 官方预设拆成 Token Plan 和按量付费两个版本**（[#10547](https://github.com/farion1231/cc-switch/pull/10547)）：Token Plan 版加入 DeepSeek-Flash，小模型位置（Claude Code 的 Haiku、Claude Desktop 的 Haiku 路由、Hermes 生成标题）改用它；按量付费版保持原来的模型。已添加的卡片不变。
- **Pi 会话的请求耗时**（[#10541](https://github.com/farion1231/cc-switch/pull/10541)）：Pi 1.10.0 起会记录每次请求的实际耗时，现在直接使用，子代理里的请求也不再显示 0。
- **Windows 用户名带撇号时，PowerShell 打不开终端**（[#10520](https://github.com/farion1231/cc-switch/pull/10520)）：例如 `C:\Users\O'Neil`，现在路径里的撇号会正确转义。
- **macOS 上部分复制和外部链接没有反应**（[#10561](https://github.com/farion1231/cc-switch/pull/10561)、[#10576](https://github.com/farion1231/cc-switch/pull/10576)）：会话页恢复失败时自动复制的命令、提示词内容、安装命令、供应商编辑器里的复制和切换失败提示里的「复制」都改走系统剪贴板；供应商表单的「获取 API Key」、xAI 登录链接和汇率数据来源链接改用系统浏览器打开。
- **土耳其语界面补全翻译**（[#10549](https://github.com/farion1231/cc-switch/pull/10549)）。
- **用户手册和 README 覆盖全部 19 个应用**：补上了较新应用的配置文件位置、Claude Desktop 的直连、路由和聚合三种模式，以及插件页、托盘面板和新的设置项。

---

### 致谢

感谢 [@jsiu93](https://github.com/jsiu93)、[@funkpopo](https://github.com/funkpopo)（Antigravity Unified Google Session）、[@Rain-Swift](https://github.com/Rain-Swift)（Antigravity 分支对话用量）、[@Can1017](https://github.com/Can1017)（设置自动保存）、[@jimpablo](https://github.com/jimpablo)（额度到期时间实时更新）、[@SaladDay](https://github.com/SaladDay)（MiniMax 预设）、[@lyfuci](https://github.com/lyfuci)（Pi 请求耗时）、[@YuranStephan](https://github.com/YuranStephan)（PowerShell 撇号路径）、[@woodti](https://github.com/woodti)（macOS 剪贴板与外部链接）、[@abdullahhardal](https://github.com/abdullahhardal)（土耳其语翻译）的贡献。

感谢 [@framefutura](https://github.com/framefutura)、[@cokeeven](https://github.com/cokeeven)、[@playjjw](https://github.com/playjjw)、[@joeylu0805](https://github.com/joeylu0805)、[@ink1453](https://github.com/ink1453)、[@hoyogang](https://github.com/hoyogang)、[@PorkneckRon](https://github.com/PorkneckRon)、[@linancn](https://github.com/linancn)、[@Orange-Long320](https://github.com/Orange-Long320)、[@shuhuNB515](https://github.com/shuhuNB515) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.54] - 2026-12-13

这是一个维护版本。Antigravity 用了第三方网关卡又没有官方卡的用户，现在可以切回官方登录；额度查询更快返回，5 分钟内重复查看直接复用结果。Codex 不再因为登录超过 8 天没刷新就判定过期，新的账号模型（如 GPT-6.3 Astra）能正常出现；聚合模式下取不到官方模型列表时，已配置的模型也不会从选择器里消失；从卡片打开终端在 Codex 0.177 上恢复正常。

路由方面修复了 DeepSeek 明文思考内容在 Responses 转换中丢失导致的 400、GPT-6.3 Astra 系统提示词命中不了缓存、Claude 请求地址填成完整端点时路径重复导致的 404。另外，会话页默认显示全部应用，同一仓库里的同名技能能区分开，Windows 上不再重复识别 Tern 管理的 OMP，长时间后台运行时会主动回收空闲内存。

---

### Antigravity

- **用了第三方网关卡后切不回官方**（见 [#10539](https://github.com/farion1231/cc-switch/issues/10539)）：第三方卡在用时，网关写在 `~/.gemini/config/config.json` 里，agy 不会登录 Google，授权中心加不了账号，供应商列表里也就没有官方卡可切。现在只要列表里有第三方卡、却没有你能看到的官方卡，就会自动补上跟随本机登录的官方卡「Antigravity」，切过去就会去掉网关。已经卡住的用户升级后启动即可看到。网关开着时添加账号失败，提示也会直接说明原因，让你先切到官方卡（系统级网关则请联系管理员）。
- **额度查询更快**（[#10318](https://github.com/farion1231/cc-switch/pull/10318)）：`agy /usage` 一输出结果就返回，不再等进程完全退出，单次大约快 1 秒。查到的额度 5 分钟内重复查看直接复用（手动刷新仍会重新查），重启或切号后也会先用还在有效期内的上次结果；托盘刷新的额度会同步到主界面，几处界面操作也不再等额度重查完才响应。
- **网关在用时手动刷新额度没有反应**：这时 CC Switch 不会去查官方额度，只返回上次查到的结果，以前点刷新只是转一下圈。现在会提示「官方额度要切回官方卡后才能刷新，这里显示的是上次查到的」。

### Codex

- **登录超过 8 天就被当成过期，官方模型列表取不到**（见 [#10509](https://github.com/farion1231/cc-switch/issues/10509)）：Codex 自己按登录令牌的有效期判断要不要刷新，令牌没过期就不刷新，所以「超过 8 天没刷新」很常见。CC Switch 以前据此认为登录过期，改用 Codex 内置的模型列表，新出的账号模型（如 GPT-6.3 Astra）就不显示。现在和 Codex 一样按令牌有效期判断。
- **聚合模式下，已配置的模型全部从选择器里消失**（见 [#10522](https://github.com/farion1231/cc-switch/issues/10522)）：登录过期、又找不到 Codex CLI 时，官方列表和内置列表都取不到，CC Switch 就不写模型列表了。现在登录过期时会用这个账号之前缓存的官方列表，不会联网、也不会刷新令牌。
- **Codex 0.177 上从供应商卡片打开终端，直接报 unknown configuration field 退出**（见 [#10510](https://github.com/farion1231/cc-switch/issues/10510)）：Codex 0.177 不再认 `model_supports_reasoning_summaries`，CC Switch 不再通过 `-c` 传它。

### 路由

- **经 Responses 接口用 DeepSeek 时，带工具的多轮对话报 400**（[#8140](https://github.com/farion1231/cc-switch/pull/8140)，关闭 [#8135](https://github.com/farion1231/cc-switch/issues/8135)）：DeepSeek 返回的思考内容是明文，CC Switch 以前只认加密的思考内容，转换时把它丢了，下一轮 DeepSeek 要求把思考内容传回去就会报错。现在会原样保留并传回。
- **GPT-6.3 Astra 多轮对话命中不了系统提示词缓存**（[#10517](https://github.com/farion1231/cc-switch/pull/10517)，关闭 [#10516](https://github.com/farion1231/cc-switch/issues/10516)）：和 GPT-6.2 Sol、Astra 用同样的处理，系统提示词放在请求最前面，缓存可以稳定命中。
- **Claude 供应商的请求地址填成完整端点时报 404**（[#6292](https://github.com/farion1231/cc-switch/pull/6292)）：没开「完整 URL」时，地址如果以 `/v1/chat/completions`、`/v1/messages` 等结尾，以前会再拼一次路径，变成 `.../chat/completions/v1/messages`，Claude Code 只会提示模型有问题。现在会先去掉这段结尾。
- **工具结果里恰好含有工具声明的结构时，被误当成新工具注入请求**（[#7563](https://github.com/farion1231/cc-switch/pull/7563)）：现在只认请求里顶层的工具声明。

### 其他

- **会话页默认显示全部应用**（见 [#10538](https://github.com/farion1231/cc-switch/issues/10538)）：以前会话页总是筛选成侧栏上次选中的应用，选了「全部应用」离开再回来又会变回去。现在从侧栏进入会话页（或启动时恢复到会话页）都显示全部应用，只有在应用页点「查看会话」才只看那个应用。
- **同一仓库里不同路径的同名技能，在列表里分不出来**（见 [#10524](https://github.com/farion1231/cc-switch/issues/10524)）：这种情况下，仓库名后面会显示技能在仓库里的路径。
- **Windows 上 Tern 管理的 OMP 被当成另一个独立安装，一直报错**（[#10037](https://github.com/farion1231/cc-switch/pull/10037)，关闭 [#10035](https://github.com/farion1231/cc-switch/issues/10035)）：Tern 管理的 OMP 现在不会出现在「应用」页里。
- **长时间后台运行时内存只涨不降**（[#9919](https://github.com/farion1231/cc-switch/pull/9919)）：定期备份、后台会话同步后和进入轻量模式时，会释放数据库的空闲缓存和会话搜索的空闲连接；Codex 会话回放缓存也有了数量上限。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)（Antigravity 额度查询）、[@subbareddypalagiri](https://github.com/subbareddypalagiri)（DeepSeek 明文思考）、[@azharpratama](https://github.com/azharpratama)（GPT-6.3 Astra 缓存）、[@practicehub](https://github.com/practicehub)（Claude 完整端点地址）、[@SailingLoong](https://github.com/SailingLoong)（工具声明扫描）、[@wlndysky](https://github.com/wlndysky)（Tern 管理的 OMP）、[@ZhenWang-BIT](https://github.com/ZhenWang-BIT)（空闲内存回收）的贡献。

感谢 [@Jrzq-MEMZ](https://github.com/Jrzq-MEMZ)、[@ZFirozen](https://github.com/ZFirozen)、[@joeylu0805](https://github.com/joeylu0805)、[@learner20230724](https://github.com/learner20230724)、[@heavenkiller2018](https://github.com/heavenkiller2018)、[@feng0219k](https://github.com/feng0219k)、[@Rick0525](https://github.com/Rick0525)、[@iSanae233](https://github.com/iSanae233) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.53] - 2026-12-12

本版本让授权中心里的每个官方账号都有了自己的供应商卡片，多个官方账号在供应商列表里一目了然。路由模式下，现在可以为单个供应商把发往上游的请求改成流式或非流式，用来对付只接受其中一种的上游。MCP 页会提示本机还有哪些 MCP 没纳入管理，可以勾选导入。

修复方面：Grok Build 经过格式转换的上游（OpenAI Chat、Anthropic）重新可用，Responses 上游偶尔少字段也不再报错；Codex 不再把你自己起的 `model_provider` 改成 `custom`，以前的会话可以接着用；另外修复了 OpenCode v2 的 MCP 配置、火山引擎 Coding Plan 用量、切到 OpenAI 官方后继续压缩过的会话报错、Windows 上 Scoop 安装的工具升级等问题。

---

### 新增

#### 每个官方账号一张卡片

授权中心里的每个官方账号，现在会在对应应用的供应商列表里各有一张卡片，和 Qoder 一样。支持 Claude Code、Codex、Grok Build、Antigravity、Copilot CLI、WorkBuddy 和 CodeBuddy。（[#10007](https://github.com/farion1231/cc-switch/pull/10007)）

- 登录或导入账号时自动生成卡片，卡片会保存、也会随云同步。账号不在这台电脑上（或者属于 WorkBuddy 的另一个版本）时，卡片在供应商列表和托盘里隐藏，不会删除。
- 账号只在授权中心添加和删除。删除账号会删掉它的卡片；如果其中一张正在使用、是路由或在聚合列表里，会先换成未绑定账号、跟随本机登录的那张官方卡。退出登录不删卡片。
- 绑定了账号的官方卡片不能在列表或编辑页里删除、也不能换绑。
- 升级前在授权中心删过账号的话，那个账号的旧卡片会被隐藏。如果它正好是当前使用的卡片，启动时会自动改成跟随本机登录的官方卡，不改客户端的配置文件。

#### 上游流式开关

一些上游只接受流式请求（[#8884](https://github.com/farion1231/cc-switch/issues/8884)），另一些一用流式就出错（[#10139](https://github.com/farion1231/cc-switch/issues/10139)）。Claude Code、Claude Desktop、Codex 和 Grok Build 的供应商表单新增「上游流式」，只在路由、聚合模式下生效：

- **不改（默认）**：和以前一样。
- **改成流式**：上游只接受流式时用。
- **改成非流式**：上游流式出错时用。要等整段回答生成完才开始显示，回答很长时可能超时。

只改 CC Switch 发给这家供应商的请求，客户端收到的格式不变：上游返回的是 JSON 而客户端要流式，CC Switch 会转成流式；反过来也一样。Codex 和 Grok Build 的官方登录、Copilot 不受这个设置影响。Gemini CLI 暂时没有这个选项。

#### MCP 页提示本机未纳管的 MCP

各应用自己的配置文件里如果有 CC Switch 还没管理的 MCP，MCP 页会提示「本机有 N 个 MCP 尚未纳入 CC Switch 管理」。点「查看并导入」可以勾选要导入哪些，没勾的（包括和已有 MCP 同名的）不动；点「忽略」后，直到这批 MCP 有变化前不再提示。现在也会检查 CodeBuddy 和 ZCode。（[#8567](https://github.com/farion1231/cc-switch/pull/8567)，关闭 [#8566](https://github.com/farion1231/cc-switch/issues/8566)）

#### 更多新增

- **Grok Build 官方卡片可以编辑 `config.toml`**（[#7817](https://github.com/farion1231/cc-switch/pull/7817)，关闭 [#7724](https://github.com/farion1231/cc-switch/issues/7724)）：和 Codex、Gemini CLI 的官方卡片一样，编辑页底部显示配置文件，改动会写进 `~/.grok/config.toml`。
- **会话目录可以「只看章节」**（[#9837](https://github.com/farion1231/cc-switch/pull/9837)）：有章节的会话，目录顶部多一个开关，打开后只显示章节，长会话也能快速跳转。
- **Claude 官方卡片显示 Claude Code 记录的套餐名**（[#10450](https://github.com/farion1231/cc-switch/pull/10450)）：未绑定账号的 Claude 官方卡片，优先用 Claude Code 自己缓存的套餐名，以后官方改名也不用等 CC Switch 更新。
- **计价**（[#10490](https://github.com/farion1231/cc-switch/pull/10490)）：新增 GPT-6.3 Astra、Qwen4 35B-A3B 的价格。Codex 开了 Fast 时，支持 Fast 的 8 个 GPT-6 模型按 2 倍计费；输入超过 272K（含缓存）的请求按长上下文价格计费（输入和缓存 2 倍、输出 1.5 倍，和 Fast 叠加）。已有的 Codex 会话用量会在下次同步时按新规则重算一次。
- **预设**：WorkBuddy 新增 AICodeMirror、AWS Bedrock。
- **Windows 安装包带上公司名等属性**（[#8114](https://github.com/farion1231/cc-switch/pull/8114)，关闭 [#8050](https://github.com/farion1231/cc-switch/issues/8050)）：企业的桌面管理软件可以按安装包属性识别 CC Switch。升级时仍会装回你原来选的安装目录。

---

### 变更

- **Codex 保留你自己起的 `model_provider`**：Codex 0.168 起，会话会用它创建时记录的 `model_provider` 继续。CC Switch 以前会把所有第三方卡片都写成 `custom`，并删掉你自己写的那张表，用 CC Switch 之前创建的会话、或者在编辑器里改过 id 的会话就会报 `modelProviderNotConfigured`。现在只有 CC Switch 自己建的卡片（预设、表单、深链接）写 `custom`，其他 id 原样写入，切走后那张表也保留。
- **跟上 Codex 0.177**：ChatGPT 登录的请求按 Codex 0.177.3 发送（GPT-6.3 Astra 需要）；`gcp` 和 Bedrock 一样当作 Codex 内置的供应商。切换提示、统一会话历史的确认框和会话菜单里「切换后会话只能查看」之类的说法已经过时，改成了「旧会话继续用它自己的供应商」。
- **CodeBuddy 改名为 CodeBuddy CLI**：CC Switch 管理的是 CodeBuddy 的命令行版本，侧栏、托盘、「应用」页和 README 都改成了 CodeBuddy CLI。
- **`~/.cc-switch` 目录只有你自己能读写**（[#10116](https://github.com/farion1231/cc-switch/pull/10116)，关闭 [#3265](https://github.com/farion1231/cc-switch/issues/3265)）：macOS 和 Linux 上，数据目录的权限改为 `0700`。符号链接或属于别的用户的目录不改。
- **预设**：APINebula、PackyCode、9527CODE、AICodeMirror、RunAPI 改用新域名，只影响新添加的供应商。
- **无障碍**（[#10469](https://github.com/farion1231/cc-switch/pull/10469)）：用键盘也能看到并操作端点的删除按钮，供应商表单、备份和应用设置里的下拉框和图标按钮都有了读屏名称。

---

### 修复

#### Grok Build

- **经 OpenAI Chat、Anthropic 上游使用时每次都报错**（[#7908](https://github.com/farion1231/cc-switch/pull/7908)，见 [#6390](https://github.com/farion1231/cc-switch/issues/6390)）：CC Switch 转出来的流式响应少了 Grok Build 必需的字段，所有请求都失败。
- **Responses 上游偶尔报 `missing field`**（见 [#8387](https://github.com/farion1231/cc-switch/issues/8387)）：一些第三方上游时不时漏掉工具调用的 `arguments` 或事件序号，Grok Build 会中断这一轮。现在只补上缺的字段，已有的值不改。

#### Codex

- **切到 OpenAI 官方后继续压缩过的会话，报 encrypted content 无法验证**（见 [#10459](https://github.com/farion1231/cc-switch/issues/10459)）：CC Switch 原本会自动重试一次，但这种报错没提到 compaction，重试时没有替换压缩记录，又失败了一次。
- **经 OpenAI Chat 上游时，Codex 分不清进度说明和最终回答**（[#6718](https://github.com/farion1231/cc-switch/pull/6718)，见 [#6529](https://github.com/farion1231/cc-switch/issues/6529)）。
- **Codex 自带的 `node_repl`、`computer-use` 被当成普通 MCP 同步**（[#10261](https://github.com/farion1231/cc-switch/pull/10261)，关闭 [#5697](https://github.com/farion1231/cc-switch/issues/5697)）：Codex 更新后路径失效，Windows 上会反复弹 UAC。
- **Linux 上只装了 ChatGPT 桌面版时，「插件」页等找不到 Codex**（见 [#10445](https://github.com/farion1231/cc-switch/issues/10445)）：现在会用桌面版自带的 CLI。

#### OpenCode

- **OpenCode v2 的 MCP 配置读写位置不对**（见 [#7382](https://github.com/farion1231/cc-switch/issues/7382)）：OpenCode v2 把 MCP 放在 `mcp.servers` 下，CC Switch 以前会把 `servers`、`timeout` 当成两个 MCP 导入，新加的 MCP 也写错了位置。现在两种写法都能读，文件用的是哪种就写哪种。
- **模型名为空时，OpenCode 的模型列表里名字一片空白**（[#7543](https://github.com/farion1231/cc-switch/pull/7543)，关闭 [#7523](https://github.com/farion1231/cc-switch/issues/7523)）：现在用模型 ID 代替。

#### 路由

- **Claude Desktop 用 Opus、Sonnet 时报 requires adaptive thinking**（[#10460](https://github.com/farion1231/cc-switch/pull/10460)）、**OpenRouter 的思考模型报 Reasoning is mandatory**（[#10446](https://github.com/farion1231/cc-switch/pull/10446)，见 [#8887](https://github.com/farion1231/cc-switch/issues/8887)、[#9671](https://github.com/farion1231/cc-switch/issues/9671)）：关掉思考的请求（例如 Claude Code Auto Mode 的分类器请求）会被这两种上游拒绝。现在都能识别，去掉后自动重试一次。
- **流式响应开头缺 `content` 字段，严格按官方结构解析的客户端会崩**（[#7396](https://github.com/farion1231/cc-switch/pull/7396)，关闭 [#7390](https://github.com/farion1231/cc-switch/issues/7390)）。

#### 其他

- **同时订阅火山引擎 Agent Plan 和 Coding Plan 时，Coding Plan 卡片显示的是 Agent Plan 的用量**（见 [#6070](https://github.com/farion1231/cc-switch/issues/6070)）：现在按卡片的请求地址查对应的套餐。
- **Windows 上用 Scoop 安装的工具，升级时又用 npm 装了一份**（[#10452](https://github.com/farion1231/cc-switch/pull/10452)，关闭 [#9789](https://github.com/farion1231/cc-switch/issues/9789)）：现在用 `scoop update` 升级。
- **Windows 上「应用」页的安装路径斜杠混用**（见 [#10454](https://github.com/farion1231/cc-switch/issues/10454)）：只是显示问题，检测、升级、卸载都正常。
- **快速切换 Antigravity 账号时，上一个账号的额度记到了新账号上**（[#10405](https://github.com/farion1231/cc-switch/pull/10405)）。
- **Linux X11 下托盘面板展开不了**（[#10311](https://github.com/farion1231/cc-switch/pull/10311)）：同时修了缩放后托盘面板位置和主窗口启动尺寸。
- **WorkBuddy、CodeBuddy 的积分到期倒计时不会自己刷新**（[#10499](https://github.com/farion1231/cc-switch/pull/10499)，关闭 [#10498](https://github.com/farion1231/cc-switch/issues/10498)）。
- **模型定价列表按大小写分开排序**（[#10479](https://github.com/farion1231/cc-switch/pull/10479)）。
- **在编辑页按 Cmd/Ctrl+F 后，回到列表显示「没有符合搜索条件的供应商」**（[#7720](https://github.com/farion1231/cc-switch/pull/7720)）。
- **会话页刚打开时显示「无会话」「全部应用 0」**（见 [#10492](https://github.com/farion1231/cc-switch/issues/10492)）：会话还没读完时，现在显示加载中，不会让人以为历史丢了。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)、[@YUZHEthefool](https://github.com/YUZHEthefool)（官方账号卡片）、[@qshanx](https://github.com/qshanx)（本机未纳管 MCP）、[@Mr-xn](https://github.com/Mr-xn)、[@likangjie110](https://github.com/likangjie110)（Grok Build 转换上游）、[@ggbdpq](https://github.com/ggbdpq)（Grok 官方配置编辑、safeguards 透传测试）、[@leecobaby](https://github.com/leecobaby)（只看章节）、[@Eureka0w0v0](https://github.com/Eureka0w0v0)（Claude 套餐名）、[@2164312714-svg](https://github.com/2164312714-svg)、[@syxscott](https://github.com/syxscott)（GPT-6.3 Astra 与 Codex Fast 计价）、[@MisonL](https://github.com/MisonL)（Windows 安装包属性）、[@fatelei](https://github.com/fatelei)（数据目录权限）、[@skywalker512](https://github.com/skywalker512)（Codex 进度与回答）、[@foorgange](https://github.com/foorgange)（Codex 系统 MCP）、[@GalaxyKW](https://github.com/GalaxyKW)（OpenCode 模型名）、[@SonicAge1](https://github.com/SonicAge1)（adaptive thinking 重试）、[@CaffeineShawn](https://github.com/CaffeineShawn)（OpenRouter 思考整流）、[@HP-network](https://github.com/HP-network)（流式 content 字段）、[@haveqqq](https://github.com/haveqqq)（Scoop 升级）、[@element-17](https://github.com/element-17)（Antigravity 额度竞态）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux X11 托盘）、[@jimpablo](https://github.com/jimpablo)（积分到期刷新）、[@AtseazzZ](https://github.com/AtseazzZ)（定价列表排序）、[@mo2g](https://github.com/mo2g)（编辑页搜索快捷键）、[@652036](https://github.com/652036)（无障碍）、[@allenxu09](https://github.com/allenxu09)（多个 PR 的共同作者与 CI）的贡献。

感谢 [@R-Tsubasa](https://github.com/R-Tsubasa)、[@wenyinos](https://github.com/wenyinos)、[@feiyehua](https://github.com/feiyehua)、[@zhaojing614](https://github.com/zhaojing614)、[@LHY0125](https://github.com/LHY0125)、[@wuyak](https://github.com/wuyak)、[@joeylu0805](https://github.com/joeylu0805)、[@hoyogang](https://github.com/hoyogang)、[@zicongtang](https://github.com/zicongtang)、[@Enough1122](https://github.com/Enough1122)、[@20130101](https://github.com/20130101)、[@FuKua0](https://github.com/FuKua0)、[@xovow](https://github.com/xovow)、[@liangwhGH](https://github.com/liangwhGH)、[@leafsnow](https://github.com/leafsnow)、[@mouse8867](https://github.com/mouse8867)、[@BigStrongSun](https://github.com/BigStrongSun)、[@ljc2221788-commits](https://github.com/ljc2221788-commits)、[@wenyixiaoqingnian](https://github.com/wenyixiaoqingnian)、[@yansheng836](https://github.com/yansheng836) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.52] - 2026-12-10

本版本支持了 WorkBuddy 的国际版 WorkBuddy AI，和国内版合并成同一个应用，在「应用」页选择版本。额度条上新增时间进度线，一眼就能看出额度用得快还是慢；Codex 聚合模式可以让第三方主模型把子任务交给官方模型。

修复方面：删除聚合里的 Antigravity 供应商不会再让 CC Switch 卡死；WorkBuddy 5.13 可以正常切换账号；Windows 上 Antigravity 能加载同步过去的技能；另外修复了 Claude 模型显示未定价、Codex 改了模型后提示不支持图片、GitHub Copilot 的 MAI Code 模型无法使用等问题。

---

### 新增

#### WorkBuddy AI（国际版）

WorkBuddy AI 和国内版 WorkBuddy 现在是同一个应用，在「应用」页选择要管理哪个版本，和 Qoder 一样。账号、额度、模型、MCP、Skills 和 `MEMORY.md` 都跟着所选版本走，会话和用量两个版本都会读取。（[#10154](https://github.com/farion1231/cc-switch/pull/10154)，关闭 [#9649](https://github.com/farion1231/cc-switch/issues/9649)）

- 没有选过版本时：只装了一个版本就用它；两个都装了按界面语言选，中文界面用国内版，其他语言用国际版。**两个版本都装了、界面不是中文、平时用国内版的话，升级后请到「应用」页把版本切回国内版。**
- Windows 上装在非默认文件夹的 WorkBuddy 现在也能检测到。

#### 额度条的时间进度线

授权中心、展开的额度条和托盘面板里，额度条上多了一条竖线，表示按匀速使用的话现在应该用到哪里。供应商卡片的额度列和各档额度的明细里，还会显示一个标签：

- **宽裕**、**正常**（绿色）：用得比时间慢，或者差不多（相差 2% 以内）。
- **偏快**（橙色）：比时间进度多用了 3% 到 19%。
- **极快**（红色）：多用了 20% 以上。

进度按额度查询的时间计算，额度很久没刷新时也不会越算越偏。Grok 的额度周期是推测出来的，不显示进度。（[#10388](https://github.com/farion1231/cc-switch/pull/10388)，关闭 [#10386](https://github.com/farion1231/cc-switch/issues/10386)）

#### Codex 聚合：子 agent 可以用官方模型

默认供应商是 OpenAI Official 时，进入聚合并发布模型目录后，「聚合设置」里的子 agent 模型也可以选官方的模型（隐藏的、禁用子 agent 的模型除外）。这样可以用第三方模型做主 agent，把子任务交给官方模型执行。默认供应商换成第三方时，这个设置会暂时撤下，换回官方后自动恢复。（[#8776](https://github.com/farion1231/cc-switch/pull/8776)，关闭 [#8774](https://github.com/farion1231/cc-switch/issues/8774)）

#### 更多新增

- **深链接可以填 Fable 模型**（见 [#10413](https://github.com/farion1231/cc-switch/issues/10413)）：Claude 和 Claude Desktop 的链接新增可选参数 `fableModel`。Claude Desktop 的模型映射卡片的第四个位置（Fable）也能通过链接填写了，菜单里最多可以有四个不同的模型。以前的链接导入结果不变。站长可以在[深链接生成器](https://ccswitch.io/deplink)里填写。

---

### 变更

- **Claude 官方套餐改用新名称**（[#10435](https://github.com/farion1231/cc-switch/pull/10435)，关闭 [#10434](https://github.com/farion1231/cc-switch/issues/10434)）：Anthropic 在 2026 年 10 月 30 日改了套餐名，原来的 Max 20x 现在显示为 Ultra，Max 5x 显示为 Max。
- **Gemini CLI 个人账号不再提示「登录已过期」**：Google 已于 2026 年 6 月 18 日停止为个人账号（免费、Google AI Pro、Google AI Ultra）提供 Gemini CLI 服务。这类账号的官方卡片和托盘以前提示登录过期，重新登录也没用；现在会说明原因，建议改用 Antigravity 或 API Key。Gemini Code Assist 企业版（Standard / Enterprise）不受影响。
- **没装的桌面应用显示「未检测到」**（见 [#10369](https://github.com/farion1231/cc-switch/issues/10369)）：「应用」页里，Claude Desktop、ZCode 和 WorkBuddy 既没装、也没有配置文件时，以前显示「未接入」，容易被理解成已经检测到了。
- **预设**：AICodeMirror 改用新的接口地址，并加了备用地址，只影响新添加的供应商。

---

### 修复

#### Antigravity

- **删除聚合里的供应商后，CC Switch 卡死、也无法退出**（见 [#10426](https://github.com/farion1231/cc-switch/issues/10426)）：删除一个在聚合列表里的 Antigravity 供应商时会卡住，之后再删除别的供应商、从托盘退出都没有反应，只能强制结束进程。
- **Windows 上同步给 Antigravity 的技能加载不到**（[#10422](https://github.com/farion1231/cc-switch/pull/10422)）：没有创建符号链接的权限时，CC Switch 会改用目录联接，但 Antigravity 会跳过这种目录。现在 Windows 上同步给 Antigravity 的技能一律复制成真实目录，已经同步过的会在启动时自动改成复制。

#### WorkBuddy

- **WorkBuddy 5.13 切换账号不生效**（见 [#10428](https://github.com/farion1231/cc-switch/issues/10428)）：WorkBuddy 5.13 把登录文件挪到了新的位置，CC Switch 还在写旧位置，提示切换成功，WorkBuddy 却还是原来的账号。现在会按 WorkBuddy 实际使用的位置切换，5.12 及更早的版本不受影响。

#### Codex

- **改了模型后，Codex 提示「此模型不支持图片输入」**（见 [#7688](https://github.com/farion1231/cc-switch/issues/7688)）：一些预设的模型自带「只支持文本」的声明，把这一行改成别的模型时，这个声明没有去掉。例如把 `glm-5.3` 改成支持图片的 `glm-5.3-flash`，Codex 仍然不让发图片。现在改模型 ID 时会去掉旧的声明。已经保存过的行不会自动更正，需要删掉这一行重新添加。
- **聚合模式切到 LiteLLM 转发的 AWS Bedrock 后，继续对话报 invalid encrypted reasoning**（见 [#10421](https://github.com/farion1231/cc-switch/issues/10421)）：Bedrock 无法验证别的供应商留下的推理内容。现在能识别这个错误，去掉这些内容后自动重试一次。
- **通过 OpenCode 使用 Muse 模型时，Codex 拒绝调用 MCP 工具**（[#10432](https://github.com/farion1231/cc-switch/pull/10432)，关闭 [#10431](https://github.com/farion1231/cc-switch/issues/10431)）。
- **「插件」页的已安装列表一直超时**（见 [#10412](https://github.com/farion1231/cc-switch/issues/10412)）：Codex 登录 ChatGPT 时，读取插件列表要先从网上取插件目录，缓存过期后大约要两分钟，超过了 CC Switch 给的 90 秒，重试也一样超时。现在给 Codex 留了 5 分钟。

#### 其他

- **从 models.dev 导入的 Claude 价格匹配不上，显示未定价**（见 [#10433](https://github.com/farion1231/cc-switch/issues/10433)）：一些来源把 Claude 的模型写成 `claude-mythos-5.2` 这样带点号的形式，而 Claude Code 的日志是 `claude-mythos-5-2`。现在两种写法都能匹配；已经能定价的模型价格不变。另外内置了 Claude Mythos 5.2 的价格。
- **GitHub Copilot 的 MAI Code 模型在 Claude Code、Claude Desktop 里无法使用**（见 [#10419](https://github.com/farion1231/cc-switch/issues/10419)）：这些模型现在走 Responses 接口，Copilot 不接受用 Chat Completions 调用它们。
- **Command Code 账号额度为 0 时，显示「每月剩余 100%」**（见 [#10414](https://github.com/farion1231/cc-switch/issues/10414)）：没有订阅、各项额度都为 0 的账号，现在显示为已用完。
- **macOS 上用 Ghostty 恢复会话失败**（[#5572](https://github.com/farion1231/cc-switch/pull/5572)，关闭 [#5557](https://github.com/farion1231/cc-switch/issues/5557)）。
- **用量统计顶部的应用筛选和侧栏顺序不一致**（[#10439](https://github.com/farion1231/cc-switch/pull/10439)，关闭 [#10438](https://github.com/farion1231/cc-switch/issues/10438)）。
- **深链接生成器的 Base64 输入框读屏软件读不出名称**（[#10443](https://github.com/farion1231/cc-switch/pull/10443)，关闭 [#10442](https://github.com/farion1231/cc-switch/issues/10442)）。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（WorkBuddy AI、Windows 上的 Antigravity 技能）、[@YUZHEthefool](https://github.com/YUZHEthefool)（WorkBuddy AI）、[@zpljd258](https://github.com/zpljd258)（额度时间进度线）、[@Cordis798](https://github.com/Cordis798)（聚合子 agent 用官方模型）、[@feiwell](https://github.com/feiwell)（Ghostty 会话恢复）、[@allenxu09](https://github.com/allenxu09)（额度时间进度线、Ghostty 会话恢复）、[@Wandering233](https://github.com/Wandering233)（OpenCode Muse 模型）、[@Eureka0w0v0](https://github.com/Eureka0w0v0)（Claude 套餐名）、[@jimpablo](https://github.com/jimpablo)（用量统计应用排序）、[@652036](https://github.com/652036)（深链接生成器无障碍）的贡献。

特别感谢 [@xwil1](https://github.com/xwil1)（[#7502](https://github.com/farion1231/cc-switch/pull/7502)，Claude Desktop 自定义请求头，已在 4.0.51 中实现）和 [@WeilianC](https://github.com/WeilianC)（[#10436](https://github.com/farion1231/cc-switch/pull/10436)，准确定位了 Claude 定价匹配不上的原因），你们的 PR 发现了真实的问题，最终由另一份修复合入。

感谢 [@herman925](https://github.com/herman925)、[@sunsiyuan](https://github.com/sunsiyuan)、[@qkz3es](https://github.com/qkz3es)、[@shermanwan](https://github.com/shermanwan)、[@rookiemike](https://github.com/rookiemike)、[@Richard-Zhang1019](https://github.com/Richard-Zhang1019)、[@yunhaotx](https://github.com/yunhaotx)、[@ypdgy](https://github.com/ypdgy)、[@changfeng1130](https://github.com/changfeng1130)、[@31uefa11](https://github.com/31uefa11) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.51] - 2026-12-08

本版本以修复为主。Codex 通过格式转换使用 DeepSeek、Kimi、Claude 等模型时，运行后台命令不再让缓存反复失效；官方额度保护到达阈值后，不会再因为查询失败或并发请求提前放行；Antigravity 可以直接使用 Google 官方的 Gemini API Key，聚合模式下也不会再只剩内置模型。

新增方面：Codex 可以为每个模型选择工具模式，MCP 工具太多被上游拒绝时，可以改用 Code Mode；Claude Desktop 可以自定义 User-Agent、请求头和请求体；用量统计的表格可以点表头排序；设置的「应用配置」页右侧多了一列图标，点一下就跳到对应的应用。

---

### 新增

#### Codex：每个模型可以选择工具模式

有些上游限制一次请求里的工具数量，MCP 工具装得多时，请求会直接被拒绝；也有些上游不支持 Codex 的自定义工具。现在「Responses（原生）」供应商的模型列表里，每个模型都可以选「工具模式」：

- **Code Mode**：只发少数几个工具，其余由模型写代码调用，适合 MCP 工具太多的情况。
- **直接调用**：逐个发送工具，适合不支持自定义工具的上游。
- **默认**：和以前一样。

聚合模式下同样生效，改完需要重启 Codex。（见 [#10378](https://github.com/farion1231/cc-switch/issues/10378)、[#9280](https://github.com/farion1231/cc-switch/issues/9280)）

#### Claude Desktop：自定义 User-Agent、请求头和请求体

供应商表单新增「高级选项」，可以设置自定义 User-Agent、Header 覆盖和 Body 覆盖，和 Claude Code 一样。上游要求额外的请求头，或者只接受固定的参数时，可以在这里填。只在路由、聚合模式下生效。（见 [#10358](https://github.com/farion1231/cc-switch/issues/10358)、[#7478](https://github.com/farion1231/cc-switch/issues/7478)）

#### 更多新增

- **用量统计的表格可以排序**（[#10383](https://github.com/farion1231/cc-switch/pull/10383)，关闭 [#7752](https://github.com/farion1231/cc-switch/issues/7752)）：「模型统计」和「Provider 统计」可以点表头，按请求数、成本、Token、命中率、速度等排序，再点一次反过来。
- **「应用配置」可以快速跳转**（[#10347](https://github.com/farion1231/cc-switch/pull/10347)）：设置里的这一页右侧有一列应用图标，点一下就跳到对应的应用；目录改了还没保存时，图标上会有圆点。
- **识别 Orca 里的 Antigravity 会话**（见 [#10363](https://github.com/farion1231/cc-switch/issues/10363)）：Orca 新版为每个 Antigravity 对话单独建目录，以前这些会话和用量都看不到。现在可以查看会话，用量也会统计。
- **macOS 新增终端 OxideTerm**（见 [#10389](https://github.com/farion1231/cc-switch/issues/10389)）：需要 OxideTerm 2.3.2 或更新版本。
- **88API 余额查询**（[#8773](https://github.com/farion1231/cc-switch/pull/8773)）：新添加 88API 供应商时自动启用（Antigravity、WorkBuddy 等少数应用除外）。需要先在 88API 控制台给 Key 打开「允许查询用户额度」。
- **预设**：Antigravity 又有 9 个预设会自动填好 Gemini 4 的模型和思考等级，只影响新添加的供应商。

---

### 变更

- **应用的排列顺序统一了**（[#10347](https://github.com/farion1231/cc-switch/pull/10347)）：侧栏和「应用配置」现在和「应用」页一样，已安装的在前，没安装的在后，各自保持你调整过的顺序。升级后侧栏的顺序可能和以前不同。
- **韩语界面和托盘的翻译更通顺**（[#10325](https://github.com/farion1231/cc-switch/pull/10325)）。

---

### 修复

#### Codex

- **运行后台命令后缓存失效，费用变高**（见 [#10394](https://github.com/farion1231/cc-switch/issues/10394)）：Codex 0.174.0 起，后台命令每次开始或结束都会附带一条状态消息。转成 Chat 或 Anthropic 格式时，这条消息被挪到了请求开头，前面的历史全部无法命中缓存。现在它留在原来的位置。
- **官方额度保护到达阈值后又放行**（见 [#10385](https://github.com/farion1231/cc-switch/issues/10385)）：额度查询失败、并发请求返回了较旧的读数，或者某个模型单独的限额，都可能让保护提前失效。现在会一直暂停到额度窗口重置，或者重新查到的使用率低于阈值。登录过期时仍然放行，让 Codex 自己刷新登录。

#### Antigravity

- **用 Google 官方的 Gemini API Key 一直报 401**（见 [#10365](https://github.com/farion1231/cc-switch/issues/10365)）：直连、路由和聚合模式都已修复。正在直连使用这种 Key 的卡片，升级后请打开编辑并保存一次，再重启 Antigravity。
- **聚合模式下只剩内置的 Gemini 3 模型**（见 [#10238](https://github.com/farion1231/cc-switch/issues/10238)）：默认供应商没有填模型列表、上游又返回压缩过的列表时，其他成员的模型也一起消失。现在能正常读取；默认供应商的列表实在取不到时，其他成员的模型照常显示。
- **2026 年 10 月 10 日以前的用量没有计入**（[#8914](https://github.com/farion1231/cc-switch/pull/8914)）：早期的会话记录里没有 Token 数，现在会从 Antigravity 自己的数据库补上。升级后会重新扫描一次历史会话，以前的用量可能增加。
- **授权中心里，正在使用的账号不显示上次查到的额度**（[#10316](https://github.com/farion1231/cc-switch/pull/10316)，关闭 [#10315](https://github.com/farion1231/cc-switch/issues/10315)）：现在会先显示上次的结果，刷新失败时也会保留。
- **官方卡片上的备注被账号邮箱盖住**（[#10404](https://github.com/farion1231/cc-switch/pull/10404)）：写了备注的卡片重新显示备注。
- **打开终端失败，登录账号却被切换了**：第三方供应商正在使用时，从官方卡片打开终端会被拒绝，现在不会再顺带切换账号。
- **添加供应商时能选统一供应商，加完却看不到**：统一供应商只同步到 Claude Code、Codex 和 Gemini CLI，在 Antigravity 里不再显示这个入口。

#### 界面和系统

- **窗口较窄时，应用页的名称只剩一个字母**（见 [#10369](https://github.com/farion1231/cc-switch/issues/10369)）：这是 4.0.50 加「重试」按钮带来的问题，现在「重试」只显示图标。
- **Windows 上显示缩放较大时，窗口会超出屏幕**（见 [#10369](https://github.com/farion1231/cc-switch/issues/10369)）：调低了窗口的最小高度，1080p 屏幕用 175% 缩放也放得下。
- **Antigravity Desktop 没有通过安装程序安装时显示「未安装」**（见 [#10369](https://github.com/farion1231/cc-switch/issues/10369)）：改为「未检测到」，并说明它在侧栏的入口由 Antigravity CLI 那一行的开关控制。
- **应用装在 WSL 里时，插件页提示未安装**（见 [#10371](https://github.com/farion1231/cc-switch/issues/10371)）：配置目录指向 WSL 时，插件页、OpenCode 的模型列表都无法调用 WSL 里的命令，现在恢复正常。
- **Linux Mint 22 上应用内更新后，所有程序的托盘图标消失**（见 [#10367](https://github.com/farion1231/cc-switch/issues/10367)）：CC Switch 重启时的一个多余步骤，可能让系统的托盘服务崩溃，现已去掉。更新到本版本时退出的还是旧版本，这一次仍可能遇到。
- **打开终端时 shell 别名不生效**（[#9015](https://github.com/farion1231/cc-switch/pull/9015)，关闭 [#9013](https://github.com/farion1231/cc-switch/issues/9013)）：macOS 的 bash 用户写在 `~/.bash_profile` 里的别名现在会加载；启动时要另外设置环境变量的卡片（例如绑定了账号的 Claude 官方卡），`claude` 等命令的别名也能生效（fish 除外）。
- **提示词页的「打开所在文件夹」打开了别的目录**（[#10376](https://github.com/farion1231/cc-switch/pull/10376)，关闭 [#10375](https://github.com/farion1231/cc-switch/issues/10375)）：Antigravity 和 WorkBuddy 受影响，现在打开的就是提示词文件所在的文件夹。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（应用配置快速跳转和统一排序）、[@YUZHEthefool](https://github.com/YUZHEthefool)（应用排序修正）、[@bigben446](https://github.com/bigben446)（用量表格排序）、[@allen546](https://github.com/allen546)（Antigravity 历史用量）、[@maskshell](https://github.com/maskshell)（终端别名）、[@jimpablo](https://github.com/jimpablo)（提示词文件夹、Antigravity 额度显示）、[@element-17](https://github.com/element-17)（Antigravity 卡片备注）、[@blackdm666](https://github.com/blackdm666)（88API 余额查询）、[@cuiyf5516](https://github.com/cuiyf5516)（韩语翻译）、[@allenxu09](https://github.com/allenxu09)（持续集成提速和路由代码整理）的贡献。

感谢 [@youyeyejie](https://github.com/youyeyejie)、[@kirin233x](https://github.com/kirin233x)、[@sanfengliao](https://github.com/sanfengliao)、[@zkxiaoyao](https://github.com/zkxiaoyao)、[@boorto](https://github.com/boorto)、[@NUZzHmuj](https://github.com/NUZzHmuj)、[@Audrey-cn](https://github.com/Audrey-cn)、[@Nickdong123](https://github.com/Nickdong123)、[@benshgit](https://github.com/benshgit)、[@suiducrossing](https://github.com/suiducrossing)、[@TYzzt](https://github.com/TYzzt)、[@v-lpli](https://github.com/v-lpli)、[@Matthew-Laplace](https://github.com/Matthew-Laplace)、[@navysummer](https://github.com/navysummer)、[@TomNewChao](https://github.com/TomNewChao) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.50] - 2026-12-07

本版本让 Antigravity 更方便地调思考强度：直连第三方供应商时，Gemini 4 的思考等级也能用了；路由和聚合模式下，可以在命令行里用 `/effort` 切换；34 个预设会自动填好 Gemini 4 的模型和思考等级，深链接也能带上模型表。WorkBuddy 新增 73 个供应商预设。

修复方面：Windows 上新版 WorkBuddy 正在运行却被当成没运行，积分一直不刷新；应用页把检测失败的工具显示成「未安装」，过一段时间才恢复；按 Gemini 协议从 New API 中转获取模型列表时提示没有模型；Claude Code 分叉出的会话被归到「未知目录」；DeepSeek Harness 压缩上下文的用量没有计入。

---

### 新增

#### Antigravity：直连也能调 Gemini 4 的思考等级

以前给模型选的思考等级，只在路由和聚合模式下生效。现在直连时，Gemini 4 Argon、Carbon、Hydrogen、Neon 也能用，中转提供的也可以，模型 ID 要写成 `gemini-4-argon` 这样。

- 可用 low、medium、high；xhigh 只有 Gemini 原生协议下的 Hydrogen 和 Neon 能用，max 不能用。
- DeepSeek、Claude、GPT 等其他模型，直连时仍然不生效，请用路由或聚合模式。
- 已有的卡片选好思考等级并保存，再重启 Antigravity 即可。

详见用户手册 [Antigravity 的模型选项](/zh/docs?section=providers&item=add#antigravity-的模型选项)。

#### Antigravity：路由和聚合模式下用 `/effort` 切换

模型选了两档以上的思考等级时，可以在 Antigravity 命令行里用 `/effort` 直接换档。以前会提示不可调整，只能换一个模型。桌面版照旧在「Thinking effort」子菜单里切换。

升级后，继续以前的命令行会话时会回到默认档位，重新选一次即可。

#### Antigravity：预设自动填好 Gemini 4

在 Antigravity 里添加供应商时，34 个提供 Gemini 4 的预设会自动填好模型、上下文、输出上限和思考等级。填了模型列表以后，Antigravity 只显示列表里的模型：要用别的模型就自己加一行，想看上游的全部模型就把列表清空。已有的卡片不变。

#### Antigravity：深链接可以带模型表

- 链接里的模型是上面四个 Gemini 4 型号时，导入后自动填好思考等级，已有的链接不用改。
- 链接还可以一次带多个模型，分别写显示名、上下文、输出上限、思考等级和是否支持图片。导入前的确认窗口会列出每个模型和它的思考等级。

站长可以看 [深链接接入指南](/zh/tutorials/deeplink-site-integration-guide)，链接生成器也加了对应的模板。

#### 预设

WorkBuddy 新增 73 个供应商预设；中转站预设的主力 GPT 模型换成 `gpt-6.2-sol`；88API 的地址换成 `88api.net`。只影响新添加的供应商。

---

### 变更

- **应用页检测不到工具时可以重试**（[#8396](https://github.com/farion1231/cc-switch/pull/8396)，见 [#8362](https://github.com/farion1231/cc-switch/issues/8362)）：以前检测偶尔失败一次，工具会在约 10 分钟内一直显示「未安装」。现在会自动再试一次，之后重新进入页面或切回窗口时也会重查；状态改为「未检测到」，旁边有「重试」按钮。
- **系统里另有 Antigravity 配置时给出提醒**（见 [#10362](https://github.com/farion1231/cc-switch/issues/10362)）：Antigravity 会优先读取管理员放在系统目录里的 `admin_settings.json`。这个文件启用了网关时，在 CC Switch 里切换供应商或换回 Google 登录可能不生效，现在 Antigravity 页面会显示文件位置和处理办法。CC Switch 不会改动这个文件。

---

### 修复

- **Windows 上新版 WorkBuddy 运行时被当成没运行**（见 [#10353](https://github.com/farion1231/cc-switch/issues/10353)）：WorkBuddy 5.12.1 改了进程名，导致积分不刷新，运行中切换账号也不会拦截。
- **装好但没打开过的 ZCode、WorkBuddy 显示为未安装**：应用页现在会查找应用本身（macOS 和 Windows）。Linux 上仍要先打开一次。
- **Antigravity 的 Gemini 原生协议选不了 xhigh**（[#10355](https://github.com/farion1231/cc-switch/pull/10355)，关闭 [#10351](https://github.com/farion1231/cc-switch/issues/10351)）：路由和聚合模式下，以前没有这一档，现在可以选，并按 xhigh 发给上游。
- **Gemini CLI、Antigravity 的「请求地址」里打不出 `/`**（[#10336](https://github.com/farion1231/cc-switch/pull/10336)，关闭 [#10335](https://github.com/farion1231/cc-switch/issues/10335)）：以前只能粘贴。
- **从 New API 中转获取 Gemini 模型列表时提示没有模型**：按 Gemini 协议获取时，New API 返回的模型名写法和 Google 不同，以前全部被跳过。
- **Windows 上只装了 Claude 桌面版时，插件页提示未安装 Claude Code**（见 [#10352](https://github.com/farion1231/cc-switch/issues/10352)）：现在会用桌面版自带的 Claude Code 管理插件。应用页仍然只识别单独安装的 Claude Code。
- **Claude Code 分叉或续接出的会话归到「未知目录」**（[#10341](https://github.com/farion1231/cc-switch/pull/10341)，关闭 [#10293](https://github.com/farion1231/cc-switch/issues/10293)）：这类会话开头有大量快照记录，以前读不到项目目录。
- **DeepSeek Harness 压缩上下文的用量没有计入**（见 [#10361](https://github.com/farion1231/cc-switch/issues/10361)）：`/compact` 和自动压缩现在都会统计。升级前已经扫描过的会话记录里，压缩用量不会补上。
- **WebDAV 上传遇到连接中断就失败**（[#10320](https://github.com/farion1231/cc-switch/pull/10320)，关闭 [#9559](https://github.com/farion1231/cc-switch/issues/9559)）：服务器提前关闭连接时，现在自动重试一次。
- **OpenCode 供应商保存失败后，卡片和配置文件不一致**（[#7829](https://github.com/farion1231/cc-switch/pull/7829)，关闭 [#7826](https://github.com/farion1231/cc-switch/issues/7826)）：写入 `opencode.json` 失败时，卡片恢复成修改前的内容。

---

### 致谢

感谢 [@allenxu09](https://github.com/allenxu09)（Antigravity xhigh 和请求地址、Claude Code 会话目录）、[@Zhong-fan](https://github.com/Zhong-fan)（应用页检测重试）、[@zy19940510](https://github.com/zy19940510)（WebDAV 上传重试）、[@ggbdpq](https://github.com/ggbdpq)（OpenCode 保存失败恢复）的贡献。

感谢 [@y76880649](https://github.com/y76880649)、[@ejprc](https://github.com/ejprc)、[@w2xx](https://github.com/w2xx)、[@MoonYueya](https://github.com/MoonYueya)、[@arduino2018](https://github.com/arduino2018)、[@chz-cn](https://github.com/chz-cn)、[@WindowsXP-PLUS](https://github.com/WindowsXP-PLUS)、[@hulkbig](https://github.com/hulkbig)、[@xiaomaozjj666](https://github.com/xiaomaozjj666)、[@zuoliangyu](https://github.com/zuoliangyu) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.49] - 2026-12-06

本版本让全部 19 个应用都能在「设置 → 应用配置」里指定配置目录，新补上的有 Claude Desktop、MiniMax Code、Kimi Code、Antigravity、GitHub Copilot CLI、WorkBuddy、CodeBuddy 和 Qoder CLI。Codex 的 Chat 格式供应商可以选择用哪个字段开关思考，Linux 的终端列表新增 Ptyxis 等五款终端，Antigravity 的深链接可以导入 OpenAI 兼容网关。

4.0.48 起 Linux 默认启用 WebView 加速，但较旧的 WebKitGTK 在 NVIDIA 显卡上长时间运行后会卡死窗口；本版本把加速门槛提到 WebKitGTK 2.54.4，更早的版本恢复软件渲染。其他修复包括：Claude Code 附带的文本文件经格式转换后被丢掉，GPT-6.2 经 OpenAI Responses 格式供应商时缓存命中低，上游回空 `finish_reason` 时工具调用被当成正常结束，Grok Build 收到不带 `annotations` 的回复时报错，Azure OpenAI 的 Codex 预设不使用填写的 Key，WSL 里找不到用 nvm / mise 装的 npm，同步或导入数据后全局代理没有更新，以及 Codex 官方额度保护在刷新额度后仍拦截请求。

---

### 新增

#### 所有应用都能指定配置目录

（[#10319](https://github.com/farion1231/cc-switch/pull/10319)）

「设置 → 应用配置」里，每个应用都有一行「配置目录」，按应用顺序排列。以前只有 11 个应用可以改，这次补上其余 8 个：

- **Claude Desktop**：选 `Claude-3p` 目录、它下面的 `configLibrary`，或者它们的上级目录都可以。
- **Antigravity**：填 `~/.gemini` 这一层，Skills、插件、会话和「打开终端」都跟着走。
- **GitHub Copilot CLI**：打开终端和恢复会话时会带上这个目录。
- **Qoder CLI**：国际版和国内版各设一个目录，只对当前所选版本生效。
- MiniMax Code、Kimi Code、WorkBuddy、CodeBuddy 直接改成新目录。

这里设置的目录优先于各应用自己的环境变量（如 `MINIMAX_DATA_DIR`、`KIMI_CODE_HOME`、`COPILOT_HOME`）。详见用户手册 [配置目录](/zh/docs?section=getting-started&item=settings#配置目录)。

#### Codex：选择开关思考用的字段

（关闭 [#8970](https://github.com/farion1231/cc-switch/issues/8970)）

上游格式为 Chat Completions 的 Codex 供应商，开启「支持思考模式」或「支持思考等级」后，多了一项「思考开关字段」：`thinking`（默认）、`enable_thinking`、`reasoning_split` 或「不发送」。以前一律发送 `thinking` 字段，只认 `reasoning_effort` 的上游（如 AMD 的 DeepSeek 接口）每个请求都报错，现在选「不发送」即可。

#### Linux 新增五款终端

（关闭 [#2589](https://github.com/farion1231/cc-switch/issues/2589)）

「打开终端」可以选 Ptyxis（Fedora 41 起和较新 Ubuntu 的默认终端）、GNOME Console、Terminator、WezTerm 和 foot。没有选终端时，也会先找这几款，再退回系统的默认终端。

#### Antigravity 深链接支持 OpenAI 兼容网关

以前 Antigravity 的深链接只能导入 Gemini 原生格式，现在 `apiFormat=openai_chat` 会导入成 OpenAI 网关，这种链接必须带地址。链接里的模型也改为写进网关的模型列表并设为默认模型；以前写错了位置，导入的第三方卡片没有模型。站长用的链接生成器也加上了 Antigravity CLI。

---

### 变更

#### GPT-6.2 经 OpenAI Responses 格式供应商时缓存命中更高

（[#10136](https://github.com/farion1231/cc-switch/pull/10136)）

Claude Code、Claude Desktop 经 OpenAI Responses 格式的供应商（官方接口或中转）使用 `gpt-6.2-sol` / `gpt-6.2-astra` 时：

- 系统提示改为放进第一条 `developer` 消息。GPT-6.2 从不缓存顶层的 `instructions`，以前每轮都要多付这部分未缓存的输入。
- 缓存键改为按模型、工具和系统提示计算，不再用每个会话随机的 ID，新会话和子代理的第一轮也能命中缓存。

其他模型和 Codex 官方账号的请求不受影响。

#### 其他

- MiniMax Code、Kimi Code、Qoder CLI 的预设去掉了沿用自 Pi 的 `cc-switch-` 前缀，新添加的供应商标识是 `kimi-for-coding`、`deep-seek` 这样，Kimi Code 和 Qoder CLI 里的模型显示为 `deep-seek/<model>`。已添加的供应商不变。
- 用量查询脚本失败时写入日志，方便排查；日志里的地址只保留协议和域名，Key、访问令牌和用户 ID 会被隐去（关闭 [#7098](https://github.com/farion1231/cc-switch/issues/7098)）。

---

### 修复

- **Linux 上用了一段时间后窗口卡死**（见 [#10333](https://github.com/farion1231/cc-switch/issues/10333)）：WebKitGTK 2.54.4 以前的版本在 NVIDIA 驱动下开启加速，每帧泄漏一个文件句柄，几个小时后从托盘打开窗口就会卡住（Ubuntu 22.04 自带 2.50.4）。现在只在 2.54.4 及以上启用加速，更早的版本和 4.0.48 以前一样用软件渲染。
- **VMware 虚拟机里 Linux 界面渲染错乱**（[#10324](https://github.com/farion1231/cc-switch/pull/10324)，见 [#10323](https://github.com/farion1231/cc-switch/issues/10323)）：在 VMware 显卡上只关闭加速合成，其余加速保留。
- **Claude Code 附带的文本文件经格式转换后被丢掉**（见 [#10327](https://github.com/farion1231/cc-switch/issues/10327)）：附带 .log、.txt 等文件时，转成 Responses 格式会丢掉文件、Chat 格式丢掉所有文档、Gemini 格式整个请求失败，图片却正常。现在文件名和全文作为文本传给模型。
- **上游回空 `finish_reason` 时，工具调用被当成正常结束**（见 [#5087](https://github.com/farion1231/cc-switch/issues/5087)）：部分 OpenAI 兼容上游每个分块都带 `"finish_reason": ""`，以前 Claude Code 经 Chat 格式转换时，以工具调用结尾的回合被报成正常结束，思考和正文也被提前截断。
- **Grok Build 收到不带 `annotations` 的回复时报错**（[#6820](https://github.com/farion1231/cc-switch/pull/6820)，关闭 [#6819](https://github.com/farion1231/cc-switch/issues/6819)）：原生 Responses 上游少了这个字段时，Grok Build 报「missing field annotations」；现在由 CC Switch 补上，第三方供应商也一样。
- **Codex 官方额度保护在刷新额度后仍拦截请求**（[#10276](https://github.com/farion1231/cc-switch/pull/10276)，见 [#10235](https://github.com/farion1231/cc-switch/issues/10235)）：用了网页重置卡并在 CC Switch 里刷新额度后，官方请求还会报 403 长达 5 分钟；现在刷新成功即解除。
- **同步、导入或恢复数据后，全局代理没有更新**（见 [#10322](https://github.com/farion1231/cc-switch/issues/10322)）：WebDAV / S3 下载、导入 SQL、从备份恢复后，设置页显示新的代理，实际请求和 `agy -p /usage` 等子进程还在用旧的，要重启才生效。
- **企业代理或杀毒软件做 TLS 检查时，部分请求握手失败**（见 [#6581](https://github.com/farion1231/cc-switch/issues/6581)）：其中一条请求路径只信任内置根证书，现在和其他路径一样也信任系统证书。
- **Azure OpenAI 的 Codex 预设不使用填写的 Key**（关闭 [#429](https://github.com/farion1231/cc-switch/issues/429)）：以前 Codex 从环境变量 `OPENAI_API_KEY` 读 Key，要在每个终端里手动设置。
- **Claude 原生接口获取模型列表报 401**（关闭 [#3738](https://github.com/farion1231/cc-switch/issues/3738)）：用 `ANTHROPIC_API_KEY` 的卡片改用 `x-api-key` 请求，和 Claude Code 一致。
- **开了统一会话历史后，Codex 的历史列表为空**（关闭 [#4289](https://github.com/farion1231/cc-switch/issues/4289)）：Codex 桌面版的状态数据库可能放在 `~/.codex/sqlite/` 下，以前没找这里。
- **WSL 里安装、升级工具时找不到用 nvm / mise / fnm 装的 npm**（关闭 [#8110](https://github.com/farion1231/cc-switch/issues/8110)）：shell 设为自动时，bash 和 zsh 现在用登录 shell 运行安装命令。在「应用」页为 WSL 指定了 shell 时，安装脚本里的变量会被提前展开，导致 curl 安装失败、Hermes 安装器什么也没装就退出，也一并修好了。
- **Xfce 终端打开后只是一个空 shell**（关闭 [#3907](https://github.com/farion1231/cc-switch/issues/3907)）
- **macOS 上关闭到托盘再退出后，窗口大小丢失**（见 [#7562](https://github.com/farion1231/cc-switch/issues/7562)）
- **Windows 上关闭窗口退出时白屏闪一下**（关闭 [#6640](https://github.com/farion1231/cc-switch/issues/6640)）：没开「关闭时最小化到托盘」时会出现。
- **复制出的供应商有时排到列表末尾**（关闭 [#4234](https://github.com/farion1231/cc-switch/issues/4234)）：现在总是紧跟在原卡片后面。
- **Pi 的 Skills 目录里有同名的非 CC Switch 条目时，更新技能全部失败**（关闭 [#6675](https://github.com/farion1231/cc-switch/issues/6675)）：Pi 和 Oh My Pi 现在跳过这类条目并提示，其余照常更新。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo) 和 [@YUZHEthefool](https://github.com/YUZHEthefool)（所有应用的配置目录）、[@652036](https://github.com/652036)（GPT-6.2 缓存）、[@moyuan10086](https://github.com/moyuan10086)（Grok Build `annotations`）、[@Fangwenky](https://github.com/Fangwenky) 和 [@allenxu09](https://github.com/allenxu09)（Codex 额度保护刷新）、[@Railgun-wiki](https://github.com/Railgun-wiki)（VMware 渲染）的贡献。

感谢 [@What410802](https://github.com/What410802)、[@twinkle311](https://github.com/twinkle311)、[@ZhongLinFan](https://github.com/ZhongLinFan)、[@destineylu](https://github.com/destineylu)、[@lqy007700](https://github.com/lqy007700)、[@Peng-io](https://github.com/Peng-io)、[@3622754884](https://github.com/3622754884)、[@Lemon00](https://github.com/Lemon00)、[@Cathgao](https://github.com/Cathgao)、[@TinsFox](https://github.com/TinsFox)、[@thedavidweng](https://github.com/thedavidweng)、[@vi226035](https://github.com/vi226035)、[@zdev0x](https://github.com/zdev0x)、[@takeseem](https://github.com/takeseem)、[@4pure](https://github.com/4pure)、[@FishV6A](https://github.com/FishV6A)、[@XiaoQ-xwx](https://github.com/XiaoQ-xwx)、[@qixiaobo](https://github.com/qixiaobo)、[@Baker4real](https://github.com/Baker4real) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.48] - 2026-12-04

本版本新增第 19 个应用 Qoder CLI，国际版和国内版作为同一个应用管理。欢迎框换成了一份引导教程，老用户更新后也会看到一次，之后可以在关于页重看。Antigravity 账号可以在应用内登录，托盘列出全部应用（共存式应用可以在托盘里添加供应商），Codex 会话能按归档状态筛选。Linux 默认启用 WebView 加速，支持毛玻璃的 Wayland 桌面上托盘面板换成毛玻璃背景。

修复包括：系统代理软件退出后本地路由一直报 502，Claude Code 经 OpenAI 格式供应商时会话记录里用量为 0，Codex 只思考没回复的回合被当成正常结束，不接受 `temperature` / `top_p` 的 Responses 网关请求失败，Codex 的内置搜索在 Gemini 中转和聚合模式下报错，Antigravity 没有可用登录时查额度弹出登录页，Linux 窗口每次从托盘恢复都变大，Windows 商店版 Codex 找不到，以及带 BOM 的 DeepSeek Harness 配置读取失败。

---

### 新增

#### Qoder CLI

（[#8706](https://github.com/farion1231/cc-switch/pull/8706)）

Qoder CLI 的国际版和国内版是同一个应用，在「应用」页选版本（没选时跟随界面语言），CC Switch 只读写所选版本的 `~/.qoder` 或 `~/.qoder-cn`。

- **供应商**：和 Kimi Code 等共存式应用一样，卡片「添加」写进 Qoder 的 `settings.json`，「移除」从文件里删掉、卡片保留；文件里已有的供应商打开时自动导入成卡片。两个版本共用卡片，「已添加」按当前版本的文件算。卡片菜单里的「设为默认」设置 Qoder 的默认模型。
- **官方账号**：授权中心收录的每个 Qoder 账号各有一张官方卡，「添加」另一个号的卡就切换 Qoder 的登录。只在你要求时收录，删除账号不会退出 Qoder 的登录。
- MCP、Skills、`AGENTS.md` 同步到所选版本，两个版本的会话和用量都会导入；托盘里可以添加供应商。暂不支持本地路由。

#### 引导教程

（[#9236](https://github.com/farion1231/cc-switch/pull/9236)）

欢迎框换成了一份分步高亮的引导教程：侧栏应用、供应商卡片、添加按钮、连接模式、MCP / Skills / 插件 / 提示词 / 会话、应用页、用量、授权中心和设置。新装用户首次启动时打开，老用户更新到这一版后也会看到一次；跳过或看完后不再自动打开，「设置 → 关于 → 使用教程」可以重看。已经在用 4.x 的用户，看完教程会接着看到这一版的更新摘要。

#### Antigravity 账号在应用内登录

（[#10103](https://github.com/farion1231/cc-switch/pull/10103)，见 [#10100](https://github.com/farion1231/cc-switch/issues/10100)）

在授权中心添加 Antigravity 账号时不用再开终端：浏览器打开 Google 登录页，授权后把页面上的代码或回调地址粘贴回 CC Switch 即可。关掉了「登录时自动打开浏览器」时只复制登录链接。较旧的 agy 不支持这种登录，仍打开终端。

#### 托盘列出全部应用

（[#9061](https://github.com/farion1231/cc-switch/pull/9061)）

托盘不再只有六个切换式应用，显示哪些、按什么顺序跟「应用」页一致。共存式应用的子菜单写「已添加 N 家」，点一家还没添加的就把它添加进去；移除仍在主界面。Copilot CLI、WorkBuddy、CodeBuddy、Qoder CLI 的官方登录卡点了会打开应用页。

#### Codex 会话按归档状态筛选

（[#10190](https://github.com/farion1231/cc-switch/pull/10190)，关闭 [#9614](https://github.com/farion1231/cc-switch/issues/9614)）

会话页选中 Codex 时，可以只看「已归档」或「未归档」的会话。全选和批量删除都按当前筛选算，删除确认框会写出归档状态和搜索词。

#### Linux：WebView 加速和托盘毛玻璃

（[#10298](https://github.com/farion1231/cc-switch/pull/10298)）

WebKitGTK 2.44 及以上、GPU 渲染设备可用时，CC Switch 默认启用 WebView 加速，用共享内存传输画面；旧版 WebKitGTK 或没有渲染设备时仍是软件渲染。遇到白屏、绘制异常或调整窗口大小时崩溃，可以用 `CC_SWITCH_DISABLE_GPU=1` 启动改回软件渲染。在原生 Wayland 会话下，合成器支持毛玻璃（如较新的 KDE Plasma）且启用了 WebView 加速时，托盘面板使用系统的毛玻璃背景；XWayland（AppImage 默认）、软件渲染或其他合成器保持实色。

#### 预设与定价

MiniMax 官方预设的大模型位改用 MiniMax-M4、小模型位用 MiniMax-M3.1-Flash（[#10285](https://github.com/farion1231/cc-switch/pull/10285)），并补上 M4 和 GLM-5.4 的价格；GPT-5.6 Sol、Gemini 4 Argon / Carbon 的限时优惠已结束，改回原价。

---

### 变更

#### 界面文字不再默认可选中

（[#8761](https://github.com/farion1231/cc-switch/pull/8761)，关闭 [#8756](https://github.com/farion1231/cc-switch/issues/8756)）

界面上的文字不再能随手拖选，也不再弹出系统的右键菜单（查询、共享、服务等）。输入框、编辑器、代码块、会话消息、错误详情和提示消息仍可选中复制，选中文字后右键也照常可用。

#### 手动查询额度时 DeepSeek 和 Kimi 也不联网

（[#10022](https://github.com/farion1231/cc-switch/pull/10022)）

关掉授权中心的「自动查询额度」后，DeepSeek 账号的余额也不再在打开页面或切回窗口时自动查询，只在点 ↻ 或「全部刷新」时查一次，登录状态仍按本机文件更新；Kimi 账号也不再联网查昵称（新登录账号时除外）。重新打开开关会立即补查。

#### Antigravity 未登录时查额度不再弹登录页

（[#10232](https://github.com/farion1231/cc-switch/pull/10232)、[#10233](https://github.com/farion1231/cc-switch/pull/10233)、[#10248](https://github.com/farion1231/cc-switch/pull/10248)、[#10101](https://github.com/farion1231/cc-switch/pull/10101)、[#10259](https://github.com/farion1231/cc-switch/pull/10259)，见 [#10066](https://github.com/farion1231/cc-switch/issues/10066)）

查额度前先看本机有没有可用的登录，没有就在应用内提示登录，不再让 agy 打开浏览器；SSH 会话或强制文件存储凭据时跳过这一步，由 agy 自己读。查询超时后 20 秒内不会再次启动 agy，手动点 ↻ 或「全部刷新」不受这个限制。后台运行的 agy 不再顺带自动更新，切换供应商也不再等额度查完。已保存的登录续期失败时，agy 仍可能打开一次浏览器。

#### Antigravity 卡片的额度列

（[#10169](https://github.com/farion1231/cc-switch/pull/10169)）

卡片上的额度摘要固定显示各组的 5 小时额度，舒适密度下不再截断，刷新按钮和展开箭头对齐，「Claude/GPT」改为「Claude」。

#### 其他

- Claude Code 供应商的 Tool Search 开关改名为「显式启用 Tool Search」，说明里写清取消勾选是恢复 Claude Code 的默认行为，要明确关闭需在 JSON 的 `env` 里设 `ENABLE_TOOL_SEARCH` 为 `"false"`（[#10225](https://github.com/farion1231/cc-switch/pull/10225)）。
- 滚动条在鼠标悬停和拖动时变粗，更容易抓住（见 [#10292](https://github.com/farion1231/cc-switch/issues/10292)）。

---

### 修复

- **系统代理软件退出后，本地路由一直报 502**（[#10229](https://github.com/farion1231/cc-switch/pull/10229)）：Clash、Shadowrocket 等退出或换端口后，请求还发往旧端口，要重启 CC Switch 才恢复。现在连接被拒时换一个新建的连接重试一次，成功后才替换原来的。
- **Claude Code 经 OpenAI 格式供应商时，会话记录里的用量为 0**（[#10284](https://github.com/farion1231/cc-switch/pull/10284)，关闭 [#10283](https://github.com/farion1231/cc-switch/issues/10283)）：请求日志的用量是对的，Claude Code 自己记下的却是 0。
- **Codex 只思考没回复的回合被当成正常结束**（[#8528](https://github.com/farion1231/cc-switch/pull/8528)）：经格式转换时，上游只回了思考就截断或结束，以前 Codex 收到一条空回复；现在按未完成或失败结束，并记下用量。
- **不接受 `temperature` / `top_p` 的 Responses 网关请求失败**（[#10171](https://github.com/farion1231/cc-switch/pull/10171)，关闭 [#6394](https://github.com/farion1231/cc-switch/issues/6394)）：Claude Code 经 OpenAI Responses 格式的供应商时，网关报这两个参数不支持，会去掉该参数重试一次。
- **Codex 的内置搜索在 Gemini 中转和聚合模式下报错**（[#10175](https://github.com/farion1231/cc-switch/pull/10175)，关闭 [#10173](https://github.com/farion1231/cc-switch/issues/10173)；见 [#10230](https://github.com/farion1231/cc-switch/issues/10230)）：聚合模式现在遵从成员供应商关掉的网页搜索；Responses 格式的 Gemini 模型一律关掉内置搜索，和 MiMo、MiniMax、GLM 一样。
- **Codex 看不到 GitHub Copilot 模型的思考**（见 [#10242](https://github.com/farion1231/cc-switch/issues/10242)）：gemini-4-neon 等模型的思考内容现在能显示，只有思考的回合也不再是空回复。
- **Codex 经路由转换成 Chat 格式时，模型的基础指令（`baseInstructions`）不生效**（[#10166](https://github.com/farion1231/cc-switch/pull/10166)，关闭 [#5969](https://github.com/farion1231/cc-switch/issues/5969)）：设了基础指令的模型不再自称基于 GPT-5。
- **带 SSE 响应头的 JSON 回复解析失败**（[#10286](https://github.com/farion1231/cc-switch/pull/10286)）
- **别的程序改了数据库后，故障转移仍用旧的供应商队列**（[#10185](https://github.com/farion1231/cc-switch/pull/10185)，关闭 [#10184](https://github.com/farion1231/cc-switch/issues/10184)）
- **Antigravity 部分请求的用量没统计到**（[#10144](https://github.com/farion1231/cc-switch/pull/10144)，关闭 [#10143](https://github.com/farion1231/cc-switch/issues/10143)）：会话记录里缺的步骤，从 Antigravity 的会话数据库补回用量。
- **授权中心切换 Antigravity 账号后，卡片还停在原来的号**（[#10312](https://github.com/farion1231/cc-switch/pull/10312)）：当前用的是绑了另一个号的官方卡时，会一起切到目标账号的官方卡，供应商列表和托盘随之更新。
- **Antigravity 账号显示过期头像**（[#9984](https://github.com/farion1231/cc-switch/pull/9984)，关闭 [#9983](https://github.com/farion1231/cc-switch/issues/9983)）：改为显示首字母；其他账号的头像加载失败后会重试。
- **没装 agy 或只在 shell 配置里设了 PATH 时，每次查额度都要启动一次交互式 shell**（[#10138](https://github.com/farion1231/cc-switch/pull/10138)）
- **在不同应用间切换后，供应商弹窗和额度显示残留上一个应用或账号的状态**（[#9997](https://github.com/farion1231/cc-switch/pull/9997)）
- **Linux 上窗口每次从托盘恢复都变大**（[#10241](https://github.com/farion1231/cc-switch/pull/10241)，关闭 [#7480](https://github.com/farion1231/cc-switch/issues/7480)）
- **Windows 商店版 Codex 和 PATH 里的 `codex.cmd` 找不到**（[#10234](https://github.com/farion1231/cc-switch/pull/10234)，关闭 [#9890](https://github.com/farion1231/cc-switch/issues/9890)）：装了多个版本时用最新的那个读取模型列表。
- **WSL 的 Tilix 终端里退出 CLI 后提示「后台无任务控制」**（[#10145](https://github.com/farion1231/cc-switch/pull/10145)）
- **Windows、Linux 上从会话详情或备份位置打开目录时，打开的是上一级**（见 [#10290](https://github.com/farion1231/cc-switch/issues/10290)）
- **带 UTF-8 BOM 的 DeepSeek Harness 配置读取失败**（[#10295](https://github.com/farion1231/cc-switch/pull/10295)）：PowerShell 5.1、旧版记事本保存的文件会带 BOM，以前供应商列表为空、写入全部报错。
- **MCP 批量导入部分失败后重试，会关掉已成功项的 Pi 配置**（[#10201](https://github.com/farion1231/cc-switch/pull/10201)，关闭 [#10198](https://github.com/farion1231/cc-switch/issues/10198)）
- **复制和导出会话时，最终回复里的图片标签丢失**（[#10203](https://github.com/farion1231/cc-switch/pull/10203)，关闭 [#10202](https://github.com/farion1231/cc-switch/issues/10202)）
- **默认用 OpenSSL 4 的 Linux 发行版装 RPM / DEB 后无法启动**（[#10301](https://github.com/farion1231/cc-switch/pull/10301)，见 [#9741](https://github.com/farion1231/cc-switch/issues/9741)）：安装包现在声明依赖 OpenSSL 3。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（Qoder CLI、引导教程、托盘全部应用、跨应用状态隔离）、[@jimpablo](https://github.com/jimpablo)（Antigravity 应用内登录、额度查询、头像、agy 查找缓存）、[@ruixiazS2023](https://github.com/ruixiazS2023)（Antigravity 查额度不弹登录页）、[@allenxu09](https://github.com/allenxu09)（Antigravity 额度列、切换账号同步卡片）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux WebView 加速与托盘毛玻璃、窗口尺寸、OpenSSL 3 依赖）、[@zhiwuyazhe-fjr](https://github.com/zhiwuyazhe-fjr)（Codex 归档筛选、Tool Search 说明、MCP 批量导入、会话导出图片）、[@Lingbou](https://github.com/Lingbou)（ProxyChat 基础指令、Responses 可选参数重试）、[@SaladDay](https://github.com/SaladDay)（MiniMax-M4 预设、手动额度模式）、[@genffy](https://github.com/genffy)（系统代理退出后的 502）、[@yunboer](https://github.com/yunboer)（Claude Code 用量为 0）、[@A0150315](https://github.com/A0150315)（Codex 只思考回合）、[@NostalgiaJohn](https://github.com/NostalgiaJohn)（聚合模式网页搜索）、[@ZeeyeC](https://github.com/ZeeyeC)（Antigravity 用量补回）、[@UncleLiu-0306](https://github.com/UncleLiu-0306)（故障转移队列刷新）、[@zydo](https://github.com/zydo)（界面文字选中与右键菜单）、[@LeeAstra](https://github.com/LeeAstra)（Windows 商店版 Codex）、[@odison](https://github.com/odison)（SSE 响应头的 JSON 回复）、[@thisTom](https://github.com/thisTom)（DeepSeek Harness BOM）、[@ramonmi](https://github.com/ramonmi)（WSL 终端任务控制）、[@minc-nice-100](https://github.com/minc-nice-100)（rustls 安全更新）的贡献。

感谢 [@hacknexus](https://github.com/hacknexus)、[@lilongsky](https://github.com/lilongsky)、[@a65566230](https://github.com/a65566230)、[@zhuzhumiemie-cell](https://github.com/zhuzhumiemie-cell)、[@sevenstars77](https://github.com/sevenstars77)、[@nil-pointer-panic](https://github.com/nil-pointer-panic)、[@guide520](https://github.com/guide520)、[@cz0707](https://github.com/cz0707)、[@youyangkeji](https://github.com/youyangkeji)、[@hoyogang](https://github.com/hoyogang)、[@XuJinNet](https://github.com/XuJinNet) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.47] - 2026-12-01

本版本为云同步增加了加密：填了加密密钥后，WebDAV 和 S3 同步的数据在本机加密后再上传，存储服务商看不到其中的 API Key，密钥不一致的设备也不会误覆盖云端数据。用量统计的热力图点一下某天就能在原地看当天的合计和按小时趋势，按住 Shift 还能选一段连续日期。授权中心不再自动收录你没添加过的登录。Antigravity 的第三方模型在 Gemini 原生协议下可以读图片，CodeBuddy IDE 插件的用量也能导入了。

修复包括：Windows 上 Antigravity 添加账号时关掉终端仍要等到超时，只装了 Antigravity 桌面版时不显示额度，Codex CLI 0.172 刷新登录后托管的官方账号请求失败，`codex login --with-api-key` 的登录在第一次切到第三方时被删，聚合模式丢掉 Codex 会话请求头，Windows 上供应商 ID 带中文时 Claude Code 打开终端失败，Claude Code 在 stable 通道时一直提示可更新，OpenClaw 编辑时新加的模型选不到，OpenCode OMO 写入失败后状态不一致，以及 macOS 右键菜单总是英文。

---

### 新增

#### 云同步加密

（[#10152](https://github.com/farion1231/cc-switch/pull/10152)）

设置里的 WebDAV 和 S3 同步多了「云数据加密密钥」。填了以后，上传的数据库和 Skills 压缩包先在本机用 AES-256-GCM 加密，云端只存密文；下载时用同一个密钥解密。

- **每台设备填同一个密钥**：密钥只存在本机，不随云同步；忘了就解不开云端数据，CC Switch 没法找回。
- **不会误覆盖**：云端已加密时，密钥不一致的设备不能上传；没填密钥的设备下载会提示先填密钥。想用明文覆盖云端的加密数据，自动同步一律不做，手动上传要勾选确认。
- 留空时照旧按明文上传，旧版本的设备照常能读。

#### 用量热力图原地看详情

（[#9994](https://github.com/farion1231/cc-switch/pull/9994)）

用量统计的热力图点一下某天，下方展开这一天的 Token、请求数、成本、缓存命中率和按小时的趋势图，不用再去改日期筛选。按住 Shift 点另一天，选中中间的连续日期，看这一段的合计和按天趋势；「应用到主筛选」把这段日期同步到页面上方的筛选，下面的请求日志和明细表跟着变。

#### Antigravity 第三方模型读图片

（见 [#10219](https://github.com/farion1231/cc-switch/issues/10219)）

agy 只让模型 ID 里含 gemini、claude、gpt 的网关模型读图片，其他模型（如 DeepSeek、Kimi）读图会报「当前模型不支持」。Antigravity 表单的模型「更多选项」里新增「支持图片输入」，上游模型能看图就打开它，从列表选模型时按 models.dev 自动打开。

- 只在 Gemini 原生协议下生效：OpenAI 兼容协议下 agy 不把图片发给上游，开关是灰的。
- 路由和聚合模式下 Gemini 原生协议不写模型列表，这个开关暂时也不生效。

#### CodeBuddy IDE 插件的用量

（见 [#10011](https://github.com/farion1231/cc-switch/issues/10011)）

JetBrains、VS Code 的 CodeBuddy 插件和 CodeBuddy IDE 的用量会导入用量统计，每个完成的请求记一次，缓存读写分开记。CodeBuddy 的 credit 是积分不是美元，不当作费用。

#### 预设

Codex 新增 Gemini（Google 官方 OpenAI 兼容端点，[#9822](https://github.com/farion1231/cc-switch/pull/9822)）；TeleAI 更名为 XingChenAGI。

---

### 变更

#### 授权中心不再自动收录登录

（[#10140](https://github.com/farion1231/cc-switch/pull/10140)、[#10153](https://github.com/farion1231/cc-switch/pull/10153)）

授权中心只收录你自己添加的账号。以前打开授权中心时，Antigravity、WorkBuddy 里登着的号会被自动加进列表；现在只在提示里显示名字，点「收录当前账号」（WorkBuddy 是「收录」）才加进去，官方卡的表单里也有这个提示。

切换或添加账号时被换下的、还没收录的登录，CC Switch 会在本机另存一份，不会丢，也不会自动加进列表；之后收录这个号时，另存的那份随之删除。Claude Code 切到绑定了其他账号的官方卡时同样如此。WorkBuddy 的「登录另一个账号」现在会等你登录完，自动收录新号。

#### Skills 页面改成三个页签

（[#10050](https://github.com/farion1231/cc-switch/pull/10050)）

Skills 页和插件页一样，顶部是「已安装」「仓库」「skills.sh」三个页签。三个页签的工具栏排法一致：左边搜索框，右边是当前页签的操作；「已安装」「仓库」的状态、来源和参与发现的仓库合进一个「筛选」；「检查更新」「刷新仓库」放在页头。

#### 托盘额度更紧凑

（[#10036](https://github.com/farion1231/cc-switch/pull/10036)）

托盘快捷面板的额度行改用短标签（5h、7d 等），进度条上下对齐，重置倒计时更短；只有一行余额时放在标题旁边。Antigravity 的 5 小时和每周额度各占一行（Gemini 5h / 7d、Claude 5h / 7d，Pro 账号另有 Argon 7d），以前合成一行只显示用得多的那个，周限经常看不到。额度块不再截成三行；「已用」模式下进度条显示已用的部分。

#### 减少多余的后台调用

（[#10163](https://github.com/farion1231/cc-switch/pull/10163)）

切换页面、打开插件页和授权中心时，少发了大量重复的后台请求；插件页不会再因为某个 CLI 没装而报错；Windows 启动时不再多改一次托盘提示。

---

### 修复

- **Windows 上 Antigravity 添加账号时，关掉终端仍要等到超时**（[#10167](https://github.com/farion1231/cc-switch/pull/10167)，关闭 [#10105](https://github.com/farion1231/cc-switch/issues/10105)）：现在 agy 退出或终端窗口关闭后立即结束等待，并还原原来的登录，和 macOS、Linux 一样。cmd、PowerShell 和 Windows Terminal 都支持。
- **只装了 Antigravity 桌面版时，托盘和卡片不显示额度**（见 [#10162](https://github.com/farion1231/cc-switch/issues/10162)）：桌面版把 agy 放在 `~/.gemini/bin`、不加进 PATH，macOS、Linux 上之前找不到它。官方 CLI 装在 `~/.local/bin` 时仍然优先用它。
- **没装 Antigravity 桌面版也显示在「已安装」里**（[#10189](https://github.com/farion1231/cc-switch/pull/10189)，关闭 [#10177](https://github.com/farion1231/cc-switch/issues/10177)）
- **Codex CLI 0.172 刷新登录后，托管的官方账号请求失败**（见 [#10157](https://github.com/farion1231/cc-switch/issues/10157)）：新版 Codex 往 `auth.json` 里多写了几个字段，CC Switch 认不出这是自己托管的登录，经路由的请求一直报「当前 Codex 会话未加载所选 ChatGPT 账号」，重启 Codex 也没用。
- **`codex login --with-api-key` 的登录在第一次切到第三方时被删**（见 [#10195](https://github.com/farion1231/cc-switch/issues/10195)）：这种登录被误当成旧版本残留的第三方 Key，开着「非接管切换时保留官方登录」也会被删，切回官方卡后 Codex 就没登录了。
- **聚合模式丢掉 Codex 会话请求头**（[#10155](https://github.com/farion1231/cc-switch/pull/10155)，关闭 [#10147](https://github.com/farion1231/cc-switch/issues/10147)）：聚合模式现在和路由模式一样保留 Codex 的会话请求头和提示词缓存键。
- **Windows 上供应商 ID 带中文时，Claude Code 打开终端失败**（见 [#10156](https://github.com/farion1231/cc-switch/issues/10156)）：临时设置文件名里的中文被 cmd 解码成乱码，报「Settings file not found」。现在文件名只保留英文字母、数字等字符。
- **Claude Code 在 stable 更新通道时一直提示可更新**（关闭 [#7102](https://github.com/farion1231/cc-switch/issues/7102)，见 [#10168](https://github.com/farion1231/cc-switch/pull/10168)）：`~/.claude/settings.json` 里设了 `autoUpdatesChannel: "stable"` 时，`claude update` 只装 stable 版，「应用」页却拿最新版比，点更新永远没变化。现在按 stable 版比较；Homebrew 安装的仍按最新版比。
- **OpenClaw 编辑供应商时新加的模型，在 `/model` 里选不到**（[#10191](https://github.com/farion1231/cc-switch/pull/10191)，关闭 [#6729](https://github.com/farion1231/cc-switch/issues/6729)）
- **OpenCode 的 OMO 配置写入失败后，卡片和实际生效的配置对不上**（见 [#10209](https://github.com/farion1231/cc-switch/issues/10209)、[#10210](https://github.com/farion1231/cc-switch/issues/10210)、[#10211](https://github.com/farion1231/cc-switch/issues/10211)）：删除、停用、切换 OMO / OMO Slim 时文件写入失败，以前记录或当前指针已经改了，现在会保持或还原成原来的状态。
- **同时开关两个 Skill 时，一个失败会把另一个也改回去**（见 [#10216](https://github.com/farion1231/cc-switch/issues/10216)）
- **按小时的用量趋势丢掉最后一小时的部分请求**（[#10200](https://github.com/farion1231/cc-switch/pull/10200)，关闭 [#10196](https://github.com/farion1231/cc-switch/issues/10196)）
- **macOS 上右键菜单总是英文**（[#4557](https://github.com/farion1231/cc-switch/pull/4557)）：拷贝、粘贴等原生菜单现在跟随系统语言。
- **Linux 上把 VS Code 自带的 copilot 占位程序当成已安装的 Copilot CLI**（见 [#10228](https://github.com/farion1231/cc-switch/issues/10228)）：「应用」页现在正确显示为未安装。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（授权中心不自动收录、减少后台调用、Windows agy 登录终端）、[@allenxu09](https://github.com/allenxu09)（Skills 页面、托盘额度布局）、[@fodangithub](https://github.com/fodangithub)（云同步加密）、[@RLlufee](https://github.com/RLlufee)（热力图详情）、[@NostalgiaJohn](https://github.com/NostalgiaJohn)（聚合模式会话请求头）、[@SaladDay](https://github.com/SaladDay)（OpenClaw 模型）、[@zhiwuyazhe-fjr](https://github.com/zhiwuyazhe-fjr)（Antigravity 桌面版检测、按小时趋势）、[@chengww5217](https://github.com/chengww5217)（macOS 右键菜单）、[@HadesScience](https://github.com/HadesScience)（Codex Gemini 预设）的贡献。

特别感谢 [@Lingbou](https://github.com/Lingbou)：[#10168](https://github.com/farion1231/cc-switch/pull/10168) 找到了 Claude Code stable 通道更新假成功的问题，本版按通道比较版本的修复采用了这个发现。

感谢 [@eugenewang5425](https://github.com/eugenewang5425)、[@PHOENIX-collab-bot](https://github.com/PHOENIX-collab-bot)、[@qing-ke](https://github.com/qing-ke)、[@feiyun260](https://github.com/feiyun260)、[@sunshine-demo](https://github.com/sunshine-demo)、[@shuhuNB515](https://github.com/shuhuNB515)、[@Zeng-BY](https://github.com/Zeng-BY)、[@yhsder](https://github.com/yhsder)、[@xingjunfeng](https://github.com/xingjunfeng)、[@mangohl](https://github.com/mangohl)、[@clearoce](https://github.com/clearoce) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.46] - 2026-11-30

本版本为 Antigravity 增加了路由、故障转移和聚合模式：和 Claude Code、Codex 一样，可以经本地路由转发、记录用量，一家出错时自动换下一家，也可以把多家供应商的模型放进 agy 的同一个模型列表。Antigravity 的路由和聚合模式暂时还不支持和 OpenAI Responses、Anthropic Messages 格式之间的转换，后续会做。Antigravity 的模型可以填显示名、上下文窗口、输出上限和思考等级，路由时在 agy 的模型菜单里直接切换思考强度。设置里的全局代理现在覆盖 CC Switch 启动的所有程序：打开终端、安装升级工具、MCP 连通性检查和登录终端都会走它。

修复包括：Claude Code 经 OpenAI 兼容中转用 Gemini 模型时缓存命中率归零，模型映射后 Claude Code 丢掉思考块，Codex 显式模型列表提前压缩上下文，Windows 后台查 Antigravity 额度弹出终端，Antigravity 官方卡默认不显示额度，Claude Code 带长附件的请求丢失耗时和首字时间，WorkBuddy 获取模型列表丢掉图片模型，以及 Antigravity 添加账号时的多处问题。

> ⚠️ Antigravity 的直连模式暂不支持第三方模型的思考等级：直连时 agy 不会给网关模型发思考强度，选的档位不生效。要用第三方平台提供的模型（比如中转的 Gemini 模型）调思考等级，请打开路由或聚合模式。

---

### 新增

#### Antigravity 路由模式

应用页顶部的「路由」标签现在也支持 Antigravity。进入路由后，CC Switch 把 `~/.gemini/config/config.json` 的网关指向本地路由，agy 的请求经 CC Switch 转发给路由的那家：

- **换供应商不改文件**：Gemini 原生（genai）协议下，模型列表由路由代答，在同协议的供应商之间切换只改路由，不碰 `config.json`，下一个请求就换家。OpenAI 兼容协议仍会写入模型列表。
- **哪些卡能当路由**：官方卡不能当路由（遵守用户协议）；没填 API Key 的卡、填了 CA 证书的卡也只能直连。
- **用量**：Gemini 原生协议的请求由路由记录用量，和会话日志导入的是同一条，不会重复计算；OpenAI 兼容协议的请求仍从会话日志导入。
- Antigravity 桌面版只在启动时读模型列表，进出路由、换了模型后要重启桌面版才能看到。

#### Antigravity 故障转移

路由模式下可以打开故障转移，像 Claude Code、Codex 一样排队：路由的那家出错时，请求自动发给队列里的下一家。一个网关只能用一种协议，所以只有和路由那家同协议、能当路由的卡能加入队列；之后路由换成另一种协议时，协议不同的成员会标「协议不同」，故障转移时跳过。

#### Antigravity 聚合模式

应用页顶部的「聚合」标签也支持 Antigravity 了：其他供应商的模型以 `ccs-` 前缀出现在 agy 的模型选择器里，选哪个模型，请求就发给哪一家，不用回 CC Switch 切换。只收和默认那家同协议、能当路由的卡；默认那家换成另一种协议后，旧协议的成员留在名单里，但模型暂不发布。

#### Antigravity 模型选项

Antigravity 表单里每个模型都可以展开「更多选项」，填显示名、上下文窗口、输出上限和思考等级。从列表选模型或手动输入模型 ID 时，会按 models.dev 自动补全上下文、输出上限和思考等级。

- **为什么要填上下文**：agy 只认得 Gemini、GPT、Claude 系列的上下文窗口，其他模型（如 DeepSeek、Kimi、Qwen）不填就一对话就报错；只填上下文时输出上限只有 4096 tokens。保存前会检查 agy 会拒绝的情况：它不认识的模型没填上下文、填了输出上限没填上下文、上下文小于输出上限的 2 倍。
- **思考等级**：agy 运行中改不了网关模型的思考强度，所以路由和聚合模式下，选了几个档位，就把这个模型发布成几个变体，比如 `deepseek-flash@max`，显示为「DeepSeek Flash (Max)」。路由收到请求时去掉 `@max`，改写成对应的思考强度再转发。Antigravity 桌面版会把同一个模型的几档合成一行，在「Thinking effort」子菜单里切换。选了档位的模型只发布变体，默认模型指向第一行选的默认档。
- 表单也可以编辑网关的自定义请求头。

#### 托盘按应用页的顺序排列

在应用页调整应用顺序后，托盘菜单和快捷面板也按同样的顺序显示。

#### 用量统计支持泰铢

（[#9966](https://github.com/farion1231/cc-switch/pull/9966)，关闭 [#9958](https://github.com/farion1231/cc-switch/issues/9958)）

显示币种可以选泰铢（THB）。

---

### 变更

#### 全局代理覆盖所有子进程

（见 [#10119](https://github.com/farion1231/cc-switch/issues/10119)）

以前设置里的全局代理只作用于 CC Switch 自己发的请求。终端里的命令行工具只认 `HTTPS_PROXY` 这类环境变量、不读系统代理，用户 shell 里没设时会直连，没开 TUN 模式的 agy 连不上 Google。现在全局代理会交给 CC Switch 启动的所有程序：

- **打开终端**：从卡片打开终端、在终端里恢复会话时，客户端带上全局代理。agy 还会收到 SOCKS5 代理；其他客户端只收 HTTP(S) 代理，并跳过本机地址，保证本地路由仍然直连。卡片自己配了代理时以卡片为准；你在 shell 配置文件里自己设的代理也优先。代理地址带账号密码时，恢复会话不带代理，因为命令会显示在终端里。
- **安装、升级工具**：「应用」页的安装和升级脚本带上代理，npm 和官方安装脚本都走它。
- **MCP 连通性检查**：本地启动的 MCP 带上代理（首次运行时 npx、uvx 要下载），除非它自己的环境变量里设了；HTTP / SSE 检查改用全局代理，本机地址仍然直连。
- **登录终端**：CodeBuddy 登录和 Hermes 仪表盘的终端也带上代理。

#### Codex 每个模型单独设置 Fast 和 Lite

（[#10039](https://github.com/farion1231/cc-switch/pull/10039)，见 [#9695](https://github.com/farion1231/cc-switch/issues/9695)）

Codex 模型列表里每个模型都可以单独设置 Fast 和 Lite，默认都是关：

- **Fast**：打开后这个模型在 Codex 里可以选 Fast 速度档，聚合模式下也生效。原来卡片上的「保留官方 Fast 档」开关去掉了，打开过它的卡在下次打开表单时会自动给 GPT 模型打开 Fast。
- **Lite**：打开后 Codex 用 Responses Lite 格式请求这个模型，用量按包含历史推理计算，不会因为重复估算历史推理而在上下文还没用满时提前压缩。只有转发官方 ChatGPT 账号的中转认这种格式。

设置在重新生成模型目录后会保留。

#### Antigravity 卡片显示接口地址

Antigravity 的 Key 卡不再在副标题里显示网关的默认模型，改成和 Claude Code、Codex 一样显示备注、官网或接口地址；绑定了账号的官方卡只显示账号。

#### Antigravity 没装 CLI 时用桌面版登录

（[#10122](https://github.com/farion1231/cc-switch/pull/10122)、[#10127](https://github.com/farion1231/cc-switch/pull/10127)）

授权中心「添加账号」时，没装 agy 但装了 Antigravity 桌面版，会打开桌面版让你在里面登录，CC Switch 不会清掉或改动当前登录；钥匙串里已有、还没收录的登录会直接收录。Windows 上只认 `agy.exe`，直接在首选终端里启动它，不再写临时 .bat；用户目录带 `&`、`(`、`)` 这类字符时也能启动。

---

### 修复

- **Claude Code 经 OpenAI 兼容中转用 Gemini 模型时，缓存命中率归零**（[#10125](https://github.com/farion1231/cc-switch/pull/10125)，见 [#10090](https://github.com/farion1231/cc-switch/issues/10090)）：Claude Code 会在对话中间插入系统消息，中转把它们都挪到 Gemini 的系统指令里，每轮都改写了提示词开头。现在发给 Gemini 模型时，对话中间的系统消息改成用户消息，OpenAI Chat 和 Responses 两种格式都处理。
- **模型映射后，Claude Code 丢掉思考块**（[#10108](https://github.com/farion1231/cc-switch/pull/10108)，见 [#5578](https://github.com/farion1231/cc-switch/issues/5578)）：上游返回的是映射后的模型名时，Claude Code 会丢掉之前带签名的思考块。现在响应里的模型名改回客户端请求的那个，发给上游的请求不变，用量仍按上游真实模型记录。
- **Windows 后台查 Antigravity 额度时弹出终端**（[#10124](https://github.com/farion1231/cc-switch/pull/10124)，关闭 [#10123](https://github.com/farion1231/cc-switch/issues/10123)）
- **Antigravity 官方卡默认不显示额度**：4.0.45 托盘改成列供应商卡片后，没保存过用量设置的官方卡（包括首次启动导入的那张）在托盘和卡片上都不显示额度。现在默认查官方额度：绑定了账号的卡查那个号，没绑定的跟随 agy 当前登录；手动关掉的仍然不查。
- **Claude Code 带长附件的请求丢失耗时和首字时间**（[#10149](https://github.com/farion1231/cc-switch/pull/10149)，关闭 [#9954](https://github.com/farion1231/cc-switch/issues/9954)）：请求和回复之间写了大量附件数据时，从会话日志导入的用量里耗时和首字时间为空。现在找不到请求起点时会多往前读一段再找。
- **WorkBuddy 获取模型列表时丢掉图片模型**（见 [#10129](https://github.com/farion1231/cc-switch/issues/10129)）：4.0.44 起「获取模型列表」会过滤掉图片、视频等非对话模型，WorkBuddy 里用中转的作图模型（如 gpt-image）就选不到了。现在 WorkBuddy 不再过滤，其他应用照旧。
- **Antigravity 添加账号的多处问题**（[#10102](https://github.com/farion1231/cc-switch/pull/10102)，关闭 [#10099](https://github.com/farion1231/cc-switch/issues/10099)）：macOS、Linux 上 agy 在终端里退出后立即结束等待，并还原原来的登录（Windows 仍等到登录或超时）；登录终端在所有平台都带上全局代理；Ghostty 已打开时会被带到前台；PATH 只写在 shell 配置文件里时也能找到 agy；agy 1.5 执行 `/logout` 后残留的元数据不再被当成已登录。
- **在 Warp 里恢复 Oh My Pi 会话失败**：Warp 的启动脚本改用 `exec env`。

---

### 致谢

感谢 [@allenxu09](https://github.com/allenxu09)（Gemini 中转缓存、响应模型名、CI 提速）、[@fightingnoble](https://github.com/fightingnoble)（Codex 每模型 Fast 和 Lite）、[@codexvn](https://github.com/codexvn)（响应模型名）、[@jimpablo](https://github.com/jimpablo)（Antigravity 登录终端）、[@funkpopo](https://github.com/funkpopo)（Antigravity 桌面版登录）、[@z570093689](https://github.com/z570093689)（Windows 后台查额度不弹终端）、[@awakenginexe](https://github.com/awakenginexe)（泰铢）、[@YUZHEthefool](https://github.com/YUZHEthefool)（CI 提速）、[@The-Minion-oOo](https://github.com/The-Minion-oOo)（长附件请求的耗时）的贡献。

感谢 [@niruiqing](https://github.com/niruiqing)、[@kingys1992](https://github.com/kingys1992)、[@Leafseaquiet](https://github.com/Leafseaquiet)、[@ref4rain](https://github.com/ref4rain)、[@NovumOrbis](https://github.com/NovumOrbis)、[@PHOENIX-collab-bot](https://github.com/PHOENIX-collab-bot) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.45] - 2026-11-29

本版本把 Antigravity 的第三方供应商改成和 Claude Code 一样切换即生效：切换时把这张卡写进 `~/.gemini/config/config.json` 的 Enterprise Gateway，新开的 agy 和重启后的 Antigravity 桌面版都会用它，不用再从卡片打开终端。托盘也可以直接切换 Antigravity 的供应商卡片。Antigravity 桌面版的登录会随切号同步。Claude Desktop 的模型映射卡新增「完整 URL」开关，Skills 发现页不再重复下载没有变化的仓库。

修复包括：Windows 用户名带空格和括号时「应用」页装不上工具，Codex 用 Fable 5.2 时工具续轮被拦下，agy 查额度不走全局代理、找不到桌面安装器装的 `agy.exe`，AppImage 在较新的 Wayland 系统上启动即崩，Windows 上 Skills「只用软链接」用不了，托盘不显示 GitHub Copilot 额度，Kimi For Coding Global 查不到额度，Codex 聚合模式下独立联网搜索发错供应商，流式工具调用的名字为空，Pi 大会话不再导入用量，Hermes、OpenCode 的远程 MCP 被存成 SSE，MCP 空参数被丢掉，更多表单里的输入法问题，以及读屏软件把英文界面当中文朗读。

---

### 变更

#### Antigravity 第三方卡改为切换式

以前 Antigravity 的第三方卡只在从 CC Switch 卡片打开的终端里生效。现在 Antigravity 和 Claude Code、Codex 一样是切换式应用：

- **怎么生效**：切换时把这张卡的地址、Key、协议和模型写进 `~/.gemini/config/config.json` 顶层的 `gateway` 和 `models`，同一个文件里的插件和其他设置都不动。agy CLI 和 Antigravity 桌面版读的是同一个文件：新开的 agy 立即生效，桌面版只在启动时读，要重启。
- **官方卡**：切到官方卡会清掉网关，agy 回到自己的 Google 登录。绑定了授权中心账号的官方卡会先切 agy 的登录，切不过去就整个不切。网关和 Google 登录不能同时用，所以第三方卡在用时，不能用官方卡打开终端。
- **卡片**：在用的卡显示「使用中」，不能删除；其余卡的主按钮从「打开终端」换成了「切换」，打开终端改用卡片上的终端图标。卡片上显示网关的默认模型。
- **表单**：可以选协议（Gemini 原生 genai，或 OpenAI 兼容的 Chat Completions），每行填一个模型 ID（第一行是默认，也可以点「获取模型列表」勾选），自签名或企业证书可以填 CA 证书路径。没填模型时，agy 会自己向这个地址获取模型列表。底部显示切到这张卡之后 `config.json` 的样子，在那里改的其他设置保存后对所有卡生效。
- **额度**：第三方卡在用时 agy 不走 Google 登录，额度显示切走前最后一次查到的，不再为查额度启动 agy。
- **托盘**：Antigravity 和 Gemini CLI 一样在托盘里单独一行，展开列出供应商卡片，点击即切换；绑定了账号的官方卡显示账号名。原来的账号列表去掉了。
- **其他**：Antigravity 还没有卡时，启动会把 `config.json` 里已经开着的网关导入为默认卡（也可以点「导入当前配置」）；深链接带 `enabled=true` 时，导入后会切到这张卡。用 Key 卡打开终端时，仍然各用各的私有配置目录。

升级不会自动改 `config.json`，原来的 Key 卡照常保留。要让 agy 用某张 Key 卡，在 Antigravity 页点它的「切换」。旧卡里填的模型是显示名，网关不认，不会写进去；需要限定模型的话，在表单里重新填模型 ID。

#### Antigravity 桌面版的登录随切号同步

（[#9999](https://github.com/farion1231/cc-switch/pull/9999)）

- 切号或登录核验成功后，会清掉 Antigravity 桌面版缓存的登录状态，并同步已有的独立令牌文件，桌面版重新打开后用的就是新号。Linux 上会同时读写 Secret Service 的 login 和 default 两个集合。
- 「添加账号」会先暂存并清掉当前登录，agy 打开后直接进入登录。取消、关闭对话框、超时，或者没登完就退出 CC Switch 时，只要钥匙串里还是空的，就把原来的登录写回去；已经登好的新号会保留。
- 重新登录失效账号时，能认出登的是同一个号；登成了别的号会提示。
- 切号、登录和打开终端前不再检测 agy 是否在运行、提示先退出；切号后会提示正在运行的 Antigravity 要重启才生效。

#### Skills 发现页不再重复下载

（[#10061](https://github.com/farion1231/cc-switch/pull/10061)）

打开发现页直接显示缓存，不会每次重启后都重新下载所有仓库；仓库有更新时，点「刷新」才会拉取。刷新时先查仓库的最新提交，没有变化就不下载（作者实测 7 个仓库的流量从 67.74 MB 降到 26 KB）。同时最多下载 3 个仓库，刷新时界面不再卡住。分支写成 `HEAD` 的仓库，会显示并记住它真实的默认分支。

---

### 新增

#### Claude Desktop 的「完整 URL」开关

（[#8713](https://github.com/farion1231/cc-switch/pull/8713)，关闭 [#8393](https://github.com/farion1231/cc-switch/issues/8393)）

模型映射卡经本地路由转发，上游地址自带版本段时（比如智谱的 `https://open.bigmodel.cn/api/paas/v4`），路由在后面拼接 `/v1/chat/completions` 会变成 `/v4/v1/chat/completions`，请求 404。现在 Claude Desktop 里「接入方式」为「模型映射」的卡也有「完整 URL」开关，打开后填完整的请求地址，路由原样使用。「接入方式」改回「直连」或换预设时，开关会自动关闭；官方和托管登录的供应商没有这个开关。

#### 预设

新增 APIONE。

---

### 修复

- **Windows 用户名带空格和括号时，「应用」页安装、升级工具失败**（见 [#10067](https://github.com/farion1231/cc-switch/issues/10067)）：临时目录路径里有空格加 `(`、`)`、`&`、`^` 这类字符时，安装和升级脚本会报「不是内部或外部命令」。现在路径不会再被拆开。
- **Codex 用 Fable 5.2 时，工具续轮被拦下**（见 [#10070](https://github.com/farion1231/cc-switch/issues/10070)）：调用工具的那一轮没有返回思考块时，下一轮带着工具结果会被 CC Switch 本地拒绝。现在这类请求带上 adaptive thinking 发给上游。
- **agy 查额度不走全局代理**（见 [#10071](https://github.com/farion1231/cc-switch/issues/10071)）：后台运行的 agy（查额度、获取模型列表）现在会带上设置里的全局代理，包括 SOCKS5。
- **Windows 上找不到 Antigravity 桌面安装器装的 agy**（见 [#10105](https://github.com/farion1231/cc-switch/issues/10105)）：现在也会查 `%USERPROFILE%\.gemini\bin`，授权中心的登录终端、查额度、获取模型列表和「应用」页都能找到它。
- **授权中心里非当前 Antigravity 账号的额度**（[#10073](https://github.com/farion1231/cc-switch/pull/10073)，关闭 [#10072](https://github.com/farion1231/cc-switch/issues/10072)；[#10087](https://github.com/farion1231/cc-switch/pull/10087)）：非当前号只读本地保存的额度，刷新按钮置灰，提示切到这个号后才能查；绑定了账号的供应商卡片刷新非当前号时，也会说明只能查当前登着的号。较长的提示不再盖住账号名，被截断时悬停可以看到全文。
- **Antigravity 查额度失败后一直显示失败**（[#10062](https://github.com/farion1231/cc-switch/pull/10062)）：失败结果最多沿用 20 秒；查询期间切了号，这次的结果不会再显示成旧号的额度；超时后会结束整组进程，也不再自动重试、把等待拉长到 60 秒。「添加账号」打开的终端在 PATH 里找不到 agy 时也能启动它。
- **只装了 Antigravity 桌面版时「导入当前配置」报错**（见 [#10107](https://github.com/farion1231/cc-switch/issues/10107)）：以前提示配置文件缺失，现在不再报错，显示「还没有供应商」。
- **AppImage 在较新的 Wayland 系统上启动即崩**（关闭 [#10078](https://github.com/farion1231/cc-switch/issues/10078)）：AppImage 不再自带 Wayland 光标等显示相关的库，改用系统的。
- **Linux 窗口图标显示成通用的 Wayland 图标**（[#7639](https://github.com/farion1231/cc-switch/pull/7639)，关闭 [#7638](https://github.com/farion1231/cc-switch/issues/7638)）：安装的 desktop 文件改名为 `cc-switch.desktop`。升级后，任务栏上固定的图标可能要重新固定一次。
- **Windows 上 Skills 的「只用软链接」用不了**（见 [#10081](https://github.com/farion1231/cc-switch/issues/10081)）：没开开发者模式、也不是以管理员身份运行时，改用目录联接（junction），不需要管理员权限；「自动」也不会再因为缺权限退回复制。
- **托盘不显示 GitHub Copilot 额度**（见 [#10106](https://github.com/farion1231/cc-switch/issues/10106)）：用预设新建、没有用量配置的 Copilot 卡片，托盘菜单和面板现在也会显示额度。
- **Kimi For Coding Global 查不到额度**（[#9667](https://github.com/farion1231/cc-switch/pull/9667)）：现在认得出 Global 地址并按地区查询。卡片的「每月」一行显示月总额度和月编程额度里剩余较少的那个，展开可以看到两项。
- **Codex 聚合模式下，独立联网搜索发给了默认供应商**（[#9864](https://github.com/farion1231/cc-switch/pull/9864)）：现在按搜索请求里的模型发给选中的那家。
- **Copilot 在 Claude Code 里不带工具的请求报 400**（[#9998](https://github.com/farion1231/cc-switch/pull/9998)）：这类请求以前被当成预热请求降到 `gpt-5-mini`，现在继续走 Auto。
- **Codex 工具调用报 `unsupported call`**（[#7912](https://github.com/farion1231/cc-switch/pull/7912)，关闭 [#7671](https://github.com/farion1231/cc-switch/issues/7671)）：部分 Responses 流式上游在结束事件里给的工具名和调用 ID 是空的，现在会从开始事件补上。
- **经 Responses 中转时 Read 工具的参数为空**（[#6481](https://github.com/farion1231/cc-switch/pull/6481)）
- **Pi 会话超过 128 MiB 后不再导入用量**（[#8122](https://github.com/farion1231/cc-switch/pull/8122)，关闭 [#8121](https://github.com/farion1231/cc-switch/issues/8121)）
- **从 Hermes、OpenCode 导入的远程 MCP 被存成 SSE**（[#8824](https://github.com/farion1231/cc-switch/pull/8824)，关闭 [#8823](https://github.com/farion1231/cc-switch/issues/8823)）：这两个应用默认用 Streamable HTTP 连接，现在按 HTTP 导入。
- **MCP 编辑器保存时丢掉空参数**（[#8561](https://github.com/farion1231/cc-switch/pull/8561)，关闭 [#8560](https://github.com/farion1231/cc-switch/issues/8560)）
- **OMO、OMO Slim 的选项里出现已禁用的变体**（[#8152](https://github.com/farion1231/cc-switch/pull/8152)，关闭 [#8149](https://github.com/farion1231/cc-switch/issues/8149)）
- **重复添加 Claude Desktop、Grok Build 的官方供应商时提示「供应商已添加」**（[#6297](https://github.com/farion1231/cc-switch/pull/6297)，关闭 [#6280](https://github.com/farion1231/cc-switch/issues/6280)）：实际什么都没加，现在提示已存在。
- **Claude、Pi、Claude Desktop 的表单里用输入法打字会重复或丢字**（[#6648](https://github.com/farion1231/cc-switch/pull/6648)）
- **用量统计的日历只选一天时没有选满整天**（[#4501](https://github.com/farion1231/cc-switch/pull/4501)）：现在是那天的 00:00:00 到 23:59:59。供应商筛选框也加宽了（[#7209](https://github.com/farion1231/cc-switch/pull/7209)）。
- **读屏软件把英文界面当成中文朗读**（见 [#10097](https://github.com/farion1231/cc-switch/issues/10097)）：页面的语言属性现在跟随界面语言。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（Antigravity 桌面版登录同步）、[@allenxu09](https://github.com/allenxu09)（Skills 发现页、Copilot Auto、整理测试）、[@YUZHEthefool](https://github.com/YUZHEthefool)（Skills 发现页）、[@jimpablo](https://github.com/jimpablo)（非当前 Antigravity 账号的额度）、[@fnyfree](https://github.com/fnyfree)（Antigravity 查额度失败与登录终端）、[@SHYXIN](https://github.com/SHYXIN)（Claude Desktop 完整 URL）、[@clarkchen](https://github.com/clarkchen)（Kimi For Coding Global）、[@MoMoJee](https://github.com/MoMoJee)（聚合模式独立联网搜索）、[@yukitakasama](https://github.com/yukitakasama)（流式工具调用名）、[@ashel-wang](https://github.com/ashel-wang)（Read 工具参数）、[@lyfuci](https://github.com/lyfuci)（Pi 大会话用量）、[@L4XB](https://github.com/L4XB)（远程 MCP 导入）、[@Bortlesboat](https://github.com/Bortlesboat)（MCP 空参数）、[@xue-ding-e](https://github.com/xue-ding-e)（OMO 禁用变体）、[@Lingbou](https://github.com/Lingbou)（Linux 窗口图标）、[@kakiuwang-ui](https://github.com/kakiuwang-ui)（官方供应商重复添加提示）、[@KtzeAbyss](https://github.com/KtzeAbyss)（输入法）、[@wxwwt](https://github.com/wxwwt)（用量日历）、[@Chang-Yo](https://github.com/Chang-Yo)（用量筛选框）、[@SailingLoong](https://github.com/SailingLoong)（回归测试）、[@zydo](https://github.com/zydo)（CI 清理）的贡献。

特别感谢 [@ningjiang233](https://github.com/ningjiang233)（[#10048](https://github.com/farion1231/cc-switch/pull/10048)）定位并实测了 Fable 5.2 无签名工具续轮的修法；[@kui123456789](https://github.com/kui123456789)（[#8490](https://github.com/farion1231/cc-switch/pull/8490)）最早做了 Skills 发现页的流量优化，[#10061](https://github.com/farion1231/cc-switch/pull/10061) 在此基础上完成；[@jimpablo](https://github.com/jimpablo)（[#10056](https://github.com/farion1231/cc-switch/pull/10056)）修了托盘查 Antigravity 账号额度时不看手动查询开关的问题，这部分随托盘改成列供应商卡片一起换掉了。

感谢 [@BingWuJ](https://github.com/BingWuJ)、[@Peng-io](https://github.com/Peng-io)、[@fedlin](https://github.com/fedlin)、[@hongyonggang](https://github.com/hongyonggang)、[@kami-ay1](https://github.com/kami-ay1)、[@PHOENIX-collab-bot](https://github.com/PHOENIX-collab-bot)、[@PorkneckRon](https://github.com/PorkneckRon)、[@MegaWall3](https://github.com/MegaWall3)、[@zhouys0725](https://github.com/zhouys0725)、[@hmjBill](https://github.com/hmjBill)、[@ShenNannan](https://github.com/ShenNannan)、[@ZH-UCAS](https://github.com/ZH-UCAS) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.44] - 2026-11-27

本版本新增对 ZCode（智谱的编程客户端）的支持：可以管理它的供应商和模型上限、MCP、Skills、提示词，查看会话并导入用量。Antigravity 账号改为全部交给 agy 自己处理：添加账号会打开终端，在 agy 里登录；额度用 agy 的 `/usage` 查，CC Switch 不再替 agy 登录、续期或查询。Claude Desktop 新增 Command Code 预设。

修复包括：Codex 经 Chat Completions 中转调用 Gemini 时工具调用被拒，账号文件读不出时已保存的账号被覆盖，清理第三方 Key 残留时丢了暂存的 ChatGPT 登录，删除冲突的环境变量会删掉所有同名的行，获取模型列表混进图片、视频等非对话模型，skills.sh 装不上只放在 `.claude/skills` 下的技能，托盘面板过早出现滚动条，只显示 Grok Build 时授权中心没有 xAI 卡，本地路由转换流式响应时单个事件不限大小，以及几处报错和提示文字。

---

### 新增

#### 支持 ZCode

（[#9824](https://github.com/farion1231/cc-switch/pull/9824)，接续 [#8076](https://github.com/farion1231/cc-switch/pull/8076)、[#5644](https://github.com/farion1231/cc-switch/pull/5644)）

ZCode 是第 18 个受管应用，和 OpenCode、Hermes 一样多个供应商可以同时添加。

- **供应商**：写进 `~/.zcode/v2/provider_config.json` 的个人供应商层；在 ZCode 里自己添加的供应商和登录的账号，CC Switch 不导入也不改动。ZCode 是桌面应用，保存后还要在 ZCode 的供应商选择器里切到这个供应商才生效。
- **模型**：可以点「获取模型列表」从供应商拉取，也可以手动填模型 ID。每个模型的上下文和输出上限留空时沿用 ZCode 的推荐值，填了的会和供应商一起写入、一起删除。ZCode 没有模型显示名，表单里也不提供。
- **MCP、Skills、提示词**：MCP 写进 `~/.zcode/cli/config.json`；提示词是 `AGENTS.md`。设置里可以改 ZCode 的配置目录。
- **会话和用量**：从 ZCode 的 `~/.zcode/cli/db/db.sqlite` 读取。会话不能在 CC Switch 里删除（历史和用量都存在 ZCode 自己的数据库里），会提示到 ZCode 里删。
- **深链接**：供应商和 MCP 链接都支持 `zcode`，供应商链接必须带模型。

用 GLM Coding Plan 的 ZCode 卡会自动显示套餐额度。「应用」页不提供 ZCode 的安装和升级，由它自己更新。

#### Claude Desktop 的 Command Code 预设

（见 [#10045](https://github.com/farion1231/cc-switch/issues/10045)）

和 Claude Code 的 Command Code 预设一致：按 OpenAI Chat 格式经本地路由转发，三个模型档都用 `deepseek/deepseek-v4.1-flash`（1M 上下文）。

#### 预设

新增 TeleAI（Xing4.1-Preview）、FastAIToken。

---

### 变更

#### Antigravity 账号不再借用 agy 的登录客户端

谷歌最近明确声明，不允许第三方工具使用 Antigravity 自带的 OAuth 客户端，而 CC Switch 以前正是这样做的：用 agy 内置的客户端 ID 登录和续期，并以 agy 的身份直接向 Google 查额度。现在这些请求都去掉了，CC Switch 不再为 Antigravity 账号发出任何自己的请求。

- **添加账号**：会打开终端运行 `agy`，在 agy 里先 `/logout` 再 `/login`，新登录出现后授权中心自动收录。原来登着的号会先收进来，在 agy 里登出也不会丢。
- **额度**：只用 agy 自己的 `/usage` 查，所以只查得到 agy 当前登录的账号。其他账号显示切走前最后一次查到的额度。
- **套餐**：`/usage` 不返回套餐，授权中心不再显示 Antigravity 的套餐行。
- **令牌续期**交给 agy 自己。已保存的账号照常可以切换。

[#10004](https://github.com/farion1231/cc-switch/pull/10004) 修的额度查询并发和请求放大，以及 [#10047](https://github.com/farion1231/cc-switch/pull/10047) 修的 Windows 查额度时闪黑窗，都在这次去掉的代码里；改成 `/usage` 之后这两个问题也不会再出现。

---

### 修复

- **Codex 经 Chat Completions 中转调用 Gemini，每轮工具调用都报 400**（见 [#9168](https://github.com/farion1231/cc-switch/issues/9168)、[#10032](https://github.com/farion1231/cc-switch/issues/10032)）：Codex 的工具定义里有 Gemini 不认的两种写法，一是多代理工具参数上的 `"encrypted": true` 标记，二是 `{"type": "boolean", "enum": [true]}` 这类非字符串的枚举。现在转成 Chat 格式时一律去掉 `encrypted` 标记；非字符串枚举只在发给 Gemini 模型时改写，其他模型不受这一项影响。
- **账号文件读不出时，已保存的账号被覆盖**（[#10020](https://github.com/farion1231/cc-switch/pull/10020)）：WorkBuddy、Antigravity、CodeBuddy、Claude 的账号文件损坏或读不出时，以前当成空表，下次保存就把所有账号覆盖掉。现在会给原文件名加上 `.unreadable-` 和时间戳后缀，留在原处，再从空表开始。
- **Codex 清理第三方 Key 残留时丢了暂存的 ChatGPT 登录**（[#10027](https://github.com/farion1231/cc-switch/pull/10027)）：第三方的 Key 以 `OPENAI_API_KEY` 留在 `auth.json` 里时，清理它会被当成你主动退出了登录，暂存的 ChatGPT 登录随之作废，切回官方卡就登不上了。
- **删除冲突的环境变量会删掉所有同名的行**（[#10025](https://github.com/farion1231/cc-switch/pull/10025)）：现在只删列表里那一行；扫描之后文件被改过、那一行已不再设置这个变量时，拒绝删除。
- **获取模型列表混进图片、视频、向量和重排序模型**（见 [#10026](https://github.com/farion1231/cc-switch/issues/10026)）：new-api 一类的中转会在模型列表里列出 Nano Banana、Seedream、Seedance 等，「全选」后写进 Codex 的模型目录，选到它们当对话模型就每条都报错。现在按中转标注的接口类型去掉这些模型；没有标注的照常保留。
- **skills.sh 装不上只放在 `.claude/skills` 下的技能**（见 [#10040](https://github.com/farion1231/cc-switch/issues/10040)）：以前报「技能目录不存在」，现在找不到可见目录时会再到 `.` 开头的目录里找。
- **托盘面板过早出现滚动条**（见 [#10034](https://github.com/farion1231/cc-switch/issues/10034)）：每个应用都带额度条，五个应用就超过了原来 620 px 的上限，最后一个被挤进滚动区。现在上限提到 760 px，屏幕空间不够时仍会滚动。
- **只显示 Grok Build 时授权中心没有 xAI 卡**（[#10030](https://github.com/farion1231/cc-switch/pull/10030)，关闭 [#10029](https://github.com/farion1231/cc-switch/issues/10029)）：xAI、GitHub Copilot 卡的说明也补上了 Grok Build、Codex 和 Copilot CLI。
- **本地路由转换流式响应时，单个事件不限大小**（[#9938](https://github.com/farion1231/cc-switch/pull/9938)，关闭 [#9937](https://github.com/farion1231/cc-switch/issues/9937)）：上游一直不发分隔符时内存会一直涨。现在单个事件上限 64 MiB，超过就报错并结束这次响应。
- **插件「市场」读不出 CLI 输出时显示为空**（[#10024](https://github.com/farion1231/cc-switch/pull/10024)）：现在会显示读取失败。
- **Skill 拒绝覆盖的提示总写成 Pi**（[#10044](https://github.com/farion1231/cc-switch/pull/10044)）：在 Oh My Pi、MiniMax Code 等应用里更新或卸载 Skill 被拒时，提示里写的是当前应用。

---

### 致谢

感谢 [@sanqiuyef](https://github.com/sanqiuyef)（ZCode 支持）、[@allenxu09](https://github.com/allenxu09)（ZCode 用量导入、账号文件保护）、[@SaladDay](https://github.com/SaladDay)（账号文件保护、环境变量删除、插件市场报错、清理测试专用代码）、[@D1screteWave](https://github.com/D1screteWave)（Codex 登录暂存）、[@jimpablo](https://github.com/jimpablo)（授权中心 xAI 卡）、[@wlndysky](https://github.com/wlndysky)（流式事件上限）、[@JackieJK](https://github.com/JackieJK)（Skill 提示）的贡献。

特别感谢 [@ericbyz](https://github.com/ericbyz)（[#8076](https://github.com/farion1231/cc-switch/pull/8076)）和 [@xiaoyuyu6420](https://github.com/xiaoyuyu6420)（[#5644](https://github.com/farion1231/cc-switch/pull/5644)）最早做了 ZCode 接入并对照 ZCode 源码反复核对，本版本的 ZCode 支持在他们的基础上完成；[@fnyfree](https://github.com/fnyfree)（[#10051](https://github.com/farion1231/cc-switch/pull/10051)）写了 ZCode 用量导入的批量写入，[#10053](https://github.com/farion1231/cc-switch/pull/10053) 由此精简而来；[@Logic-Bin](https://github.com/Logic-Bin)（[#9335](https://github.com/farion1231/cc-switch/pull/9335)）最先定位了 Gemini 拒收 `encrypted` 标记的问题；[@jimpablo](https://github.com/jimpablo)（[#10004](https://github.com/farion1231/cc-switch/pull/10004)）和 [@fodangithub](https://github.com/fodangithub)（[#10047](https://github.com/farion1231/cc-switch/pull/10047)）修了 Antigravity 额度查询的问题，虽然这部分代码随本版本的改动一起去掉了。

感谢 [@pp-craft610](https://github.com/pp-craft610)、[@youyeyejie](https://github.com/youyeyejie)、[@sunsiyuan](https://github.com/sunsiyuan)、[@HyskoaMorroh](https://github.com/HyskoaMorroh)、[@dengcb](https://github.com/dengcb)、[@cnczca](https://github.com/cnczca) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.43] - 2026-11-26

本版本为授权中心增加了「自动查询额度」开关：关掉后，官方账号的额度只在你点刷新时才查，适合经代理上网、不想在代理就绪前直连官方服务的情况。托盘里也能直接切换 Antigravity 官方账号，每个账号旁边显示剩余额度。「应用」页现在认得 OpenCode 2，能正确检查更新、升级和卸载；OpenCode 2.4 的会话也能显示助手回复了。用量统计的速度只算成功的请求，并剔除中转缓冲后一次性吐出的异常值。

修复包括：先用 Chat Completions 供应商、再在直连模式下切回官方 ChatGPT 时 Codex 会话无法继续，macOS 每次退出后菜单栏图标位置被重置，`~/.gemini/.env` 里带引号的值，带块注释的 OpenClaw 配置被写坏，删除环境变量后 shell 配置丢了末尾换行，以及 Pi 的插件识别和更新问题。

---

### 新增

#### 授权中心「自动查询额度」开关

（[#9325](https://github.com/farion1231/cc-switch/pull/9325)，见 [#8990](https://github.com/farion1231/cc-switch/issues/8990)）

打开授权中心、当前官方卡定时刷新、鼠标悬停托盘，都会自动向官方服务查询账号额度。经代理上网时，如果代理还没就绪，这些请求就会直连出去。现在授权中心顶部「登录时自动打开浏览器」下方多了一个「自动查询额度」开关，默认打开。

- **关掉后**：Claude、ChatGPT（Codex）、xAI、Kimi、Antigravity、GitHub Copilot、WorkBuddy、CodeBuddy 等官方账号的额度只在你点账号行的 ↻ 或「全部刷新」时查询。打开授权中心、卡片定时刷新、悬停托盘都不再自动发请求，已查到的结果照常显示。
- **没查过的账号**：显示「点刷新查询额度」和刷新按钮，不会是一片空白。
- **启动时**：设置读出来之前不查额度，关了开关的用户不会在启动那一刻漏出一次请求。
- **不受影响的**：第三方供应商的余额脚本照常刷新；DeepSeek 账号的余额和登录状态一起显示，也不受这个开关影响。

另外，「全部刷新」现在会刷新页面上所有账号（关掉自动查询时也一样）；WorkBuddy、CodeBuddy 还会跳过后台 5 分钟的缓存，拿到最新数字。

#### 托盘切换 Antigravity 官方账号

托盘里多了一个 Antigravity 分区，列出授权中心里保存的 Antigravity 账号，每个账号旁边显示剩余额度（按 Gemini、Claude/GPT、Argon 分组，取每组最低的一档）。

- 勾选的是 agy 当前登录的账号。点另一个账号即切换，和在授权中心切换一样写入系统钥匙串；agy 正在运行时，会提示已打开的会话重启后生效。
- 当前账号的额度随托盘一起刷新，其他账号最多每 5 分钟刷新一次，各用各的登录，不需要先切过去。在授权中心查到的额度也会同步到托盘。
- 「管理账号…」打开授权中心；切换失败时也会打开授权中心。
- 授权中心里没有保存 Antigravity 账号时，不显示这个分区，也不会读钥匙串。

#### 「应用」页支持 OpenCode 2

（覆盖 [#8727](https://github.com/farion1231/cc-switch/pull/8727)）

OpenCode 2 是一个单独的 npm 包（`@opencode/cli`，Homebrew 是 `anomalyco/tap/opencode-v2`），和 1.x 的 `opencode-ai` 并存。以前「应用」页只认 `opencode-ai`，装了 OpenCode 2 的用户会遇到：

- 最新版本取自 1.x，比本地的 2.x 还低，所以永远提示不了 2.x 的更新；
- 升级时装的是 `opencode-ai@latest`：npm 会报 EEXIST 失败，Windows 上的 pnpm 则不报错，却把 `opencode` 换成了一个没装好的 1.x，命令直接坏掉；
- 卸载不认 npm 和 `opencode-v2` 装的版本，还会留下安装脚本建的 `opencode2` 别名。

现在 CC Switch 按实际安装位置判断是 1.x 还是 2.x，更新检查、升级命令、npm 安装脚本设置和 Node 版本要求都用对应的包；卸载能找到所属的 npm 包（包括 WSL），认得 `opencode-v2`，只在 `opencode2` 确实是安装脚本建的时候才删它。新安装仍然装 1.x，不会替你在两条线之间切换；用 Volta 装的分不出来，仍按 1.x 处理。

---

### 变更

- **速度统计更准确**（[#9952](https://github.com/farion1231/cc-switch/pull/9952)，关闭 [#9950](https://github.com/farion1231/cc-switch/issues/9950)）：直通的流式响应按各协议（Anthropic、OpenAI Responses、OpenAI Chat、Gemini）识别真正的第一个输出 token，不再把元数据事件当成首字。速度和首字时间只算成功（2xx）的请求，超过 10,000 tok/s 的视为中转缓冲后一次性吐出，不算速度，请求详情里会说明原因。按供应商、模型汇总的速度仍是总输出 token 除以总生成时间。
- **Claude 会话日志的耗时从实际发出请求算起**：请求卡住时，Claude Code 会重发同一个请求。以前没开路由时，导入的耗时和首字时间从触发这次回复的消息算起，把卡住的那段（常常十几分钟）也算了进去，拉低了估算速度。较新的 Claude Code 会记下每次实际发出请求的时间，现在从那一刻算起。旧版日志照旧计算，已经导入的记录不变。
- **用量统计的应用筛选和侧栏顺序一致**（[#10006](https://github.com/farion1231/cc-switch/pull/10006)，关闭 [#10005](https://github.com/farion1231/cc-switch/issues/10005)）：包括在「应用」页拖过的顺序。
- **Codex「保留官方 Fast 档」说明**（见 [#10000](https://github.com/farion1231/cc-switch/issues/10000)）：卡片没有模型列表时，这个开关打开了也存不进去，现在会锁住并提示先在模型列表里加上 GPT 模型。说明里也写明：Codex 桌面版要登录 ChatGPT 才显示 Fast，用第三方卡时请打开设置里的「非接管切换时保留官方登录」（或使用路由模式），请求仍发往这张卡；命令行版不需要登录（`/fast`）。
- **插件页显示所属项目**（[#9963](https://github.com/farion1231/cc-switch/pull/9963)，关闭 [#9962](https://github.com/farion1231/cc-switch/issues/9962)）：Claude Code 的 `local` / `project` 插件在行下方显示所属项目目录，也能按目录搜索。删除多个项目的同名插件后不会再残留删不掉的行。
- **Linux 支持系统默认终端**（[#9987](https://github.com/farion1231/cc-switch/pull/9987)，关闭 [#9986](https://github.com/farion1231/cc-switch/issues/9986)）：「打开终端」在已知的终端都找不到时，会再依次尝试 `x-terminal-emulator` 和 `xdg-terminal-exec`，首选终端仍排在最前。
- **Skills 页 Pi 列的说明**（[#9971](https://github.com/farion1231/cc-switch/pull/9971)）：改为说明 Pi 也会读 `~/.agents/skills`，那里的技能没勾选也能直接用。

---

### 修复

- **直连模式下 Codex 会话切回官方 ChatGPT 后无法继续**（见 [#9054](https://github.com/farion1231/cc-switch/issues/9054)）：先用 Chat Completions 供应商时，转换出来的思考条目 ID 是 `rs_<response id>`。部分上游的回复 ID 正好是 32 位十六进制，形状和官方后端会去查找的 ID 一样，在直连模式下切回官方 ChatGPT 后报 `Item with id 'rs_resp_...' not found`，会话无法继续。现在 ID 末尾加上序号，官方后端不会再去查它。已经存在旧会话里的条目 ID 不会变，这些会话在直连模式下仍然会报错，请新开会话。
- **macOS 菜单栏图标位置每次退出后被重置**（见 [#6631](https://github.com/farion1231/cc-switch/pull/6631)）：从托盘退出、关闭主窗口退出和重启时，CC Switch 都会先移除托盘图标，而 macOS 移除时会删掉你按住 ⌘ 拖到的位置，Hidden Bar 这类工具的分组也随之失效。macOS 上不再主动移除，进程退出时系统会自己收走图标。
- **OpenCode 2.4 的会话不显示助手回复**（见 [#9982](https://github.com/farion1231/cc-switch/issues/9982)）：OpenCode 2.4 把助手回复的各段内容存进了新的 `session_part` 表，会话管理以前只读旧表，只看得到你的提问。现在两张表合起来读，搜索和删除会话也包括新表。
- **`~/.gemini/.env` 里带引号的值**（[#9928](https://github.com/farion1231/cc-switch/pull/9928)，关闭 [#9926](https://github.com/farion1231/cc-switch/issues/9926)）：Gemini CLI 官方文档就是用引号写的，以前导入后 Key 和地址会带着引号和行尾注释，路由也把它们原样发给上游。现在和 Gemini CLI 一样去掉。
- **OpenClaw 配置里有块注释时被写坏**（[#10002](https://github.com/farion1231/cc-switch/pull/10002)，关闭 [#10001](https://github.com/farion1231/cc-switch/issues/10001)）：`openclaw.json` 里有 `/* ... */` 时，CC Switch 一写就把结尾的 `/` 弄丢，文件再也读不出来。
- **删除冲突的环境变量后 shell 配置丢了末尾换行**（[#9929](https://github.com/farion1231/cc-switch/pull/9929)，关闭 [#9927](https://github.com/farion1231/cc-switch/issues/9927)）：之后再往文件末尾追加一行，会和最后一行粘在一起。现在除了删掉的那一行，其他内容（包括 CRLF 换行和末尾换行）原样保留。
- **通过 Vite+ 安装的 Pi 识别不出插件**（[#9976](https://github.com/farion1231/cc-switch/pull/9976)，见 [#9960](https://github.com/farion1231/cc-switch/issues/9960)）：从桌面启动的 CC Switch 拿不到 shell 配置里的 `VP_HOME` 等变量，`pi list` 实际跑成了 `vp list`。现在会从登录 shell 补上 Vite+ 用到的几个目录变量。
- **Pi 官方安装器装的版本点更新会再用 npm 装一份**（[#10015](https://github.com/farion1231/cc-switch/pull/10015)，关闭 [#10013](https://github.com/farion1231/cc-switch/issues/10013)）：现在改用 Pi 自己的 `pi update`。
- **Antigravity 卡换号失败时，云同步可能上传了没生效的绑定**（[#9978](https://github.com/farion1231/cc-switch/pull/9978)）：WebDAV / S3 现在会等换号完成或回滚后再取快照。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（自动查询额度开关、Skills 说明）、[@allenxu09](https://github.com/allenxu09)（自动查询额度开关、Pi 安装与插件、Antigravity 云同步）、[@SnowGlow-aww](https://github.com/SnowGlow-aww)（速度统计）、[@HEOJUNFO](https://github.com/HEOJUNFO)（Gemini .env、OpenClaw 块注释、shell 配置换行）、[@jimpablo](https://github.com/jimpablo)（插件页项目目录、用量筛选顺序）、[@liusheng2020](https://github.com/liusheng2020)（Linux 终端）的贡献。

特别感谢 [@xwil1](https://github.com/xwil1)（[#8727](https://github.com/farion1231/cc-switch/pull/8727) 发现并修了 OpenCode 2 的版本检查和升级命令）和 [@luantu](https://github.com/luantu)（[#6631](https://github.com/farion1231/cc-switch/pull/6631) 指出 macOS 菜单栏图标位置丢失的原因），本版本的修复沿用了他们的思路。

感谢 [@wlc534](https://github.com/wlc534)、[@Duosl](https://github.com/Duosl)、[@crazyi](https://github.com/crazyi)、[@tomorrow1109](https://github.com/tomorrow1109)、[@BWrong](https://github.com/BWrong)、[@lonelyman0108](https://github.com/lonelyman0108)、[@yyw-code](https://github.com/yyw-code) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.42] - 2026-11-25

本版本让 **GitHub Copilot** 供应商支持 Copilot 的 **Auto 自动选模型**：在 Claude、Codex 或 Claude Desktop 的模型列表里选「GitHub Copilot 自动选择」，每次对话由 Copilot 决定用哪个模型，Copilot Free 账号也能用。

本版本还修复了 4.0.41 引入的问题：所有应用的供应商卡片都显示「agy 在用」，副标题也被换成 Antigravity 账号邮箱。另外，Antigravity 官方卡换号时，系统钥匙串第一次读回失败不会再把已经换好的账号绑定撤销。

---

### 新增

#### GitHub Copilot Auto 自动选模型

（[#9564](https://github.com/farion1231/cc-switch/pull/9564)，见 [#8197](https://github.com/farion1231/cc-switch/issues/8197)）

Copilot 上游调整了 Auto 的接入方式，之前省略模型名的做法已经不能用。现在 CC Switch 会先向 Copilot 的 `/auto` 询问这次该用哪个模型，再带着 Copilot 给的会话令牌向那个模型发请求。

- **怎么用**：在 Copilot 供应商的表单里点「获取模型列表」，账号支持 Auto 时列表里会多一项「GitHub Copilot 自动选择」（模型 ID `copilot-fusion-auto`），选它即可。Claude Code、Codex 和 Claude Desktop 都可以选，Claude Desktop 可以只给某一档填它、其他档照常填具体模型。
- **Copilot Free 也能用**：Free 账号的模型目录里没有标明 Auto 能力，CC Switch 会替这个账号试问一次 `/auto`（只让它选模型，不发对话），能选出来就显示 Auto 选项。
- **同一段对话尽量用同一个模型**：Copilot 选出的模型在授权有效期内会接着用。闲置超过 30 分钟、授权到期、账号换了，或者上下文压缩成功之后，会重新问一次，这时可能换成别的模型。
- **选不出来时**：Copilot 拒绝或选出的模型不能用当前协议时，请求会报错，开了故障转移的会切到下一家。选固定模型的请求和以前一样。

需要开启本地路由。详见用户手册 [GitHub Copilot Auto](/zh/docs?section=providers&item=add#github-copilot-auto)。

---

### 修复

- **所有供应商卡片都显示「agy 在用」**（[#9975](https://github.com/farion1231/cc-switch/pull/9975)，关闭 [#9981](https://github.com/farion1231/cc-switch/issues/9981)）：4.0.41 里，打开过 Antigravity 页或授权中心之后，其他应用的卡片、Antigravity 的中转卡片也会显示「agy 在用」的绿色标签，副标题被换成 Antigravity 账号邮箱。现在只有 Antigravity 官方卡才显示账号。
- **Antigravity 官方卡换号后绑定被撤销**（[#9979](https://github.com/farion1231/cc-switch/pull/9979)）：系统钥匙串有时写入了新登录，第一次读回却报错，CC Switch 会把卡片的账号绑定撤销，实际上 agy 已经换到了新账号。现在会再读一次；还是读不到时，提示登录已经写入，请先到授权中心看当前登录的是哪个账号再重试。

---

### 致谢

感谢 [@Railgun-wiki](https://github.com/Railgun-wiki)（Copilot Auto）、[@allenxu09](https://github.com/allenxu09)（Copilot Auto、Antigravity 卡片修复）的贡献。

感谢 [@wan-zhao](https://github.com/wan-zhao) 报告问题。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.41] - 2026-11-25

本版本新增 **CodeBuddy** 支持（腾讯的 CLI 和桌面版共用一套配置）：可以管理自定义模型、MCP、Skills、提示词、会话和用量，在授权中心收集多个官方账号，查看套餐、积分和到期时间并随时切换。**Copilot CLI** 的供应商可以一键同步到 VS Code 的 Copilot 插件；**Grok 官方卡**显示订阅等级。

本版本还让 Claude 原生转发复用上游连接，主窗口和托盘面板启动时加载的代码更少，后台请求和供应商连通性检查失败时会说明原因，并加固了数据库文件权限、备份文件名、CONNECT 代理和深链接的安全检查。另外修复了 Codex 路由到 Opus / Sonnet 5.5 时工具调用后报「requires adaptive thinking」；Gemini Native 工具调用历史较长时报 400；旧请求的故障转移结果覆盖手动选的路由；Antigravity 卡片绑定的账号和授权中心不同步；Codex 分叉会话的用量一直不入账；Pi 插件被当成 pnpm 处理；Windows 上 Hermes 显示两处安装；macOS 更新后 Dock 栏多出一个图标等问题。

---

### 新增

#### CodeBuddy

新增 CodeBuddy（[#8758](https://github.com/farion1231/cc-switch/pull/8758)）。CodeBuddy 的桌面版和 CLI 读同一套配置文件，所以界面上统一叫 CodeBuddy。它和 Kimi Code、WorkBuddy 一样是累加式，多个模型可以同时添加。

- **自定义模型**：每张卡是 `~/.codebuddy/models.json` 里的一个模型，卡片 ID 就是发给上游的模型名，保存后不能改，也不提供「复制」。可以从地址获取模型列表，选中模型后自动填好 token 上限和能力。文件里其他模型和你自己加的字段都保留；带注释或尾逗号的文件不会被改写；`settings.json` 里设为默认的模型不能移除。新增 DeepSeek、小米 MiMo、LongCat 预设。
- **MCP、Skills、提示词**：MCP 写进 CodeBuddy 实际读取的那一个用户级文件，保留你自己的服务器；在 CC Switch 里启用的服务器会从 CodeBuddy 的停用列表里去掉。Skills 同步到 `~/.codebuddy/skills`，不会删掉不是 CC Switch 装的技能。提示词写进 `CODEBUDDY.md`。
- **会话和用量**：会话列表里能看 CodeBuddy 的会话并在终端里恢复（不能在 CC Switch 里删除），用量统计会导入主会话和子 agent 的用量，子 agent 的用量算在所属会话上。
- **官方账号**：授权中心可以收进当前登录的 CodeBuddy 账号，或在终端里登录一个新账号；CodeBuddy 已登录时，会先确认，再让它显示登录界面，取消登录会还原原来的号。新增「CodeBuddy 官方登录」卡，绑定一个账号，点「添加」即切换到这个号，授权中心账号的「…」菜单也能切换。账号行和卡片显示套餐、本期积分和到期时间。账号副本只存在本机，不参与同步。
- **「应用」页**：可以安装、更新和卸载 CodeBuddy CLI。

#### Copilot CLI 同步到 VS Code Copilot 插件

在「设置 → 应用配置 → Copilot CLI」打开「应用到 VS Code Copilot 插件」（[#9435](https://github.com/farion1231/cc-switch/pull/9435)，关闭 [#9433](https://github.com/farion1231/cc-switch/issues/9433)），Copilot CLI 里添加的供应商和模型会写进 VS Code Copilot 插件的模型配置，两边各自在模型列表里选用。

- 自动找到 VS Code 正式版和 Insiders 的默认及命名 Profile，全部同步；之后在 CC Switch 里添加、编辑、移除 Copilot CLI 供应商时自动更新。
- 只改 CC Switch 写的那一组，其他配置和注释都保留；第一次修改前会在旁边留一份备份。关闭开关会删掉这一组。
- 同步失败时，Copilot CLI 那边的保存照常生效，提示里写明原因并提供「重试」。
- WebSocket、带 `apiVersion` 的 Azure 部署等少数配置暂不支持，遇到时会提示原因。

#### Grok 官方卡显示订阅等级

Grok Build 的官方卡在账号后面显示订阅等级，例如 `SuperGrok Heavy`（[#9923](https://github.com/farion1231/cc-switch/pull/9923)）。绑定了 xAI 账号的卡也可以「配置用量查询」，设置自动刷新间隔；关掉用量查询时订阅等级一起隐藏。

---

### 变更

- **Claude 原生转发复用上游连接**（[#9914](https://github.com/farion1231/cc-switch/pull/9914)，关闭 [#9913](https://github.com/farion1231/cc-switch/issues/9913)）：本地路由原样转发 Claude 请求时，不再每次都重新建立到上游的连接，直连和经代理的连接都会复用。复用的旧连接失败时自动换新连接重发；经代理时只在还没收到任何数据的情况下换新连接。
- **启动更轻**（[#9918](https://github.com/farion1231/cc-switch/pull/9918)、[#9920](https://github.com/farion1231/cc-switch/pull/9920)）：界面语言包改为只加载当前用的语言；托盘面板的「用量」页签切过去才加载，面板收起时停止后台刷新，托盘面板启动时加载的代码从约 3.5 MB 减到约 0.5 MB。后端计算用量中位数时少分配内存，用不到的网络客户端不再提前创建。
- **网络失败时说明原因**（见 [#9911](https://github.com/farion1231/cc-switch/issues/9911)）：启动时的后台请求失败会提示一次是哪个请求：检查更新会写明访问的是 dl.ccswitch.io / github.com，models.dev 同步会说明是为了获取价格计算用量费用，提示里可以选「不再提示」或直接关掉自动同步。检查供应商连通性失败时会区分被防火墙拦截、端口没有服务、超时、DNS 和 TLS 错误，给出对应的建议。
- **侧栏收起后更窄**（[#9941](https://github.com/farion1231/cc-switch/pull/9941)）：侧栏收起后的宽度和选中项的高亮变窄，「舒适」密度比「紧凑」略宽，图标大小不变。

---

### 安全

- **数据库、备份、代理和深链接**（[#9835](https://github.com/farion1231/cc-switch/pull/9835)）：在 macOS / Linux 上，导出的 SQL 文件和 `cc-switch.db` 只有当前用户能读写。恢复、重命名、删除备份时，只接受单个 `.db` 文件名。经 HTTP 代理（CONNECT）连接上游时，代理地址里转义过的用户名密码会先还原再发送（修复带特殊字符时 407），并限制代理返回的响应头大小。深链接导入的风险检查会标出更多可被利用的环境变量，以及 `node -e`、`python -c` 这类直接执行代码的命令。

---

### 修复

- **Codex 路由到 Opus / Sonnet 5.5 时工具调用后报 400**（见 [#9943](https://github.com/farion1231/cc-switch/issues/9943)）：Codex 经本地路由用 Anthropic 接口的 Opus 5.5 或 Sonnet 5.5 时，工具调用之后的每一轮都报「requires adaptive thinking」。这两个模型不允许关闭思考，现在这种情况下改发自适应思考；Codex 设为 `none` 的思考强度按 `low` 发。其他模型的请求不变。
- **Gemini Native 工具调用历史较长时报 400**（[#9009](https://github.com/farion1231/cc-switch/pull/9009)）：对话超过 64 轮后，较早工具调用的签名会丢失，可能错配到别的调用，Gemini 拒收。现在签名单独缓存更久，并按调用 ID 精确对应；实在找不回签名时，只对 Gemini 3 及以上用 Google 文档里的兼容标记。
- **旧请求的故障转移结果覆盖手动选的路由**（[#9946](https://github.com/farion1231/cc-switch/pull/9946)，关闭 [#9944](https://github.com/farion1231/cc-switch/issues/9944)）：手动切换路由或关掉自动故障转移后，还在进行中的旧请求不会再把路由切回备用供应商，也不会显示成当前使用的供应商。
- **Antigravity 卡片绑定的账号和授权中心不同步**（[#9945](https://github.com/farion1231/cc-switch/pull/9945)）：在 Antigravity 官方卡上绑定或更换账号并保存时，会经授权中心切换 agy 的登录，切换失败则不保存；卡片、账号选择框和授权中心显示同一个当前账号。复制卡片不会切换账号。
- **Codex 分叉会话的用量一直不入账**（[#9638](https://github.com/farion1231/cc-switch/pull/9638)，关闭 [#9637](https://github.com/farion1231/cc-switch/issues/9637)）：从闲置的会话分叉出来的旧版 Codex 会话，核对过复制来的历史属于父会话后即导入用量；判断不了的仍然暂缓。
- **全局代理设置只生效一半**（[#9930](https://github.com/farion1231/cc-switch/pull/9930)）：连续保存两次全局代理时，部分请求可能走的是另一次的代理设置。现在代理地址和网络客户端一次整体替换。
- **Pi 插件被当成 pnpm 处理**（[#9964](https://github.com/farion1231/cc-switch/pull/9964)，见 [#9960](https://github.com/farion1231/cc-switch/issues/9960)）：系统里找到的 `pi` 实际是 pnpm 时，插件页会显示 0 个插件，在「发现」里点安装还会往 `~/.pi/agent` 里装 npm 包。现在认不出 Pi 的输出时直接报错。同时修正了工具路径识别：经 pnpm、mise、volta 这类快捷方式安装的工具不会被认错，终端启动脚本打印的路径不会被当成工具位置，macOS / Linux 上也会查找 pnpm 的全局安装目录。
- **Windows 上 Hermes 显示两处安装**（见 [#9931](https://github.com/farion1231/cc-switch/issues/9931)）：同一个目录里的 `hermes.cmd` 和 `hermes.exe` 现在只显示一处，按 Windows 实际会运行的那个算。
- **macOS 更新后 Dock 栏多出一个图标**（[#9910](https://github.com/farion1231/cc-switch/pull/9910)，关闭 [#8329](https://github.com/farion1231/cc-switch/issues/8329)）：应用内更新或改配置目录后重启时，会等旧进程完全退出再启动新的，复用固定在 Dock 里的图标。
- **SQL 导入后同步失败也提示成功**（[#9541](https://github.com/farion1231/cc-switch/pull/9541)，关闭 [#9536](https://github.com/farion1231/cc-switch/issues/9536)）：导入后同步提示词、价格和设置失败时，会显示对应的警告。
- **云同步后 Skills 里的脚本不能执行**（[#9539](https://github.com/farion1231/cc-switch/pull/9539)，关闭 [#9534](https://github.com/farion1231/cc-switch/issues/9534)）：经 WebDAV / S3 同步的 Skills 会保留脚本的可执行权限。
- **再次打开设置时闪一下加载图标**（[#9908](https://github.com/farion1231/cc-switch/pull/9908)，关闭 [#9907](https://github.com/farion1231/cc-switch/issues/9907)）：已有缓存时直接显示设置内容。
- **用量热力图开头的月份重叠**（见 [#9917](https://github.com/farion1231/cc-switch/issues/9917)）：开头只剩一两列的月份不再标月份，不会和下个月挤在一起。
- **授权中心刷新额度时进度条左右晃动**：刷新时只转图标，不再换文字，那一列宽度不变。
- **WorkBuddy 手动刷新额度没反应**：WorkBuddy 没运行，或登录的不是这个账号时，只能拿到上次的结果，现在会提示原因。

---

### 升级说明

- **数据库版本从 27 升到 28**，为 MCP 和 Skills 增加 CodeBuddy 的开关。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。
- macOS 上从旧版本更新到 4.0.41 的这一次重启仍由旧版本执行，可能还会多出一个 Dock 图标；之后的更新和重启不会再出现。

---

### 致谢

感谢 [@Owlbay](https://github.com/Owlbay)（CodeBuddy）、[@Arcueid77](https://github.com/Arcueid77)（Copilot CLI 同步到 VS Code）、[@funkpopo](https://github.com/funkpopo)（Grok 订阅等级、CodeBuddy、侧栏收起宽度）、[@wlndysky](https://github.com/wlndysky)（上游连接复用、故障转移）、[@ZhenWang-BIT](https://github.com/ZhenWang-BIT)（启动和内存优化）、[@YUZHEthefool](https://github.com/YUZHEthefool)（安全加固）、[@kannafay](https://github.com/kannafay)（Gemini 签名）、[@MarioJames](https://github.com/MarioJames)（Antigravity 账号同步）、[@Thymos2027](https://github.com/Thymos2027)（Codex 分叉会话用量）、[@allenxu09](https://github.com/allenxu09)（全局代理、Pi 插件、Dock 图标、CodeBuddy、测试整理）、[@HaiYangBG1](https://github.com/HaiYangBG1)（SQL 导入提示、Skills 脚本权限）、[@fuyundev](https://github.com/fuyundev)（设置页加载）的贡献。

感谢 [@larkzhang](https://github.com/larkzhang)、[@BWrong](https://github.com/BWrong)、[@liy-admin](https://github.com/liy-admin)、[@August-xiaoY226](https://github.com/August-xiaoY226)、[@zhmmartin](https://github.com/zhmmartin)、[@bigorange666888-ux](https://github.com/bigorange666888-ux) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.40] - 2026-11-23

本版本让 **Grok Build 的官方卡可以绑定授权中心里的 xAI 账号**，像 Claude、Codex 官方卡一样在多个 Grok 账号之间切换。**插件页**支持 Antigravity CLI；**用量统计**的供应商和模型列表加了缓存命中率；**小米 MiMo** 内置余额和 Token Plan 额度查询；授权中心的账号卡片跟随侧栏应用的顺序和隐藏设置。

本版本还加固了深链接导入 MCP、用量脚本、SQL 导入和非本机监听地址的安全检查，并提升了数据库、本地路由、用量同步、会话搜索和「应用」页的速度。另外修复了 Kimi Code Desktop 主 agent 的用量没统计；Antigravity 输出速度从 4.0.38 起虚高；T3 Code 和单独运行的 ACP 里的 Antigravity 会话看不到；Mistral 官方 API 开思考后回复为空；Kimi 原生 Responses 在并行看图工具调用后一直报 400；WorkBuddy 企业账号积分显示为已用完；托盘里看不到 xAI 额度、官方账号显示成网站域名；Skills 页的「发现」里出现重复的技能；「应用」页要等版本检查完才显示安装状态等问题。

---

### 新增

#### Grok 官方卡绑定 xAI 账号

Grok Build 的 Grok Official 表单加了「登录方式」（[#9321](https://github.com/farion1231/cc-switch/pull/9321)，关闭 [#8599](https://github.com/farion1231/cc-switch/issues/8599)），可以选授权中心里的 xAI 账号、添加或管理 xAI 账号，或者「跟随 Grok CLI 登录」，用法和 Claude、Codex 官方卡一样。

- 每个绑定的账号是一张单独的卡，名字带上账号，可以加任意多张；不绑账号的仍是原来那张固定的卡。
- 切到绑了账号的卡时，CC Switch 会先刷新这个号的登录，再把它写进 Grok CLI 的 `~/.grok/auth.json`，文件里的其他内容不动。Grok CLI 已经登录着这个号时不写；网络暂时失败时提示稍后重试，账号确实失效才提示去授权中心重新登录。
- 换号前，Grok CLI 当前登录的号会先收进授权中心；切回「跟随 Grok CLI 登录」的卡时，还原成第一次换号前的号。
- 在授权中心删掉账号时，如果 Grok CLI 正在用的是 CC Switch 替这个号写的登录，会还原原来的登录，原来的号也没了就退出登录。
- 绑了账号的卡，卡片、用量和托盘的额度都按这个号查。没绑账号的卡在 Grok CLI 的登录过期时，改用授权中心里同一个用户的账号查额度。

#### Antigravity CLI 插件

「插件」页支持 Antigravity CLI（[#9882](https://github.com/farion1231/cc-switch/pull/9882)、[#9885](https://github.com/farion1231/cc-switch/pull/9885)），和其他应用一样调用 `agy` 自己的命令行，可以在「发现」里浏览官方和合作伙伴市场的插件，安装、启用、停用、卸载和更新。

- 更新前先比对市场上的版本号，已是最新就不重装。
- 插件被正在运行的 Antigravity 会话或后台服务占用时，提示先关掉再重试。
- 旧版 Antigravity 应用装的插件放在数字命名的目录里，CC Switch 无法替它更新，会提示卸载后在「发现」里重新安装。

#### 用量统计：按供应商和模型看缓存命中率

用量统计的「供应商」和「模型」列表在 Tokens 后面加了「命中率」一列，能看出是哪家供应商、哪个模型没吃到缓存。算法和请求日志里的命中率一样（缓存命中 ÷ 可缓存输入），各行的缓存命中和可缓存输入加起来与顶部的总数一致；没有可缓存输入的行显示「—」。

#### 小米 MiMo 余额和 Token Plan 额度

小米 MiMo 的供应商内置了两种官方查询（关闭 [#9404](https://github.com/farion1231/cc-switch/issues/9404)），不用再靠抓控制台 Cookie 的用量脚本：

- Token Plan（`tp-` 开头的 Key）：显示已用和总额度，以及本期结束时间。
- 余额（`sk-` 开头的 Key）：显示可用余额（扣除冻结部分），余额为 0 不会被当成 Key 无效。

#### 授权中心卡片跟随侧栏应用

授权中心的账号卡片按「应用」页里拖动的应用顺序排列。只有用到这个账号的应用全都隐藏了，卡片才隐藏（Copilot、ChatGPT、xAI 账号还会被 Claude Code 等应用的供应商用到）；从供应商表单跳过来的那张卡总是显示。

#### 新增预设

新增 StringAI。

---

### 变更

- **数据库与本地路由更快**（[#9820](https://github.com/farion1231/cc-switch/pull/9820)、[#9821](https://github.com/farion1231/cc-switch/pull/9821)）：主数据库改用 WAL 模式，路由每次请求要读的配置、路由、定价和故障转移队列改从缓存读，路由的数据库操作移到单独的线程，不再占住处理请求的线程；转发请求时少复制一次对话内容，没有改写过的请求不再重复跑隐私过滤。
- **用量同步更快**（[#9817](https://github.com/farion1231/cc-switch/pull/9817)、[#9818](https://github.com/farion1231/cc-switch/pull/9818)）：各应用的会话日志并行扫描；用量脚本在单独的线程里运行，不再拖慢其他请求。
- **会话内容搜索更快**（[#9827](https://github.com/farion1231/cc-switch/pull/9827)、[#9896](https://github.com/farion1231/cc-switch/pull/9896)）：一两个字的搜索不再扫描全部正文；继续输入时，上一次还没完成的搜索会被取消。搜索索引格式有变，升级后第一次搜索会重建索引。
- **「应用」页打开更快**（[#9418](https://github.com/farion1231/cc-switch/pull/9418)、[#9886](https://github.com/farion1231/cc-switch/pull/9886)，关闭 [#9884](https://github.com/farion1231/cc-switch/issues/9884)）：先按本机的安装路径显示「已安装 / 未安装」分组，不用等每个工具的版本检查；各工具的版本同时检查，查完一个显示一个。

---

### 安全

- **深链接导入 MCP**（[#9831](https://github.com/farion1231/cc-switch/pull/9831)）：确认框显示 MCP 服务器的全部字段（包括工作目录、请求头等），高危字段标红提示。会读取本机环境变量、执行辅助命令、把工作目录指向网络共享路径，或地址不是 http / https 的配置，直接拒绝导入。
- **用量脚本**（[#9829](https://github.com/farion1231/cc-switch/pull/9829)）：脚本发出的请求不再跟随重定向，不能发给 CC Switch 自己的路由端口，响应最多读 2 MiB；填进脚本的 Key、地址等变量会正确转义。深链接里的用量查询地址也会检查，是内网或本机地址时确认框会提示。
- **SQL 导入**（[#9832](https://github.com/farion1231/cc-switch/pull/9832)）：导入 SQL 备份或 WebDAV / S3 同步快照时，不允许创建触发器和视图，文件最大 512 MiB，执行超过 30 秒即中止。
- **非本机监听地址的 Host 检查**（[#9833](https://github.com/farion1231/cc-switch/pull/9833)）：路由服务监听 `0.0.0.0` / `::` 时，来自本机的请求也要通过防 DNS 重绑定的 Host 检查。

---

### 修复

- **Kimi Code Desktop 主 agent 的用量没统计**（[#9505](https://github.com/farion1231/cc-switch/pull/9505)，见 [#9498](https://github.com/farion1231/cc-switch/issues/9498)）：Kimi Code Desktop 1.3.5 换了会话日志格式，主 agent 的用量被跳过，子 agent 的模型显示为 `unknown`。现在两种格式都能读，不会重复计算；升级后会重新扫描一次旧日志，补上以前漏掉的用量和模型。
- **Antigravity 输出速度虚高**（[#9858](https://github.com/farion1231/cc-switch/pull/9858)）：4.0.38 起，思考较久的请求能显示几万 tok/s。Antigravity 的输出 token 含隐藏的思考，首字时间也包含思考时长，现在改回按完整耗时计算。
- **T3 Code 和单独运行的 ACP 里的 Antigravity 会话看不到**（[#9857](https://github.com/farion1231/cc-switch/pull/9857)，见 [#9838](https://github.com/farion1231/cc-switch/issues/9838)）：这些会话现在会出现在会话列表和用量统计里。它们没有可用的恢复命令，也不能在 CC Switch 里删除；T3 Code 加在提问外面的说明会去掉，标题显示原本的提问。
- **Mistral 官方 API 开思考后回复为空**（见 [#9902](https://github.com/farion1231/cc-switch/issues/9902)）：开了思考的 Mistral 官方 API（包括它提供的第三方模型）把回复拆成思考和正文两种片段返回，本地路由读不出来，回复为空或没有思考过程。现在两种片段都能按顺序读出；发给上游的请求不变。
- **Kimi 原生 Responses 在并行看图后一直报 400**（[#8825](https://github.com/farion1231/cc-switch/pull/8825)，见 [#7504](https://github.com/farion1231/cc-switch/issues/7504)）：Codex Desktop 会在并行工具调用的结果之间插入提示，Kimi 这类严格的原生 Responses 上游会丢掉不紧跟调用的结果，这个会话之后每轮都报 400。现在先把这批结果收齐放在一起，再放插入的提示。
- **WorkBuddy 企业账号积分显示为已用完**（见 [#9694](https://github.com/farion1231/cc-switch/issues/9694)）：企业账号改查企业用量，显示总额度、已用和到期时间；不限量的显示「不限量，已用 N」，查不到额度时报查询失败，不再显示「已用完（共 0）」。
- **托盘里看不到 xAI 额度**（见 [#9899](https://github.com/farion1231/cc-switch/issues/9899)）：Codex、Claude Code 里的 xAI OAuth 供应商（包括 Codex 聚合的成员）在托盘里也按绑定的 xAI 账号显示额度，没绑定时用授权中心的默认账号，和主界面卡片一致。
- **托盘里官方账号显示成网站域名**（[#9863](https://github.com/farion1231/cc-switch/pull/9863)）：绑了托管账号的 Codex 官方卡，以及 Codex OAuth、GitHub Copilot、xAI OAuth 卡，托盘副标题显示登录的账号（手动备注优先）。主界面的 xAI OAuth 卡片也显示账号；在授权中心登录、切换默认账号、删除或退出登录后托盘会跟着更新。
- **Skills 页的「发现」里出现重复的技能**：同一个仓库里末级目录同名的两个技能会装进同一个目录，「发现」里原来显示成两行，现在只显示离仓库根目录最近的那个。
- **OpenCode Desktop 自带的 CLI 被提示用 npm 升级**（[#9099](https://github.com/farion1231/cc-switch/pull/9099)）：这份 CLI 的安装来源显示为 OpenCode Desktop，并说明它随 Desktop 应用更新，不再计入「全部升级」；单独安装的 OpenCode 照常升级。
- **快到 64 MiB 上限的流式事件被误跳过**（[#9867](https://github.com/farion1231/cc-switch/pull/9867)）：4.0.39 加的缓冲上限改成按单条事件判断，接近上限的正常事件不会再和同一块里的下一条一起被丢掉。

---

### 升级说明

- 路由服务监听 `0.0.0.0` / `::`、又在本机用自定义主机名（不以 `.local`、`.internal`、`.localhost` 结尾）访问路由的，升级后会收到 403，需要在设置「本地路由」的「连接地址」里填上这个主机名（这个地址也会写进各客户端的配置）。局域网、WSL、Docker 里的其他设备不受影响。
- 会话内容搜索的索引会在升级后第一次搜索时重建，会话多的话第一次会慢一些。

---

### 致谢

感谢 [@Owlbay](https://github.com/Owlbay)（Grok 官方卡绑定 xAI 账号）、[@funkpopo](https://github.com/funkpopo)（Antigravity 插件、「应用」页版本检查提速、CI 提速、路由 Host 检查）、[@YUZHEthefool](https://github.com/YUZHEthefool)（安全加固、数据库与路由提速、用量同步提速、会话搜索提速、托盘账号副标题）、[@Chenning-Tao](https://github.com/Chenning-Tao)（Kimi Code Desktop 用量）、[@ZhenWang-BIT](https://github.com/ZhenWang-BIT)（Antigravity 输出速度、T3 Code 会话）、[@Fansway](https://github.com/Fansway)（Kimi 并行工具调用）、[@teddyli18000](https://github.com/teddyli18000)（OpenCode Desktop CLI 升级）、[@wlndysky](https://github.com/wlndysky)（「应用」页冷启动）、[@allenxu09](https://github.com/allenxu09)（托盘账号副标题、评审修改）、[@HaiYangBG1](https://github.com/HaiYangBG1)（流式缓冲上限、代码整理）、[@SaladDay](https://github.com/SaladDay)（测试与代码整理）的贡献。

感谢 [@yzw7489757](https://github.com/yzw7489757)、[@Fonsi479](https://github.com/Fonsi479)、[@spy123-1](https://github.com/spy123-1)、[@Xavier9896](https://github.com/Xavier9896)、[@PorkneckRon](https://github.com/PorkneckRon)、[@wintervault](https://github.com/wintervault)、[@cxhzzb](https://github.com/cxhzzb) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.39] - 2026-11-22

本版本以修复为主。**API Key 输入框**加了复制按钮；**备份**可以设置总大小上限，超过时从最旧的开始删；Claude Code 经 Codex OAuth 使用 **GPT-6.2 Sol / Astra** 时，系统提示的缓存命中率大幅提高。

另外修复了 Claude Code 和 Claude Desktop 的原生供应商卡住不出字时，要等最长 600 秒才故障转移；很长的流式响应让用量和日志收集占用的内存一直增长；一键导入链接合并配置失败后仍弹出确认框；只装了 Codex 桌面版时，插件页显示「未安装 Codex」；插件页给没装的应用建了空配置文件夹；OpenCode Go 的 DeepSeek V4.1 Flash 缺少 `max` 思考档位；快速点击时弹出层和下拉菜单闪烁等问题。

---

### 新增

#### API Key 输入框可以一键复制

供应商表单的 API Key 输入框旁边多了复制按钮（[#9232](https://github.com/farion1231/cc-switch/pull/9232)），复制的是去掉首尾空格后的 Key，成功或失败都会提示。输入框为空或不可编辑时不显示。

#### 备份总大小上限

备份设置里新增「备份总大小上限」（[#9011](https://github.com/farion1231/cc-switch/pull/9011)，相关 [#6706](https://github.com/farion1231/cc-switch/issues/6706)），默认「不限制」，升级后不会删任何备份。

- 设置上限后，备份文件夹超过这个大小时，会从最旧的备份开始删除。
- 最新的一份备份和恢复正在使用的备份始终保留，所以单份备份比上限还大时，文件夹仍可能超过上限。
- 上限在下次备份或每日维护时生效。每日维护还会清理备份中途崩溃留下、超过 24 小时的临时文件。

---

### 变更

- **Claude Code 经 Codex OAuth 使用 GPT-6.2 Sol / Astra 时缓存命中率更高**（[#9848](https://github.com/farion1231/cc-switch/pull/9848)，见 [#9847](https://github.com/farion1231/cc-switch/issues/9847)）：系统提示改放在第一条 developer 消息里，ChatGPT 后端会把它和对话一起缓存。实测从第二轮起命中率约 98%。其他模型和用 API Key 的路由不变。
- **隐私过滤器更快**（[#9826](https://github.com/farion1231/cc-switch/pull/9826)）：过滤结果不变。

---

### 修复

- **Claude Code 和 Claude Desktop 的原生供应商卡住不出字时，最长要等 600 秒才故障转移**（[#9754](https://github.com/farion1231/cc-switch/pull/9754)）：这类流式请求用的是非流式请求的超时，现在和其他流式请求一样用首字超时（默认 60 秒）。
- **很长或一直不结束的流式响应，让用量和日志收集占用的内存一直增长**（[#9846](https://github.com/farion1231/cc-switch/pull/9846)，见 [#9843](https://github.com/farion1231/cc-switch/issues/9843)）：缓冲现在最多 64 MiB，遇到超大的事件后也能继续解析后面的内容。
- **一键导入链接合并配置失败后，仍弹出确认框**（[#9844](https://github.com/farion1231/cc-switch/pull/9844)，见 [#9841](https://github.com/farion1231/cc-switch/issues/9841)）：现在只提示错误，不再弹确认框。
- **只装了 Codex 桌面版时，插件页显示「未安装 Codex」**（见 [#9850](https://github.com/farion1231/cc-switch/issues/9850)）：比如 Windows 上只装了 Codex 桌面版（MSIX）。现在找不到单独安装的 `codex` 时，插件页等用到 Codex 命令行的地方会改用桌面版自带的那份。「应用」页的安装、升级和卸载仍只管单独安装的 Codex CLI。
- **插件页给没装的应用建了空配置文件夹**（见 [#9852](https://github.com/farion1231/cc-switch/issues/9852)）：打开插件页时，没装 Codex、Grok Build、OpenClaw、Pi 或 MiniMax Code 也会建出 `~/.codex`、`~/.grok` 等空文件夹。现在找到命令行工具后才建，没装的照常显示「未安装」。
- **OpenCode Go 的 DeepSeek V4.1 Flash 缺少 `max` 思考档位**（见 [#9853](https://github.com/farion1231/cc-switch/issues/9853)）：预设现在按 OpenCode Go 的模型列表写明 `low`、`high`、`max` 三档，OpenCode 不再退回通用的 `low` / `medium` / `high`。
- **快速点击时，弹出层和下拉菜单闪烁**（[#9176](https://github.com/farion1231/cc-switch/pull/9176)，见 [#9175](https://github.com/farion1231/cc-switch/issues/9175)）：在打开或关闭的动画过程中再点一下，不会再连着切换两次。

---

### 致谢

感谢 [@H15teve](https://github.com/H15teve)（GPT-6.2 缓存命中）、[@minimote](https://github.com/minimote)（复制 API Key）、[@zayokami](https://github.com/zayokami)（备份总大小上限）、[@vastStage](https://github.com/vastStage)（流式请求超时）、[@HaiYangBG1](https://github.com/HaiYangBG1)（流式响应内存、一键导入失败提示、测试隔离）、[@YUZHEthefool](https://github.com/YUZHEthefool)（隐私过滤器提速）、[@Delta1035](https://github.com/Delta1035)（弹出层闪烁）、[@allenxu09](https://github.com/allenxu09)（评审修改）、[@SaladDay](https://github.com/SaladDay)（代码整理）的贡献。

感谢 [@IndexEeve](https://github.com/IndexEeve)、[@Thanatos-Z](https://github.com/Thanatos-Z)、[@beiqixingnang](https://github.com/beiqixingnang)、[@muchenkezhan](https://github.com/muchenkezhan) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.38] - 2026-11-21

本版本以修复为主。一键导入链接现在可以导入 **WorkBuddy** 供应商；Linux 上也能在授权中心切换 **Antigravity** 账号；Antigravity 的会话列表不再混进空会话和内部子会话，会话阅读器能看到思考、工具调用和结果。

另外修复了 DeepSeek Harness 的配置文件经过某些 YAML 工具后，所有第三方供应商都消失；从访达打开 CC Switch 时，「应用」页把能正常用的 npm 安装标成「无法运行」；技能仓库不是 GitHub / GitLab / Gitea 时只提示「0 个技能」而不报错；Codex 给模型选的思考等级有时没生效；Codex 经路由的几处格式转换错误；用量重复计算；会话正文搜索失败时显示「没有会话包含这个词」；主界面变成一条白条或被 macOS 菜单栏遮住；Linux AppImage 里点链接没反应等问题。

---

### 新增

#### WorkBuddy 支持一键导入链接

`ccswitch://` 供应商链接现在可以导入 WorkBuddy 供应商（[#9768](https://github.com/farion1231/cc-switch/pull/9768)），生成的卡片和在 WorkBuddy 页手动添加的一样。

- 链接必须带模型；`apiFormat` 只支持 `openai_chat`。
- 模型 ID 已被别的卡片占用时，导入会被拒绝，不会留下半截卡片。

#### Linux 上切换 Antigravity 账号

Linux 上也能在授权中心管理 agy 的登录、切换账号，官方卡片上显示所绑定账号的额度（[#9774](https://github.com/farion1231/cc-switch/pull/9774)，相关 [#9245](https://github.com/farion1231/cc-switch/issues/9245)）。

- 登录凭据存在系统的钥匙串（Secret Service）里。钥匙串锁着时，后台查状态和额度会跳过，主动切号时会请求解锁。
- Linux 上绑了账号的卡片，「打开终端」对话框里多了「本次使用 agy 当前登录」：本机没有绑定的账号或钥匙串不可用时，可以先用当前登录打开终端，卡片的绑定保留不变。

---

### 变更

- **Antigravity 会话列表和会话阅读器**（[#9266](https://github.com/farion1231/cc-switch/pull/9266)，见 [#9265](https://github.com/farion1231/cc-switch/issues/9265)）：在终端里只查一下 `/usage` 就退出留下的空会话（显示为 `Jan 1`）、已删除或从别的设备同步来的残留记录、`/boost` 子代理和 `/btw` 旁路提问不再出现在列表里，它们的用量照常统计。没有标题的会话用预览或第一句提问当标题。会话阅读器能看到思考、正文、工具调用（含 MCP、浏览器等）和工具结果（含命令退出码、中断状态），文件改动显示增删行数。升级后会话正文索引会自动重建一次。
- **会话搜索和用量统计更快**（[#9823](https://github.com/farion1231/cc-switch/pull/9823)、[#9825](https://github.com/farion1231/cc-switch/pull/9825)）：会话页切换应用时不再为每个会话 ID 和路径重建搜索索引，内存占用也小得多；用量统计的查询能用上数据库索引，首字时间只读一遍，价格每次查询只加载一次。
- **授权中心里 Google 账号的套餐名去掉多余的「Google」**（[#9834](https://github.com/farion1231/cc-switch/pull/9834)）：Antigravity 和 Gemini CLI 账号的「Google AI Pro」现在显示为「AI Pro」。

---

### 修复

- **DeepSeek Harness 里所有第三方供应商突然消失**（见 [#9785](https://github.com/farion1231/cc-switch/issues/9785)）：`cordis.patch.yml` 经过某些 YAML 工具保存后，思考档位里的 `off` 会变成 `false`。CC Switch 以前会原样存下来、每次同步都写回去，DeepSeek Harness 因为这一个非法键把整段供应商配置都判为无效。现在读写时都会改正（`false` 改回 `off`，不认识的档位去掉）。
- **从访达打开 CC Switch 时，「应用」页把能正常用的 npm 安装标成「无法运行」**（见 [#9810](https://github.com/farion1231/cc-switch/issues/9810)）：检测安装时用的 PATH 里找不到 node，用 `npm --prefix`、volta、pnpm、bun 等方式装的命令行工具就会被判成无法运行，界面还会建议重装或卸载。现在检测时带上登录 shell 的 PATH，和 CC Switch 运行其他命令行工具时一样。Windows 不受影响。
- **添加不支持的站点（如 cnb.cool）上的技能仓库时，只提示「0 个技能」而不报错**（见 [#9812](https://github.com/farion1231/cc-switch/issues/9812)）：这类站点对任何地址都返回一个网页，以前下载到的网页被当成压缩包，失败了也没有提示。现在会提示「下载到的不是压缩包：这个站点可能不是 GitHub / GitLab / Gitea 仓库，暂不支持」。
- **Codex 给模型手动选的思考等级（如 `max`、`ultra`）有时没生效**（[#9017](https://github.com/farion1231/cc-switch/pull/9017)，见 [#8952](https://github.com/farion1231/cc-switch/issues/8952)）：模型名和 Codex 官方模型对得上时，生成的模型目录用的是官方的思考等级。现在按卡片里选的写入。
- **Codex 经路由转成 Chat 格式时，名字相近的工具会撞名**（[#9554](https://github.com/farion1231/cc-switch/pull/9554)，见 [#9551](https://github.com/farion1231/cc-switch/issues/9551)）：工具名或命名空间里自带 `__` 时，以前可能丢掉工具，或者把调用发给错的工具。现在每个工具都有唯一的名字，调用能准确对回去。
- **Codex 经路由用过第三方模型的对话，切到官方模型后无法继续**（[#9756](https://github.com/farion1231/cc-switch/pull/9756)，见 [#9054](https://github.com/farion1231/cc-switch/issues/9054)）：转换出来的消息 ID 以 `resp_` 开头，官方接口要求以 `msg_` 开头，直连模式下会报 `invalid_id_prefix`。新生成的 ID 改为 `msg_` 开头；已经存下的旧对话不变。
- **Codex 经路由连 AWS Bedrock 上的 Claude 时，每个请求都报 400**（[#8659](https://github.com/farion1231/cc-switch/pull/8659)，见 [#6118](https://github.com/farion1231/cc-switch/issues/6118)）：工具定义里多带了 OpenAI 专用的 `strict` 字段，Bedrock 不接受。现在不再转发这个字段。
- **用量重复计算**：
  - 模型名带网关前缀（如 `antigravity/gemini-3.8-flash-high`）时，同一个请求在路由记录和 Codex 会话日志里各算一次（[#9249](https://github.com/farion1231/cc-switch/pull/9249)）。现在去掉前缀再比对。
  - Gemini 旧会话文件更新后，已经归档的用量又被导入一次；会话里的 token 数变了却没有更新（[#9527](https://github.com/farion1231/cc-switch/pull/9527)，见 [#9523](https://github.com/farion1231/cc-switch/issues/9523)）。
- **用量统计里 Codex 的缓存写入显示 N/A**（[#8191](https://github.com/farion1231/cc-switch/pull/8191)）：现在显示实际数值，只有 Gemini 和 Grok Build 仍显示 N/A（它们不上报缓存写入）。请求日志也不再把 Codex 的缓存写入算进新输入。
- **Antigravity 的输出速度显示为估算值，偏低**（[#9788](https://github.com/farion1231/cc-switch/pull/9788)，见 [#9787](https://github.com/farion1231/cc-switch/issues/9787)）：Antigravity 自己记录了首字时间和流式输出时长，以前没用上，速度按总耗时（含首字前的等待）估算。现在和经路由的请求一样按实际输出时长计算。
- **会话正文搜索出错时，显示「没有会话包含这个词」**（[#9512](https://github.com/farion1231/cc-switch/pull/9512)，见 [#9511](https://github.com/farion1231/cc-switch/issues/9511)）：现在会提示「正文搜索失败，暂时只能按标题、目录和首末消息查找」，可以点「重试」，重试时会把会话重新收录进索引。
- **OpenCode 会话的两个边界问题**（[#7982](https://github.com/farion1231/cc-switch/pull/7982)）：迁移到新格式后又在 OpenCode 1.x 里继续的会话，以前显示的是旧内容；新格式迁移中途中断时，没迁完的会话不再被隐藏。
- **Oh My Pi 的恢复会话命令在 Windows 上粘贴到 PowerShell 会报错**（[#9153](https://github.com/farion1231/cc-switch/pull/9153)，见 [#9152](https://github.com/farion1231/cc-switch/issues/9152)）：Windows 上现在生成 PowerShell 写法，macOS 和 Linux 不变。
- **Linux AppImage 里点链接在浏览器中打开、或打开文件夹，没有任何反应**（[#9113](https://github.com/farion1231/cc-switch/pull/9113)，见 [#9112](https://github.com/farion1231/cc-switch/issues/9112)）：AppImage 自带的旧版 xdg-open 在 KDE Plasma 6 下什么都不做。现在改用系统自己的 xdg-open。deb / rpm、macOS 和 Windows 不受影响。
- **macOS 上把全屏的主界面关到托盘，再打开时被菜单栏和 Dock 遮住**（[#9770](https://github.com/farion1231/cc-switch/pull/9770)，见 [#9769](https://github.com/farion1231/cc-switch/issues/9769)）：现在关到托盘前先退出全屏，从托盘、Dock 等再打开时恢复全屏。
- **主界面打开后只是一条白条**（[#9504](https://github.com/farion1231/cc-switch/pull/9504)，见 [#9496](https://github.com/farion1231/cc-switch/issues/9496)）：记住的窗口尺寸异常小时，打开时恢复成默认大小。
- **编辑供应商时，关掉还在保存的编辑器再打开，「保存」按钮一直转圈**（[#9593](https://github.com/farion1231/cc-switch/pull/9593)，见 [#9592](https://github.com/farion1231/cc-switch/issues/9592)）。
- **Copilot 旧版登录迁移遇到网络超时就放弃，要重启才会再试**（[#9549](https://github.com/farion1231/cc-switch/pull/9549)，见 [#9544](https://github.com/farion1231/cc-switch/issues/9544)）：现在网络恢复后，下次用到 Copilot 时会继续迁移，不用重启；只有令牌失效（401 / 403）或退出登录才放弃。
- **中转站地址被误认成官方厂商**（[#9648](https://github.com/farion1231/cc-switch/pull/9648)）：地址的路径或参数里出现官方域名，或者域名长得像（如 `api.x.ai.example.com`）时，以前会被当成那家厂商：xAI 走专门的处理，余额和套餐额度也按那家的官方模板查。现在只看真正的域名。
- **导入配置、云同步下载等操作中，累加式应用有供应商没写进配置文件，却提示成功**（[#9747](https://github.com/farion1231/cc-switch/pull/9747)）：现在会列出写入失败的供应商。
- **移动技能存储位置后，有应用没能重新链接，却提示成功**（[#9748](https://github.com/farion1231/cc-switch/pull/9748)）：现在会在提示里列出来。

---

### 致谢

感谢 [@thisTom](https://github.com/thisTom)（WorkBuddy 一键导入链接）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux 上切换 Antigravity 账号、Antigravity 会话）、[@jimpablo](https://github.com/jimpablo)（Antigravity 会话）、[@YUZHEthefool](https://github.com/YUZHEthefool)（会话搜索和用量统计提速）、[@StrengW](https://github.com/StrengW)（Codex 思考等级）、[@HaiYangBG1](https://github.com/HaiYangBG1)（Codex 工具撞名、Copilot 登录迁移、Gemini 用量重复计算）、[@Logic-Bin](https://github.com/Logic-Bin)（Codex 消息 ID）、[@zihenghe04](https://github.com/zihenghe04)（Bedrock 的 `strict` 字段）、[@AkimioJR](https://github.com/AkimioJR)（网关前缀用量去重）、[@Chaoqi31](https://github.com/Chaoqi31)（Codex 缓存写入）、[@lyfuci](https://github.com/lyfuci)（Antigravity 输出速度）、[@jzcangshu](https://github.com/jzcangshu)（会话正文搜索失败提示）、[@ISuuuu](https://github.com/ISuuuu)（OpenCode 会话）、[@wlndysky](https://github.com/wlndysky)（Oh My Pi 恢复命令）、[@NeoChen1024](https://github.com/NeoChen1024)（AppImage 打开链接）、[@fuyundev](https://github.com/fuyundev)（macOS 全屏窗口）、[@1clipse](https://github.com/1clipse)（主界面白条）、[@MonsterXia](https://github.com/MonsterXia)（编辑器保存转圈）、[@SaladDay](https://github.com/SaladDay)（中转地址误认、失败提示、代码整理）、[@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)（评审修改）的贡献。

特别感谢 [@kense-lab](https://github.com/kense-lab)：你的 PR 发现并修复了 Codex 经路由连 Bedrock 时 `strict` 字段被拒的问题，只是同样的问题后来用另一种改法修好，PR 因此关闭。

感谢 [@zhmmartin](https://github.com/zhmmartin)、[@308521201-stack](https://github.com/308521201-stack)（同时给出了修法）、[@Gitzzr](https://github.com/Gitzzr)、[@Duosl](https://github.com/Duosl)、[@LyciumRuthenicum](https://github.com/LyciumRuthenicum)、[@AlanQi1](https://github.com/AlanQi1) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.37] - 2026-11-20

本版本以修复为主。读不出来的供应商和 MCP 条目（比如由更新版本写入、经 WebDAV / S3 同步过来的）不再被当成空配置、下次保存时被默认值覆盖，而是单独列出来，可以删除；Pi 新增 **Mistral AI** 预设；韩语界面翻译整体改进。

另外修复了本地路由监听地址填 IPv6 时启动不了；「应用到 Claude Code 插件」会把损坏的 `~/.claude/config.json` 整个清空；网速慢时大的技能仓库下载到一半被中断；从访达打开 CC Switch 时 Codex 模型目录探测找不到 Node；工具调用参数里 `_` 开头的字段被删掉后才发给上游；移出又加回故障转移队列的供应商仍被跳过；插件页点「重试」看起来没反应等问题。

---

### 新增

#### Pi 新增 Mistral AI 预设

Pi 新增 Mistral AI 预设，走 Pi 自己的 Mistral 协议（`mistral-conversations`），流式的思考内容不会丢（需求见 [#9343](https://github.com/farion1231/cc-switch/issues/9343)，[#9344](https://github.com/farion1231/cc-switch/pull/9344)）。

- 自带 Mistral Large 4 和 Mistral Small 4，思考档位与 Pi 内置的 Mistral 目录一致。
- 供应商名为 `cc-switch-mistral`，不会遮住 Pi 内置的 `mistral`。
- Pi 表单的协议列表里也可以选 `mistral-conversations`。Oh My Pi 和 Kimi Code 不支持这个协议，不显示这个预设。

---

### 变更

- **读不出来的供应商和 MCP 条目原样保留，可以单独删除**（[#9767](https://github.com/farion1231/cc-switch/pull/9767)）：以前数据读不出来时会被当成空配置，下次保存就把默认值写回去，原来的数据丢了。现在这样的条目在供应商页和 MCP 页单独列出，显示读不出来的原因，不能编辑或启用，可以删除（只删 CC Switch 里的记录，不动各应用的配置文件）；其他条目照常显示和使用，故障转移跳过它；改这一条的操作会被拒绝，有这样的条目时，累加式应用（如 OpenCode）把全部供应商同步到配置文件也会报错。升级到能读的版本后即可恢复。
- **Claude Code 的 1M 标记改写成小写 `[1m]`**（见 [#9757](https://github.com/farion1231/cc-switch/issues/9757)）：和 Claude Code 文档写法一致。Claude Code 本来不区分大小写，已有的 `[1M]` 照常可用。
- **韩语界面翻译改进**（[#9395](https://github.com/farion1231/cc-switch/pull/9395)，[#9349](https://github.com/farion1231/cc-switch/pull/9349)）。
- **授权中心的账号行更好读**（[#9369](https://github.com/farion1231/cc-switch/pull/9369)）：「N 个供应商在用」单独一行，额度名称列按最长的名称定宽，窗口窄时套餐、域名和登录日期不再被挤成省略号；德语、俄语等较长的翻译也能看到百分比。

---

### 修复

- **本地路由的监听地址填 IPv6（如 `::1`）时启动不了**（见 [#9743](https://github.com/farion1231/cc-switch/issues/9743)）：以前会报「invalid socket address syntax」，现在可以正常监听。
- **开了「应用到 Claude Code 插件」后，损坏的 `~/.claude/config.json` 会被清空**（见 [#9744](https://github.com/farion1231/cc-switch/issues/9744)）：文件不是合法 JSON 时，以前当成空文件重写，里面的其他设置都丢了。现在会报错并指出文件路径，文件原样不动；写入也改成先写临时文件再替换，中途中断不会留下半截文件。
- **网速慢时，大的技能仓库下载到一半被中断**：安装、更新、检查更新和发现技能以前都限制整个下载 60 秒。现在只有连续 60 秒收不到数据才中止，并提示「没有收到数据」；整个下载最长 10 分钟。
- **从访达打开 CC Switch 时，Codex 模型目录探测找不到 Node**（见 [#9764](https://github.com/farion1231/cc-switch/issues/9764)）：用 npm 装的 Codex 因此运行失败，CC Switch 退回用 Codex 桌面版自带、可能较旧的 CLI，聚合模式下的 GPT 模型少了官方信息（比如搜索工具）。现在探测时带上登录 shell 的 PATH，和 CC Switch 运行其他命令行工具时一样。
- **工具调用参数里 `_` 开头的字段被删掉后才发给上游**（[#9753](https://github.com/farion1231/cc-switch/pull/9753)）：MCP、数据库、GraphQL 类工具常用 `_id`、`_meta`、`__typename` 这类字段，以前会被当成私有字段删掉，模型看到的调用和实际执行的不一样，严格的供应商可能直接拒绝请求。现在工具调用参数原样保留。
- **从故障转移队列移出再加回的供应商，卡片显示正常但仍会被跳过一段时间**（[#9750](https://github.com/farion1231/cc-switch/pull/9750)）：移出队列或退出某个应用的路由时，现在会同时清掉运行中的熔断状态。开启 OMO / OMO Slim 时没能删掉另一个变体的配置文件，现在也会单独提示。
- **插件页加载超时后点「重试」看起来没反应**（见 [#9758](https://github.com/farion1231/cc-switch/issues/9758)）：已安装、发现和市场三个页签在重试时都会显示加载中。
- **插件页的几处问题**（[#9742](https://github.com/farion1231/cc-switch/pull/9742)）：切到别的应用再切回来，进行中的操作仍显示转圈；Codex 更新插件期间又把它启用，更新结束后不会再被停用；搜索也能按显示名搜到（Pi 通过 git 或本地目录安装的包）；卸掉固定版本的 Pi 包、再从「发现」安装后，它不再留在「发现」里；Windows 上装在 WSL 里的插件现在能显示版本、名称和描述。
- **内存和资源占用**（[#9773](https://github.com/farion1231/cc-switch/pull/9773)）：离开会话阅读器时释放缓存的图片；关闭自动更新时释放已下载的安装包；部分网络请求复用 HTTP 连接，不再每次新建；本地路由收到的请求体（含解压后）上限为 200 MiB，超过返回 413。
- **安装或升级命令行工具后，紧接着的操作偶尔提示「正在进行中」**（[#9775](https://github.com/farion1231/cc-switch/pull/9775)）。

---

### 致谢

感谢 [@SaladDay](https://github.com/SaladDay)（读不出来的条目原样保留、熔断状态清理、工具锁释放顺序、清理无用代码）、[@vastStage](https://github.com/vastStage)（工具调用参数保留 `_` 字段）、[@funkpopo](https://github.com/funkpopo)（插件页修复、授权中心账号行）、[@alterxyz](https://github.com/alterxyz)（Pi 的 Mistral AI 预设）、[@Owlbay](https://github.com/Owlbay)（内存和资源占用）、[@allenxu09](https://github.com/allenxu09)（授权中心账号行）、[@cuiyf5516](https://github.com/cuiyf5516)（韩语翻译）的贡献。

感谢 [@vastStage](https://github.com/vastStage)、[@xxy9468615](https://github.com/xxy9468615)、[@tanghululalala](https://github.com/tanghululalala)、[@JohnZhong505](https://github.com/JohnZhong505) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.36] - 2026-11-19

本版本新增**插件**页面，可以在 CC Switch 里安装、启用、更新、卸载 Claude Code、Codex、Grok Build、MiniMax Code、OpenClaw、Pi 的插件，并管理 Claude Code、Codex、Grok Build 的插件市场。技能仓库现在可以用**访问令牌读取私有仓库**；经本地路由的供应商可以设置**费用倍率**；会话管理里能看到 Claude Code 桌面版的**章节**。

另外修复了 Codex 开了官方额度保护后自动审批也被拦下；Codex 聚合模式下新发布的官方模型要很久才出现；OpenCode 升级到 2.x 后 1.x 会话的用量不再统计；用量页自定义日期一输入年份就变成 1905；Antigravity 多个模型显示未定价等问题。用量统计里价格相同的推理档位现在合并成一行。

---

### 新增

#### 插件页面

侧栏新增「插件」，通过各应用自己的命令行管理插件（需求见 [#791](https://github.com/farion1231/cc-switch/issues/791)，[#9220](https://github.com/farion1231/cc-switch/pull/9220)）：

- 支持 Claude Code、Codex、Grok Build、MiniMax Code、OpenClaw、Pi，只列出没有隐藏的应用。
- 「已安装」里可以启用、停用、更新（MiniMax Code 不能更新）、卸载；「发现」里搜索并安装；Claude Code、Codex、Grok Build 还可以在「市场」里添加、刷新、移除插件市场，地址可以是 GitHub 的 `owner/repo`、Git 地址或本地文件夹。Pi 的插件来自 npm 上的 Pi 包。
- Grok Build、OpenClaw、Pi 安装前会先确认：插件以你的权限运行，只装来源可信的。Claude Code 里要在终端同意的插件，CC Switch 不替你同意，会提示到终端运行对应的安装命令；需要先登录的应用也会提示登录命令。
- Codex 停用插件只改 `config.toml` 里这个插件的 `enabled`，其余内容和注释不动。
- 大的市场仓库下载可能要几分钟，可以先关掉对话框，完成后会提示。

#### 技能仓库支持私有仓库

「管理技能仓库」里可以按站点设置访问令牌，GitHub、GitLab、Gitea / Forgejo 上的私有仓库都能浏览、安装和检查更新（需求见 [#9666](https://github.com/farion1231/cc-switch/issues/9666)）。

- 令牌按站点保存（如 `github.com`、`gitlab.example.com`），存在系统的凭据存储里（macOS 钥匙串、Windows 凭据管理器，其他系统是本机仅自己可读的文件），不随云同步。只需要只读权限。
- 下载失败时会区分是没设令牌，还是令牌被拒（无效、过期或无权读取这个仓库）。

#### 供应商费用倍率

中转按折扣计费时，用量统计里的花费可以按倍率估算（[#9656](https://github.com/farion1231/cc-switch/pull/9656)）。Claude Code、Codex、Gemini CLI、Grok Build 的非官方供应商表单里新增「供应商费用倍率」：这家所有模型的参考价都乘以它，0.5 即半价，留空为 1 倍。

- 只对经本地路由、并且设置之后的请求生效；直连时从会话记录导入的用量仍按 1 倍统计。

#### 会话管理里显示 Claude Code 桌面版的章节

Claude Code 桌面版里模型给对话打的章节，以前显示成普通的 MCP 工具调用（需求见 [#9728](https://github.com/farion1231/cc-switch/issues/9728)，[#9729](https://github.com/farion1231/cc-switch/pull/9729)）。现在显示成章节行，收起时间线也能看到；对话目录里会列出章节，点击即跳转；查找能搜到章节，导出 Markdown 时章节变成标题。

---

### 变更

- **用量统计合并价格相同的推理档位**（[#8845](https://github.com/farion1231/cc-switch/pull/8845)，见 [#9065](https://github.com/farion1231/cc-switch/issues/9065)）：同一个模型的不同推理强度，如果输入、输出、缓存读、缓存写四种价格都和基础模型相同，并且基础模型有精确价格，就合并到基础模型那一行。筛选、每日汇总和首字时间都按合并后统计，请求日志里仍显示原始模型名。

---

### 修复

- **Codex 开了「官方额度保护」后，达到阈值时自动审批也被拦下**（[#9733](https://github.com/farion1231/cc-switch/pull/9733)，见 [#9732](https://github.com/farion1231/cc-switch/issues/9732)）：OpenAI 已经让 Codex 的自动审批模型 `codex-auto-review` 免费、不计入套餐额度，现在额度保护对它直接放行，其他官方模型照常暂停。
- **Codex 聚合模式下，新发布的官方模型（如 GPT-6.2）要很久才出现**：聚合模式下 Codex 只读 CC Switch 写的模型目录。官方模型列表的缓存从 6 小时缩短到 1 小时；获取列表时报的 Codex 版本也会参考桌面版自带的 CLI 和 Codex 自己记录的版本，桌面版自动更新后不会再按旧版本拿到少一截的列表。
- **OpenCode 升级到 2.x 后，之后在 1.x 里新建或继续的会话不计入用量**（[#8363](https://github.com/farion1231/cc-switch/pull/8363)，见 [#8361](https://github.com/farion1231/cc-switch/issues/8361)）：新旧两套数据并存时现在两套都读，同一条消息只算一次。以前扫描过的数据库从上次扫描处继续，不回补更早的记录。
- **用量页自定义日期手动输入年份时，一输入就变成 1905**（见 [#9699](https://github.com/farion1231/cc-switch/issues/9699)）：现在输入完整的日期才生效，输入过程中不会被改写。
- **Antigravity 多个模型在用量统计里显示「未定价」**：Gemini Flash 的 tiered 版本（如内置浏览器子代理用的 `gemini-3.8-flash-tiered`）按 Flash 基础价计费（[#9600](https://github.com/farion1231/cc-switch/pull/9600)）；Hydrogen 的 tiered 版本按基础价计费（[#9706](https://github.com/farion1231/cc-switch/pull/9706)，见 [#9705](https://github.com/farion1231/cc-switch/issues/9705)）；用 Orchestrator 时的执行步归到 Gemini 4 Hydrogen（[#9686](https://github.com/farion1231/cc-switch/pull/9686)，见 [#9685](https://github.com/farion1231/cc-switch/issues/9685)），规划步归到 Gemini 4 Neon 并新增它的价格（[#8845](https://github.com/farion1231/cc-switch/pull/8845)）；Claude 的 Thinking 版本（如 Claude Opus 4.6 (Thinking)）按对应的基础模型计费。已有的未定价记录会自动补算。
- **Claude Desktop 路由模式下模型列表留空，用的是默认的 Claude 模型名而不是供应商的模型**（见 [#9735](https://github.com/farion1231/cc-switch/issues/9735)）：路由模式本来如此，表单提示现在写清楚了：直连时留空会自动读取 `/v1/models`，路由模式下要用供应商的模型请填写模型列表。
- **DeepSeek Harness 的 home 级 `cordis.patch.yml` 里的 MCP 在 CC Switch 里看不到，也没有说明**（见 [#9714](https://github.com/farion1231/cc-switch/issues/9714)）：CC Switch 只读写各 profile 的文件，MCP 导入对话框现在写明 home 级文件既不读也不写，其中的 MCP 请在那里管理。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)（插件页面）、[@DemosHume](https://github.com/DemosHume)（供应商费用倍率）、[@leecobaby](https://github.com/leecobaby)（会话章节）、[@jantodec](https://github.com/jantodec)（额度保护放行自动审批）、[@OrrHsiao](https://github.com/OrrHsiao)（OpenCode 新旧数据库并存时的用量）、[@dsdbb520](https://github.com/dsdbb520)（合并同价推理档位、Gemini 4 Neon 价格）、[@jimpablo](https://github.com/jimpablo)（Gemini Flash tiered 计价、Orchestrator 执行步归属）、[@ziyangxiami](https://github.com/ziyangxiami)（Hydrogen tiered 计价）的贡献。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@wc7086](https://github.com/wc7086)（[#8743](https://github.com/farion1231/cc-switch/pull/8743)，私有 GitHub 技能仓库匿名下载一律 404，本版访问令牌的下载方式沿用了它的做法）、[@jimpablo](https://github.com/jimpablo)（[#9739](https://github.com/farion1231/cc-switch/pull/9739)，Antigravity Orchestrator 规划步显示内部代号、未定价）。

感谢 [@wqh17101](https://github.com/wqh17101)、[@fengzai6](https://github.com/fengzai6)、[@chencyan364](https://github.com/chencyan364)、[@I-have-an-intellectual-disability](https://github.com/I-have-an-intellectual-disability)、[@demo2099](https://github.com/demo2099)、[@CelianNew](https://github.com/CelianNew) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.35] - 2026-11-17

本版本让 Claude Code / Claude Desktop 里用 ChatGPT 账号的 Codex 卡片能用上 **GPT-6.2**，会话管理里可以看到 Codex `/goal` 的**完整目标**，请求详情里的请求 ID 可以**一键复制**。

另外修复了 Claude Code 的 auto 模式在关不掉思考的模型上被整体拦下；Codex 聚合模式和「打开终端」报 Responses-Lite 需要 `reasoning.context`；Codex 压缩上下文后第一条请求被拒；用量页自定义日期选到很早的年份时卡死；Skill 的托管副本不在了就卸载不掉等问题。

---

### 新增

#### 会话管理里显示 Codex `/goal` 的完整目标

目标超过 700 字节时，Codex 注入的上下文里不写目标内容，会话管理里也就看不到目标（见 [#9647](https://github.com/farion1231/cc-switch/issues/9647)）。现在从会话记录里读出完整目标，显示成一步「目标 · 状态」，展开即是完整内容；目标和状态都没变的重复记录不再显示。

#### 请求详情里可以复制完整的请求 ID

请求详情里过长的值会被省略号截断，像 Codex 的 `resp_...` 这类长请求 ID 没法完整复制去对日志（见 [#9681](https://github.com/farion1231/cc-switch/issues/9681)）。现在请求 ID 后面多了一个复制按钮。

#### 新增 GPT-6.2 Sol / Astra 的价格

按官方标准档（272K 以内）的价格计费；长上下文档、Batch / Fast 等档位和 GPT-6 一样暂不区分。

---

### 修复

- **Claude Code / Claude Desktop 里用 ChatGPT 账号的 Codex 卡片获取不到 GPT-6.2，手动填了也报「not supported when using Codex with a ChatGPT account」**（[#9678](https://github.com/farion1231/cc-switch/pull/9678)，见 [#9670](https://github.com/farion1231/cc-switch/issues/9670)）：OpenAI 按 Codex 客户端版本决定给哪些模型，CC Switch 报的版本太旧。现在按 Codex 0.169.0 请求，没有写死任何模型 ID。
- **Claude Code 的 auto 模式在关不掉思考的模型上，Bash、MCP 等工具调用全部被拒**（见 [#8887](https://github.com/farion1231/cc-switch/issues/8887)、[#9671](https://github.com/farion1231/cc-switch/issues/9671)）：auto 模式的判断请求要求关闭思考，MiniMax-M3.1-Flash 这类模型直接报 400，Claude Code 就认为判断服务不可用。现在经路由时（Claude Code 和 Claude Desktop），Anthropic 格式的上游这样报错会去掉关闭思考的字段，在同一家重试一次。上游本来接受的请求原样发送，不影响缓存。
- **Codex 聚合模式下报「Responses-Lite requires `reasoning.context` to be `all_turns`」，同一家直连和路由都正常**（见 [#9665](https://github.com/farion1231/cc-switch/issues/9665)）：卡片没写模型目录时，聚合模式改用和直连一样的 GPT-6 官方设置。从卡片「打开终端」时出现的同一个报错也一并修好。
- **Codex 经路由转成 Chat 格式时，压缩上下文后第一条请求被要求严格的网关以「message content cannot be empty」拒绝**（见 [#9660](https://github.com/farion1231/cc-switch/issues/9660)）：压缩时只含图片的用户消息会变成空消息，现在转成 Chat 格式时去掉内容为空的用户消息，其他消息不变。
- **用量页自定义日期的起点选到 1905 年这类很早的年份时，客户端卡死**（见 [#9691](https://github.com/farion1231/cc-switch/issues/9691)）：现在只能选从第一条用量记录到今天之间的日期，范围外的日期不可选，手动输入的也会被拉回范围内。
- **Skill 的托管副本已经不在时卸载不掉**（[#9669](https://github.com/farion1231/cc-switch/pull/9669)，见 [#9668](https://github.com/farion1231/cc-switch/issues/9668)）。

---

### 致谢

感谢 [@imfuxiao](https://github.com/imfuxiao)（Codex 卡片支持 GPT-6.2）、[@Maharramoff](https://github.com/Maharramoff)（卸载托管副本已不在的 Skill）、[@SaladDay](https://github.com/SaladDay)（拆分本地路由的转发代码、数据库访问改用应用类型）的贡献。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@xunapro](https://github.com/xunapro)（[#4262](https://github.com/farion1231/cc-switch/pull/4262)，同类 PR 里最早提出 S3 服务商选择没被记住、阿里云 OSS / 腾讯云 COS 因路径式地址报 403）、[@mercutiojohn](https://github.com/mercutiojohn)（[#8547](https://github.com/farion1231/cc-switch/pull/8547)，找准了 Gemini CLI 供应商获取模型列表失败的三个原因）。

感谢 [@chencyan364](https://github.com/chencyan364)、[@DemosHume](https://github.com/DemosHume)、[@LAN-SHH](https://github.com/LAN-SHH)、[@mouse8867](https://github.com/mouse8867)、[@leafsnow](https://github.com/leafsnow)、[@zhuqiang1248](https://github.com/zhuqiang1248)、[@ramonmi](https://github.com/ramonmi)、[@zx2121651](https://github.com/zx2121651)、[@VICCC-0x90](https://github.com/VICCC-0x90) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.34] - 2026-11-16

本版本的技能仓库支持 **GitLab、Gitea 和 Forgejo**（包括自建实例和 Codeberg），不再只能添加 GitHub 上的仓库。会话管理里现在可以直接删除 **Antigravity CLI** 的会话；开启自动下载更新后，发现新版本会立刻开始下载。另外，WorkBuddy 手动添加的模型可以设置思考强度，S3 同步也可以像 WebDAV 一样清除本机保存的配置。

另外修复了 Gemini CLI 的供应商「获取模型列表」报 Key 无效或拿到空列表；Codex 里的 GitHub Copilot 模型被当成不支持图片；阿里云 OSS、腾讯云 COS、华为云 OBS 用不了 S3 同步；Skills 目录里有失效链接时整个云同步上传失败；路由模式下 Fable 5.2 被显示成 Fable 5；Copilot 上的 Gemini 模型缓存命中率低；Copilot 上勾了 1M 的 Fable 模型请求失败等问题。

---

### 新增

#### 技能仓库支持 GitLab、Gitea 和 Forgejo

「管理技能仓库」以前只接受 github.com 的地址，现在也能添加 GitLab、Gitea、Forgejo 上的公开仓库（需求见 [#1324](https://github.com/farion1231/cc-switch/issues/1324)、[#4227](https://github.com/farion1231/cc-switch/pull/4227)），包括自建实例和 Codeberg：

- 填 `owner/name` 仍按 GitHub 处理；填其他站点的完整地址时，CC Switch 会先问一次这个站点是 Gitea / Forgejo 还是 GitLab，再按对应的方式下载。自定义端口、GitLab 的多级分组、Gitea 页面上复制的地址都能用。
- 浏览技能、安装、检查更新和「打开文档」链接都会去仓库所在的站点。
- 只支持公开仓库，地址必须是 https。Gitee 暂不支持（它的下载接口需要令牌）。
- 同一个 `owner/name` 只能保留在一个站点上，在另一个站点添加同名仓库会替换原来的。

#### 在会话管理里删除 Antigravity CLI 会话

以前 Antigravity 的会话只能在 agy 里删。现在可以在会话管理里直接删除 Antigravity CLI 的会话，删除时会和 agy 自己一样，把它的会话索引和摘要一并清理，重启 agy 后不会再冒出来。

- 会话正在 agy 里打开时不能删，先在 agy 里关掉它。
- Antigravity IDE 的会话，以及只有索引、没有会话记录的会话，仍然要在 Antigravity 里删除。

#### 发现新版本后立刻开始自动下载

开启「自动下载更新」后，以前要等启动约 1 分钟后的后台检查才开始下载，「关于」页只显示有新版本，看起来像开关没生效。现在启动时一发现新版本就开始下载，「关于」页的新版本提示下会显示「正在后台下载新版本…」或「已下载完毕」。安装确认框的图标、文字和按钮也重新对齐了。

#### WorkBuddy 手动添加的模型可以设置思考强度

预设里的 WorkBuddy 模型早就能在 WorkBuddy 的模型菜单里选思考强度，手动添加或从模型列表选的模型却只有思考开关（见 [#9599](https://github.com/farion1231/cc-switch/issues/9599)）。现在打开思考后，模型详情里可以勾选要提供的「思考强度」，并设置「可以关闭思考」；都不勾时仍只显示思考开关。从模型列表获取的模型也会按 Pi 表单的规则自动填上可用的强度。

#### S3 同步可以清除本机配置

S3 同步设置新增「清除配置」，和 WebDAV 一样：从本机删除保存的区域、存储桶、密钥、端点和远程目录，并停止自动同步，存储桶里已经上传的数据不会删除。

---

### 修复

- **Gemini CLI 的供应商「获取模型列表」报 Key 无效，或者用兼容网关时拿到空列表**（见 [#8546](https://github.com/farion1231/cc-switch/issues/8546)）：以前按 `Authorization: Bearer` 发 AI Studio Key，Google 不认；现在按 Gemini 原生方式获取。上一版修好的是 Claude Code / Claude Desktop 选 Gemini Native 格式的供应商，这次修的是 Gemini CLI 自己的供应商。
- **Codex 里用 GitHub Copilot 时，支持图片的模型被当成只支持文字**（[#8027](https://github.com/farion1231/cc-switch/pull/8027)，见 [#7977](https://github.com/farion1231/cc-switch/issues/7977)）：获取模型列表时会读取 Copilot 声明的图片输入能力。已经添加的 Copilot 供应商，请重新获取模型列表并保存，再完全退出并重启 Codex。
- **阿里云 OSS、腾讯云 COS、华为云 OBS 用不了 S3 同步，被提示 Access Key 错误**（见 [#3996](https://github.com/farion1231/cc-switch/issues/3996)）：这三家的新存储桶拒绝旧的路径式地址，现在会自动改用把存储桶放在域名里的地址。MinIO、R2 等其他服务不变。
- **S3 同步设置里选的服务商，重新打开设置页后没记住**（[#8644](https://github.com/farion1231/cc-switch/pull/8644)）。
- **Skills 目录里有失效的链接时，云同步整个上传失败**（见 [#9615](https://github.com/farion1231/cc-switch/issues/9615)）：失效的符号链接，或 Windows 上打不开的目录联接，以前会让上传整体中止（Windows 上报 `os error 5`），下载时也会在备份现有 Skills 这一步失败。现在跳过这类链接并记录警告。
- **路由模式下上游是 Fable 5.2 时，Claude Code 的 `/model` 仍显示 Fable 5**（见 [#9608](https://github.com/farion1231/cc-switch/issues/9608)）：Fable 5.2 / 5.1 现在写成对应版本的模型 ID，Claude Desktop 同样修正。
- **经 GitHub Copilot 用 Gemini 模型时，长会话的缓存命中率只有约 27%**（见 [#9613](https://github.com/farion1231/cc-switch/issues/9613)）：Claude Code 每一轮都会追加一条系统消息，Copilot 看起来会把它们都挪到请求开头，导致每轮请求的开头都变了。现在只对 Copilot 上的 Gemini 模型，把会话中途的系统消息按原位置作为用户消息发送，开头不再变化。其他供应商和模型不受影响。
- **经 GitHub Copilot 用 Fable 模型并勾选 1M 时，请求报 400**：Copilot 没有 1M 版本的 Claude 模型，现在会退回同版本的普通模型。获取过 Copilot 模型列表后，没有 1M 版本（上下文也不到 1M）的模型不能再勾 1M；已经勾了的会列在提示里，建议取消，因为 Claude Code 仍会按 1M 规划上下文。
- **在设置里改了 Hermes 的配置目录后，供应商没有写进新目录**（[#9567](https://github.com/farion1231/cc-switch/pull/9567)）。
- **MCP 连通性检测或 DeepSeek Harness 登录出过一次内部错误后，要重启 CC Switch 才能再用**（[#9572](https://github.com/farion1231/cc-switch/pull/9572)）。
- **供应商名称、地址或模型名里带 mistral 字样，就会被当成 Mistral 处理思考强度**（[#9573](https://github.com/farion1231/cc-switch/pull/9573)）：现在只认官方地址 `api.mistral.ai`。
- 新增 Qwen4 Max 的价格（[#9612](https://github.com/farion1231/cc-switch/pull/9612)）。

---

### 升级说明

**数据库版本从 26 升到 27**，为技能仓库记录它所在的站点。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。

---

### 致谢

感谢 [@SaladDay](https://github.com/SaladDay)（S3 清除配置、Hermes 配置目录同步、Mistral 识别、锁恢复，以及本版约 45 个 PR 的代码整理：拆分大文件、合并重复逻辑、删除没用的代码和界面文案、补齐前后端一致性测试）、[@paulo-t](https://github.com/paulo-t)（GitLab 技能仓库）、[@EdwinDigital](https://github.com/EdwinDigital)（Copilot 模型图片能力）、[@Dopetaiga](https://github.com/Dopetaiga)（记住 S3 服务商）、[@kilingzhang](https://github.com/kilingzhang)、[@xiaoyx1107](https://github.com/xiaoyx1107)（国内云 S3 地址）、[@yreidev](https://github.com/yreidev)（Qwen4 Max 价格）的贡献。

感谢 [@xzxiaoshan](https://github.com/xzxiaoshan)、[@mercutiojohn](https://github.com/mercutiojohn)、[@axlrose](https://github.com/axlrose)、[@LeenixP](https://github.com/LeenixP)、[@loseheart-dev](https://github.com/loseheart-dev)、[@kebe7jun](https://github.com/kebe7jun)、[@hurleychin](https://github.com/hurleychin) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.33] - 2026-11-15

本版本修复了从第三方供应商切回 Claude 官方后，已经开着的 Claude Code 会话仍把请求发给上一家、要重开会话才恢复的问题。套餐额度查询新增 **Ollama Cloud**；授权中心的 **Antigravity 账号切换**现在也支持 Windows。

另外修复了 Claude Code / Claude Desktop 的供应商选 Gemini Native 格式时获取模型列表总报「API Key 无效或无权限」；部分服务商获取模型列表被 Cloudflare 拦下；Antigravity Orchestrator 仍有部分请求显示未定价；WebDAV 同步在一些 NAS 上完全用不了；WebDAV / S3 上传失败只显示「请求构造失败」；查询 xAI 额度时遇到网络抖动就被要求重新登录；更新 Skill 中途失败把原来的 Skill 删掉等问题。

---

### 新增

#### Ollama Cloud 套餐额度

地址是 `ollama.com` 的供应商现在可以查询 Token Plan 额度（需求见 [#9382](https://github.com/farion1231/cc-switch/issues/9382)）：现行套餐显示本期套餐内额度的剩余比例和重置时间，旧版套餐显示 5 小时和每周两个窗口的剩余比例。单独购买的额度不显示；按量付费的账号没有套餐额度，会说明原因。本机运行的 Ollama（`localhost:11434`）没有套餐，不会被识别。

- 新添加或一键导入的 Ollama Cloud 供应商默认开启额度查询；已有的供应商在卡片上点「配置用量查询」，Token Plan 模板会自动选好，打开「启用用量查询」后保存即可。

#### Windows 上切换 Antigravity 账号

授权中心的 Antigravity 账号切换以前只支持 macOS，现在 Windows 也能用：切换后 agy 读到的是新账号，Antigravity 官方卡可以绑定账号、查看所绑账号的额度，打开终端前也会提示将切换到哪个账号。Linux 暂不支持。

---

### 修复

- **从第三方供应商切回 Claude 官方后，已经开着的 Claude Code 会话仍把请求发给上一家，要重开会话才恢复**（[#9247](https://github.com/farion1231/cc-switch/pull/9247)，见 [#7808](https://github.com/farion1231/cc-switch/issues/7808)、[#3057](https://github.com/farion1231/cc-switch/issues/3057)）：运行中的 Claude Code 只会读入 `settings.json` 里新增和改动的环境变量，被删掉的仍留在会话里。现在切换时先把要删的地址、凭据和模型映射写成空值，开着的会话下一条请求就不再用上一家，约 10 秒后再从文件里删掉。会话启动时就定下的主模型（`ANTHROPIC_MODEL`）不会跟着变：如果上一家设了它，切回后在模型菜单里选一次 Default，或者新开会话。
- **Claude Code / Claude Desktop 的供应商选 Gemini Native 格式时，「获取模型列表」总是报「API Key 无效或无权限」**：现在按 Google 要求的方式传 Key。经路由的实际请求本来就正常，只有获取模型列表受影响。另外，Pi、Oh My Pi、Kimi Code 选 Google 接口的供应商，获取模型列表以前最多只列出 50 个，现在能列全。
- **获取模型列表时，部分放在 Cloudflare 后面的服务商直接拒绝，被误报为「API Key 无效或无权限」**（[#7429](https://github.com/farion1231/cc-switch/pull/7429)，见 [#7427](https://github.com/farion1231/cc-switch/issues/7427)）：请求现在默认带上 User-Agent；供应商或请求头里设了 User-Agent 的，仍以设置的为准。
- **Antigravity 选 Orchestrator 时，仍有部分请求显示未定价**（[#9542](https://github.com/farion1231/cc-switch/pull/9542)，见 [#9493](https://github.com/farion1231/cc-switch/issues/9493)）：显示为「Gemini 4 Hydrogen (Orchestrator)」的步骤按 Gemini 4 Hydrogen 的价格计价，近 30 天内的历史也会补上费用。自定义价格仍然优先。
- **WebDAV 同步在部分 NAS 上完全用不了，测试连接、上传、下载都失败**（[#5623](https://github.com/farion1231/cc-switch/pull/5623)，见 [#5621](https://github.com/farion1231/cc-switch/issues/5621)）：这些 NAS 在共享文件夹已存在时仍对「建目录」回 400，以前会直接中止，现在会再查一次目录是否存在。
- **WebDAV / S3 上传被服务器中途断开时，只显示「请求构造失败」**（见 [#9559](https://github.com/farion1231/cc-switch/issues/9559)）：现在分清是请求没构造出来还是发送时失败，并附上具体原因，方便判断是网络、TLS 还是服务器的问题。地址里的密码和签名参数不会出现在报错里。
- **S3 自动同步在关掉之后仍可能再上传一次**（[#9528](https://github.com/farion1231/cc-switch/pull/9528)）：另一次同步进行中时排队的自动上传，现在开始前会重新读取设置，期间关掉了自动同步或 S3 同步就不再上传。WebDAV 本来就是这样。
- **查询 xAI 账号额度时，遇到网络抖动或 xAI 服务出错就提示需要重新登录**（[#9526](https://github.com/farion1231/cc-switch/pull/9526)，见 [#9522](https://github.com/farion1231/cc-switch/issues/9522)）：只有登录真的失效才这样提示，临时错误照常报错并保留上次查到的额度，下次查询再试。
- **一个非默认的 xAI 账号过期后，授权中心里选好的默认账号被换成了别的账号**（[#9548](https://github.com/farion1231/cc-switch/pull/9548)，见 [#9543](https://github.com/farion1231/cc-switch/issues/9543)）。
- **更新 Skill 时如果复制到一半失败，原来的 Skill 被删掉，列表里却仍显示已安装**（见 [#9521](https://github.com/farion1231/cc-switch/issues/9521)）：现在新版本完整复制好之后才替换，失败时保留原来的版本。
- **Codex 经路由转成 Chat 格式时，工具定义里的 `required: null` 被要求严格的上游拒绝**（[#7023](https://github.com/farion1231/cc-switch/pull/7023)，见 [#7019](https://github.com/farion1231/cc-switch/issues/7019)）。
- **macOS / Linux 上 shell 配置文件的路径里带冒号时，「检测到系统环境变量冲突」删除或恢复变量会失败**（[#7170](https://github.com/farion1231/cc-switch/pull/7170)，见 [#7169](https://github.com/farion1231/cc-switch/issues/7169)）。
- **PIPELLM、AICodeWith、E-FlowCode 的 Pi 预设在模型选择里显示成旧模型名**（[#9514](https://github.com/farion1231/cc-switch/pull/9514)）：比如 Claude Opus 5.5 显示成 claude-opus-5，实际请求的是新模型。用这几个预设生成的 DeepSeek Harness、Copilot CLI、Oh My Pi、MiniMax Code、Kimi Code 预设一起修正；已经添加的供应商保留原来保存的名字。
- **地址形如 `api.commandcode.ai/providers` 的供应商被当成 Command Code 套餐查询额度**（[#9518](https://github.com/farion1231/cc-switch/pull/9518)）。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（切回 Claude 官方后开着的会话跟着切换，以及语言列表集中管理）、[@ziyangxiami](https://github.com/ziyangxiami)（Hydrogen Orchestrator 计价）、[@SailingLoong](https://github.com/SailingLoong)（获取模型列表的 User-Agent）、[@stofancy](https://github.com/stofancy)（WebDAV 兼容 NAS）、[@HaiYangBG1](https://github.com/HaiYangBG1)（xAI 账号的两处修复、Skill 更新失败时保留原版本）、[@GalaxyKW](https://github.com/GalaxyKW)（Codex 工具定义的 `required`）、[@cuishuang](https://github.com/cuishuang)（环境变量路径里的冒号）、[@SaladDay](https://github.com/SaladDay)（Pi 预设模型名、Command Code 地址识别、S3 自动同步，以及 WebDAV 与 S3 同步代码合并、语言列表集中管理、前后端常量比对等内部整理）的贡献。

感谢 [@Lawgk](https://github.com/Lawgk)、[@eDramas](https://github.com/eDramas)、[@xinluke](https://github.com/xinluke)、[@JImmyHui2017](https://github.com/JImmyHui2017)、[@liuxixiang11](https://github.com/liuxixiang11)、[@WindowsXP-PLUS](https://github.com/WindowsXP-PLUS) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.32] - 2026-11-14

本版本新增**后台自动下载更新**：在「设置 → 关于」打开「自动下载更新」后，新版本会在后台下载并校验好，右下角弹出提示问你是否安装，不会未经确认就重启。「设置 → 网络」新增 **IP 检测**，可以查看 CC Switch 经全局代理、临时代理或当前网络访问时的出口 IP 和所在地区。

另外修复了 Codex 经路由换供应商续接旧会话后，上游先回 200 再报「无法解密」导致整轮报废；Codex 经路由或聚合接 Mistral AI 时请求报 422；CC Switch 内部某个操作崩溃一次后，托盘变空、切不了供应商，直到重启；用 mise 装的工具在「应用」页显示两条安装记录等问题。

---

### 新增

#### 后台自动下载更新

「设置 → 关于」新增「自动下载更新」开关，默认关闭，每台设备单独设置。

- 打开后，CC Switch 启动一分钟后检查一次，之后每六小时检查一次，有新版本就在后台下载并校验。
- 下载好后，主界面右下角会问你是否安装。安装会重启 CC Switch，正在经本地路由的请求会中断，所以一定要你点「安装并重启」才会进行；路由开着时提示里会写明这一点。
- 点「稍后」只是不再为这个版本弹提示，设置里的红点、「关于」页的按钮，以及托盘菜单和快捷面板里新增的「重启并更新到 vX」仍然可以安装。
- 便携版和 Linux 的 deb / rpm 安装包不能自动安装，开关会置灰并说明原因。

#### IP 检测

「设置 → 网络」在全局代理下方新增 IP 检测（[#9449](https://github.com/farion1231/cc-switch/pull/9449)，需求见 [#9448](https://github.com/farion1231/cc-switch/issues/9448)）：选已保存的全局代理或填一个临时代理（只用于这次检测，不保存），点「检测 IP」后会显示出口 IP、两个检测服务的结果是否一致，以及国家或地区、城市、运营商等信息。没设全局代理时，按系统代理或直连检测；指定了代理时，代理连不上不会改用直连。

- 只在点击后运行，会访问 icanhazip.com、ipify.org，并把测得的 IP 发给 ipwho.is 查询位置。
- 测的是 CC Switch 自己经这条线路的出口，不一定等于 Claude Code、Codex 等客户端的出口。

#### 其他

- **GitHub Copilot 反代供应商卡片显示绑定的 GitHub 账号**（[#9228](https://github.com/farion1231/cc-switch/pull/9228)，需求见 [#9480](https://github.com/farion1231/cc-switch/issues/9480)）：以前只显示 GitHub Copilot 的官网地址，多个账号时分不清。没绑定时显示授权中心的默认账号，填了备注时备注优先。

---

### 修复

- **Codex 经路由换供应商续接旧会话时，上游先回 200、再报「Encrypted function output content could not be decrypted or decoded」，Codex 重连五次后这一轮报废**（[#9476](https://github.com/farion1231/cc-switch/issues/9476)）：请求里带着上一家生成的思考记录或加密内容时，CC Switch 会先等上游开始输出再交给 Codex，这时被拒就去掉这些内容后在同一家自动重试一次，会话可以继续。不带这类内容的请求照常直接流式返回。
- **Codex 经路由或聚合接 Mistral AI 时，请求报 422 `extra_forbidden`**（[#9507](https://github.com/farion1231/cc-switch/issues/9507)）：Codex 带的 Responses 专用字段、为 Mistral 上的 DeepSeek / GLM 模型自动加的思考参数，以及用过工具之后每轮都带的 `reasoning_content`，发往 `api.mistral.ai` 时都会去掉。其他上游不受影响。
- **CC Switch 内部某个操作崩溃一次后，托盘菜单变空、切不了供应商，退出时也恢复不了直连，只能重启**（[#9472](https://github.com/farion1231/cc-switch/pull/9472)、[#9483](https://github.com/farion1231/cc-switch/pull/9483)，见 [#8058](https://github.com/farion1231/cc-switch/issues/8058)）：数据库、设置、配置文件写入、MCP、提示词、价格、备份等操作现在都能在崩溃后恢复，崩溃时没写完的改动会回滚。
- **经 GitHub Copilot 用 Claude Code / Claude Desktop 时，Grok 这类在 Copilot 里只支持 Responses 接口的模型报「not accessible via the /chat/completions endpoint」**（[#6954](https://github.com/farion1231/cc-switch/issues/6954)、[#9473](https://github.com/farion1231/cc-switch/pull/9473)）：这类模型现在改走 Responses 接口，两种接口都支持的模型不变。
- **Antigravity 选 Orchestrator 时，用量全部记在一个虚拟模型名下、费用为 0**（[#9493](https://github.com/farion1231/cc-switch/issues/9493)、[#9494](https://github.com/farion1231/cc-switch/pull/9494)）：现在按每一步实际使用的模型计价，并新增 Gemini 4 Hydrogen 的价格。已导入的 Antigravity 历史会重新解析一次，补上费用。
- **开启「统一 Codex 会话历史」或迁移历史后，几个月前的会话在 `codex resume` 里排到了最前面**（[#3866](https://github.com/farion1231/cc-switch/issues/3866)、[#9471](https://github.com/farion1231/cc-switch/pull/9471)）：改写普通 `.jsonl` 会话文件时会保留原来的修改时间，压缩过的文件本来就会保留。已经被改乱的修改时间不会恢复。
- **在 Hermes 里删掉的供应商，CC Switch 里删除按钮一直是灰的**（[#4816](https://github.com/farion1231/cc-switch/issues/4816)、[#9470](https://github.com/farion1231/cc-switch/pull/9470)）：Hermes 里已经没有的供应商现在可以编辑和删除；读不到 Hermes 配置时仍然锁定。
- **从预设新增 OpenClaw 供应商时，`/model` 里列的是预设自带的模型，不是表单里最后保存的**（[#9474](https://github.com/farion1231/cc-switch/pull/9474)，见 [#6729](https://github.com/farion1231/cc-switch/issues/6729)）：在表单里删掉的模型不会再出现，新加的模型也能选；不改动预设直接保存时，会登记预设的全部模型。编辑已有供应商时还不会同步，#6729 仍在跟进。
- **用 mise 安装的工具，「应用」页显示两条安装记录（mise 用 Homebrew 安装时其中一条标成 homebrew）**（[#9515](https://github.com/farion1231/cc-switch/issues/9515)）：mise 的 shim 现在算作它实际指向的那个安装。
- **窗口较矮时，「打开终端」对话框的确认按钮被挤出屏幕，点不到**（[#9478](https://github.com/farion1231/cc-switch/issues/9478)）：对话框内容可以单独滚动，按钮固定在底部；在「附加参数（可选）」输入框里按回车也可以直接打开终端。
- **用量页的汇率状态缺句号，和后面的说明连在一起**（[#9436](https://github.com/farion1231/cc-switch/pull/9436)）。

---

### 致谢

感谢 [@khazic](https://github.com/khazic)（IP 检测）、[@SaladDay](https://github.com/SaladDay)（数据库锁崩溃后恢复、Copilot 只支持 Responses 的模型、Codex 会话修改时间、Hermes 已删供应商、OpenClaw 模型登记，以及应用能力表、托管账号判定、预设模型列表去重和清理无用代码等内部整理）、[@YUZHEthefool](https://github.com/YUZHEthefool)（设置与配置锁崩溃后恢复）、[@Yanxcyan](https://github.com/Yanxcyan)（数据库锁恢复的最初方案）、[@ziyangxiami](https://github.com/ziyangxiami)、[@lyfuci](https://github.com/lyfuci)（Antigravity Orchestrator 计价）、[@allenxu09](https://github.com/allenxu09)（Antigravity Orchestrator 计价、配置锁崩溃后恢复）、[@anysdk2023](https://github.com/anysdk2023)（Copilot 卡片显示账号）、[@jantodec](https://github.com/jantodec)（Codex 接 Mistral 的 422）、[@minimote](https://github.com/minimote)（汇率状态句号）、[@1clipse](https://github.com/1clipse)（用量图表数字格式）的贡献。

感谢 [@JinLin-Yu](https://github.com/JinLin-Yu)、[@Swcmb](https://github.com/Swcmb)、[@w-up](https://github.com/w-up)、[@CWY963725470](https://github.com/CWY963725470)、[@mangohl](https://github.com/mangohl)、[@h0pely](https://github.com/h0pely)、[@xiaoqiu5307-max](https://github.com/xiaoqiu5307-max)、[@hueifeng](https://github.com/hueifeng) 报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.31] - 2026-11-12

本版本新增受管应用**腾讯 WorkBuddy**：自定义模型写进 WorkBuddy 自己的模型配置，在 WorkBuddy 里直接就能选；还能在多个 WorkBuddy 账号之间切换，切换前先看到每个号的套餐、剩余积分和到期时间。界面新增**德语**，README 也有了全部八种界面语言的版本。

另外修复了 Claude Code 经路由连 OpenAI Responses 格式的中转时，会话被同一个中转分到不同 Azure 资源后每一轮都报 400、再也继续不了；经路由连 Gemini Native 格式上游时，并行工具调用报 400、缓存命中率很低；macOS 托盘悬停提示一直挂在屏幕上；Codex 续接的旧对话用量从不导入等问题。

---

### 新增

#### WorkBuddy

腾讯 WorkBuddy 成为新的受管应用（[#8757](https://github.com/farion1231/cc-switch/pull/8757)，需求见 [#4802](https://github.com/farion1231/cc-switch/issues/4802)、[#5802](https://github.com/farion1231/cc-switch/issues/5802)、[#7419](https://github.com/farion1231/cc-switch/issues/7419)、[#7076](https://github.com/farion1231/cc-switch/issues/7076)）。和 OpenCode 一样是多个供应商同时生效：

- **自定义模型**：点「添加」后，供应商的模型写进 WorkBuddy 自己的 `models.json`，在 WorkBuddy 的模型选择里显示为「名称:模型 ID」，名称留空时用「厂商标签」。WorkBuddy 里自己添加的模型原样保留。WorkBuddy 的自定义模型只支持 OpenAI Chat Completions 格式。
  - 预设里的模型在 WorkBuddy 的模型选择里可以选思考强度（例如 Kimi K3.1 Pro 的 low / high / max）。
  - WorkBuddy 暂时不支持同一个模型 ID 出现两次。选预设时会跳过已被别的卡片用掉的模型并说明是哪张卡；手动填了重复的模型 ID 会标出来，不能保存。
- **官方账号**：在 WorkBuddy 里登录过的账号会自动收录到「授权中心」，显示昵称、套餐、剩余积分和积分到期时间（三天内到期标橙）。切换账号有两个入口：添加绑定了这个账号的「WorkBuddy 官方登录」卡片，或者在授权中心这个账号的菜单里点「切换 WorkBuddy 到这个账号」。
  - **切换前要先完全退出 WorkBuddy**（包括菜单栏 / 托盘），否则它会把当前登录写回去。
  - 「登录另一个账号」只在本机让 WorkBuddy 停在登录页，不会在服务端登出当前账号，已收录的账号仍然可以切回去。
  - 套餐和积分要在 WorkBuddy 正在运行、并且登录着这个账号时才能查到，查到后会缓存显示。
- **MCP、Skills、提示词**：同步到 WorkBuddy 的 `mcp.json`、Skills 目录和全局提示词 `CODEBUDDY.md`。WorkBuddy 连接器管理的 MCP 条目不会被改动。
- **会话管理和用量统计**：列出 WorkBuddy 会话，从会话日志导入用量。会话不能在终端里恢复。

#### 德语界面，README 八种语言

- **德语**：首次启动按系统语言自动选择，托盘菜单和快捷面板也已翻译。隐私过滤器的占位符在德语界面下和韩语、俄语一样暂用英文。
- README 新增繁体中文、韩语、土耳其语和俄语版本，和界面的八种语言一一对应。

#### 其他

- **Skills 页面右上角的「⋯」菜单里直接有「立即重新同步」**（[#9417](https://github.com/farion1231/cc-switch/issues/9417)）：不用再进「存储与同步」里找。
- **会话管理「按项目」分组时，Codex 桌面版不属于任何项目的对话归到一组「Codex 聊天」**（[#9415](https://github.com/farion1231/cc-switch/issues/9415)）：不再每个对话各占一组。
- **请求日志的状态码筛选新增 403、404、502、503、504、520、529**（[#9425](https://github.com/farion1231/cc-switch/issues/9425)）。

---

### 变更

- **隐私过滤器改在请求发出前的最后一步过滤**（[#9460](https://github.com/farion1231/cc-switch/pull/9460)）：以前在请求刚进入路由时过滤，故障转移重试、CC Switch 自己生成的压缩摘要等后来加进请求的内容不会被处理。现在每一次发往上游前都会过滤，覆盖更全；工具的说明文字不处理。检测也更快，结果和以前一致。
- **Codex 用量导入更快**（[#9400](https://github.com/farion1231/cc-switch/pull/9400)）：读取 Codex 会话日志时少做重复的解析和内存分配。

---

### 修复

- **Claude Code / Claude Desktop 经路由连 OpenAI Responses 格式的中转时，偶尔报 400「The requested item was created under a different Azure OpenAI resource」，之后同一会话每一轮都报错**（[#9424](https://github.com/farion1231/cc-switch/issues/9424)）。中转把同一个会话分到了不同的 Azure OpenAI 资源，会话历史里带着另一个资源生成的思考记录；会话中途换供应商也会报类似的 `invalid_encrypted_content`。现在上游这样拒绝时，会去掉这些思考记录后自动重试一次，会话可以继续。正常的请求不受影响。
- **Claude Code 经路由连 Gemini Native 格式上游时，并行工具调用后报 400「number of function response parts」**（[#9453](https://github.com/farion1231/cc-switch/issues/9453)）：分散在几条消息里的工具结果现在会合并到一起再发出。
- **Claude Code 经路由连 Gemini Native 格式上游时，长会话缓存命中率只有两成左右**（[#9450](https://github.com/farion1231/cc-switch/issues/9450)）：Claude Code 每一轮都会追加一条剩余 Token 提示，以前被挪到整段历史的最前面，导致每一轮的开头都不一样。现在留在原来的位置，前面的历史每一轮保持不变，可以命中缓存。
- **Claude Code 经路由连 Gemini Native 格式上游时，流式请求记录的用量偏少，缓存读取常常记成 0**（[#9464](https://github.com/farion1231/cc-switch/issues/9464)）。
- **macOS 上托盘图标的「CC Switch」悬停提示一直挂在屏幕上，只能退出应用**（[#9445](https://github.com/farion1231/cc-switch/issues/9445)、[#9329](https://github.com/farion1231/cc-switch/issues/9329)、[#9446](https://github.com/farion1231/cc-switch/pull/9446)）：macOS 上不再显示这个提示，出问题时图标上的圆点和快捷面板照常提醒。
- **macOS 上其他应用全屏时，点菜单栏图标弹不出快捷面板**（[#9331](https://github.com/farion1231/cc-switch/issues/9331)）。
- **Claude Code 路由模式下，供应商里设置的 `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` 写不进 `settings.json`**（[#9451](https://github.com/farion1231/cc-switch/issues/9451)、[#9455](https://github.com/farion1231/cc-switch/pull/9455)）：现在和供应商的其他专属设置一样随供应商写入，你自己在全局设置的值也不会被切换清掉。
- **Codex 续接已结束的旧对话后，新产生的用量一直没有导入**（[#9420](https://github.com/farion1231/cc-switch/issues/9420)）。
- **Codex 直连第三方供应商时，关掉「非接管切换时保留官方登录」不会立即生效，要切回官方卡再切回来**（[#9367](https://github.com/farion1231/cc-switch/issues/9367)）：现在改完设置就会重写当前供应商的配置。
- **Codex 第三方供应商里与官方同名的 GPT 模型，模型选择里显示的不是你设置的显示名**（[#9380](https://github.com/farion1231/cc-switch/issues/9380)）。
- **macOS 上卸载 Claude Desktop 后，「应用」页仍把它列为已安装**（[#9383](https://github.com/farion1231/cc-switch/issues/9383)）：现在只认 `Claude.app`，残留的数据目录不再算。
- **Linux KDE Wayland 上复制按钮提示成功，但剪贴板是空的或还是旧内容**（[#9384](https://github.com/farion1231/cc-switch/issues/9384)）。
- **Copilot CLI 官方卡的账号下拉里，不绑定账号的选项写着「使用默认账号」，实际用的是 Copilot CLI 自己的 GitHub 登录**（[#9408](https://github.com/farion1231/cc-switch/issues/9408)）：现在写成「跟随 Copilot CLI 自己的登录」。
- **DeepSeek Harness 手动添加的模型没法设置兼容选项**（[#9330](https://github.com/farion1231/cc-switch/issues/9330)）：现在也显示兼容性编辑器，可以为百炼兼容模式这类不接受 `developer` 角色的接口关掉这个角色。
- **启用 Skill 时提示符号链接创建失败，看不出具体原因**（[#9439](https://github.com/farion1231/cc-switch/issues/9439)）：报错里现在带上系统给出的错误码（例如 Windows 的 `os error 5`），方便判断是权限问题还是别的原因。
- **侧栏底部的「应用」和「设置」，德语、土耳其语、俄语界面下文字被截断**。

---

### 升级说明

**数据库版本从 25 升到 26**，为 MCP 和 Skills 增加 WorkBuddy 的开关。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。

---

### 致谢

感谢 [@Owlbay](https://github.com/Owlbay)（WorkBuddy）、[@allenxu09](https://github.com/allenxu09)（隐私过滤器改在出口过滤、Codex 用量导入提速）、[@jinyule](https://github.com/jinyule)（macOS 托盘悬停提示）、[@zhjyz2](https://github.com/zhjyz2)（`CLAUDE_CODE_SUBAGENT_MODEL_FORCE`）的贡献。

感谢 [@CookieCN](https://github.com/CookieCN)、[@yanglei9491-hue](https://github.com/yanglei9491-hue)、[@pankejia2000](https://github.com/pankejia2000)、[@wengdongyang](https://github.com/wengdongyang)、[@cooper1x](https://github.com/cooper1x)、[@lemonight](https://github.com/lemonight)、[@qmy-it](https://github.com/qmy-it)、[@SunflowerNocturne](https://github.com/SunflowerNocturne)、[@WuFan-sl](https://github.com/WuFan-sl)、[@Ax-For](https://github.com/Ax-For)、[@2489055825](https://github.com/2489055825)、[@njwangcn](https://github.com/njwangcn)、[@hjingsuper](https://github.com/hjingsuper)、[@IT-coder-Yy](https://github.com/IT-coder-Yy)、[@hqing8156-prog](https://github.com/hqing8156-prog)、[@CrazyFigure](https://github.com/CrazyFigure)、[@declandragon](https://github.com/declandragon)、[@zhengzp2019](https://github.com/zhengzp2019)、[@TOBYmiz](https://github.com/TOBYmiz)、[@JiangHe12](https://github.com/JiangHe12) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.30] - 2026-11-11

本版本新增**隐私过滤器**：在路由和聚合模式下，本地路由转发请求前可以把用户输入和系统提示里的个人信息和密钥替换成占位符，不让它们发到上游。默认关闭，开关在「设置 → 数据」。

另外修复了 Codex 经路由连第三方原生 Responses 上游时，请求带上只有 OpenAI 认的字段被整条拒绝（报 400）；工具调用参数里出现重复的键后，Codex 对话每一轮都报 400；Windows 上主窗口打开在任务栏下面、按钮点不到；Antigravity 免费账号查额度报 403、锁区账号看不出原因；Antigravity 用量同步每分钟重读全部会话占满 CPU 等问题。

---

### 新增

#### 隐私过滤器

开启后，本地路由在转发请求前，会把用户输入和系统提示中的个人信息和密钥替换为 `[邮箱]`、`[密钥]` 这样的占位符（[#8951](https://github.com/farion1231/cc-switch/pull/8951)）。开关在「设置 → 数据 → 隐私过滤器」，默认关闭。

- **会替换什么**：邮箱、中国大陆手机号、身份证号、银行卡号、IPv4 地址（127.0.0.1 这类回环地址除外），以及 API Key、Token、私钥、「密码是…」「api_key=…」这类口令。
- **不会动什么**：模型回复、思考内容、工具调用参数和图片。
- **工具结果**（文件内容、命令输出等）默认不处理，可以用「同时过滤工具结果」子开关打开。打开后模型只能看到占位符，改文件时可能因为对不上原文而失败，整文件重写时占位符可能被写回你的文件，请确认能接受再开。
- 只在路由和聚合模式下生效。直连模式下请求不经过 CC Switch，不会被过滤。
- 完全在本机按规则匹配，不调用任何模型；替换不可逆，占位符跟随界面语言（韩语、俄语界面暂用英文占位符）。规则移植自 [packyme/privacy-filter](https://github.com/packyme/privacy-filter)。

#### 新模型价格

- 内置 Claude Fable 5.2（[#9426](https://github.com/farion1231/cc-switch/pull/9426)）和 Gemini 4 Carbon（[#9421](https://github.com/farion1231/cc-switch/pull/9421)，按截至 11 月 30 日的介绍价）的价格，用量统计里不再显示「未定价」。已经自己填过价格的不会被覆盖。

---

### 变更

- **打开供应商编辑页更快**（[#9357](https://github.com/farion1231/cc-switch/pull/9357)）：以前重启后第一次点编辑要等 1~2 秒，供应商多时打开、关闭编辑页也会卡一下，在名称框打字也不够跟手。现在启动后会在空闲时预先加载编辑页，打开、关闭和输入都不再拖慢整个列表。
- **Codex OAuth 卡片显示账号**（[#9300](https://github.com/farion1231/cc-switch/pull/9300)）：Claude Code 和 Claude Desktop 里的 Codex OAuth 供应商卡片，副标题从 ChatGPT 价格页网址改为「账号 · 套餐」，和其他官方账号卡片一致。
- **Copilot 官方登录卡片并入「已添加」**：不再单独占一组，排在已添加供应商的第一个。
- **手动改过 `SKILL.md` 后，Skills 页面的名称和描述会更新**（[#9316](https://github.com/farion1231/cc-switch/pull/9316)，相关 [#7848](https://github.com/farion1231/cc-switch/issues/7848)）：在后台检查，不再在打开 Skills 页面、切换开关时扫描全部技能目录。

---

### 修复

- **Codex 经路由连第三方原生 Responses 上游时，请求被整条拒绝，报 400**（[#9042](https://github.com/farion1231/cc-switch/issues/9042)、[#9077](https://github.com/farion1231/cc-switch/pull/9077)）。v4.0.28 起，有 ChatGPT 登录时第三方路由也写成 Codex 内置的 `openai`，Codex 因此会带上只有 OpenAI 自己认的字段，LM Studio、LiteLLM 和部分中转这类校验严格的上游会拒绝整个请求。现在发往第三方时按 Codex 自己对非 OpenAI 上游的处理把这些字段都去掉；官方卡和授权中心的 ChatGPT 账号不受影响。
- **工具调用参数里出现重复的键后，Codex 对话每一轮都报 400，再也继续不了**（[#9339](https://github.com/farion1231/cc-switch/issues/9339)、[#9341](https://github.com/farion1231/cc-switch/pull/9341)）。模型偶尔会在一次工具调用里把同一个参数写两遍，Codex 每一轮都会把历史原样再发一遍，校验严格的上游就一直拒绝。现在发往第三方原生 Responses 上游前，重复的键只保留最后一个；官方不受影响。
- **Windows 上主窗口打开时被任务栏挡住下半截，更新弹窗的按钮点不到，重启也一样**（[#9206](https://github.com/farion1231/cc-switch/issues/9206)、[#9336](https://github.com/farion1231/cc-switch/pull/9336)）。现在启动时会把窗口挪回屏幕可用区域内，太大就缩小；macOS 上被程序坞挡住同理。
- **Antigravity 免费账号查额度报「403 You do not have a valid license of this product」；锁区账号在授权中心照常显示额度，看不出为什么登录不了**（[#9413](https://github.com/farion1231/cc-switch/issues/9413)、[#9414](https://github.com/farion1231/cc-switch/pull/9414)）。现在查额度的方式与 `agy` 一致；Google 判定账号不可用（例如地区不支持）时，显示 Google 给出的原因。
- **`agy` 升级到 1.5 后，授权中心认不出正在用的 Antigravity 账号；切换账号后，没绑定账号的 Antigravity 官方卡片显示的还是上一个号的额度**（[#9318](https://github.com/farion1231/cc-switch/issues/9318)、[#9320](https://github.com/farion1231/cc-switch/pull/9320)）。
- **Antigravity 会话多时，CC Switch 在后台持续占满一个 CPU 核、大量读盘**（[#9346](https://github.com/farion1231/cc-switch/pull/9346)）。以前每分钟把所有会话记录完整读两遍，现在没变化的会话直接跳过。
- **经路由使用 Gemini 时，流式请求的用量记成请求里的模型名，不是实际回答的模型；Vertex AI 形式的上游成功请求在用量统计里没有记录**（[#7738](https://github.com/farion1231/cc-switch/issues/7738)、[#7740](https://github.com/farion1231/cc-switch/pull/7740)）。
- **Copilot 自带 Key 的供应商，填了「上下文窗口」和「最大输出 Token」、没填「最大输入 Token」的模型，输入仍被限制在 128K**：现在按「上下文窗口 − 最大输出 Token」写入最大输入，自己填过的值不变。
- **Windows 上没装 Copilot CLI、但装了 VS Code 时，Copilot CLI 显示为「已安装·无法运行」**：VS Code 自带的 Copilot 占位程序不再被当成 Copilot CLI，现在正确显示为未安装。
- **macOS 和 Linux 上升级后弹出的更新摘要被压扁，只露出一行**（[#9401](https://github.com/farion1231/cc-switch/pull/9401)）。
- **OpenCode 的 Oh My OpenCode Slim 表单所有按钮点了都没反应**（[#2067](https://github.com/farion1231/cc-switch/issues/2067)、[#3905](https://github.com/farion1231/cc-switch/pull/3905)）。
- **v3.7.0~v3.8.0 发布说明底部的 README / CHANGELOG 链接打不开**（[#7744](https://github.com/farion1231/cc-switch/issues/7744)、[#7750](https://github.com/farion1231/cc-switch/pull/7750)）。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（隐私过滤器、供应商编辑页提速）、[@allenxu09](https://github.com/allenxu09)（隐私过滤器、Codex OAuth 卡片显示账号、更新摘要被压扁）、[@yukitakasama](https://github.com/yukitakasama)（Codex 只给 OpenAI 的字段）、[@mo2g](https://github.com/mo2g)（工具参数里的重复键）、[@HEOJUNFO](https://github.com/HEOJUNFO)（窗口被任务栏挡住）、[@jimpablo](https://github.com/jimpablo)（Antigravity 额度、锁区提示与 agy 1.5 登录）、[@wandugu](https://github.com/wandugu)（Antigravity 用量同步）、[@SailingLoong](https://github.com/SailingLoong)（Gemini 用量）、[@wyr-zal](https://github.com/wyr-zal)（Skills 元数据刷新）、[@inscripoem](https://github.com/inscripoem)（OMO Slim 表单）、[@DawnChase](https://github.com/DawnChase)（Claude Fable 5.2 价格）、[@Quiyyy](https://github.com/Quiyyy)（Gemini 4 Carbon 价格）、[@Chunai-Bboy](https://github.com/Chunai-Bboy)（旧版发布说明链接）、[@merlinyan05](https://github.com/merlinyan05)（贡献指南）的贡献。

感谢 [@iSanae233](https://github.com/iSanae233)、[@Shanorino](https://github.com/Shanorino)、[@jiuyuan917](https://github.com/jiuyuan917)、[@wshiqyuan](https://github.com/wshiqyuan)、[@yuanyuan2233](https://github.com/yuanyuan2233)、[@bsbofmusic](https://github.com/bsbofmusic)、[@roli-lpci](https://github.com/roli-lpci) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.29] - 2026-11-10

本版本新增受管应用 **GitHub Copilot CLI**：自带 Key 的供应商会写进 Copilot 自己的 `providers.json`，在 `copilot` 里用 `/model` 就能和官方模型一起选，不用经过 CC Switch。界面新增韩语和俄语，七种语言从此同步维护，不再有缺的地方显示英文。

另外修复了 Windows 上 Codex 桌面版在 WSL 里运行 Codex 时，用第三方供应商启动就报错；Codex 新对话经路由连第三方原生 Responses 上游报 400；Codex 经路由连 Anthropic 格式上游时，长回答被 8192 的输出上限截断；Codex 官方卡在路由模式下拿不到账号自己的模型列表等问题。

---

### 新增

#### GitHub Copilot CLI

GitHub Copilot CLI（`copilot`）成为新的受管应用（[#8753](https://github.com/farion1231/cc-switch/pull/8753)，需求见 [#5768](https://github.com/farion1231/cc-switch/issues/5768)）。供应商卡片分两种：

- **官方登录**：用 Copilot CLI 自己的 GitHub 登录，不写任何文件。「打开终端」以卡片上的模型和推理强度启动 `copilot`；卡片绑定了授权中心的 GitHub 账号时，用这个账号启动。卡片上显示该账号的 Copilot 额度。
- **自带 Key 的供应商**：点「添加」后写进 Copilot 自己的 `providers.json`（`$COPILOT_HOME/providers.json`）。之后在本机任何地方启动 `copilot`，都能在 `/model` 里和官方模型并列选到「卡片标识/模型」，请求直接发给供应商，不经过 CC Switch 的路由。不登录 GitHub 也能用。
  - CC Switch 只改这一家自己的条目，文件里的其他条目（Copilot 自己也会写这个文件）和顺序原样保留。`providers.json` 写坏了 Copilot 会起不来，所以写入前会按 Copilot 的规则把整份文件校验一遍，例如模型的最大输出不能占满整个上下文窗口。
  - Copilot 当前默认模型所在的那一家标为默认，不能移除或删除。要换，先在 `copilot` 里用 `/model` 换成别家的模型。
  - 卡片上的终端按钮要添加之后才能用，启动时直接选中这张卡的第一个模型。
  - 预设沿用 Pi 的供应商预设。

此外还支持：

- **MCP、Skills、提示词**：同步到 Copilot 的 `mcp-config.json`、Skills 目录和指令文件。
- **会话管理**：列出 Copilot 会话，可以在终端里恢复。
- **用量统计**：从 Copilot 的会话日志导入用量；自带 Key 的供应商按会话里选中的卡片记账。
- **一键导入链接**：可以导入 Copilot 供应商，认得 `providers.json` 写法，支持 `bearerToken`，链接里的模型 ID 全部保留。

#### 韩语、俄语界面，七种语言同步维护

- **韩语**（[#8794](https://github.com/farion1231/cc-switch/pull/8794)，需求见 [#2704](https://github.com/farion1231/cc-switch/issues/2704)）和**俄语**（[#7788](https://github.com/farion1231/cc-switch/pull/7788)，需求见 [#6010](https://github.com/farion1231/cc-switch/issues/6010)）：首次启动按系统语言自动选择，托盘菜单和快捷面板也已翻译。用量统计的币种新增韩元（KRW），支持自动获取汇率。
- 土耳其语、韩语、俄语不再是「社区翻译、缺的地方显示英文」：界面上的每一句话，中文简体、中文繁体、English、日本語、한국어、Türkçe、Русский 七种语言都有，之后新增和修改文案也会七种语言一起改。
- 升级后弹出的更新摘要暂时只有中文简体、中文繁体、英文和日文，其他语言显示英文。

---

### 变更

- **Copilot 获取模型列表为空时说明原因**（[#5500](https://github.com/farion1231/cc-switch/issues/5500)）：Copilot Free 账号能拿到模型，但没有一个可以在模型选择器里用，以前只提示没有找到模型。现在会提示这个账号可能没有开通 Copilot Pro；Claude Code 和 Claude Desktop 的表单还会提示可以手动填写 `gpt-4.1` 或 `gpt-4o`。账号有模型、但都不支持当前选择的上游格式时，Codex 表单会单独说明。

---

### 修复

- **Windows 上 Codex 桌面版在 WSL 里运行 Codex 时，用第三方供应商一启动就报「No such file or directory (os error 2)」**（[#9375](https://github.com/farion1231/cc-switch/issues/9375)）。v4.0.27 起，CC Switch 在 `config.toml` 里把模型目录文件写成 Windows 绝对路径，WSL 里的 Codex 读不懂这个路径，直连、路由、聚合三种模式都受影响。现在在 Windows 上、Codex 桌面版开启了在 WSL 中运行 Codex 时，改回只写文件名，下次写入时自动改正。
- **Codex 新对话经路由连第三方原生 Responses 上游时报 400**（[#9328](https://github.com/farion1231/cc-switch/pull/9328)，相关 [#7074](https://github.com/farion1231/cc-switch/issues/7074)、[#9379](https://github.com/farion1231/cc-switch/issues/9379)）。新版 Codex 桌面版会在新对话里带上没有 `call_id` 的页面上下文工具结果，自动化和跨任务派发的回执也是这样，校验严格的上游会拒绝整个请求。以前只对 xAI 改写，现在对所有非官方的原生 Responses 上游都改写成一条用户消息，内容保留。官方订阅和带 `call_id` 的工具结果不受影响。
- **Codex 经路由连 Anthropic 格式上游时，长回答被截断，报「Incomplete response returned, reason: max_output_tokens」，重试也一样**。Codex 请求不带输出上限，以前按 8192 发出，思考也算在内，一次写一整个文件的工具调用就会用完。现在默认改为 32000。上游的输出上限更低时会报 400，可以在供应商的「最大输出 tokens」里填它支持的值。
- **Codex 官方卡在路由模式下拿不到账号自己的模型列表**：Codex 只能用它自带的列表，缺少账号专属的模型；Codex 桌面版打开 Daybreak 后，官方模型全部变灰。现在路由正在用官方卡、且没有打开「暂停使用官方登录」时，路由会把官方的模型列表原样交给 Codex。第三方供应商不转发。
- **Claude Code 经路由连 Mistral 上的 DeepSeek 模型时，工具调用之后的每一轮都报 422**（[#9385](https://github.com/farion1231/cc-switch/issues/9385)、[#9388](https://github.com/farion1231/cc-switch/pull/9388)）。
- **只能经路由使用的 Claude Code 卡片，点「打开终端」后 Claude Code 每句话都提示未登录（「Not logged in」），请求根本没发出去**。GitHub Copilot、Codex OAuth、xAI OAuth 这类卡片的凭据由路由提供，非 Anthropic 格式的卡片要靠路由转换格式，终端直连卡片地址用不了。现在这类卡片的「打开终端」按钮变灰，并说明要开启路由后在终端里直接运行客户端。Codex 页面上这类卡片也从隐藏按钮改为同样变灰。
- **Claude 官方卡显示的额度可能是另一个账号的**：本机默认登录换成别的账号后，正在用的那张卡会读到默认登录那个账号的额度。现在会先确认默认登录属于这个账号。
- **Antigravity 的额度和 `agy /usage` 对不上；Google AI Ultra 5x 和 20x 都只显示「Google AI Ultra」**（[#9317](https://github.com/farion1231/cc-switch/issues/9317)、[#9319](https://github.com/farion1231/cc-switch/pull/9319)）。

---

### 致谢

感谢 [@Owlbay](https://github.com/Owlbay)（GitHub Copilot CLI）、[@cuiyf5516](https://github.com/cuiyf5516)（韩语界面、韩元币种）、[@sunrisegm](https://github.com/sunrisegm)（俄语界面）、[@szcascsa](https://github.com/szcascsa)（Codex 没有 `call_id` 的工具结果）、[@quwang123](https://github.com/quwang123)（Mistral 上的 DeepSeek）、[@jimpablo](https://github.com/jimpablo)（Antigravity 额度与 Ultra 档位）的贡献。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@SailingLoong](https://github.com/SailingLoong)（Codex 配置不再写入 `disable_response_storage`）、[@zichen0116](https://github.com/zichen0116)（Codex 经路由发往第三方时去掉 ChatGPT 身份头）、[@lihenga](https://github.com/lihenga)（Codex 桌面版页面通知缺少 `call_id`）。

感谢 [@SMYQH](https://github.com/SMYQH)、[@Irving798](https://github.com/Irving798)、[@imysen](https://github.com/imysen)、[@THao712](https://github.com/THao712)、[@Z-Eternal](https://github.com/Z-Eternal)、[@sumi-0011](https://github.com/sumi-0011)、[@DrMaks22](https://github.com/DrMaks22) 提出需求、报告问题和提供复现信息。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.28] - 2026-11-08

本版本主要应对 Codex 11 月 8 日的不兼容更新。

> ⚠️ **Codex 桌面版 26.1103、CLI 0.167 起，官方订阅和第三方供应商的会话彻底分开了。** 直连模式下在两者之间切换，以前只是两边的会话分开显示，现在另一边的会话直接变成只读：能查看，不能继续，继续时提示「模型提供商不匹配」。要来回切换并继续旧会话，有两个办法：
>
> 1. **改用路由或聚合模式**：本版本起，路由或聚合模式下切到第三方，会话和官方订阅留在同一组，来回切换都能继续。
> 2. **打开「统一 Codex 会话历史」**（「设置 → 应用配置 → Codex」）：官方和第三方的会话归到同一组，直连模式下也能来回切换。

此外，直连切换让会话变成只读时会提示数量；开启「统一 Codex 会话历史」并勾选迁入现有会话后，会持续把官方会话迁进来。官方额度用完、Codex 锁住发送键时，可以在路由或聚合设置里打开「暂停使用官方登录」，继续用第三方模型；官方额度保护改为默认开启。应用页的安装和升级会显示排队状态和实时进度。另外修复了 Codex 故障转移到别家时仍带着上一家的模型名、Kimi For Coding 上压缩失败、在 Kimi 或 DeepSeek 上续接工具调用后会话一直报 400 等问题。

---

### 新增

#### 适配新版 Codex 的会话分组

Codex 按供应商标识记录会话：官方订阅记在内置的 `openai` 下，CC Switch 写入的第三方供应商记在 `custom` 下。新版 Codex 只能继续与当前供应商同一组的会话，另一组只读（[#7974](https://github.com/farion1231/cc-switch/issues/7974)）。本版本围绕这一点做了以下改动：

- **路由或聚合模式下切到第三方，会话不再分成两组**：本机登录了 ChatGPT、且没有开「统一 Codex 会话历史」时，路由到第三方也和官方一样写成内置的 `openai`，请求照常经本地路由发往第三方，所有会话都在 `openai` 这一组。第三方的 Key 由本地路由替换，ChatGPT 的账号 ID、组织等请求头会被去掉，第三方收不到你的账号信息。
  - 以下情况仍写成 `custom`：本机没有 ChatGPT 登录、开着统一会话历史、打开了「暂停使用官方登录」，或者供应商配置里写了请求重试、流重试、流空闲超时、远程压缩这些内置 `openai` 表达不了的设置。
  - 已经在用路由模式的不用操作，CC Switch 下次接上路由时会自动改写一次。直连模式不变。
- **直连切换后提示有多少会话只能查看**：没开统一会话历史时，直连模式下在官方订阅和第三方之间切换，切换成功的提示里会多一行，例如「之前在官方订阅下的 12 个会话现在只能查看」。从托盘切换不提示。
- **统一 Codex 会话历史**（「设置 → 应用配置 → Codex」）：开启后官方订阅也改用 `custom` 标识，两边的会话在同一组，新版 Codex 里都能继续。经常在官方和第三方之间切换时建议开启。
  - 「同时迁入现有官方会话历史」改为默认勾选。勾选后，之后每次启动 CC Switch 都会把又出现在官方组的会话迁进来，比如关掉再打开过这个开关，或者不经 CC Switch 用过 Codex。
  - 迁移和还原前都要备份 Codex 的会话数据库，以前 42 MB 的数据库要备份约 90 秒，现在不到 1 秒。
  - 后台迁移完成后会提示迁入了多少个会话，重启 Codex 后就能继续。

#### 暂停使用官方登录（Codex）

官方 ChatGPT 额度用完后，Codex 会自己查额度，锁住模型选择和发送键，选了第三方模型也发不出去（[#7974](https://github.com/farion1231/cc-switch/issues/7974)、[#7962](https://github.com/farion1231/cc-switch/issues/7962)）。这一步在 Codex 客户端里，本地路由管不到；以前手动把 `requires_openai_auth` 改成 `false` 的办法，现在切换一次就会被覆盖。

现在 Codex 的「路由设置」和「聚合设置」（路由或聚合模式生效时，模式标签栏右端的齿轮按钮）最上面多了「暂停使用官方登录」开关：

- 打开后 Codex 不再使用官方登录，不会因为官方额度锁住发送键，聚合和路由里的第三方模型可以继续用。官方登录仍保存在本机，不会退出。
- 打开期间，官方模型发不出去，会提示改用第三方模型；Codex 里不显示账号和用量信息，第一次打开可能弹出新手问卷；侧栏「项目」里原来的会话暂时看不到，关掉开关后会回来；新会话记在 `custom` 组，切回官方后只能查看。
- 打开期间 Codex 页面顶部会一直有提示，官方额度恢复后点「恢复官方登录」即可。
- 打开和关闭后都要彻底退出并重新打开 Codex。只在路由和聚合模式下生效，直连不受影响。

#### 应用页显示安装进度

应用页的安装、升级和卸载一次只跑一个，以前慢的时候每一行都在转圈，分不清是在下载、在排队还是卡住了（MiniMax Code 的安装包约 100 MB，网络慢时要十几分钟）。现在排队的那一行会写「排队中，等前一个应用完成」，正在跑的那一行显示已用时间和命令输出的最新一行。离开应用页再回来，进度还在。

---

### 变更

- **官方额度保护改为默认开启**：经本地路由的 Codex 官方请求，在五小时使用率达到 95% 或每周使用率达到 98% 时就会暂停，第三方模型照常可用，避免走到 Codex 锁住发送键那一步。升级后会自动打开一次；之后手动关掉，不会再被打开。阈值在「设置 → 应用配置 → Codex → 官方额度保护」里改。
- **不再写入 `disable_response_storage`**（[#7524](https://github.com/farion1231/cc-switch/issues/7524)）：新版 Codex 删掉了这个设置，每次启动都会提示有一个无法识别的配置项。预设、模板、统一供应商和一键导入链接都不再写它，已有 `config.toml` 里的这一行在下次切换时清掉。
- **Antigravity 显示 Argon 每周额度**（[#8913](https://github.com/farion1231/cc-switch/pull/8913)）：Pro 套餐的 Argon 每周额度以前不显示。现在卡片上把它并进 Gemini 那一行，下拉菜单和授权中心单独列出。
- **Windows 上第一次启动更快**：新建数据库时建表和写入内置模型价格各合成一次提交，第一次启动快了约 6 秒。

---

### 修复

- **Codex 故障转移到别家时，仍带着上一家的模型名，备用供应商报模型不存在**（[#7547](https://github.com/farion1231/cc-switch/issues/7547)）。现在开着故障转移时，换到备用供应商前会先看它认不认请求里的模型（是它自己的模型，或在它的模型列表里），不认就换成它自己的模型；同一个模型的中转队列照原样发。图片生成、图片编辑和搜索请求不换模型。
- **Codex 经路由连 Kimi For Coding 时，压缩上下文总是失败（HTTP 400）**。Kimi 不接受压缩请求里的 `tool_choice: "none"`；现在第三方原生 Responses 上游拒绝压缩请求时，会去掉 `tool_choice` 再试一次。
- **Codex 在 Kimi 或 DeepSeek 的原生 Responses 上续接工具调用后，这个会话之后每一轮都报 400**。工具调用和它的结果之间夹了一条助手消息，Kimi 和 DeepSeek 都会拒绝整段历史；Kimi 还会拒绝空的助手消息。现在只对 Kimi（Moonshot）和 DeepSeek 的地址整理这类历史，其他请求原样发出。
- **Windows 上 Codex 目录在 WSL 里（`\\wsl.localhost`）时，分叉出来的会话用量一直不导入**。

---

### 致谢

感谢 [@allen546](https://github.com/allen546)（Antigravity Argon 每周额度）、[@fisHarly0](https://github.com/fisHarly0)（SSE 分隔符说明）的贡献。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@SailingLoong](https://github.com/SailingLoong)（Codex 故障转移时更换模型，本版的修复参考了这个 PR 的思路）、[@xiajiahang](https://github.com/xiajiahang)（聚合模式拖动排序后重排聚合模型）。

感谢 [@erickksun](https://github.com/erickksun)、[@Juddd](https://github.com/Juddd)、[@EMnian](https://github.com/EMnian)、[@shidao-ap5](https://github.com/shidao-ap5)、[@LeenixP](https://github.com/LeenixP) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.27] - 2026-11-07

本版本让会话管理可以搜索消息正文，新增界面密度和界面缩放设置，模型定价表可以搜索，Grok Build 正在使用的供应商也能打开终端了。Skills 的已安装页重新排了版，供应商图标会跟随深浅色主题。另外修复了配置文件是软链接时被替换成普通文件或写入失败、取消请求后供应商卡在熔断恢复中直到重启、Codex 设置了自定义权限后 plan 模式报错、运行过的 Skill 被误报有更新、Skills 仓库显示 0 个 Skill、Windows 上把 Python 的 `pi.exe` 认成 Pi、模型价格同步超时、打开对话框时窗口拖不动、右键弹出浏览器菜单，以及 Linux 快捷面板显示异常等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### 搜索会话的消息正文

以前会话管理页的搜索只能找标题、目录和会话 ID，记得聊过什么、却想不起是哪个会话时找不到（[#7896](https://github.com/farion1231/cc-switch/pull/7896)、[#7420](https://github.com/farion1231/cc-switch/issues/7420)）。

现在可以打开「搜索消息正文」：在页面右上角的「⋯」菜单里打开，或者搜索没有结果时直接点提示里的按钮。打开后，搜索结果会列出命中的正文片段和命中了几条消息。

- 默认关闭。打开后 CC Switch 会在本地为消息正文建立索引，建立期间会显示进度，这时正文结果可能还不全。
- 索引是单独的本地文件 `session-index.db`，不参与云同步，也不进备份；关闭这个开关会删除它。

#### 界面密度和界面缩放

「设置 → 通用 → 外观」里新增两项（[#9209](https://github.com/farion1231/cc-switch/pull/9209)）：

- **界面密度**：「紧凑」就是原来的尺寸，也是默认值；「舒适」的字号大一档，按钮和输入框更高一些。
- **界面缩放**：90%、100%、110%、125% 四档，也可以按 Ctrl（macOS 上是 ⌘）加 `+`、`-` 调整，按 Ctrl/⌘ 加 `0` 复原。

两项设置只保存在本机，和主题一样。托盘快捷面板始终保持紧凑尺寸。

#### 模型定价表可以搜索

模型定价表上方加了搜索框，按模型 ID 或名称筛选（[#9205](https://github.com/farion1231/cc-switch/pull/9205)）。按回车会编辑第一个结果；没有匹配的模型时，回车会为输入的模型新增定价。

#### Grok Build 打开终端

Grok Build 的供应商卡片也有「打开终端」按钮了（[#9234](https://github.com/farion1231/cc-switch/pull/9234)）。Grok CLI 不能只让某一个终端换供应商，所以这个按钮只出现在正在使用的供应商上，打开的终端直接用 CC Switch 管理的这份 Grok 配置；选择跳过权限确认时会加上 `--always-approve`。

---

### 变更

- **Skills 已安装页重新排版**（[#9210](https://github.com/farion1231/cc-switch/pull/9210)）：
  - 名称列固定在左侧，窗口窄时各应用的列在它下面横向滚动。
  - 状态和来源筛选移到和「发现」页一样的工具栏里，选中 Skill 后也不会被挡住；批量操作保留更新、卸载和按应用「启用到」/「停用」。
  - 去掉了页头的「N 个可更新」链接，工具栏的「全部更新」已经写了数量；点每行的「可更新」标记就能更新这个 Skill。
  - 每行的「…」菜单保留打开文档、打开目录和卸载；写入失败时，错误信息显示在描述的位置。
- **供应商图标跟随主题**（[#8438](https://github.com/farion1231/cc-switch/pull/8438)）：去掉了卡片图标后面固定的白底。单色的深色图标会跟着文字颜色变化，深色模式下也看得清；带深色笔画的多色图标、图片图标和你上传的图标在深色模式下仍然带浅色底。
- **右键不再弹出浏览器菜单**（[#8919](https://github.com/farion1231/cc-switch/pull/8919)、[#8921](https://github.com/farion1231/cc-switch/issues/8921)）：以前在主窗口和托盘面板里点右键，会弹出浏览器自带的菜单（Windows 上是「后退」「重新加载」「另存为」「打印」等）。现在不会了；输入框、代码编辑器和选中的文字仍然可以右键复制粘贴。
- **熔断日志写明是哪家供应商**（[#9292](https://github.com/farion1231/cc-switch/issues/9292)）：熔断器的日志（`CB-001` 到 `CB-006`）都带上了「应用:供应商 id」；熔断器拒绝某家供应商时也会记一行 `FWD-004`，写明供应商名称，不再悄悄跳过。只改了日志，路由和熔断行为不变。
- **预设：** Mistral AI 预设的默认模型改为 `mistral-large-4`（Mistral Medium 3.5 已被 Mistral 宣布弃用），Claude Code、Codex 和 Claude Desktop 的 Mistral AI 预设不再隐藏。Mistral Vibe 套餐和 API 共用额度，「获取 API Key」改为打开 Vibe CLI 的密钥页，免费、订阅和按量付费都能用；添加供应商时搜「Vibe」也能找到它。新增 Genesis（[#9269](https://github.com/farion1231/cc-switch/pull/9269)）、TokenPlus（[#9296](https://github.com/farion1231/cc-switch/pull/9296)）。已添加的供应商不受影响。

---

### 修复

- **配置文件是软链接时，切换供应商会把它替换成普通文件，Windows 上直接报错**（[#6764](https://github.com/farion1231/cc-switch/issues/6764)、[#9283](https://github.com/farion1231/cc-switch/issues/9283)）。用 dotfiles 工具或同步文件夹管理 `~/.claude/settings.json`、`~/.codex/config.toml`、`opencode.json` 等文件时，它们通常是软链接。以前写入时会把链接本身替换掉，macOS 和 Linux 上链接变成普通文件、和原文件脱钩，Windows 上报错「原子替换失败」（os error 1464）。现在会写到链接指向的真实文件，链接保持不变。
- **请求中途被取消后，供应商可能一直处在熔断恢复中，直到重启**（[#7206](https://github.com/farion1231/cc-switch/issues/7206)、[#9292](https://github.com/farion1231/cc-switch/issues/9292)）。熔断恢复期间，熔断器只放一个探测请求过去；如果这个请求还没结束客户端就断开了，名额不会还回去，之后发给这家供应商的请求全被拒绝。现在无论请求怎么结束，名额都会还回去。
- **Codex 设置了自定义权限后，用 plan 模式报错**（[#7349](https://github.com/farion1231/cc-switch/pull/7349)、[#7294](https://github.com/farion1231/cc-switch/issues/7294)）。较新的 Codex 读取自定义权限时要求 `model_catalog_json` 是绝对路径，以前 CC Switch 写的是文件名，Codex 报 `AbsolutePathBuf deserialized without a base path`。现在写成绝对路径；配置目录在 WSL 里时仍写文件名。
- **运行过一次的 Skill 被显示为「可更新」，点更新会覆盖整个目录**（[#7780](https://github.com/farion1231/cc-switch/pull/7780)、[#7772](https://github.com/farion1231/cc-switch/issues/7772)）。Python 运行时生成的 `__pycache__` 和 `.pyc` 文件被算进了 Skill 的内容。现在检查更新时忽略这些文件；以前版本记下的旧记录会自动换算，不会因此误报。
- **Skills 仓库显示「识别到 0 个技能」**（[#9273](https://github.com/farion1231/cc-switch/issues/9273)）。导入时添加的仓库分支记为 `HEAD`，或者仓库默认分支是 master 却配成了 main 时，数量总是 0。现在按实际读取的分支计数；读取失败的仓库会写明「读取失败」和原因，导入 Skill 新增了仓库后，下次打开会重新读取。
- **Windows 上把 Python 包里的 `pi.exe` 当成 Pi**（[#9267](https://github.com/farion1231/cc-switch/issues/9267)）。PyPI 上有一个无关的 `pi` 包会装出 `Scripts\pi.exe`，应用页会把它显示为「无法运行」。Pi 只通过 npm 发布，现在 Python `Scripts` 目录里的 `pi.exe` 不再被识别为 Pi。
- **模型价格同步失败，只提示 `error decoding response body`**（[#9262](https://github.com/farion1231/cc-switch/issues/9262)）。网络较慢或经代理时，从 models.dev 下载价格表会在读到一半时超时。现在超时时间从 15 秒放宽到 60 秒，失败时同步状态里会写出真正的原因。
- **添加 DeepSeek Harness 供应商时只提示 `Invalid DeepSeek Harness profile YAML`，不知道是哪个文件**（[#9297](https://github.com/farion1231/cc-switch/issues/9297)）。现在报错会写出出错的配置文件路径和 YAML 的具体错误，方便找到文件修复。
- **连通性测试把会重定向的中转站判为不通**（[#9253](https://github.com/farion1231/cc-switch/pull/9253)、[#5747](https://github.com/farion1231/cc-switch/issues/5747)）。有的网关在 `/v1` 和 `/v1/` 之间互相重定向，现在测试收到重定向就算连得上。
- **打开对话框时窗口拖不动**（[#9140](https://github.com/farion1231/cc-switch/pull/9140)）。现在对话框打开时仍然可以拖动窗口；Windows 和 Linux 上使用应用内窗口按钮时，最小化、最大化和关闭按钮也照常可用。
- **Linux 快捷面板显示异常**：轻量模式下重新打开的面板和窗口渲染出错（[#9233](https://github.com/farion1231/cc-switch/pull/9233)、[#9216](https://github.com/farion1231/cc-switch/issues/9216)），设置了显示缩放时面板被裁掉一部分（[#9287](https://github.com/farion1231/cc-switch/pull/9287)、[#8556](https://github.com/farion1231/cc-switch/issues/8556)）。Linux 上的面板改为不透明背景。
- **供应商名称以 emoji 等字符开头、或前面带空格时，没有图标的卡片显示的首字是乱码或空白**（[#8139](https://github.com/farion1231/cc-switch/pull/8139)）。
- **一键导入链接的风险提示漏判了内嵌 IPv4 地址的 IPv6 地址**（[#8127](https://github.com/farion1231/cc-switch/pull/8127)）。这类地址现在按它实际指向的 IPv4 地址判断是否为本机或内网。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（界面密度和缩放、模型定价表搜索、Grok Build 打开终端、Skills 已安装页、对话框拖动、重定向中转站）、[@Owlbay](https://github.com/Owlbay)（消息正文搜索、供应商图标跟随主题、Linux 快捷面板）、[@xue-ding-e](https://github.com/xue-ding-e)（消息正文搜索）、[@allenxu09](https://github.com/allenxu09)（供应商图标跟随主题）、[@SailingLoong](https://github.com/SailingLoong)（Codex plan 模式报错）、[@rollroyces](https://github.com/rollroyces)（Skill 误报有更新）、[@jzcangshu](https://github.com/jzcangshu)（右键浏览器菜单）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux 快捷面板缩放）、[@subbareddypalagiri](https://github.com/subbareddypalagiri)（图标首字、一键导入风险提示）、[@lxw665](https://github.com/lxw665)（Genesis 预设）、[@XiaoqiangPei](https://github.com/XiaoqiangPei)（TokenPlus 预设）的贡献。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@guokun666](https://github.com/guokun666)、[@742369675-coder](https://github.com/742369675-coder)（Claude Desktop 的一键导入链接）、[@funkpopo](https://github.com/funkpopo)（DeepSeek Harness 配置目录）、[@SailingLoong](https://github.com/SailingLoong)（网关拒收图片时的降级）。

感谢 [@Joyyi-11](https://github.com/Joyyi-11)、[@BennettChina](https://github.com/BennettChina)、[@Ming-Sir-69](https://github.com/Ming-Sir-69)、[@xjtusjtu](https://github.com/xjtusjtu)、[@zhengguilin](https://github.com/zhengguilin)、[@YongmaoLuo](https://github.com/YongmaoLuo)、[@dujunily](https://github.com/dujunily)、[@sancodeee](https://github.com/sancodeee)、[@yinshuang007](https://github.com/yinshuang007)、[@1974471409](https://github.com/1974471409)、[@zjking](https://github.com/zjking)、[@WesternGua](https://github.com/WesternGua)、[@libcyz](https://github.com/libcyz)、[@SuFangzheng](https://github.com/SuFangzheng) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.26] - 2026-11-05

本版本让授权中心和官方供应商卡片显示每个账号的订阅计划，GitHub Copilot 账号会列出所有有上限的额度；一键导入链接现在也能导入 Claude Desktop、MiniMax Code、Kimi Code、DeepSeek Harness 和 Oh My Pi 的供应商。Codex 卡片可以选择保留 GPT 模型的官方 Fast 档；系统代理把 Codex、Grok Build 发往本地路由的请求接走时，CC Switch 会提醒你。DeepSeek Harness 可以设置配置目录，装在 WSL 里也能管理。这一版还做了一轮性能优化：供应商列表、主窗口加载、启动、会话读取和路由转发都更快，会话同步占着数据库时界面也不再卡住。另外修复了 IPv6 不通时经路由请求先卡两分多钟、需要登录的 MCP 服务器显示连接失败、Claude Desktop 路由卡片改了模型不生效、Codex 经路由转 Chat 时缓存命中率下降、GitHub Copilot 的 Grok 请求报 422 和回复重复显示、非 Retina 显示器上弹窗模糊等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### 账号订阅计划

以前授权中心里只有 Claude 账号会写订阅计划，其他账号只显示登录日期，同一个服务的 Max 账号和 Free 账号看起来一模一样。

现在 GitHub Copilot、ChatGPT、Kimi、Antigravity、xAI 账号的第二行开头也会写订阅计划。Codex、Kimi、Antigravity、Gemini CLI 的官方卡片，以及 Copilot、xAI 账号卡片，副标题后面也会加上「· 计划名」。

- 卡片上的计划名直接用额度查询的结果，不会多发请求（Kimi、Antigravity、xAI 查额度时会多一个并行请求取计划名）；额度加载出来后计划名才出现，不查额度的卡片不显示。
- 计划名查不到时只是不显示，额度照常显示；刷新失败时保留上次查到的计划。
- 跟随 Grok CLI 登录的 Grok Build 卡片、没绑账号的 Antigravity 卡片暂时还没有计划名，它们查额度的方式拿不到这项信息。

#### GitHub Copilot 显示全部额度

Copilot 账号以前只显示高级请求的百分比。现在每一项有上限的额度各占一行，悬停可以看到「剩余 / 共」，Free 账号的代码补全和聊天次数也能看到了。

- 高级请求改叫 Credits，和 Codex 的叫法一致，托盘里也一样。
- Free 账号没有 Credits，以前会显示成「还剩 100%」，现在写「当前计划不含」，供应商卡片上不再显示这一项。

#### 一键导入支持更多应用

以前 Claude Desktop、MiniMax Code、Kimi Code、DeepSeek Harness 和 Oh My Pi 的供应商链接会直接被拒绝。现在这些应用的链接也能导入了。

- **Claude Desktop**：链接是 Anthropic 格式、模型名都以 `claude-` 开头（或没写模型）时，导入成直连卡片；其他情况导入成模型映射卡片，四个档位按链接里的模型填好。
- **MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi**：和 Pi 一样导入成单个模型，链接里必须带模型。
- Oh My Pi 会把某些写法的 Key 当成环境变量名或命令来读，导入后可能把你本机的密钥发到链接里的地址。所以这类 Key（以 `!` 开头、没有小写字母等）会被拒绝导入。

#### Codex 卡片保留官方 Fast 档

Codex 第三方卡片模型列表里的 GPT 模型以前一律去掉了官方的 Fast 速度档，选不了 Fast（[#5234](https://github.com/farion1231/cc-switch/issues/5234)）。转发官方 ChatGPT 账号的中转（如 CPA）其实支持 Fast。

现在 Codex 供应商表单「高级选项」里，「上游格式」下面多了「保留官方 Fast 档」，默认关闭，只在上游格式为 Responses 时显示。打开后 Codex 选了 Fast 时请求会带 `service_tier=priority`。

- 只有转发官方 ChatGPT 账号的中转才认，会更快消耗额度；其他上游可能报错或按更高价格计费。
- 以前在官方卡片下选过 Fast 的，打开后会马上在这家生效。聚合模式下不生效，改完需要重启 Codex。

#### 系统代理接走本地路由时提醒

开着 Clash 这类代理工具时，Codex 和 Grok Build 发往本地路由（`http://127.0.0.1:<port>`）的请求可能被系统代理接走，转到远程节点后返回一个空的 502（[#9221](https://github.com/farion1231/cc-switch/issues/9221)）。Codex 只显示「502 Bad Gateway」，CC Switch 这边也收不到请求，没有任何日志，很难查。

现在 Codex 或 Grok Build 进入路由模式后，CC Switch 会在后台按客户端同样的代理规则给本地路由发一次请求。请求回不来时，日志里会记一条警告；如果是你手动进入路由模式，界面上也会弹出提示，说明怎么在代理工具里让本机地址直连（例如在 Clash 规则最前面加 `IP-CIDR,127.0.0.0/8,DIRECT,no-resolve`）。

#### DeepSeek Harness 配置目录

以前 DeepSeek Harness 只认 `DSH_HOME` 或 `~/.dsh`，装在 WSL 里的 DSH 在 Windows 版 CC Switch 里管不了（[#9239](https://github.com/farion1231/cc-switch/issues/9239)）。

现在「设置 → 应用配置」里多了 DeepSeek Harness 一栏，可以设置配置目录。供应商、Skills、指令文件、会话和用量导入都会跟着这个目录走。填 WSL 里的路径时，版本检测、安装和升级也会在那个 WSL 发行版里进行。

---

### 变更

- **性能优化**：
  - 供应商列表读取更快，供应商越多越明显；没改动的供应商不再重复写入数据库，也就不会因此触发云同步（[#9180](https://github.com/farion1231/cc-switch/pull/9180)）。
  - 次要页面和供应商编辑器改为用到时才加载，主窗口启动要加载的脚本少了一半（[#9181](https://github.com/farion1231/cc-switch/pull/9181)）。
  - 启动时的日志清理挪到后台进行；窗口隐藏或最小化时暂停定时刷新，窗口可见但不在前台时照常刷新（[#9182](https://github.com/farion1231/cc-switch/pull/9182)）。
  - 读取会话记录时少复制一遍数据，进入轻量模式后会释放会话缓存（[#9183](https://github.com/farion1231/cc-switch/pull/9183)）。
  - 路由转发流式响应时少了大量内存复制，响应很长时尤其明显；故障转移读数据库的次数也更少（[#9161](https://github.com/farion1231/cc-switch/pull/9161)）。
- **会话同步时界面不再卡住**（[#9178](https://github.com/farion1231/cc-switch/pull/9178)）：大会话文件同步时会占着数据库几十秒，这期间打开 Skills 页、切到 Pi 或 Oh My Pi、打开网络或数据设置、图标选择、统一供应商面板、测速等操作会让整个窗口和托盘卡住，直到同步结束。现在这些操作都在后台等待，界面照常响应。
- **会话阅读页的工具栏重新排版**（[#9109](https://github.com/farion1231/cc-switch/pull/9109)）：第一行放路径和阅读工具，第二行放时间、会话统计、模型和用量；去掉了容易落在行首行尾的分隔点，模型名太长时换行显示，悬停可看完整名称。
- **预设：** Grok Build 默认模型改为 `grok-4.7`，Kimi 预设（Codex 的除外）默认模型改为 `kimi-k3.1-pro`，Hermes 的千问 Coding Plan 默认模型改为 `qwen3.7-plus`（[#9193](https://github.com/farion1231/cc-switch/pull/9193)）；TeamoRouter 改用 teamorouter.com 域名；Claude Desktop 官方卡片的下载链接改为 claude.com/download。已添加的供应商不受影响。

---

### 修复

- **IPv6 不通时，经路由的请求要先卡两分多钟才发出**（[#9212](https://github.com/farion1231/cc-switch/issues/9212)）。智谱 GLM、阿里云百炼等服务的域名会先解析出 IPv6 地址，在 IPv6 不通的网络里，本地路由要等系统把每个 IPv6 地址都超时一遍才改用 IPv4，macOS 上约 150 秒、Windows 上约 43 秒。现在 IPv6 地址 300 毫秒内连不上就同时尝试 IPv4，发出的请求内容不变。
- **需要登录的 MCP 服务器，连通性检查显示「连接失败」**（[#9190](https://github.com/farion1231/cc-switch/issues/9190)）。Notion、Sentry 这类服务器需要 OAuth 登录，客户端里登录后能正常用，但 CC Switch 检查时不带客户端的登录凭据，就被判成了失败。现在这种情况显示黄色圆点，悬停会说明服务器能连上、只是要求登录。CC Switch 仍然不读取客户端保存的登录凭据。
- **Claude Desktop 路由卡片改了模型后，Claude Desktop 里还是旧模型，删掉重建才行**（[#9203](https://github.com/farion1231/cc-switch/issues/9203)）。保存时「菜单显示名」留空会自动填成模型名，之后只改模型时显示名还是旧的。现在显示名和旧模型名一样时会跟着新模型一起改，你自己起的名字保持不变。
- **Codex 经路由转 Chat 时，对话中途改了设置后缓存命中率下降**。比如中途切换 `sandbox_mode` 后，Codex 会在这一轮开头插入一条说明，以前它被合并到对话最开头，改写了整段历史，上游缓存就全部失效了。现在这条说明留在原位，之前的历史保持不变。
- **Codex 经路由转 Chat 时，可能把另一个会话的思考内容混进当前会话**。上游给的工具调用 ID 容易重复（如 `exec_command:0`），本地路由重启或缓存被挤掉后，可能找到别的会话里同名的调用。现在按 Codex 会话区分，只在同一个会话里找。
- **路由请求失败时，请求日志里记的是客户端的模型名**。比如 Claude Desktop 的后台任务用的是 `claude-haiku-4-5-20251001`，映射到这张卡片的模型后上游报 429，日志里却显示 Haiku，看起来像调用了一个你没配过的模型。现在失败的请求和成功的一样，会写成「`claude-haiku-4-5-20251001` → 实际模型」。
- **跟随本机登录的 Claude 官方卡片，登录过期后一直显示「令牌待刷新」，要再跑一次 Claude Code 才恢复**。现在登录过期时 CC Switch 会让 Claude Code 自己刷新登录，再读取额度。设置了 Claude 配置目录时跳过。
- **Claude Code 和 Claude Desktop 自动模式的安全分类器不可用时，客户端会一直重试、持续消耗额度**（[#9201](https://github.com/farion1231/cc-switch/pull/9201)、[#9199](https://github.com/farion1231/cc-switch/issues/9199)）。现在连续 3 轮工具结果都报告分类器不可用时，本地路由直接返回错误，不再发给上游；发一条新消息即可继续。
- **Codex 通过 GitHub Copilot 用 Grok 模型时报 422**（[#7989](https://github.com/farion1231/cc-switch/pull/7989)、[#7988](https://github.com/farion1231/cc-switch/issues/7988)）。现在 Copilot 的 Grok 请求和直连 xAI 一样做兼容处理。
- **Codex 通过 GitHub Copilot 时，同一条回复显示两遍**（[#8025](https://github.com/farion1231/cc-switch/pull/8025)、[#7977](https://github.com/farion1231/cc-switch/issues/7977)）。
- **安装或升级应用时撞上已有的同名文件，提示里只有 npm 建议的 `--force`**（[#9196](https://github.com/farion1231/cc-switch/pull/9196)、[#9173](https://github.com/farion1231/cc-switch/issues/9173)）。这个文件多半来自另一种安装方式，用 `--force` 会直接覆盖它。现在提示会写出冲突的文件路径，建议先改名备份再重试。
- **Skills 里有文件软链接时，WebDAV 自动同步失败**（[#9197](https://github.com/farion1231/cc-switch/pull/9197)）。比如 `CLAUDE.md` 和 `GEMINI.md` 都链接到 `AGENTS.md` 时，打包会出现重名文件。现在每个文件保留自己的名字。
- **Codex 子代理并发上限的两个问题**（[#9148](https://github.com/farion1231/cc-switch/pull/9148)）：`config.toml` 里表头后面带注释时，改上限可能覆盖掉 `[features.multi_agent_v2]`；`[agents]` 写成带引号的键名时，会多写一个 Codex 不认的重复字段。说明文字也补充了改动只对新会话生效。
- **DeepSeek Harness 用 headless profile 时找不到 CC Switch 保存的 Key**，报 `MISSING_CREDENTIAL`。现在写入 headless profile 时会按 DSH 文档开启凭据读取；你自己改过这一项的 profile 保持不变。
- **在 1x 显示器上，「选择模型」等弹窗显示模糊**（[#9238](https://github.com/farion1231/cc-switch/issues/9238)）。弹窗居中时可能落在半个像素上，非 Retina 显示器上文字和边框会发虚。
- **macOS 上，在 MCP 表单、提示词编辑、Skills 仓库、会话搜索等输入框里打字时首字母被自动改成大写**，环境变量名、请求头、命令、地址可能因此被存错。
- **Linux AppImage 打包了旧版 libwayland-client**（[#9229](https://github.com/farion1231/cc-switch/pull/9229)、[#8723](https://github.com/farion1231/cc-switch/issues/8723)），在 Intel 核显加 Wayland 的环境下可能打不开。

---

### 致谢

感谢 [@YUZHEthefool](https://github.com/YUZHEthefool)（供应商列表、页面加载、启动和会话读取四项性能优化）、[@allenxu09](https://github.com/allenxu09)（路由转发性能、会话阅读页工具栏）、[@thisTom](https://github.com/thisTom)（会话同步时界面卡住）、[@EdwinDigital](https://github.com/EdwinDigital)（GitHub Copilot 的 Grok 请求和重复回复）、[@jasontospas](https://github.com/jasontospas)（安全分类器重试循环）、[@funkpopo](https://github.com/funkpopo)（子代理并发上限修复）、[@zydo](https://github.com/zydo)（预设默认模型）、[@Logic-Bin](https://github.com/Logic-Bin)（npm 同名文件冲突提示）、[@paigeman](https://github.com/paigeman)（Skills 软链接同步）、[@nekoteai](https://github.com/nekoteai)（Linux AppImage）的贡献。

感谢 [@939zzz](https://github.com/939zzz)、[@xybigdata](https://github.com/xybigdata)、[@codexvn](https://github.com/codexvn)、[@Guns160](https://github.com/Guns160)、[@Drteammangel](https://github.com/Drteammangel)、[@icucuio](https://github.com/icucuio)、[@48ytw4q7zg-sudo](https://github.com/48ytw4q7zg-sudo)、[@Cu-debug178](https://github.com/Cu-debug178)、[@Wulianmiao](https://github.com/Wulianmiao) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.25] - 2026-11-02

本版本为 MCP 页面增加了连通性检查，可以一键检查所有已启用的 MCP 服务器能不能连上；Codex 经本地路由用官方账号时，可以在额度快用完前自动暂停官方请求，第三方模型照常可用。另外，用量页的汇率可以自动获取，Codex 供应商表单可以设置子代理并发上限，Claude Code 和 Claude Desktop 经路由或聚合时，模型菜单会写明每个模型来自哪个供应商、实际是哪个模型，会话管理里也能删除 Kimi Code 会话了。还修复了「打开终端」混入路由和聚合设置、路由模式下 OpenCode Go 等供应商让 Claude Code 要求重新登录、给纯文本模型发过一个文件后之后每轮都报错、Windows 上供应商表单内容来回闪、启动时托盘面板打不开、Codex 用了模型映射时用量算两遍等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### MCP 连通性检查

以前 MCP 服务器配好以后，只有在编程工具里用到时才知道能不能连上（[#4498](https://github.com/farion1231/cc-switch/issues/4498)）。

现在 MCP 页面顶部多了「检查连通性」按钮，会检查所有已启用的服务器；每一行的菜单里也有「测试连接」，只检查这一个。

- 打开页面时不会自动检查，没检查过的显示「未检查」；改了某个服务器的连接配置后，它的结果会重置。
- 检查方式是和服务器完成一次 MCP 握手，本地命令（stdio）、HTTP 和旧版 SSE 三种连接方式都支持。每个服务器最多等 30 秒，整个应用同时最多检查 3 个。
- 本地命令启动的服务器检查完会连同它启动的子进程一起结束，不会留下后台进程。macOS 和 Linux 上不从终端启动 CC Switch 时，也能找到 `npx`、`uvx` 这类命令。

#### Codex 官方额度保护

Codex 用官方 ChatGPT 账号时，五小时或每周额度用完会进入 Reserve 模式。现在可以在额度快用完时先暂停官方请求，留着额度，第三方模型照常可用。

在「设置 → 应用配置 → Codex 应用增强」里打开「官方额度保护」，可以设置五小时和每周使用率的阈值（默认 95% 和 98%），任一达到就暂停新的官方请求。

- 只对经过 CC Switch 本地路由的 Codex 官方请求生效，默认关闭。
- 使用率直接读官方响应里自带的额度信息，正常使用时不会多发请求；刚开始用或空闲约 5 分钟后，才会先单独查询一次。
- 查不到额度（网络问题、登录过期等）时照常放行，不会误挡。被暂停的请求会直接返回错误，不会转到故障转移队列里的其他供应商。

#### 用量页汇率自动获取

用量页「用量设置」里的「显示」区多了「汇率来源」，可以选「手动填写」（默认）或「自动获取」。选了自动获取才会联网，汇率超过 12 小时会自动更新，获取失败时继续用上次的汇率。自动获取的汇率和手动填的分开保存，切回手动填写时你自己填的值还在。费用仍按美元记录，只在显示时换算。

#### Codex 子代理并发上限

Codex 供应商表单的「子代理模型」下面多了「子代理并发上限」，设置一个 Codex 会话里最多同时开多少个子代理（[#9055](https://github.com/farion1231/cc-switch/issues/9055)）。这是 Codex 的全局设置，写进 `config.toml` 的 `[agents] max_threads`，切换供应商时保持不变，官方卡片上也能改；留空就用 Codex 的默认值。

#### 模型菜单写明供应商和实际模型

Claude Code 在路由模式下，`/model` 菜单里每一档以前只写「Custom Sonnet model」，看不出对应哪家供应商的哪个模型。现在会写成「供应商 · 实际模型 · 窗口」（窗口只在上游标了 1M 时显示），聚合模式下的模型也一样。供应商里自己写过模型说明的，以你写的为准。

Claude Desktop 在路由和聚合模式下，模型下面的说明以前按名字里的 Opus、Sonnet 套用官方文案，聚合模型一律显示同一句。现在也改成「供应商 · 实际模型 · 窗口」。

#### 删除 Kimi Code 会话

会话管理里可以直接删除 Kimi Code 会话了，以前只能去 Kimi Code 里删。删除方式和 Kimi Code 自己的一样，子代理的历史会一起删掉。

**定价：** 内置价格表新增 GPT-6.1 Terra。

---

### 变更

- **本地路由不再接受网页发来的请求**。本地路由会把请求换成你保存的供应商凭据再转发，所以网页如果能把请求发到本地路由，就能用掉你的额度。现在带浏览器来源标记的请求会被拒绝，通过普通域名指向本机的访问也不再接受。编程工具发的请求不受影响。
- **Skills「发现」页的工具栏和「已安装」页对齐**（[#9125](https://github.com/farion1231/cc-switch/pull/9125)）：搜索框位置和宽度一致，刷新按钮改为「刷新仓库」文字按钮，来源、仓库筛选和「只看未安装」挪进表头，「安装到」放在表头右侧。少了一行，功能不变。
- **Windows 上首选终端是 PowerShell 时，装了 PowerShell 7 就用它打开**（[#8992](https://github.com/farion1231/cc-switch/pull/8992)、[#3271](https://github.com/farion1231/cc-switch/issues/3271)），没装才用系统自带的 Windows PowerShell。供应商卡片的「打开终端」和应用的安装、升级都是这样。
- **预设：** 千问 AI 平台和 QwenCloud 的按量付费、Token Plan 改用新的 MaaS 域名，Coding Plan 不变。

---

### 修复

- **在路由或聚合模式下，Claude Code 卡片的「打开终端」混入了路由和聚合的设置**。终端里的 Claude Code 会同时带上路由的占位凭据和这张卡片的 Key，这张卡片没配的模型档位会用上聚合里的模型名，发到这张卡片的地址上用不了；`/model` 菜单里也会出现其他供应商的模型。现在终端里只用这张卡片自己的设置，你的其他全局设置照常保留。
- **路由模式下，OpenCode Go 等用 `ANTHROPIC_API_KEY` 存 Key 的供应商会让 Claude Code 要求确认自定义 Key，默认选「否」后就是未登录**（[#8111](https://github.com/farion1231/cc-switch/pull/8111)、[#8104](https://github.com/farion1231/cc-switch/issues/8104)）。现在路由模式下占位凭据一律写进 `ANTHROPIC_AUTH_TOKEN`，发给上游的请求不变。
- **给纯文本模型发过一个文件或音频后，之后每一轮都报 400**（[#6274](https://github.com/farion1231/cc-switch/pull/6274)、[#6151](https://github.com/farion1231/cc-switch/issues/6151)）。现在经路由发给纯文本模型时，对话里的文件和音频会换成一段文字说明；智谱 GLM 的中文报错也能认出来。图片的处理不变。
- **Windows 上供应商表单里的名称等内容来回闪**（[#6420](https://github.com/farion1231/cc-switch/pull/6420)、[#6349](https://github.com/farion1231/cc-switch/issues/6349)）。这是 WebView2 的自动填充在覆盖表单内容，现在已对主窗口关掉。
- **启动后的一段时间里托盘面板打不开，也没法从托盘退出**（[#9154](https://github.com/farion1231/cc-switch/pull/9154)）。启动时导入会话用量会占着数据库，托盘面板要等数据。现在面板会先弹出，「打开主窗口」和「退出」马上能用，列表随后加载。
- **Codex 经路由用了模型映射时，同一个请求的用量被算两遍**（[#7643](https://github.com/farion1231/cc-switch/pull/7643)、[#5526](https://github.com/farion1231/cc-switch/issues/5526)）。会话日志里记的是 Codex 用的模型名，路由记的是映射后的模型名，去重时对不上。现在两边能对上了。
- **Pi 官方示例的子代理用的额度没有统计进来**（[#8386](https://github.com/farion1231/cc-switch/pull/8386)、[#8340](https://github.com/farion1231/cc-switch/issues/8340)）。现在会按每个子代理的供应商和模型分别记录，升级后会把以前的 Pi 会话重新读一遍补上。
- **从 Pi 导入 MCP 时，Pi 不支持的服务器也被导入并启用，之后每次同步都失败**（[#7888](https://github.com/farion1231/cc-switch/pull/7888)）。SSE 连接方式、名字不合规、名字只差 `-` 和 `_` 的服务器现在会跳过并提示；没装 Pi 时也不会再创建 Pi 的 MCP 配置文件。
- **只在终端或 CC Switch 里设了代理、没设系统代理时，models.dev 价格同步一直失败**（[#8739](https://github.com/farion1231/cc-switch/pull/8739)、[#6696](https://github.com/farion1231/cc-switch/issues/6696)）。现在改由 CC Switch 后台下载，会走你设的代理；导入模型价格和表单自动填模型参数也一样。
- **Claude Code 经路由连 xAI 时，强制联网搜索的请求被 xAI 拒绝，报 422**（[#8664](https://github.com/farion1231/cc-switch/pull/8664)）。
- **Pi 里的 MiniMax M3.1 Flash 思考档位**（[#8540](https://github.com/farion1231/cc-switch/pull/8540)）：两个 MiniMax 官方预设去掉了这个模型不接受的「关闭」和「最小」，其余档位照常发送。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（MCP 连通性检查、子代理并发上限、PowerShell 7、Kimi 会话删除、GPT-6.1 Terra 定价）、[@ellerty](https://github.com/ellerty)（Codex 官方额度保护）、[@jlxzl](https://github.com/jlxzl)（汇率自动获取、xAI 联网搜索）、[@SaladDay](https://github.com/SaladDay)（纯文本模型去文件、Windows 表单闪烁、MiniMax 思考档位）、[@Owlbay](https://github.com/Owlbay)（Pi 子代理用量、Pi MCP 导入）、[@forwaryan](https://github.com/forwaryan)（Codex 用量双计）、[@ggbdpq](https://github.com/ggbdpq)（路由占位凭据）、[@crmmc](https://github.com/crmmc)（models.dev 走代理）、[@thisTom](https://github.com/thisTom)（托盘面板）、[@allenxu09](https://github.com/allenxu09)（Skills 工具栏）、[@guishiw](https://github.com/guishiw)（依赖升级）的贡献。

特别感谢 [@yukitakasama](https://github.com/yukitakasama) 负责任地报告了本地路由会接受网页请求的安全问题。

感谢 [@SaladDay](https://github.com/SaladDay) 最早提出 Codex 改了默认模型后映射仍指向旧模型的问题（[#6612](https://github.com/farion1231/cc-switch/pull/6612)），以及 [@forwaryan](https://github.com/forwaryan) 为 Codex 用量双计做的完整关联方案（[#8878](https://github.com/farion1231/cc-switch/pull/8878)）。

感谢 [@pdone](https://github.com/pdone)、[@MortonDuncan](https://github.com/MortonDuncan)、[@HeroHong](https://github.com/HeroHong)、[@qqxwz114514](https://github.com/qqxwz114514)、[@mora-na](https://github.com/mora-na)、[@yansuui](https://github.com/yansuui)、[@xzxzhixin](https://github.com/xzxzhixin)、[@Shiraishitm](https://github.com/Shiraishitm) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.24] - 2026-11-01

本版本在授权中心加了「登录时自动打开浏览器」开关，关掉后登录账号只复制登录链接，由你自己选浏览器打开，适合每个账号用独立浏览器环境的用户。另外修复了 Claude Code、Claude Desktop 经路由用 GPT 6.1 Sol / Terra 时 max 思考档位被降成 xhigh、DeepSeek Harness 选了支持 PDF 输入的模型后第三方供应商全部不显示、WSL 上 CC Switch 启动就退出、Codex 的 Chat 供应商重开「支持思考等级」后思考档位发不出去等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### 登录账号时可以只复制链接

以前在授权中心登录账号，一律用系统默认浏览器打开登录页。用 AdsPower 这类工具给每个账号单独开浏览器环境的话，登录会落到错误的浏览器里。

现在授权中心顶部多了「登录时自动打开浏览器」开关，Claude、ChatGPT、Copilot、xAI、Antigravity、Kimi、DeepSeek 账号登录都受它控制，包括在添加供应商表单里发起的登录。关掉后：

- 点登录只把登录链接复制到剪贴板，在你要用的浏览器里打开、登录并同意授权，CC Switch 会自动更新。
- 需要输入验证码的登录不再自动复制验证码，免得把剪贴板里的链接顶掉。
- 等待登录时可以点「复制登录链接」再复制一次，打开登录页的按钮不显示。

Windows 上 Claude Code 会自己打开浏览器，开关关掉时 CC Switch 会让它只输出登录链接。

开关默认打开，只记在这台电脑上，不随云同步。

**预设：** A6API 改用新域名 a6api.vip。

---

### 修复

- **Claude Code、Claude Desktop 经路由连 OpenAI 格式的上游、模型是 gpt-6.1-sol 或 gpt-6.1-terra 时，max 思考档位被降成 xhigh 发出**（[#9122](https://github.com/farion1231/cc-switch/issues/9122)）。现在 GPT 5.6 及以后的版本，不带后缀或带 sol、terra、luna、astra 后缀的模型都保留 max；pro、codex、mini 等其他后缀仍按 xhigh 发。
- **DeepSeek Harness 从拉取到的模型列表里选了支持 PDF 输入的模型后，第三方供应商全部不显示**（[#9116](https://github.com/farion1231/cc-switch/issues/9116)）。DeepSeek Harness 的模型输入类型只认文字和图片，写进去一个 PDF 就会让这一条配置整体失效。现在只写文字和图片。
- **WSL 上 CC Switch 启动后直接退出，报托盘图标「Permission denied」**（[#9021](https://github.com/farion1231/cc-switch/pull/9021)、[#9020](https://github.com/farion1231/cc-switch/issues/9020)）。Linux 的托盘图标改为放在应用的缓存目录。
- **Codex 的 Chat 供应商关掉再打开「支持思考等级」后，选的思考档位不再发给上游**（[#8998](https://github.com/farion1231/cc-switch/pull/8998)、[#8954](https://github.com/farion1231/cc-switch/issues/8954)）。GitHub Copilot 等上游因此收不到任何思考档位。以前保存过的供应商不用重新编辑，也会恢复正常。
- **DeepSeek Harness 的「DeepSeek 官方登录」卡片写着「用 Claude 账号登录」**（[#9058](https://github.com/farion1231/cc-switch/pull/9058)）。现在是「用 DeepSeek 账号登录」。

---

### 致谢

感谢 [@gddg](https://github.com/gddg)（WSL 托盘）、[@guishiw](https://github.com/guishiw)（Codex 思考等级）、[@iSanae233](https://github.com/iSanae233)（DeepSeek 登录文案）的贡献。

感谢 [@Xinyu-Li-1997](https://github.com/Xinyu-Li-1997)、[@clickwzy](https://github.com/clickwzy)、[@mhsbz](https://github.com/mhsbz)、[@ggbdpq](https://github.com/ggbdpq) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.23] - 2026-10-31

本版本让 Kimi Code、MiniMax Code、Oh My Pi 的供应商编辑器按应用自己的格式显示配置文件里这一家的部分；Claude Code、Claude Desktop 经路由连 OpenAI 格式和 Gemini 的上游时，客户端选的思考档位能发给更多模型，卡片上还可以选怎么发；授权中心可以一键刷新所有账号的额度；Antigravity、MiniMax Code 的用量记录有了耗时和首字时间。另外修复了 Windows 上进入轻量模式后主窗口回不来、经路由连部分 OpenAI 格式的上游时切换模型失败、DeepSeek Harness 的配置目录是链接时无法编辑供应商、Grok Build 超过 50 MiB 的会话用量不统计、Codex 分支会话用量一直不导入、DeepSeek Harness 等应用测试官方余额时提示 Key 为空、供应商表单里几个编辑器互相覆盖等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### Kimi Code、MiniMax Code、Oh My Pi 的供应商编辑器按原生格式显示

以前这三个应用的供应商编辑器显示的是卡片的 JSON，和它们实际的配置文件对不上，上游文档里的配置片段也贴不进来。现在编辑器只显示配置文件里这一家的部分，位置和格式都和文件一致：

- **Kimi Code**：`config.toml` 里的 `[providers.<key>]` 和它的 `[models."..."]` 表。
- **MiniMax Code**：YAML 里的 `custom_provider.<key>`。
- **Oh My Pi**：`models.yml` 里的 `providers.<key>`。

标题显示实际的文件路径，会跟着目录覆盖和 `KIMI_CODE_HOME` 这类变量变化。草稿有格式错误、写了别家的节点、或者写了 `default_model` 这类全局设置时会提示并拒绝保存，改好之前上方的表单字段暂时不能改，避免把草稿覆盖掉。在编辑器里写的注释不会保存。DeepSeek Harness 的供应商在 profile 补丁里，仍用 JSON 编辑器。

#### 经路由连 Gemini 时，思考档位也能发过去

以前 Claude Code、Claude Desktop 经路由转成 Gemini 原生格式时，客户端选的思考档位和「关闭思考」都被丢掉，Gemini 一律用模型的默认设置。现在按 Gemini 自己的 OpenAI 兼容接口的换算方式发：

- **Gemini 2.5**：低、中、高分别是 1024、8192、24576 的思考预算。关闭思考时 Flash 和 Flash-Lite 发 0，Pro 不能关，发最小的 128。
- **Gemini 3 及以后**：发 low、medium、high 档位（Gemini 3 Pro 没有 medium，发 high）。这些模型都不能关闭思考，关闭时发支持的最低档。
- 认不出的模型、图片和语音这类模型、名字里已经带档位的中转别名（如 `gemini-3-pro-high`）不发，请求里本来没有思考设置时也不发。

#### 授权中心「全部刷新」

授权中心页头多了「全部刷新」按钮，一次重新查询页面上所有账号的额度（DeepSeek 是余额），各行照常显示更新中（[#9073](https://github.com/farion1231/cc-switch/pull/9073)）。

### 改进

**Claude Code、Claude Desktop 经路由连 OpenAI 格式的上游时，思考档位能发给更多模型**（[#9062](https://github.com/farion1231/cc-switch/issues/9062)）。以前只有 o 系列、GPT-5 以上和 Grok 4.5 以上会收到思考档位，DeepSeek 等其他模型静默丢掉，日志里也没有记录。现在：

- 认得出的供应商按它支持的档位发，比如 DeepSeek 发 low、high、max，OpenRouter 最高到 xhigh；Kimi、GLM、Qwen、MiniMax 这类 OpenAI 接口不收这个参数的不发。
- 认不出的上游只发 low、medium、high，选 xhigh、max 时发 high。
- GPT-3.5、GPT-4、Llama、Mistral 不发；关掉思考时不发。
- 两个应用的供应商表单在这两种格式下多了「思考档位」：「自动（推荐）」按上面的规则发；「原样发送」客户端选哪档发哪档，上游不支持 xhigh 或 max 时会报错；「不发送」用于上游因这个参数报错的情况。托管账号的卡片不显示这一项。

Codex 经路由连 DeepSeek 时的档位换算也改成和 DeepSeek 官方一致：minimal、low 发 low，medium、high、xhigh 发 high，max 发 max。以前 low 会被提到 high，xhigh 会被提到 max。

**Antigravity、MiniMax Code 的用量记录有了耗时和首字时间。** 以前这两个应用的用量里没有速度和首字时间。以前导入的记录也会补上。

**Skills 的发现页和已安装页改成同一种行样式**（[#9081](https://github.com/farion1231/cc-switch/pull/9081)）。仓库名用小号等宽字放在名称旁边，不再显示目录路径；「打开文档」按钮移到最右边；「已安装 · N 个应用」改成「已安装 ›」。从发现页点「已安装」跳过去时，那一行会黄色闪两下再恢复。

**托盘里绑了账号的 Claude 官方卡显示账号**（[#9071](https://github.com/farion1231/cc-switch/pull/9071)）。以前副标题都是 `www.anthropic.com`，有好几张官方卡时分不出来。现在有备注显示备注，没有备注显示账号（邮箱，没有邮箱时显示组织名）；账号不在这台电脑上时仍显示官网。

**Claude Desktop 路由模式下，Haiku 档的模型名改成 `claude-haiku-5-5`**（[#9096](https://github.com/farion1231/cc-switch/issues/9096)）。Claude Desktop 把 `claude-haiku-4-5` 当成旧模型，Haiku 档选不了思考档位。上游本身是旧版 Claude Haiku 时不改。直连模式不受影响。

**Grok Build 补上了 grok-4.6-build、grok-4.7-build、grok-4.7-build-fast 的价格**（[#9026](https://github.com/farion1231/cc-switch/pull/9026)）。

**预设：** 新增 OpenAI API Key 预设、13 家供应商的 Gemini CLI / Antigravity 预设（[#9089](https://github.com/farion1231/cc-switch/issues/9089)），以及讯飞 Astron MaaS 按量付费的 Claude Code 预设（[#9036](https://github.com/farion1231/cc-switch/issues/9036)）。

### 修复

- **Windows 上进入轻量模式后，再次启动 CC Switch，主窗口不出来，托盘也没反应，重启也没用**（[#9090](https://github.com/farion1231/cc-switch/issues/9090)）。
- **经路由连 OpenAI 格式的上游、且上游对非流式请求也返回 SSE 时，切换模型报「Unable to validate model」**（[#9097](https://github.com/farion1231/cc-switch/pull/9097)、[#9095](https://github.com/farion1231/cc-switch/issues/9095)）。现在非流式请求会收到完整的 JSON 响应。
- **DeepSeek Harness 的 profile 通过符号链接指向同一个文件时，编辑供应商、MCP 一律报冲突**（[#9101](https://github.com/farion1231/cc-switch/pull/9101)、[#9100](https://github.com/farion1231/cc-switch/issues/9100)）。
- **Grok Build 的会话日志超过 50 MiB 后整个跳过，长会话的用量一直不统计**（[#9026](https://github.com/farion1231/cc-switch/pull/9026)、[#6660](https://github.com/farion1231/cc-switch/issues/6660)）。现在逐行读取，之后只读新增的部分。
- **Codex 的分支会话在父会话闲置一段时间后一直不导入，用量统计不到**（[#9093](https://github.com/farion1231/cc-switch/pull/9093)、[#9094](https://github.com/farion1231/cc-switch/issues/9094)）。
- **DeepSeek Harness、MiniMax Code、Kimi Code 在用量查询里测试官方余额或 Coding Plan 时提示「API key is empty」**（[#9108](https://github.com/farion1231/cc-switch/pull/9108)、[#9107](https://github.com/farion1231/cc-switch/issues/9107)）。已保存的查询本来就正常，只是测试和自定义模板读不到供应商的 Key 和地址。
- **供应商表单里，改了地址、Key、模型这些字段，再改下方的配置编辑器（或反过来），先改的内容有时被覆盖回去**（[#6777](https://github.com/farion1231/cc-switch/pull/6777)）。
- **启动时界面要等后台的会话用量同步做完才响应**（[#9098](https://github.com/farion1231/cc-switch/pull/9098)、[#9084](https://github.com/farion1231/cc-switch/issues/9084)）。
- **Codex 经 OpenRouter 用 DeepSeek V4 Flash 0731 时，对话里有图片就报 404**（[#6194](https://github.com/farion1231/cc-switch/pull/6194)、[#6176](https://github.com/farion1231/cc-switch/issues/6176)）。
- **Windows 上「本地环境检查」会打开 OpenCode 桌面版**（[#7027](https://github.com/farion1231/cc-switch/pull/7027)、[#6973](https://github.com/farion1231/cc-switch/issues/6973)）。
- **macOS 上添加供应商时，图标选择页的返回按钮被红绿灯挡住**（[#9076](https://github.com/farion1231/cc-switch/pull/9076)、[#9075](https://github.com/farion1231/cc-switch/issues/9075)）。
- **开着本地路由时，MiniMax Code、DeepSeek Harness 表单里拉取到的模型列表两秒后就消失**（[#9068](https://github.com/farion1231/cc-switch/pull/9068)）。
- **MiniMax Code、DeepSeek Harness、Kimi Code 的 Key 输入框用输入法输入时字母重复**（[#9069](https://github.com/farion1231/cc-switch/pull/9069)）。
- **用 mise 安装的 Claude Code，在授权中心添加 Claude 账号时报「default installation is ambiguous」。**
- **ChatGPT 登录真的过期时，CC Switch 一直当成临时错误重试，不提示重新登录**（[#9049](https://github.com/farion1231/cc-switch/pull/9049)）。同一个 PR 还修了 Gemini 的 `.env` 里 `export` 开头的泄漏凭据清不掉。

---

### 致谢

感谢 [@YUZHEthefool](https://github.com/YUZHEthefool)（编辑器互相覆盖、启动时界面不等数据库、DeepSeek V4 Flash 图片）、[@BingZi-233](https://github.com/BingZi-233)（编辑器互相覆盖的最初修复）、[@allenxu09](https://github.com/allenxu09)（Skills 行样式、托盘显示 Claude 账号）、[@thisTom](https://github.com/thisTom)（模型列表消失、输入法字母重复）、[@1clipse](https://github.com/1clipse)（Codex 分支会话用量）、[@kamanager2012](https://github.com/kamanager2012)（Grok Build 大会话）、[@MonsterXia](https://github.com/MonsterXia)（非流式切换模型）、[@yukitakasama](https://github.com/yukitakasama)（DeepSeek Harness 链接 profile）、[@KFCSZYWJ](https://github.com/KFCSZYWJ)（DeepSeek Harness 余额测试）、[@ZeroZ-lab](https://github.com/ZeroZ-lab)（全部刷新）、[@QIN2DIM](https://github.com/QIN2DIM)（图标选择页）、[@teddyli18000](https://github.com/teddyli18000)（OpenCode 桌面版环境检查）、[@syxscott](https://github.com/syxscott)（ChatGPT 登录过期、Gemini `.env`、土耳其语）的贡献。

感谢 [@noqualia](https://github.com/noqualia)、[@acelych](https://github.com/acelych)、[@AlexanderLIBH](https://github.com/AlexanderLIBH)、[@TeaDrink666](https://github.com/TeaDrink666)、[@CoolW2077](https://github.com/CoolW2077)、[@Aibeto](https://github.com/Aibeto)、[@lbigdate](https://github.com/lbigdate)、[@ayingafu](https://github.com/ayingafu)、[@tarnish233](https://github.com/tarnish233)、[@yadenox](https://github.com/yadenox) 报告问题、提供复现信息和修复思路。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@thynomex](https://github.com/thynomex)（「打开终端」跳过权限确认）、[@CupOfBread](https://github.com/CupOfBread)（图标选择页被红绿灯挡住）、[@YUZHEthefool](https://github.com/YUZHEthefool)（Grok Build 大会话逐行读取、关于页卡死、额度重置时间、Codex 模型目录）。也感谢 [@Owlbay](https://github.com/Owlbay) 最早提出把图标选择页改成内容区面板（[#8438](https://github.com/farion1231/cc-switch/pull/8438)）。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.22] - 2026-10-30

本版本新增对 DeepSeek Harness 的支持，它是 CC Switch 管理的第 14 个应用：供应商一起写进它的 Web 和 Desktop 配置，MCP、Skills、提示词同步给它，会话可以浏览，「应用」页可以安装、升级、卸载；还可以在授权中心登录 DeepSeek 账号、查看余额，用量也会统计。Oh My Pi 的用量现在也会统计。「打开终端」可以勾选跳过权限确认、追加启动参数，Codex 卡片也能打开终端；WebDAV 配置可以清除；Skills 可以打开目录、在发现页查看文档；GitHub Copilot 的 Claude 模型改走原生接口，提示缓存命中率大幅提高。另外修复了 macOS 上连了 OAuth 远程 MCP 时切换 Claude 账号失败、开了全局代理时添加 Claude 账号报 403、Claude Desktop 新会话默认用 Fable、MiniMax 周额度用完后不显示、没在用的供应商余额不自动刷新、请求被转回路由自己导致内存暴涨、Gemini 工具调用报 400、xAI 拒绝 Codex 0.163 的请求、请求日志里存下整页报错把数据库撑大等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### DeepSeek Harness

DeepSeek Harness（命令是 `dsh`）现在是一个独立的应用，有自己的供应商、MCP、Skills、提示词和会话（[#8795](https://github.com/farion1231/cc-switch/pull/8795)、[#8986](https://github.com/farion1231/cc-switch/pull/8986)）。配置在 `~/.dsh`，设了 `DSH_HOME` 时以它为准。

- **Web 和 Desktop 一起管理。** DeepSeek Harness 的网页版和桌面版各有一份配置（profile），CC Switch 把供应商和 MCP 同时写进两份，缺的那份会自动建好；已经初始化的 headless、acp 也一起写。侧栏只有一个 DeepSeek Harness，「已添加」标题旁注明 Web 和 Desktop 共用这份列表。某一份被手动改得和另一份不一样时，编辑会被拒绝并提示，不会覆盖你的改动。
- **供应商可以同时添加。** 和 OpenCode 一样是「添加」「移除」，多个供应商同时写进去，在 DeepSeek Harness 里选模型。支持 OpenAI Chat Completions、OpenAI Responses、Anthropic Messages 三种接口，预设来自 Pi 的目录。API Key 写进 DeepSeek Harness 自己的凭据文件 `.credentials.yaml`，配置里只放引用；配置里的其他插件设置原样保留，写入失败会回滚。
- **模型编辑。** 思考、图片输入用开关，上下文长度和最大输出单独填，和 Pi、Kimi Code 的模型行一样；DeepSeek Harness 还可以设置可选的思考档位和每个模型的接口兼容选项。OpenCode、MiniMax Code 的模型编辑也改成了这个样子。
- **DeepSeek 账号登录。** 在授权中心的 DeepSeek Harness 组用浏览器登录 DeepSeek 账号，显示余额和赠金；Web 和 Desktop 共用这份登录，在任一处登录或退出，两边同时生效。添加供应商时选「DeepSeek 官方登录」会跳到授权中心。登录后，账号以一张官方卡显示在「已添加」最前面，账号下的模型由 DeepSeek Harness 自己提供，这张卡不能编辑，退出登录后自动消失。
- **MCP、Skills、提示词。** 支持 stdio 和 Streamable HTTP 两种 MCP。
- **会话和用量。** 可以浏览 DeepSeek Harness 的会话（含思考过程和工具调用）；恢复和删除会话请在 DeepSeek Harness 里操作。用量从会话记录导入，走 DeepSeek 账号的请求在用量页单独显示为「DeepSeek 账号（OAuth）」。
- **「应用」页管理 DeepSeek Harness。** 用 npm 安装、升级、卸载 `@deepseek-ai/dsh`，卸载不删你的数据。
- DeepSeek Harness 不经过本地路由。

#### Oh My Pi 的用量统计

用量页现在会统计 Oh My Pi 的用量，有自己的应用分类（[#9046](https://github.com/farion1231/cc-switch/pull/9046)、[#8939](https://github.com/farion1231/cc-switch/issues/8939)）。子代理的用量、对话之外的模型调用也会算进去，首次导入会包括以前的子代理会话。Oh My Pi 和 Pi 用同一个会话目录时，各自只导入自己的会话。Pi 已导入的数据不用重新导入。

#### 「打开终端」可以跳过权限确认、追加启动参数

「打开终端」对话框多了两项（[#9008](https://github.com/farion1231/cc-switch/issues/9008)）：

- **跳过权限确认。** 勾选后 Claude Code 和 Antigravity 以 `--dangerously-skip-permissions` 启动，Codex 以 `--dangerously-bypass-approvals-and-sandbox` 启动。默认不勾。
- **附加参数（可选）。** 填 `--debug`、`--append-system-prompt "Be concise"` 这类参数，接在启动命令后面。用空格分隔，含空格的值用引号括起来，最多 16 个。参数只作为参数传给程序，不会被当成命令执行。

两项都只用于这次打开的终端，不写进任何配置；终端打开成功后，CC Switch 会按应用记住你的选择。

#### Codex 卡片也能「打开终端」

以前 Codex 卡片上没有这个按钮。现在第三方卡片打开的终端只用这张卡：以 `codex -c ...` 启动，不改 `config.toml`，Key 通过环境变量传入，不出现在命令行里。当前供应商在 `config.toml` 里留下的设置会尽量改成不影响这张卡的值，改不了的（比如请求头、指定的 profile）会提示先切到这张卡再打开，避免当前供应商的 Key 被发到别处。当前使用中的卡直接启动 `codex`。

#### 清除 WebDAV 配置

以前配好 WebDAV 同步后，只能关掉自动同步，地址、账号、密码一直留在本机（[#8977](https://github.com/farion1231/cc-switch/issues/8977)）。现在 WebDAV 同步设置里有「清除配置」按钮，确认后从本机删除这些信息并停止自动同步；云端已上传的数据不会删除。

#### Skills：打开目录、复制名称、查看文档

- **已安装的 Skill**（[#8993](https://github.com/farion1231/cc-switch/pull/8993)）：⋯ 菜单里可以「打开目录」，在文件管理器里打开这个 Skill 的文件夹；点击 Skill 名称就能复制名称。原来的「复制目录名」去掉了。
- **发现页**（[#9039](https://github.com/farion1231/cc-switch/issues/9039)）：每一行多了「打开文档」按钮，安装前可以先看说明，没有文档时打开仓库主页。

### 改进

**GitHub Copilot 的 Claude 模型提示缓存命中率大幅提高**（[#8908](https://github.com/farion1231/cc-switch/pull/8908)）。以前 Copilot 的 Claude 模型一律转成 Chat Completions 格式发送，会丢掉缓存标记，Claude Code 在对话中途插入的系统消息还会打断缓存。现在 Copilot 支持原生 Anthropic 接口的模型直接走原生接口，Copilot 企业版长会话的缓存命中率实测从约 35% 提高到约 95%。

**添加、启用、停用、删除 Skill 仓库时，只重新读取这一个仓库**（[#8907](https://github.com/farion1231/cc-switch/pull/8907)、[#1426](https://github.com/farion1231/cc-switch/issues/1426)），不再把所有仓库重新下载一遍。点刷新按钮仍会全部重新读取。

**托盘和用量设置里也能看到绑了账号的 Claude 官方卡额度。** 以前只有卡片上显示，托盘里没有，用量设置弹窗还显示成未启用。

**Claude Desktop 的路由服务也接受 `x-api-key` 传令牌**（[#5123](https://github.com/farion1231/cc-switch/pull/5123)），令牌校验改成固定耗时的比较（[#7488](https://github.com/farion1231/cc-switch/pull/7488)、[#7482](https://github.com/farion1231/cc-switch/issues/7482)）。

**Claude 配置目录在 WSL 里时，授权中心直接说明暂不支持 Claude 账号**，「添加账号」「重新登录」不可用。以前会让你改用「打开终端」，但这时打开的是 Windows 里的 Claude Code，同样用不了。

**MCP、Skills 列表悬停勾选框时不再同时弹出两个提示**；问号帮助卡片改为显示在右边，不再挡住鼠标，长内容会换行、在卡片里滚动（[#8593](https://github.com/farion1231/cc-switch/pull/8593)）。

**从别处跳到授权中心的某一组时，页面其他部分不再跟着移动**（[#8964](https://github.com/farion1231/cc-switch/pull/8964)）。

**OpenCode、OpenClaw、Hermes 的配置文件读不了时，供应商页会显示错误**（[#9044](https://github.com/farion1231/cc-switch/issues/9044)）。以前页面像从没配置过一样空着，添加供应商失败后才看到报错，还会留下一条多余的记录。

**托管的 ChatGPT、xAI 账号登录过期时，提示改为「请在授权中心重新登录这个账号」。** 以前提示运行一条并不存在的命令。

**预设：** 新增 OspreyAI、讯飞星火 Astron Coding Plan 的 Claude Code 预设（[#9036](https://github.com/farion1231/cc-switch/issues/9036)）；TokenFlux 改用新域名 tokenflux.com，tokenflux.dev 作为备用地址。

### 修复

- **macOS 上连了需要 OAuth 登录的远程 MCP 时，切换 Claude 账号报「Claude Code 的登录信息太大，无法写入钥匙串，没有切换」**（[#9002](https://github.com/farion1231/cc-switch/issues/9002)）。MCP 的登录信息和账号存在同一个钥匙串条目里，超过了一次写入的长度上限。现在超长时改用和 Claude Code 一样的写法。
- **开了全局代理时，在授权中心添加 Claude 账号，浏览器登录成功后报 403**（[#9038](https://github.com/farion1231/cc-switch/issues/9038)）。换取令牌是 Claude Code 自己完成的，以前它没有用到全局代理。现在 CC Switch 运行 Claude Code 登录、查额度时会把全局代理传给它（SOCKS 代理 Claude Code 不支持，不传）。
- **Claude Desktop 新会话默认用 Fable，而且模型顺序每次启用配置都会变**（[#7491](https://github.com/farion1231/cc-switch/pull/7491)、[#7457](https://github.com/farion1231/cc-switch/issues/7457)、[#8973](https://github.com/farion1231/cc-switch/issues/8973)）。Claude Desktop 把模型列表里的第一个当默认模型，以前按字母顺序写。现在按界面上 Sonnet、Opus、Fable、Haiku 的顺序写，新会话默认用 Sonnet 档。
- **MiniMax 周额度用完后，卡片和托盘里不再显示周额度，5 小时额度刚重置时看起来像额度全满**（[#8124](https://github.com/farion1231/cc-switch/pull/8124)、[#8123](https://github.com/farion1231/cc-switch/issues/8123)）。现在显示为红色的「已用完」和周额度重置倒计时。
- **没在用的供应商设了自动查询间隔，余额也不刷新**（[#8342](https://github.com/farion1231/cc-switch/pull/8342)、[#8335](https://github.com/farion1231/cc-switch/issues/8335)）。
- **上游地址填成了路由自己的地址时，请求被无限转回路由，内存不断增长**（[#8598](https://github.com/farion1231/cc-switch/pull/8598)）。现在直接报配置错误。
- **Claude Code 经路由连 Gemini 时，工具调用后报 400**：签名放错位置报「Unknown name thoughtSignature」（[#6690](https://github.com/farion1231/cc-switch/pull/6690)）；CC Switch 重启后或较早的轮次丢了签名，Gemini 3 以上拒绝请求（[#6833](https://github.com/farion1231/cc-switch/issues/6833)）；Vertex 上工具结果后面跟着文字时报「Requests ending with a model turn are not supported」（[#8988](https://github.com/farion1231/cc-switch/issues/8988)）。
- **Claude Code 经路由转 OpenAI Responses 时，WebSearch 带屏蔽域名就直接报 400**（[#8979](https://github.com/farion1231/cc-switch/issues/8979)）。现在 API Key 接入的 Responses 上游会原样传过去；ChatGPT 官方登录的路由不支持屏蔽域名，仍会明确报错。
- **Codex 0.163 以上经路由连 xAI 时报 400**（[#8997](https://github.com/farion1231/cc-switch/pull/8997)、[#8996](https://github.com/farion1231/cc-switch/issues/8996)）。
- **Codex 的 `config.toml` 里有 `[[skills.config]]` 这类数组表时，第三方供应商的地址被写进了这张表里**（[#9029](https://github.com/farion1231/cc-switch/pull/9029)、[#9023](https://github.com/farion1231/cc-switch/issues/9023)）。
- **OpenCode 新格式（V2）的供应商「检测连通」报缺少 `options.baseURL`**（[#8969](https://github.com/farion1231/cc-switch/issues/8969)）。
- **上游报错时，请求日志存下整页 HTML 报错，数据库和备份越来越大**（[#9010](https://github.com/farion1231/cc-switch/pull/9010)、[#6706](https://github.com/farion1231/cc-switch/issues/6706)）。现在每条只存前 4096 个字符；已经存下的旧记录这次不清理。
- **Windows 上用 MyDockFinder 这类第三方任务栏时，点托盘图标没反应**（[#8729](https://github.com/farion1231/cc-switch/pull/8729)、[#8565](https://github.com/farion1231/cc-switch/issues/8565)）。
- **Kimi Code 0.43.0 以前的版本在「应用」页升级后版本不变**（[#9032](https://github.com/farion1231/cc-switch/issues/9032)）。旧版本没有自动确认升级的选项，现在改用安装它的包管理器，或重新运行官方安装脚本。
- **「应用」页里，程序文件在但运行不起来的应用，分在「已安装」组里却显示「未安装」。** 现在显示为「无法运行」，并给出原因。
- **Antigravity 的 CLI 和 IDE 都装了时，在 IDE 里继续的旧会话用量不更新、会话打不开**（[#8941](https://github.com/farion1231/cc-switch/issues/8941)）。

### 升级说明

**数据库版本从 23 升到 24**，为 MCP 和 Skills 增加 DeepSeek Harness 的开关。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。

- DeepSeek Harness 默认显示在侧栏，不用的话可以在「应用」页关掉「在侧栏显示 DeepSeek Harness」。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)、[@yang227](https://github.com/yang227)、[@Byzhazha](https://github.com/Byzhazha)、[@YUZHEthefool](https://github.com/YUZHEthefool)（DeepSeek Harness 支持、账号登录与用量统计）、[@shimenga](https://github.com/shimenga)、[@allenxu09](https://github.com/allenxu09)（Oh My Pi 用量统计；allenxu09 还做了第三方任务栏的托盘点击、Skill 仓库按需读取）、[@linghaoSu](https://github.com/linghaoSu)（Copilot 原生接口）、[@hekuanga](https://github.com/hekuanga)（Gemini 签名位置）、[@SailingLoong](https://github.com/SailingLoong)（Claude Desktop 模型顺序）、[@John1Tang](https://github.com/John1Tang)、[@yukitakasama](https://github.com/yukitakasama)（Claude Desktop 令牌校验）、[@cenglin123](https://github.com/cenglin123)（MiniMax 周额度）、[@deefery](https://github.com/deefery)（xAI 请求）、[@szupzj18](https://github.com/szupzj18)（Codex 数组表）、[@zayokami](https://github.com/zayokami)（请求日志报错截断）的贡献。funkpopo 还做了 Skills 打开目录、余额自动刷新、帮助提示、路由自环检测和授权中心跳转。

感谢 [@MTpupil](https://github.com/MTpupil)、[@router0mail](https://github.com/router0mail)、[@AceGain](https://github.com/AceGain)、[@foxbye](https://github.com/foxbye)、[@xzxiaoshan](https://github.com/xzxiaoshan)、[@CYRickyArAr](https://github.com/CYRickyArAr)、[@Justinckkk](https://github.com/Justinckkk)、[@bzqCoding](https://github.com/bzqCoding)、[@failedman-1](https://github.com/failedman-1)、[@leoXu-612](https://github.com/leoXu-612)、[@xyzper](https://github.com/xyzper)、[@TeaDrink666](https://github.com/TeaDrink666)、[@hedandan1989](https://github.com/hedandan1989)、[@xthomaswang](https://github.com/xthomaswang)、[@yeuxuan](https://github.com/yeuxuan)、[@JasonDing1024](https://github.com/JasonDing1024)、[@didahapy-ux](https://github.com/didahapy-ux)、[@lbigdate](https://github.com/lbigdate)、[@reboom](https://github.com/reboom)、[@sojo-negai](https://github.com/sojo-negai)、[@muchenkezhan](https://github.com/muchenkezhan) 报告问题、提供复现信息和修复思路。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@HP-network](https://github.com/HP-network)、[@jzcangshu](https://github.com/jzcangshu)、[@HadesScience](https://github.com/HadesScience)、[@cc-claws](https://github.com/cc-claws)。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.21] - 2026-10-26

本版本为 Claude Code 增加了多个官方订阅账号的切换：在授权中心添加几个 Claude 账号，每张官方卡选一个，切到哪张卡，Claude Code 就用哪个号；想几个号同时用，从卡片上「打开终端」，那个终端固定用卡片上的号。登录走 Claude Code 官方的流程，令牌只留在本机的 Claude Code 里，CC Switch 不上传、不刷新、不登出。绑了账号的卡片和授权中心都会显示每个号的套餐和剩余额度。另外，「打开终端」挪到了卡片上，Codex 的模型列表可以拖动排序，轻量模式重启后保持。修复了托管 ChatGPT 账号重启后误报登录过期、Codex 经路由时请求发到了别的地址、Codex 的 MCP 配置里多出 `timeout` / `autoApprove`、npm 12 下 OpenCode 和 Grok Build 装不好、Kimi Code 用量的时间不对、Oh My Pi 的 `models.yml` 里有 `&`、`*`、`!` 时无法编辑等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### 在多个 Claude 官方订阅账号之间切换

手上有不止一个 Claude 订阅（比如个人 Max 和公司 Team，或者多个 Pro 账号）时，以前只能在 Claude Code 里 `/logout` 再 `/login`，或者自己给每个号建配置目录。现在可以在 CC Switch 里管理多个号（[#1928](https://github.com/farion1231/cc-switch/issues/1928)）。

图文用法和逐条的合规对照见 **[使用 CC Switch 切换多个 Claude 官方订阅以及合规问题](https://github.com/farion1231/cc-switch/blob/main/docs/guides/claude-official-accounts-guide-zh.md)**。

**安全与合规。** 订阅账号交给工具管理，最要紧的是令牌安全、不违反 Anthropic 的条款。这个功能按 Claude Code 官方文档的做法实现，令牌始终只在你本机的 Claude Code 里：

- **登录走官方流程。** 添加账号时运行的是 Claude Code 自带的 `claude auth login --claudeai`，密码和授权都在 claude.ai 的官方页面完成。CC Switch 没有自己的 Claude 登录，也没有自己的 OAuth 客户端。Anthropic 的[法律与合规页](https://code.claude.com/docs/en/legal-and-compliance#authentication-and-credential-use)要求 Claude 账号的登录必须通过 Anthropic 自己的流程完成，并且明确不限制用户用自己的订阅登录未经修改的 Claude Code。
- **多账号用的是官方推荐的方法。** 每个号一个独立的配置目录，用 `CLAUDE_CONFIG_DIR` 区分，和 Claude Code [认证文档](https://code.claude.com/docs/en/authentication#log-in-with-multiple-accounts)里「Log in with multiple accounts」一节的方法一样，CC Switch 只是替你建好目录、打开终端。
- **令牌不离开本机。** 令牌只存在 Claude Code 自己的位置（macOS 的钥匙串，Linux、Windows 的 `.credentials.json`），不上传，不随云同步，也不写进 CC Switch 的数据库。CC Switch 自己只记邮箱、组织、套餐这类账号资料和登录过期时间，不记令牌。
- **不替你发请求。** CC Switch 没有服务器，不用订阅令牌调用模型；对话请求都由本机未经修改的 Claude Code 直接发给 Anthropic，用量计在你自己的账号上。查额度时在本机直接查 Anthropic 官方的额度接口，和 Claude Code 自己的 `/usage` 查的是同一份数据。
- **不刷新、不登出、不改 Claude Code。** 令牌一律由 Claude Code 自己刷新。删除账号只删 CC Switch 为它建的目录（macOS 上连同这个目录在钥匙串里的条目），不会让这个号在任何地方退出登录。CC Switch 不修改 Claude Code 的程序文件。
- **只管你自己的账号。** 不按额度自动轮换账号，也不提供把订阅共享给别人的功能。

切卡即切号会在本机 Claude Code 的存储位置之间移动登录（只按 Claude Code 自己的格式），官方文档没有专门讲到这种用法。只想用文档写明的方式的话，卡片保持「跟随 Claude Code 登录」，其他号只从卡片「打开终端」使用。

**怎么用：**

- **添加账号。** 在授权中心的 Claude 组点「添加账号」。浏览器会打开 claude.ai 的官方授权页，登录后账号自动出现在列表里。浏览器授权后回不到本机时，可以把地址栏里的地址或页面上的代码粘贴回来。每个号的目录互不干扰，会同步你在 `~/.claude` 里的设置、MCP 和 `CLAUDE.md`（登录凭据和路由相关的设置除外）。
- **给官方卡选账号。** Claude 官方卡的「登录方式」下拉和 Codex 官方卡一样：上面是已登录的账号，下面是「添加或管理 Claude 账号」（跳到授权中心）和「跟随 Claude Code 登录」。一个号建一张卡就行。
- **切卡即切号。** 切到选了账号的官方卡时，CC Switch 把这个号的登录放进 Claude Code 默认读取的位置，原来那个号放回它自己的目录。终端、IDE 插件、脚本里的 `claude` 都改用这个号，已经在运行的 Claude Code 也会立即跟着换，不用重启。切到选了账号的官方卡时，现在的登录如果还不在授权中心会先收进来。切换时持有 Claude Code 自己的锁；切换中途 CC Switch 意外退出的话，下次切换或启动时会自动补完或撤回。选「跟随 Claude Code 登录」的卡不碰登录，不添加账号的人不受影响。
- **几个号同时用。** 在选了账号的卡上「打开终端」，这个终端固定用卡片上的号，之后切换卡片不影响它。
- **套餐和额度。** 卡片副标题显示账号和套餐（如 `Max 20x`），登录需要更新时带一个提示；卡片底部默认显示这个号的剩余额度，授权中心里每个号也有一样的额度列。不在用的号令牌过期时，CC Switch 在它的目录里运行一次 Claude Code 自带的 `claude -p /usage`（每个号最多 10 分钟一次），由 Claude Code 自己刷新登录、查询额度，CC Switch 只读结果。`/usage` 不调用模型，不消耗对话额度。没选账号的官方卡也会显示当前登录的套餐。

几点注意：

- 切号后正在用的 Remote Control 会断开；换号后第一条消息要重建提示缓存，会慢一点、多用一点额度。
- 在设置里覆盖了 Claude 配置目录（包括指向 WSL）时，切卡不会切换登录，界面会提示改用「打开终端」。

#### Codex 的模型列表可以拖动排序

Codex 供应商表单里的模型列表，每行开头有拖动手柄，可以用鼠标或键盘调整顺序（[#8870](https://github.com/farion1231/cc-switch/issues/8870)）。这个顺序就是 Codex 里 `/model` 菜单的顺序。第一行代表默认模型时，拖到第一行的模型成为新的默认模型。以前要删掉再加回来才能挪位置。

### 改进

**「打开终端」挪到卡片上。** 以前在 ⋯ 菜单里，现在是「编辑」左边的一个图标按钮。悬停提示是「以此供应商打开终端」，终端固定用这张卡时（填了自己的地址和 Key 的卡、选了 Claude 账号的官方卡）会写「（环境隔离）」。

**授权中心每组的「添加账号」按钮固定在标题右边。** 以前没有账号时按钮会挪到空白提示里，几组卡片的按钮高低不一。ChatGPT 的登录方式改成按钮旁边的一个小下拉。标题里的「删除全部账号」菜单去掉了，账号在各自那一行的菜单里删除。各个账号的额度条现在对齐，长度一致。

**轻量模式重启后保持。** 在轻量模式下退出 CC Switch，下次启动仍是轻量模式，不再弹出主界面。从 `ccswitch://` 链接冷启动时照常打开主界面，好显示导入对话框。

**Hermes 卡片显示「默认」，「设为默认」移到 ⋯ 菜单里。** Hermes 把添加的供应商都写进 `config.yaml`，当前那家只是默认值，和 OpenClaw、OpenCode、Kimi Code 一样。以前的电源图标「启用」按钮看起来像开关。

**卡片变成「使用中」时，用量一栏不再左右挪动。**

**MCP 选了 SSE 时提示哪些应用不支持**（[#8882](https://github.com/farion1231/cc-switch/issues/8882)）。Codex 只支持 stdio 和 HTTP，会把 SSE 地址当作 HTTP 连接，服务端只支持 SSE 时连不上；Pi 和 Antigravity 保存时会报错。现在「写入到」下面会提前提示。

**Claude Desktop 的上游地址填 `githubcopilot.com` 时，上游格式显示为「由路由按模型自动选择」**（[#8838](https://github.com/farion1231/cc-switch/pull/8838)），和选 GitHub Copilot 供应商时一样。

**OpenCode 的 OMO、OMO Slim 卡片不再显示「检测连通」**（[#8842](https://github.com/farion1231/cc-switch/pull/8842)）。它们只是代理和模型的对应关系，没有地址可测，以前点了会报错。

**土耳其语翻译补全**（[#8836](https://github.com/farion1231/cc-switch/pull/8836)）。

**预设：** DeepSeek 一律改用 Flash 模型；Kimi 官方预设加入 K3.1 Pro 和 K3.1 Pro HighSpeed，可以选 low / high / max 思考程度（[#8867](https://github.com/farion1231/cc-switch/issues/8867)）；OpenClaw 的 MiniMax M3.1 Flash 可以选 max；新增 ClinePass（[#8885](https://github.com/farion1231/cc-switch/issues/8885)）、TeamoRouter Claude（[#8266](https://github.com/farion1231/cc-switch/pull/8266)）；Claude Desktop 的 OpenCode Go 改用官方文档的地址，额度也能查了（[#8720](https://github.com/farion1231/cc-switch/pull/8720)、[#8779](https://github.com/farion1231/cc-switch/issues/8779)）。

### 修复

- **托管 ChatGPT 账号重启后显示「登录已过期」、不能切换，过一会儿又自己好了**（[#8901](https://github.com/farion1231/cc-switch/issues/8901)）。以前刷新登录时遇到任何 HTTP 403 都当成登录失效，网络错误也显示成过期。现在和 Codex CLI 一样，只有 401 或明确的令牌失效错误才算过期；一时的网络问题照常重试，额度保留上一次的结果。托盘切换后，主界面里查询失败的额度也会重新查询。
- **Codex 经本地路由时，请求发到了别的地址**（[#8849](https://github.com/farion1231/cc-switch/pull/8849)、[#8848](https://github.com/farion1231/cc-switch/issues/8848)）。`config.toml` 里有多个供应商表、或上面有一行注释掉的旧地址时，以前取的是文本里第一个 `base_url`，会带着选中供应商的 Key 发到别处。现在按 `model_provider` 选中的那张表取地址。
- **Codex 远程压缩的用量有时漏记**（[#8879](https://github.com/farion1231/cc-switch/pull/8879)）。
- **Codex 的 MCP 配置里多出 `timeout`、`autoApprove`，Codex 桌面版报未知设置，`--strict-config` 拒绝加载**（[#8843](https://github.com/farion1231/cc-switch/issues/8843)）。这两个字段是别的客户端的，以前原样写进了 `config.toml`，手动删掉下次同步又会写回来。现在写给 Codex 时去掉，其他应用不受影响。
- **Codex 经中转连到多个 Azure 资源时，会话中途报 400「created under a different Azure OpenAI resource」，无法继续**（[#8877](https://github.com/farion1231/cc-switch/issues/8877)）。现在收到这个错误后重试一次，去掉历史记录的条目 ID。正常的请求不受影响。
- **ClinePass 这类把 Chat Completions 结果包在 `data` 里返回的上游，非流式请求报 422「No choices in response」**（[#5658](https://github.com/farion1231/cc-switch/issues/5658)）。
- **npm 12 下，「应用」页装的 OpenCode 在 Windows 上报「与你运行的 Windows 版本不兼容」，Grok Build 升级后仍在跑旧版本**（[#8863](https://github.com/farion1231/cc-switch/issues/8863)）。npm 12 默认不运行安装脚本，这两个包要靠它放置真正的程序。现在安装和升级时允许它们的安装脚本。
- **Windows 上 Hermes 在「应用」页显示成两处安装**（[#8839](https://github.com/farion1231/cc-switch/issues/8839)）。同一目录里遗留的 `hermes.cmd` 不再算一处安装。
- **Kimi Code 的用量，一整轮对话的请求时间都一样，按小时统计时挤在最后一小时**（[#8899](https://github.com/farion1231/cc-switch/issues/8899)）。现在按每次请求完成的时间记。已导入的记录在会话文件下次变化时会更正。
- **Oh My Pi 的 `models.yml` 里有 `name: Search & Fetch` 这类含 `&`、`*`、`!` 的值时，保存供应商时报「此 YAML 使用了 CC Switch 无法安全编辑的格式或语法」**（[#8897](https://github.com/farion1231/cc-switch/issues/8897)）。
- **`~/.gemini/.env` 里写成 `export GEMINI_API_KEY=...` 时，导入后没有 Key，切回默认供应商还会把它从文件里删掉**（[#8862](https://github.com/farion1231/cc-switch/pull/8862)、[#8861](https://github.com/farion1231/cc-switch/issues/8861)）。
- **从启用了提示词的项目切到没有提示词的项目，原来的提示词没有停用。**
- **用量统计页展开或收起侧栏时，趋势图右边缘跳动**（[#8548](https://github.com/farion1231/cc-switch/pull/8548)）。

---

### 致谢

感谢 [@L4XB](https://github.com/L4XB)（Codex 路由地址、Gemini `export` 写法）、[@syxscott](https://github.com/syxscott)（Codex 远程压缩用量）、[@jlxzl](https://github.com/jlxzl)（Claude Desktop 的 OpenCode Go 地址）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Claude Desktop 的 Copilot 地址识别）、[@VipCrazyMaster](https://github.com/VipCrazyMaster)（OMO 卡片的连通检测）、[@allenxu09](https://github.com/allenxu09)（用量趋势图）、[@alkank](https://github.com/alkank)（土耳其语翻译）、[@2867297362mjb-sketch](https://github.com/2867297362mjb-sketch)（TeamoRouter 预设）、[@zayokami](https://github.com/zayokami)（路由端到端测试）、[@Ming-Sir-69](https://github.com/Ming-Sir-69)（Windows 编译修复）、[@SaladDay](https://github.com/SaladDay)（issue 与 PR 模板、CI）的贡献。

感谢 [@chunliang7258](https://github.com/chunliang7258)、[@Lightly20110815](https://github.com/Lightly20110815)、[@Catcaca11j](https://github.com/Catcaca11j)、[@xovow](https://github.com/xovow)、[@Haoxuan1016](https://github.com/Haoxuan1016)、[@karenepitaya](https://github.com/karenepitaya)、[@lwdreamroom](https://github.com/lwdreamroom)、[@QingYunA](https://github.com/QingYunA)、[@bamboodew](https://github.com/bamboodew)、[@Little-TBS](https://github.com/Little-TBS)、[@sojo-negai](https://github.com/sojo-negai)、[@ppdragon2026](https://github.com/ppdragon2026)、[@smart-wcm](https://github.com/smart-wcm)、[@oscarachiang](https://github.com/oscarachiang) 报告问题、提供复现信息和修复思路。

特别感谢 [@octo-patch](https://github.com/octo-patch)：你的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.20] - 2026-10-24

本版本新增对 Oh My Pi 的支持，它是 CC Switch 管理的第 13 个应用：多个供应商可以同时写进它的 `models.yml`，MCP、Skills、提示词同步给 Oh My Pi，会话可以浏览和恢复，「应用」页可以安装、升级、卸载 Oh My Pi。「应用」页分成「已安装」「未安装」两组，已安装的应用可以拖动排序，侧栏跟着这个顺序。Kimi 官方账号的卡片现在可以编辑模型、从 Kimi Code 里移除；托管的 ChatGPT 账号可以用浏览器登录。另外修复了 DeepSeek 余额用完后显示成「套餐已过期」、Kimi Code 子代理的用量没有统计、Skills 更新一直报 HTTP 429、Pi 的 API Key 写成环境变量引用时额度查询 401、Claude Code 会话标题显示成 `<local-command-stdout>`、Linux 上开启应用级窗口按钮后页头拖不动等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### Oh My Pi

Oh My Pi（命令是 `omp`）现在是一个独立的应用，有自己的供应商、MCP、Skills、提示词和会话（[#6747](https://github.com/farion1231/cc-switch/pull/6747)、[#8308](https://github.com/farion1231/cc-switch/pull/8308)）。配置在 `~/.omp/agent`，用了命名 profile 时在 `~/.omp/profiles/<名称>/agent`；也可以在设置里改成别的目录。

- **供应商可以同时启用。** 和 Pi 一样，卡片上是「启用」「移除」，多个供应商同时写进 `models.yml`，在 Oh My Pi 里选用。只改 CC Switch 写的那一条，文件里其他内容原样保留；用了 YAML 锚点、标签这类写法的条目不会被重写，会提示你手动修改。
- **写入前按 Oh My Pi 的规则检查。** Oh My Pi 只要有一条供应商不合规，就会停用所有自定义供应商，所以填了它不接受的值，保存时会直接提示，不会写进去。只有旧版的 `models.json`、还没有 `models.yml` 时，会提示你先运行一次 `omp`，让它自己迁移，不会新建文件挤掉你原来的供应商。
- **添加供应商。** 表单和 Pi 共用，预设也来自 Pi 的目录；「获取模型列表」后在弹窗里勾选模型。「模型自动发现」（让 Oh My Pi 自己去接口查有哪些模型）和请求头、兼容选项一起放在「高级选项」里。API Key 可以写环境变量名，查询额度时 CC Switch 会按 Oh My Pi 的规则取出实际的值。
- **MCP、Skills、提示词。** MCP 写进 `mcp.json`，Skills 装进 Oh My Pi 自己的技能目录，提示词写进 `AGENTS.md`。Oh My Pi 还会从其他工具的目录里找 MCP 和技能，实际加载的可能比 CC Switch 里列出的多，MCP 和 Skills 页 Oh My Pi 一列的说明里有解释。
- **会话。** 可以浏览和恢复 Oh My Pi 的会话，预览里能显示项目里的图片。
- **「应用」页管理 Oh My Pi。** 用官方安装脚本安装（装了 Bun 就用 Bun，没装就下载官方的二进制），升级运行 `omp update`（用 Homebrew 装的仍然走 Homebrew），可以卸载。
- Oh My Pi 不经过本地路由，也暂不统计用量。

#### 托管 ChatGPT 账号可以用浏览器登录

在授权中心或 Codex 的供应商表单里添加托管 ChatGPT 账号时，可以在「登录方式」里选「浏览器登录」（[#8288](https://github.com/farion1231/cc-switch/pull/8288)、[#8284](https://github.com/farion1231/cc-switch/issues/8284)）。有些企业工作区关掉了设备代码登录，这些账号以前加不进来；重新登录也可以用浏览器。「设备代码登录」仍然可选。

### 改进

**「应用」页分成「已安装」「未安装」两组。** 每组标题带数量，没有应用的组不显示；刚打开、还在检测时先显示一整张表，检测完再分组，行不会一个个跳。Claude Desktop 没有命令可查，按是否装了 Desktop 来分组，行里照旧写是否已接入 CC Switch。

**已安装的应用可以拖动排序。** 鼠标移到某一行上，行首会出现拖动手柄，和供应商卡片排序一样。侧栏和默认打开的应用都跟着这个顺序；顺序只存在本机，不随云同步。

**Kimi 官方账号的卡片可以编辑和移除。** 以前官方卡片只能在授权中心管理，模型停在登录时的那一份。现在可以编辑卡片：连接和登录仍由授权中心管，这里只改模型，「获取模型列表」读取这个账号当前可用的官方模型，带上官方的上下文窗口、能力和思考档位。官方卡片也可以像其他 Kimi 供应商一样从 Kimi Code 里「移除」，卡片和登录都保留，再点「添加」就恢复；要删除，先移除，或者到授权中心删。

**没有 Kimi Code 套餐的 Kimi 账号显示「未订阅」。** 以前授权中心和官方卡片的额度一栏是空的，看起来像查询失败。

**余额用完也显示金额。** 余额为零或欠费时，供应商卡片和托盘以前只写「余额已用完」，看不出欠了多少，红字也和「额度查询失败」分不清。现在一律显示「余额 <金额>」，为零或负数时卡片上整行变红、托盘里变成橙色，和以前一样。

**额度查询失败的中文提示改成「额度查询失败」**（以前是「额度没查到」），供应商卡片、授权中心和托盘一起改。

**Pi 获取模型列表后在弹窗里勾选。** 以前只能逐行从下拉框里选，现在和 OpenCode、Codex、Kimi Code 一样弹出列表，勾选的模型自动加成一行，从预设或 models.dev 补上参数；取消勾选会删掉对应的行。逐行的下拉框还在。

**Pi 的请求头和兼容选项收进「高级选项」。** 默认收起，和 Claude Code、Codex 的表单一致；兼容选项的说明改成了白话。

**Claude Code、Claude Desktop 选 GitHub Copilot 供应商时，上游格式显示为「由路由按模型自动选择」**（[#8196](https://github.com/farion1231/cc-switch/pull/8196)、[#8195](https://github.com/farion1231/cc-switch/issues/8195)）。Copilot 的上游格式本来就按模型自动选，以前表单里还能手选，选了也不生效。

**用量页明细页签的数量一次全显示。** 以前「模型」页签要点开才有数量，切换应用时三个数量会消失再出现，页签栏跟着跳。

**价格表新增 Kimi K3.1 Pro 和 K3.1 Pro HighSpeed。**

**土耳其语翻译补全**（[#8616](https://github.com/farion1231/cc-switch/pull/8616)）。

**预设：** 各家预设的模型更新到当前的最新型号，填上 Key 就能用。

### 修复

- **DeepSeek 余额为零或欠费时，卡片和托盘显示「套餐已过期」，余额数字不见了**（[#8812](https://github.com/farion1231/cc-switch/issues/8812)）。DeepSeek 返回的「是否可用」只表示余额够不够调用，余额一到零就变成否，Key 本身仍然有效。现在照常显示余额；Key 真的失效时，仍按认证失败提示。
- **Kimi Code 子代理的用量没有统计进来**（[#8792](https://github.com/farion1231/cc-switch/issues/8792)）。Kimi Code 把每个子代理的记录写在单独的文件里，以前只读了主代理的那份。现在每个子代理都会导入，按每次调用记账，不会和主代理的汇总重复计算。
- **Antigravity 子代理和 ACP 会话的用量记成未知模型**（[#8693](https://github.com/farion1231/cc-switch/pull/8693)）。现在从 agy 本地的对话数据库里找回模型（只读，不会等 agy 写完）。
- **Skills 安装或更新一直报 HTTP 429**（[#8813](https://github.com/farion1231/cc-switch/issues/8813)）。下载 GitHub 仓库压缩包时没带 User-Agent，GitHub 对这类请求限流更严，多人共用一个出口 IP 时更容易碰到。现在会带上 `CC-Switch/<version>`。
- **Pi 的 API Key 写成 `$NAME`、`${NAME}` 这类环境变量引用时，额度和余额查询报 401**（[#8822](https://github.com/farion1231/cc-switch/issues/8822)）。以前把引用原样当成 Key 发出去，现在按 Pi 的规则取出变量的值；变量没设置时，也不会再把引用当成 Key 发出去。`!command` 形式的 Key，CC Switch 仍然不会执行。取出的值只用于这次查询，不写回配置。
- **Claude Code 会话在会话管理里的标题显示成 `<local-command-stdout>Set model to opus</local-command-stdout>`**（[#8799](https://github.com/farion1231/cc-switch/pull/8799)、[#8798](https://github.com/farion1231/cc-switch/issues/8798)）。会话一开头运行了 `/model`、`/effort` 这类本地命令时，标题会这样；最后运行了本地命令时，列表里显示的最后一条消息也是命令输出。现在会跳过这些记录。
- **Linux 上开启「启用应用级窗口按钮」后，页头拖不动窗口，窗口边缘也没有缩放光标**（[#8092](https://github.com/farion1231/cc-switch/pull/8092)、[#8091](https://github.com/farion1231/cc-switch/issues/8091)）。
- **Codex 经 Chat 上游时，带图片的孤立工具结果里，占位文字说图片在「下一条消息」里，实际并没有这条消息**（[#8157](https://github.com/farion1231/cc-switch/pull/8157)）。现在改成说图片已经作为图片附上。

### 升级说明

**数据库版本从 22 升到 23**，为 MCP 增加 Oh My Pi 的开关。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。

- Oh My Pi 默认显示在侧栏，不用的话可以在「应用」页关掉「在侧栏显示 Oh My Pi」。

---

### 致谢

感谢 [@JackieJK](https://github.com/JackieJK)、[@allenxu09](https://github.com/allenxu09)（Oh My Pi 支持）、[@Llugaes](https://github.com/Llugaes)（ChatGPT 账号浏览器登录）、[@dsdbb520](https://github.com/dsdbb520)（Antigravity 子代理用量）、[@L4XB](https://github.com/L4XB)（Claude Code 会话标题）、[@vianrina](https://github.com/vianrina)（Linux 窗口拖动）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Copilot 上游格式）、[@NeeYoonc](https://github.com/NeeYoonc)（孤立工具结果的图片占位）、[@alkank](https://github.com/alkank)（土耳其语翻译）的贡献。

感谢 [@CypressStar](https://github.com/CypressStar)、[@taylortaurus](https://github.com/taylortaurus)、[@SoraStr](https://github.com/SoraStr)、[@Lain-in-coding](https://github.com/Lain-in-coding)、[@TomMao23](https://github.com/TomMao23)、[@L-Molish](https://github.com/L-Molish)、[@taki-ohh](https://github.com/taki-ohh) 报告问题、提供复现信息和修复思路。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@yvzhou1111](https://github.com/yvzhou1111)、[@AkimioJR](https://github.com/AkimioJR)、[@KirisameLonnet](https://github.com/KirisameLonnet)。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.19] - 2026-10-23

本版本新增对 Kimi Code 的支持，它是 CC Switch 管理的第 12 个应用。**Kimi Code 的命令行版和桌面版共用同一份配置，所以 CC Switch 的支持对两者都适用。**Kimi Code 的多个供应商可以同时写进它的配置，在 CC Switch 里添加、移除、设为默认；MCP、Skills、提示词同步给 Kimi Code，会话可以浏览和恢复，用量从会话日志导入；「应用」页可以安装、升级、卸载 Kimi Code。Kimi 编程套餐也能在授权中心登录，可以添加多个账号，每个账号显示昵称和额度。用量统计页重新排了版：时间、应用、供应商和模型放在同一行，选中的指标同时决定趋势图和热力图，明细表改成带数量的页签，请求日志可以选每页条数。另外修复了聚合模式下从第三方 GPT 切到其他模型后 Codex 一直报 `unsupported call: exec`、在 Linux/WSL 上从终端启动时打开「关于」页整个应用卡死、给 Codex 选模型后图片输入被关掉、Claude Code 的 VS Code 扩展经 Responses 上游时显示 `redacted_thinking` 报错、macOS 上 Claude 订阅额度读错钥匙串条目、Antigravity 额度缺少 Gemini 一组、Hermes 装在 WSL 里时控制台在 Windows 上启动、按 Esc 一次关掉所有叠起来的面板等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### Kimi Code

Kimi Code（命令是 `kimi`）现在是一个独立的应用，有自己的供应商、MCP、Skills、提示词、会话和用量（[#8687](https://github.com/farion1231/cc-switch/pull/8687)）。配置在 `~/.kimi-code/config.toml`，设置了 `KIMI_CODE_HOME` 时用它指定的目录。

> **💡 命令行版和桌面版都适用。** Kimi Code 的命令行版和桌面版共用 `~/.kimi-code` 里的同一份配置和登录，在 CC Switch 里添加的供应商、MCP、Skills、提示词和官方账号，两个版本都能直接用。

- **供应商可以同时启用。** 和 OpenCode 一样，多个供应商可以同时写进 Kimi Code 的配置，在 Kimi Code 里用 `/model` 选择。「可添加」的卡片点「添加」写进配置，不改默认模型；已添加的卡片可以「移除」，「设为默认」在卡片的更多菜单里。Kimi Code 正在用作默认模型或子代理模型的供应商不能移除，会提示你先在 Kimi Code 里换掉。只改 CC Switch 管的那些供应商和模型，其他配置原样保留。
- **添加供应商。** 预设和其他应用一样按「模型厂商」「第三方平台」「云服务商」「本地」分组，另有「账号登录」分组用来登录 Kimi 官方账号。「获取模型列表」后选中的模型会自动填上上下文窗口、思考和图片输入；每个模型一行，可以填显示名称（Kimi Code 的 `/model` 里显示它）。「始终思考」「按需加载工具」旁边有「?」说明；请求头挪进了「高级选项」。
- **MCP、Skills、提示词。** MCP 支持 stdio、HTTP 和 SSE；Skills 不会覆盖 Kimi Code 自己目录里的同名技能。
- **会话和用量。** 可以浏览和恢复 Kimi Code 的会话；用量从会话日志导入，包括输入、输出、缓存、首字时间和耗时。
- **「应用」页管理 Kimi Code。** 用官方安装程序安装，可以升级和卸载。
- Kimi Code 不经过本地路由，也没有聚合模式。

#### Kimi 官方账号

在授权中心可以「登录 Kimi」（添加供应商里选「Kimi Code 官方登录」也会带你过去），选国内版或海外版，在浏览器里完成授权后自动添加官方模型（[#8710](https://github.com/farion1231/cc-switch/pull/8710)、[#8726](https://github.com/farion1231/cc-switch/pull/8726)）。

- **多个账号。** 第一个账号用 Kimi Code 自己的登录位置；之后添加的每个账号都有自己的凭据、供应商和模型，在 Kimi Code 的模型列表里显示为「Kimi 订阅 <昵称>」。在授权中心点「使用此账号」，或在卡片更多菜单里选「设为默认」，就把 Kimi Code 的默认模型换成这个号的。官方卡片不能在供应商页编辑或删除，要在授权中心管理。
- **昵称和额度。** 每个账号和官方卡片都显示昵称和额度。快过期的登录会在后台续期，和 Kimi Code 自己用同一把锁，不会和它抢；Windows 上只读取额度，不续期。
- **重新登录和删除。** 重新登录同一个号会更新原来的那一份，不会多出一个；删除单独添加的账号会一起删掉它的供应商、模型、凭据和卡片，正在使用时不能删。Kimi Code 自己登着的号只会从列表里移出，CC Switch 不会替它退出登录。
- 在 Kimi Code 里已经登录的号会自动出现在授权中心。

### 改进

**用量统计页重新排版**（[#8711](https://github.com/farion1231/cc-switch/pull/8711)）。

- 页面右上角只留一个同步按钮（显示上次同步时间）和一个设置按钮，数据来源、显示和价格设置都在设置里。请求日志显示哪些列，改在请求日志页签右侧的「请求日志的列」菜单里选。
- 时间、应用、供应商和模型放在同一行，供应商和模型合成一个两级菜单。
- 概览里点选一个指标，趋势图和热力图就显示它；输入、输出、缓存读写四项 Token 可以展开成第二行。
- 明细页签去掉了「设置」，剩下「请求日志」「供应商」「模型」三个，标签上带数量；表格按内容宽度排列，太宽时左右滚动，时间和应用两列固定在左边。
- 请求日志可以选每页 10、20 或 50 条，默认 20 条，会记住你的选择。没有数据的格子显示「—」。

**OpenCode、OpenClaw 的「设为默认」挪进更多菜单。** 以前已添加卡片上的星形图标不好认，也看不出有没有选中。现在在卡片的更多菜单里，有多个模型的供应商可以从子菜单里选默认模型。OpenCode、OpenClaw、Hermes、Kimi Code 的默认供应商改用和「使用中」一样的蓝色标出。

**Pi 的供应商标识始终显示。** 用预设添加时也会显示并预填，可以修改；和别的 Pi 卡片重复时，输入框下方会提示，不能保存。以前要到保存时才报错。

**MCP 服务器显示自定义的显示名称**（[#8692](https://github.com/farion1231/cc-switch/pull/8692)）。设置了显示名称的服务器，列表和删除确认框里都显示它，标识写在旁边。

**会话页的项目分组标题整行都能点击展开和收起**（[#8709](https://github.com/farion1231/cc-switch/pull/8709)）。

**预设：** 新增 BuyToken、V-API。

### 修复

- **聚合模式下从第三方 GPT 切到 DeepSeek、Kimi 等模型后，Codex 每一轮都报 `unsupported call: exec`**（[#8676](https://github.com/farion1231/cc-switch/issues/8676)）。第三方 GPT 和其他模型调用命令行工具的方式不同，以前切换时 Codex 不会先压缩历史，新模型照抄了历史里它不支持的调用。现在在这两类模型之间切换时，Codex 会先用原来的模型压缩一次；同一类模型之间切换照旧不压缩。
- **在 Linux 或 WSL 上从终端启动 CC Switch，打开「设置 → 关于」整个应用卡死**（[#3241](https://github.com/farion1231/cc-switch/issues/3241)）。查询工具版本的命令占住了终端，被系统暂停。现在这个查询不再占用终端，最多等 10 秒。
- **给 Codex 选了获取到的模型后，图片输入被关掉**（[#8682](https://github.com/farion1231/cc-switch/issues/8682)）。查到的资料说模型只支持文字时，以前会写成「只支持文字」，Codex 就拒绝图片，表单里也没有办法改回来。现在只在资料说支持图片时才填这一项，其他情况交给 Codex 默认的判断。
- **选了中转站的某些模型后，填进来的是别家的参数**（[#8765](https://github.com/farion1231/cc-switch/issues/8765)）。以 DeepSeek-V4.1-Flash-1017 为例，models.dev 上没有 DeepSeek 自己的这个条目，以前会借用另一家托管的微调版本，填进去的是「只支持文字」和 262K 的上下文窗口，只有实际窗口的四分之一。现在查不到原厂条目时不再借用别家托管的条目，这几项留空。
- **Claude Code 的 VS Code 扩展经 OpenAI Responses 上游时，工具调用前显示 `Unsupported content type: redacted_thinking`**（[#8691](https://github.com/farion1231/cc-switch/issues/8691)）。只有加密内容的思考以前转成了扩展不认识的格式，现在改成和 Anthropic 一样的空思考块；发回上游的请求不变。只在最后才给出的思考摘要也会补上。
- **macOS 上 Claude 订阅额度查询失败**（[#8764](https://github.com/farion1231/cc-switch/pull/8764)、[#8762](https://github.com/farion1231/cc-switch/issues/8762)）。钥匙串里有好几条同名条目时，可能读到一条只存了 MCP 登录信息的旧条目。现在先按当前用户的账号找，找不到可用的登录再回到原来的方式。
- **macOS 上 Antigravity 官方卡的额度只有 Claude/GPT，没有 Gemini。** Google 只把 Gemini 额度返回给较新版本的 agy，现在查询时会带上本机 agy 的版本。
- **Windows 上刷新 Antigravity 额度、获取模型列表时弹出黑色命令行窗口**（[#8700](https://github.com/farion1231/cc-switch/issues/8700)）。
- **Windows 上 Hermes 装在 WSL 里时，Web UI 未启动时点「打开终端并启动」，启动的是 Windows 上的 Hermes**（[#8689](https://github.com/farion1231/cc-switch/issues/8689)）。Hermes 配置目录指向 WSL 路径时，现在会在那个 WSL 发行版里运行 `hermes dashboard`。
- **Codex 请求带 `session-id` 或 `thread-id` 头时，路由认不出会话**（[#8718](https://github.com/farion1231/cc-switch/pull/8718)）。
- **阿里云百炼、千问 Token Plan 的 Anthropic 地址获取不到模型列表**（[#8755](https://github.com/farion1231/cc-switch/pull/8755)）。
- **OpenCode Zen、Go 的供应商从 models.dev 补不全模型参数。** models.dev 换了这两家的地址，现在旧地址也能对上，`deepseek-v4.1-flash` 等模型又能自动填上参数。
- **叠着打开好几个全屏面板时，按一次 Esc 全部关掉。** 现在只关最上面那个。
- **一个深链接还在导入时又来了第二个，第一个导入完成后会把第二个的确认框关掉**（[#8696](https://github.com/farion1231/cc-switch/issues/8696)）。
- **用量页的「近 7 天」「近 14 天」「近 30 天」在夏令时切换前后多算或少算一天**（[#8719](https://github.com/farion1231/cc-switch/issues/8719)）。
- **请求日志停在后几页时，总数变少后表格变空、回不去。** 现在会退回最后一页。
- **「应用」页没安装的工具下面多出一行英文的「not installed」。**
- **按下「高级选项」时文字跳动。**

### 升级说明

**数据库版本从 21 升到 22**，为 MCP 和 Skills 增加 Kimi Code 的开关。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。

- Kimi Code 默认显示在侧栏，不用的话可以在「应用」页关掉「在侧栏显示 Kimi Code」。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（Kimi Code 支持、Kimi 官方账号）、[@94mashiro](https://github.com/94mashiro)（用量统计页重新排版）、[@AkimioJR](https://github.com/AkimioJR)（MCP 显示名称）、[@minimote](https://github.com/minimote)（会话分组标题）、[@StrengW](https://github.com/StrengW)（Codex 会话请求头）、[@clarkchen](https://github.com/clarkchen)（百炼 Token Plan 模型列表）、[@allenxu09](https://github.com/allenxu09)（Claude 订阅钥匙串条目）的贡献。

感谢 [@jelasin](https://github.com/jelasin)、[@Yu-ZhL](https://github.com/Yu-ZhL)、[@abing7k](https://github.com/abing7k)、[@ligoweb](https://github.com/ligoweb)、[@scially](https://github.com/scially)、[@Hades-Z](https://github.com/Hades-Z)、[@haibara-brownie](https://github.com/haibara-brownie)、[@Tommie-P-xl](https://github.com/Tommie-P-xl)、[@ramonmi](https://github.com/ramonmi)、[@specetator](https://github.com/specetator)、[@ilov-vveu](https://github.com/ilov-vveu)、[@zjcadmin](https://github.com/zjcadmin) 报告问题、提供复现信息和修复思路。

特别感谢以下贡献者：你们的 PR 发现并修复了真实的问题，只是同样的问题后来在主线上另行修好，PR 因此关闭。[@kuqitt](https://github.com/kuqitt)、[@GuanyuZ](https://github.com/GuanyuZ)、[@Amiyadesi](https://github.com/Amiyadesi)、[@cgheaven](https://github.com/cgheaven)、[@xu-song](https://github.com/xu-song)、[@zhangyang-crazy-one](https://github.com/zhangyang-crazy-one)、[@m11y](https://github.com/m11y)、[@chen-985211](https://github.com/chen-985211)、[@1074854980](https://github.com/1074854980)、[@xiaoshidefeng](https://github.com/xiaoshidefeng)、[@seth-shi](https://github.com/seth-shi)、[@Konsn666](https://github.com/Konsn666)、[@HyacinthHaru](https://github.com/HyacinthHaru)、[@Komikawayi](https://github.com/Komikawayi)、[@aofee](https://github.com/aofee)、[@yan9651688](https://github.com/yan9651688)、[@yulv706](https://github.com/yulv706)、[@harrison-pan](https://github.com/harrison-pan)、[@szupzj18](https://github.com/szupzj18)、[@yk4642d97f-boop](https://github.com/yk4642d97f-boop)、[@czhmartinez](https://github.com/czhmartinez)、[@ntdatt812](https://github.com/ntdatt812)、[@YongmaoLuo](https://github.com/YongmaoLuo)、[@moeacgx](https://github.com/moeacgx)、[@zichen0116](https://github.com/zichen0116)、[@John1Tang](https://github.com/John1Tang)、[@OriyukiAkari](https://github.com/OriyukiAkari)、[@Piao-2024](https://github.com/Piao-2024)、[@jintonglu6688](https://github.com/jintonglu6688)、[@hhhkkk666-dot](https://github.com/hhhkkk666-dot)、[@mikkley](https://github.com/mikkley)、[@SailingLoong](https://github.com/SailingLoong)、[@fanxing-6](https://github.com/fanxing-6)、[@songzhibin97](https://github.com/songzhibin97)、[@kZime](https://github.com/kZime)、[@RoiexLee](https://github.com/RoiexLee)、[@wangwenjier](https://github.com/wangwenjier)、[@magicapple123](https://github.com/magicapple123)、[@jzcangshu](https://github.com/jzcangshu)、[@lyfuci](https://github.com/lyfuci)、[@ggbdpq](https://github.com/ggbdpq)、[@alfchao](https://github.com/alfchao)、[@wrenfix](https://github.com/wrenfix)、[@NestorRay](https://github.com/NestorRay)。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.18] - 2026-10-21

本版本新增对 Antigravity CLI（agy）的支持，它是 CC Switch 管理的第 11 个应用。你可以为 agy 添加官方登录卡和第三方 API Key 卡。**注意：Antigravity 的供应商只在从 CC Switch 卡片「使用此供应商打开终端」启动的 agy 里生效**，在其他终端里直接运行 `agy` 不会用到它；MCP、Skills 和提示词同步给 agy，会话可以浏览和恢复，用量从会话日志导入；「应用」页可以安装、升级、卸载 agy。macOS 上，授权中心还能管理多个 Antigravity 账号：一键切换 agy 的登录，查看每个账号的额度，把官方卡绑定到某个账号。另外，Windows 上的应用内更新不会再因为文件被占用而重启电脑，MSI 安装时可以选择不创建桌面快捷方式；页头改为在应用名旁用小徽章显示实际的连接。还修复了 macOS 上并发请求多时路由因文件句柄耗尽而失败、从访达启动时「重启 Codex 守护进程」报 `env: node`、Claude Code 会话用 `/cd` 换目录后仍归在旧项目下、Windows 上打开终端后一直转圈直到关掉终端窗口、Codex 未使用的额度窗口显示倒计时、DeepSeek V4.1 Flash 没有计价等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

#### Antigravity CLI（agy）

Google 的 Antigravity CLI（命令是 `agy`）现在是一个独立的应用，有自己的供应商、MCP、Skills、提示词、会话和用量，和 Gemini CLI 分开管理（[#8268](https://github.com/farion1231/cc-switch/pull/8268)、[#2959](https://github.com/farion1231/cc-switch/issues/2959)）。

> **⚠️ Antigravity 的供应商必须从 CC Switch 以终端启动才生效。** 和其他应用不同，CC Switch 不改 agy 自己的设置文件，所以 Antigravity 的卡片没有「切换」，也没有「使用中」。要用哪张卡，就点那张卡上的「使用此供应商打开终端」，在弹出的终端里运行的 agy 才会用这家供应商；在其他终端里直接运行 `agy`，用的仍是 agy 自己的 Google 登录和设置。（macOS 上在授权中心切换账号是例外：它改的是 agy 的全局登录，见下一节。）

- **两种供应商卡。** 官方登录卡用 agy 自己的 Google 登录，打开终端时用卡上选的模型启动 agy，只对这次会话生效；第三方卡填兼容 Gemini API 的地址和 Key，地址留空用 Google 默认的 API，Key 和地址只交给这个终端里的 agy，不写进 agy 的配置和 shell 启动文件（启动用的临时文件会自动删除）。模型列表来自 agy 自带的模型目录，填的是 agy 认得的显示名称。
- **MCP、Skills、提示词。** 同步到 `~/.gemini/config`，这是 agy 的全局定制目录，可能和同一台电脑上的 Antigravity IDE 共用。第三方卡启动的 agy 同样能用这些 MCP、Skills 和提示词。
- **会话。** 可以浏览 agy 和 Antigravity IDE 的会话，只显示你输入的内容，不显示 agy 自己附加的上下文；第三方卡启动的会话也能找到，并用同一张卡恢复。
- **用量。** 从会话日志导入（包括 Antigravity IDE 的会话），按每轮选择的模型记账，费用按价格表里对应模型的 API 价格估算。
- **官方额度。** 在官方卡上开启额度查询后，显示 Gemini 和 Claude/GPT 两组额度，每组有 5 小时和每周两个窗口；卡片上每组只显示剩得少的那个窗口，点开下拉可以看全部四个窗口和各自的重置时间。
- **「应用」页管理 agy。** 用官方安装脚本安装，用 `agy update` 升级（Homebrew 安装的也一样），可以卸载。
- 深链接也可以导入 agy 的供应商、MCP 和提示词。

#### 授权中心管理多个 Antigravity 账号（macOS）

agy 同时只能登录一个账号。现在授权中心多了 Antigravity 一组：点「用 Google 登录」或「添加账号」，在浏览器里添加账号，agy 里已经登录的账号也会自动收进来。

- **切换。** 在账号的菜单里选「切换 agy 到这个账号」，之后新开的 agy 都用这个号。原来登录的号会先收回授权中心，切走也不会丢。如果 agy 正在运行，会提醒你：已经打开的 agy 还用原来的号，而且可能把原来的号写回去，最好先退出。
- **每个账号的额度。** 每一行都显示自己的额度，不用切过去才能看。查额度只读额度，不调用模型。不能使用 Antigravity 的账号（比如有年龄限制的）会显示 Google 给出的原因，而不是一句看不懂的 403。
- **把官方卡绑定到账号。** 官方卡的表单里可以选一个账号：打开终端前会先把 agy 的登录切到这个号，已经是它就不再写入；卡片上显示的也是这个号的额度。不选就跟随 agy 当前的登录。卡片同步到另一台电脑后，那台电脑上也添加了这个号才能用，否则打开终端时会提示，不会用别的号启动。
- **删除账号不会让 agy 退出登录。** CC Switch 只删掉自己保存的那一份。

### 改进

**Windows 上的应用内更新不会再重启电脑**（[#8628](https://github.com/farion1231/cc-switch/pull/8628)、[#8534](https://github.com/farion1231/cc-switch/issues/8534)）。应用内更新以不弹对话框的方式运行 MSI 安装包，以前只要安装目录里有文件还被占用，Windows Installer 就会不提示直接重启电脑。现在安装包本身禁止重启，从旧版本更新到这一版时也生效。

**MSI 安装时可以不创建桌面快捷方式**（[#8601](https://github.com/farion1231/cc-switch/pull/8601)、[#5667](https://github.com/farion1231/cc-switch/issues/5667)）。安装目录页多了「Create a desktop shortcut」选项，默认勾上；静默安装可以加 `CREATEDESKTOPSHORTCUT=0` 跳过。升级时保留现在的状态：你删掉的快捷方式不会被重新创建。桌面目录写不进去时也不会再让安装失败。

**页头显示实际的连接**（[#8634](https://github.com/farion1231/cc-switch/pull/8634)）。实际连到哪里，从模式标签旁挪到应用名旁，用当前模式（直连、路由、聚合）的颜色画成一个小徽章；切到别的模式标签看时也一直显示，名称太长会截断，鼠标悬停可以看到全部。

**精简界面上的说明文字**（[#8633](https://github.com/farion1231/cc-switch/pull/8633)）。供应商表单、OpenClaw、每日记忆、同步和整流器设置里，和旁边标签、标题重复的说明去掉了，补充说明挪进已有的帮助卡片；会影响结果的提示（费用、重启、同步、删除等）照常显示。

**用量页的应用筛选只列「应用」页里显示的应用。** 和会话管理一样：显示 Claude Desktop 时 Claude Code 也保留，当前选中的应用即使被隐藏也不会消失。

**预设：** 新增 DIT.ai、hao.ai。

### 修复

- **macOS 上并发请求多时路由失败**（[#8668](https://github.com/farion1231/cc-switch/issues/8668)）。从访达或登录项启动的应用，同时能打开的文件数只有 256 个。路由每个进行中的请求要占一个客户端连接和一个上游连接，并发一多就用完了：接不了新请求、连不上上游，连配置文件和数据库都打不开。现在启动时把这个上限调高到系统允许的值（最多 10240）。Linux 同样处理。
- **从访达启动时，「重启 Codex 守护进程」报 `env: node: No such file or directory`**（[#8653](https://github.com/farion1231/cc-switch/issues/8653)）。从访达启动时 CC Switch 只有系统目录的 PATH，npm 安装的 codex 要靠 node 运行，node 装在别的目录时就找不到。现在运行这类命令时会先加上登录 shell 的 PATH，和安装、升级工具时一样。OpenCode 获取模型列表也受这个问题影响，一并修复。
- **Claude Code 会话里用 `/cd` 换了目录，会话管理里仍归在旧项目下**（[#8643](https://github.com/farion1231/cc-switch/pull/8643)、[#6862](https://github.com/farion1231/cc-switch/issues/6862)）。复制的恢复命令也会先 `cd` 到旧目录，在那里 `claude --resume` 找不到这个会话。现在和 Claude Code 自己的规则一样，按最后一次换到的目录归类，进出 worktree 也一样。
- **Windows 上打开终端后，按钮一直转圈，直到关掉那个终端窗口**（[#6712](https://github.com/farion1231/cc-switch/issues/6712)）。现在终端打开后就会结束等待。
- **Codex 没用过的额度窗口也显示重置倒计时**（[#8631](https://github.com/farion1231/cc-switch/pull/8631)）。用量为 0 的窗口，Codex 返回的重置时间是「现在加一个窗口长度」，所以每次刷新倒计时都会跳回整个窗口（5 小时窗口跳回 5 小时）。现在用量为 0 的窗口不显示重置时间。
- **DeepSeek V4.1 Flash 的请求显示「未定价」、按 0 元计。** OpenCode Go、OpenRouter 和 Hermes 预设用的模型名是 `deepseek-v4.1-flash`，以前价格表里没有。现在按 DeepSeek Flash 的官方价格计算；已经记录的请求不会重新计价。
- **手册里「官方额度用完后 Codex 锁住发送键」的绕开办法已失效，已更正**（[#7962](https://github.com/farion1231/cc-switch/issues/7962)）。4.0.16 起聚合模式会保留 ChatGPT 登录，把第三方设为聚合的默认供应商已经绕不开。现在的办法是：切到直连，确认「设置 → 应用配置 → Codex」里的「非接管切换时保留官方登录」是关闭的，切到一家第三方供应商后彻底重启 Codex；额度重置后再切回聚合。

### 升级说明

**数据库版本从 20 升到 21**，为 MCP 和 Skills 增加 Antigravity 的开关。升级前会自动备份数据库；升级后再退回旧版本，旧版本会提示数据库版本过新，打不开。

- Antigravity 的供应商只在从卡片「使用此供应商打开终端」启动的 agy 里生效，在其他终端里直接运行 `agy` 不会用到它。
- Antigravity 默认显示在「应用」页，不用的话可以在那里隐藏。
- 在授权中心管理 Antigravity 账号目前只支持 macOS。其他平台不显示账号选择，官方卡跟随 agy 自己的登录；从 Mac 同步过来的绑定会被忽略。

---

### 致谢

感谢 [@Owlbay](https://github.com/Owlbay)、[@peterLwk888](https://github.com/peterLwk888)、[@ajia1206](https://github.com/ajia1206)（Antigravity CLI 支持）、[@YUZHEthefool](https://github.com/YUZHEthefool)（Windows 更新不再重启、可选桌面快捷方式）、[@funkpopo](https://github.com/funkpopo)（可选桌面快捷方式）、[@SaladDay](https://github.com/SaladDay)（页头连接徽章、精简说明文字）、[@Dopetaiga](https://github.com/Dopetaiga)（`/cd` 后的会话归类）、[@cuiyf5516](https://github.com/cuiyf5516)（Codex 未使用的额度窗口）、[@umutcankurt](https://github.com/umutcankurt)（Windows 打开终端一直等待）的贡献。

感谢 [@lm902](https://github.com/lm902)、[@zhufeizzz](https://github.com/zhufeizzz)、[@AisinGioroKiIoi](https://github.com/AisinGioroKiIoi)、[@WzLYVg387U](https://github.com/WzLYVg387U)、[@mvdorofeev](https://github.com/mvdorofeev)、[@dw2286](https://github.com/dw2286)、[@LeenixP](https://github.com/LeenixP) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.17] - 2026-10-20

本版本修复了 4.0.16 带来的两个问题，并改进了托盘快捷面板。轻量模式又能释放托盘面板占用的内存，Windows 上的 WebView2 进程能正常退出；Codex 进入路由时不会再还回一份早已过期的 ChatGPT 登录、卡在登录页。托盘面板在应用之间悬停时不再跳动，在高缩放和小屏幕的 Windows 上也能完整显示；额度条对齐了，并显示距重置还有多久，剩余余额标成绿色；Windows 上左键点托盘图标恢复为打开主界面。Hermes 的供应商标识和内置供应商重名时，表单会给出提醒。另外修复了 Windows 上退出后路由端口仍被占用、Codex 远程压缩的用量记成 0、同时勾选多个 MCP 服务器时有的丢失、只有地址的 MCP 服务器同步到 Hermes 和 OpenCode 后是空的、TOML 字符串里的弯引号被改掉、数据胶囊的 WebDAV 同步失败、macOS 把手输的 API Key 首字母改成大写、在便携版目录上安装 MSI 后仍被当成便携版等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 改进

**Hermes 的供应商标识和内置供应商重名时给出提醒**。Hermes 遇到和内置供应商同名的标识（如 `deepseek`、`openrouter`）会改用内置那家，要它自己的环境变量 Key，这张卡的地址和 Key 都不生效；4.0.16 只修了 MiniMax 两个预设（[#8538](https://github.com/farion1231/cc-switch/pull/8538)）。现在填的标识是 Hermes 内置供应商的标识时，输入框下方会提醒并建议改成 `cc-switch-<标识>`；已经添加、标识改不了的卡，会提示用别的标识重新添加。`kimi` 这类别名不受影响，也不会报。提醒不影响保存。

**托盘面板的额度显示**。各档额度的标签、进度条和重置时间排成整齐的三列，进度条起止对齐，也更长了；重置时间从具体日期改为「还剩多久」，例如「1天23小时后重置」。按量付费的剩余余额只把金额标成绿色，和供应商卡片一致；余额用完时仍显示警告色。

**Windows 上左键点托盘图标恢复为打开主界面**（[#8572](https://github.com/farion1231/cc-switch/pull/8572)）。右键弹出设置里选的托盘样式（面板或菜单）。macOS 不变，左右键都弹出所选样式。

### 修复

- **轻量模式下托盘面板一直占着内存**（[#8612](https://github.com/farion1231/cc-switch/issues/8612)）。4.0.16 起托盘面板默认开启，它是单独的一个窗口，第一次弹出后只隐藏不关闭，进入轻量模式后 Windows 上的 WebView2 进程也不会退出。现在轻量模式下面板一收起就释放，下次点托盘图标再重新打开。
- **Codex 进入路由后卡在 ChatGPT 登录页**（[#8573](https://github.com/farion1231/cc-switch/issues/8573)）。4.0.16 起，进入第三方路由时如果 `auth.json` 里没有登录，会还回最近收起的那份；这份登录可能是几个月前收起的、早已过期，Codex 桌面版拿着它反复刷新失败，每次进出路由又会被还回来。现在已过期的登录不再还回，仍留在暂存里，切回官方卡时照常还回。
- **托盘面板悬停时来回跳动，Windows 高缩放下显示不全**（[#8572](https://github.com/farion1231/cc-switch/pull/8572)、[#8595](https://github.com/farion1231/cc-switch/pull/8595)，[#8549](https://github.com/farion1231/cc-switch/issues/8549)、[#8553](https://github.com/farion1231/cc-switch/issues/8553)、[#8564](https://github.com/farion1231/cc-switch/issues/8564)）。两栏高度改为以主面板为准，供应商多的列表在右栏里滚动，在应用之间悬停时行不会再挪到鼠标下面，只有一个应用时也不再留出大片空白。Windows 上按显示器的缩放比例换算尺寸，面板会收窄并限制在屏幕可用区域内，底部的「打开主窗口」和「退出」不会再被挤出去；挪到缩放不同的另一块屏幕后，第一次弹出也能正确显示。
- **Windows 上退出 CC Switch 后路由端口仍被占用，下次启动报 os error 10048**（[#8552](https://github.com/farion1231/cc-switch/issues/8552)）。CC Switch 打开的终端和命令行工具继承了监听端口，CC Switch 退出后端口仍被它们占着，下次启动只能回到直连，直到重启电脑或换端口。现在这些子进程不再继承监听端口。
- **Codex 远程压缩的用量记成 0**（[#8479](https://github.com/farion1231/cc-switch/pull/8479)）。Codex 0.153 起，远程压缩的用量写在另一种记录里，以前没有读取，这些请求都按 0 计。现在会正常计入；升级前已经扫描过的记录保持原样。
- **同时勾选多个 MCP 服务器时，有的没写进配置文件**（[#8580](https://github.com/farion1231/cc-switch/issues/8580)）。几次勾选同时写同一个配置文件时会互相覆盖，界面显示已启用，配置文件里却没有。现在会依次写入。
- **只有地址的 MCP 服务器同步到 Hermes 和 OpenCode 后是空的**（[#8579](https://github.com/farion1231/cc-switch/issues/8579)）。在 JSON 模式里粘贴或通过深链接导入、只写了 `url` 没写 `type` 的服务器，以前被当成本地命令，同步后 Hermes 里只有 `enabled: true`，OpenCode 里命令为空，界面却显示同步成功。现在和 Codex 一样，有地址、没有命令的按远程服务器处理。
- **TOML 字符串里的弯引号（含中文引号）被改成直引号**（[#8559](https://github.com/farion1231/cc-switch/issues/8559)）。为了兼容中文输入法，导入 MCP 和编辑 Codex 配置时会把弯引号转成直引号，以前连字符串里面的也一起转了，把 `"don’t"` 改成 `"don't"`，有的合法配置还会被拒绝。现在只转换用作字符串边界的引号，字符串里面的保持原样，用中文输入法直接输入引号仍然可以。
- **数据胶囊的 WebDAV 同步上传失败，返回 500**（[#8554](https://github.com/farion1231/cc-switch/issues/8554)）。现在同步清单改用通用的文件类型上传，内容不变，新旧版本可以互相读取。S3 同步不受影响。
- **macOS 上手输的 API Key 首字母被自动改成大写。** 显示明文时，输入的 `sk-…` 可能被系统改成 `Sk-…` 保存下来，导致认证失败。现在这个输入框关闭了自动大写、自动更正和拼写检查。粘贴的 Key 不受影响。
- **在便携版目录上安装 MSI 后，仍被当成便携版，只能手动下载更新**（[#8529](https://github.com/farion1231/cc-switch/pull/8529)，[#3132](https://github.com/farion1231/cc-switch/issues/3132)）。现在安装时会删掉目录里残留的便携版标记 `portable.ini`，安装后可以在应用内更新。卸载时不会删除这个文件。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- Windows 上左键点托盘图标恢复为打开主界面（4.0.16 用面板样式时是弹出面板，菜单样式一直如此）；右键弹出「设置 → 通用 → 托盘样式」里选的样式。
- Codex 远程压缩的用量只从升级后读到的记录开始计入，升级前已经扫描过的不会补算。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（托盘面板的滚动与缩放）、[@Chaoqi31](https://github.com/Chaoqi31)（Codex 远程压缩用量）、[@chonngyi](https://github.com/chonngyi)（在便携版目录上安装 MSI）的贡献。

感谢 [@SamPheng](https://github.com/SamPheng)、[@xinxinxiaoxin](https://github.com/xinxinxiaoxin)、[@XinwangTao](https://github.com/XinwangTao)、[@ramonmi](https://github.com/ramonmi)、[@Jdker22](https://github.com/Jdker22)、[@Geneslves](https://github.com/Geneslves)、[@Jinmoli](https://github.com/Jinmoli)、[@nanfenggushi](https://github.com/nanfenggushi)、[@fereverlove](https://github.com/fereverlove)、[@hulkbig](https://github.com/hulkbig)、[@AngryBigCat](https://github.com/AngryBigCat)、[@QC2168](https://github.com/QC2168) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.16] - 2026-10-19

本版本把托盘改为快捷面板，并修复了一批 Codex 与路由问题。现在点托盘图标会弹出面板，能看到各应用正在用的供应商、模式、额度和用量，也能直接搜索、切换供应商；想用原来的菜单，可以在「设置 → 通用 → 托盘样式」里换回。Codex 聚合模式下，会话在默认供应商和其他成员之间切换后不会再卡在原来那家反复压缩失败；Codex 走路由时，每次重启 CC Switch 都要重新登录 ChatGPT 的问题也已修复。Codex 经路由连 Chat 上游时，并行工具结果不再被中途插入的提示拆开、报 400；自己填的 GPT 上下文窗口对官方同名模型也生效了，4.0.13 加的 272K 封顶改为只限制借用原厂数据的窗口。上游是 5.5 模型时，Claude Code 路由和 Claude Desktop 路由模式都改用 5.5 的模型 ID。另外修复了智谱按量付费账号显示「额度没查到」、新建的火山套餐卡片额度直接报错、Windows 上认不出 fnm 管理的 Node 工具、空闲的卡片删不掉、编辑供应商时「获取 API Key」链接不见等问题，macOS 图标底色也改成了柔和的浅灰。OpenCode 的卡片现在可以设为 OpenCode 的默认模型。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**托盘改为快捷面板**（[#8432](https://github.com/farion1231/cc-switch/pull/8432)）。在 macOS 和 Windows 上，点托盘图标现在会弹出快捷面板：「配置」页列出各应用正在用的供应商、当前模式（直连、路由、聚合用和主界面相同的颜色）和额度，可以搜索、切换供应商；「用量」页的趋势图跟随主界面选的币种和图表样式。macOS 上是系统毛玻璃，叠在深色窗口上也看得清；Windows 上是不透明卡片。想用原来的菜单，可以在「设置 → 通用 → 窗口与终端」的「托盘样式」里选「菜单」，立即生效，不用重启。Linux 仍是原生菜单，最上面多了一项「打开快捷面板」。

**OpenCode 卡片可以设为默认模型**（[#8509](https://github.com/farion1231/cc-switch/issues/8509)）。OpenCode 启动时按 `opencode.json` 顶层的 `model` 选模型，以前 CC Switch 没法设置，只能手改文件。现在已添加的 OpenCode 卡片上有「设为默认」，选一个模型即可；只改顶层的 `model`，注释和 `small_model` 原样保留。

### 改进

**MiniMax 官方预设默认用 MiniMax-M3.1-Flash**（[#8518](https://github.com/farion1231/cc-switch/pull/8518)）。Claude Code、Claude Desktop、Codex、Hermes、OpenCode、OpenClaw、Pi 都已更新，MiniMax-M3 仍可选择。

**「获取 API Key」链接恢复为浅蓝色**，不再带下划线。

**侧栏「今日」恢复「今日」前缀**，撤回 4.0.15 的改动。

**价格更新**：Kimi K3 补上缓存写入价（每百万 Token 3 美元，原来记成 0）；Step 5 Preview 的缓存读取价按阶跃星辰 10 月 14 日的调价改为每百万 Token 0.70 元；新增 qwen3.7-flash、qwen3.6-27b、qwen3.8-omni-flash 的价格。这两项改价会自动更新到已有的价格表，手动改过的除外。

**智谱的「获取 API Key」链接去掉了邀请码。**

**土耳其语**：改进了 17 处界面用语（[#8481](https://github.com/farion1231/cc-switch/pull/8481)）。

**预设：** 新增 AllTokens SI。

### 修复

- **Codex 聚合模式下，会话换到另一家供应商后一直报错**（[#8485](https://github.com/farion1231/cc-switch/issues/8485)）。会话在聚合的默认供应商和其他聚合成员之间换模型时，Codex 会先用原来那家压缩上下文；那家额度用完时压缩失败，之后每一轮都卡在同一处。现在聚合模式下第三方路由的模型和聚合成员用同一套压缩标识，不会再触发这次压缩，已经卡住的会话也能恢复。官方路由不受影响。
- **Codex 走路由时，每次重启 CC Switch 都要重新登录 ChatGPT**（[#8431](https://github.com/farion1231/cc-switch/issues/8431)）。Codex 桌面版 26.1013 起，继续会话需要登录 ChatGPT。关闭「非接管切换时保留官方登录」、直连供应商是第三方时，退出 CC Switch 会收起登录并删掉 `auth.json`，下次启动也没有还回去。现在退出 CC Switch 时一律保留登录，真正退出路由时仍按这个设置处理；进入或接上第三方路由时，如果 `auth.json` 里没有登录，会还回最近收起的那份，之前已经这样丢掉的登录也能找回。
- **Codex 经路由连 Chat 上游时，并行工具结果被中途的提示拆开，报 400「No tool output found」**（[#7190](https://github.com/farion1231/cc-switch/issues/7190)、[#7569](https://github.com/farion1231/cc-switch/issues/7569)）。例如 Codex 看图片时插入的 `image_resize_notice`。现在这类提示不再打断工具结果，校验严格的 Chat 上游（如 DeepSeek）不再拒收。
- **自己填的 GPT 上下文窗口对官方同名模型不生效**（[#8366](https://github.com/farion1231/cc-switch/issues/8366)、[#8350](https://github.com/farion1231/cc-switch/issues/8350)）。现在按供应商或按模型填的窗口都会写进 Codex 的模型目录，自动压缩的阈值随之调整；没填时仍用官方默认值。Codex 经路由连 Gemini 时如果输入超长，现在会返回 Codex 认得的「上下文超长」错误，让 Codex 自己压缩。
- **4.0.13 的 GPT 272K 封顶把真有 1.05M 窗口的平台也封了。** 现在只有借用原厂数据的窗口才封顶到 272K：同一地址的预设、models.dev 按地址认出的供应商用它们自己的窗口，手填的窗口也照用；GPT 窗口超过 272K 时，Codex、Hermes、OpenClaw、OpenCode、Pi 的表单会在输入框下方提醒。OpenRouter、Vercel AI Gateway、Cloudflare AI Gateway、DigitalOcean 的预设恢复 1.05M。
- **路由下上游是 5.5 模型时，Claude Code 仍当成 5 的模型**（[#8450](https://github.com/farion1231/cc-switch/pull/8450)）。现在 Opus、Sonnet 档的上游是 5.5 时，写给 Claude Code 的是 `claude-opus-5-5` / `claude-sonnet-5-5`，Claude Code 显示正确的模型，输出上限也从 64K 变为 128K；子代理模型同样处理。
- **Claude Desktop 路由模式下，目标是 5.5 模型时请求被上游拒收**（[#8082](https://github.com/farion1231/cc-switch/issues/8082)）。以前发布给 Desktop 的模型名固定是 `claude-opus-5` / `claude-sonnet-5`，Desktop 按 5 的参数构造请求，5.5 上游不接受；手改生成的配置又会被下次写入覆盖。现在目标是 5.5 时发布 5.5 的模型 ID；映射表本身不变，旧配置发来的请求仍指向原来的目标。
- **Claude Code 经 Codex OAuth 使用带次数上限的 WebSearch 时直接报错**（[#7936](https://github.com/farion1231/cc-switch/pull/7936)）。以前只有强制使用 WebSearch 时才放行，现在不强制也能用，次数上限通过提示约束，超出次数时这一轮响应会在返回时截断。
- **智谱按量付费账号的卡片显示「额度没查到」**（[#8465](https://github.com/farion1231/cc-switch/issues/8465)）。智谱卡片默认查套餐额度，没有 Coding Plan 的账号会被当成出错。现在没有套餐时改为显示账户余额（团队套餐不回落）。
- **新建的火山 Agent / Coding Plan 卡片一上来就显示「额度没查到」**（[#8494](https://github.com/farion1231/cc-switch/issues/8494)）。火山的套餐额度要用账号的 AccessKey ID 和 SecretAccessKey 查询，不是推理用的 API Key。现在用量设置里会预选火山，但填好 AccessKey 之前不启用查询；一键导入链接里明确写了启用的，照常启用。
- **Codex 官方卡的编辑器里，`auth.json` 显示的是旧登录。** 以前显示的是旧版本存下的登录快照，Codex 换过令牌后就和 `~/.codex/auth.json` 对不上；跟随当前登录的卡片则显示为空。现在未绑定托管账号的官方卡显示的是切换到这张卡后 `auth.json` 的内容；不动这个框直接保存，卡片原来的登录信息保持不变。切换时实际写入的文件一直是对的。
- **Windows 上用 fnm 管理 Node 时，认不出已安装的 Codex 等工具**（[#8484](https://github.com/farion1231/cc-switch/issues/8484)）。fnm 只在各个终端里临时加 PATH，CC Switch 找不到 node 和 npm，应用内安装也报「'npm' 不是内部或外部命令」。现在会把 fnm 默认 Node 版本的目录加到 PATH 末尾，原有的 PATH 仍然优先。
- **空闲的供应商卡片删不掉，提示「无法删除当前正在使用的供应商」**（[#8506](https://github.com/farion1231/cc-switch/issues/8506)）。常见于带着旧版 Claude Desktop 映射卡升级后，数据库里旧的「当前」标记还指着它。现在只看实际在用的直连供应商和路由目标，和界面上禁用删除的规则一致。
- **编辑供应商时「获取 API Key」链接不见了。** 现在编辑时会按当前地址找到对应的预设，显示它的链接，和添加时一样。
- **macOS / Linux 上误报环境变量冲突。** 以前会把 CC Switch 从启动它的程序继承来的环境变量也算进去（例如从 Claude Desktop 打开的终端里自带的 `ANTHROPIC_BASE_URL`），这些在应用里也删不掉。现在只检查 shell 配置文件里的定义，Windows 不变。
- **MiniMax Code 的部分用量记录模型显示为 unknown。** 现在会从同一会话、同一时间的那条回复里找回模型名，能正常计价；已经导入的记录保持原样。
- **Hermes 里添加 MiniMax 官方供应商后请求发不出去**（[#8538](https://github.com/farion1231/cc-switch/pull/8538)）。供应商标识按直觉填成 `minimax` 时，和 Hermes 内置的 MiniMax 重名，Hermes 会改用内置那家、要求设置 `MINIMAX_API_KEY`。现在 MiniMax 预设会预填 `cc-switch-minimax` / `cc-switch-minimax-en`；之前已经用 `minimax` 添加的，请改用别的标识重新添加。MiniMax-M3.1-Flash 也标为支持图片输入。
- **中文和日文下用量图的纵轴太宽。** 「5000万」「2000亿」这样的刻度改写成「5千万」「2千亿」，用量页和托盘面板的纵轴按最宽的刻度自动调整宽度，短刻度不再留空，长金额不再被截掉。
- **macOS 图标的白底太亮**（[#8495](https://github.com/farion1231/cc-switch/issues/8495)）。4.0.15 的白色圆角方块改为浅灰，形状不变；Windows 和 Linux 图标不变。
- **「关于」卡片的 Logo 模糊**（[#8470](https://github.com/farion1231/cc-switch/issues/8470)）。改用矢量图。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- 升级后点托盘图标会弹出快捷面板；想用原来的菜单，请到「设置 → 通用 → 托盘样式」里选「菜单」（macOS、Windows）。Windows 上左键点托盘图标以前是打开主界面，现在也弹出面板，主界面从面板底部的「打开主窗口」进入。
- 已保存的 GPT 模型窗口不做迁移。4.0.13 之前保存、自动填成 1.05M 的 Codex GPT 模型，这个值现在会生效；打开表单时会看到提醒，如果实际只有 272K，请手动改小。

---

### 致谢

感谢 [@Owlbay](https://github.com/Owlbay)（托盘快捷面板）、[@funkpopo](https://github.com/funkpopo)（托盘快捷面板、GPT 上下文窗口）、[@parkavenue9639](https://github.com/parkavenue9639)（Codex OAuth 的 WebSearch）、[@waynesguan](https://github.com/waynesguan)（Claude Code 的 5.5 模型 ID）、[@A0150315](https://github.com/A0150315)（被拆开的工具结果）、[@SaladDay](https://github.com/SaladDay)（MiniMax-M3.1-Flash、Hermes 的 MiniMax 预设）、[@alkank](https://github.com/alkank)（土耳其语）的贡献。

感谢 [@ht6231997Byte](https://github.com/ht6231997Byte)、[@mybolide](https://github.com/mybolide)、[@xiaohe622516](https://github.com/xiaohe622516)、[@Jokyuzx](https://github.com/Jokyuzx)、[@XiaoXiangGuRen](https://github.com/XiaoXiangGuRen)、[@BlueMain](https://github.com/BlueMain)、[@guaifinition](https://github.com/guaifinition)、[@fengzhcai](https://github.com/fengzhcai)、[@Alicexs](https://github.com/Alicexs)、[@samuelhe52](https://github.com/samuelhe52)、[@futurelyf](https://github.com/futurelyf)、[@actforjason](https://github.com/actforjason)、[@yyhhkya](https://github.com/yyhhkya)、[@107295472](https://github.com/107295472) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.15] - 2026-10-17

本版本以修复为主：Windows 上更新后隐藏的应用、配置目录覆盖等设置会被重置为默认值的问题已修复；更新 Codex 时，`--version` 响应慢不会再把好好的 Codex 卸掉；macOS 应用图标改为白色圆角方块，macOS 26 不再把它塞进灰色底板。经路由的请求重新认得出 Claude Code 的会话，走 Codex OAuth 时的缓存键和 Claude Desktop 连 Gemini 时的签名回放都恢复正常；Codex 历史里有一条坏掉的工具调用时不再每轮都报错，DeepSeek 也不再拒收回放的工具历史。另外修复了 WebDAV/S3 慢速传输 300 秒被掐断、Windows 上「打开终端」找不到 `claude`、WSL 里的 Hermes 会话读不出、路由切换总是提示重启等问题。新增用量趋势图的柱形图 / 曲线面积图切换、Hermes 按模型声明图片输入，Claude Desktop 表单也能为 Copilot 等托管登录的供应商获取模型列表。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**用量趋势图可以选柱形图或曲线面积图**（[#8406](https://github.com/farion1231/cc-switch/issues/8406)）。在用量页「设置」页签的「显示」区，「趋势图样式」可以选柱形图（默认）或曲线面积图，两种样式的指标、坐标轴、悬停提示和币种换算都一样。「显示」区的几项设置也重新排成了对齐的两列，汇率单独一行，放在币种下面。

**Hermes 可以按模型声明支持图片输入**（[#8464](https://github.com/farion1231/cc-switch/issues/8464)）。Hermes 按每个模型的 `supports_vision` 判断能不能看图，没写的未知模型会被当成纯文本、图片被压成文字；以前表单里没有地方设置，手写的值保存后也会被冲掉。现在展开模型详情后有「支持图片输入」开关：打开写 `supports_vision: true`，关掉则删除这个键，交给 Hermes 自己判断。从模型列表选到已知支持图片的模型时会自动打开。

**Claude Desktop 可以为托管登录的供应商获取模型列表**（[#8426](https://github.com/farion1231/cc-switch/issues/8426)）。GitHub Copilot、Codex OAuth、xAI OAuth 这类供应商以前在 Desktop 表单里没有「获取模型列表」按钮，现在有了，会按登录的账号拉取；还没登录时先提示登录。换了供应商类型或账号后，列表会清空重拉，不会混进别的账号的模型。

### 改进

**路由下切换供应商，提示写明实际做了什么**（[#8347](https://github.com/farion1231/cc-switch/issues/8347)）。以前路由模式下切换，Codex、Gemini CLI、Grok Build 总会提示重启客户端。现在提示会说明是记住了供应商、改了路由目标、切换了路由，还是改了聚合默认供应商；只有客户端配置文件确实改了，才提示重启。

**侧栏「今日」不再带「今日」前缀。** 只选一项时也和选两项时一样只显示数值，完整说明在悬停提示里。

**Claude Code 用量导入更快**（[#8224](https://github.com/farion1231/cc-switch/issues/8224)）。同一次导入里，查过的模型价格会复用，不再每条记录都查一遍；改了价格，下一次导入就会用上。

**土耳其语**：补齐了卸载和套餐额度相关的新文案（[#8291](https://github.com/farion1231/cc-switch/pull/8291)）。

**预设：** 新增 EveryAPI、AllTokens。

### 修复

- **Windows 上每次更新后，隐藏的应用、配置目录覆盖等设置被重置为默认值**（[#8429](https://github.com/farion1231/cc-switch/issues/8429)）。以前直接覆盖写 `settings.json`，个别环境下新内容变短时，旧内容的尾巴没被截掉，下次启动整份解析失败；读取失败时又悄悄用了默认值，更新后弹出的更新摘要一保存，就把默认值写了回去。现在先写临时文件再替换；读取时会去掉 BOM，有尾巴时只读第一段 JSON，解析不了的字段单独丢掉、其余照常保留。没有完整读出的文件会先备份成 `settings.json.broken-<时间>.bak`，备份成功之前不会保存。
- **更新 Codex 时，`--version` 响应慢会把好好的 Codex 卸掉。** 以前更新前检测到 `--version` 超时或启动失败，就会先卸载再重装，重装一失败，Codex 就显示成未安装。现在只有 `--version` 真的运行并报错时才这样修复，其余情况照常升级。
- **macOS 26 把应用图标放进灰色底板并缩小**（[#8401](https://github.com/farion1231/cc-switch/issues/8401)）。macOS 应用图标现在自带白色圆角方块，macOS 26 和 15 显示一致；Windows 和 Linux 图标不变。
- **经路由的请求认不出 Claude Code 的会话**（[#8235](https://github.com/farion1231/cc-switch/issues/8235)、[#8234](https://github.com/farion1231/cc-switch/issues/8234)、[#8418](https://github.com/farion1231/cc-switch/issues/8418)）。新版 Claude Code 把会话 ID 写成 JSON 放在 `metadata.user_id` 里，路由以前解析不了，同一个对话的每个请求都被当成新会话；Claude Desktop 的请求也没有读会话头。结果是走 Codex OAuth 时没有稳定的缓存键，Claude Desktop 经路由连 Gemini 时工具调用报错。现在两种格式都认得，Claude Desktop 也读会话头。
- **Codex 历史里有一条参数坏掉的工具调用时，之后每轮都被 Chat 上游拒收**（[#5197](https://github.com/farion1231/cc-switch/issues/5197)）。例如输出被截断、参数不是完整的 JSON。现在转换时把这条调用改写成普通文字，正常的历史一个字节都不改。
- **Codex 经路由连 DeepSeek 经常报 400**（[#8331](https://github.com/farion1231/cc-switch/issues/8331)）。回放工具历史时，工具调用和结果之间夹着的空消息、进度文字或思考内容会被拆成单独的消息，DeepSeek 不接受。现在只对 DeepSeek 模型把它们并回工具调用那条消息，其他上游不受影响。
- **Codex 聚合模式去掉了 `x-codex-beta-features` 请求头**（[#8435](https://github.com/farion1231/cc-switch/issues/8435)）。部分原生 Responses 网关需要这个头。现在发往原生 Responses 上游时保留它，身份相关的请求头仍然去掉。
- **Claude Desktop 原生供应商配模型映射时卡在死循环**（[#8441](https://github.com/farion1231/cc-switch/issues/8441)）。保存映射要求先开路由，开路由又要求已有映射。现在没填模型列表的原生供应商可以先进入路由，再在同一张卡上保存映射。
- **WebDAV / S3 同步慢速传输到 300 秒就被掐断**（[#8428](https://github.com/farion1231/cc-switch/issues/8428)）。慢速网络下，传输超过 300 秒的大 Skills 包会失败。现在总超时随文件大小放宽，下载另设 120 秒无数据超时，连接真卡住时仍会及时报错。
- **Windows 上卡片的「打开终端」报「'claude' 不是内部或外部命令」**（[#8446](https://github.com/farion1231/cc-switch/issues/8446)）。应用内更新自动重启后，或先打开 CC Switch 再安装 CLI 时，进程里缺少用户级 PATH，终端沿用了它。现在打开的终端会带上完整的用户和系统 PATH。
- **Windows 上读不出 WSL 里 Hermes 的会话**（[#8205](https://github.com/farion1231/cc-switch/issues/8205)）。Hermes 数据在 WSL 里时，改为在对应的发行版内只读读取数据库；需要发行版里有 `python3`（3.7 及以上）。其他路径不受影响。
- **故障转移后，「路由中」标记还停在原来那家**（[#7998](https://github.com/farion1231/cc-switch/issues/7998)）。
- **Pi 子代理的用量统计不上，或记成 unknown**（[#8298](https://github.com/farion1231/cc-switch/issues/8298)）。现在从每个子代理自己的会话文件导入，带上真实的模型和供应商；从升级后第一次导入起统计，之前的不补算。
- **拖动排序供应商时卡片被拉伸、互相遮挡**（[#8283](https://github.com/farion1231/cc-switch/issues/8283)）。
- **Skills 下载失败时，真正的原因被「仓库或分支不存在，请检查地址」盖掉。** 以前配置的分支失败后会依次试 main、master，最后报的是 master 的 404。现在只有 404 才换分支，超时、压缩包过大、解压失败都按原因报错。
- **DeepSeek 一个币种的钱包还有余额，另一个为 0 时显示「余额已用完」**（[#8170](https://github.com/farion1231/cc-switch/issues/8170)）。现在只要有钱包还有余额，就不再列出空钱包，卡片也不会每次启动都自动展开额度面板。
- **窗口较矮时，Codex 模型列表的思考等级弹窗下半截被截掉**（[#8094](https://github.com/farion1231/cc-switch/issues/8094)）。现在弹窗不超出窗口，放不下时列表在弹窗里滚动，「默认等级」一直可见。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- Windows 上已经带尾巴的 `settings.json` 会在首次启动时恢复，原文件保留为 `settings.json.broken-<时间>.bak`；之前更新时已经被重置的设置无法找回。
- Pi 子代理用量从升级后第一次导入开始统计，之前的记录保持原样。
- 在 Windows 上读取 WSL 里的 Hermes 会话，需要发行版里装有 `python3`（3.7 及以上）。

---

### 致谢

感谢 [@Foodie05](https://github.com/Foodie05)（Claude Code 会话识别）、[@MonsterXia](https://github.com/MonsterXia)（Codex 坏工具调用历史）、[@funkpopo](https://github.com/funkpopo)（DeepSeek 工具历史、趋势图样式、拖动排序）、[@JfanLiu](https://github.com/JfanLiu)（聚合模式 beta 请求头）、[@ix-prism](https://github.com/ix-prism)（Claude Desktop 映射循环）、[@Dante-dan](https://github.com/Dante-dan)（WSL 里的 Hermes 会话）、[@SmileMachine](https://github.com/SmileMachine)（路由切换提示）、[@Chaoqi31](https://github.com/Chaoqi31)（Pi 子代理用量）、[@Carl723000](https://github.com/Carl723000)（用量导入提速）、[@alkank](https://github.com/alkank)（土耳其语）、[@NestorRay](https://github.com/NestorRay)（面板过渡清理）的贡献。

感谢 [@wangding0610](https://github.com/wangding0610)、[@DiYi1999](https://github.com/DiYi1999)、[@CaiSre](https://github.com/CaiSre)、[@vincerise](https://github.com/vincerise)、[@qiangyidian](https://github.com/qiangyidian)、[@zhouys0725](https://github.com/zhouys0725)、[@qianlongwuyong-zxl](https://github.com/qianlongwuyong-zxl)、[@ElijahHong](https://github.com/ElijahHong)、[@wx2cyj](https://github.com/wx2cyj)、[@rvwmng9rvk-crypto](https://github.com/rvwmng9rvk-crypto)、[@luckday888](https://github.com/luckday888)、[@ramonmi](https://github.com/ramonmi)、[@quntaoli](https://github.com/quntaoli)、[@LwTen2019](https://github.com/LwTen2019)、[@CYRickyArAr](https://github.com/CYRickyArAr)、[@edwardchenchen](https://github.com/edwardchenchen)、[@ximigoo](https://github.com/ximigoo) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.14] - 2026-10-16

本版本为用量统计面板增加了大量自定义选项：用量页新增「设置」页签，金额可以换成人民币、欧元、日元等币种显示（汇率可以自己改），侧栏「今日」可以选显示金额、Token、请求数或缓存命中率，请求日志可以选显示哪些列，并新增缓存写入、命中率、总耗时和状态码四列；再打开用量页时，会回到上次看的页签、时间范围和图表指标。Claude Code 卡片上的「打开终端」会先说明这个目录是做什么用的，并记住最近用过的目录。还修复了 Codex 经路由连接 Gemini 时第二轮工具调用报 400、路由模式下 Codex 的重试次数设置失效、超过 128 MiB 的 Skills 仓库装不上、含大写字母的自定义定价不生效、Hermes 开发版一直提示有新版本、故障转移队列调整顺序没反应等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**用量金额可以换成其他币种显示。** 用量页原来的「定价」页签改为「设置」，上面是新的「显示」区，下面仍是定价配置。在「币种」里可以选美元（默认）、人民币、欧元、日元、新台币、土耳其里拉，「汇率」预填了参考值，可以自己改。费用仍按美元记录，只在显示时换算，悬停可以看到美元原值；图表先换算再画，坐标轴刻度仍是整数。换算后的金额最多保留两位小数（日元少两位），金额较大时按千分位分隔。

**侧栏「今日」可以选显示什么。** 侧栏用量那一行原来固定显示今日金额，现在可以在「侧栏「今日」」里选金额、Token、请求数、缓存命中率，最多选两项，也可以都不选、不显示。名字不再被后面的数字挤窄；选了两项时，这一行只显示两个数字，完整说明放在悬停提示里。

**请求日志可以选显示哪些列。** 在「请求日志的列」里勾选要显示的列，新增四列，默认都不显示：

- **缓存写入**：写进缓存的 Token 数。Codex、Gemini、Grok 不报告这个数，显示「—」并在悬停时说明。
- **命中率**：每条请求的缓存命中率（[#7298](https://github.com/farion1231/cc-switch/issues/7298)），算法和总命中率相同；向下取到一位小数，接近全中也不会显示成 100%。
- **总耗时**：整个流式响应的时长；从会话日志估算的值前面带「≈」。
- **状态码**：显示这一列时，时间旁边的错误标记就不再显示。

列多时表格可以左右滚动，不再把每一列挤窄。

**用量页记住上次的视图。** 再打开用量页时，会回到上次看的页签、预设时间范围和趋势图、热力图的指标。自定义的日期范围不会覆盖记住的预设范围，应用、供应商、模型筛选不保留。

**「打开终端」先说明再选目录。** 以前点 Claude Code 卡片上的「打开终端」会直接弹出系统的选目录窗口，看不出这个目录是做什么的。现在先弹出「在哪个目录打开终端？」，说明会在你选的目录里打开终端，并用这张卡的配置启动 Claude Code，一般选项目文件夹。上次成功打开的目录会自动填上，「最近用过」里最多列出五个目录，点一下就能选，也可以移除。卡片有自己的地址和 Key 时，还会说明这个终端是隔离的：之后在 CC Switch 里切换供应商不会影响它。

**定价：** 新增 Gemini 4 Argon 的内置价格（[#8356](https://github.com/farion1231/cc-switch/pull/8356)），是 2026-11-30 前的介绍价；已经记成 0 的历史请求会在启动时重新计价。

### 改进

**Claude Desktop 的 1M 模型只显示一行。** Desktop 以前会把每个声明了 1M 的模型列两次：普通的一行，加一行「1M 上下文」。现在只留普通的一行，选中后仍按 1M 窗口用。路由和聚合模式下，下次启动 CC Switch 或切换模式后生效；直连模式下，下次切换供应商或保存这张卡后生效。

**路由时不能删除直连那家，现在会说明原因。** 路由或聚合模式下，直连指向的那张卡不能删除，因为退出路由后要回到它（[#8277](https://github.com/farion1231/cc-switch/issues/8277)）。以前提示写的是「正在用的这家不能删除」，而路由页上这张卡并没有标成正在使用，让人摸不着头脑。现在提示会写明原因，以及先在直连页对别家点「回到直连并使用」再删除。

**连接上游失败时，日志写明具体原因。** 以前路由转发失败只记「error sending request」这类笼统的话，分不出是域名解析、连接被拒、TLS 还是连接被重置（[#8416](https://github.com/farion1231/cc-switch/issues/8416)）。现在日志会带上底层原因，方便判断多家同时失败是不是同一条网络出了问题；记录前会先去掉 URL，查询参数里的 Key 不会进日志。

**预设：** 硅基流动国内站的 Claude Code、Claude Desktop、Hermes、OpenClaw 预设改用 DeepSeek-V4-Flash（原来的 MiniMax-M2.5 已下线）；TokenFactory 在中文界面显示为「词元工厂」；Pi 换成 pi.dev 新的三色图标。

### 修复

- **Codex 经路由连接 Gemini 时，第二轮工具调用报 400「missing a thought_signature」**（[#8336](https://github.com/farion1231/cc-switch/issues/8336)）。Gemini 会在工具调用里返回一个签名，并要求下一轮原样带回，CC Switch 的格式转换把它丢了。现在会保存并带回；CC Switch 在一轮工具调用中途重启、签名丢失时，按 Gemini 文档的做法补一个占位签名，不再报错。其他上游不受影响。
- **路由模式下，Codex 配置里的重试次数不生效**（[#8265](https://github.com/farion1231/cc-switch/issues/8265)）。进入路由后，供应商设置的 `stream_max_retries`、`request_max_retries`、`stream_idle_timeout_ms` 会被丢掉，比如设成 50 次的重试又回到 Codex 默认的 5 次。现在会保留。
- **超过 128 MiB 的 Skills 仓库装不上，还被误报成解压超限**（[#8421](https://github.com/farion1231/cc-switch/issues/8421)）。仓库压缩包以前整个读进内存，上限 128 MiB；现在边下载边写进临时文件，上限提高到和解压一致的 512 MiB，下载超限时单独提示。
- **含大写字母的自定义模型定价不生效，成本一直是 0**（[#8413](https://github.com/farion1231/cc-switch/issues/8413)）。例如按界面显示名填的 `GLM-5.3-Flash-EXL3`。现在查价不区分大小写，新请求和保存后的历史回填都能算上。
- **OpenCode 会话中工具调用多的轮次，估算速度偏低**（[#8402](https://github.com/farion1231/cc-switch/issues/8402)）。耗时以前算到工具执行完，现在算到模型输出结束。
- **OpenCode 一键导入的两个问题**：导入成功后卡片的「已添加」状态不及时更新（[#8380](https://github.com/farion1231/cc-switch/issues/8380)）；名字是中文的供应商导入后在编辑页保存不了（[#8379](https://github.com/farion1231/cc-switch/issues/8379)）。
- **Hermes 开发版一直提示有新版本**（[#8394](https://github.com/farion1231/cc-switch/issues/8394)）。`0.22.1+238.g<sha>` 这类开发版版本号以前被当成正式版 `0.22.1` 去比较，`hermes update` 之后提示也不消失。现在开发版不再提示。
- **WSL 里装了但运行报错的工具，被显示成「未安装」**（[#8167](https://github.com/farion1231/cc-switch/pull/8167)）。以前输出里只要有「not found」就判为未安装，例如「module not found」；现在只认 shell 的「找不到命令」。
- **Codex 父会话里有一条乱码记录时，子代理用量一直统计不上**（[#8360](https://github.com/farion1231/cc-switch/pull/8360)）。现在跳过这条记录，其余正常统计。
- **故障转移队列调整顺序后没变化，却提示成功**（[#8297](https://github.com/farion1231/cc-switch/issues/8297)）。队列里有两家排序值相同，或者新加的供应商没有排序值时，上移下移会写成相同的值。现在调整后的顺序一定会生效。
- **Windows 上同一个项目因为盘符大小写不同，在会话管理里被拆成两组**（[#8233](https://github.com/farion1231/cc-switch/issues/8233)）。例如 `D:\projects\demo` 和 `d:\projects\demo`。现在会合成一组。
- **OpenClaw 在配置 JSON 里改了请求头后，「发送 User-Agent」开关不跟着变**（[#8256](https://github.com/farion1231/cc-switch/issues/8256)）。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- 用量页的「定价」页签移到了「设置」里；币种、侧栏「今日」和请求日志列的设置只保存在本机，不随云同步。
- Claude Desktop 直连模式下，1M 模型的两行要等下次切换供应商或保存这张卡后才合成一行。
- Gemini 4 Argon 的内置价格是 2026-11-30 前的介绍价，之后的正式价会在下一次价格更新里调整。

---

### 致谢

感谢 [@Vincebye](https://github.com/Vincebye)（含大写字母的自定义定价）、[@xianshang33](https://github.com/xianshang33)（OpenCode 速度估算）、[@HaiYangBG1](https://github.com/HaiYangBG1)（OpenCode 一键导入的两个问题）、[@Tsuki-hash](https://github.com/Tsuki-hash)（Hermes 开发版误报新版本）、[@Adonis0123](https://github.com/Adonis0123)（WSL 工具检测）、[@Carl723000](https://github.com/Carl723000)（Codex 父会话乱码记录）、[@Besty0728](https://github.com/Besty0728)（Gemini 4 Argon 定价）的贡献。

感谢 [@maq233](https://github.com/maq233)、[@CR547](https://github.com/CR547)、[@zqbake](https://github.com/zqbake)、[@Hybangbang](https://github.com/Hybangbang)、[@zhang3776813](https://github.com/zhang3776813)、[@zhangyudi-01](https://github.com/zhangyudi-01)、[@zsp1029](https://github.com/zsp1029)、[@hulkbig](https://github.com/hulkbig)、[@tarnish233](https://github.com/tarnish233) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.13] - 2026-10-16

本版本让 Claude Desktop 和 Claude Code、Codex 一样，可以在页面顶部选择直连、路由、聚合三种模式：路由模式下模型列表跟着路由那家走，聚合模式下可以把多家供应商的模型同时放进 Desktop 的模型列表。Codex 新增「自动审批模型」，开了自动审批（Approve for me）的第三方供应商不再请求一个大多数中转都没有的模型而报 404；聚合模式下还可以单独指定子代理用哪个模型和推理强度。切回直连前改为先弹确认框，写明会连到哪家、改哪个文件。GPT 系列模型的上下文窗口统一封顶 272K，不再因为窗口写大了而迟迟不压缩、最后被上游拒绝。Windows 便携版的更新按钮现在直接下载对应的压缩包。Claude Code 的 Haiku 档也能声明 1M 上下文，模型本身是 1M 窗口的预设改为默认勾上 1M。还修复了 Codex 保存配置时报「duplicate key」、路由模式下 Codex 远程压缩失效、装了很多 fnm 版本时切换模式卡住几分钟、Windows 11 上窗口卡死等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**Claude Desktop：直连、路由、聚合三选一。** 以前 Claude Desktop 由每张卡片自己决定是直连还是走模型映射，要不要启动映射服务也是单独的开关。现在它和 Claude Code、Codex、Gemini CLI、Grok Build 用同一套模式面板，在页面顶部选择：

- **直连**：把供应商的地址和 Key 直接写进 Desktop 的配置，请求不经过 CC Switch。需要模型映射的卡片不能直连，会提示先开始路由。
- **路由**：Desktop 的请求经本机 CC Switch 转发给路由那家，模型列表换成路由那家映射表里的模型。之后切换路由那家时，只有模型列表变了才会改写 Desktop 的配置文件。
- **聚合**：默认那家的模型排在前面，其他加入聚合的供应商的模型以「供应商 / 模型」的名字一起出现在 Desktop 的模型列表里，选哪个就发给哪家，最多 200 个。

Desktop 只在启动时读配置，所以每次换模式、换路由那家或增减聚合成员之后，都要重启 Desktop 才生效，界面会逐一提示。Desktop 的路由没有故障转移；退出 CC Switch 时 Desktop 的配置保持不变，要继续用路由或聚合，CC Switch 需要保持运行。以前用模型映射卡的，升级后会自动进入路由模式，见文末升级说明。

**Codex：自动审批可以换一个模型。** Codex 开了自动审批（Approve for me）后，每次沙箱提权都会交给一个审批模型判断能不能放行，而且发给主对话的同一家。第三方卡片以前没法选这个模型：没有模型列表时，Codex 会向供应商请求官方的 `codex-auto-review`，大多数中转都不认，直接报 404；有模型列表时则由主模型自己审批（[#8015](https://github.com/farion1231/cc-switch/issues/8015)、[#5903](https://github.com/farion1231/cc-switch/issues/5903)、[#3855](https://github.com/farion1231/cc-switch/issues/3855)）。

- 直连和路由：Codex 卡片新增「自动审批模型」，可以从这张卡的模型列表里选一个。官方卡片不显示这一项；卡片没有模型列表时这一项不可选，并说明原因。
- 聚合：在聚合页签的「聚合设置」里选，可以选聚合里别家的模型，让审批发给另一家供应商。
- 改完需要重启 Codex。

**Codex 聚合模式：子代理可以用单独的模型。** 聚合模式以前会去掉 `[agents]` 里的子代理模型，子代理只能跟随主模型（[#8286](https://github.com/farion1231/cc-switch/issues/8286)）。现在「让 Codex 使用聚合模式？」确认框和新的「聚合设置」里都可以选子代理模型和子代理推理强度。不用重启 Codex，新开的对话就会生效。选的模型如果已经不在聚合里（成员被移除，或者那家成了默认），子代理会暂时跟随主模型，加回来后自动恢复。

**Claude Code：Haiku 档也能声明 1M。** 以前「模型映射」里只有 Sonnet、Opus、Fable 和子代理几行能勾「声明支持 1M」，因为过去 Haiku 模型都没有 1M 窗口。现在 Haiku 档常常指向第三方模型，而 Claude Code 对不以 `claude-` 开头的模型名一律按 200K 窗口算，不勾就会提前压缩。现在每一行都能勾 1M。路由模式不受影响：路由用的 Haiku 别名本来就按 1M 算。

**预设：** 新增 TokenFactory、Modelflare。

**Windows 便携版：更新按钮直接下载压缩包。** 便携版启动时本来就会检查更新，但点「更新到 vX」只是打开发布页，要在几十个文件里自己找对应的压缩包（[#8300](https://github.com/farion1231/cc-switch/issues/8300)）。现在会直接下载与当前架构（x64 / ARM64）对应的便携版压缩包，解压后覆盖原来的 `cc-switch.exe` 即可；配置和数据保存在用户目录下的 `.cc-switch`，不会因覆盖而丢失。为了避免被杀毒软件拦截，CC Switch 不会自己替换自己的程序文件。

### 改进

**切回直连前先确认。** 进入路由或聚合时本来就有确认框，切回直连却是点了立即生效，只在提示里给一个容易错过的「撤销」。现在「回到直连」按钮、卡片上的「回到直连并使用」，以及路由服务停止时的提示，都会先弹确认框，写明客户端会直接连接哪家、哪个文件里的地址和密钥会被改回去；从路由切回时说明路由目标、故障转移队列和设置都会保留，从聚合切回时说明哪些模型会从 `/model` 里消失。出错直接显示在确认框里，「撤销」去掉了。

**Codex：「聚合模式下子 agent 用经典工具」默认打开。** 主代理和子代理不在同一家时，Codex 新版的子 agent 工具会把任务加密，只有主代理那家解得开，子代理收不到任务（[#8253](https://github.com/farion1231/cc-switch/issues/8253)）。这个开关从设置页挪进「聚合设置」，改为默认打开。

**GPT 模型的上下文窗口封顶 272K。** models.dev 上 GPT-5.6、GPT-6 系列写的是 OpenAI API 的 105 万窗口，但很多中转是用 ChatGPT 订阅转发的，订阅的上限是 272K，而 CC Switch 从地址上分不出是哪一种。窗口写大了，客户端会一直不压缩，直到上游拒绝请求、这一轮直接失败；写小了只是早一点压缩。现在添加供应商时自动补全的 GPT 窗口一律不超过 272K，Hermes、OpenClaw、OpenCode、Pi、Codex 预设里的 GPT 窗口也一起下调；Claude Code 里用 ChatGPT 订阅的「Codex」预设从 372K 改为 272K。比 272K 小的窗口不变。

**模型本身是 1M 窗口的预设，默认勾上 1M。** Claude Code 对不认识的模型名按 200K 窗口算，GLM-5.3、Kimi K3、DeepSeek V4、Qwen3.8、MiniMax-M3、MiMo、LongCat 等 1M 模型的 23 个预设以前没有声明，直连时到 200K 左右就开始自动压缩。现在这些预设里 1M 模型的那几档都默认勾上「声明支持 1M」；Kimi For Coding 有意保持 256K 的压缩窗口，不变。Claude Desktop 里同样模型的 12 个预设，以及转发 Claude Sonnet 5、Opus 5 的 50 个预设，也在模型列表里声明 1M；Claude Haiku 4.x 只有 200K 窗口，以前被一些预设误标成 1M，现在改正。

### 修复

- **Codex 保存配置时报「duplicate key custom in table model_providers」**（[#8271](https://github.com/farion1231/cc-switch/issues/8271)）。`config.toml` 里供应商表头带引号（`[model_providers."custom"]`）时认不出来，保存时又加了一张同名的表。现在双引号、单引号、带空格的写法都能认出来。
- **路由或聚合模式下，Codex 的远程压缩失效**（[#8338](https://github.com/farion1231/cc-switch/issues/8338)）。进入路由或聚合、保存当前供应商或重启 CC Switch 后，供应商开的远程压缩设置会丢掉，Codex 改用本地摘要压缩，带搜索记录的会话可能报 `response protection is unavailable`。现在会保留路由那家的压缩设置。
- **经路由转换 OpenAI Chat 上游时，回复结束后还可能再收到一条错误**（[#8281](https://github.com/farion1231/cc-switch/pull/8281)）。上游发完 `[DONE]` 后断开连接，CC Switch 会在正常结束之后再补一个错误，或者把之后的内容继续转发出去。现在收到 `[DONE]` 就结束。
- **OpenCode 会话的耗时一直是 0、速度列为空**（[#6326](https://github.com/farion1231/cc-switch/issues/6326)）。现在按每条消息的开始和完成时间计算耗时，能显示估算速度。
- **Codex 分支对话翻页后的用量一直不入账**（[#8161](https://github.com/farion1231/cc-switch/issues/8161)）。分支对话翻页生成的续写文件被当成新派生的子会话，一直等不到父会话写到那个时刻。现在能认出这是分支对话自己的续写。
- **用 fnm 装了很多 Node 版本时，切换模式卡住几分钟**（[#8313](https://github.com/farion1231/cc-switch/issues/8313)）。查找命令行工具时去重的写法随路径数平方增长，fnm 的 multishell 目录一多就很慢；现在路径很多时也只要几十毫秒。
- **Windows 11 上窗口卡死、主线程持续高占用**（[#8321](https://github.com/farion1231/cc-switch/issues/8321)、[#8324](https://github.com/farion1231/cc-switch/issues/8324)）。问题出在 WebView2 处理原生拖拽区域时。Windows 上不再使用原生拖拽区域，拖动和双击最大化改用应用自己的处理，标题栏的用法不变。
- **Claude Code 聚合模式下，Haiku 档只有 200K 窗口**。聚合模式会去掉 Haiku 档的 1M 声明，而聚合模型名不以 `claude-` 开头，Claude Code 就按 200K 算。现在 Haiku 档和其他档一样保留 1M 声明。
- **Codex 聚合模式换默认供应商时，预览把原来的默认那家算成 0 个模型**。默认那家本身不发布聚合模型，但换走之后它的模型会全部加进聚合；现在预览显示的是换走之后的数量。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- Claude Desktop 当前用的是模型映射卡的，首次启动会自动切到路由模式、路由到这张卡，直连那边改为官方。重启 Claude Desktop 后生效。
- Codex 的「聚合模式下子 agent 用经典工具」改为默认打开，以前关掉的不会保留；需要关闭的话在「聚合设置」里重新关掉。
- GPT 窗口封顶只影响新添加的供应商和新补全的模型参数，已添加的卡片保持原来的窗口。
- 改了自动审批模型后要重启 Codex。
- 1M 相关的预设改动只影响新添加的供应商；已添加的卡片可以在「模型映射」里自己勾上「声明支持 1M」。

---

### 致谢

感谢 [@HEOJUNFO](https://github.com/HEOJUNFO)（Codex 带引号的供应商表头）、[@zqtqzy](https://github.com/zqtqzy)（路由模式下的 Codex 远程压缩）、[@xue-ding-e](https://github.com/xue-ding-e)（Chat 流在 `[DONE]` 处结束）、[@zhengkaics](https://github.com/zhengkaics) 和 [@SailingLoong](https://github.com/SailingLoong)（OpenCode 会话耗时）、[@Lingbou](https://github.com/Lingbou)（Codex 分支对话翻页用量）、[@hulkbig](https://github.com/hulkbig)（fnm 路径去重）、[@funkpopo](https://github.com/funkpopo)（Windows 窗口卡死）的贡献。

感谢 [@zhangchuanqiang-cloud](https://github.com/zhangchuanqiang-cloud)、[@SRQuan](https://github.com/SRQuan)、[@vvvss7992](https://github.com/vvvss7992)、[@obsidian0215](https://github.com/obsidian0215)、[@wangding0610](https://github.com/wangding0610)、[@XinwangTao](https://github.com/XinwangTao)、[@RRRRSH](https://github.com/RRRRSH)、[@YwaQ96](https://github.com/YwaQ96)、[@Tison6](https://github.com/Tison6)、[@haveqqq](https://github.com/haveqqq)、[@cc10143](https://github.com/cc10143)、[@KDB-Wind](https://github.com/KDB-Wind) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.12] - 2026-10-14

本版本让「应用」页可以完整管理编程工具：安装、升级、卸载，以及检测安装冲突。同一个工具装了多处时，现在可以直接选择卸载多余的那一处，冲突在 CC Switch 里就能解决；升级前会先检查 Node 版本，新版本要求更高的 Node 时不再显示注定失败的升级按钮；Grok Build 新版的安装方式也能卸载了。另外新增「本地」分组，可以直接添加在本机运行的 Ollama、LM Studio、llama.cpp、vLLM，并新增 Ollama Cloud、Groq、Hugging Face、Vercel AI Gateway 等 14 家云平台的预设。会话日志的后台扫描从每 60 秒一次改为每 10 分钟一次，平时更省资源；打开用量页时按所选间隔扫描，新用量反而显示得更快。界面新增土耳其语（社区翻译）；系统语言不在支持范围内时，首次启动改用英文。还修复了云同步恢复 Skills 失败一次后再也恢复不了、Claude Code 经路由连接 Responses 上游时回复结束后又报错等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**「应用」页：安装、升级、卸载、检测安装冲突都齐了。** v4.0.11 加上卸载之后，这一版补齐了剩下的环节。一个工具装了多处时，「诊断安装冲突」会列出每一处，并标出命令行实际使用的「默认」那处；现在卸载时可以选择其中任意一处，留下想用的那份，冲突直接在 CC Switch 里解决。升级前会先核对 Node 版本，不再给出装不上、或者装完跑不起来的升级。

**卸载时可以选择卸载哪一处安装。** 以前确认框只提供当前使用的那一处，而装了多处的用户往往想卸载的是另一处；有多处安装又认不出哪处是默认时，卸载会直接失败。现在确认框会列出检测到的每一处安装，带来源、路径、版本和「默认」标记：只有一处能卸载时自动选中，有两处以上时不预选，不能自动卸载的显示原因并禁用。执行前按你选的路径重新核对一遍，和预览不一致就不执行。

- 支持 Grok Build 0.2.112 起的安装方式（`~/.grok/bin/grok-<version>`），以前会提示「无法自动卸载」。卸载会删除这套安装的全部程序文件，只删文件不删目录，`config.toml` 和会话保留。
- 卸载官方脚本装的工具时，指向同一程序的启动链接（例如 `~/.local/bin/grok`）会一起删除，不再留下失效的命令。
- 已有官方安装、又在 `~/.grok/config.toml` 里设置用 npm 更新时，npm 那一份会被 `grok update` 装回来，确认框会提示这一点。
- Windows 上卸载 Hermes 时，确认框会提示正在运行的 Python 可能被锁定而留下文件；卸载命令成功但随后的状态检查失败时，改为提示「卸载命令已完成，请检查结果」，不再误报卸载失败。

**升级前检查 Node 版本。** OpenClaw 2026.9.3 起要求 Node 24.16 以上，旧版 Node 上升级必然失败，「应用」页却一直显示升级按钮；没有自带检查的 npm 包更糟，npm 只警告一声就装上，装完运行不了。现在发现新版本时会先读取它要求的 Node 版本，和这处安装实际使用的 Node 比较。不满足时这一行写明需要先升级 Node，不显示升级按钮，「全部升级」也会跳过它；执行升级前还会再查一次。认不出的版本写法、查询失败都不会挡住升级；原生程序、Homebrew、Bun 安装和 WSL 里的安装不做这项检查。

**「应用」页更整齐。** 卸载从每行的红色按钮移进行尾的「…」菜单。表头和各行共用同一套列宽，版本列对齐了；读取版本、发现更新、检查更新期间，表头和各列不再左右跳动（[#8293](https://github.com/farion1231/cc-switch/pull/8293)）。隐藏应用的说明改写得更明确：只是不显示，供应商、MCP 等配置都还在，它自己的配置文件也不会被改动。

**本地推理服务：Ollama、LM Studio、llama.cpp、vLLM。** 添加供应商时多了一个「本地」分组，放在「云服务商」之后，里面是连接本机推理服务的预设，默认地址就是各服务的默认端口（Ollama 11434、LM Studio 1234、llama.cpp 9931、vLLM 8000），llama.cpp 旧版、Homebrew 和 Docker 常用的 8080 端口作为备选地址。这些服务默认不校验 Key，预设里填的是各家文档用的占位值。使用前要先启动服务、下载模型，预设里的默认模型可以换成你本地已有的，也可以点「获取模型列表」从服务读取；上下文窗口以启动服务时设定的长度为准。

- Claude Code、Codex 直接连本地服务的 Anthropic Messages 和 Responses 接口，Claude Desktop 经路由连接；OpenCode、OpenClaw、Hermes、Pi 按各自已有的内置供应商情况提供（应用自带了的就不重复添加）。
- 发往本机地址（localhost、127.0.0.1 等）的请求不再走 CC Switch 设置的代理或系统代理。以前设置了代理时，路由转发、测速、获取模型这些请求会被送进代理，连不上本地服务。

**预设：** 新增 Ollama Cloud、Baseten、Meta Model API、DeepInfra、Vercel AI Gateway、Nebius Token Factory、Groq、SambaNova、DigitalOcean、Hugging Face、Microsoft Foundry、Fireworks AI、Mistral AI、Cloudflare AI Gateway；OpenCode 新增硅基流动国内站和国际站（[#4500](https://github.com/farion1231/cc-switch/issues/4500)）；StreamLake 新增 Codex 预设，所有 StreamLake 预设改用公开的 KAT-Coder 接入点，不用再自己创建接入点 ID。

### 改进

**会话日志扫描：后台更省资源，用量页更及时。** 以前不管用不用得上，后台都每 60 秒把会话日志扫一遍，长时间开着 CC Switch 时，这部分读盘和 CPU 一直在消耗；而用量页的「自动刷新间隔」只是重新查一遍数据库，会话用量仍然要等这 60 秒，选 5 秒也没用（[#8301](https://github.com/farion1231/cc-switch/pull/8301)）。现在这个设置改名为「会话日志扫描间隔」：打开用量页时立即扫描一次，窗口重新显示时再扫一次，之后按所选间隔（5、10、30、60 秒，默认 60 秒）扫描；后台扫描改为每 10 分钟一次，只作兜底，平时的后台消耗明显减少。「关闭」选项去掉了，关闭「自动扫描会话日志」时不显示这个设置。经路由的用量本来就是实时记录的，不受影响。

**供应商搜索框不再遮挡或推开卡片。** 搜索框以前浮在列表上方，会挡住第一张卡片的编辑和更多操作按钮（[#8100](https://github.com/farion1231/cc-switch/issues/8100)）。现在它放在卡片上方那一行的最右端：Claude Code、Codex、Gemini CLI、Grok Build 放在模式那一行，其他应用放在「已添加」标题那一行。打开搜索时卡片既不被挡住，也不会被往下推。

**界面语言。** 新增土耳其语，由社区翻译，还没翻译的文字显示英文（[#8208](https://github.com/farion1231/cc-switch/pull/8208)）。首次启动时，如果系统语言是界面不支持的语言（德语、法语、韩语等），界面和托盘改用英文，不再默认简体中文；已经选过的语言不受影响。

### 修复

- **云同步恢复 Skills 失败一次之后，再也恢复不了**（[#8153](https://github.com/farion1231/cc-switch/issues/8153)）。Windows 上下载云同步时如果遇到文件被占用（os error 5），会留下 `skills.bak`，之后每次恢复都在处理它时失败。现在恢复时把云端的 Skills 完整复制到单独的目录再整体替换，不再复用 `skills.bak`；替换和回滚都失败时保留原来的完整副本，并在报错里给出它的位置。
- **Claude Code 经路由连接 OpenAI Responses 上游时，回复已经结束又收到一条错误**（[#8138](https://github.com/farion1231/cc-switch/pull/8138)）。上游在发完结束事件后才断开连接时，CC Switch 会在正常结束之后再补发一个流错误，客户端可能把完整的回复当成失败。现在结束之后的连接错误不再转发。
- **在 MCP、提示词、定价编辑页再次点击侧栏的当前页面，会丢掉「有未保存的修改」的保护**（[#7900](https://github.com/farion1231/cc-switch/pull/7900)）。以前会弹出放弃更改的确认，确认后编辑页还开着，但之后离开页面就不再提醒，改动直接丢失。现在点击当前页面什么也不做。
- **上游返回空错误内容时，错误信息结尾是一个孤零零的冒号**（[#6910](https://github.com/farion1231/cc-switch/pull/6910)），看起来像 CC Switch 吞掉了上游的说明。现在会写明「上游未返回错误内容」。
- **Pi 会话历史的速度一直显示「—」**（[#8278](https://github.com/farion1231/cc-switch/pull/8278)）。Pi 会话导入时耗时固定记成 0，现在按每条回复的请求开始时间和写入时间估算耗时，符合条件的记录能显示估算速度。
- **Pi 配置目录指向 WSL 时，每次写入都先尝试 WSL 不支持的系统调用**（[#8245](https://github.com/farion1231/cc-switch/issues/8245)）。启用 Skills、保存 AGENTS.md 时，现在直接使用在 WSL 路径上可用的写法；自动模式下同步 Skills 改为复制，手动选了软链接的仍会明确报错。
- **Windows 上自动更新重启后，读取 OpenCode、Codex 自带的模型列表时仍可能找不到工具**（[#8262](https://github.com/farion1231/cc-switch/pull/8262)）。v4.0.11 修好了安装和升级，这次把补全后的 PATH 也用到这两处；PATH 里 `%PNPM_HOME%` 这样的变量引用也会按用户和系统环境变量展开。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- 没打开用量页时，后台每 10 分钟扫描一次会话日志（以前是 60 秒），所以不经路由的用量最多晚 10 分钟进入统计；打开用量页会立即扫描。以前选了「关闭」的，改为 60 秒。
- Pi 的速度估算只对升级后新导入的记录生效，已经导入的记录仍显示「—」。
- 新预设和 StreamLake 的改动只影响新添加的供应商，已添加的 StreamLake 供应商仍使用原来的接入点 ID。
- Claude Desktop 选择本地预设时，表单会清空 Key，需要手动填上占位值：Ollama 填 `ollama`，LM Studio 填 `lmstudio`，llama.cpp 填 `no-key`，vLLM 填 `dummy`；启动服务时设了 Key 的，填你设的值。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（用量页会话扫描间隔、「应用」页列对齐、卸载反馈与 Windows PATH 跟进、Pi 会话速度估算）、[@xue-ding-e](https://github.com/xue-ding-e)（Skills 恢复失败、Responses 回复结束后的流错误、搜索框遮挡卡片）、[@alkank](https://github.com/alkank)（土耳其语界面与托盘）、[@AristurtleHu](https://github.com/AristurtleHu)（Pi 配置目录在 WSL 时的写入）、[@Owlbay](https://github.com/Owlbay)（未保存更改保护）、[@loulanyue](https://github.com/loulanyue)（上游空错误内容）、[@xwil1](https://github.com/xwil1)（OpenCode 硅基流动预设）、[@Lingbou](https://github.com/Lingbou)（Windows CI 测试超时）的贡献。

感谢 [@HessianZ](https://github.com/HessianZ)、[@bubblevv](https://github.com/bubblevv)、[@JimMoen](https://github.com/JimMoen)、[@chufeng](https://github.com/chufeng)、[@Wikian233](https://github.com/Wikian233) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.11] - 2026-10-13

本版本为应用增加了卸载功能，现在你可以在「应用」页安装、更新、卸载编程应用了。卸载前确认框会列出要卸载的安装路径和将执行的命令，只卸载能确认来源的安装，配置和会话数据都保留；菜单里另有按安装方式列出的手动卸载命令。添加套餐类供应商（Kimi、智谱、MiniMax 等）时，所有应用都会默认开启套餐额度查询，不再只限 Claude Code，一键导入链接也一样。Codex 用量统计修了两个问题：分叉出来的会话不再每分钟整份重读一遍，Codex 桌面版长会话翻页后分出的子代理用量也能统计了。另外修复了 Windows 上 CC Switch 自动更新重启后安装、升级工具找不到 npm，全屏页面打开时闪烁，以及 Skills 和 MCP 批量开关全部失败时仍提示成功等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**「应用」页可以卸载已安装的工具。** 每个已安装的工具旁边多了「卸载」按钮。点击后先检查当前使用的是哪一处安装，确认框里列出将卸载的安装路径和将执行的命令，确认后才执行；执行前会重新检查一遍，安装情况有变化就不执行。只卸载能确认来源的安装：

- 用 npm 全局安装的（核对包名和安装前缀）；
- 用 Homebrew 安装的 Claude Code、Codex（cask）和 Gemini CLI、OpenCode（formula），其他 Homebrew 包一律不碰；
- 用官方安装脚本安装的 Claude Code、Codex、Grok Build、OpenCode，只删除当前使用的那个可执行文件和它的启动入口，不删除目录，Claude Code 的其他旧版本仍会保留；
- Hermes 调用它自己的 `hermes uninstall --yes`；OpenClaw 先执行官方命令卸载 Gateway 服务，成功后再卸载 CLI。
- Windows 上装在 WSL 里的工具会在对应发行版内卸载，和版本检测用同一个 shell，所以用 nvm 之类装的工具也能找到。

配置和会话数据都保留；有多处安装时只卸载当前使用的那一处，其他的保留。认不出来源的安装不会自动卸载，会提示改用手动命令。「应用」页菜单里新增「手动卸载命令」，按安装方式（npm、pnpm、Bun、Homebrew 等）和运行环境列出各工具的卸载命令，可以复制到终端执行。

**预设：** 新增 StreamLake 国内站、AIComing、SoruxGPT Coding Plan、GrooRoute Pro；修正 StreamLake 国际站 OpenCode、OpenClaw、Pi 预设的地址；AIGoCode 改用新域名。

### 改进

**套餐额度查询在所有应用里默认开启。** 添加地址属于套餐的供应商（Kimi、智谱、MiniMax、火山引擎、OpenCode Go、Command Code）时，以前只有 Claude Code 默认开启套餐额度查询，Codex、OpenCode、Pi、Hermes 等应用要再手动打开一次。现在所有应用都默认开启。一键导入链接也一样：链接没带用量查询脚本、地址属于套餐时，导入后默认开启，确认框里会写明「套餐额度：Kimi For Coding」这样的套餐名；链接写了 `usageEnabled=false` 时仍然关闭。ZenMux 仍只在 Claude Code 里默认开启。已经添加的供应商不受影响。

**全屏页面不再淡入淡出。** v4.0.10 去掉了添加、编辑供应商页面的淡入淡出，但「新增定价」「配置用量查询」「请求地址管理」、统一供应商、工作区文件等页面在 Windows 上打开时仍会闪一下。现在所有全屏页面都不再淡入淡出，macOS 和 Linux 上也一样；授权中心从右侧滑入的动画保留。工作区文件和每日记忆会在内容读完后再打开编辑页，不再先闪出加载页。

### 修复

- **Windows 上 CC Switch 自动更新重启后，安装、升级工具时找不到 npm**（[#8171](https://github.com/farion1231/cc-switch/issues/8171)）。安装包更新后自动重启的 CC Switch 拿不到完整的用户 PATH。版本检测以前已经从注册表补回了 PATH，所以显示工具已安装；但执行安装、升级命令时用的仍是残缺的 PATH，于是找不到 npm。现在执行命令时也用补全后的 PATH，卸载同样受益。
- **Codex 分叉出来的会话每分钟被整份重读一遍**（[#8217](https://github.com/farion1231/cc-switch/issues/8217)、[#8209](https://github.com/farion1231/cc-switch/issues/8209)）。子代理会话、「分支到新聊天」或回退产生的分叉会话，如果父会话还没写到分叉时刻，用量导入会先跳过、稍后再试。从 v3.18 起，每 60 秒一次的同步都会把这些会话整份重新读一遍，再在日志里写一条警告；分叉会话多的用户累计读盘可达数 TB，日志很快涨到轮转上限。现在会记下子会话和父会话文件的状态，文件没变就直接跳过，有变化才重试。计费规则不变：父会话一直没写到分叉时刻（例如闲置很久之后才分叉）的会话，用量仍不计入，这个口径还在讨论中（[#5687](https://github.com/farion1231/cc-switch/issues/5687)）。
- **Codex 桌面版长会话翻页后，分出的子代理用量全部丢失**（[#7084](https://github.com/farion1231/cc-switch/issues/7084)、[#8210](https://github.com/farion1231/cc-switch/issues/8210)）。Codex 桌面版把长会话分页保存，第一页写满后续写到新文件，CC Switch 以前只找得到第一页，翻页之后分出的子代理就一直被判为「父会话还没写到分叉时刻」，用量从 v3.20.1 起一直没统计。现在会把同一会话的各页按顺序拼起来再判断。这些子代理会话以前没被导入过，升级后下一轮同步会自动补上，只要会话文件还在。分叉线程自己翻页之后的续写页仍然统计不到，会在后续版本处理（[#8161](https://github.com/farion1231/cc-switch/issues/8161)）。
- **Skills 和 MCP 批量启用、停用全部失败时仍提示成功。** 现在全部失败时显示红色错误提示，部分失败时显示警告；撤销也按实际结果提示，不再总是显示「已撤销」。
- **工作区编辑器可能把上一个文件的内容存进当前文件。** 打开一个文件再关掉、接着打开另一个文件时，如果后者读取失败，编辑页会在新文件名下继续显示前一个文件的内容，这时点保存就会覆盖新文件。现在读取失败会回到文件列表。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- Codex 子代理用量的补导在升级后的下一轮同步中自动进行，只涉及以前因为父会话分页而一直跳过的子会话，不会重复计入已经导入过的用量。
- 套餐额度默认开启只影响新添加和新导入的供应商。已有的供应商要开启，在卡片上点「配置用量查询」选择 Token Plan 模板即可。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（「应用」页卸载、Windows 自动更新后找不到 npm）、[@NestorRay](https://github.com/NestorRay)（全屏页面闪烁、工作区编辑器读取）、[@Carl723000](https://github.com/Carl723000)（Codex 分叉会话每分钟重读）、[@Lingbou](https://github.com/Lingbou)（Codex 分页会话拼接，并报告了重读告警刷屏和分页索引缺失）、[@jgwy](https://github.com/jgwy)（最早报告并实现了分页会话拼接）、[@xue-ding-e](https://github.com/xue-ding-e)（Skills 批量开关失败提示）、[@mozzie49](https://github.com/mozzie49)（批量撤销结果提示）的贡献。

感谢 [@andyyxw](https://github.com/andyyxw)、[@syanle](https://github.com/syanle)、[@a790798959-hub](https://github.com/a790798959-hub)、[@imsquner](https://github.com/imsquner)、[@loulanyue](https://github.com/loulanyue)、[@YiMore7](https://github.com/YiMore7) 报告问题、提供复现信息和修复思路。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.10] - 2026-10-13

#### 4.0 正式版的第六个修复版本

这一版的重点是一键导入链接（`ccswitch://` 深度链接）：CC Switch 没在运行时点链接不会再丢；链接可以声明接口格式、导入 Pi 供应商、带上网站自己的图标；Codex 和 Grok Build 的链接保留供应商自带的配置，不再被换成固定模板；确认框里可以选导入后是否立即切换。同时发布了中、英、日三语的站长接入指南和在线链接生成器。供应商图标现在可以上传本地图片，存进「我的图标」后所有供应商都能选用；用量页新增首字时间，没开路由也能按会话日志估算。另外修复了路由模式下 Claude Code 的 haiku 档请求被要求思考的上游拒绝、v3.20 及更早用官方账号走路由留下的 Codex 会话打不开、Grok Build 第三方供应商生成不了会话标题等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 一键导入链接

#### 用户能感受到的变化

- **CC Switch 没在运行时点链接，不会再丢。** 以前在 Windows 和 Linux 上，CC Switch 没开着时点一键导入链接，应用会启动，但导入确认框不出现；轻量模式下窗口重建时也会丢。macOS 上同一个链接会弹两次确认框。现在链接会先存下来，确认框显示出来之后才算处理完，中途被打断也不会丢，后到的旧链接也不会盖掉新链接。
- **确认框里可以选导入后是否立即切换。** 供应商链接的确认框新增「导入后立即切换到这个供应商」开关，默认关闭，打开时会提示客户端请求将改发到链接里的地址。OpenCode、OpenClaw、Hermes、MiniMax Code 这类共存式应用是「导入后立即添加到 OpenCode 配置」这样的开关，Pi 是「导入后立即在 Pi 中启用」，这两类默认打开；提示词是「导入后立即启用」。链接里的 `enabled` 只决定开关的初始状态。关掉开关就只保存供应商，不改客户端配置，即使这是该应用的第一个供应商。
- **带用量查询脚本的链接，导入后默认开启用量查询。** 站长在链接里附上脚本，就是想让你导入后直接看到余额，以前还要再手动打开一次。链接写了 `usageEnabled=false` 时仍然关闭；不带脚本的链接和以前一样。脚本在沙箱里运行，只能向供应商地址的同源 HTTPS 发一次请求，确认框里照常完整显示脚本内容。
- **Codex 链接保留供应商自带的配置。** 链接带完整 `config.toml` 时，以前只取出 Key、地址和模型，再套进固定模板，供应商的认证方式、请求头、WebSocket 支持和模型目录地址都会丢。现在保留其中属于这个供应商的部分：连接和认证字段、模型、推理强度、上下文窗口、子代理模型等；模型目录地址只在和接口地址同源时保留，因为 Codex 拉取它时会带上供应商的凭据。`[features]`、MCP、权限这类全局设置不导入。会让 Codex 执行命令或读取本机凭据的供应商配置（`auth`、`aws`、`gateway_oauth`、`env_http_headers`）整条拒绝。不带配置的链接导入结果和以前逐字一致。
- **Grok Build 链接保留模型配置。** 带 `config.toml` 的链接以前也会被换成固定模板，丢掉显示名、说明、接口类型和上下文窗口。现在保留 `[models] default` 指向的那张模型表，地址、Key 和模型仍以链接参数为准；用到 `auth_provider`、`env_http_headers`、`mtls_cert_dir` 的链接会被拒绝。一个供应商在 Grok Build 里只占一张表，所以其他模型表不导入。
- **会被展开执行的值一律拒绝。** 共存式应用会展开配置里的一些特殊写法：Pi 里以 `!` 开头的值会被当成命令执行，`$NAME` / `${NAME}` 会读环境变量；OpenCode 有 `{env:}` / `{file:}`；OpenClaw 和 Hermes 有 `${...}`。链接里出现这些写法时，可能执行命令，或者把本机的密钥和文件内容发到链接里的地址。现在解析链接、合并配置和生成供应商时都会检查，发现就拒绝导入。
- **其他：** 带 `configUrl` 的链接现在一打开就提示不支持，不会等你确认后才失败；提示词链接支持 MiniMax Code，MCP 链接支持 Pi 和 MiniMax Code；导入供应商后托盘菜单会立即刷新。

#### 站长能用的新参数

- **`apiFormat`：** 一个参数声明上游的接口格式（`anthropic` / `openai_chat` / `openai_responses` / `gemini_native`），CC Switch 会换成各应用自己的字段。Claude Code、Codex、Grok Build 的非原生格式需要开启本地路由；应用不支持的组合在解析时就会被拒绝。不带这个参数的链接行为不变。
- **Pi 供应商链接：** 新增支持，导入后写进 Pi 的 `models.json`，链接必须带模型。
- **`iconUrl`：** 填网站自己 logo 的 https 地址。确认框打开时就下载并显示在顶部，导入后作为卡片的自定义图标；下载失败不影响导入，卡片退回内置图标或名称首字母。图片会重绘成小尺寸 PNG 保存，地址本身不保存也不渲染。下载时只连公网地址，并锁定解析结果，防止第二次 DNS 解析指向别处；重定向逐跳检查，最多 3 跳。不走系统代理、不带 Cookie，5 秒超时，最大 256 KB，文件类型必须和内容一致。

#### 站长接入指南和在线生成器

- **[站长接入指南](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-zh.md)**（另有 [English](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-en.md)、[日本語](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-ja.md)）：怎么生成链接、怎么在页面上放「一键导入」按钮（点按钮时再向后端取链接，Key 不会出现在页面源码里）、用户没装 CC Switch 时显示什么、怎么附上用量查询脚本。用 New API 或 Sub2API 搭的站，Key 列表里已经自带「导入到 CC Switch」按钮；区别是 New API 的链接不带用量查询脚本，用户导入后看不到余额。
- **[在线链接生成器](https://ccswitch.io/deplink.html)**：从测试页改成给站长用的生成器，分供应商、MCP、提示词、Skill 四类，按应用列出可选的 `apiFormat`，内置用量脚本模板，填 `icon` / `iconUrl` 时按应用内同样的规则检查。用户手册里原来的生成器链接指向一个从没开通的 GitHub Pages 地址，打开是 404，现在手册和 README 都改指这里。

### 新增

**供应商图标可以上传本地图片，存进「我的图标」反复使用。** 图标选择器分成「我的图标」和「内置图标」两组，搜索框同时筛两组。点「我的图标」第一格的「上传」，选一张 PNG、JPG、WebP 或 SVG（不超过 2 MB），起个名字（默认是文件名）就存进「我的图标」并用在当前供应商上；以后其他供应商、其他应用都能直接选，不用再传一次，重复上传同一张图会复用已有的那条。鼠标移到图标上可以重命名或删除；卡片保存的是图片本身，所以重命名、删除都不影响已经在用它的供应商。图片会缩成 96×96 的 PNG，「我的图标」和供应商配置都随云同步带走，不在磁盘上另存文件；SVG 会先转成位图，里面的脚本和外部请求都不会执行，原始文件不进数据库。一键导入链接带来的网站图标会以「当前图标」显示，可以存进「我的图标」。选择器现在点一下图标就选好并关闭，去掉图标点搜索框旁的「清除图标」。

**用量页显示首字时间。** 路由服务一直记录首字时间，以前只在悬停提示和请求详情里能看到。现在供应商统计和模型统计新增「首字」列，取经路由服务的成功流式请求的中位数，偶尔排队、冷启动的慢请求不会把它拉高；请求日志在「速度」后面也加了「首字」列。没开路由时，按会话日志的时间戳估算，带 ≈ 显示：Claude Code 看以思考开头的回复，Codex 看较新版本写入的时间戳；以正文或工具调用开头的回复没有估算值。升级前导入的记录不补算。

**用量查询新增 Sub2API 模板。** 「配置用量查询」的模板里新增 Sub2API，只需要供应商的 Key 和地址，地址带不带 `/v1` 都行；会显示套餐名，额度不限的订阅不再显示成负余额。

**新增预设：** NekoCode（Claude Code、Claude Desktop、Codex、OpenCode、OpenClaw、Hermes、Pi，MiniMax Code 沿用 Pi 预设）。YYLX 在中文界面显示为「鱼鱼连线」（繁体中文为「魚魚連線」）。

### 修复

- **路由模式下 Claude Code 的 haiku 档请求被上游拒绝**（[#8118](https://github.com/farion1231/cc-switch/issues/8118)）。路由模式往 `settings.json` 里写的是固定的模型别名，Claude Code 按别名决定怎么发思考参数。haiku 档以前写的是 `claude-haiku-4-5`，Claude Code 认为这个模型可以关思考，就发出关闭思考的请求，要求必须开思考的上游会直接拒绝。现在改成 `claude-haiku-5-5`，和 sonnet、opus 档的发法一致。路由本身仍按「haiku」关键词映射，选到哪个模型不变。
- **v3.20 及更早用官方账号走路由留下的 Codex 会话打不开**（[#7948](https://github.com/farion1231/cc-switch/issues/7948)）。v3.17 到 v3.20 用官方账号走本地路由时，Codex 把会话记在 `cc-switch-official` 名下；v4.0 不再写这张表，Codex 恢复这些会话时就会报「Model provider `cc-switch-official` not found」。现在 CC Switch 启动时会把它们移回 Codex 内置的 `openai` 分组，只改会话记录，不碰 `config.toml`。这些会话本来就用官方登录，Codex 也一直把它们当 OpenAI 处理，移动后行为不变。
- **Grok Build 用第三方供应商时生成不了会话标题**（[#7003](https://github.com/farion1231/cc-switch/issues/7003)）。没设 `models.session_summary` 时，Grok Build 用内置的 `grok-4.6` 生成标题，却把请求发到默认模型表的地址，第三方上游会拒绝。现在切换供应商时，`session_summary` 在没设或指向 CC Switch 写的表时会跟着指向当前供应商，切回官方账号时删掉；你自己设的内置模型或自己的表保持不动。
- **OpenRouter、Novita 余额为零时卡片显示「套餐已过期」**（[#8148](https://github.com/farion1231/cc-switch/issues/8148)）。余额为零或为负时，Key 其实还能用，卡片和托盘却显示套餐已过期。现在显示「余额已用完」；接口返回缺失或格式不对的余额时报错，不再当成零余额。
- **Codex 中途换模型后，用量记在了原来的模型上。** Codex 在线程设置里换模型时，日志里不一定会写新的轮次上下文，用量导入以前会把之后的请求记在上一个模型名下（没有更早记录时记成 `unknown`），价格也按原模型算。现在会读取这条设置。已经导入的记录不会自动改写，源会话日志还在的话，可以在用量页的「数据来源」里点「重建 Codex 用量」（重建前会自动备份数据库）。
- **在设置里改了配置目录、还没点保存，改另一项设置时目录也被保存了**（[#7849](https://github.com/farion1231/cc-switch/issues/7849)）。其他设置自动保存时，现在只会带上已确认的目录；被放弃的草稿也不会再留在输入框里。
- **Windows 上打开添加或编辑供应商页面时窗口闪一下。** v4.0.9 修了编辑页先显示加载页的问题，但整页的淡入淡出在 Windows 上仍会闪。现在这两个页面不再做淡入淡出，其他页面不受影响。
- **Windows 上删掉的桌面快捷方式，每次更新都会被装回来。** MSI 升级会先卸载旧版再完整安装新版，以前每次都会重新创建桌面快捷方式。现在只在全新安装时创建；升级时只有原来的快捷方式还在才保留。

**其他：** 「连接模式」的说明改为先讲每种模式的长处：直连最原生，路由可热切换供应商、支持故障转移和格式转换，聚合可在客户端内无缝切换多家模型。用量页的所有表格列统一左对齐，请求日志里供应商和模型两列让出一些宽度给数字列。日文界面把「高級オプション」改为「詳細オプション」。

### 升级说明

**数据库结构没有变化**，仍然是 20。

- 已经在用路由模式的 Claude Code，升级后启动 CC Switch 时会把新的 haiku 别名写进 `settings.json`，新开的 Claude Code 会话会用上。
- Codex 会话的迁移在 CC Switch 启动时自动进行，每个 Codex 配置目录只做一次，改动前的会话记录备份在原有的会话分组迁移备份目录。如果你手动恢复过 `cc-switch-official` 表并且仍在使用，这次迁移会跳过。
- 新增预设只影响新添加的供应商。

---

### 致谢

感谢 [@funkpopo](https://github.com/funkpopo)（OpenRouter 余额为零时显示套餐已过期、Codex 中途换模型后用量记错模型）、[@hulkbig](https://github.com/hulkbig)（设置自动保存时带上未确认的目录）、[@NestorRay](https://github.com/NestorRay)（Windows 上打开供应商页面时的闪烁）的贡献。

感谢 [@hao-lin-lwh](https://github.com/hao-lin-lwh)、[@desmonna](https://github.com/desmonna)、[@mossonli](https://github.com/mossonli)、[@enderzcx](https://github.com/enderzcx)、[@nbcoming](https://github.com/nbcoming)、[@liyangdeamo-svg](https://github.com/liyangdeamo-svg)、[@linhay](https://github.com/linhay)、[@aofee](https://github.com/aofee) 报告问题、提供复现信息和帮忙验证。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.9] - 2026-10-11

#### 4.0 正式版的第五个修复版本

重新梳理了添加供应商的整个流程：表单按填写顺序排列，地址和 Key 之后就是模型列表；点「获取模型列表」后弹窗自动打开，每个模型的上下文窗口、是否支持推理和图片输入都已经查好，勾选后点「应用」就连同参数一起加进列表，同一个弹窗里取消勾选就能移除；字段说明收进「?」，提示会按应用当前是直连、路由还是聚合来显示。另外修复了 Codex 新建线程和自动化在部分上游报错、整个线程无法继续的问题：经路由转成 Chat 协议的 DeepSeek、OpenCode Zen 等报 400，xAI 原生 Responses 报 422。WSL2 里的 Claude Desktop 等连不上本机回环的客户端，现在可以在「设置 → 本地路由」填一个「连接地址」。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 重新梳理的供应商添加流程

这一版把添加和编辑供应商的表单从头到尾理了一遍，主要是 Claude Code、Codex 和聚合三种布局。以前模型列表收在高级选项里，排在它所决定的默认模型后面；获取到的模型只能在列表下方逐个添加，加完还要逐个核对自动填好的参数；几乎每个字段下面都有一段灰字，有些提示和你实际所处的模式对不上。现在按填写顺序走一遍：

**1. 地址、Key 和上游格式。** 先选预设或填地址和 Key。选上游格式时，提示按应用当前的模式显示：应用处在直连模式时，如果选的格式需要转换，格式下面会提示这张卡正在直连使用、改成这种格式保存后请求会失败，或者这种格式要先切到路由或聚合才能用。Claude Code 的上游格式选 OpenAI Chat 或 Responses 时，不再显示用不上的认证字段。

**2. 模型列表：获取、挑选、自动填参数。** Codex 的模型列表从高级选项里挪了出来，紧跟在地址和 Key 后面，和聚合布局一样叫「模型列表」。Claude Code 聚合、Codex、OpenCode 和 MiniMax Code 的模型列表现在这样添加模型：

1. 点模型列表上的「获取模型列表」。
2. 获取成功后「选择模型」弹窗自动打开。每个模型旁边已经显示好上下文窗口，以及是否支持推理和图片输入，数值来自同地址的预设，其次按供应商地址查 models.dev，再其次查模型厂商自己的条目。
3. 勾选想要的模型，点「应用」。新模型追加到列表末尾，参数按弹窗里显示的值直接填好，不再弹「已补全……的上下文等参数，请核对」的提示。

同一个弹窗也负责删除：勾选表示「在列表里」，已配置的模型默认勾选，取消勾选后点「应用」就会从列表移除，点「取消」什么都不改。留下的模型保持原来的顺序和设置。已配置但供应商这次没返回的模型，单独列在「不在供应商列表中」一组，也能一并清理。弹窗支持搜索、全选 / 全不选、只看已选，并显示已选数量；获取过一次后按钮变成「选择模型」，再点不会重新获取，需要时在弹窗里点「重新获取」。

**3. 默认模型：列表第一行。** Codex 有模型列表时，第一行就是默认模型，不再单独有一个默认模型输入框；改名或删掉第一行，默认模型跟着变。列表原本为空时，添加模型会自动把当前的默认模型放在第一行，默认模型不会因为加了列表而变掉。没有配置模型列表的卡仍然保留默认模型输入框：这类卡用的是 Codex 自带的 `/model` 菜单，加上列表后菜单里只会剩下列表里的模型。聚合模型列表也去掉了每行的 ★ 和「设为默认模型」，规则同样是第一行即默认。

**4. 子代理（Codex，新增）。** Codex 表单新增「子代理模型」和「子代理推理强度」，对应 `config.toml` 里 `[agents]` 下的 `default_subagent_model` 和 `default_subagent_reasoning_effort`。留空就删掉对应的键，子代理沿用主代理的设置；切换供应商时这两项跟着换，`[agents]` 下的其他设置不动。填的模型不在模型列表里时，表单会提示并可以一键加入：不在列表里的模型，Codex 拿不到它的上下文窗口，经路由转成 Chat / Anthropic 协议时还会被换成默认模型。聚合模式下不写这两项，子代理跟随主模型，以免主代理换到另一家的模型后，子代理又被送回默认供应商。

**5. 高级选项。** 「完整 URL」开关只对端点路径不标准的网关有用，挪进了高级选项；已经打开它的卡，编辑时高级选项会自动展开。User-Agent 和请求覆盖合成一块，统一注明只在路由和聚合模式下生效。

**贯穿整个表单：说明收进「?」。** 字段是什么、什么时候用，放在字段名后面的「?」里；页面上只留需要你注意的后果，比如改了模型列表要重启 Codex、最大输出超过实际上限会报 400。托管账号的卡（Codex、xAI 登录和 Copilot）上，后端本来就不读的字段不再显示；旧版残留字段的提示缩成一句话；Claude Desktop 的模型模式说明改成一句话：供应商提供原生 Claude 模型时用直连，DeepSeek、Kimi 等第三方模型用模型映射。

### 新增

**「设置 → 本地路由」新增「连接地址」。** CC Switch 写进客户端配置的代理地址（包括 Claude Desktop 的网关地址）以前总是按监听地址推导，监听 `0.0.0.0` 时写的是 `127.0.0.1`。WSL2（NAT 模式）里的 Claude Desktop 会话访问不到 Windows 的本机回环，所以一直连不上，把监听地址改成 `0.0.0.0` 也没用。现在把监听地址设为 `0.0.0.0`，再在「连接地址」里填 WSL 能访问到的 Windows 地址，写给客户端的代理地址就会改用它。保存后会直接改写正在走路由的客户端，不用重启路由服务。这个设置只保存在本机，不会随云同步带到其他设备。

**新增预设：** SoruxGPT、IKunCode、RunToken、BotCF、YYLX、TokenFlux、OpenModel。

### 修复

- **Codex 新建线程或跑自动化时，DeepSeek 等上游报 400，整个线程用不了。** Codex 桌面版新建线程时会往历史里插入一条没有对应工具调用的工具结果（create_thread 回执）。经路由把 Responses 转成 Chat 协议时，这类结果以前被当成 `role=tool` 消息发出去，DeepSeek、OpenCode Zen 这类严格的 Chat 上游会拒绝这个线程里的每一次请求。现在这类找不到对应调用的工具结果会改成一条带标记的用户消息，里面的图片照常作为图片发送；有对应调用的工具结果和以前完全一样。
- **Codex 用 xAI 原生 Responses 时报 422，线程无法恢复。** Codex 桌面版插入的回执（新建线程、自动化更新、心跳、跨线程消息）没有 `call_id`，xAI 会以「缺少 `call_id`」拒绝整个请求，而回执一直留在历史里，所以这个线程之后都发不出去。现在只在发往 xAI 时，把这类回执改写成带同样标记的用户消息，保留文字和图片；有 `call_id` 的条目和其他上游都不受影响。
- **Claude Code 的上游格式选 OpenAI Chat 或 Responses 时，路由发出的是 `x-api-key`。** 以前请求头只看 Key 的变量名，用 `ANTHROPIC_API_KEY` 的卡会发 `x-api-key`，OpenAI 格式的上游不认。现在 OpenAI 格式一律用 `Authorization: Bearer`，Anthropic 格式仍按变量名决定。
- **Claude Code 聚合模式只用默认供应商的兼容开关。** 选到其他供应商的模型时，可能发出那家不支持的功能而报错。现在按开关的性质合并所有成员的设置：关闭实验性 beta、Artifact、自动模式服务器这类，只要有一家关就关；工具搜索、始终启用 effort、细粒度工具流式这类，所有成员都开才开。额外请求体、思考和窗口相关的开关仍然跟随默认供应商。
- **启动时界面语言不对，打开设置页后才变回来。** 首屏语言读的是浏览器缓存，缓存为空或过期时（比如清过 WebView 数据、把 `~/.cc-switch` 复制到新电脑）会先显示系统语言。现在启动时会读取保存的语言设置并立即应用。
- **macOS 上连不上局域网里的 API 地址。** CC Switch 现在会向 macOS 申请「本地网络」权限。第一次连接局域网地址时系统会弹出授权，这次请求可能仍然失败，点「允许」后重试即可。如果以前点过拒绝，需要到「系统设置 → 隐私与安全性 → 本地网络」里打开 CC Switch。
- **打开供应商编辑面板时页面闪一下。** 编辑面板以前先打开一个加载页再换成内容；现在等内容准备好再打开，保留和新增面板一样的淡入效果。

**其他：** Flatpak 构建文档修正了 `--bundles` 参数的写法，并说明没有签名私钥时怎么跳过更新包。

### 升级说明

**数据库结构没有变化**，仍然是 20。新增预设只影响新添加的供应商。

---

### 致谢

感谢 [@NeeYoonc](https://github.com/NeeYoonc)（Codex 线程里找不到对应调用的工具结果不再导致 Chat 上游报 400）、[@allenxu09](https://github.com/allenxu09)（本地路由的「连接地址」）、[@chivopic](https://github.com/chivopic)（macOS 本地网络权限）、[@NestorRay](https://github.com/NestorRay)（打开编辑面板时的闪烁）、[@zydo](https://github.com/zydo)（Flatpak 构建文档）的贡献。

感谢 [@loulanyue](https://github.com/loulanyue) 更早提交了同一问题的修复，感谢 [@OriyukiAkari](https://github.com/OriyukiAkari) 实测确认 xAI 原生 Responses 也有这个问题。感谢 [@Z-Eternal](https://github.com/Z-Eternal)、[@xulimeng2022](https://github.com/xulimeng2022)、[@flame916](https://github.com/flame916)、[@hej56230-commits](https://github.com/hej56230-commits)、[@Soliton1912](https://github.com/Soliton1912)、[@gggjjto](https://github.com/gggjjto)、[@KinJ](https://github.com/KinJ)、[@xue-ding-e](https://github.com/xue-ding-e) 报告问题、提供复现信息和帮忙验证。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.8] - 2026-10-10

#### 4.0 正式版的第四个修复版本

只装了 Codex 桌面版、没有单独装 Codex 命令行的用户，现在也能用 Codex 聚合模式了。官方模型列表读不到时，提示会写明原因，问题解决后提示也会自己消失。添加和编辑供应商时，「获取模型列表」会带上你配置的请求头，需要额外请求头的网关不会再拒绝。「设置 → 数据」新增「打开日志」按钮。深色模式的文字调暗了一些，不再那么刺眼。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**「设置 → 数据 → 应用诊断日志」新增「打开日志」按钮。** 点击后会在系统的文件管理器里选中 `cc-switch.log`；日志文件还没生成时打开日志所在的文件夹。报告问题时可以直接把它附上，不用再去找隐藏的配置目录。

### 修复

- **只装了 Codex 桌面版时，聚合页提示「读取不到 Codex 模型列表」，聚合模式用不了。** 联网获取官方列表失败时，CC Switch 会改用 Codex 命令行自带的模型列表，但以前只在系统路径里找 `codex` 命令。只装桌面版的用户没有这个命令，所以一直失败。现在找不到时会再去用 Codex 桌面版自带的命令行：macOS 上找「应用程序」里的 ChatGPT.app 和改名前的 Codex.app，两个都在时用 ChatGPT.app，避免旧的 Codex.app 给出过时的模型列表；Windows 上找桌面版安装目录里最新的一个版本。单独安装的 Codex 命令行仍然优先。
- **官方模型列表读不到时，提示看不出原因，问题解决后提示也不会消失。** 以前所有原因都显示成同一句「读取不到 Codex 模型列表」。现在提示下面会列出具体原因，并告诉你怎么处理：Codex 没有可用的 ChatGPT 登录、登录超过 8 天没有刷新、登录信息不完整、读不到 Codex 版本、联网获取失败、返回的数据不完整；Codex 自带的列表则分为找不到 Codex 命令行、命令行没能输出列表、列表里没有能用的模型。联网失败和命令行失败的详细信息会写进日志。另外，以前换用备用列表后，即使官方列表后来恢复了（比如过期的登录被 Codex 自动刷新），提示也要等你下次手动切换才会消失；现在 CC Switch 会自动换回官方列表，提示随之消失。
- **「获取模型列表」不带你配置的请求头，需要额外请求头的网关会拒绝。** 比如 Cloudflare AI Gateway 要求 `cf-aig-authorization` 请求头。现在 OpenCode 供应商会带上它配置的请求头；Claude Code、Codex 和 Grok Build 供应商会带上「Header 覆盖」里填的请求头，格式不对或留空时照常获取。在 Codex 和 Grok Build 的表单里修改「Header 覆盖」后，已经获取的模型列表会清空，避免选到当前身份用不了的模型。
- **深色模式的文字太亮，看久了刺眼。** 三档文字颜色都接近纯白，满屏表格和标签时显得很冲，主次也分不清。现在三档都调暗了一些，次要文字在卡片和选中背景上仍然保持足够的对比度。浅色模式没有变化。

**其他：**
- v4.0.7 发布说明里「压缩 Codex 历史会话」一节补充了怎么打开、什么时候压缩、怎么继续旧会话、CC Switch 里怎么显示和需要注意的地方。
- 英文和日文的额度显示说明、英文、日文和繁体中文的备份提示，改用界面上实际显示的名称。

### 升级说明

**数据库结构没有变化**，仍然是 20。

---

### 致谢

感谢 [@SailingLoong](https://github.com/SailingLoong)（OpenCode 获取模型列表时带上请求头）、[@ggbdpq](https://github.com/ggbdpq)（Claude Code、Codex 获取模型列表时带上「Header 覆盖」）的贡献。

感谢 [@xovow](https://github.com/xovow)、[@YX-bobi](https://github.com/YX-bobi)、[@cydebbb](https://github.com/cydebbb) 报告问题和提出建议。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.7] - 2026-10-10

#### 4.0 正式版的第三个修复版本

同一个 OpenAI 账号下的 Plus 和 Team 工作区，在 4.0 里切不过去，这个版本修好了。额度可以改回 3.x 那样显示「已用」，在「设置 → 通用 → 外观」里切换。Codex 的历史会话可以在 CC Switch 里打开压缩，会话管理和用量统计也能读取压缩后的会话。直连和路由互相切换后，CC Switch 也会提示重启 Codex；Windows 上第一次能看到这条提示。用量统计这次修了几处算错的地方，包括 Claude 1 小时缓存写入的价格和部分中转站的缓存命中。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**可以压缩 Codex 的历史会话。** Codex 会把每个会话完整记录在 `~/.codex/sessions` 下，用得多的话这个目录会涨到几十 GB。Codex 自己有一个还在开发中的压缩功能，默认关闭；CC Switch 这次加了开关，并且能读取压缩后的会话。

- **怎么打开：** 在「设置 → 应用配置 → Codex」打开「压缩 Codex 历史会话」，旁边会显示 `sessions` 和 `archived_sessions` 两个目录当前一共占多少空间。这个开关直接改 Codex 的 `config.toml`：打开时写入 `[features]` 下的 `local_thread_store_compression = true`，关闭时删掉这一行，CC Switch 不另外保存这个设置。
- **压缩什么时候发生：** 打开后不会马上压缩。Codex 每次启动时会在后台把 7 天以上没动过的会话文件压成同名的 `.jsonl.zst`，再删掉原文件。实测压缩后大约只占原来的六分之一。
- **继续旧会话：** 照常在 Codex 里继续就行，Codex 会先把这个会话解压回原来的格式。
- **在 CC Switch 里：** 压缩过的会话照常出现在会话列表里，可以查看和删除，用量照常统计，压缩前后也不会重复计算。为了在会话很多时也能很快打开列表，CC Switch 只读压缩文件的开头，所以这些会话不显示最后一条回复的预览，最后活跃时间取文件的修改时间。
- **需要注意：** 需要较新版本的 Codex，改完要重启 Codex 才生效。这是 Codex 还在开发中的功能，打开后 Codex 每次启动都会显示一条提示。关闭开关后不再压缩新的会话，已经压缩的会话保持原样，只有在 Codex 里继续时才会被解压。其他直接读取 `.jsonl` 会话文件的工具可能读不到压缩后的会话。

即使不打开这个开关，Codex 的后台服务也可能自己压缩会话。以前 CC Switch 只认未压缩的会话文件，这些会话会从会话列表里消失，用量也不会导入，现在都能正常读取。

**额度可以显示「已用」。** 4.0 把各档额度都改成了「剩余 x%」，有人习惯 3.x 的「已用 x%」，也有人希望和 Codex 自己的写法一致，所以做成了设置。在「设置 → 通用 → 外观 → 额度显示」选「剩余」（默认）或「已用」，供应商卡片、授权中心和托盘都会跟着变。只有各档的百分比会换，余额、Codex Credits 和重置次数始终显示剩余，用完的档位仍然显示「已用完」。颜色和「快用完」提醒仍然按剩余算，已用 94% 和剩余 6% 一样是橙色。展开后的进度条长度跟着显示的数字走，已用 30% 就画 30%。

**直连和路由互相切换后，也会提示重启 Codex。** 已经打开的 Codex 还在用启动时读到的模型列表。以前只在聚合模式下检查，直连和路由互相切换后，即使模型列表变了也不会提示。现在三种模式都会检查。关掉提示后如果模型列表又变了，提示会再次出现。

**Windows 上也能看到重启 Codex 的提示了。** 以前判断 Codex 有没有在运行，靠读系统进程列表，这个方法在 Windows 上用不了，模型列表和账号的提示都不会出现，重启按钮也总是说后台服务没在运行。现在 Windows 上按 Codex 后台服务自己记录的进程号判断它是否在运行，只在确认它在运行时提供重启按钮。CC Switch 在 Windows 上看不到 Codex 桌面版和编辑器插件，所以只要模型列表或登录账号和你上次关掉提示时不一样，就会提示「切换前就开着的 Codex 可能还在用之前的账号或模型列表」；这些客户端没开着的话，直接关掉提示就行。刚升级时不会弹出这条提示。

**从应用页菜单打开「配置目录」时，设置页会滚到这个应用的条目**，并让它的边框闪两下。滚动途中你自己滚动或点击，会马上停止；系统开启了减少动态效果时直接跳过去。

### 修复

- **同一个 OpenAI 账号下的 Plus 和 Team 工作区，在 Codex 里切不过去。** 4.0 只按用户来认 Codex 的官方登录，同一个人的不同工作区被当成「已经登录了这个账号」，`auth.json` 不会改写，也不会提示重启。暂存登录信息时也按用户记，同一个人的几个工作区只剩一份。现在按「用户 + 工作区」来认，和 Codex 自己判断账号有没有变的方式一致。升级后会自动整理暂存的登录信息，被合并掉的工作区会从官方卡片里找回来；已经登出的账号不会被恢复。
- **Codex 供应商的地址写在 `config.toml` 顶层时，编辑保存会把地址删掉。** 这类配置在编辑器里请求地址显示为空，保存后地址被删除，路由报「Codex Provider 缺少 base_url 配置」；直连模式下切过去还会走到 OpenAI 官方地址。现在会把顶层地址整理到 `[model_providers.custom]` 里，编辑器能显示，保存也会保留。表单也不再生成这种写法。
- **Windows 用户名里有中文等非 ASCII 字符时，在「应用」页升级工具失败**，提示「系统找不到指定的路径」。Claude Code 供应商卡片上的「打开终端」也会读不到临时配置，Claude Code 不报错，直接用默认配置启动；项目目录带中文时也一样。原因是 CC Switch 生成的批处理文件按 UTF-8 写入，`cmd.exe` 却按控制台代码页读。升级脚本现在会先切换到 UTF-8，这一步只在它自己的隐藏窗口里生效；「打开终端」不切换代码页（那会改掉你自己终端的设置），改为不把这些路径直接写进批处理文件。
- **Codex 在官方供应商下继续旧的第三方会话时，报错提示让你重启。** Codex 继续会话时会沿用会话创建时的供应商，第三方会话会一直指向本地路由，重启 Codex 也没用。现在报错会说明这是旧的第三方会话，需要新开会话；只有确实是 Codex 没有重新读取配置时，才提示重启。
- **Claude 的 1 小时缓存写入按 5 分钟的价格计费。** 1 小时缓存写入的单价是输入价的 2 倍，5 分钟的是 1.25 倍，以前一律按 5 分钟算，少算了不少。现在代理日志和 Claude Code 会话导入都会分开计价。
- **部分 OpenAI 兼容中转站的缓存命中显示为 0。** 有的中转站把 `cache_read_input_tokens` 固定写成 0，真实命中数放在 `prompt_cache_hit_tokens` 里，以前读到 0 就不往下找了，缓存命中显示为 0，未命中的输入也被多算。现在遇到 0 会接着看下一个字段。Claude Code 经路由转 OpenAI Chat 格式、Codex 和 Grok Build 使用 Chat 格式的上游时都按这个规则读。
- **Codex 会话导入的用量里没有缓存写入。** GPT-5.6 和 GPT-6 的缓存写入被按普通输入计价，现在会单独记录。
- **Claude Sonnet 5.5 和 Haiku 5.5 的费用记为 0。** 内置定价表补上了这两个模型。
- **用量统计「Claude」页里，同一个供应商在 Claude Code 和 Claude Desktop 里都配置过时，会出现两行一样的记录**，切换应用后还会留下旧的行。
- **OpenCode 和 MiniMax Code 的额外选项，编辑其中一项后，其他没动过的值类型会变。** 比如字符串 `"123"`、`"false"` 被存成数字或布尔值。现在没改过的值保持原样，改名时也不能改成已有的名字。
- **OpenClaw 打开或关闭「发送 User-Agent」时，其他自定义请求头全被删掉。** 现在只改 User-Agent 这一项。
- **Pi 和 MiniMax Code 的「火山 Agent Plan」预设用的是 Coding Plan 的地址**，Agent Plan 的 Key 用不了。现在改用 Agent Plan 自己的地址，另外新增「火山 Coding Plan」预设。

**其他：**
- 中文版聚合模式指南和三语用户手册补充了两个 Codex 常见问题：子 agent 换到另一家供应商后读不到任务，以及官方 5 小时额度用完后 `/model` 被锁定在 Luna Reserve，暂时把第三方供应商设为默认可以绕开。
- 「统一 Codex 会话历史」的说明改为只针对 Codex CLI：Codex 桌面版更新后已经能显示所有供应商的会话，只用桌面版的话不需要打开。

### 升级说明

**数据库结构没有变化**，仍然是 20。

**Claude 的缓存写入费用升级后会变高。** 用 1 小时缓存时（Claude Code 主会话通常就是），新记录的缓存写入按正确的价格计算，每天的费用会比升级前高一截。这是以前少算了，不是涨价；升级前的记录不会重算。

**Claude Sonnet 5.5 和 Haiku 5.5 以前记为 0 的费用**，会在启动时按新价格补算。Haiku 5.5 只按 10 万 token 以内的价格计算，更长的提示词会少算。

**已经添加过的「火山 Agent Plan」供应商（Pi、MiniMax Code）不会自动修改**，请把请求地址里的 `/api/coding/v3` 改成 `/api/plan/v3`，或者删掉后用新预设重新添加。

---

### 致谢

感谢 [@ggbdpq](https://github.com/ggbdpq)（中转站缓存命中显示为 0、OpenCode 额外选项类型被改、直连和路由切换后的重启提示）、[@Chaoqi31](https://github.com/Chaoqi31)（报告并修复 Claude 1 小时缓存写入计价、Codex 会话导入缓存写入）、[@Yanxcyan](https://github.com/Yanxcyan)（Claude Sonnet 5.5 / Haiku 5.5 定价、火山 Agent Plan 预设）、[@hulkbig](https://github.com/hulkbig)（报告并修复 OpenClaw 自定义请求头被删）、[@Railgun-wiki](https://github.com/Railgun-wiki)（报告并修复用量统计重复行）、[@funkpopo](https://github.com/funkpopo)（设置页滚到应用配置条目）的贡献。

感谢 [@yleo888](https://github.com/yleo888)、[@harvey500](https://github.com/harvey500)、[@friendlzw](https://github.com/friendlzw)、[@burningimlam](https://github.com/burningimlam)、[@JinLin-Yu](https://github.com/JinLin-Yu)、[@winter-maple](https://github.com/winter-maple)、[@SamPheng](https://github.com/SamPheng)、[@cjmarklll](https://github.com/cjmarklll)、[@LeenixP](https://github.com/LeenixP)、[@EMnian](https://github.com/EMnian) 报告问题和提出建议。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.6] - 2026-10-09

#### 4.0 正式版的第二个修复版本

供应商页的页头多了搜索按钮，还能按请求地址查找。Skills 检查到更新后可以一键全部更新，确认前会列出要更新的 Skill。额度数字的绿、橙、红三色回来了，剩余不足 20% 就会变色提醒。Codex 聚合模式下，主 agent 和子 agent 用不同供应商时子 agent 读不到任务，现在可以打开新开关改用经典子 agent 工具。这个版本还修复了 Claude Code 经路由转 OpenAI Chat 格式时最后一段回复丢失、Codex 聚合模式下官方模型消失、托盘看不到火山等 5 小时额度等问题。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

---

### 新增

**供应商页加了搜索按钮。** 以前只能按 ⌘F / Ctrl+F 打开搜索，很多人不知道有这个功能。现在「添加供应商」旁边有搜索按钮，除了名称、备注和官网，也能按请求地址查找。关掉搜索框后列表会恢复完整，不会再停在筛选结果上。不需要这个按钮的话，可以在「设置 → 通用 → 侧栏与页头」关掉「显示供应商搜索」，快捷键照样能用。

**Skills 一键更新全部。** 以前要先检查更新，再把列表筛到「可更新」，再到筛选栏里找「全部更新」。现在检查到更新后，「检查更新」按钮会直接变成「全部更新（N 个）」，确认框会列出每个要更新的 Skill 和它的来源仓库。确认后对话框马上关闭，按钮上显示更新进度。重新检查放到了「…」菜单里。

**额度数字的颜色回来了。** 4.0 把额度文字都改成了灰色，额度充足还是快用完很难一眼看出来。现在恢复 3.x 的绿、橙、红三色，只给数字上色，档位名称和「剩余」两个字仍是灰色。剩余不足 20% 就会变色提醒（以前是 10%），托盘里的「快用完」也按 20% 算。

**Codex 聚合模式可以让子 agent 用经典工具。** Codex 新版的子 agent 工具会把主 agent 交代的任务交给主 agent 所在的服务商加密，子 agent 换到另一家供应商就解不开，只能报错或拿到空任务。在「设置 → 应用配置 → Codex」打开「聚合模式下子 agent 用经典工具」后，聚合里的所有模型改用 Codex 经典的子 agent 工具，任务以明文传递；代价是没有 `followup_task`、`interrupt_agent` 等新版功能。开关默认关闭，只影响聚合模式，改完要重启 Codex。开关关闭时遇到这种情况，CC Switch 会直接返回错误说明原因并提示这个开关，不再让子 agent 带着空任务运行，也不再让 Codex 反复重试。

**Codex 切换账号后会提示重启后台服务。** Codex 的后台服务不一定会重新读取登录信息，切换账号后可能还在用切换前的账号。以前只有聚合模式下模型列表变了才会提示重启，现在直连、路由、聚合三种模式下切换了账号都会提示，点按钮确认后才会重启后台服务；用 Codex 桌面版或编辑器插件时，提示完全退出后重新打开。

**CC Switch 有新版本时，侧栏「设置」上的提示点改成绿色**，点「设置」会直接打开「关于」页。「应用」上的工具更新提示点保持原样。

### 修复

- **Claude Code 经路由转换到 OpenAI Chat 格式的供应商时，最后一段回复整段丢失。** 有的上游在结束时不发送结束原因，或者发完结束原因后又补了一段内容，转换后的最后一段文字或工具调用没有正确结束，Claude Code 会丢掉这段内容，还会触发重试。
- **Codex 聚合模式下，带有网页搜索记录的会话压缩上下文时报 502。** 压缩时 CC Switch 会删掉请求里的工具定义，但历史记录里还有网页搜索、函数调用这些工具调用，部分上游会直接拒绝这样的请求。现在压缩时保留工具定义，并要求模型这一轮不调用工具。
- **Codex 聚合模式下，官方账号设为默认后，`/model` 里只剩第三方模型。** CC Switch 按 PATH 里 `codex` 命令的版本去拉官方模型列表，官方对 0.140 及更早的版本只返回隐藏的模型。只用 Codex 桌面版的用户 PATH 里常常留着旧版命令行，官方模型就全被隐藏了。现在按本机实际在用的最新版本去拉（命令行、桌面版、编辑器插件都算）。如果拉到的列表里没有可显示的模型，会改用 CC Switch 自带的列表，并提示升级 Codex。
- **Codex 用路由转 Chat 格式的第三方供应商或 GitHub Copilot 时，模型目录会跟着官方条目的改动变化。** 以前 CC Switch 照着 Codex 本地缓存的官方 gpt-5.5 条目生成这类模型的目录，官方每次改这个条目（比如设为隐藏、换成新的工具形态）都会带到第三方模型上；缓存还写明 GPT-5.5 将在 10 月 14 日下线，下线后每次切换都要额外启动一次 Codex 命令行。现在一律使用 CC Switch 自带的模板。
- **删除托管的 ChatGPT 账号或全部登出后，绑定这个账号的 Codex 供应商无法切换。** 这些供应商还指着已删除的账号。现在删除或登出时会一起解除绑定，供应商改为跟随 Codex 自己的登录。供应商会随云同步，所以只解除本机账号的绑定，其他设备上的账号绑定不受影响。
- **用 npm 安装的 Claude Code，在 macOS、Linux 上通过「应用」页升级后无法运行。** 上一版修好了 npm 12 下的安装，但升级时调用的 `claude update` 仍会被 npm 12 拦下安装脚本，同时提示升级成功。现在升级时也允许安装脚本运行。Windows 和 WSL 的升级路径这次没有改。
- **Skills 导入对话框关不掉。** 打开过「发现」页的话，导入时要等「发现」列表从 GitHub 全部重新下载完，网络慢时对话框会一直卡住，无法取消或关闭。
- **托盘里火山、智谱、MiniMax 等有三档额度的供应商，看不到 5 小时额度。** 托盘只显示剩余最少的两档，5 小时额度重置最勤、通常剩得最多，几乎总被省掉。现在和 3.x 一样显示全部档位。
- **浅色模式下，「应用」页「显示」列的开关分不清开和关。** 打开时是深灰、关闭时是中灰，现在改用和其他开关一样的颜色。

**其他：**
- 新增中文版聚合模式指南，用户手册补充了获取模型列表、models.dev 补全参数和手动填写的区别。
- 三语用户手册更新了 Linux 应用级窗口按钮的设置路径。

### 升级说明

**数据库结构没有变化**，仍然是 20。

**Codex 经路由使用 Chat 格式第三方供应商或 GitHub Copilot 的会话**，升级后继续之前的会话时会自动压缩一次上下文。

---

### 致谢

感谢 [@SailingLoong](https://github.com/SailingLoong)（Claude Code 经路由时最后一段回复丢失）、[@ggbdpq](https://github.com/ggbdpq)（聚合模式压缩上下文报 502）、[@Komikawayi](https://github.com/Komikawayi)（Codex 切换账号后的重启提示）、[@CacinieP](https://github.com/CacinieP)（npm 12 下升级 Claude Code）、[@SaladDay](https://github.com/SaladDay)（报告并最早修复删除账号后绑定悬空）、[@ljie-PI](https://github.com/ljie-PI)（Codex GitHub Copilot 供应商的后续整理）、[@Lingbou](https://github.com/Lingbou)（发布流程检查 Linux 安装包）、[@Railgun-wiki](https://github.com/Railgun-wiki)（用户手册更新）的贡献。

感谢 [@zjyzhj](https://github.com/zjyzhj)、[@Camsyn](https://github.com/Camsyn)、[@Tison6](https://github.com/Tison6)、[@fpga-go](https://github.com/fpga-go)、[@j1406493495](https://github.com/j1406493495)、[@RichardZhengkay](https://github.com/RichardZhengkay)、[@spancerxing](https://github.com/spancerxing)、[@HansYeoh](https://github.com/HansYeoh) 报告问题和提出建议。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.5] - 2026-10-08

#### 4.0 正式版的第一个修复版本

Codex 现在可以用 GitHub Copilot 账号了。用量统计的「全部」热力图不再只显示最近一年，可以一直往前看到第一天的记录。这个版本还修复了 Claude Code 经 Responses 协议映射到 GPT 时子代理总被派去 worktree、Codex 聚合模式下 GLM 等模型在 `/model` 里消失的问题，Linux 的 deb、rpm 安装包也能应用内更新了。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-zh.md)。

> **Linux deb、rpm 用户请手动安装这一版。** 已经装好的 deb、rpm 版本还带着旧的安装类型标记，应用内更新到这一版仍会提示权限不足。手动下载安装一次 4.0.5 之后，以后就能正常自动更新。

---

### 新增

**Codex 可以用 GitHub Copilot 账号。** 在 Codex 添加供应商时选「GitHub Copilot」预设，在「授权中心」登录 GitHub 账号即可；Claude Code 已经登录过的 Copilot 账号可以直接用。需要开启 Codex 的路由。Copilot 上不同模型支持的协议不一样，本地路由会按模型自动选择 Responses 或 Chat Completions，也可以在编辑器的「上游格式」里手动指定。不同账号等级的上下文窗口不同，预设默认取较保守的值，点「获取模型列表」会按你账号的实际窗口和推理档位填好模型目录。

**「全部」热力图可以看完整历史。** 以前时间范围选「全部」时，热力图只显示最近 53 周。现在默认仍是最近 53 周，点「显示更多」会每 53 周一段往前排，一直到有记录的第一天；每段标出日期范围、Token 数、请求数和花费，各段的颜色深浅可以直接对比。

### 修复

- **Claude Code 经 Responses 协议映射到 GPT 时，子代理总被派去 worktree。** Claude Code 调用子代理时，「隔离方式」和「模型」是可选参数，但 Responses 协议在没有明确说明时会把可选参数当成必填，模型每次都会填上。结果子代理被派到 worktree 里运行，不在 git 仓库里就直接失败，或者子代理自己配置的模型被覆盖。现在转换时会明确声明这些参数可选。用 Responses 协议的供应商和 ChatGPT 账号都受影响，现在都修好了。
- **Codex 聚合模式下，GLM 等模型在 `/model` 里看不到。** CC Switch 生成模型目录时会以官方的 gpt-5.5 条目为模板，官方把这个条目设为隐藏后，聚合里的第三方模型也跟着全被隐藏了，聚合计数却还在算它们。
- **Codex 的模力方舟预设在 `/model` 里只有一个模型。** 预设没有带模型目录，Codex 只列出默认模型。现在 5 个模型都会列出来，并带上上下文窗口、图片输入和推理档位。已经添加的模力方舟供应商不会自动更新，需要重新从预设添加一次。
- **Linux 上用 deb、rpm 安装的版本，应用内更新提示权限不足。** 以前更新器认不出 deb、rpm 安装，按 AppImage 的方式往 `/usr/bin` 里写文件。现在 deb、rpm 有了各自的更新包。已经装好的版本要先手动装一次这一版，见上方的提示。
- **Linux Wayland 下，标题栏的最小化、最大化、关闭按钮点了没反应。** 第一次打开窗口时，或者从托盘重新打开窗口后，按钮上会盖着一层看不见的区域。
- **Windows 用 MSI 升级后，任务栏上固定的图标在重启电脑后变成空白。** 快捷方式以前指向一个每次升级都会被删掉的图标缓存，现在直接用程序本身的图标。之前固定的图标在这次升级后可能还会变白一次，取消固定再重新固定一次就好，以后升级不会再出现。
- **用 npm 12 安装 Claude Code 后无法运行，Windows 上提示程序不兼容。** npm 12 默认不运行 Claude Code 的安装脚本，却照样提示安装成功，留下的只是一个占位文件。现在「应用」页的安装、升级，以及可以复制的安装命令都会允许这个安装脚本运行。
- **没开路由时，Grok Build 的用量要等 10 分钟才出现在用量统计里**，现在 1 分钟左右。

**其他：**
- 用户手册和 README 更新到 4.0 的界面。

### 升级说明

**数据库结构没有变化**，仍然是 20。

**Linux deb、rpm 用户请手动安装这一版**，之后就能正常自动更新。

**Windows 用户**：如果升级后任务栏上固定的图标变成空白，取消固定再重新固定一次即可。

---

### 致谢

感谢 [@ljie-PI](https://github.com/ljie-PI)（Codex 接入 GitHub Copilot，与 [@ump45nose](https://github.com/ump45nose) 共同完成）、[@SailingLoong](https://github.com/SailingLoong)（子代理不再被派去 worktree）、[@cenglin123](https://github.com/cenglin123)（聚合模式下 GLM 模型消失）、[@lcgash](https://github.com/lcgash)（模力方舟模型目录）、[@Lingbou](https://github.com/Lingbou)（Linux deb、rpm 自动更新）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Wayland 标题栏按钮）、[@Besty0728](https://github.com/Besty0728)（Windows 任务栏图标）、[@funkpopo](https://github.com/funkpopo)（npm 12 安装 Claude Code，以及模力方舟预设的审查）的贡献。

感谢 [@Timetraps-x](https://github.com/Timetraps-x)、[@ggbdpq](https://github.com/ggbdpq)、[@c2519352073-star](https://github.com/c2519352073-star)、[@yukitakasama](https://github.com/yukitakasama)、[@liuziyuan](https://github.com/liuziyuan)、[@Suaig](https://github.com/Suaig) 为同样的问题提交了修复或实现。

感谢 [@WK-Apollo](https://github.com/WK-Apollo)、[@caoguanjie](https://github.com/caoguanjie)、[@kirkchinese](https://github.com/kirkchinese)、[@ZMKC404](https://github.com/ZMKC404)、[@sunwayking](https://github.com/sunwayking)、[@Vistonz](https://github.com/Vistonz)、[@van23qf](https://github.com/van23qf)、[@echoescheng](https://github.com/echoescheng)、[@xlht4106](https://github.com/xlht4106)、[@YueZhang2019](https://github.com/YueZhang2019)、[@hueifeng](https://github.com/hueifeng)、[@jingzhang94](https://github.com/jingzhang94) 报告问题和提出建议。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.4] - 2026-10-07

#### 正式版（4.0.4）：全新界面，全新聚合模式，更稳的配置切换

这是 v4.0 的首个正式版，应用内会自动更新。它包含 4.0 预览版的全部内容，以及预览期间 4.0.1 到 4.0.4 的修复和新增。

这是 CC Switch 迄今规模最大的一次更新。这次更新，我们重新梳理了 CC Switch 最核心的体验：如何接入模型、如何切换供应商，以及如何管理越来越多的 AI 编程工具。

界面从侧边栏到托盘全部重新设计，应用、配置、用量和会话都有了清楚的位置。新推出的聚合模式可以把多家供应商的模型放进 Claude Code 或 Codex 的同一个模型列表，在客户端里随手切换。用量统计页面也重新设计了：每一次请求的 Token 用量、花费和输出速度都有记录；时间范围选「全部」，还能用热力图看过去一年每天的用量。会话管理也从头重写，AI 每一轮做了什么、改了什么、哪一步失败了，都一目了然。重写了配置写入的底层机制：切换供应商时，由全量重写改为关键字段替换，大幅降低复杂度的同时避免了一系列配置丢失问题。MCP 服务器现在也能同步到 Pi 了，一份 MCP 配置可以同时用在 8 个 AI 编程工具里。

> **从 3.x 升级？** 切换供应商的方式、数据库版本和几个设置都有变化，建议先看一下下方的「升级须知」。

---

### 全新界面

新界面采用侧边栏布局和橙色主题。应用切换，以及 MCP、Skills、提示词、会话、授权中心、用量统计这些全局功能，都可以从侧边栏直接进入。

![新界面：侧边栏、模式标签和供应商卡片](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/main-zh.png)

- **模式一目了然**：每个应用页的顶部是「直连 / 路由 / 聚合」三个标签。点标签只切换查看的内容，不会改动配置；真正切换模式的按钮会写明会发生什么，回到直连只需一步，还能撤销
- **工具有了自己的家**：新的「应用」页集中显示每个 AI 编程工具的版本、安装位置和来源，支持安装、升级和批量升级
- **更简洁的添加供应商面板**：搜索、选预设，填表单。搜索支持中文名和域名；同一家的不同套餐和地区合并成一行，Claude 的预设合并后行数明显减少。取消了所有预设供应商的高亮推荐
- **额度显示剩余量**：卡片上直接写「5 小时剩余 94%」「余额 8.99 CNY」，每一档后面还会显示重置倒计时，比如「⏱ 2h30m」。平时用灰色，不抢眼；百分比额度低于 10% 时加粗提醒，余额用完时才变红；点击额度会重新查询，并显示查询结果。Codex 订阅显示剩余重置次数和过期时间，ChatGPT 订阅还会显示 Codex Credits 余额，并按 API 价折算成美元
- **托盘按应用重新组织**：每行显示「名称 · 模式 · 供应商 · 额度」，子菜单里只列出当前能切换的供应商。只有真正需要你处理时，托盘图标才显示提醒点
- **设置按用途分组**：通用、应用配置、本地路由、网络、数据、关于。本地路由的服务状态、监听地址和故障转移参数都集中在一处
- **编辑不再是弹窗**：供应商、MCP 和提示词都在内容区打开整页编辑，侧栏照常可用。有未保存的修改时，点侧栏、按 ⌘, 或从托盘切走都会先问一句

![应用页：集中管理各个 AI 编程工具的版本、安装与升级](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/apps-zh.png)

老用户第一次打开新版时，会看到一次简短的说明，告诉你常用功能搬到了哪里。之后每次更新，首次打开还会弹出一份更新摘要；想再看，可以在「设置 → 关于」里点「近期更新」。

---

### 聚合：一个模型列表，多家供应商

以前想用另一家供应商的模型，得先回到 CC Switch 切换供应商，再回到客户端继续工作。

现在开启**聚合**模式，把几家供应商添加进来，它们的模型会同时出现在 Claude Code 或 Codex 的模型选择器里。选哪个模型，请求就发给哪一家，不用离开客户端。

![Codex 的模型选择器里同时列出多家供应商的模型](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-codex-zh.png)

- **随时添加和移除**：在供应商卡片上点「添加」或「移除」。再选一家作为默认供应商，没有指定聚合模型的请求都交给它
- **一眼认出模型**：每个模型名后面都标着来自哪家供应商，比如「Kimi K3（Kimi For Coding）」；说明里还会写出上游真实的模型 ID 和上下文窗口，比如 `kimi-k3 · 256K`
- **精简的配置表单**：在「聚合」页添加或编辑供应商时，连接信息和模型列表放在同一页，只需要填这些；在「直连」「路由」页用的是完整表单
- **Codex 混用不报错**：把官方账号设为默认，官方模型和第三方模型会并列显示。在不同供应商的模型之间来回切换，上下文压缩和推理状态都能接上
- **同一会话里换模型**：可以在一个会话中途换用其他模型。注意每次切换后，新模型都要重新建立提示词缓存，切换后的第一轮费用会明显高一些
- **重启提醒**：Codex 的模型列表变化后会提示重启，Codex CLI 可以在横幅里一键重启后台服务；Claude Code 的聚合模型改动立即生效，不用重启

![聚合模式：一家默认供应商，另外添加了 6 家](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-zh.png)

聚合需要手动开启，目前支持 Claude Code 和 Codex。Claude Code 的聚合模型列表需要 Claude Code 2.1.243 或更新版本。它按你选的模型分发请求，不提供故障转移。

| 模式 | 请求怎么走 | 适合什么情况 |
|------|-----------|--------|
| **直连** | 客户端直接连供应商 | 日常使用 |
| **路由** | 经本地路由转发给一家供应商，可以转换协议、设置故障转移 | 协议不兼容，或者需要故障转移 |
| **聚合** | 经本地路由，按模型分发给多家供应商 | 在一个会话里混用多家模型 |

> **致敬 opencodex**
>
> 聚合模式大量学习和参考了 [opencodex](https://github.com/lidge-jun/opencodex)。给模型 ID 加上供应商前缀，让多家模型同时出现在 Claude Code 和 Codex 的选择器里；让 Codex 在第三方模型上也能做上下文压缩；检测后台服务是否还在用旧的模型列表，并提醒重启。这些思路都来自 opencodex 的探索。感谢 opencodex 的作者（[@lidge-jun](https://github.com/lidge-jun)）和贡献者们把这些成果开源出来，向他们的开源精神致以崇高的敬意！
>
> 如果你想要一个专注于「任意模型接入 Codex 和 Claude Code」的工具，非常推荐试试 opencodex！

---

### 用量统计

**用量页**重新设计了指标、趋势图、请求日志，以及供应商、模型、定价四张统计表，都支持分页。新增「全部」时间范围，用 53 周热力图显示每天的用量。大范围统计时，窗口不再卡顿。

![用量统计：53 周热力图与请求日志](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/usage-zh.png)

- **输出速度**改为只按生成时间计算，去掉了首字等待。即使没开路由，从 Claude Code、Codex 会话日志导入的请求也能显示估算速度，用「≈」标记
- **模型表格加上成功率和速度两列**。「平均成本」列去掉了，悬停在成本上可以看到
- **供应商和模型表格计入缓存 token**，各行加起来和顶部的总 token 数对得上
- 没开路由时从会话日志导入的用量，供应商显示为「Claude Code · 会话日志」这样的名字，悬停会说明为什么分不出具体供应商
- 写入用量记录改到单独的线程，硬盘慢时也不会拖慢路由服务

---

### 切换供应商，你的配置原封不动

这是这次更新里最重要的底层变化，适用于 Claude Code、Codex、Gemini CLI、Grok Build 和 Claude Desktop。

CC Switch 发布于 2025 年 8 月，那个时候 API 的生态远没有现在成熟，各家官方和第三方供应商之间的 API 格式往往差距非常大，所以在最初设计的时候，切换供应商选择了全量覆盖。但这个选择带来了一系列的问题和复杂度。随着生态的成熟，现在是时候重构了。

**以前**：切换供应商时，会用这家存下的快照重写整个配置文件。你在 `settings.json` 里加的 hooks、插件、权限设置，在 `config.toml` 里加的 MCP 服务器，要么在切换时丢失，要么被收进某一家供应商的快照，切到别家就没了。

**现在**：切换只替换地址、凭据、模型、协议这几项，以及这家供应商自己的开关。其他内容原样保留：

- TOML 和 `.env` 文件里，没改到的行连同注释、顺序，逐字节保持不变
- JSON 文件里，其他每个键的值和顺序都保持不变
- 共享设置本来就留在配置文件里，所以「通用配置片段」功能也就不需要了

**编辑器底部会预览切换后配置文件的样子**。在这里直接改的全局设置会写进配置文件，保存前还会检查文件是否被别的程序改过。

新的写入机制同时带来几层保护：

- 配置文件格式有误时停止写入，原文件保持不动
- 写入前先检查外部改动，不会覆盖其他程序刚保存的内容
- 同时改多个文件时先记下意图，即使中途意外退出，下次启动也会自动收尾，不会停在只改了一半的状态
- 每个文件第一次由新版写入前，原样备份一份
- 含密钥的配置文件只允许本人读写

开启或关闭路由，也不再依赖「备份、还原」整份配置。Codex 切到第三方供应商时被覆盖的 ChatGPT 登录会暂存在本机，切回官方账号时自动还原。

---

### 会话管理：每一次 AI 编程，都看得清清楚楚

AI 编程工具会把每次会话完整地记在本机，但原始记录是成千上万行 JSON，几乎没法直接读。这一版我们从头重写了会话管理，让会话记录尽可能地易读，同时添加了用量和消耗金额统计。

![会话阅读页：执行过程摘要、工具调用详情和对话目录](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/session-zh.png)

- **九个客户端，同一种读法**：Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes、Pi、MiniMax Code 的记录都解析成结构化内容，正文、思考、工具调用、工具结果和图片各自呈现
- **一轮工作，一行摘要**：AI 的一长串操作折叠成一行，比如「执行过程 · 44 步 · 27 个命令 · 改了 2 个文件 · 1 个失败 · 27m45s」。失败的命令标成红色，展开就能看到参数、输出和退出码；连续读文件、搜索这类步骤会合并成「查看了 N 个文件、搜索 N 次」
- **对话目录**：右侧列出你的每一次提问，以及这一轮用了多少步、得出了什么结论。有失败步骤的轮次带红点，点一下就跳过去
- **三种视图**：「全部」看完整过程，「对话」只看你和 AI 说了什么，「改动」只看改了哪些文件
- **会话全貌一眼可见**：顶部显示项目目录、起止时间、提问次数、工具调用次数、模型、总 Token 数，以及按 API 价格算的费用
- **会话内查找**：命中的内容即使藏在折叠的工具输出里，也会自动展开定位；长会话里输入也不卡
- **从阅读到继续工作**：一键在你常用的终端（比如 Ghostty）里恢复会话，也可以复制恢复命令；还支持导出 Markdown、复制单轮或整段对话
- **列表更好找**：按项目或时间分组，搜索标题、目录、首末消息或会话 ID，支持批量删除
- 支持 OpenCode 2.x 和 Gemini CLI 新版 JSONL 格式的会话，Hermes 会话也能正常打开了

会话阅读页的重做由 [@Owlbay](https://github.com/Owlbay) 主导完成，感谢 Owlbay 投入的大量心血。

---

### MCP 同步到 Pi

Pi 1.0 内置了 MCP，配置格式和 Claude Code 相同。现在在 MCP 页面给 Pi 打开同步，你已有的 MCP 服务器就能在 Pi 里直接用。加上 Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、Hermes、MiniMax Code，一份 MCP 配置可以同时管理 8 个 AI 编程工具。

- **只写连接相关的字段**：超时、工具暴露、OAuth 这些 Pi 自己的设置原样保留
- **关掉同步不会删条目**：只是在 Pi 里标成停用，再打开时这些设置都还在
- **不支持的配置会直接提示**：Pi 不支持的 SSE 传输、名称里带特殊字符的服务器不会写进文件

Pi 的 MCP 同步由 [@Owlbay](https://github.com/Owlbay) 和 [@LystranG](https://github.com/LystranG) 完成。

---

### 更多改进

- **Claude Code 快捷开关**：新增「关闭 auto mode 服务端检查」。Claude Code 2.1.281 起，经过第三方网关或本地路由时，每个会话都会先提示一次「不符合条件」，勾选后直接用本机检查，不再提示；新建第三方供应商时默认勾上，官方端点不要勾。每个快捷开关后面都加了「?」，说明它做什么、是全局设置还是跟着供应商切换
- **MCP**：可以一次粘贴多个服务器配置，JSON、TOML、Codex 和 OpenCode 格式都能识别。某个应用写入失败时可以单独重试，一个服务器出错也不会影响其他服务器
- **Skills**：「已安装」和「发现」合并成一页，可以一键全部更新，同步方式可选自动、仅符号链接、仅复制；已安装列表的表头加了全选框
- **提示词**：八个应用的提示词在同一页管理，支持复制到其他应用、导入已有文件、删除后撤销
- **授权中心**：账号、重新登录入口和剩余额度一目了然
- **备份一目了然**：「备份与恢复」里新增可展开的「其他备份」，列出 `~/.cc-switch` 下每类备份的路径、大小和数量，可以打开所在位置，也可以整类删除，删除前会说明会失去什么
- **模型参数自动补全**：选中拉取到的模型时，会从预设和 models.dev 补上上下文窗口、输出上限、推理档位和输入类型，不覆盖你已经填过的值
- **Claude Desktop**：使用模型映射时，本地路由服务会自动启动，用完自动停止
- **OpenCode**：支持 OpenCode 2.0 的新版供应商配置，新旧格式都能读写，格式有误会指出具体字段；可以选择思考档位，已知支持推理的模型会自动标记，档位由 OpenCode 自己生成；`opencode.jsonc` 里的注释和格式在同步时会保留，支持 2.x 的用量统计
- **MiniMax Code**：可以在「应用」页安装和升级，新建供应商时可以自己填供应商 key
- **预设与定价**：新增 Command Code、OpenCode Zen（Claude Code、Codex，和 OpenCode Go 合成一行）、模力方舟（Claude Code、Codex、Pi、OpenCode、OpenClaw）预设，更新 Claude Opus 5.5、GPT-6 Sol / Luna、MiMo V2.6 等模型的定价；已有的预设都有了正式图标
- **日志更好排查**：切换供应商和进出路由、聚合时，日志会写明从哪切到哪、结果如何
- **项目切换器默认隐藏**：大多数用户用不到「项目」，新安装时主页和托盘不再显示项目切换器，需要时在设置里打开；已经在用的不受影响

---

### 升级须知

**配置的归属变了。** 共享设置直接留在客户端配置文件里，「通用配置片段」功能已经移除。在客户端里临时选的模型或推理强度，切到别家再切回来时，会恢复成供应商设定的值。想固定下来，在供应商编辑器里保存即可。

**有些修复需要切换一次才生效。** Codex 模型目录和会话分组的修复，要等 CC Switch 下一次写入 Codex 配置时才会应用，升级后切换一次供应商即可。已有的 MCP 配置重新同步一次，就能清掉旧的 `type` 字段。

**切换后记得按提示重启。** Codex、Gemini CLI、Grok Build 切换模型后需要重启，Codex 的聚合列表变化后也需要重启；Claude Code 的聚合模型改动不需要重启。

**数据库结构升到了 20。** 升级前的数据库会自动备份在 `~/.cc-switch/backups/`（`db_backup_` 开头）；之后再装回 3.x 会提示「数据库版本过新」。

**已有的卡片保持原样。** 预设更新只影响新建的供应商，比如已有的 Claude 供应商不会自动勾上「关闭 auto mode 服务端检查」，需要的话在编辑器里勾选。新定价只回补之前按 $0 记录的请求，其余历史费用不会重算。

**Claude Code 的聚合模式需要 2.1.243 或更新版本。** 聚合的模型通过 Claude Code 新增的 `modelPicker` 设置列进 `/model`，更早的版本会忽略它，`/model` 里就看不到聚合的模型。用 `claude --version` 查看版本，`claude update` 升级。

**几个设置移除了。** 供应商成本倍率（中转站价格本身已经包含倍率，再乘一次只会算错）；连通性检查的高级设置（现在使用内置默认值）；Claude 的「Teammates」和「最大强度」两个快捷开关（每个 Claude Code 会话现在都自带团队功能；最大强度会把所有会话锁在最贵的档位，需要时在会话里用 `/effort max`）。已经写在配置里的变量不会被删除。

---

### 修复

- **用 ChatGPT 账号的 Claude Code 对话报 400 中断。** 官方 Codex 后端在思考记录里多了一个字段，下一轮请求就被拒收。现在已经出错的对话会自动恢复
- **Claude Code 映射到 GPT、Grok 后，关了思考仍然全力推理。** 现在关闭思考时推理强度降到 low，目标模型不支持的档位会自动调整，GPT-5.x pro 用 `/effort low` 不再报 400
- macOS 上用 `⌘Q`、Dock「退出」或注销退出后，客户端仍然指向已经停止的本地路由
- Codex 官方路由的回复迟迟不显示，用量记为 0
- Codex 模型目录里的 GPT 模型丢失官方提示词、工具能力和推理档位
- Codex 0.158 起，MCP 配置里的 `type` 字段导致报错，甚至无法启动
- MiniMax 工具调用参数解析失败；部分模型的思考内容混在正文里显示
- 部分上游在流式响应里混用 LF 和 CRLF 换行，工具调用丢失
- 上游拒绝请求，却被报成「输出达到上限」；现在如实报告为上游错误并带上原因
- Claude Desktop 用 OpenCode Go 报 `400 MissingSessionID`，本地路由会自动补上会话标识
- 导入 Skill 时勾选的其他应用实际收不到；同步 Skills 时误删 OpenClaw 目录下的同名文件夹
- 新增或导入提示词时，可能清空你手写的提示词文件
- WSL 下的 Codex 拖慢启动和会话扫描
- 时间 MCP 预设一启动就退出，改用 `uvx mcp-server-time`（已添加的服务器需手动把命令改成 `uvx`、参数改成 `mcp-server-time`）
- 部分 CLI 升级时额外装出一份 npm 副本
- 清理旧日志后，数据库文件没有缩小
- 设置里「保存并重启服务」没有真正重启服务
- macOS 上应用内更新或更改配置目录后重启，新窗口被压在其他应用后面（这次升级的重启仍由旧版执行，从下一次更新起生效）
- Grok Build 的「获取 API Key」打开官网首页；Hermes、OpenClaw 的小米 MiMo 预设默认用了不支持图片的模型

---

### 相对 4.0.0 预览版的变化

已经装过 4.0.0 到 4.0.3 预览版的用户，这一节列出预览期间的改动，上面的正文已经包含这些内容。

**新增**：Claude Code「关闭 auto mode 服务端检查」快捷开关和每个开关的说明；MCP 同步到 Pi 1.0；MCP 和提示词整页编辑、离开前提醒保存；「其他备份」总览；Codex Credits 余额；OpenCode 2.0 新版供应商配置和思考档位；用量模型表格的成功率和速度列；OpenCode Zen、模力方舟预设；已安装 Skill 全选；切换日志；更新后显示更新摘要。

**修复**：ChatGPT 账号对话报 400；关了思考仍全力推理；Claude Code 聚合模式下 `/model` 顶部是四行同一个模型；导入 Skill 勾选的应用收不到；其他工具改过 Codex 模型目录设置后，模型映射和聚合模型不生效；Gemini CLI 会话读不到；WSL 下的 Codex 拖慢扫描；上游错误被报成输出达到上限；Claude Desktop 用 OpenCode Go 报 400；流式工具调用丢失；用量表格没算缓存 token；写用量拖慢路由；时间 MCP 预设启动即退出；Codex 用量同步可能卡死；以及侧边栏动画、分隔线、推理等级多选撑宽、时间范围选择器边框、图标铺满等界面细节。

**体验改进**：改了 Claude Code 的聚合模型不用再重启；供应商表单跟着所在标签页走，Codex 完整表单里获取的模型可以直接挑进模型映射表；去掉了 Claude 的「Teammates」和「最大强度」快捷开关。

**4.0.4 新增的改动**：
- macOS 上应用内更新或更改配置目录后重启，新窗口回到最前面
- 新安装默认隐藏项目切换器
- 用量页窗口较窄时，请求日志的速度列不再被挤到横向滚动区外
- 「关于」页的 Star 提示改成单独一条，可以关闭

---

### 致谢

感谢这一版的贡献者：

[@Owlbay](https://github.com/Owlbay)（会话阅读页重做、用量页热力图与性能、整页编辑和未保存提醒、Pi 的 MCP 同步、时间 MCP 预设、MiMo 预设）、[@qyinter](https://github.com/qyinter)（大量 UI/UX 打磨）、[@allenxu09](https://github.com/allenxu09)、[@parkavenue9639](https://github.com/parkavenue9639)、[@ggbdpq](https://github.com/ggbdpq)、[@SailingLoong](https://github.com/SailingLoong)、[@DEAN-Cherry](https://github.com/DEAN-Cherry)、[@LystranG](https://github.com/LystranG)、[@lcgash](https://github.com/lcgash)、[@Chris-Xie369](https://github.com/Chris-Xie369)、[@fisHarly0](https://github.com/fisHarly0)、[@minc-nice-100](https://github.com/minc-nice-100)、[@funkpopo](https://github.com/funkpopo)、[@ISuuuu](https://github.com/ISuuuu)、[@tingfeng347](https://github.com/tingfeng347)、[@Hexc01](https://github.com/Hexc01)、[@zhengkaics](https://github.com/zhengkaics)、[@7ten7](https://github.com/7ten7)、[@2doright](https://github.com/2doright)、[@RemindZ](https://github.com/RemindZ)、[@M3chD09](https://github.com/M3chD09)、[@Richard-Zhang1019](https://github.com/Richard-Zhang1019)、[@YuxuZhou-CN](https://github.com/YuxuZhou-CN)、[@Eureka0w0v0](https://github.com/Eureka0w0v0)、[@Ne1ther](https://github.com/Ne1ther)、[@h6rime](https://github.com/h6rime)、[@bigben446](https://github.com/bigben446)、[@szupzj18](https://github.com/szupzj18)、[@AnxForever](https://github.com/AnxForever)

感谢 [@PnutCN](https://github.com/PnutCN)、[@Aaron-WealthTech](https://github.com/Aaron-WealthTech)、[@RuriLothlorien](https://github.com/RuriLothlorien)、[@Ming-Sir-69](https://github.com/Ming-Sir-69)、[@juntaosun](https://github.com/juntaosun)、[@killServer0](https://github.com/killServer0)、[@shangchaovo](https://github.com/shangchaovo)、[@gsmchen](https://github.com/gsmchen)、[@winter-maple](https://github.com/winter-maple)、[@guangzh3n](https://github.com/guangzh3n)、[@AltCtrlFn](https://github.com/AltCtrlFn)、[@R-Tsubasa](https://github.com/R-Tsubasa)、[@Lingbou](https://github.com/Lingbou)、[@Enough1122](https://github.com/Enough1122)、[@IAld010](https://github.com/IAld010) 详细的问题报告、排查和建议，帮我们准确定位了问题。

特别感谢 [opencodex](https://github.com/lidge-jun/opencodex) 项目，聚合模式的许多设计都受益于它的开源探索。

也感谢每一位提交 issue、帮忙复现问题的用户。完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.3] - 2026-10-06

#### 4.0 预览版的第三个修复版本

这个版本修复了 Claude Code 映射到 GPT、Grok 后关了思考仍然全力推理，以及导入 Skill 时勾选的其他应用实际收不到的问题，Claude Desktop 也能正常用 OpenCode Go 了。Claude Code 的快捷开关新增「关闭 auto mode 服务端检查」，每个开关都配了说明。MCP 和提示词改成整页编辑，离开前会提醒保存；「备份与恢复」里能看到所有备份占了多少空间；ChatGPT 订阅会显示 Codex Credits 余额。预设新增 OpenCode Zen 和模力方舟。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.0-zh.md)。

> **预览版不会自动更新。** 应用内更新只跟随正式版，已经装了 4.0.0 到 4.0.2 的话，请在本页手动下载 4.0.3 安装。

---

### 新增

**Claude Code 快捷开关：关闭 auto mode 服务端检查。** Claude Code 2.1.281 起，auto mode 会先请求官方的服务端检查，经过第三方网关或本地路由时检查不了，每个会话都会先停下来提示一次「不符合条件」。现在 Claude 供应商编辑器里多了「关闭 auto mode 服务端检查」，勾选后直接用本机检查，不再提示。新建第三方供应商时默认勾上，官方和云厂商的供应商不勾，官方端点也不要勾。另外，以前供应商配置里写的 `CLAUDE_CODE_AUTO_MODE_SERVER` 切换时不会写进 `settings.json`，现在会跟着供应商切换。

**每个快捷开关都有说明。** Claude 配置编辑器上方的每个快捷开关后面都加了「?」，用一句话说明它做什么、什么时候用，以及是全局设置还是跟着供应商切换。

**MCP 和提示词改成整页编辑，离开前提醒保存。** 编辑 MCP 服务器和提示词不再是弹窗，而是在内容区打开整页，侧栏和窗口拖动区域照常可用；供应商编辑页也不再限制宽度，跟着窗口变宽。有未保存的修改时，点侧栏、按 ⌘, 或从托盘切走都会先问一句；返回、取消和 Esc 照旧直接关闭。

**「备份与恢复」里能看到所有备份。** 以前这里只列数据库备份，`~/.cc-switch` 下其他备份一直在悄悄变大，Codex 会话迁移的备份就可能有好几 GB。现在数据库列表下方有一个可以展开的「其他备份」，列出 Skill 卸载备份、Codex 会话迁移备份、配置文件首次写入备份、Hermes 和 OpenClaw 的配置备份、旧版本遗留文件等，每项显示路径、大小和数量，可以在文件管理器里打开，也可以整类删除。删除前会说明删掉会失去什么，比如删了 Codex 会话统一迁移备份，关闭那个开关时就不能再「恢复备份」。

**显示 ChatGPT 订阅的 Codex Credits 余额。** 有 Credits 余额时，展开的额度详情和「授权中心」里会多一行「Credits」，显示余额和按 API 价折算的美元数（1 Credit 约 0.04 美元）。Credits 只在额度用完后才扣，所以供应商卡片平时不显示，等某个额度用完才会出现。

**OpenCode 2.0 的新版供应商配置。** OpenCode 2.0 支持在 `providers` 里写新格式的供应商，以前 CC Switch 只认旧的 `provider`，新格式的供应商看不到，写入也落在 OpenCode 不读的地方。现在两种格式都能读写，新格式的供应商在 JSON 编辑器里编辑，保存时会保留注释，格式有误会指出具体哪个字段。

**用量统计的模型标签页加上成功率和速度。** 和供应商标签页一样，模型统计现在也有成功率和速度两列；「平均成本」列去掉了，鼠标悬停在成本上可以看到。

**其他：**
- 已安装 Skill 列表的表头加了全选框，作用于当前搜索和筛选出来的这些行。
- 切换供应商和进出路由、聚合模式时，日志里会写明从哪切到哪、结果如何，排查「点了切换没反应」更方便。
- 新增预设：OpenCode Zen（Claude Code、Codex，和 OpenCode Go 合成一行）、模力方舟（Claude Code、Codex、Pi、OpenCode、OpenClaw）。

### 修复

- **Claude Code 映射到 GPT、Grok 后，关了思考仍然全力推理。** Claude Code 关闭思考时仍会带上 `high` 的推理强度，转换成 OpenAI 格式后上游照样全力推理。现在关闭思考时推理强度降到 `low`；目标模型不支持的档位也会自动调到它能接受的档位，比如 GPT-5.x pro 不接受 `low`，以前用 `/effort low` 会直接报 400。Fable、Opus 5.5 这类没法关思考的模型，映射之后也会保持思考。
- **导入 Skill 时勾选的其他应用，实际收不到这个 Skill。** 以前只记下了勾选状态，界面显示已启用，对应应用的 Skills 目录里却没有文件。现在导入时会直接复制过去；复制失败的应用不会标成已启用，并在导入结果里列出来。
- **Claude Desktop 用 OpenCode Go 时报 `400 MissingSessionID`。** OpenCode Go 要求每个请求带会话标识，Claude Desktop 不带。现在发往 OpenCode 的请求缺少会话标识时，本地路由会自动补上，同一段对话始终用同一个标识。
- **部分上游的流式响应里工具调用丢失。** 有的上游在流式响应里混用 LF 和 CRLF 换行，以前会切错事件，Claude Code 收不到 OpenAI Chat 上游的工具调用。
- **用量统计的供应商和模型表格没算缓存 token。** 以前表格只加了新输入和输出，缓存命中率高时，各行加起来只有顶部总数的一小部分。现在和顶部的总 token 数对得上。
- **没开路由时导入的用量，供应商名显示成英文。** 以前显示「Claude (Session)」这样的英文占位名，现在显示「Claude Code · 会话日志」，悬停会说明为什么分不出具体供应商；请求日志和请求详情里旁边已经写了应用，就只显示「会话日志」。
- **硬盘慢时，写用量记录会拖慢路由服务。** 写入用量记录改到单独的线程，不再卡住同时进来的其他请求。
- **macOS 上用量页切换标签时图表和图标抖动。**
- **Hermes、OpenClaw 的小米 MiMo 预设默认用了不支持图片的模型**，现在和其他应用一样默认 `mimo-v2.6-pro`。
- **OpenCode Go 预设的「获取 API Key」链接打开后显示推荐活动已结束的提示**，现在改为不带推荐码的链接。

### 体验改进

- **去掉了 Claude 的「Teammates」和「最大强度」两个快捷开关。** 现在每个 Claude Code 会话都自带团队功能，Teammates 开关只剩分屏显示的作用；最大强度开关会把每个会话都锁在最贵的档位，`/effort` 也会失效。需要时可以在会话里用 `/effort max`。已经写在配置里的这两个变量不会被删掉。

### 升级说明

**数据库结构没有变化**，仍然是 20，装回 4.0.2 没有问题。

**预设的改动只影响新添加的供应商。** 已有的 Claude 供应商不会自动加上「关闭 auto mode 服务端检查」，需要的话在编辑器里勾选；已有的 Hermes、OpenClaw MiMo 供应商也不会改模型。

---

### 致谢

感谢 [@SailingLoong](https://github.com/SailingLoong)（auto mode 设置跟着供应商切换）、[@Owlbay](https://github.com/Owlbay)（整页编辑和未保存提醒、MiMo 预设）、[@DEAN-Cherry](https://github.com/DEAN-Cherry)（OpenCode 2.0 新版供应商配置）、[@lcgash](https://github.com/lcgash)（模力方舟预设）、[@allenxu09](https://github.com/allenxu09)（切换日志、Skill 全选、用量页抖动）、[@Chris-Xie369](https://github.com/Chris-Xie369)（OpenCode Go 会话标识）、[@ggbdpq](https://github.com/ggbdpq)（用量写入不再卡住路由）、[@fisHarly0](https://github.com/fisHarly0)（混合换行的流式响应）、[@minc-nice-100](https://github.com/minc-nice-100)（Windows 测试隔离）的贡献，感谢 [@shangchaovo](https://github.com/shangchaovo)、[@gsmchen](https://github.com/gsmchen)、[@winter-maple](https://github.com/winter-maple)、[@guangzh3n](https://github.com/guangzh3n)、[@AltCtrlFn](https://github.com/AltCtrlFn)、[@R-Tsubasa](https://github.com/R-Tsubasa)、[@Lingbou](https://github.com/Lingbou)、[@Enough1122](https://github.com/Enough1122)、[@IAld010](https://github.com/IAld010) 报告问题和提出建议。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.2] - 2026-10-06

#### 4.0 预览版的第二个修复版本

这个版本修复了用 ChatGPT 账号的 Claude Code 对话报 400 中断、Codex 的聚合模型不显示等问题。Claude Code 聚合模式下的 `/model` 列表只列聚合的模型，改了模型也不用再重启 Claude Code。MCP 服务器也可以同步到 Pi 1.0 了。从这一版起，更新后第一次打开会弹出一个简短的更新摘要。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.0-zh.md)。

> **预览版不会自动更新。** 应用内更新只跟随正式版，已经装了 4.0.0 或 4.0.1 的话，请在本页手动下载 4.0.2 安装。

---

### 新增

**MCP 服务器可以同步到 Pi 1.0 了。** Pi 1.0 内置了 MCP，配置格式和 Claude Code 相同，现在 MCP 页面里可以给 Pi 打开同步了。CC Switch 只写连接相关的字段，超时、工具暴露、OAuth 这些 Pi 自己的设置原样保留。关掉同步不会删掉条目，只是在 Pi 里标成停用，再打开时这些设置都还在。Pi 不支持的配置（SSE 传输、名称里有特殊字符）会直接提示，不会写进文件。

**更新后显示简短的更新摘要。** 升级后第一次打开 CC Switch，会弹出一个窗口，用几句话列出上次打开以来每个版本的主要变化，点「详情」可以看到完整说明。之后想再看，可以在「设置 → 关于」里点「近期更新」。

### 修复

- **Claude Code 聚合模式下，`/model` 最上面是四行同一个模型。** 以前开启聚合模式后，Claude Code 的模型列表顶部会出现四行一样的模型（对应 Opus、Sonnet、Haiku、Fable 四个档位），后面才是聚合的模型。现在列表里只有「Default」和聚合的模型，每行写着模型名和上下文窗口。退出聚合模式时这份列表会一起删掉，Claude Code 回到它自己的默认列表。如果你在 `settings.json` 里手动写过 `modelPicker`，切换供应商或模式时会被覆盖。这需要 Claude Code 2.1.243 或更新的版本，见下方升级说明。
- **用 ChatGPT 账号的 Claude Code 对话报 400 中断。** 10 月 3 日起，官方 Codex 后端在思考记录里多加了一个字段，下次请求时又拒收这个字段，所以通过 ChatGPT 账号（Codex OAuth）使用 Claude Code 时，对话的下一轮就会报 `400 Unknown parameter: 'input[N].status'`。现在回放思考记录时只保留必要的字段，已经出错的对话也会自动恢复，不需要任何操作。
- **其他工具改过 Codex 的模型目录设置后，CC Switch 的模型映射和聚合模型不生效。** 其他同类工具（或旧版本的 CC Switch）会在 `config.toml` 里写一个 `model_catalog_json`，让 Codex 去读它们的模型目录。以前 CC Switch 遇到这一项就不动它，结果自己生成的模型目录不起作用，直连模式下连提示都没有。现在每次切换都会重写这一项：用到模型映射或聚合模式时指向 CC Switch 生成的模型目录，用不到时直接去掉，不管原来是谁写的。如果你确实要让某个供应商用自己的模型目录，请写在这个供应商的配置里。旧版本保存供应商时，可能把这一项误存进了供应商自己的配置；遇到这种情况，聚合模式的提示里会有「改用 CC Switch 的模型目录」按钮，点一下就清掉。
- **时间 MCP 预设（time）一启动就退出。** 预设用的 npm 包其实不存在，现在改用官方发布的 `uvx mcp-server-time`。之前已经用这个预设添加的服务器不会自动更新，需要手动把命令改成 `uvx`、参数改成 `mcp-server-time`。
- **Codex 模型目录里推理等级选多了，会把这一行撑宽。** 现在各行始终和表头对齐。连续选中的等级会缩写成「low → max」这样的形式，鼠标悬停可以看到完整列表和默认等级。
- **用量统计的时间范围选择器**：选中的起止时间框里不再多出一圈灰色边框，和上方的快捷选项也拉开了间距。

### 体验改进

- **改了 Claude Code 的聚合模型，不用再重启。** 增删聚合的供应商或模型、换默认模型、改上下文窗口，正在运行的 Claude Code 都会马上生效，原来那些「请重启 Claude Code」的提示也去掉了。Codex 只在启动时读取模型目录，仍然需要重启。
- **供应商表单跟着你所在的标签页走。** 在「聚合」标签页里添加或编辑供应商，用的是简化表单；从「直连」或「路由」标签页打开，用的是完整表单。原来那个手动切换表单的链接去掉了，用简化表单时标题会标出「（聚合模式）」。
- **Codex 完整表单里，获取的模型可以直接挑进模型映射表。** 点「获取模型列表」之后，模型映射这一栏会出现和聚合表单一样的可搜索列表，勾选的模型直接变成新的一行，上下文窗口和推理等级也会自动填好。旁边的添加按钮改名叫「手动添加」，用来补列表里没有的模型。
- **自带底色的供应商图标铺满图标框。** 88API、Qiniu 这类自带底色的图标，以前在边框里缩成一个小方块，现在会铺满整个图标框。透明底的图标也稍微放大了一些，几个四周留白太多的图标做了裁剪。

### 升级说明

**Claude Code 的聚合模式需要 2.1.243 或更新的版本。** 聚合的模型现在通过 Claude Code 2.1.243 新增的 `modelPicker` 设置列进 `/model`。更早的版本会忽略这项设置，`/model` 里就看不到聚合的模型，只能用默认模型，或者用 `/model <模型 ID>` 手动指定。可以在终端里运行 `claude --version` 查看当前版本，用 `claude update` 升级。

**数据库版本升到了 20**，新增了一列记录 Pi 的同步开关，升级时不会往 Pi 写任何东西。4.0.2 打开过数据库之后，再装回 4.0.1、4.0.0 或 3.x 会提示「数据库版本过新」。升级前的数据库会自动备份在 `~/.cc-switch/backups/` 里（`db_backup_` 开头）。

---

### 致谢

感谢 [@parkavenue9639](https://github.com/parkavenue9639) 和 [@ggbdpq](https://github.com/ggbdpq)（ChatGPT 账号 400 的修复）、[@Owlbay](https://github.com/Owlbay) 和 [@LystranG](https://github.com/LystranG)（Pi 的 MCP 同步，以及 Owlbay 的时间 MCP 预设修复）、[@allenxu09](https://github.com/allenxu09)（用量统计的时间范围选择器）的贡献，感谢 [@killServer0](https://github.com/killServer0) 报告时间 MCP 预设的问题。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.1] - 2026-10-05

#### 4.0 预览版的第一个修复版本

感谢大家对 4.0 预览版的试用和反馈。这个版本修复了 Gemini CLI 会话读不到、WSL 下 Codex 启动变慢等问题，也让 OpenCode 能用上思考档位。4.0 完整的更新内容请见 [v4.0 发布说明](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.0-zh.md)。

> **预览版不会自动更新。** 应用内更新只跟随正式版，已经装了 4.0.0 的话，请在本页手动下载 4.0.1 安装。

---

### 新增

**OpenCode 可以选择思考档位了。** OpenCode 只会给标记为「支持推理」的模型提供思考档位（Ctrl+T），而 CC Switch 写入的自定义供应商以前从不带这个标记，所以通过 CC Switch 添加的模型一直选不了档位。现在，预设和获取到的模型只要已知支持推理（以预设或 models.dev 为准），就会自动标记，档位由 OpenCode 自己生成，跟随 OpenCode 的版本更新。

**「跳过 Claude Code 初次安装确认」有了说明。** 点开这一项的帮助图标，可以看到开关具体做了什么：在 `~/.claude.json` 里写入或删除 `hasCompletedOnboarding`。

### 修复

- **会话管理读不到 Gemini CLI 的会话。** 新版 Gemini CLI 把会话记录改成了 JSONL 格式，并会在恢复会话时把旧文件迁移过去，导致会话页看不到 Gemini 会话，用量同步也导入不到数据。现在完整支持新格式；旧文件和迁移后的新文件同时存在时只显示一份，删除时一起删掉。会话标题也会跳过 CLI 自动注入的上下文和斜杠命令。
- **WSL 下的 Codex 拖慢启动和会话扫描。** Codex 配置目录放在 WSL 里时，Windows 无法给其中的 SQLite 数据库加锁，每次都要等 5 秒超时。历史迁移因此每次启动都重来一遍，扫描会话也会卡住。现在会跳过这类数据库，会话标题改从会话索引读取。
- **上游拒绝请求，却被报成「输出达到上限」。** 有些 Responses 上游（比如 ChatGPT Codex 后端拒绝某个工具定义时）会在不处理请求的情况下返回「输出 token 达到上限」，用量全是 0，Claude Code 就提示了一个根本没碰到的上限。现在这种情况会如实报告为上游错误，并带上拒绝原因。
- **Codex 用量同步可能卡死。** 一个无关的异常之后，同步带父会话的 Codex 记录时可能卡住不动，现在已修复。
- **Grok Build 的「获取 API Key」打开的是官网首页。** 现在和其他应用一样，打开预设提供的注册页面。

### 体验改进

- **侧边栏收起和展开更流畅。** 动画改由合成层绘制，跟随屏幕刷新率，不再受限于 WebView 主线程的 60 帧。中途反向点击会从当前位置接着走。
- **侧边栏底部分隔线**和上方的分隔线样式统一，选中「用量统计」时不再贴着线。
- **重置次数的下拉箭头**单独占一行时，和上一行的倒计时时钟对齐。

### 构建与发布

macOS 两个架构改为并行编译，公证失败重试时不必从头编译；任何一个平台缺少更新签名时，构建会直接失败，不会再发布一个缺了某个平台的更新清单。

---

### 致谢

感谢 [@allenxu09](https://github.com/allenxu09)（Gemini CLI 会话、侧边栏动画与分隔线）和 [@parkavenue9639](https://github.com/parkavenue9639)（上游拒绝的错误报告）的贡献，感谢 [@juntaosun](https://github.com/juntaosun) 第一时间报告 Gemini CLI 会话的问题。

完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [4.0.0] - 2026-10-04

#### 全新界面，全新聚合模式，更稳的配置切换

这是 CC Switch 迄今规模最大的一次更新。这次更新，我们重新梳理了 CC Switch 最核心的体验：如何接入模型、如何切换供应商，以及如何管理越来越多的 AI 编程工具。

界面从侧边栏到托盘全部重新设计，应用、配置、用量和会话都有了清楚的位置。新推出的聚合模式可以把多家供应商的模型放进 Claude Code 或 Codex 的同一个模型列表，在客户端里随手切换。会话管理也从头重写，AI 每一轮做了什么、改了什么、哪一步失败了，都一目了然。重写了配置写入的底层机制：切换供应商时，由全量重写改为关键字段替换，大幅降低复杂度的同时避免了一系列配置丢失问题。

---

### 全新界面

新界面采用侧边栏布局和橙色主题。应用切换，以及 MCP、Skills、提示词、会话、授权中心、用量统计这些全局功能，都可以从侧边栏直接进入。

![新界面：侧边栏、模式标签和供应商卡片](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/main-zh.png)

- **模式一目了然**：每个应用页的顶部是「直连 / 路由 / 聚合」三个标签。点标签只切换查看的内容，不会改动配置；真正切换模式的按钮会写明会发生什么，回到直连只需一步，还能撤销
- **工具有了自己的家**：新的「应用」页集中显示每个 AI 编程工具的版本、安装位置和来源，支持安装、升级和批量升级
- **更简洁的添加供应商面板**：搜索、选预设，填表单。搜索支持中文名和域名；同一家的不同套餐和地区合并成一行，Claude 的 96 个预设现在只占 73 行。取消了所有预设供应商的高亮推荐
- **额度显示剩余量**：卡片上直接写「5 小时剩余 94%」「余额 8.99 CNY」，每一档后面还会显示重置倒计时，比如「⏱ 2h30m」。平时用灰色，不抢眼；百分比额度低于 10% 时加粗提醒，余额用完时才变红；点击额度会重新查询，并显示查询结果。Codex 订阅显示剩余重置次数和过期时间
- **托盘按应用重新组织**：每行显示「名称 · 模式 · 供应商 · 额度」，子菜单里只列出当前能切换的供应商。只有真正需要你处理时，托盘图标才显示提醒点
- **设置按用途分组**：通用、应用配置、本地路由、网络、数据、关于。本地路由的服务状态、监听地址和故障转移参数都集中在一处

![应用页：集中管理各个 AI 编程工具的版本、安装与升级](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/apps-zh.png)

老用户第一次打开新版时，会看到一次简短的说明，告诉你常用功能搬到了哪里。

---

### 聚合：一个模型列表，多家供应商

以前想用另一家供应商的模型，得先回到 CC Switch 切换供应商，再回到客户端继续工作。

现在开启**聚合**模式，把几家供应商添加进来，它们的模型会同时出现在 Claude Code 或 Codex 的模型选择器里。选哪个模型，请求就发给哪一家，不用离开客户端。

![Codex 的模型选择器里同时列出多家供应商的模型](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-codex-zh.png)

- **随时添加和移除**：在供应商卡片上点「添加」或「移除」。再选一家作为默认供应商，没有指定聚合模型的请求都交给它
- **一眼认出模型**：每个模型名后面都标着来自哪家供应商，比如「Kimi K3（Kimi For Coding）」；说明里还会写出上游真实的模型 ID 和上下文窗口，比如 `kimi-k3 · 256K`
- **精简的配置表单**：连接信息和模型列表放在同一页，聚合时只需要填这些
- **Codex 混用不报错**：把官方账号设为默认，官方模型和第三方模型会并列显示。在不同供应商的模型之间来回切换，上下文压缩和推理状态都能接上
- **同一会话里换模型**：可以在一个会话中途换用其他模型。注意每次切换后，新模型都要重新建立提示词缓存，切换后的第一轮费用会明显高一些
- **重启提醒**：模型列表变化后会提示重启客户端，Codex CLI 可以在横幅里一键重启后台服务

![聚合模式：一家默认供应商，另外添加了 6 家](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-zh.png)

聚合需要手动开启，目前支持 Claude Code 和 Codex。它按你选的模型分发请求，不提供故障转移。

| 模式 | 请求怎么走 | 适合什么情况 |
|------|-----------|--------|
| **直连** | 客户端直接连供应商 | 日常使用 |
| **路由** | 经本地路由转发给一家供应商，可以转换协议、设置故障转移 | 协议不兼容，或者需要故障转移 |
| **聚合** | 经本地路由，按模型分发给多家供应商 | 在一个会话里混用多家模型 |

> **致敬 opencodex**
>
> 聚合模式大量学习和参考了 [opencodex](https://github.com/lidge-jun/opencodex)。给模型 ID 加上供应商前缀，让多家模型同时出现在 Claude Code 和 Codex 的选择器里；让 Codex 在第三方模型上也能做上下文压缩；检测后台服务是否还在用旧的模型列表，并提醒重启。这些思路都来自 opencodex 的探索。感谢 opencodex 的作者（[@lidge-jun](https://github.com/lidge-jun)）和贡献者们把这些成果开源出来，向他们的开源精神致以崇高的敬意！
>
> 如果你想要一个专注于「任意模型接入 Codex 和 Claude Code」的工具，非常推荐试试 opencodex！

---

### 会话管理：每一次 AI 编程，都看得清清楚楚

AI 编程工具会把每次会话完整地记在本机，但原始记录是成千上万行 JSON，几乎没法直接读。这一版我们从头重写了会话管理，让会话记录尽可能地易读，同时添加了用量和消耗金额统计。

![会话阅读页：执行过程摘要、工具调用详情和对话目录](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/session-zh.png)

- **九个客户端，同一种读法**：Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes、Pi、MiniMax Code 的记录都解析成结构化内容，正文、思考、工具调用、工具结果和图片各自呈现
- **一轮工作，一行摘要**：AI 的一长串操作折叠成一行，比如「执行过程 · 44 步 · 27 个命令 · 改了 2 个文件 · 1 个失败 · 27m45s」。失败的命令标成红色，展开就能看到参数、输出和退出码；连续读文件、搜索这类步骤会合并成「查看了 N 个文件、搜索 N 次」
- **对话目录**：右侧列出你的每一次提问，以及这一轮用了多少步、得出了什么结论。有失败步骤的轮次带红点，点一下就跳过去
- **三种视图**：「全部」看完整过程，「对话」只看你和 AI 说了什么，「改动」只看改了哪些文件
- **会话全貌一眼可见**：顶部显示项目目录、起止时间、提问次数、工具调用次数、模型、总 Token 数，以及按 API 价格算的费用
- **会话内查找**：命中的内容即使藏在折叠的工具输出里，也会自动展开定位；长会话里输入也不卡
- **从阅读到继续工作**：一键在你常用的终端（比如 Ghostty）里恢复会话，也可以复制恢复命令；还支持导出 Markdown、复制单轮或整段对话
- **列表更好找**：按项目或时间分组，搜索标题、目录、首末消息或会话 ID，支持批量删除
- 支持 OpenCode 2.x 的会话，Hermes 会话也能正常打开了

会话阅读页的重做由 [@Owlbay](https://github.com/Owlbay) 主导完成，感谢 Owlbay 投入的大量心血。

---

### 切换供应商，你的配置原封不动

这是这次更新里最重要的底层变化，适用于 Claude Code、Codex、Gemini CLI、Grok Build 和 Claude Desktop。

CC Switch 发布于 2025 年 8 月，那个时候 API 的生态远没有现在成熟，各家官方和第三方供应商之间的 API 格式往往差距非常大，所以在最初设计的时候，切换供应商选择了全量覆盖。但这个选择带来了一系列的问题和复杂度。随着生态的成熟，现在是时候重构了。

**以前**：切换供应商时，会用这家存下的快照重写整个配置文件。你在 `settings.json` 里加的 hooks、插件、权限设置，在 `config.toml` 里加的 MCP 服务器，要么在切换时丢失，要么被收进某一家供应商的快照，切到别家就没了。

**现在**：切换只替换地址、凭据、模型、协议这几项，以及这家供应商自己的开关。其他内容原样保留：

- TOML 和 `.env` 文件里，没改到的行连同注释、顺序，逐字节保持不变
- JSON 文件里，其他每个键的值和顺序都保持不变
- 共享设置本来就留在配置文件里，所以「通用配置片段」功能也就不需要了

**编辑器底部会预览切换后配置文件的样子**。在这里直接改的全局设置会写进配置文件，保存前还会检查文件是否被别的程序改过。

新的写入机制同时带来几层保护：

- 配置文件格式有误时停止写入，原文件保持不动
- 写入前先检查外部改动，不会覆盖其他程序刚保存的内容
- 同时改多个文件时先记下意图，即使中途意外退出，下次启动也会自动收尾，不会停在只改了一半的状态
- 每个文件第一次由新版写入前，原样备份一份
- 含密钥的配置文件只允许本人读写

开启或关闭路由，也不再依赖「备份、还原」整份配置。Codex 切到第三方供应商时被覆盖的 ChatGPT 登录会暂存在本机，切回官方账号时自动还原。

---

### 用量统计

**用量页**重新设计了指标、趋势图、请求日志，以及供应商、模型、定价四张统计表，都支持分页。新增「全部」时间范围，用 53 周热力图显示每天的用量。大范围统计时，窗口不再卡顿。

![用量统计：53 周热力图与请求日志](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/usage-zh.png)

**输出速度**改为只按生成时间计算，去掉了首字等待。即使没开路由，从 Claude Code、Codex 会话日志导入的请求也能显示估算速度，用「≈」标记。

---

### 更多改进

- **MCP**：可以一次粘贴多个服务器配置，JSON、TOML、Codex 和 OpenCode 格式都能识别。某个应用写入失败时可以单独重试，一个服务器出错也不会影响其他服务器
- **Skills**：「已安装」和「发现」合并成一页，可以一键全部更新，同步方式可选自动、仅符号链接、仅复制
- **提示词**：八个应用的提示词在同一页管理，支持复制到其他应用、导入已有文件、删除后撤销
- **授权中心**：账号、重新登录入口和剩余额度一目了然
- **模型参数自动补全**：选中拉取到的模型时，会从预设和 models.dev 补上上下文窗口、输出上限、推理档位和输入类型，不覆盖你已经填过的值
- **Claude Desktop**：使用模型映射时，本地路由服务会自动启动，用完自动停止
- **OpenCode**：`opencode.jsonc` 里的注释和格式在同步时会保留，支持 2.x 的用量统计
- **MiniMax Code**：可以在「应用」页安装和升级，新建供应商时可以自己填供应商 key
- **预设与定价**：新增 Command Code 预设，更新 Claude Opus 5.5、GPT-6 Sol / Luna、MiMo V2.6 等模型的定价；全部 756 个预设都有了正式图标

---

### 修复

- macOS 上用 `⌘Q`、Dock「退出」或注销退出后，客户端仍然指向已经停止的本地路由
- Codex 官方路由的回复迟迟不显示，用量记为 0
- Codex 模型目录里的 GPT 模型丢失官方提示词、工具能力和推理档位
- MiniMax 工具调用参数解析失败；部分模型的思考内容混在正文里显示
- Codex 0.158 起，MCP 配置里的 `type` 字段导致报错，甚至无法启动
- 新增或导入提示词时，可能清空你手写的提示词文件
- 同步 Skills 时误删 OpenClaw 目录下的同名文件夹
- 部分 CLI 升级时额外装出一份 npm 副本
- 清理旧日志后，数据库文件没有缩小
- 设置里「保存并重启服务」没有真正重启服务

---

### 升级须知

**配置的归属变了。** 共享设置直接留在客户端配置文件里，「通用配置片段」功能已经移除。在客户端里临时选的模型或推理强度，切到别家再切回来时，会恢复成供应商设定的值。想固定下来，在供应商编辑器里保存即可。

**有些修复需要切换一次才生效。** Codex 模型目录和会话分组的修复，要等 CC Switch 下一次写入 Codex 配置时才会应用，升级后切换一次供应商即可。已有的 MCP 配置重新同步一次，就能清掉旧的 `type` 字段。

**切换后记得按提示重启。** Codex、Gemini CLI、Grok Build 切换模型后需要重启，聚合列表变化后也需要重启客户端。

**已有的卡片保持原样。** 预设更新只影响新建的供应商；新定价只回补之前按 $0 记录的请求，其余历史费用不会重算。

**两个设置移除了。** 供应商成本倍率（中转站价格本身已经包含倍率，再乘一次只会算错），以及连通性检查的高级设置（现在使用内置默认值）。

---

### 致谢

感谢这一版的贡献者：

[@Owlbay](https://github.com/Owlbay)（会话阅读页重做、用量页热力图与性能）、[@qyinter](https://github.com/qyinter)（大量 UI/UX 打磨）、[@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)、[@ISuuuu](https://github.com/ISuuuu)、[@SailingLoong](https://github.com/SailingLoong)、[@ggbdpq](https://github.com/ggbdpq)、[@tingfeng347](https://github.com/tingfeng347)、[@Hexc01](https://github.com/Hexc01)、[@zhengkaics](https://github.com/zhengkaics)、[@DEAN-Cherry](https://github.com/DEAN-Cherry)、[@7ten7](https://github.com/7ten7)、[@2doright](https://github.com/2doright)、[@RemindZ](https://github.com/RemindZ)、[@M3chD09](https://github.com/M3chD09)、[@Richard-Zhang1019](https://github.com/Richard-Zhang1019)、[@YuxuZhou-CN](https://github.com/YuxuZhou-CN)、[@Eureka0w0v0](https://github.com/Eureka0w0v0)、[@Ne1ther](https://github.com/Ne1ther)、[@h6rime](https://github.com/h6rime)、[@bigben446](https://github.com/bigben446)、[@szupzj18](https://github.com/szupzj18)、[@AnxForever](https://github.com/AnxForever)

感谢 [@PnutCN](https://github.com/PnutCN)、[@Aaron-WealthTech](https://github.com/Aaron-WealthTech)、[@parkavenue9639](https://github.com/parkavenue9639)、[@RuriLothlorien](https://github.com/RuriLothlorien)、[@Ming-Sir-69](https://github.com/Ming-Sir-69) 详细的问题报告和排查，帮我们准确定位了问题。

特别感谢 [opencodex](https://github.com/lidge-jun/opencodex) 项目，聚合模式的许多设计都受益于它的开源探索。

也感谢每一位提交 issue、帮忙复现问题的用户。完整的技术细节请见 [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)。

## [3.20.4] - 2026-09-22

> 这一版以修复为主，另有一项新接入：**MiniMax Code 成为第十个受管应用**，供应商、MCP、Skills、提示词、会话浏览与用量统计一并接入，默认模型、登录和会话删除仍由 MiniMax Code 自己管。修复主要集中在经本地代理使用 Codex 的场景，四个会让 Codex 用不下去的问题在本版关闭：Codex 0.154 起放进 `additional_tools` 的工具让严格的 Chat 网关直接 400；一张 `detail: "original"` 的截图让整段会话此后每轮都 400；编辑或切走部分 Codex 供应商会悄悄清空已保存的 API Key；绑定到已删除 ChatGPT 账号的卡片既切不走，也改不了绑定。Claude Code 这边，GitHub Copilot 下的 auto mode 恢复可用，`/effort` 的 `xhigh`、`max` 与 Grok 4.6 的推理强度都按所选档位发送。Claude Desktop 的第三方配置现在也支持 Linux。**本版含数据库迁移（v18 → v19），建议升级前手动备份一次数据库**，见[升级提醒](#本版含数据库迁移)。

### 重点内容：你现在可以

- **用 CC Switch 管理 MiniMax Code**（[#7383](https://github.com/farion1231/cc-switch/pull/7383)、[#7578](https://github.com/farion1231/cc-switch/pull/7578)）：第十个受管应用。供应商写进 `~/.minimax/config.yaml`，与 MiniMax Code 自己的设置共存，多个供应商可以同时存在；MCP 与 `~/.minimax/mcp.json` 双向同步；Skills 与 `AGENTS.md` 提示词库一并接入；预设来自 Pi 的预设目录，共 41 个。默认模型、登录与会话删除**仍由 MiniMax Code 自己管**，CC Switch 不碰。
- **在看板里看到 MiniMax Code 的会话与用量**：只读浏览会话、复制 resume 命令；用量以独立的「MiniMax Code (Session)」来源增量导入，首次同步会补齐历史。
- **在 Linux 上给 Claude Desktop 切第三方供应商**（[#7331](https://github.com/farion1231/cc-switch/pull/7331)，修复 [#4855](https://github.com/farion1231/cc-switch/issues/4855)）：配置路径与 macOS、Windows 一致，Flatpak 版也能用。
- **Codex 0.154 及以后版本经 Chat 网关不再 400**（[#7454](https://github.com/farion1231/cc-switch/pull/7454)，修复 [#7451](https://github.com/farion1231/cc-switch/issues/7451)、[#6158](https://github.com/farion1231/cc-switch/issues/6158)）：`additional_tools` 里的工具正确并入请求，不再变成一条 `content: null` 的 system 消息。
- **一张截图不再毁掉整段 Codex 会话**（[#7476](https://github.com/farion1231/cc-switch/pull/7476)，修复 [#6495](https://github.com/farion1231/cc-switch/issues/6495)、[#7458](https://github.com/farion1231/cc-switch/issues/7458)）：已经坏掉的会话升级后直接恢复，不用手动改历史。
- **编辑或切走 Codex 供应商不再清空已保存的 API Key**（[#7434](https://github.com/farion1231/cc-switch/pull/7434)，修复 [#7433](https://github.com/farion1231/cc-switch/issues/7433)）。
- **删掉 ChatGPT 账号后，绑着它的 Codex 卡片能重新绑定或切走**（[#7395](https://github.com/farion1231/cc-switch/pull/7395)，修复 [#7392](https://github.com/farion1231/cc-switch/issues/7392)）。
- **在 GitHub Copilot 下用 Claude Code 的 auto mode**（[#5404](https://github.com/farion1231/cc-switch/pull/5404)，修复 [#5175](https://github.com/farion1231/cc-switch/issues/5175)）。
- **`/effort` 选哪档就发哪档**（[#7318](https://github.com/farion1231/cc-switch/pull/7318)、[#7531](https://github.com/farion1231/cc-switch/pull/7531)，修复 [#7314](https://github.com/farion1231/cc-switch/issues/7314)、[#5367](https://github.com/farion1231/cc-switch/issues/5367)）：`xhigh` 不再被丢，映射到 Grok 4.6 的模型重新带上推理强度，GPT-5.6 与 GPT-6 Astra 的 `max` 不再降成 `xhigh`。
- **没写描述的工具不再让整轮请求 400**（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7378](https://github.com/farion1231/cc-switch/pull/7378)，修复 [#7303](https://github.com/farion1231/cc-switch/issues/7303)）。
- **在请求日志里看到每秒输出 token 数**（[#3369](https://github.com/farion1231/cc-switch/pull/3369)，修复 [#5936](https://github.com/farion1231/cc-switch/issues/5936)）。
- **在 OpenCode 供应商表单里搜索并批量添加模型**（[#7515](https://github.com/farion1231/cc-switch/pull/7515)，修复 [#7423](https://github.com/farion1231/cc-switch/issues/7423)）。

---

### 使用攻略

- **[Claude Desktop](/zh/docs?section=providers&item=claude-desktop)**：本版新增的 Linux 配置路径、Flatpak 的边界，以及更新后的支持范围表。
- **[添加供应商](/zh/docs?section=providers&item=add)**：Codex 原生 Responses 直连与 Chat 路由转换的区别（「仅 Chat」示例改为点名百度千帆 Coding Plan 与阶跃 Step Plan），以及「隐藏 AI 署名」开关现在写入的三个字段。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

MiniMax Code 是 MiniMax 的编程智能体，终端版 `mcode` 与桌面版共用 `~/.minimax` 数据目录。CC Switch 以累加模式管理它，与 OpenCode、Hermes、Pi 相同：每个供应商是 `~/.minimax/config.yaml` 中 `custom_provider` 下的一项，多个供应商共存，写入时保留 MiniMax Code 自己的其他设置，并遵守它的配置文件锁。MCP 与 `~/.minimax/mcp.json` 双向同步，Skills 部署到 `~/.minimax/skills/`，提示词库写入 `~/.minimax/AGENTS.md`；会话浏览是只读的，用量从 MiniMax Code 自己的数据库增量导入。接入范围刻意收得很紧：默认模型、登录、云端功能与会话删除都留给 MiniMax Code，本地代理接管、故障转移、托盘、通用配置片段与 Profiles 也不覆盖它。（[#7383](https://github.com/farion1231/cc-switch/pull/7383)、[#7578](https://github.com/farion1231/cc-switch/pull/7578)）

修复里分量最重的是经本地代理使用 Codex 的一组。Codex 0.154 起把插件、执行命名空间等额外工具放进一个 `additional_tools` 输入项，转换器把它当成消息，生成一条 `content: null` 的 system 消息，严格的 Chat 网关直接 400，里面的工具也被丢掉（[#7454](https://github.com/farion1231/cc-switch/pull/7454)）。Codex 给截图标 `detail: "original"`，这个值只在 Responses API 里合法，被原样搬进 Chat 请求后，方舟/豆包、日日新、GLM、vLLM 一类网关对整条请求返回 400；Codex 每轮都会重放完整历史，一张图就让这个会话从此每轮失败（[#7476](https://github.com/farion1231/cc-switch/pull/7476)）。另外两个是账号数据问题：自带凭据来源的 Codex 供应商在编辑保存或切走时，已保存的 API Key 被 live 里的空 auth 覆盖（[#7434](https://github.com/farion1231/cc-switch/pull/7434)）；在认证中心删掉并重新登录 ChatGPT 账号后，绑着旧账号的卡片每次切换、接管和启动恢复都报「账号不存在」（[#7395](https://github.com/farion1231/cc-switch/pull/7395)）。

Claude Code 经转换的请求也有几处修正：没写描述的工具不再以 `"description": null` 发出（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7378](https://github.com/farion1231/cc-switch/pull/7378)）；GitHub Copilot 下 auto mode 的分类器不再因 `stop` 参数 400（[#5404](https://github.com/farion1231/cc-switch/pull/5404)）；`/effort xhigh` 不再被丢，映射到 Grok 4.6 的模型重新带上推理强度，GPT-5.6 与 GPT-6 Astra 的 `max` 不再降成 `xhigh`（[#7318](https://github.com/farion1231/cc-switch/pull/7318)、[#7531](https://github.com/farion1231/cc-switch/pull/7531)）。其余修复覆盖 Skills 安装（skills.sh 的 id 与目录名不一致、超过 1 万个文件的仓库，[#6381](https://github.com/farion1231/cc-switch/pull/6381)、[#7489](https://github.com/farion1231/cc-switch/pull/7489)）、提示词读回外部修改（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）、WSL 上的 OMO 统一配置（[#7550](https://github.com/farion1231/cc-switch/pull/7550)）、关于页的版本探测（[#7346](https://github.com/farion1231/cc-switch/pull/7346)、[#7348](https://github.com/farion1231/cc-switch/pull/7348)）与 Windows 任务栏（[#6348](https://github.com/farion1231/cc-switch/pull/6348)）。新功能方面，Claude Desktop 第三方配置支持 Linux（[#7331](https://github.com/farion1231/cc-switch/pull/7331)），请求日志显示每秒输出 token 数（[#3369](https://github.com/farion1231/cc-switch/pull/3369)），OpenCode 供应商表单可以搜索并批量添加获取到的模型（[#7515](https://github.com/farion1231/cc-switch/pull/7515)）。

预设做了一轮维护：国内 Codex 预设按各家 Responses 文档对齐（Kimi For Coding 升到 K2.8 Preview、1M 窗口，DeepSeek 默认 `deepseek-flash`），MiniMax 国内站与百灵迁到当前官方域名，AICodeWith 的 Codex 族端点改正为 `/v1`，另新增几个预设。DeepSeek 在 2026-09-12 撤回了 V4 Pro 改按 V4.1 Flash 计价的公告，v3.20.3 提前执行的调价在本版改回高峰档。本版含数据库迁移：`SCHEMA_VERSION` 18 → 19，为 MCP 与 Skills 表加上 MiniMax Code 的启用列。

**发布日期**：2026-09-22

**更新规模**：46 commits | 156 files changed | +8,673 / -684 lines

---

### 新功能

#### MiniMax Code 成为第十个受管应用

MiniMax Code（`app_type` 为 `mcode`）的终端版与桌面版共用一个数据目录，默认是 `~/.minimax`，可以用 `MINIMAX_DATA_DIR`（或旧的 `MAVIS_DATA_DIR`）改到别处。（[#7383](https://github.com/farion1231/cc-switch/pull/7383)、[#7578](https://github.com/farion1231/cc-switch/pull/7578)）

- **供应商**：累加模式，与 OpenCode、Hermes、Pi 相同。每个供应商是 `~/.minimax/config.yaml` 中 `custom_provider` 下的一项，卡片算不算「已添加」只看文件里有没有它的键。表单沿用 OpenCode 风格的结构化编辑器，另有 JSON 编辑器，支持 `anthropic-messages`、`openai-completions`、`openai-responses` 三种 API 格式；预设从 Pi 的预设目录派生，发版时共 41 个。在 MiniMax Code 里新建的自定义供应商会在列表加载时导入，在那边做的修改也会同步回来；账号类供应商（`kind` 不是 `custom` 的）既不导入也不覆盖。写入时保留 `config.yaml` 里其他所有键，遵守 MiniMax Code 自己的 `config.yaml.lock` 目录锁（超过 10 秒的锁会被回收，否则保存失败并提示重试），原生文件写入失败时数据库改动回滚。在 `config.yaml` 里删掉某个供应商后，它的卡片会立即刷新为未添加，可以再次添加（[#7578](https://github.com/farion1231/cc-switch/pull/7578)）。
- **默认模型归 MiniMax Code 管**：CC Switch 从不写 `defaultModel` / `defaultLightModel`。某个供应商或模型正被这两项引用时，CC Switch 拒绝删除或停用它，需要先在 MiniMax Code 里换一个默认模型。
- **MCP**：与 `~/.minimax/mcp.json` 双向同步。编辑只替换传输字段（`command`、`args`、`env`、`url`、`headers`、`type`），`timeout` 这类原生选项会保留；同 id 但传输方式不同的服务器会跳过并提示，不会覆盖；全量重新同步不会删除开关关闭的条目，只有显式停用或删除才会移除。数据库提交失败时原生文件会还原。
- **Skills 与提示词**：Skills 部署到 `~/.minimax/skills/`，沿用 Pi 的归属检查，同名但不是 CC Switch 部署的 Skill 一律不动。提示词库把启用的提示词写进 `~/.minimax/AGENTS.md`：切换前先把文件里的外部修改写回当前提示词；还没有启用任何 MiniMax Code 提示词时，文件里对不上的内容先存成一条备份提示词。停用最后一个提示词时清空文件；单个提示词上限 32 KiB（按 UTF-8 字节计）。
- **Deep link**：MCP deep link 的 `apps` 支持 `mcode`；MiniMax Code 的供应商 deep link 会被拒绝。
- **不在本版范围内**：MiniMax Code 的原生登录与云端功能、本地代理接管与故障转移、托盘入口、通用配置片段、统一供应商、Profiles（MiniMax Code 页面隐藏 Profile 切换器）、单卡供应商检测、设置里的目录覆盖，以及在「设置 → 关于」里安装或升级。

#### MiniMax Code 的会话与用量进入看板

会话浏览器以只读方式打开 `~/.minimax/v2/sqlite/runtime-state.sqlite`，列出 MiniMax Code 的对话（隐藏、归档、子会话以及 peek/channel/cron 会话不列），每个会话提供 resume 命令 `env MINIMAX_DATA_DIR=<dir> mcode --session <id>`（Windows 上是 PowerShell 写法）。会话与 MiniMax Code 的运行状态绑定，所以界面上不能删除，后端也会拒绝。

用量从同一个数据库的 `local_runtime_token_usage` 表增量导入，来源为「MiniMax Code (Session)」，看板有独立的应用筛选。推理 token 计入输出；模型 id 取第一个 `/` 之后的部分（`custom_provider:router/vendor/model` 记为 `vendor/model`）。MiniMax Code 自己算出的 `cost_usd` 是有限的非负数时直接采用，缺失、为负或非有限值时改按 CC Switch 的定价表计算；原生费用恰好为 $0 的行按 $0 入库，但和其他有 token 的 $0 行一样，一旦该模型在定价表里有了价格，就会被共享的费用回填重新计价。与 Pi 一样，含 MiniMax Code 的合计带「缓存写入数据不完整」的提示。（[#7383](https://github.com/farion1231/cc-switch/pull/7383)）

#### Claude Desktop 第三方配置支持 Linux

此前在 Linux 上写 Claude Desktop 第三方配置会直接报平台不支持。现在 Linux 与 macOS、Windows 使用同一套文件布局：配置根目录是 `$XDG_CONFIG_HOME`（必须是绝对路径），没有设置时是 `~/.config`，CC Switch 在其下维护 `Claude/` 与 `Claude-3p/` 两个目录里的配置文件。CC Switch 以 Flatpak 运行时（通过 `/.flatpak-info` 识别）总是写宿主机的 `~/.config`，不写沙盒私有的 `XDG_CONFIG_HOME`；如果你的 Claude Desktop 用的是自定义 XDG 目录，请改用原生安装包。自带的 Flatpak 清单已经授予家目录访问权限。macOS 与 Windows 的路径不变；手册（中/英/日）补上了 Linux 路径与支持范围表。（[#7331](https://github.com/farion1231/cc-switch/pull/7331)，修复 [#4855](https://github.com/farion1231/cc-switch/issues/4855)）

#### 请求日志显示每秒输出 token 数

请求日志表的输出 token 旁显示生成速率（如 `1,234/56 tps`），请求详情面板在输出 token 后用括号显示。流式请求记录了首 token 时间时，速率 = 输出 token ÷（总延迟 − 首 token 时间），只算首 token 之后的生成；非流式请求用完整延迟，所以包含了首 token 的等待时间。速率不小于 1 时取整，小于 1 时保留一位小数。没有输出 token 或没有有效时间窗的行不显示，包括从 Claude Code、Codex、Gemini 会话日志导入的行，它们没有延迟数据。速率在显示时用已存字段计算，不涉及 schema 或日志改动。（[#3369](https://github.com/farion1231/cc-switch/pull/3369)，修复 [#5936](https://github.com/farion1231/cc-switch/issues/5936)）

#### OpenCode 供应商表单：搜索并批量添加模型

点「获取模型列表」后，表单上方会出现一个可搜索的多选列表：按模型 ID 或所有者过滤，勾选想要的模型（换搜索词时勾选会保留），再点「添加所选模型（N）」一次加入，模型 ID 同时作为配置键和初始显示名。已配置的模型显示为勾选、不可选并标注「已添加」，已有条目的名称、限制与选项保持不变。修改 Base URL 或 API Key 会清空候选列表，并丢弃上一个端点迟到的响应；在搜索框里按回车不会提交表单。每一行原有的下拉选择保留；复用 OpenCode 字段的 MiniMax Code 供应商表单也有同样的选择器。（[#7515](https://github.com/farion1231/cc-switch/pull/7515)，修复 [#7423](https://github.com/farion1231/cc-switch/issues/7423)）

#### 新增预设

Kimi Global 与 Kimi For Coding Global（[#7526](https://github.com/farion1231/cc-switch/pull/7526)）、FluxA Token Plan 与 Soshow 加入 Claude Code、Claude Desktop、Codex、Hermes、OpenClaw、OpenCode 与 Pi 七个应用，其中两条 Kimi Global 预设对应 Kimi 国际站（kimi.ai）。Codex 另新增 StepFun API（国内与国际）、百度千帆（按量付费）与讯飞 Astron Coding Plan 的原生 Responses 预设。存量供应商不受影响。

#### 其他新增

- **五个模型补上定价**：`grok-4.7`、`glm-5.3-flashx`、`hy4-preview`（混元 Hy4 Preview）、`qwen3.8-2.4t-a95b` 与 `qwen3.8-27b` 此前没有定价行，请求一律按 $0 入账。升级后启动时的回填会给这些 id 下历史的 $0 请求补上费用。Grok 4.7 按 20 万 token 以下的基础档计价。
- **关于卡片的 Star 提示**：「设置 → 关于」卡片在标题和按钮之间加了一行 GitHub Star 提示，点击打开仓库；GitHub 按钮移到按钮行最前面。

---

### 变更

#### 国内 Codex 预设按各家 Responses 文档对齐

- **Kimi For Coding**：`kimi-for-coding` 现在由 K2.8 Preview 提供服务，目录行改名为「Kimi For Coding (K2.8 Preview)」，上下文窗口从 262144 升到 1048576，声明文本+图片输入，推理档位从只有 `high` 扩为 `low` / `high` / `max`（默认 `high`）。`kimi-for-coding-highspeed` 仍是 262144、只有 `high`。
- **DeepSeek**：预设默认改用 `deepseek-flash`（V4.1 Flash，文本+图片），不再用旧别名 `deepseek-v4-flash`；`deepseek-v4-pro` 行声明为纯文本，两行都与内置的 DeepSeek 官方目录一致。还在用 `deepseek-v4-flash` 的卡片照常可用，厂商会把这个别名路由到 `deepseek-flash`。
- **腾讯混元**：新增 `hy4-preview`（96 万输入、纯文本），默认模型仍是 `hy3`。
- **千问AI平台与 QwenCloud 按量付费**：新增开源权重的 `qwen3.8-2.4t-a95b`（纯文本）与 `qwen3.8-27b`（文本+图片）。
- **没有预设更换协议**：腾讯 Token Plan 企业版的四条预设仍走 Chat，因为 TokenHub 标明 Kimi K2.7 Code 不支持 Responses，DeepSeek V4 与 GLM-5.2 在那里也只是服务端转换成 Chat。

#### MiniMax 国内站与百灵迁到当前官方域名

MiniMax 国内预设在七个应用里从 `api.minimaxi.com` 改到 `api.minimax.cn`（Claude Code 与 Claude Desktop 用 `/anthropic`，Codex、Hermes、OpenClaw、OpenCode、Pi 用 `/v1`），官网与密钥链接改到 `platform.minimax.cn`。Coding Plan 用量检测同时认新旧两个域名，并改为按主机名逐段匹配，`api.minimax.cn.example.com` 这类仿冒主机不再误触发。在 Codex 里，`minimax.cn` 与旧域名一样按原生 Responses 处理、一样关闭 `web_search`。

百灵在同样七个应用里从 `api.tbox.cn` 迁到 `api.ant-ling.com`。仍停在 `Ling-2.5-1T`（厂商文档已不再列出）的六个应用改为默认 `Ling-2.6-1T`，与 Codex 一致；`Ling-2.6-1T` 同时登记为纯文本模型，见升级提醒。

#### StepFun、百度千帆与讯飞 Astron 的 Responses 端点关闭 Codex 的 `web_search`

Codex 默认会带上托管的 `web_search` 工具，但 StepFun 的 Responses API 只接受 `function` 工具，千帆按量付费与 Astron 的 Responses 文档里也没有托管工具。`stepfun.com`、`stepfun.ai`、`qianfan.baidubce.com` 与 `xf-yun.com` 上的原生 Responses 卡片现在会在 `~/.codex/config.toml` 写入 `web_search = "disabled"`（千帆与 Astron 是预防性处理，尚未确认会拒收）。这些域名上也有 Chat 产品（StepFun Step Plan、千帆 Coding Plan / Token Plan、Astron Chat），所以不会把整个域名当成原生 Responses，Chat 卡片的 `web_search` 设置不受影响。

#### 其他预设维护

- SudoCode.chat 的 Claude Code、Claude Desktop、Codex 与 Grok Build 预设新增备用端点 `api.sudorelay.com`，会出现在端点测速里；默认地址仍是 `api.sudocode.chat`。
- APIKEY.FUN 在九个应用里的官网、注册链接与 Base URL 从 `apikey.fun` 迁到 `apikey.fan`；Claude Code、Claude Desktop、Codex、Gemini 与 Grok Build 保留旧地址作为备用端点。

---

### 修复

#### Codex 0.154 起带 `additional_tools` 的请求不再被 Chat 网关 400

Codex 0.154 起把请求的额外工具（`functions` / `collaboration` 执行命名空间、插件）放在一个 `additional_tools` 输入项里：`{"type":"additional_tools","role":"developer","tools":[…]}`，有 `role` 但没有 `content`。Codex 的 Responses→Chat 转换器把所有带 `role` 的项当成消息，在 `messages[1]` 生成 `{"role":"system","content":null}`，严格的 Chat 网关报 `messages[1]: missing field "content"` 后拒绝整条请求；这些工具在 Chat 与 Anthropic 两条转换路径上也都被悄悄丢掉。现在消息遍历会跳过这个载体，其中的工具与顶层 `tools` 去重合并（同名以顶层声明为准），命名空间展开（`functions` 下的 `exec_command` 变成 `functions__exec_command`），响应侧再把名字还原成 Codex 认识的形式。不带载体的请求，转换结果与之前逐字节相同。（[#7454](https://github.com/farion1231/cc-switch/pull/7454)，修复 [#7451](https://github.com/farion1231/cc-switch/issues/7451)、[#6158](https://github.com/farion1231/cc-switch/issues/6158)）

#### 一张 `detail: "original"` 的图片不再让 Codex 会话永久失败

模型的 Codex 目录条目声明了 `supports_image_detail_original` 时，Codex 会把工具返回的图片（例如 `view_image` 截图）标成 `detail: "original"`，这个值只在 Responses API 里合法。转换到 Chat 上游时，它被原样拷进 `image_url.detail`，严格的 OpenAI 兼容网关（方舟/豆包、日日新、GLM、vLLM 等）对整条请求返回 400。Codex 每轮都会重放完整历史，所以一张图就让这个会话此后每轮都失败，纯文本回合也不例外。

修复分两层：代理在 Chat 图片里把 `original` 降为 `auto`（`auto`、`low`、`high` 原样保留），所以已经坏掉的会话，以及不会自行修正历史的 Codex 0.155.0 之前的版本，升级后立即恢复；为 Chat 转换生成的 Codex 目录一律写 `supports_image_detail_original: false`，从源头让 Codex 不再发 `original`。直接贴进对话的图片从来没有受影响。（[#7476](https://github.com/farion1231/cc-switch/pull/7476)，修复 [#6495](https://github.com/farion1231/cc-switch/issues/6495)、[#7458](https://github.com/farion1231/cc-switch/issues/7458)）

#### 编辑或切走 Codex 供应商不再清空已保存的 API Key

有些 Codex 供应商在 `[model_providers.*]` 表里自带凭据来源（`env_key`、`auth` / `aws` 表，或 `http_headers` 里的 `Authorization`）。这类供应商不会往 `config.toml` 注入 token，而默认模式每次切到第三方时都会删掉共享的 `~/.codex/auth.json`，所以 live 快照里的 auth 永远是空的，数据库里的 `OPENAI_API_KEY` 是密钥唯一的副本。有两条路径把这个空 auth 当成了权威：当前供应商的编辑对话框用 live 快照填表单，切走时的回填又把 live 快照写回数据库。结果是打开编辑器原样保存，或者只是切走，密钥就被悄悄抹掉；随后用量脚本对话框把这张没有密钥的卡当成官方订阅，重置了保存的脚本。

现在两处都把「没有凭据的 live auth」（`auth.json` 不存在，或只剩 `auth_mode` 登出标记）视为字段缺失：保留已存的 auth，同时照常采集 live 的 `config.toml`。live auth 里有实际凭据时仍以它为准，手动修改 `~/.codex/auth.json` 依然有效。（[#7434](https://github.com/farion1231/cc-switch/pull/7434)，修复 [#7433](https://github.com/farion1231/cc-switch/issues/7433)）

#### 删掉 ChatGPT 账号后，绑着它的 Codex 卡片可以重新绑定或切走

在认证中心删掉托管的 ChatGPT 账号再重新登录，即使是同一个 ChatGPT 用户和工作区，也会生成新的本地账号 id。还绑着旧 id 的 Codex 卡片此后每次切换路由、开关接管、启动恢复和重新绑定都报 `账号不存在: <id>`，用户既换不了供应商，也没法在这张卡上选新账号。

现在切走时能区分「账号已删除」和「账号还在、只是 live 里没有对应的 token」：已删除的账号只释放 cc-switch 的归属标记，不动 `~/.codex/auth.json`，这样之后用原生 Codex CLI 登录的同一用户不会被当成 cc-switch 管理的登录删掉。只有持久化的 `codex_oauth_auth.json` 校验通过后，才认定账号已删除；文件读不出、格式不对，或账号其实还在磁盘上时，切换中止、live 文件保持不变，不做猜测。卡片自己的绑定失效时，报错会提示在供应商卡片上点「选择账号」重新绑定。不会自动重绑。（[#7395](https://github.com/farion1231/cc-switch/pull/7395)，修复 [#7392](https://github.com/farion1231/cc-switch/issues/7392)）

#### 没写描述的工具不再以 `null` 发出

Claude→OpenAI Chat 与 Claude→Responses 转换器会把每个工具的 `description` 原样拷进请求，没有描述的工具就变成 `"description": null`，严格的 OpenAI 兼容上游以 400 `expected string, received null` 拒绝整轮。Anthropic 的托管工具（如 `web_search`）按定义就没有描述，没写描述的自定义工具和 MCP 工具也会触发，坏掉的是整条请求，不只是那一个工具。现在缺失或显式为 `null` 的描述会直接省略，其他值原样透传；字段仍按 `name` → `description` → `parameters` 的顺序写入，带描述的工具序列化结果与之前逐字节相同，不影响 prompt cache。Codex 的 Responses→Chat 转换器对函数工具有同样的问题，一并修复（[#7378](https://github.com/farion1231/cc-switch/pull/7378)）。（[#7319](https://github.com/farion1231/cc-switch/pull/7319)，修复 [#7303](https://github.com/farion1231/cc-switch/issues/7303)）

#### Claude Code 的 auto mode 经 GitHub Copilot 可用

Claude Code 的 auto mode 分类器每次安全检查都会发 `stop_sequences`。经 GitHub Copilot 时，Anthropic→OpenAI Chat 转换把它映射成 `stop`，而 Copilot 为 Claude 模型提供的 Chat Completions 路由遇到这个参数就返回 400，于是分类器每次都失败，普通对话却正常。现在只在供应商是 GitHub Copilot 时去掉转换出的 `stop`，其他 OpenAI 兼容上游（如 OpenRouter）照常保留。（[#5404](https://github.com/farion1231/cc-switch/pull/5404)，修复 [#5175](https://github.com/farion1231/cc-switch/issues/5175)）

#### `/effort` 的档位原样送达 OpenAI 与 Grok 上游

Claude Code 的推理强度转换成 OpenAI 格式（Chat 的 `reasoning_effort`、Responses 的 `reasoning.effort`）时有三处缺口，现在都补上了：

- `/effort xhigh` 发的是 `output_config.effort: "xhigh"`，解析器不认识这个值；又因为显式的 `output_config.effort` 会屏蔽 `thinking` 回退，结果一个档位都没发。现在 `xhigh` 一一对应。
- 支持推理的模型名单里只有 `grok-4.5` 系列和 `grok-build-*`，映射到 `grok-4.6` / `grok-4.6-build` 的 Claude 模型丢掉了所有档位，包括 `max`。现在名单加入了 `grok-4.6` 与 `grok-4.6-*`。
- 显式的 `max` 总被降成 `xhigh`。现在对支持独立 max 档的 `gpt-5.6`、`gpt-5.6-sol`、`gpt-5.6-terra`、`gpt-5.6-luna` 与 `gpt-6-astra` 原样发送 `max`，其他模型仍回落到 `xhigh`。

`low`、`medium`、`high` 的请求不变。（[#7318](https://github.com/farion1231/cc-switch/pull/7318)、[#7531](https://github.com/farion1231/cc-switch/pull/7531)，修复 [#7314](https://github.com/farion1231/cc-switch/issues/7314)、[#6197](https://github.com/farion1231/cc-switch/issues/6197)、[#3389](https://github.com/farion1231/cc-switch/issues/3389)、[#5367](https://github.com/farion1231/cc-switch/issues/5367)）

#### DeepSeek V4 Pro 恢复高峰档定价

v3.20.3 根据 DeepSeek「2026-09-14 起 V4 Pro 路由到 V4.1 Flash」的公告，提前把 `deepseek-v4-pro` 改成 Flash 档价格（每百万 token $0.30 / $1.20，缓存读 $0.006）。DeepSeek 在 2026-09-12 撤回了这份公告，V4 Pro 照旧按原价计费，于是 V4 Pro 的请求一直被算得远低于实际费用。本版把定价改回每百万 token 输入 $1.32、输出 $3.96、缓存读 $0.044（高峰档，即人民币 9 / 27 / 0.3 元）。修复只改写四个价格列仍是 v3.20.3 写入值（0.3 / 1.2 / 0.006 / 0）的行，自定义过的行不动。`deepseek-v4-flash`、`deepseek-flash` 等 Flash 系列 id 仍按 V4.1 Flash 档计价。

#### 提示词列表会读回外部对 live 文件的修改

在 CC Switch 之外改了全局 `CLAUDE.md`、`AGENTS.md` 或其他应用的 live 提示词文件后，提示词列表一直显示数据库里的旧内容，直到重启。现在加载提示词列表时会读回 live 文件，内容不同就更新当前启用的提示词；窗口重新获得焦点时，打开着的提示词面板也会刷新（正在编辑、确认或写入时会等待）。只刷新启用中的提示词，其他模板不动；文件缺失、读不出、为空或只有空白时保留已存内容；同步或恢复正在进行时跳过刷新。Pi 仍使用它自己基于 `AGENTS.md` 的启用机制，不在此列。（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）

#### Skills 安装：id 与目录名不一致、仓库文件过多

- skills.sh 把技能的 `skillId` 当作目录名传过来，但 id 不一定等于仓库里的目录名。例如 `tencent/WeChatReading` 在 `skills/SKILL.md` 发布 `name: weread-skills`，于是安装失败；就算装上了，更新检查也只按目录名匹配，找不到它。现在查找时先试显式路径和同名目录，再接受元数据 `name` 与 id 相同的 `SKILL.md`（必须唯一；有多个目录声明同一个名字时拒绝安装，不会随便挑一个）。更新检查优先使用保存的源路径，技能在仓库里挪了位置或改了名也能继续更新。（[#6381](https://github.com/farion1231/cc-switch/pull/6381)，修复 [#6365](https://github.com/farion1231/cc-switch/issues/6365)）
- 安装技能会下载整个 GitHub 仓库的压缩包，`hugohe3/ppt-master` 这种有 13,248 个条目的仓库会撞上 1 万个条目的上限，报 `ARCHIVE_TOO_MANY_ENTRIES`。远程压缩包、本地 ZIP 安装与 WebDAV 恢复的条目上限都提高到 3 万；真正的限制仍是 512 MiB 的解压预算。（[#7489](https://github.com/farion1231/cc-switch/pull/7489)，修复 [#7475](https://github.com/farion1231/cc-switch/issues/7475)）

#### WSL 上的 OpenCode 目录也能找到 OMO 统一配置

OpenCode 配置目录指向 WSL（`\\wsl.localhost\<distro>\home\<user>\.config\opencode` 或 `\\wsl$\…`）时，OMO 4.19.3 及以后的版本把统一配置放在 WSL 一侧的家目录（`~/.omo/omo.jsonc` 或 `omo.json`）。CC Switch 只在 Windows 家目录里找，找不到就悄悄退回到 OMO 已经不读的旧插件文件（`oh-my-opencode.jsonc`），切换看似成功，实际没有生效。现在会根据 OpenCode 目录的 WSL 路径推出 WSL 家目录，读、写、删都优先检查那里；两边都没有统一配置时，仍退回旧文件。（[#7550](https://github.com/farion1231/cc-switch/pull/7550)，修复 [#7363](https://github.com/farion1231/cc-switch/issues/7363)）

#### Windows 主窗口从其他入口打开时保留任务栏按钮

静默启动或关闭到托盘后，Windows 主窗口会以 `skip_taskbar(true)` 隐藏，而只有托盘的「打开主界面」会在 `show()` 之前重置这个标志。从别的入口唤回窗口时，它没有任务栏按钮，一点最小化就彻底找不到了。现在这些入口都会先调用 `set_skip_taskbar(false)`：已在运行时再次从快捷方式或开始菜单启动、聚焦主窗口的 `ccswitch://` deep link、URL 打开事件，以及版本不匹配时显示的数据库恢复界面。（[#6348](https://github.com/farion1231/cc-switch/pull/6348)）

#### 「隐藏 AI 署名」也隐藏 Claude Code 的会话链接

Claude Code 为网页版与 Remote Control 会话创建的提交和 PR 会带上 claude.ai 的会话链接，这由单独的 `attribution.sessionUrl` 控制，只清空 `commit` 和 `pr` 已经藏不住全部署名。Claude 编辑器的「隐藏 AI 署名」开关现在写入 `attribution: {commit: "", pr: "", sessionUrl: false}`，三项都满足时才显示为已勾选。取消勾选仍会删除整个 `attribution` 对象。（[#7053](https://github.com/farion1231/cc-switch/pull/7053)）

#### 关于页的版本探测：不再下载整份 npm 元数据，也不再把 Ubuntu 版本当成工具版本

- 查询 npm 分发工具的最新版本时，之前下载的是完整的 npm packument（Codex、OpenCode、OpenClaw 这类发版频繁的包，解压后有 14–25 MB），只为读其中的 `dist-tags`；而且这是唯一没有设 15 秒超时的探测，会退回到共享客户端的 600 秒。慢网络下卡片会停在「加载中」好几分钟。现在改用专门的 `/-/package/{package}/dist-tags` 端点（响应只有几十字节到几 KB），并使用 15 秒超时；超时、网络错误或 404 时显示「未知」。（[#7346](https://github.com/farion1231/cc-switch/pull/7346)，修复 [#7339](https://github.com/farion1231/cc-switch/issues/7339)）
- Windows 上探测 WSL 里的工具时，会通过登录交互式 shell 执行 `<tool> --version`，并取 stdout 里的第一个 `x.y.z`。Ubuntu 每天第一次登录会打印 MOTD（「Welcome to Ubuntu 24.04.4 LTS …」），于是 Claude Code 卡片显示成 `24.04.4`。现在先打印一个哨兵字符串再运行工具，只解析最后一个哨兵之后的输出。（[#7348](https://github.com/farion1231/cc-switch/pull/7348)，修复 [#7347](https://github.com/farion1231/cc-switch/issues/7347)）

#### 智谱的 Responses 端点能获取模型列表

智谱的 OpenAI Responses 端点（`https://open.bigmodel.cn/api/v1`，智谱 GLM Codex 预设的 Base URL）返回的 `/models` 是 Codex 远程目录的格式（`models[].slug`），而不是 OpenAI / Anthropic 的 `data[].id`，所以在 Codex 供应商表单里获取模型总是空的。现在没有 `data` 字段时会回退读取 `models[].slug`，有 `data` 时行为不变。（[#7330](https://github.com/farion1231/cc-switch/pull/7330)）

#### AICodeWith 的 Codex 族端点改为 `/v1`

AICodeWith 的 Responses 端点是 `https://api.aicodewith.ai/v1`，厂商博客里写的 `/chatgpt/v1` 是文档错误（已与厂商确认）。Codex 预设以及复用同一端点的 Hermes、OpenClaw 与 Pi 预设都改到了 `/v1`。存量卡片需要手动修改，见升级提醒。

#### Claude Desktop 在 DeepSeek V4 路由上提供 1M 上下文

DeepSeek V4 家族是 1M 上下文，但固定使用这些模型的 Claude Desktop 预设没有开启 `supports1m`，所以 Claude Desktop 的模型列表里一直没有 1M 选项。DeepSeek（Sonnet / Opus 用 `deepseek-v4-pro`，Haiku 用 `deepseek-v4-flash`）、OpenCode Go（`deepseek-v4-flash`）与百度千帆 Token Plan（`deepseek-v4-pro`）预设现在都声明了 1M。`[1m]` 后缀只在 Claude Desktop 本地起作用，发给供应商的内容不变。

#### 切换应用时供应商列表回到顶部

供应商视图在切换应用时复用滚动容器，只替换里面的动画列表，于是上一个应用的滚动位置会被带过来：从一个滚到底部的长列表切走，下一个应用看起来可能像空白页。现在切换应用时，页面主容器与供应商列表容器都会在绘制前回到左上角。（[#5211](https://github.com/farion1231/cc-switch/pull/5211)）

#### 界面细节

- **不再显示过期的用量档位**：关掉用量脚本或切到官方订阅模板后，供应商卡片不再显示旧脚本结果里的多档位展开按钮；官方供应商卡片同理。
- **单色预设图标**：预设选择器里的单色图标改用前景色，与表单预览和供应商卡片一致（9527CODE 等图标之前显得偏灰）。
- **Pi 供应商图标**：没有设置图标的 Pi 供应商不再存成 Pi 的应用 logo，卡片改为显示名称首字母，与其他应用的自定义供应商一致。（[#6826](https://github.com/farion1231/cc-switch/pull/6826)）
- **繁体中文用词**：Pi 表单的重复键提示改用与字段标签一致的「供應商識別碼」。（[#7187](https://github.com/farion1231/cc-switch/pull/7187)）

---

### 升级提醒

#### 本版含数据库迁移

`SCHEMA_VERSION` 18 → 19：`mcp_servers` 与 `skills` 表各新增一列 `enabled_mcode`，默认关闭。迁移在首次启动时自动运行。CC Switch 会先尝试备份数据库，备份放在 `~/.cc-switch/backups/`（文件名以 `db_backup_` 开头）；但备份失败只会记日志，不会中止升级。运行过本版之后，v3.20.3 及更早的版本会以「数据库版本过新」为由拒绝打开，想降级只能恢复升级前的备份。稳妥起见，升级前先退出 CC Switch，手动复制一份：

```bash
cp ~/.cc-switch/cc-switch.db ~/cc-switch-before-v3.20.4.db
```

Windows 上默认在 `%USERPROFILE%\.cc-switch\cc-switch.db`。如果你在设置里改过配置目录，数据库和 `backups/` 都在那个目录下。

#### 应用切换栏默认出现 MiniMax Code

设置早于本版的安装也会出现。用不到的话，可以在「设置 → 主页面显示」里关掉。

#### 已有的 MiniMax Code 数据会被自动接入

- `~/.minimax/config.yaml` 里已有的自定义供应商，会在第一次打开 MiniMax Code 页面时导入。
- `~/.minimax/AGENTS.md` 只有在所有应用的提示词库都还是空的（实际上就是全新安装），并且文件不超过 32 KiB 时，才会在启动时导入。已经有 Claude、Codex 等提示词的升级用户不会自动导入；第一次启用 MiniMax Code 提示词时，文件内容会先存成一条备份提示词，不会丢。
- 第一次用量同步会导入 `local_runtime_token_usage` 里的全部历史，看板的 MiniMax Code 合计会立即包含过去的用量。
- 已有的 MCP 服务器和 Skills 对 MiniMax Code 默认是关闭的，手动打开之前，CC Switch 不会往 `~/.minimax` 写任何东西。

#### MiniMax Code 的数据目录只认环境变量

CC Switch 从自己的环境变量里依次读取 `MINIMAX_DATA_DIR`、`MAVIS_DATA_DIR`，都没有时使用 `~/.minimax`。设置里没有目录覆盖选项；如果 MiniMax Code 用的是自定义目录，启动 CC Switch 时也要带上同一个环境变量。

#### 默认模型要在 MiniMax Code 里改

要删除或停用正被 `defaultModel` / `defaultLightModel` 引用的供应商或模型，请先在 MiniMax Code 里换一个默认模型。MiniMax Code 正持有配置锁时，保存会失败并提示重试，不会一直等待。

#### 绑定已删除 ChatGPT 账号的 Codex 卡片需要手动重绑一次

不会自动重绑：在卡片上点「选择账号」，选新的登录即可。重绑之前，这张卡无法开启 Codex 接管；如果上次退出时接管是开着的，启动恢复会因绑定检查失败而关掉 Codex 接管，`~/.codex/auth.json` 不动。重绑后再重新开启接管。（[#7395](https://github.com/farion1231/cc-switch/pull/7395)）

#### 已经被清空的 Codex API Key 不会自动恢复

修复只防止以后再被清空。如果某个 Codex 供应商的密钥已经在之前的编辑或切换中丢了，请重新填一次；用量脚本如果因此被重置，也需要重新配置。（[#7434](https://github.com/farion1231/cc-switch/pull/7434)）

#### 「隐藏 AI 署名」需要重新勾选一次

开关现在要求 `attribution.sessionUrl` 也为 `false` 才算开启，按旧格式 `{commit: "", pr: ""}` 保存的配置升级后会显示为未勾选。重新勾选一次就会补上 `sessionUrl: false`，已有配置不会被自动改写。（[#7053](https://github.com/farion1231/cc-switch/pull/7053)）

#### 打开提示词列表时会采用 live 文件的外部修改

如果某个应用的 live 提示词文件（`CLAUDE.md`、`AGENTS.md` 等）与启用中的提示词内容不同且不为空，打开提示词列表时会用文件内容覆盖数据库里保存的内容。非启用的模板不受影响，Pi 不在此列。（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）

#### 推理强度按你选的档位发送

`gpt-5.6`、`gpt-5.6-sol`、`gpt-5.6-terra`、`gpt-5.6-luna` 与 `gpt-6-astra` 上的 `/effort max` 现在真正请求 `max` 档（[#7531](https://github.com/farion1231/cc-switch/pull/7531)）；`/effort xhigh`，以及映射到 `grok-4.6` / `grok-4.6-*` 的模型上的任何档位，现在都会发送推理强度，之前是什么都不发（[#7318](https://github.com/farion1231/cc-switch/pull/7318)）。推理 token 用量和延迟可能随之上升。

#### 部分经转换的请求升级后会有一次前缀缓存未命中

有两类请求在升级后字节会变一次，之后保持稳定：一是宽松的 Chat 或 Anthropic 上游上、带 `additional_tools` 载体的 Codex 请求（[#7454](https://github.com/farion1231/cc-switch/pull/7454)），`content: null` 的 system 消息消失，载体里的工具并入 `tools`；二是此前接受 `"description": null` 的宽松上游上、含无描述工具的请求（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7378](https://github.com/farion1231/cc-switch/pull/7378)）。带描述的工具序列化结果不变。

#### `Ling-2.6-1T` 现在按纯文本模型处理

这对所有使用这个 id 的供应商生效，不只是预设：开启代理的媒体回退时，发给它的图片会在请求上游之前替换成 `[Unsupported Image]` 标记。

#### Claude Desktop 在 Linux 上无需迁移

切到一个 Claude Desktop 供应商并重启 Claude Desktop 即可，与其他平台相同。如果你自己构建的 Flatpak 权限比自带清单更窄，需要授予 `xdg-config/Claude` 与 `xdg-config/Claude-3p` 的读写权限，例如（把最后的 app id 换成你自己构建的）：

```bash
flatpak override --user --filesystem=xdg-config/Claude --filesystem=xdg-config/Claude-3p com.ccswitch.desktop
```

#### 旧的无图标 Pi 供应商仍显示 Pi 图标

只有从现在起保存的供应商才会改为显示名称首字母。想更新旧卡片，在表单里改一下图标即可。（[#6826](https://github.com/farion1231/cc-switch/pull/6826)）

#### 预设改动只影响新建的供应商

存量卡片保存的是创建时的快照。本版涉及：

- **MiniMax 国内站**：存量卡片仍在 `api.minimaxi.com`，用量检测、Codex 原生 Responses 目录与 `web_search` 开关都还认这个域名，可以继续使用。
- **百灵**：存量卡片保留 `api.tbox.cn`，Codex 以外的应用还停在 `Ling-2.5-1T`。编辑 Base URL 和模型，或重新添加预设。
- **AICodeWith**：把存量的 Codex、Hermes、OpenClaw 与 Pi 卡片手动改成 `https://api.aicodewith.ai/v1`。
- **APIKEY.FUN**：存量卡片保留 `api.apikey.fun`。
- **SudoCode.chat 的备用端点 `api.sudorelay.com`**：只写进新建的 Claude Code、Claude Desktop、Codex 与 Grok Build 卡片；存量卡片可以在端点测速里把它添加为自定义端点。
- **Codex 模型目录**：Kimi For Coding 的 K2.8 Preview 行（1M 窗口，`low` / `high` / `max`）、DeepSeek 的 `deepseek-flash` 默认值与纯文本的 `deepseek-v4-pro` 行、混元的 `hy4-preview`，以及千问的开源权重模型行。在卡片的模型目录里手动添加，或重新添加预设。
- **Claude Desktop 的 1M 选项**（DeepSeek、OpenCode Go、百度千帆 Token Plan 预设）：在供应商编辑器里给对应路由勾选「声明支持 1M」，或重新添加预设。
- **Kimi 国际站**：存量 Kimi 卡片仍是国内域名（`api.moonshot.cn` / `api.kimi.com`），国际站 kimi.ai 的密钥请使用新的 Kimi Global / Kimi For Coding Global 预设。

#### Codex 目录类修复在下一次切换供应商时生效

`config.toml` 与目录文件在切换供应商时重新生成。本版涉及：Chat 上游的卡片不再声明 `supports_image_detail_original`（[#7476](https://github.com/farion1231/cc-switch/pull/7476)）；`stepfun.com`、`stepfun.ai`、`qianfan.baidubce.com`、`xf-yun.com` 与 `minimax.cn` 上的原生 Responses 卡片写入 `web_search = "disabled"`；`minimax.cn` 上的卡片使用原生 Responses 目录；`Ling-2.6-1T` 声明为纯文本。在受影响的卡片上切走再切回一次即可。代理侧把 `original` 降为 `auto` 是立即生效的，已经被截图弄坏的会话也不需要手动编辑历史。

#### 定价

- 五个新定价行以 `INSERT OR IGNORE` 写入（你自己已经加过的同名行会保留），启动时的回填会给这些 id 下此前按 $0 记录的历史请求补上费用；已有非零费用的行不变。
- `deepseek-v4-pro` 的修复只在该行仍恰好是 v3.20.3 写入的 0.3 / 1.2 / 0.006 / 0 时，才改回 1.32 / 3.96 / 0.044；自定义过的行不动，但手动设成恰好这几个值的行无法区分，也会被重置。v3.20.3 期间记录的 V4 Pro 费用_不会_重算，因为回填只处理费用为 $0 或更低、且有 token 用量的行，所以只有升级之后的请求按恢复后的价格计费。
- Grok 4.7 按 20 万 token 以下的基础档计价；xAI 对 20 万 token 及以上的提示按双倍（$4 / $12）计费，定价表不区分这一档。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

本版 46 个提交里有 28 个来自 22 位外部贡献者，其中 11 位是首次投稿。

#### 代码贡献

- 感谢 @SaladDay：MiniMax Code 接入（[#7383](https://github.com/farion1231/cc-switch/pull/7383)），以及绑定已删除 ChatGPT 账号的 Codex 卡片的恢复（[#7395](https://github.com/farion1231/cc-switch/pull/7395)，修复 [#7392](https://github.com/farion1231/cc-switch/issues/7392)）。
- 感谢 @thisTom：MiniMax Code 删除供应商后的卡片刷新（[#7578](https://github.com/farion1231/cc-switch/pull/7578)）。
- 感谢 @Railgun-wiki：Claude Desktop 第三方配置的 Linux 支持（[#7331](https://github.com/farion1231/cc-switch/pull/7331)，修复 [#4855](https://github.com/farion1231/cc-switch/issues/4855)），首次投稿；@vianrina 在 [#7389](https://github.com/farion1231/cc-switch/pull/7389) 提交过同一功能，其中测试门控与手册支持范围表两处改进已并入本版。
- 感谢 @SailingLoong：`additional_tools` 载体的处理（[#7454](https://github.com/farion1231/cc-switch/pull/7454)，修复 [#7451](https://github.com/farion1231/cc-switch/issues/7451)、[#6158](https://github.com/farion1231/cc-switch/issues/6158)）、无描述工具不再发 `null`（[#7319](https://github.com/farion1231/cc-switch/pull/7319)，修复 [#7303](https://github.com/farion1231/cc-switch/issues/7303)；Codex 路径的同类修复 [#7378](https://github.com/farion1231/cc-switch/pull/7378)）、Grok 4.6 推理强度与 `xhigh` 透传（[#7318](https://github.com/farion1231/cc-switch/pull/7318)，修复 [#7314](https://github.com/farion1231/cc-switch/issues/7314)、[#6197](https://github.com/farion1231/cc-switch/issues/6197)、[#3389](https://github.com/farion1231/cc-switch/issues/3389)）；@BigStrongSun 报告了 [#6158](https://github.com/farion1231/cc-switch/issues/6158)，并在 [#6159](https://github.com/farion1231/cc-switch/pull/6159) 提交过修法。
- 感谢 @nameserendipity：Codex `detail: "original"` 图片的双层修复（[#7476](https://github.com/farion1231/cc-switch/pull/7476)，修复 [#6495](https://github.com/farion1231/cc-switch/issues/6495)、[#7458](https://github.com/farion1231/cc-switch/issues/7458)），首次投稿；@szupzj18 更早在 [#6515](https://github.com/farion1231/cc-switch/pull/6515) 针对方舟提出过修法，@somnifex 在 [#7104](https://github.com/farion1231/cc-switch/pull/7104) 也提出过另一种修法。
- 感谢 @YUZHEthefool：Codex 已保存 API Key 被清空的修复（[#7434](https://github.com/farion1231/cc-switch/pull/7434)，修复 [#7433](https://github.com/farion1231/cc-switch/issues/7433)）；@SailingLoong 在 [#7492](https://github.com/farion1231/cc-switch/pull/7492) 提交过相同的修法。
- 感谢 @liuziyuan：GitHub Copilot 下 auto mode 分类器的修复（[#5404](https://github.com/farion1231/cc-switch/pull/5404)，修复 [#5175](https://github.com/farion1231/cc-switch/issues/5175)），首次投稿。
- 感谢 @2doright：GPT-5.6 与 GPT-6 Astra 保留 `max` 档（[#7531](https://github.com/farion1231/cc-switch/pull/7531)，修复 [#5367](https://github.com/farion1231/cc-switch/issues/5367)），首次投稿。
- 感谢 @juexe：请求日志的每秒输出 token 数（[#3369](https://github.com/farion1231/cc-switch/pull/3369)，修复 [#5936](https://github.com/farion1231/cc-switch/issues/5936)），首次投稿。
- 感谢 @funkpopo：OpenCode 表单的模型搜索与批量添加（[#7515](https://github.com/farion1231/cc-switch/pull/7515)，修复 [#7423](https://github.com/farion1231/cc-switch/issues/7423)），首次投稿。
- 感谢 @allenxu09：提示词读回 live 文件的外部修改（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）。
- 感谢 @xwil1：skills.sh 的 id 与目录名不一致时的安装与更新（[#6381](https://github.com/farion1231/cc-switch/pull/6381)，修复 [#6365](https://github.com/farion1231/cc-switch/issues/6365)）。
- 感谢 @yovinchen：大型技能仓库的安装（[#7489](https://github.com/farion1231/cc-switch/pull/7489)，修复 [#7475](https://github.com/farion1231/cc-switch/issues/7475)）。
- 感谢 @fszcd：WSL 上的 OMO 统一配置识别（[#7550](https://github.com/farion1231/cc-switch/pull/7550)，修复 [#7363](https://github.com/farion1231/cc-switch/issues/7363)），接续自己此前的 [#7367](https://github.com/farion1231/cc-switch/pull/7367)。
- 感谢 @misaka-myu：Windows 主窗口的任务栏按钮（[#6348](https://github.com/farion1231/cc-switch/pull/6348)）。
- 感谢 @sj817：「隐藏 AI 署名」覆盖会话链接（[#7053](https://github.com/farion1231/cc-switch/pull/7053)），首次投稿。
- 感谢 @lyfuci：npm dist-tags 探测（[#7346](https://github.com/farion1231/cc-switch/pull/7346)，修复 [#7339](https://github.com/farion1231/cc-switch/issues/7339)），以及 WSL 版本探测的 MOTD 干扰（[#7348](https://github.com/farion1231/cc-switch/pull/7348)，自报自修 [#7347](https://github.com/farion1231/cc-switch/issues/7347)），首次投稿；@NineSu 更早在 [#7307](https://github.com/farion1231/cc-switch/pull/7307) 为同一探测补过超时。
- 感谢 @xwwwb：智谱 Responses 端点的模型列表（[#7330](https://github.com/farion1231/cc-switch/pull/7330)），首次投稿。
- 感谢 @Muleizhang：切换应用时重置滚动位置（[#5211](https://github.com/farion1231/cc-switch/pull/5211)），接续自己此前的 [#4397](https://github.com/farion1231/cc-switch/pull/4397)。
- 感谢 @JackieJK：Pi 供应商图标回落到名称首字母（[#6826](https://github.com/farion1231/cc-switch/pull/6826)），首次投稿。
- 感谢 @ntdatt812：繁体中文 Pi 表单的用词统一（[#7187](https://github.com/farion1231/cc-switch/pull/7187)）。
- 感谢 @ysntony：Kimi 国际站预设（[#7526](https://github.com/farion1231/cc-switch/pull/7526)）与 README 中 Kimi 链接的调整（[#7522](https://github.com/farion1231/cc-switch/pull/7522)），首次投稿。

#### 问题反馈

- 感谢 @zhanghuihubei 与 @BigStrongSun 报告 Codex 0.154 的 `additional_tools` 在 Chat 转换中变成空 system 消息（[#7451](https://github.com/farion1231/cc-switch/issues/7451)、[#6158](https://github.com/farion1231/cc-switch/issues/6158)）。
- 感谢 @ywy0 与 @BAOfanTing 报告 Codex 截图经方舟/豆包与日日新返回 400（[#6495](https://github.com/farion1231/cc-switch/issues/6495)、[#7458](https://github.com/farion1231/cc-switch/issues/7458)）。
- 感谢 @paiguFK 报告编辑 Codex 供应商后 API Key 被清空（[#7433](https://github.com/farion1231/cc-switch/issues/7433)）。
- 感谢 @phjzs 报告删除并重新登录 ChatGPT 账号后绑定悬空（[#7392](https://github.com/farion1231/cc-switch/issues/7392)）。
- 感谢 @Syuryuuki 报告无描述工具生成 `null` 导致 400（[#7303](https://github.com/farion1231/cc-switch/issues/7303)）。
- 感谢 @JoaquinHJ 报告 GitHub Copilot 下 auto mode 分类器不可用（[#5175](https://github.com/farion1231/cc-switch/issues/5175)）。
- 感谢 @NorthDream-Y 与 @xiaodream551-a11y 报告 Grok 4.6 推理强度丢失与 GPT-5.6 的 `max` 被降档（[#7314](https://github.com/farion1231/cc-switch/issues/7314)、[#5367](https://github.com/farion1231/cc-switch/issues/5367)），以及 @bowendeng286-cmd 与 @icannotwait 报告 `xhigh` 等推理强度在路由到 OpenAI 协议时失效（[#6197](https://github.com/farion1231/cc-switch/issues/6197)、[#3389](https://github.com/farion1231/cc-switch/issues/3389)）。
- 感谢 @xngch 提出 Claude Desktop 的 Linux 支持（[#4855](https://github.com/farion1231/cc-switch/issues/4855)）。
- 感谢 @Morganwan90 与 @CrazyFigure 报告 Skills 安装失败（[#6365](https://github.com/farion1231/cc-switch/issues/6365)、[#7013](https://github.com/farion1231/cc-switch/issues/7013)、[#7475](https://github.com/farion1231/cc-switch/issues/7475)），以及 @jambo200 请求放宽 ZIP 条目上限（[#7513](https://github.com/farion1231/cc-switch/issues/7513)）。
- 感谢 @liushilongpku 报告 WSL 下的 OMO 统一配置无法识别（[#7363](https://github.com/farion1231/cc-switch/issues/7363)）。
- 感谢 @netszzy 报告版本探测下载完整 npm 元数据且没有超时（[#7339](https://github.com/farion1231/cc-switch/issues/7339)）。
- 感谢 @sberry007 提出在请求日志里显示输出速率（[#5936](https://github.com/farion1231/cc-switch/issues/5936)）。
- 感谢 @Zingsun 提出获取模型后可以直接添加到 OpenCode 配置（[#7423](https://github.com/farion1231/cc-switch/issues/7423)）。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.20.4-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.20.4-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.20.4-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.20.4-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.20.4-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.20.4-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.4-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.20.3] - 2026-09-11

> 如今主流开源模型的官方 API 大多已原生支持 OpenAI Responses 格式。本版把 Codex 里 Kimi 的两条预设也从 Chat Completions 转换改为**原生 Responses 直连**——至此 DeepSeek、智谱 GLM、千问、MiniMax、小米 MiMo、LongCat、Kimi 这些主流开源模型的官方 Codex 预设全部直连厂商端点，连同火山豆包与腾讯混元，不再需要开本地路由做格式转换。如果你的 Codex 卡片还是早先添加的 Chat 格式，重新添加一次预设，或在编辑页把「上游格式」改成 Responses，就能直连。其余是一波由贡献者主导的正确性修复：空 `reasoning_content` 占位符不再让 Claude Code 被空 Thought 块刷屏、Codex 长任务不再在一句进度汇报后戛然而止、Claude Desktop 的模型探针不再在 Responses 上游下误报「不可用」、每次退出都把 Claude 的代理重试与超时抄给 Codex/Gemini/Grok Build 的串写关闭、统一供应商同步不再清空子卡设置；Codex 侧补上省略 `model_provider` 时的代理路由、Windows 上正在增长的会话用量、托盘里托管账号的额度。预设与定价做了一轮维护：聚合平台目录刷新、千问AI平台改名并升到 Qwen 3.8、MiniMax 默认 M3、DeepSeek V4 家族按 V4.1 Flash 档调价。**本版不含数据库迁移。**

### 重点内容：你现在可以

- **在 Codex 里直连 Kimi，走原生 Responses**：Kimi 开放平台与 Kimi For Coding 两条预设从 `openai_chat` 改为 `openai_responses`，Codex 直接连厂商的 `/v1/responses`，不再需要开本地路由做 Responses→Chat 转换。至此 DeepSeek、智谱 GLM、千问、MiniMax、小米 MiMo、LongCat、Kimi 这些主流开源模型的官方 Codex 预设全部直连；仍只提供 Chat Completions 的端点（百度千帆、腾讯 Token Plan、QwenCloud For Coding、StepFun、百灵、ModelScope 与各聚合平台）继续经本地路由转换。如果你现有的卡片还是早先添加的 Chat 格式（Kimi，以及前几版已切换的 DeepSeek、GLM 等），重新添加一次预设，或在编辑页把「上游格式」改成 Responses，即可直连；详见升级提醒。
- **Claude Code 不再被空 Thought 块刷屏**（[#7227](https://github.com/farion1231/cc-switch/pull/7227)，修复 [#5028](https://github.com/farion1231/cc-switch/issues/5028)、[#4404](https://github.com/farion1231/cc-switch/issues/4404)）：GLM、Qwen、DeepSeek 一类在每个 chunk 里带空 `reasoning_content` 占位的上游，不再让每个 token 变成一行外加一个空思考块。
- **Codex 长任务不再在一句进度汇报后戛然而止**（[#7280](https://github.com/farion1231/cc-switch/pull/7280)，修复 [#6529](https://github.com/farion1231/cc-switch/issues/6529)）：经 Chat 上游时，commentary 与紧随的工具调用合并进同一条 assistant 消息，上游不再提前 `stop`。
- **Claude Desktop 在 Responses 上游下不再报「模型不可用」**（[#7287](https://github.com/farion1231/cc-switch/pull/7287)，修复 [#7103](https://github.com/farion1231/cc-switch/issues/7103)）：探针的 `max_tokens=1` 在转换时夹到 Responses API 允许的最小值 16。
- **退出后 Codex、Gemini、Grok Build 的代理重试与超时设置不再被 Claude 的覆盖**（[#7210](https://github.com/farion1231/cc-switch/pull/7210)，修复 [#7204](https://github.com/farion1231/cc-switch/issues/7204)）。
- **同步统一供应商不再清空子卡的用量脚本、通用配置退出与排序**（[#7212](https://github.com/farion1231/cc-switch/pull/7212)，修复 [#7134](https://github.com/farion1231/cc-switch/issues/7134)）。
- **没写 `model_provider` 的 Codex 卡接管时也走本地代理**（[#7263](https://github.com/farion1231/cc-switch/pull/7263)，修复 [#6256](https://github.com/farion1231/cc-switch/issues/6256)），不再悄悄直连 `api.openai.com`。
- **Windows 上正在增长的 Codex 会话用量不再漏采**（[#7219](https://github.com/farion1231/cc-switch/pull/7219)，修复 [#6060](https://github.com/farion1231/cc-switch/issues/6060)）：mtime 不动时也按文件大小判定。
- **托盘显示托管 Codex 卡所绑 ChatGPT 账号的额度**（修复 [#7267](https://github.com/farion1231/cc-switch/issues/7267)）：绑定多个账号时不再只剩名字。
- **看到 Claude Fable 的周限额**：供应商卡片与托盘都解析用量 API 新的 `limits[]` 数组。
- **一键禁用 Claude Code 的 Artifact 工具**：DeepSeek 等严格校验工具 schema 的网关不再对每个请求返回 400。
- **DeepSeek 官方 Codex 预设能读图**（[#7286](https://github.com/farion1231/cc-switch/pull/7286)，修复 [#7283](https://github.com/farion1231/cc-switch/issues/7283)）；`deepseek-flash` 与 V4 家族按 V4.1 Flash 档记账，不再按 $0 或旧高峰价。
- **一键添加 千问AI平台 Token Plan**（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）；千问AI平台升到 Qwen 3.8、MiniMax 默认 M3（[#7255](https://github.com/farion1231/cc-switch/pull/7255)）、聚合平台 Codex 目录刷新。

---

### 使用攻略

- **[添加供应商](/zh/docs?section=providers&item=add)**：Codex 的原生 Responses 直连与 Chat 路由转换的区别、Claude 快捷开关表（含新增的「禁用 Artifact 工具」），以及「预设改动只影响新建供应商」的含义。
- **[请求路由](/zh/docs?section=proxy&item=routing)**：接管模式下的配置改写与恢复——本版 Codex 缺 `model_provider` 时的路由修复落在这条路径。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：Codex 会话解析与定价配置，本版的字节游标与定价回填口径。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

主流开源模型的官方 API 如今大多已原生提供 OpenAI Responses 端点，Codex 也早已以 Responses 为唯一原生协议。此前 CC Switch 对这些模型的 Codex 预设分两种形态：厂商端点原生支持 Responses 的直连，只提供 Chat Completions 的则由本地代理把 Codex 的 Responses 请求转换成 Chat、再把流式响应转换回来。转换路径能用，但多一层翻译就多一处出错的地方——本版修的 [#7280](https://github.com/farion1231/cc-switch/pull/7280) 正是这类转换缺陷。Kimi 开放平台与 Kimi For Coding 的端点现在都原生提供 `/v1/responses`，官方 Codex 接入指南也要求 `wire_api = "responses"`，于是这两条预设改为原生 Responses 直连。至此 DeepSeek、智谱 GLM、千问（千问AI平台 / QwenCloud）、MiniMax、小米 MiMo、LongCat、Kimi 这些主流开源模型的官方 Codex 预设全部直连厂商端点，连同火山豆包与腾讯混元；仍只提供 Chat Completions 的端点（百度千帆、腾讯 Token Plan、QwenCloud For Coding、StepFun、百灵、ModelScope 与各聚合平台）继续经本地路由转换，手册的「仅 Chat」示例也改为点名这些供应商。

其余是一波由贡献者主导的正确性修复，关闭了几个挂了数月的 issue。代理侧：在每个 chunk 里保留空 `reasoning_content` 占位的 OpenAI 兼容上游不再让 Claude Code 被空 Thought 块刷屏、逐 token 换行；Codex Responses→Chat 转换器不再把 commentary 消息与紧随的工具调用拆成两条 assistant 消息——这曾让长任务在一句进度汇报后就结束；Claude Desktop 的一 token 模型探针夹到 Responses API 的最小值，映射模型不再被报为「不可用」；Codex 路由下的图片生成补上贴完整端点、大小写后缀与流式用量三处。两个数据完整性问题关闭：每次正常退出都把 Claude 的重试与超时设置抄到 Codex、Gemini、Grok Build 的代理行；同步统一供应商会清空子卡的用量脚本、通用配置退出与端点自动选择，并把卡片挤到列表底部。Codex 侧：卡片省略 `model_provider` 时接管现在尊重代理地址；用量导入经持久化的字节游标在 Windows NTFS 上识别正在增长的 rollout；托盘为托管 Codex 卡显示所绑 ChatGPT 账号的额度；Claude Fable 的周限额出现在卡片与托盘。Claude 供应商编辑器新增「禁用 Artifact 工具」快捷开关，给拒收 Claude Code Artifact 工具 schema 的网关用。

预设侧：聚合平台 Codex 预设刷新到当前目录，DashScope/百炼改名千问AI平台并升到 Qwen 3.8（[#7183](https://github.com/farion1231/cc-switch/pull/7183)），MiniMax 默认改到 M3（[#7255](https://github.com/farion1231/cc-switch/pull/7255)），内置 DeepSeek Codex 目录镜像支持视觉的 `deepseek-flash`（[#7286](https://github.com/farion1231/cc-switch/pull/7286)），DeepSeek V4 家族按 V4.1 Flash 档调价。本版不改数据库 schema。

**发布日期**：2026-09-11

**更新规模**：22 commits | 62 files changed | +3,458 / -802 lines

---

### 新功能

#### Claude 供应商编辑器新增「禁用 Artifact 工具」快捷开关

部分第三方 Anthropic 兼容网关（DeepSeek 在列）用严格的正则校验器检查工具 JSON Schema，拒收 Claude Code 的 Artifact 工具在其 `str_replace` 数据库能力铺开后发出的 Unicode 属性转义（`\p{Cc}`、`\p{Cf}` 等）——此后每个请求都 400 `Invalid schema for function 'Artifact'`，与所选模型无关。Claude 快捷开关旁新增第六个复选框，在供应商上设置 `env.CLAUDE_CODE_DISABLE_ARTIFACT="1"`，把 Artifact 工具整个排除出 tools 数组；取消勾选时像其他开关一样删掉该键。四语文案与手册（zh/en/ja）的开关表已同步。

#### Claude Fable 的周限额出现在供应商卡片与托盘

Claude OAuth 用量 API 现在把按模型的周限额放在顶层 `limits[]` 数组里（`kind: "weekly_scoped"`，带 `scope.model.display_name` 与 `percent`），不再是独立的顶层窗口；解析器只读旧窗口，Fable 的限额从未显示过。`limits[]` 现在解析进 `seven_day_fable`、`seven_day_opus` 与 `seven_day_sonnet`——scoped 行覆盖同名旧窗口，重复与畸形行跳过，旧窗口、额外用量与未知窗口都保留。托盘给 Fable 单独一组标签，不再并进周 max 值；四语补「Fable」标签。

#### 新增预设

千问AI平台 Token Plan（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）加入 Claude Code、Claude Desktop、Codex、Hermes、OpenClaw、OpenCode 与 Pi 七个应用的预设库，与下文的改名同批。存量供应商不受影响。

#### `deepseek-flash` 与 `deepseek-v4-flash-vision-exp` 的定价行

`deepseek-flash` 是 DeepSeek 目前唯一推荐的 id，`deepseek-v4-flash-vision-exp` 是官方安装脚本 1.2.0 之前写入的旧视觉名；两者都由 V4.1 Flash 服务，按其 $0.30/$1.20 每百万、缓存读 $0.006 计费。此前两者都没有行，而 `LIKE '{id}-%'` 的前缀回退只匹配更长的 id，这两个 id 下的请求一律按 $0 入账。

---

### 变更

#### Kimi 的 Codex 预设改为原生 Responses 直连

Kimi 开放平台（`api.moonshot.cn/v1`）与 Kimi For Coding（`api.kimi.com/coding/v1`）现在都原生提供 `/v1/responses`，官方 Codex 接入指南要求 `wire_api = "responses"`，于是两条预设从 `openai_chat`（本地代理做 Responses→Chat 转换、必须开路由接管）改为 `openai_responses`（Codex 直连）。两个端点都用真实密钥按 Codex 0.153.4 的完整请求形态实测（`reasoning.encrypted_content`、`reasoning.summary`、托管 web_search、回放的 reasoning 项），并用 `codex exec` 跑通端到端工具循环。`kimi-k3` 成为开放平台的默认模型与目录首行，`kimi-k2.7-code` 保留为第二行；只对 Chat 转换有意义的 `codexChatReasoning` 从两条预设移除，Kimi For Coding 的 `promptCacheRouting` 也去掉——原生路径上 Codex 自己发 `prompt_cache_key`；每个 Kimi 行声明 `supportsParallelToolCalls`，与官方 Kimi Code `models.json` 一致；不声明 reasoning 默认值，因为 `config.toml` 的 `model_reasoning_effort` 优先于目录默认值，后者只标记 `/model` 选择器。手册（zh/en/ja）的「仅 Chat」示例改为点名仍走 Chat 路由的供应商，「Kimi Code 拒收 `codex-cli` user agent」的过时说明已纠正。无后端改动。

#### 聚合平台的 Codex 预设刷新到当前目录

SiliconFlow（.cn）默认改为 `deepseek-ai/DeepSeek-V4-Flash`（1M 窗口，high/max 档，显式的 `enable_thinking`/`reasoning_effort` 约定），因为国内站的 MiniMax M2.5 已下线；Atlas Cloud 改为 `zai-org/glm-5.2`，其 Coding Plan 包含的最新 GLM（1M 窗口）；Novita 改为 `zai-org/glm-5.3`（1M，纯文本）；NVIDIA NIM 改为 `moonshotai/kimi-k3`（1M，文本+图片；NIM 接受 `reasoning_effort` 的 low/high/max、字段缺省时按 max，预设显式钉 high 与其 `config.toml` 一致）；OpenCode Go 的 GLM/Kimi 条目更新——`glm-5.3`（新默认）、`glm-5.3-flash` 与 `kimi-k3` 替换 `glm-5.2`、`glm-5.1` 与 `kimi-k2.7-code`，窗口、模态与档位按 models.dev 镜像，DeepSeek V4 Pro/Flash 与 MiMo V2.5 Pro 行保留。平台未文档化新模型思考/档位约定的（Atlas Cloud、Novita），预设带一条显式的空覆盖，后端不再按模型名注入厂商原生思考字段。

#### DashScope/百炼预设改名千问AI平台并升到 Qwen 3.8（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）

国内百炼预设改名千问AI平台，配专属图标，控制台与 API Key 链接改到 `platform.qianwenai.com`；Qwen 系列在 Claude Code、Claude Desktop、Codex、Hermes、OpenClaw、OpenCode 与 Pi 七处升到 3.8 代——Opus/Sonnet/Haiku 角色对应 `qwen3.8-max` / `qwen3.7-plus` / `qwen3.8-flash`，统一使用官方的 983,616 token 窗口；国内 `Bailian For Coding` 预设（Claude Code、Claude Desktop、Hermes）改名 `千问AI平台 Coding Plan`，端点不变；OpenClaw/OpenCode/Pi 的模型元数据对齐官方客户端文档。国际 QwenCloud 预设保留名称、换专属图标；按量付费预设升到 Qwen 3.8，Token Plan 预设与之对齐（Codex 与 Hermes 本已带 3.8 行），QwenCloud For Coding 保留 `qwen3.7-plus`、`qwen3-coder-plus` 与 `coding-intl` 端点。端点只有一处例外：Pi 的 QwenCloud Token Plan 从 `/apps/anthropic`（Anthropic Messages）切到 `/compatible-mode/v1`（OpenAI Chat Completions），Hermes 与 OpenClaw 的 Token Plan 仍在 Anthropic 地址。

#### MiniMax 预设默认 M3、清掉过期优惠（[#7255](https://github.com/farion1231/cc-switch/pull/7255)，修复 [#7254](https://github.com/farion1231/cc-switch/issues/7254)）

官方 MiniMax 与 MiniMax (en) 预设在七套预设文件里都默认 `MiniMax-M3`——Claude Code 声明 1M 上下文（`MiniMax-M3[1M]` 配官方的 `CLAUDE_CODE_AUTO_COMPACT_WINDOW=1000000`），Claude Desktop 启用 1M 支持，OpenClaw/OpenCode/Pi 元数据带 1,000,000 token 上下文、131,072 token 输出预算、图片输入与推理支持。过期的 Coding Plan 促销从所有预设与四语文案移除。存量配置与第三方默认值不变。

#### DouBaoSeed 预设改名火山豆包

七个应用预设文件里的显示名本地化：zh/zh-TW 为「火山 豆包AI」，en/ja 为「Volcengine Doubao」，沿用七牛/Compshare 的惯例——顶层名保留拉丁字母回退，中英文都能搜到。OpenCode 与 Pi 写进客户端配置文件的 `settingsConfig.name` 同步改名但保持 ASCII 形式（`Volcengine Doubao`）。Live 配置里的标识符刻意不动：Codex TOML 的 provider 名、Hermes 节点键 `doubao_seed`、Pi 的 provider 键、OpenClaw 的模型引用前缀、推广键与图标。

#### DeepSeek V4 家族按 V4.1 Flash 档调价

DeepSeek 已下线 V4 Flash，并宣布 2026-09-14 12:00（北京时间）起 V4 Pro 请求路由到 V4.1 Flash、按 Flash 价计费；本版提前执行这次回调。`deepseek-v4-flash`、`deepseek-v4-flash-0731` 与 `deepseek-v4-pro` 改为 $0.30/$1.20、缓存读 $0.006，修复条目只纠正仍是上一档高峰值的行，并链在 2026-08-16 的峰谷行之后，旧数据库会逐档跳到位。`deepseek-chat` 与 `deepseek-reasoner` 没有权威来源，保持不动。`deepseek-v4-pro` 同时退出纯文本确认表——它现在落在支持视觉的模型上，图片清洗对它 fail-open。

#### Claude「应用到所有角色」按表单顺序取值

把一个模型名一键抄到 Claude 模型映射所有角色的按钮，此前先取 `ANTHROPIC_MODEL`；现在按面板从上到下（Sonnet、Opus、Fable、Haiku、子智能体）读取，默认模型只作最后回退。

#### Atlas Cloud 不再是赞助商

赞助商身份从 README 四语赞助表、横幅、`isPartner`/`partnerPromotionKey` 标记与推广文案中移除；七个应用的预设本身保留，从赞助组移到非赞助组，端点、模型与图标不变。

---

### 修复

#### 空 `reasoning_content` 占位符不再让 Claude Code 被空 Thought 块刷屏

部分 OpenAI 兼容上游（GLM、Qwen、经 ModelScope/DashScope 的 DeepSeek-V4-Pro、百炼、京东云……）在每个内容 chunk 里保留 `reasoning_content: ""` 占位，而不是省略字段。OpenAI Chat→Anthropic SSE 转换器的 reasoning 分支只判断字段是否存在，又与内容分支共享「当前打开块」的状态，于是每个内容 chunk 都先关掉打开的文本块、开一个空 thinking 块、再重开文本块——N 个内容 chunk 变成 2N 个内容块，一半是空 thinking 块，Claude Code 渲染成每个 token 一行、外加几十个空 Thought 块，会话 JSONL 也随之膨胀。空 reasoning 现在在进入分支前就被过滤，与内容分支和非流式转换器已有的守卫一致；两条回归测试钉住占位形态与真实推理两种情况下的块索引、类型与顺序。（[#7227](https://github.com/farion1231/cc-switch/pull/7227)，修复 [#5028](https://github.com/farion1231/cc-switch/issues/5028)、[#4404](https://github.com/farion1231/cc-switch/issues/4404)；取代 [#4869](https://github.com/farion1231/cc-switch/pull/4869)、[#6421](https://github.com/farion1231/cc-switch/pull/6421)、[#6576](https://github.com/farion1231/cc-switch/pull/6576)）

#### Codex 长任务不再在一句进度汇报后停在 Chat 上游

Codex Responses→Chat Completions 转换器在同一模型回合里遇到 commentary 消息紧跟 `function_call` 项时，输出两条连续的 assistant 消息；Chat 上游把只有文本的那条当作完整回合，在预期的工具调用之前就返回 `finish_reason=stop`。待处理的工具调用现在合并进紧邻的、尚无 `tool_calls` 的 assistant 消息，待处理的 reasoning 按段附加以免并行调用重复，其他边界形态（user/tool 边界、上一批工具调用、媒体刷出）仍走新消息路径；合并后没有 reasoning 的调用仍做占位回填。（[#7280](https://github.com/farion1231/cc-switch/pull/7280)，修复 [#6529](https://github.com/farion1231/cc-switch/issues/6529)；取代 [#6530](https://github.com/farion1231/cc-switch/pull/6530)、[#5895](https://github.com/farion1231/cc-switch/pull/5895)；[#5860](https://github.com/farion1231/cc-switch/issues/5860) 同报）

#### Claude Desktop 的模型探针在 Responses 上游下不再失败

Responses API 拒收小于 16 的 `max_output_tokens`，而 Anthropic 客户端会合法地发很小的探针预算——Claude Desktop 的模型可用性探针用 `max_tokens=1`——Anthropic→Responses 转换原样复制这个值，严格的上游返回 400，Claude Desktop 在本地路由下把映射模型报为不可用。1 到 15 在转换时夹到 16；16 及以上、0 与非整数保持透传语义，正常会话请求逐字节不变，Codex OAuth 路径仍在之后剥掉 `max_output_tokens`。（[#7287](https://github.com/farion1231/cc-switch/pull/7287)，修复 [#7103](https://github.com/farion1231/cc-switch/issues/7103)）

#### Codex 路由下的图片生成：贴完整端点、大小写后缀、流式用量

`/images/edits` 路由与 Images/Responses/Compact/Chat 共用的后缀表已随 v3.20.2 发货，本轮补上围绕它们的三处缺口。Base URL 被贴成完整的 `/chat/completions` 或 `/responses` 端点且「完整 URL」开关关闭时，Images 与 Alpha Search 的兄弟端点现在按 Chat 路径已有的容错同样推导，不再把独立请求发到 `…/chat/completions/images/generations`。后缀识别与兄弟改写大小写不敏感（`/v1/Images/Edits/`、`/v1/Responses/Compact/`），并保留原 URL 前缀、百分号编码与查询串。流式 Images 用量从 `image_generation.completed` 事件的顶层 `usage` 解析（跳过不带 usage 的 `partial_image` 事件），再回落到 Chat Completions 流解析器，流式生图不再记 0 token。（[#7177](https://github.com/farion1231/cc-switch/pull/7177)，接续 [#7036](https://github.com/farion1231/cc-switch/pull/7036)）

#### 退出与端口分配不再覆盖每应用的代理设置

正常退出时，代理的恢复路径调用了旧的全局代理配置写入器去清早已退役的 `live_takeover_active` 标志；该写入器读 Claude 行、跑一条没有 WHERE 的 UPDATE，于是每次关机都把 Claude 的 `max_retries` 与三个超时字段抄到 Codex、Gemini、Grok Build 的行上——而这条 UPDATE 根本不带那个标志，这一步除了串写没有任何效果。临时监听端口的路径在每次代理启动时也做同样的事。死掉的写回已删除（live 配置恢复、备份清理与健康重置不变），解析出的临时端口改经只碰共享监听/日志列的全局配置接口持久化；两条回归测试给四个应用各自不同的设置，并断言两条路径都保住它们。（[#7210](https://github.com/farion1231/cc-switch/pull/7210)，修复 [#7204](https://github.com/farion1231/cc-switch/issues/7204)）

#### 统一供应商同步保留子卡的设置与位置

同步统一供应商会重新生成它的 Claude/Codex/Gemini 子供应商。子卡的 `settings_config` 与现有行合并，但 `meta`、`created_at` 与 `sort_index` 取自生成的对象，而统一供应商从 UI 过来时从不带这些——UPDATE 把子卡的用量脚本、通用配置退出、端点自动选择等每应用设置抹成 `{}`、排序索引置 NULL，卡片像被删除重建一样掉到列表底部。存量子卡现在保留这三个字段；名称、Base URL、密钥、模型、网站与备注仍由统一供应商驱动，首次创建仍继承父级的元数据。（[#7212](https://github.com/farion1231/cc-switch/pull/7212)，修复 [#7134](https://github.com/farion1231/cc-switch/issues/7134)）

#### 省略 `model_provider` 的 Codex 卡接管时尊重代理地址

Codex 卡的 TOML 没有 `model_provider` 时，Codex 回落到内置的 `openai` 供应商，而接管把代理地址写成 Codex 根本不读的顶层 `base_url`，请求绕过本地代理直连 `api.openai.com`。缺失的选择器现在视为内置 `openai` 供应商，代理地址写到 `openai_base_url`，既有的 legacy-reroute 迁移再把它变成带 `PROXY_MANAGED` bearer 的 `cc-switch` 自定义供应商表——与其他所有第三方接管同一形状。显式的供应商选择不变。（[#7263](https://github.com/farion1231/cc-switch/pull/7263)，修复 [#6256](https://github.com/farion1231/cc-switch/issues/6256)，关联 [#7217](https://github.com/farion1231/cc-switch/issues/7217)）

#### Codex 用量导入在 Windows 上识别正在增长的 rollout

Codex 在整个会话期间保持 rollout 的追加句柄打开，Windows NTFS 上文件增长时 mtime 不动，纯 mtime 的门永远跳过正在增长的 rollout。观察到的字节长度现在存进已有的 `session_log_sync.last_byte_offset` 列（Codex 行），只有 mtime 与大小都不变时才跳过；解析器手动按换行拆记录，不完整的尾记录下一轮再试、不推进行游标。后续修复把不完整尾巴的字节也算作已观察：此前只把完整消费的记录计入持久化长度，末尾停在半条记录或空白的 rollout（崩溃且未 resume 的会话）永远显得比文件短、每次同步全量重解析——行游标仍停在不完整记录之前，文件一增长就重试，未变的文件按 mtime+size 门跳过。（[#7219](https://github.com/farion1231/cc-switch/pull/7219)，修复 [#6060](https://github.com/farion1231/cc-switch/issues/6060)；另有一条后续提交）

#### 托盘显示托管 Codex 卡所绑 ChatGPT 账号的额度

自 [#6537](https://github.com/farion1231/cc-switch/pull/6537) 起，托盘刻意去掉了绑定托管 ChatGPT 账号的 Codex 官方卡的用量后缀，因为它只有一个由 Codex CLI 当前登录（先 macOS Keychain、后 `auth.json`）喂的全应用订阅缓存，绑定多个账号后无法安全地表示按账号的额度；供应商卡片查的是绑定账号，但结果到不了托盘，有多个 ChatGPT 登录的用户只看到 `Codex · <名称>` 而没有额度。用量缓存新增按账号键的 Codex OAuth 快照表，额度查询写穿——传输错误保留上一份好快照，鉴权/HTTP 失败则替换它，托盘隐藏失效的额度而不是显示过期的——每次写入排定一次托盘刷新。刷新与显示共用一个 `TrayUsageSource` 判定：托管 Codex 卡只读绑定账号的快照（绝不回落到供应商级或 CLI 快照），未保存用量开关时默认开启（与供应商卡片一致），带绑定的固定官方卡也走托管路径。重绑立即切到新账号的快照，旧账号的迟到响应不会覆盖标签。（修复 [#7267](https://github.com/farion1231/cc-switch/issues/7267)）

#### DeepSeek 的 Codex 目录镜像支持视觉的 `deepseek-flash`

内置的 DeepSeek 官方 Codex 目录刷新为厂商当前的 `models.json`（slug `deepseek-flash`、图片输入模态、`supports_image_detail_original`），`deepseek-v4-flash` 退出纯文本确认表：DeepSeek 仍接受这个旧 id 并把它路由到支持视觉的 V4.1 Flash，代理的媒体清洗与生成的 Codex 目录现在对它 fail-open，不再把图片替换成 `[Unsupported Image]`、也不再对 Codex 隐藏图片输入。（[#7286](https://github.com/farion1231/cc-switch/pull/7286)，修复 [#7283](https://github.com/farion1231/cc-switch/issues/7283)）

#### 第三方 Token Plan 的 DeepSeek V4 行显式声明纯文本

官方端点把 `deepseek-v4-flash` 路由到视觉模型后，这个 id 到处 fail-open，但百度千帆与腾讯 Token Plan 仍托管纯文本的 V4 部署——千帆 Coding Plan 文档写明图片输入返回 400，腾讯 2026-09-10 的计划名单只列 V4。它们的 Codex 预设行（flash 与 pro 两族，含 `-0731`/`-0813`/`-202605`/`-202606`）现在显式声明 `inputModalities: ["text"]`，不再依赖注册表；预设测试同时锁定官方 DeepSeek 预设保持不声明（fail-open）。（接续 [#7283](https://github.com/farion1231/cc-switch/issues/7283)）

---

### 升级提醒

#### 本版不含数据库迁移

schema 版本保持 18。Codex 的字节游标复用已有的 `session_log_sync.last_byte_offset` 列。

#### 升级后 Codex rollout 会重新解析一次

Codex 行还没有存储的字节长度，第一轮同步会在所有平台重读每个 rollout（只耗 CPU；已导入的事件按行偏移跳过，不会重复计数）。之后的轮次跳过未变文件。

#### 已被覆盖的每应用代理设置不会自动恢复

[#7210](https://github.com/farion1231/cc-switch/pull/7210) 止住了串写，但无法找回此前关机从 Claude 抄到 Codex、Gemini、Grok Build 的重试/超时值——到代理设置里检查一次，把与你配置不符的改回来。

#### 统一同步从此保留子卡设置

此前同步已经抹掉的设置（用量脚本、通用配置退出、端点自动选择、排序位置）需要重填一次。

#### 没写 `model_provider` 的 Codex 卡接管时改走本地代理

[#7263](https://github.com/farion1231/cc-switch/pull/7263) 之后这类卡不再悄悄直连 `api.openai.com`，与其他第三方接管一致。

#### 预设改动只影响新建的供应商

存量卡片保存的是创建时的快照。本版涉及：Kimi 的两条 Codex 预设——存量 Kimi 卡仍是 `openai_chat`，经路由继续可用；要直连就把卡片的上游格式改为 Responses，或重新导入预设（注意 Kimi 开放平台 Tier 0 密钥限 3 次/分钟，跑不完一个多请求的工具循环）；聚合平台的 Codex 目录；千问AI平台改名与 Qwen 3.8（含 Pi 的 QwenCloud Token Plan 协议切换）；MiniMax M3 默认值；火山豆包的显示名；以及千帆/腾讯 Token Plan 上 DeepSeek 行的纯文本声明（这些预设上的存量卡仍靠遇错剥图重试，或重新导入预设）。

#### Codex catalog 类修复在下一次切换供应商时生效

catalog 文件在切换时重新生成：本版是 DeepSeek 官方目录的 `deepseek-flash` 视觉条目（[#7286](https://github.com/farion1231/cc-switch/pull/7286)）。在 DeepSeek 卡上切走再切回一次即可。

#### 定价

`deepseek-flash` 与 `deepseek-v4-flash-vision-exp` 是新 seed 行，启动时的回填会把这些 id 此前按 $0 记录的历史请求补上价格。`deepseek-v4-flash` / `-0731` / `-pro` 的修复只纠正仍是 seed 高峰档值（0.44/1.32/0.014 与 1.32/3.96/0.044）的行；自定义过的行不动，历史费用_不会_重算。V4 Pro 的调整先于 DeepSeek 2026-09-14 的切换落地，在此之前的 V4 Pro 请求按 Flash 价计费。`deepseek-chat` 与 `deepseek-reasoner` 保持原值。

#### Anthropic 客户端向 Responses 上游探测时 `max_tokens` 1–15 现在发 16

无需配置。

#### Chat 上游的 Codex 卡升级后会有一次前缀缓存未命中

[#7280](https://github.com/farion1231/cc-switch/pull/7280) 合并后的 commentary+工具调用消息让请求字节变了一次；之后形状逐轮稳定。

#### 托管 Codex 卡默认在托盘显示额度

未保存过用量开关时默认显示，与供应商卡片一致；关掉卡片的用量开关即可隐藏。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

本版 22 个提交里有 11 个来自 8 位外部贡献者。

#### 代码贡献

- 感谢 @gongzhenhu：空 `reasoning_content` 占位符的过滤（[#7227](https://github.com/farion1231/cc-switch/pull/7227)，修复 [#5028](https://github.com/farion1231/cc-switch/issues/5028)、[#4404](https://github.com/farion1231/cc-switch/issues/4404)），首次投稿；同一问题 @AdJIa（[#4869](https://github.com/farion1231/cc-switch/pull/4869)）、@U1traTC（[#6421](https://github.com/farion1231/cc-switch/pull/6421)）与 @Hypocrite000（[#6576](https://github.com/farion1231/cc-switch/pull/6576)）更早各自提出过修法。
- 感谢 @fszcd：Codex commentary 与工具调用的合并（[#7280](https://github.com/farion1231/cc-switch/pull/7280)，修复 [#6529](https://github.com/farion1231/cc-switch/issues/6529)），首次投稿；@BigStrongSun 自报该问题并在 [#6530](https://github.com/farion1231/cc-switch/pull/6530) 提交过修法，@xu-xiang 在 [#5895](https://github.com/farion1231/cc-switch/pull/5895) 也尝试过。
- 感谢 @SailingLoong：Claude Desktop 探针的 `max_tokens` 夹到 16（[#7287](https://github.com/farion1231/cc-switch/pull/7287)，修复 [#7103](https://github.com/farion1231/cc-switch/issues/7103)）与 DeepSeek 视觉目录镜像（[#7286](https://github.com/farion1231/cc-switch/pull/7286)，修复 [#7283](https://github.com/farion1231/cc-switch/issues/7283)）；探针夹值这一问题 @John1Tang 更早在 [#7126](https://github.com/farion1231/cc-switch/pull/7126) 也提出过修法。
- 感谢 @Komikawayi：三条修复——退出串写每应用代理设置（[#7210](https://github.com/farion1231/cc-switch/pull/7210)，修复 [#7204](https://github.com/farion1231/cc-switch/issues/7204)）、统一供应商同步保留子卡元数据（[#7212](https://github.com/farion1231/cc-switch/pull/7212)，修复 [#7134](https://github.com/farion1231/cc-switch/issues/7134)）、Codex 缺 `model_provider` 时尊重代理地址（[#7263](https://github.com/farion1231/cc-switch/pull/7263)，修复 [#6256](https://github.com/farion1231/cc-switch/issues/6256)）。
- 感谢 @woniuxiaoshu：Codex 用量的持久化字节游标（[#7219](https://github.com/farion1231/cc-switch/pull/7219)，修复 [#6060](https://github.com/farion1231/cc-switch/issues/6060)），首次投稿；同一问题 @LimiChan-2026（[#6080](https://github.com/farion1231/cc-switch/pull/6080)，同时是 #6060 的报告者）、@woshimaxfive（[#6027](https://github.com/farion1231/cc-switch/pull/6027)，同时在 [#6023](https://github.com/farion1231/cc-switch/issues/6023) 报告了 Windows 下的同一现象）与 @puppnn（[#6246](https://github.com/farion1231/cc-switch/pull/6246)）更早各自提出过修法。
- 感谢 @thisTom：Codex 图片生成的三处 follow-up（[#7177](https://github.com/farion1231/cc-switch/pull/7177)），接续他自己的 [#7036](https://github.com/farion1231/cc-switch/pull/7036)。
- 感谢 @shigzz：千问AI平台改名与 Qwen 3.8 刷新（[#7183](https://github.com/farion1231/cc-switch/pull/7183)），首次投稿。
- 感谢 @jellyjelly814：MiniMax M3 默认值与过期优惠清理（[#7255](https://github.com/farion1231/cc-switch/pull/7255)），自报自修 [#7254](https://github.com/farion1231/cc-switch/issues/7254)，首次投稿；M3 默认值的升级 @octo-patch 更早在 [#3567](https://github.com/farion1231/cc-switch/pull/3567) 提出过，M3 定价与模态在 [#6396](https://github.com/farion1231/cc-switch/pull/6396)。

#### 问题反馈

- 感谢 @Sunshine-SACA 与 @snowing0427 报告空 thinking 块刷屏与内容块碎片化（[#5028](https://github.com/farion1231/cc-switch/issues/5028)、[#4404](https://github.com/farion1231/cc-switch/issues/4404)），以及在 #4404 补充 v3.20.0 上 ModelScope Qwen3-Coder 复现的 @csj-ccc。
- 感谢 @BigStrongSun 与 @aducker2016 报告 Responses→Chat 转换拆分 assistant 回合（[#6529](https://github.com/farion1231/cc-switch/issues/6529)、[#5860](https://github.com/farion1231/cc-switch/issues/5860)）——后者定位到了 DeepSeek 无限复读的同一根因。
- 感谢 @haoyubai212 报告 Claude Desktop 探针在 Responses 上游下 400（[#7103](https://github.com/farion1231/cc-switch/issues/7103)）。
- 感谢 @HEYUESAMA 报告 DeepSeek 图片被替换为 `[Unsupported Image]`、目录声明纯文本（[#7283](https://github.com/farion1231/cc-switch/issues/7283)）。
- 感谢 @Jason-purse 报告重启后 Codex 的 failover 设置被 Claude 的覆盖（[#7204](https://github.com/farion1231/cc-switch/issues/7204)）。
- 感谢 @auqhjjqdo 报告统一供应商同步让用量查询等配置失效（[#7134](https://github.com/farion1231/cc-switch/issues/7134)）。
- 感谢 @pemagic 报告 Codex 直连 `api.openai.com` 绕过本地路由（[#6256](https://github.com/farion1231/cc-switch/issues/6256)），以及 @Tiacoo 在 [#7217](https://github.com/farion1231/cc-switch/issues/7217) 记录同一现象在 Codex 0.153.x 上的表现。
- 感谢 @LimiChan-2026 与 @MoEternal 报告 Windows 上 Codex 用量漏采（[#6060](https://github.com/farion1231/cc-switch/issues/6060)、[#7264](https://github.com/farion1231/cc-switch/issues/7264)）。
- 感谢 @ringzxw 报告绑定多个 ChatGPT 账号时托盘不显示额度（[#7267](https://github.com/farion1231/cc-switch/issues/7267)）。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.20.3-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.20.3-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.20.3-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.20.3-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.20.3-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.20.3-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.3-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.20.2] - 2026-09-07

> 这一版仍以 Codex 为主线，但形态从上一版的「一次重设计」变成「一波兼容性修复」：**Grok 终于能经 xAI 原生 Responses API 在 Codex 路由下跑通**——xAI 拒收的工具 schema、Codex 拒收的整数浮点、多智能体注入的邮箱消息、xAI 不认识的 Codex 角色型号，四道坎逐一拆掉；围绕它的一族「一因一果」修复：Grok OAuth 卡不再被 v3.20.1 的切换闸误拦、接管不再把 Codex 卡在登录屏、GPT-6 走 Codex OAuth 不再报「需要更新 Codex」、Claude Code 在 Codex OAuth 上恢复并行工具调用、内置图片生成走通本地路由、四个 catalog 缺陷（旧版 Codex 拒载、DeepSeek 下 MCP 工具全隐身、视觉型号被判纯文本、Kimi 工具 schema 400）关闭，智谱 GLM 预设改指官方 Responses 端点。用量侧，Codex resume 后统计停摆与代理每轮打断前缀缓存两条硬修复落地。预设阵营新增腾讯云 Token Plan、QwenCloud、AICodeWith 与两家赞助商 9527CODE、SoleAPI，定价表补入七个新模型并做了一轮九月调价。**本版不含数据库迁移。**

### 重点内容：你现在可以

- **在 Codex 里经 xAI 原生 Responses 跑 Grok**（[#6917](https://github.com/farion1231/cc-switch/pull/6917)，修复 [#6815](https://github.com/farion1231/cc-switch/issues/6815)）：xAI 拒收的 Codex Desktop 工具 schema 被折叠、Grok 回传的整数浮点被改写、多智能体子任务的 `agent_message` 被翻译成普通消息、`gpt-5.6-sol` 一类角色型号被映射到你配置的 Grok 模型——子智能体不再 422，工具调用不再被拒。
- **正常切换 Grok OAuth 卡、正常接管**：v3.20.1 的无密钥安全闸误拦了代理注入令牌的 OAuth 卡；接管在直接切换删除 `auth.json` 之后不再把 Codex 困在登录屏。
- **用 GPT-6 走 Codex OAuth 接管**（[#7132](https://github.com/farion1231/cc-switch/pull/7132)）：自报的 Codex 客户端版本升到 0.153.4，不再被 ChatGPT 后端以「需要更新 Codex」拒绝。
- **让 Claude Code 在 Codex OAuth 上并行调用工具**（[#7024](https://github.com/farion1231/cc-switch/pull/7024)，修复 [#5719](https://github.com/farion1231/cc-switch/issues/5719)）：`parallel_tool_calls` 默认改为 true，每轮不再只允许一个工具调用。
- **在 Codex 路由下使用内置图片生成与编辑**（[#7036](https://github.com/farion1231/cc-switch/pull/7036)，修复 [#5429](https://github.com/farion1231/cc-switch/issues/5429)、[#6745](https://github.com/farion1231/cc-switch/issues/6745)）：`/images/generations` 与 `/images/edits` 两条路由经本地代理透传，用量按 token 记账。
- **在 DeepSeek 原生预设下看到 MCP 工具**（[#6653](https://github.com/farion1231/cc-switch/pull/6653)，修复 [#6647](https://github.com/farion1231/cc-switch/issues/6647)）：catalog 不再声明 DeepSeek 不支持的 `tool_search`，MCP 工具直接列出。
- **Codex 桌面端经本地代理接 Kimi/Moonshot 不再必现 400**（[#6863](https://github.com/farion1231/cc-switch/pull/6863)，修复 [#6867](https://github.com/farion1231/cc-switch/issues/6867)）：带兄弟关键字的 `$ref` 只对 Moonshot 域名改写成 `allOf`，其他供应商的 schema 逐字节不变。
- **让智谱 GLM 在 Codex 直连**（#6957，修复 [#6944](https://github.com/farion1231/cc-switch/issues/6944)）：预设改指官方 Responses 端点 `/api/v1`、默认 glm-5.3，存量卡需重新导入。
- **resume 之后用量继续累计**（[#6905](https://github.com/farion1231/cc-switch/pull/6905)，修复 [#6904](https://github.com/farion1231/cc-switch/issues/6904)）：回退过的线程再 resume 时写入的双 UUID rollout 文件不再被永久搁置，积压用量自动回填到原日期。
- **在 OpenAI 格式上游重新命中前缀缓存**（[#6941](https://github.com/farion1231/cc-switch/pull/6941)，修复 [#6789](https://github.com/farion1231/cc-switch/issues/6789)）：Claude Code 每轮注入的中途 system 消息不再被合并到对话开头，DeepSeek、GLM、Kimi 一类端点的缓存命中率不再从 99% 掉到 20%。
- **一键添加新供应商**：腾讯云 Token Plan（六应用，[#7011](https://github.com/farion1231/cc-switch/pull/7011)）、QwenCloud（七应用，[#6214](https://github.com/farion1231/cc-switch/issues/6214)）、AICodeWith（八应用）、赞助商 9527CODE 与 SoleAPI（九应用）；Pi 补齐腾讯 TokenHub / Token Plan（[#7159](https://github.com/farion1231/cc-switch/pull/7159)）与 PPIO（[#6870](https://github.com/farion1231/cc-switch/pull/6870)）。
- **看到 Fable 5.1 / Mythos 5.1、GPT-6 Astra、GLM-5.3、Gemini 3.8 Flash 的真实成本**：此前这些请求按 $0 记账；Sonnet 5 按 Anthropic 转正口径改回 $2/$10。
- **再次看到 Hermes 的升级按钮**：最新版本改读 GitHub Releases，不再永远停在 PyPI 的 0.19.0。

---

### 使用攻略

- **[添加供应商](/zh/docs?section=providers&item=add)**：新增预设的导入入口，以及「预设改动只影响新建供应商」的含义。
- **[请求路由](/zh/docs?section=proxy&item=routing)**：Grok 经 xAI 原生 Responses、Codex 图片端点透传都走这条路径。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：定价表回填与 resume 积压用量的记账口径。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

v3.20.1 之后的开发依旧由 Codex 领衔，但这一次是一波兼容性修复而不是一次重设计。最长的一条线是 Grok：xAI 的原生 Responses API 在几处与 Codex 的假设相左——它在采样前就拒收 Codex Desktop 的工具 schema、Grok 回传的 JSON 整数带小数点而 Codex 的解析器拒收、Codex 多智能体模式注入的 `agent_message` 邮箱项 xAI 无法反序列化、Codex 自己的角色型号（如 `gpt-5.6-sol`）xAI 直接 404。本版把这四道坎在同一个原生 Responses 闸门后逐一拆掉，Grok 终于能在 Codex 路由下完整工作，包括子智能体。

围绕它是一族「一因一果」的修复：v3.20.1 引入的无密钥安全闸误拦了代理注入令牌的 Grok OAuth 卡；直接切换删掉 `auth.json` 之后再开接管，Codex 会被过时的 `requires_openai_auth = true` 困在登录屏；GPT-6 走 Codex OAuth 接管被后端以客户端版本过旧拒绝；Claude Code 在 Codex OAuth 上被强制串行调用工具；内置图片生成在本地路由下 404；四个 catalog 缺陷——旧版 Codex 拒载 catalog、DeepSeek 预设下 MCP 工具全部隐身、DeepSeek 视觉型号被判纯文本、Kimi 工具 schema 必现 400——各自关闭；智谱 GLM 预设从 Chat 端点改指官方 Responses 端点。用量侧两条硬修复：Codex resume 之后统计静默停摆，以及代理把 Claude Code 每轮注入的中途 system 消息合并到开头、打断上游前缀缓存。

预设库新增腾讯云 Token Plan、QwenCloud、AICodeWith 与赞助商 9527CODE、SoleAPI，Pi 补齐腾讯与 PPIO；定价表补入七个新模型行并按各厂商九月官方价页做了一轮调价。本版不改数据库 schema。

**发布日期**：2026-09-07

**更新规模**：52 commits | 71 files changed | +10,483 / -573 lines

---

### 新功能

#### 新增预设

腾讯云 Token Plan（六产品 × 六应用，[#7011](https://github.com/farion1231/cc-switch/pull/7011)）、QwenCloud（三计划 × 七应用，[#6214](https://github.com/farion1231/cc-switch/issues/6214)）、AICodeWith（八应用）与两家赞助商 9527CODE、SoleAPI（九应用）加入预设库；Pi 补齐腾讯 TokenHub / Token Plan（[#7159](https://github.com/farion1231/cc-switch/pull/7159)）与 PPIO（[#6870](https://github.com/farion1231/cc-switch/pull/6870)）。存量供应商不受影响；需要重新导入的情形见升级提醒。

#### 七个新模型的定价行

Claude Fable 5.1 与 Mythos 5.1：$10/$50 每百万，缓存读 $0.25、缓存写 $12.50（[#7051](https://github.com/farion1231/cc-switch/pull/7051)，修复 [#7050](https://github.com/farion1231/cc-switch/issues/7050)）——此前没有行，这些请求一律按 $0 入账，因为前缀规则只找更长的带日期 id、无法回落到 `claude-fable-5`；GLM-5.3：$1.40/$4.40，缓存读 $0.26，与 Z.ai 官方价一致（[#6591](https://github.com/farion1231/cc-switch/pull/6591)）；GLM-5.3 Flash：$0.15/$0.50，缓存读 $0.03（[#7163](https://github.com/farion1231/cc-switch/pull/7163)）；GPT-6 Astra：$10/$50，缓存读 $1、缓存写 $12.50，low/medium/high/xhigh 后缀回落到基础行（[#7162](https://github.com/farion1231/cc-switch/pull/7162)）；Gemini 3.8 Flash：$0.75/$3.75，缓存读 $0.075，无缓存写费（[#7164](https://github.com/farion1231/cc-switch/pull/7164)）；Qwen3.8 Flash：$0.15/$0.47，1M 窗口内不分档，缓存读/写 $0.016/$0.20。全部只是 seed 行、不改 schema；存量安装下次启动即拿到，启动时的成本回填会把这些 id 此前按 $0 记录的历史行补上价格。

---

### 变更

#### 2026 年 9 月定价刷新

Sonnet 5 改回 $2/$10——Anthropic 价页现已注明介绍价即标准价、9 月 1 日涨到 $3/$15 的计划不再执行——并带一条守卫修复：仍是 seed 值 3/15/0.30/3.75 的安装被纠正，用户自定义过的行不动（[#7051](https://github.com/farion1231/cc-switch/pull/7051)）。GPT-5.6 Sol、裸名 `gpt-5.6` 及其五个档位后缀行同步从 $5/$30（缓存读 $0.50、写 $6.25）降到促销价 $4/$20（缓存读 $0.40、写 $5），至少持续到 2026-11-21。Gemini 3.6 Flash 从 $1.50/$7.50/$0.15 降到与 3.8 Flash 相同的介绍价 $0.75/$3.75/$0.075，至 2026-12-31。MiniMax M2、M2.1、M2.5 统一为官方按量价 $0.30/$1.20，缓存读 $0.03、缓存写 $0.375——后者此前记为零。每项调价都是 seed 加一条按旧值守卫的修复条目，追加在既有链条之后，老数据库会逐级经过中间价位。

---

### 修复

#### Grok 经 xAI 原生 Responses API 在 Codex 路由下跑通

一组贡献者提交关闭了原生 Responses 通往 xAI 路径上四个互相独立的故障。xAI 在采样前就拒收 Codex Desktop 的内置工具 schema，于是请求路径上折叠根级 `oneOf`/`anyOf` 函数参数（[#6815](https://github.com/farion1231/cc-switch/issues/6815)），各分支的 required 取交集而不是并集，压平后的 `oneOf` 不会强求所选分支没有的字段。Grok 回传的 JSON 整数带小数点，Codex 的解析器拒收为整数，于是已完成 `function_call` 参数里的整数浮点被改写（恰好 2^64 现在直接拒绝而不是静默改写差一）。Codex 多智能体模式注入的 `agent_message` 邮箱项 xAI 无法反序列化，每个子任务在任何工具运行前就 422，于是这些项被改写成普通 user 消息、加密内容压平为文本。xAI 对 Codex 的角色型号（如 `gpt-5.6-sol`）直接 404，于是未知的请求模型被映射到供应商配置的模型（catalog 里的 `grok-4.5` 一类与任何 `grok` 前缀 id 原样放行），且映射先于清洗执行，落到 grok-4.5 上的子智能体也会被剥掉不支持的采样字段。全部逻辑收在一个原生 Responses 闸门后的独立模块里，便于在上游覆盖同样场景之前 rebase 或 cherry-pick。grok-4.5 的 xAI 预设现在声明 low/medium/high/xhigh：2026-08-30 实测该端点接受这四档、对 `max` 报 HTTP 400，而 Codex 不会把目录外的档位夹回范围。（[#6917](https://github.com/farion1231/cc-switch/pull/6917)）

#### 切换到 Grok OAuth 的 Codex 卡不再被拒绝

v3.20.1 的 config-only 切换重构把无密钥安全闸推广到所有写入路径，误伤了代理托管的 OAuth 卡（xAI Grok OAuth）：它们本来就无密钥——本地代理逐请求注入真实令牌——但预设快照继承了 0.149 之前模板的 `requires_openai_auth = true`，安全闸把它当作「会回落到官方登录」而拒绝切换。修的是快照而不是给闸门开例外：对代理注入的 OAuth 供应商（xAI OAuth 与 GitHub Copilot；Codex OAuth 刻意排除，官方登录*就是*它的凭据）在活跃自定义表上把该标志强制为 `false`，挂在共享的有效供应商构建器里，预检、普通写入与代理备份/接管投影看到同一形状，Codex 0.149 无需读 `auth.json` 即判定为未鉴权。预设源头现在就输出 `false`，存量卡在下一次切换时自愈。

#### 接管不再把 Codex 困在登录屏

「非接管切换时保留官方登录」关闭（默认）时，直接切换到第三方供应商会删除 `~/.codex/auth.json`；此后再开启代理接管，`config.toml` 从存量卡重建，而卡上仍带 0.149 之前的 `requires_openai_auth = true`，于是 Codex ≥ 0.149 即使已有代理占位 bearer token 也停在登录屏——接管中执行 `codex logout` 后热切换也踩同一个坑。接管写入器现在按 Codex 自己会观察到的登录状态戳记活跃自定义表的标志，与直接切换的计划对齐：先按 Codex 的规则解析鉴权模式（显式 `auth_mode` 优先，其次个人访问令牌、Bedrock API 密钥、Bedrock 访问密钥、`OPENAI_API_KEY`、ChatGPT）再核对凭据，紧邻过期 API 密钥的 Bedrock 凭据永远不会被抬举为 OpenAI 登录；先判定凭据存储再碰 `auth.json`——keyring 与 auto 存储无法从磁盘判定、保留卡上原值，ephemeral 存储一律视为未登录，只有 file 存储才读文件，文件缺失、不可读或损坏都视为未登录且不再让接管写入失败。代理注入的 OAuth 卡无论磁盘上是什么都保持中和后的 `false`；官方透传与托管官方分支不动。

#### 重复的托管 ChatGPT 账号会被拒绝

普通托管账号登录若 ChatGPT workspace _与_ 稳定用户身份（id_token 的 subject）同时匹配已有账号，会以本地化提示拒绝而不是新建第二行。检查在存储锁内执行，并发完成的登录无法漏进重复；刷新锁现在只在定向重鉴权时获取，被拒的添加不会留下锁条目。同一 workspace 的不同用户仍可并存。（[#7061](https://github.com/farion1231/cc-switch/pull/7061)）

#### GPT-6 走 Codex OAuth 接管不再被拒为「需要更新 Codex」

Claude 转 Codex OAuth 路由上的 `gpt-6-astra` 请求自报 Codex 0.144.1，低于该模型 0.153.0 的最低客户端版本，ChatGPT 后端回 HTTP 400。自报版本升为 0.153.4，originator 与版本常量在生成与模型发现之间共享——后者此前发的是 cc-switch 自己的包版本与 originator。（[#7132](https://github.com/farion1231/cc-switch/pull/7132)，关联 [#7129](https://github.com/farion1231/cc-switch/issues/7129)）

#### Claude Code 在 Codex OAuth 上恢复并行工具调用

来自 Anthropic 的请求没有显式给值时，Codex OAuth 请求把 `parallel_tool_calls` 默认为 false，迫使 Claude Code 每轮只能调用一个工具。默认改为 true（与 codex-rs 一致），Anthropic 的 `tool_choice.disable_parallel_tool_use` 映射为 Responses 侧的反值，显式串行仍被保留。接力自 [#5722](https://github.com/farion1231/cc-switch/pull/5722)。（[#7024](https://github.com/farion1231/cc-switch/pull/7024)，修复 [#5719](https://github.com/farion1231/cc-switch/issues/5719)）

#### Codex 内置图片生成在路由下可用

Codex 的 ImageGen 工具调用旧版 OpenAI Images API，而本地代理只注册了 Responses、Chat Completions、Compact 与 Alpha Search 路由，`/v1/images/generations` 返回空 404。generations 的别名（裸路径、`/v1`、`/v1/v1`、`/codex/v1`）现在作为与 Alpha Search 共用的 Codex 独立透传转发，Alpha Search 的完整 URL 改写被泛化为从完整的 Responses/Compact/Chat URL 推导兄弟 Images URL（已有 Images URL 原样保留，不透明的完整 URL 关闭失败），响应里的输入/输出 token 经 Codex 用量解析器记账。后续一笔补上 `/images/edits`——ImageGen 一旦引用已有图片（显式路径或最近生成的 N 张）就切换到它，此前仍打到空路由；两条路由共享一张后缀表，把任一条配成完整 URL 的供应商都能推导出另一条。（[#7036](https://github.com/farion1231/cc-switch/pull/7036)，修复 [#5429](https://github.com/farion1231/cc-switch/issues/5429)、[#6745](https://github.com/farion1231/cc-switch/issues/6745)）

#### 旧版 Codex 重新能加载 catalog

Codex 0.144.5 到 0.148.0-alpha.15 把 `supports_parallel_tool_calls` 声明为 catalog 必填字段，而上游 2026-08-14 已把它从模型信息里删除——新版刷新的 `models_cache.json` 没有该字段，从它克隆出的 ProxyChat catalog 被同机的旧版 Codex 以「missing field」拒载。该字段加入必填回填清单、从内置 gpt-5.5 模板取值（true）；已有值绝不覆盖，新版对多余键视而不见。用真实二进制验证：旧 catalog 被 0.147.0 与 0.148.0-alpha.15 拒绝，新 catalog 在两者与 0.148.0 上都能加载。（[#6666](https://github.com/farion1231/cc-switch/pull/6666)，修复 [#6661](https://github.com/farion1231/cc-switch/issues/6661)、[#6709](https://github.com/farion1231/cc-switch/issues/6709)）

#### DeepSeek 原生预设下 MCP 工具重新可见

内置的官方 catalog 为 deepseek-v4-pro 与 deepseek-v4-flash 声明了 `supports_search_tool = true`，而 Codex 用这个标志决定是否把 MCP 工具延迟到 `tool_search` 之后——DeepSeek 的 Responses API 根本不提供 `tool_search`，于是所有 MCP 工具被藏起来、一个都调不到。两个模型现在声明 false，Codex 直接列出 MCP 工具；托管 web search 由供应商能力门控而不是这个标志，不受影响，DeepSeek 服务端的联网搜索也照常工作。（[#6653](https://github.com/farion1231/cc-switch/pull/6653)，修复 [#6647](https://github.com/farion1231/cc-switch/issues/6647)）

#### DeepSeek 镜像 catalog 里的视觉型号不再被判纯文本

内置 DeepSeek catalog 里没有的型号会克隆旗舰条目、继承它的纯文本输入模态，`deepseek-v4-flash-vision-exp` 一类视觉型号因此失去图片输入。未匹配的型号现在与非厂商路径一样经注册表解析模态、失败即放行；用户显式设置的模态仍优先，匹配到的型号逐字保留厂商声明。另外 `glm-5.3` 加入已确认纯文本清单，其 `[1M]` 变体被识别、`glm-5.3v` 不受波及（[#6851](https://github.com/farion1231/cc-switch/pull/6851)）。（[#6750](https://github.com/farion1231/cc-switch/pull/6750)，修复 [#6725](https://github.com/farion1231/cc-switch/issues/6725)）

#### Codex 桌面端经本地代理接 Kimi/Moonshot 不再因工具 schema 必现 400

Moonshot 的 Chat Completions 校验器（`api.moonshot.cn`、`api.moonshot.ai` 与 Kimi For Coding 端点 `api.kimi.com`）拒收带兄弟关键字的 `$ref`，而 Codex Desktop 的内置工具 schema 正是这种形状——经本地代理路由到 Kimi 的每一轮桌面请求都失败。解析出的上游域名是 Moonshot/Kimi 时，Responses 转 Chat 之后每个带兄弟键的 `$ref` 被移入 `allOf`、兄弟键留在原位；遍历只进入 schema 值的关键字，改写幂等。其他供应商的工具 schema 逐字节不变，Codex 转 Anthropic 路径不动——Moonshot 的 Anthropic 兼容端点接受原始形状。（[#6863](https://github.com/farion1231/cc-switch/pull/6863)，修复 [#6867](https://github.com/farion1231/cc-switch/issues/6867)）

#### 智谱 GLM 的 Codex 预设改指官方 Responses 端点

智谱每个站点文档写明三个 Base URL——Anthropic `/api/anthropic`、Chat `/api/coding/paas/v4`、Responses `/api/v1`——并警告用错端点无法消耗 Coding Plan 额度；Codex 直连说的是 Responses，而 400 `unknown variant custom` 正来自 Chat 端点那个严格的旧网关。「Zhipu GLM」与「Zhipu GLM (en)」预设改为 `/api/v1` 上的原生 Responses（shell 命令式编辑、不发 freeform apply_patch），并镜像官方模型列表：glm-5.3（1M 窗口，low/high/max，默认 max），国内站另有 glm-5-turbo；glm-5.2 与 `none` 档被删。一条域名回退让「保存时还是 Chat 格式、但 Base URL 已是原生 Responses」的行无需重存即拿到 Responses catalog（Chat 端点路径排除在外）；厂商域名按 DNS 标签边界匹配，`z.ai` 不再误捕 `xyz.ai`；`bigmodel.cn`、`z.ai` 与 `glm` 前缀加入 Codex 托管 web search 的拒绝清单。（#6957，修复 [#6944](https://github.com/farion1231/cc-switch/issues/6944)）

#### Codex resume 之后用量不再停摆

线程被回退（revert）时，Codex 会新建一个带两个 UUID 的替换 rollout 文件（`rollout-<ts>-<threadId>_<rolloutId>.jsonl`），此后该线程的每次 resume 都追加到它；文件的根元数据保留原线程 id，而导入器的一致性校验只拿它对比文件名末尾的 UUID——这类文件被永久搁置，用户 resume 该线程起用量就静默停止累计（现场复现：152 条未导入的 token 计数事件，搁置警告每 60 秒一轮重复）。校验现在也接受与双段文件名前置 UUID 匹配的元数据 id；单 UUID 文件名维持严格校验，从未回退过的普通会话从来不受影响。这类文件存入的会话 id 改为前置的逻辑线程 id——会话列表以它为键——而不是末尾的 rollout id；末尾 id 继续充当 request id 前缀，避免同一线程多个分段的去重键碰撞。（[#6905](https://github.com/farion1231/cc-switch/pull/6905)，修复 [#6904](https://github.com/farion1231/cc-switch/issues/6904)）

#### 前缀缓存不再每轮被打断

Anthropic 转 OpenAI 的转换把所有 system 消息合并到对话开头，而 Claude Code 每轮都把 `<total_tokens>` 元数据作为一条中途 system 消息注入——合并让前缀每轮都变，上游的 radix 前缀缓存形同虚设。顶层 system 块仍合并为一条开头的 system 消息（跨轮字节稳定），消息列表里的 system 消息现在留在原位、不合并不重排。报告者在 DeepSeek、GLM、Kimi 一类 OpenAI 格式端点上实测，命中率曾因此从 99% 掉到 20%。（[#6941](https://github.com/farion1231/cc-switch/pull/6941)，修复 [#6789](https://github.com/farion1231/cc-switch/issues/6789)）

#### Hermes「最新版本」改读 GitHub Releases

工具面板此前问的是 PyPI，而上游 0.19.0（2026-07-20）之后就停止在那里发布、只走 GitHub Releases——用户看到的「最新 0.19.0」永远不变、常常低于已装版本，升级按钮从不出现。PyPI 从来不是 cc-switch 安装或升级 Hermes 的渠道（官方安装脚本与 `hermes update` 都走 git），探测现在先查 GitHub Releases，仅在 GitHub 不可达或限流时回退 PyPI。语义化版本从发布名（`Hermes Agent v0.21.0 (v2026.8.31)`）解析，因为 tag 是日历版本；两条路径都拒绝日历数字，`2026.8.31` 永远不会被报成一个永久的「有更新」；本地版本已领先时隐藏 PyPI 回退值；两个探测都加 15 秒超时，不再沿用共享客户端的 600 秒——那曾在 `api.github.com` 挂起时卡住 Hermes 卡片与刷新/全部升级按钮。（关联 [#6475](https://github.com/farion1231/cc-switch/issues/6475)、[#6618](https://github.com/farion1231/cc-switch/issues/6618)、[#7033](https://github.com/farion1231/cc-switch/issues/7033)；取代 [#6621](https://github.com/farion1231/cc-switch/pull/6621)）

#### 接管模式下 Claude Code 的模型菜单出现 Opus 5 与 Sonnet 5

接管写给 Claude Code 的稳定角色别名从 `claude-opus-4-8`/`claude-sonnet-4-6` 换成 `claude-opus-5`/`claude-sonnet-5`，与早已迁移的 Claude Desktop 默认路由和预设默认值对齐。`opus-5` 加入自适应思考分类器，在模型映射之前按客户端别名运行的 Bedrock 思考优化器继续发自适应思考而不是已被移除的 `budget_tokens`。路由不受影响——代理按角色关键字映射客户端别名——别名在代理下次启动时自动改写。（[#5882](https://github.com/farion1231/cc-switch/pull/5882)，修复 [#5876](https://github.com/farion1231/cc-switch/issues/5876)）

#### PPIO、JieKou 与 Novita 的 Claude 预设能「获取模型」了

三家都在一个路径下提供 Anthropic 兼容 API、却把 OpenAI 兼容的模型列表挂在 `/openai/v1`，从 Base URL 推导的每个候选都 404，模型发现从未成功过。三张预设现在各钉一条显式的模型列表地址，表单在获取时按卡片的 Base URL 反查取用——仍在预设默认地址上的存量卡无需任何改动即生效；JieKou 一条把错误行为锁死的测试被删除。（[#6870](https://github.com/farion1231/cc-switch/pull/6870) 及后续）

#### 杂项修复

- **Claude 会话列表不再出现幽灵「journal」会话**：Claude Code 的 workflow 功能把 `journal.jsonl` 写进会话目录，扫描器只排除了 `agent-*` 文件，每个 journal 都被解析成一条标题为「journal」的空会话。（[#6043](https://github.com/farion1231/cc-switch/pull/6043)，修复 [#6042](https://github.com/farion1231/cc-switch/issues/6042)）
- **检查更新失败时显示真实原因**：更新插件以纯字符串拒绝，`instanceof Error` 判断永远不成立，真正的失败原因（网络错误、限流、清单畸形）被通用兜底文案替换、还停在一个无人读取的状态里；恢复出的信息现在直达失败提示。（[#6482](https://github.com/farion1231/cc-switch/pull/6482)）
- **代理地址脱敏不再因多字节字符崩溃**：代理 URL 解析失败时的回退分支在第 20 字节硬切，多字节 UTF-8 字符跨过该偏移就 panic——往全局代理地址里粘一段中文即可触发；切点现在对齐字符边界。（[#6908](https://github.com/farion1231/cc-switch/pull/6908)）
- **Pi 的重复键错误与折叠标签显示文案而不是原始 key**：Pi 后端的重复键错误映射到的翻译键在四种语言里都不存在，思考映射折叠按钮的无障碍标签同样缺失；两者补齐 zh/en/ja/zh-TW 并由语言覆盖测试锁定。（[#6768](https://github.com/farion1231/cc-switch/pull/6768)）
- **屏幕阅读器能读出纯图标控件的名称**：仅图标的返回按钮、顶栏本地路由开关、项目切换弹层、Claude JSON 编辑器与已有 Skills 的导入复选框现在都带程序化名称，尽量复用既有文案，另加两条短标签。（[#7049](https://github.com/farion1231/cc-switch/pull/7049)，修复 [#7048](https://github.com/farion1231/cc-switch/issues/7048)）
- **用量趋势图 Token 轴改用本地化紧凑格式**：刻度此前固定为「数值/1000 加 k」，大数据日显示成 `1500k`；现在按语言环境的紧凑记法（`1.5M`）显示，轴宽相应调整。（[#7016](https://github.com/farion1231/cc-switch/pull/7016)）
- **定价来源下拉框放得下本地化文案**：用量成本设置表里的定价模型来源选择器只留约 70 px 给标签，英文与日文需要约 107 px；已加宽并与相邻输入框对齐高度。（[#6980](https://github.com/farion1231/cc-switch/pull/6980)）

---

### 升级提醒

#### 本版不含数据库迁移

schema 版本保持 18，不产生迁移备份。

#### 预设改动只影响新建的供应商

存量卡片保存的是创建时的快照。本版涉及：智谱 GLM 预设（存量智谱 Codex 卡仍指向 Chat 端点、直连依旧失败——重新导入预设即可拿到 `/api/v1`）、腾讯 Pi 预设的思考控制（重新导入才有真正生效的「off」与修正后的 Kimi 档位）、grok-4.5 的 xhigh 档、以及腾讯预设里 `minimax-m2.5` 的移除。PPIO、JieKou 与 Novita 的模型列表地址是例外：表单按卡片的 Base URL 反查预设，仍在默认地址上的存量卡无需改动。

#### Codex catalog 类修复在下一次切换供应商时生效

catalog 文件在切换时重新生成：DeepSeek 的 MCP 可见性（[#6653](https://github.com/farion1231/cc-switch/pull/6653)）、`supports_parallel_tool_calls` 回填（[#6666](https://github.com/farion1231/cc-switch/pull/6666)）、视觉模态（[#6750](https://github.com/farion1231/cc-switch/pull/6750)）与 glm-5.3 纯文本条目（[#6851](https://github.com/farion1231/cc-switch/pull/6851)）都属此类。在受影响的卡上切走再切回一次即可。

#### Codex OAuth 接管现在自报 Codex 0.153.4

无需配置。若你绕过 cc-switch 直接使用 Codex CLI，GPT-6 需要你本机的 Codex ≥ 0.153.0。

#### 认证中心里已存在的 ChatGPT 账号不能再重复添加

同一用户、同一 workspace 再次添加会被拒绝，请改用该账号行上的「重新登录」。同一 workspace 的不同用户仍可并存。

#### Grok OAuth 卡在下一次切换时自愈

`requires_openai_auth` 标志会被回填为 `false`，无需重新添加。

#### 接管写入时 `requires_openai_auth` 按 Codex 的凭据存储覆盖

活跃第三方表上的该标志现在在每次接管写入时按 Codex 会观察到的登录状态覆盖：file 存储（默认）跟随 `auth.json` 是否持有官方登录；ephemeral 存储下 Codex 每次启动都是未登录，标志写为 `false`；keyring 与 auto 存储无法从磁盘读出登录状态，卡上原值保持不动。

#### 被 resume 停摆的用量会在下一次扫描时补入

补入的条目按实际发生日期入账，那几天的看板总数可能跳升。回退过的线程从现在起会话 id 记录正确；此前按 rollout id 写入的行不做改写。

#### 定价

Sonnet 5 的守卫只纠正仍是 seed 值 3/15/0.30/3.75 的行；自定义过的 Sonnet 5 行不动，历史 Sonnet 5 费用*不会*重算——费用在记录时冻结，回填只补按 $0 记录的行（Fable 5.1、GLM-5.3、GLM-5.3 Flash、GPT-6 Astra 与 Gemini 3.8 Flash 的历史因此*会*被补价）。MiniMax M2 系列新增此前为零的缓存写价格，这部分费用往后会上升。GPT-5.6 的促销价（至少到 2026-11-21）与 Gemini 3.6/3.8 Flash 的介绍价（到 2026-12-31，之后 $1.50/$7.50/$0.15）都有到期日，而定价表表达不了日期，后续版本会重新 seed。

#### 经 Codex 路由的图片生成按 token 计数、暂无内置定价

图片模型还没有定价行，在补上之前其费用显示为 $0。

#### Hermes 版本探测降级时显示「未知」

GitHub 不可达且 PyPI 回退值低于你已安装的版本时，显示「未知」而不是误导性的「最新 0.19.0」。

#### 中途 system 消息现在原位转发

发往 OpenAI 格式上游的中途 system 消息不再被合并到开头，这正是前缀缓存命中恢复的原因，也与 Claude Code 原生发送的形状一致。两点连带影响：升级后第一轮请求的前缀字节会变化，缓存一次性重冷后即恢复；而要求 system 消息必须全部位于开头的严格后端（[#1881](https://github.com/farion1231/cc-switch/issues/1881) 里 Nvidia、Qwen 一类端点，报 `System message must be at the beginning`）在中途 system 消息出现时会重新 400——原来的合并逻辑正是为它们引入的，前缀稳定与严格后端校验在同一个全局行为里无法兼得。如果你的上游属于后者，请在 issue 里反馈。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

本版 52 个提交里有 36 个来自 26 位外部贡献者。

#### 代码贡献

- 感谢 @loocor：Grok 经 xAI 原生 Responses 的整条主线（[#6917](https://github.com/farion1231/cc-switch/pull/6917)）——工具 schema 折叠与整数浮点改写、`agent_message` 邮箱项改写、子智能体未知型号映射、闸门收敛与 CI 清理，六个提交。
- 感谢 @szupzj18：三条 Codex catalog 修复——DeepSeek 的 MCP 可见性（[#6653](https://github.com/farion1231/cc-switch/pull/6653)）、`supports_parallel_tool_calls` 回填（[#6666](https://github.com/farion1231/cc-switch/pull/6666)）与未知型号的输入模态（[#6750](https://github.com/farion1231/cc-switch/pull/6750)）；Moonshot `$ref` 兄弟键的修法他也更早在 [#6627](https://github.com/farion1231/cc-switch/pull/6627) 尝试过。
- 感谢 @yovinchen：GPT-6 Astra、GLM-5.3 Flash 与 Gemini 3.8 Flash 三条定价（[#7162](https://github.com/farion1231/cc-switch/pull/7162)、[#7163](https://github.com/farion1231/cc-switch/pull/7163)、[#7164](https://github.com/farion1231/cc-switch/pull/7164)）。
- 感谢 @thisTom：Codex 图片生成端点透传（[#7036](https://github.com/farion1231/cc-switch/pull/7036)）与用量趋势图的紧凑轴标签（[#7016](https://github.com/farion1231/cc-switch/pull/7016)）；同一透传 @Komikawayi 更早在 [#5484](https://github.com/farion1231/cc-switch/pull/5484) 提出过修法。
- 感谢 @zmq1121：腾讯云 Token Plan 六产品×六应用的预设（[#7011](https://github.com/farion1231/cc-switch/pull/7011)），端点与思考开关全部真实密钥实测。
- 感谢 @2691176649-cloud：Pi 的腾讯 TokenHub / Token Plan 八条预设与思考控制声明（[#7159](https://github.com/farion1231/cc-switch/pull/7159)）。
- 感谢 @SaladDay：重复托管账号的拒绝（[#7061](https://github.com/farion1231/cc-switch/pull/7061)），拆自他自己报告的 [#7055](https://github.com/farion1231/cc-switch/issues/7055)。
- 感谢 @RemindZ：Codex OAuth 客户端身份对齐 GPT-6（[#7132](https://github.com/farion1231/cc-switch/pull/7132)），首次投稿。
- 感谢 @liqimore 与 @li-keli：Codex OAuth 并行工具调用（[#7024](https://github.com/farion1231/cc-switch/pull/7024)，接力自 [#5722](https://github.com/farion1231/cc-switch/pull/5722)；@li-keli 同时是 [#5719](https://github.com/farion1231/cc-switch/issues/5719) 的报告者）。
- 感谢 @czhmartinez：Moonshot/Kimi 的 `$ref` 兄弟键改写（[#6863](https://github.com/farion1231/cc-switch/pull/6863)）；同一问题 @jacker-son（[#5125](https://github.com/farion1231/cc-switch/pull/5125)）与 loulanyue（#6869）也各自提出过修法。
- 感谢 loulanyue：智谱 GLM 预设改指官方 Responses 端点（#6957）。
- 感谢 @htyvista：中途 system 消息原位保留、前缀缓存修复（[#6941](https://github.com/farion1231/cc-switch/pull/6941)，修复 [#6789](https://github.com/farion1231/cc-switch/issues/6789)）。
- 感谢 @3351163616：Codex resume 后用量停摆的修复（[#6905](https://github.com/farion1231/cc-switch/pull/6905)），自报自修 [#6904](https://github.com/farion1231/cc-switch/issues/6904)。
- 感谢 @Eureka0w0v0：Fable 5.1 / Mythos 5.1 定价与 Sonnet 5 改回标准价（[#7051](https://github.com/farion1231/cc-switch/pull/7051)），自报自修 [#7050](https://github.com/farion1231/cc-switch/issues/7050)，首次投稿。
- 感谢 @nightcityblade：接管别名升级到 Opus 5 / Sonnet 5（[#5882](https://github.com/farion1231/cc-switch/pull/5882)）。
- 感谢 @hu-miao：PPIO 扩展到 Pi 与 Claude 预设的模型列表地址（[#6870](https://github.com/farion1231/cc-switch/pull/6870)），自报自修 [#6868](https://github.com/farion1231/cc-switch/issues/6868)。
- 感谢 @arichyx：GLM-5.3 定价（[#6591](https://github.com/farion1231/cc-switch/pull/6591)）。
- 感谢 @teddyli18000：glm-5.3 纯文本标记（[#6851](https://github.com/farion1231/cc-switch/pull/6851)），首次投稿。
- 感谢 @jintonglu6688：无障碍名称补齐（[#7049](https://github.com/farion1231/cc-switch/pull/7049)），自报自修 [#7048](https://github.com/farion1231/cc-switch/issues/7048)，首次投稿。
- 感谢 @SailingLoong：检查更新失败显示真实原因（[#6482](https://github.com/farion1231/cc-switch/pull/6482)），首次投稿；Hermes 版本源的问题也由他在 [#6621](https://github.com/farion1231/cc-switch/pull/6621) 率先提出修法。
- 感谢 @nasymonk：幽灵「journal」会话（[#6043](https://github.com/farion1231/cc-switch/pull/6043)），自报自修 [#6042](https://github.com/farion1231/cc-switch/issues/6042)。
- 感谢 @xu-kai-quan：代理地址脱敏的多字节 panic（[#6908](https://github.com/farion1231/cc-switch/pull/6908)）。
- 感谢 @ntdatt812：Pi 缺失的两条翻译键（[#6768](https://github.com/farion1231/cc-switch/pull/6768)）。
- 感谢 @Chang-Yo：定价来源下拉框宽度（[#6980](https://github.com/farion1231/cc-switch/pull/6980)）。
- 感谢 @wanwan-doudou：测试隔离 `LOCALAPPDATA`（[#6078](https://github.com/farion1231/cc-switch/pull/6078)），自报自修 [#6077](https://github.com/farion1231/cc-switch/issues/6077)。
- 感谢 @why19970628：README 目录树的翻译路径修正（[#6100](https://github.com/farion1231/cc-switch/pull/6100)）。

#### 问题反馈

- 感谢 @elizax 在 [#6789](https://github.com/farion1231/cc-switch/issues/6789) 用实测数据（命中率 99% → 20%）定位到中途 system 消息被合并——本版前缀缓存修复的起点。
- 感谢 @jonneyz：xAI 拒收根级 `oneOf`/`anyOf` 工具 schema（[#6815](https://github.com/farion1231/cc-switch/issues/6815)）与 Moonshot `$ref` 兄弟键 400（[#6867](https://github.com/farion1231/cc-switch/issues/6867)）两份精确到字段的报告。
- 感谢 Moonshot 工具 schema 400 家族的其他报告者：@Cinnamanthus（[#6614](https://github.com/farion1231/cc-switch/issues/6614)，附已验证的修法）、@IchenDEV（[#6834](https://github.com/farion1231/cc-switch/issues/6834)）、@ghostman-git（[#6861](https://github.com/farion1231/cc-switch/issues/6861)）、@dolami0（[#6976](https://github.com/farion1231/cc-switch/issues/6976)）、@RN0817（[#7000](https://github.com/farion1231/cc-switch/issues/7000)）与 @Lw2xy（[#7028](https://github.com/farion1231/cc-switch/issues/7028)）。
- 感谢 @loveyang2012 报告智谱 Codex 直连的 `unknown variant custom`（[#6944](https://github.com/farion1231/cc-switch/issues/6944)）。
- 感谢 @vdiskg 报告 DeepSeek 预设下 MCP 工具不可用（[#6647](https://github.com/farion1231/cc-switch/issues/6647)），以及在评论里给出源码级根因与已验证修法的 @wqzhellohhwy。
- 感谢 @OhtoAi583 与 @dydydd 报告 catalog 缺 `supports_parallel_tool_calls`（[#6661](https://github.com/farion1231/cc-switch/issues/6661)、[#6709](https://github.com/farion1231/cc-switch/issues/6709)）；@dydydd 还在 [#6710](https://github.com/farion1231/cc-switch/pull/6710) 提交了同样的修法，@zmzwynzj 在 #6661 补充了 Windows 复现、证明问题不限于 Kimi 或 macOS。
- 感谢 @deadman49 报告 DeepSeek 视觉型号无法读图（[#6725](https://github.com/farion1231/cc-switch/issues/6725)）。
- 感谢 @zhou0722jack 报告 GPT-6 无法使用（[#7129](https://github.com/farion1231/cc-switch/issues/7129)），以及在同一 issue 里贴出 400 原文并验证修复的 @AiIsBetter。
- 感谢 @Hewitt-Qiao 与 @JerryChen001 报告本地路由下图片生成 404（[#5429](https://github.com/farion1231/cc-switch/issues/5429)、[#6745](https://github.com/farion1231/cc-switch/issues/6745)）。
- 感谢 @SHIZHENGYE 报告接管下无法选到 Opus 5（[#5876](https://github.com/farion1231/cc-switch/issues/5876)）。
- 感谢 @matthewdm0816 与 @lagolas 在 [#6904](https://github.com/farion1231/cc-switch/issues/6904) 同报 resume 后用量停摆——前者「切到 1M 上下文后 resume」是同一根因的另一形态。
- 感谢 @FlyinheartLee、@t5yhuangxing 与 @Tsuki-hash 报告 Hermes 最新版本停在 0.19.0（[#6475](https://github.com/farion1231/cc-switch/issues/6475)、[#6618](https://github.com/farion1231/cc-switch/issues/6618)、[#7033](https://github.com/farion1231/cc-switch/issues/7033)）。
- 感谢 @QianWen-AI-Platform 提出 QwenCloud 预设需求（[#6214](https://github.com/farion1231/cc-switch/issues/6214)）。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.20.2-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.20.2-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.20.2-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.20.2-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.20.2-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.20.2-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.2-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.20.1] - 2026-08-28

> 这一版围绕 Codex 补两笔硬账：**适配 Codex CLI 0.149**——第三方切换 401「Missing API key」的根治：切换改为 config-only，密钥随供应商表走、不再进 `auth.json`，一族让 0.149 拒绝启动的历史配置形态也在每次切换时自动修复；**同一 ChatGPT Team workspace 的多个账号不再互相覆盖**——存量托管账号需逐个重新登录一次（见升级提醒）。数据可靠性另有三条硬修复：供应商编辑必达 live 配置、Codex 编辑框不再串染别张卡的密钥、恢复备份不再清空手写的 prompt 文件。用量侧新增「自动扫描会话记录」开关，大会话文件的扫描从秒级降到毫秒级。本版**包含数据库迁移（v17 → v18）**，升级前自动备份，降级需还原备份。

### 重点内容：你现在可以

- **在 Codex CLI ≥ 0.149 上正常切换第三方供应商**（[#6744](https://github.com/farion1231/cc-switch/issues/6744)）：0.149 起自定义 provider 不再从 `auth.json` 继承环境凭据，以旧默认方式（密钥只写 `auth.json`）完成的第三方切换一律 401。切换现已整体改为 config-only——密钥写进供应商自己的 `[model_providers.*]` 表（`experimental_bearer_token`，Codex 0.48 起支持），`auth.json` 回归纯粹的官方 ChatGPT 登录文件。
- **让同一 Team workspace 的多个 ChatGPT 账号安全共存**（[#6780](https://github.com/farion1231/cc-switch/pull/6780)，修复 [#2245](https://github.com/farion1231/cc-switch/issues/2245)）：此前账号以 workspace ID 为主键，同一 Team 两名成员会合并成一条记录、后登录者静默覆盖前者的令牌。现在同 workspace 登录并存为独立账号行，接管下的请求还会校验账号一致性——绝不把账单记到另一名成员头上。
- **相信「保存成功」四个字**（[#6779](https://github.com/farion1231/cc-switch/pull/6779)）：崩溃残留的接管备份行曾让活跃供应商的编辑只更新数据库、真正的配置文件纹丝不动。所有权判定已重建，编辑必达 live 配置。
- **在编辑框里看到这张卡自己的密钥**（[#6534](https://github.com/farion1231/cc-switch/pull/6534)，修复 [#6414](https://github.com/farion1231/cc-switch/issues/6414)）：共享的 `auth.json` 没有供应商身份，编辑活跃 Codex 供应商可能显示——保存后固化——另一张卡遗留的 key，同 base URL 的卡密钥互相趋同、报「model not found」。表单现在从 `config.toml` 里该卡自己的 bearer token 重建密钥。
- **放心恢复备份**（[#6810](https://github.com/farion1231/cc-switch/pull/6810)，修复 [#6778](https://github.com/farion1231/cc-switch/issues/6778)）：云端快照没有任何已启用 prompt 时，WebDAV/S3 下载或备份导入不再把本地手写的 `CLAUDE.md` / `AGENTS.md` / `GEMINI.md` / `SOUL.md` 清成空文件。
- **关掉后台会话扫描**：用量页新增「自动扫描会话记录」开关，关闭即手动模式——仅在点击「立即同步」时扫描本地会话记录；代理接管的请求记账实时落库、与会话文件无关，照常记录。
- **看到 OpenCode Go 的订阅额度**：用量脚本的 Token Plan 查询现在识别 OpenCode Go，5 小时 / 周 / 月三个窗口的用量百分比与重置时间进入用量卡与托盘。
- **在 macOS 上把终端设为 Otty**（[#6620](https://github.com/farion1231/cc-switch/pull/6620)）：会话恢复、供应商终端与工具命令三处入口都可选。
- **让大会话文件的扫描从秒级降到毫秒级**：Claude 会话日志改为字节游标增量扫描，12 MB 活跃会话文件从整读 6.04 秒降到增量 9.3 毫秒。

---

### 使用攻略

- **[添加供应商](/zh/docs?section=providers&item=add)**：Codex config-only 切换后的供应商管理入口。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：会话扫描开关与 Token Plan 额度查询的口径。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

这一版的主线在 Codex，起点是一次上游的兼容性断裂：Codex CLI 0.149 收紧了凭据继承，自定义 provider 不再读取 `auth.json` 里的环境凭据，以旧默认方式写入的第三方切换全部 401。CC Switch 的应对不是打补丁，而是把第三方切换整个改成 config-only——密钥随供应商自己的配置表走，`auth.json` 回归纯粹的官方 ChatGPT 登录文件；同时一族让 0.149 拒绝加载的历史配置形态（占用保留 id 的旧表、缺 `name` 的表、顶层 `openai_base_url` 旧式路由）在每次切换与接管投影时自动修复，并新增写前预检——0.149 无法加载的组合会被点名拒绝，而不是「切换成功」之后 Codex 起不来。

第二条主线是账号与数据安全：同一 ChatGPT Team workspace 的成员在认证中心不再互相覆盖（存量托管账号需重登一次）；供应商编辑保证必达 live 配置；Codex 编辑框不再串染别张卡的密钥；恢复备份不再清空手写的 prompt 文件。用量侧，会话扫描获得自动/手动开关与字节游标增量扫描（6.04 秒 → 9.3 毫秒），并顺手修掉三个 Claude 会话记账的正确性缺陷——这也是本版唯一数据库迁移（v17 → v18）的由来。

**发布日期**：2026-08-28

**更新规模**：26 commits | 66 files changed | +7,474 / -1,000 lines

---

### 新功能

#### 会话记录扫描：自动/手动模式

用量页新增「自动扫描会话记录」卡片与开关（默认开启，升级后行为不变）。关闭后停止一切后台会话扫描——包括启动时的首轮——并出现「立即同步」按钮作为手动入口，完成后以提示显示导入条数、扫描文件数与错误计数。代理接管的请求记账是实时落库、从不读会话文件，无论开关如何都照常记录；启动时的成本回填只修数据库既有行，手动模式下也照常执行。

#### OpenCode Go 订阅用量

用量脚本的 Token Plan 查询现在识别 OpenCode Go，在用量卡与托盘显示 5 小时 / 周 / 月三个窗口的用量百分比与重置时间，复用既有的配额层级展示。该端点只认 Bearer 认证（与推理侧只认 `x-api-key` 恰好相反）；密钥有效但未订阅 Go 计划时显示明确的提示（HTTP 403）而不是笼统的认证失败，零用量窗口会丢弃上游的占位重置时间，无法识别的响应形状报错而不是空卡。在 Claude Code、Claude Desktop、Codex、OpenCode 与 Pi 新添加的 OpenCode Go 供应商自动启用查询；OpenCode Zen 按量付费刻意不覆盖——该计划上游没有用量 API。

#### Otty 终端支持（macOS）

「Otty」加入 macOS 终端选择器，覆盖会话恢复、供应商终端与工具命令三处入口。启动时先尝试经 Otty CLI 在既有窗口开新标签页，再退到新开 Otty 窗口；供应商终端与工具命令在失败时进一步回退到 Terminal.app，而会话恢复失败则直接报错——Otty CLI 缺失时附明确的安装提示——并把命令复制到剪贴板。CLI 探测覆盖应用包（系统与用户级）、Homebrew 路径与 PATH。用户手册的 macOS 终端表格也顺带修正——Kaku 与 Warp 早已支持却漏在表外。（[#6620](https://github.com/farion1231/cc-switch/pull/6620)）

---

### 变更

#### Codex 第三方切换改为 config-only

切换到第三方 Codex 供应商时，密钥现在写进该供应商自己的 `[model_providers.*]` 表（`experimental_bearer_token` 字段，Codex 0.48 起支持），**不再写进 `auth.json`**——它回归纯粹的官方 ChatGPT 登录文件。背景是 Codex 0.149 停止让自定义 provider 从 `auth.json` 继承环境凭据，以旧默认方式（密钥只写 `auth.json`）完成的第三方切换从此 401。

「非接管切换时保留官方登录」开关随之只剩一个含义：开启时官方 ChatGPT 登录在第三方切换中完全不被触碰；关闭时**删除** `auth.json` 而不是用 API 密钥覆盖它（删除失败会弹出警告，提示官方登录仍留在 Codex 配置目录中）。两道安全闸现在在**每次第三方切换**都执行、不再只限保留模式：有密钥却没有任何 provider 表可以承载，或没有密钥却会回退到官方登录（`requires_openai_auth = true` 且无自有凭据，或裸的顶层 `openai_base_url` 路由），都会被点名拒绝——包括配置为空的第三方卡，它们此前一直静默搭乘 `auth.json`。活跃的带密钥第三方表上的 `requires_openai_auth` 会在每次直接切换时按保留开关重新戳记，让 Codex 的登录界面与磁盘上的实际状态一致。（[#6744](https://github.com/farion1231/cc-switch/issues/6744)、[#6746](https://github.com/farion1231/cc-switch/pull/6746)）

#### TeamoRouter 预设迁至 teamorouter.cn

八个应用的预设全部指向 `api.teamorouter.cn`，旧 `.com` 端点在 Claude Code、Claude Desktop、Codex 与 Grok Build 上注册为可选择、可测速的后备端点。已保存的存量 TeamoRouter 供应商保持各自原有的 Base URL 不变。

---

### 修复

#### 同一 workspace 的 ChatGPT 账号不再在认证中心合并

托管的 Codex OAuth 账号此前以 `chatgpt_account_id` 为主键——它标识的是 ChatGPT workspace 而不是人：同一 Team workspace 的两名成员会坍缩成一条记录，后登录者静默覆盖前者的令牌，供应商绑定跟着指向最后登录的人。账号现在以本地身份建键、保留 OIDC subject 作为用户身份凭证，同 workspace 登录并存为独立账号行。经接管路由的请求会额外对照绑定账号的 live 令牌校验：仍持有另一名成员登录态的 Codex 会话得到「请重启 Codex」的明确报错，而不是以错误身份被转发；外发的 workspace 请求头一律来自账号绑定而不是客户端自报。收养 CLI 轮转过的刷新令牌、以及移除账号时删除 `auth.json`，现在都要求可证明的所有权——CC Switch 不再可能收养或删除同 workspace 另一名成员的登录。每条账号行提供就地「重新登录」（绑定保留）；取消或被取代的设备登录会在 CC Switch 内部丢弃等待中的流程——被放弃的浏览器授权无法在几分钟后被提交、悄悄覆盖账号。不是合法 JWT 形状的 id_token 不再产生任何身份——畸形或截断的令牌永远无法冒充用户。（[#6780](https://github.com/farion1231/cc-switch/pull/6780)、[#6831](https://github.com/farion1231/cc-switch/pull/6831)，修复 [#2245](https://github.com/farion1231/cc-switch/issues/2245)）

#### Codex 0.149 兼容修复族：存量配置不再让 Codex 拒绝启动

一族让 Codex 0.149 拒绝加载的配置形态——用户侧表现为「CC Switch 显示切换成功，Codex 却起不来」——现在在每次供应商切换与接管投影时自动修复。具体包括：早期接管投影写下的 `[model_providers.openai]` / `.ollama` / `.lmstudio` 遗留表（覆盖保留 id 会导致校验失败）被无损改名为 CC Switch 自有 id 并归一为可加载形状；没有 `name` 的 provider 表被回填（0.149 会因任何一张缺名表拒绝整份配置——Bedrock 表刻意保持无名，命名会破坏其内置合并）；携带可用密钥的旧式顶层 `openai_base_url` 路由被迁移成正规的自定义 provider 表（无密钥的这类路由会被切换时的安全闸拒绝）；新的写前预检对 0.149 无法加载的字段组合点名拒绝，而不是写出去当作「切换成功」。接管路由指向内置 `openai` provider 的卡改用官方支持的顶层字段而不是制造保留表，指向 `ollama` / `lmstudio` 的卡接管时显式报错。保留 id 清单与上游完全一致（大小写敏感；补入 `amazon-bedrock-runtime`，旧的 `oss` / `ollama-chat` 按普通自定义 provider 对待——它们的密钥终于能到达自己的表），内联的 `model_providers` 表也能接到注入的令牌，而不是留下一个死的顶层字段。

#### 被拒绝的切换不再腐坏被拒的那张卡

live 写入校验现在作为预检、在当前供应商指针移动之前执行。此前写入层的拒绝发生在 `current` 已提交之后——下一次切换会把旧的 live 配置回填进这张被拒供应商的已存设置。

#### 供应商编辑必达 live 配置文件

崩溃或恢复失败残留的接管备份行，会让活跃供应商的保存（Claude Desktop 除外）走上接管路径——只更新数据库与备份行，真正的配置文件无限期保持旧端点旧密钥。所有权现在由单一谓词裁定，要求接管的实际证据（live 文件中有占位符，或代理已启用且运行中且有备份行，或切换过程持有 per-app 锁且有备份行）；过期的备份行被刷新为与所编辑供应商一致，而不是劫持写入。统一供应商保存现在还会把每个生成的子配置重新投影到以它为活跃供应商的应用的 live 配置，逐应用报出失败名称而不是一律报成功。（[#6779](https://github.com/farion1231/cc-switch/pull/6779)）

#### Codex 编辑框不再显示另一张卡的密钥

开启官方登录保留时，`auth.json` 是一个没有供应商身份的共享槽位，而编辑框播种表单时曾优先读它——编辑活跃的 Codex 供应商可能显示、并在保存时固化另一张卡遗留的密钥，让共享同一 Base URL 的卡密钥互相趋同（表现为「model not found」）。编辑框现在从 `config.toml` 里该供应商自己的 bearer token 重建密钥；官方类与纯 OAuth 供应商不受影响，而 `config.toml` 里没有自有 bearer token 的卡——旧版或手工维护的形态，本版起每次第三方切换都会写入——保持原有行为、继续读取 live `auth.json`（含手工修改）。（[#6534](https://github.com/farion1231/cc-switch/pull/6534)，修复 [#6414](https://github.com/farion1231/cc-switch/issues/6414)）

#### 恢复不再清空非受管的 prompt 文件

WebDAV/S3 下载或备份导入时，若快照里某应用没有任何已启用的 prompt，该应用的 live prompt 文件（`CLAUDE.md` / `AGENTS.md` / `GEMINI.md` / `SOUL.md`）会被截断为空——摧毁从未进入同步载荷的本地手写内容。这样的恢复现在完全不碰该文件；从提示词面板里禁用最后一条 prompt 仍会照旧清空它。（[#6810](https://github.com/farion1231/cc-switch/pull/6810)，修复 [#6778](https://github.com/farion1231/cc-switch/issues/6778)）

#### 恢复界面的退出按钮真的能退出了

`process:allow-exit` 权限缺失，v3.20.0 上「数据库版本过新」恢复界面的退出按钮、以及配置加载失败后的退出调用都被 IPC 层静默拒绝：退出按钮毫无反应（关闭窗口仍可退出），配置加载失败后应用径直进入正常界面而不是按设计退出。该问题由 @SaladDay 在 [#6567](https://github.com/farion1231/cc-switch/pull/6567) 更早独立发现并率先修复。

#### Claude 会话记账正确性三修

随增量扫描器落地的三个数据准确性修复，均针对 Claude 会话日志路径。写到一半的日志行曾被旧的行号游标永久跳过（未完成的尾部推进了游标，补全后的消息再也不会被导入）——字节游标只在完整行之后提交，该消息下一轮即被拾取。被外部截断或改写的会话文件**从不重放**：重新导入明细行已被 30 天汇总清理的条目会让总数永久虚高，因此游标钉在新的文件末尾，被跳过的范围报告进同步结果的错误列表而不是静默丢弃（截断由游标越界发现，同尺寸改写由游标前字节的指纹发现）。文件中途的读取错误现在保留已提交的进度、下一轮从原处续读并上报，而不是返回一次干净的成功；游标预取失败会中止本轮，而不是表现得像首次扫描、把历史重复导入一遍。

---

### 性能

#### Claude 会话日志：字节游标增量扫描

每轮扫描现在直接定位到上次提交的字节偏移、只读新追加的部分，而不是把变更过的文件从头读到尾——按改动自带的基准测试，12 MB 的活跃会话文件从整读解析 6.04 秒降到增量读取 9.3 毫秒。Claude、Gemini、OpenCode、Grok Build 与 Pi 的逐文件游标改为每个导入器每轮一次整表预取，而不是逐文件查询；Claude 路径上每个文件的导入与游标推进在同一事务中提交。1,017 个会话文件（409 MB）的冻结快照回放产出与旧扫描器逐位一致的汇总。需要一次 schema 迁移（v17 → v18），新增两个可空列——字节游标与尾部指纹；既有的行号游标在首轮扫描时就地转换，不重复导入任何内容。

#### Pi 会话去重走上身份索引

合并的去重查询（跨两个身份列的 OR）只能约束数据源前缀，每条解析记录都要扫过账本里整个 Pi 区段——Pi 导入随用量历史增长越来越慢。现拆分为可走索引的点查询、结果完全一致，导入耗时不再随历史规模退化。（[#6667](https://github.com/farion1231/cc-switch/pull/6667)）

---

### 升级提醒

#### 本版包含数据库迁移，降级需还原备份

schema 从 v17 迁移到 v18（会话扫描游标表新增字节游标与尾部指纹两列），迁移前自动创建备份。本版运行过一次后，旧版 CC Switch 会拒绝打开数据库——降级需还原该备份。旧的半行缺陷已漏掉的用量条目不做追溯找回——重放它们与重复导入已汇总的历史无法区分。

#### Codex OAuth 存量账号需要重新登录一次

本版之前添加的每个托管 ChatGPT（Codex OAuth）账号都处于隔离状态，直到你在认证中心该账号行上点击「重新登录」——老记录以 ChatGPT workspace ID 为账号主键、没有单独记录的用户身份，普通的令牌刷新无法证明老记录属于哪个用户。供应商绑定会被保留，重新登录就地更新账号。请务必用账号行上的「重新登录」按钮：通过「添加账号」再登一次只会新建第二条记录（登录不再按 workspace 合并），老记录——以及绑定它的供应商——依然处于隔离状态。（[#6780](https://github.com/farion1231/cc-switch/pull/6780)）

#### Codex 0.48 以前的版本失去第三方鉴权

config-only 切换写入的 provider 表令牌字段，0.48 以前的 Codex 从不读取。还在用旧版 Codex 的用户请升级 Codex。

#### 保留开关关闭时，切换第三方会删除 auth.json

「非接管切换时保留官方登录」开关**关闭（默认）**时，切换到第三方 Codex 供应商现在会**删除** `auth.json`，而不是用 API 密钥覆盖它。要找回 ChatGPT 登录：切换到绑定了认证中心账号的官方供应商即可（登录会从托管账号完整写回）；跟随 Codex CLI 自身登录的未绑定官方卡则需要跑一次 `codex login`。想让官方登录跨第三方切换存活，把开关打开即可。

#### 部分以前「能用」的 Codex 卡现在会在切换时被拒绝

配置为空的第三方卡（没有表可以承载密钥），以及依赖 `requires_openai_auth = true` 或裸 `openai_base_url` 路由去借用官方登录的无密钥卡，现在都会被点名拒绝。给这类卡补上正规的 `[model_providers.<id>]` 条目或 API 密钥即可。

#### 存量 Codex 配置会在下次写入 live 时按 0.149 需要被重写

带可用密钥的旧式 `openai_base_url` 路由变成 `[model_providers.cc-switch]` 表、占用保留 id 的遗留表改名为 CC Switch 自有 id、缺失的 `name` 字段被回填；活跃带密钥第三方表上的 `requires_openai_auth` 在每次切换时按保留开关覆盖——你在该表上手工设置的值不会在切换后存活。

#### 截断或被外部改写的 Claude 会话日志将被永久跳过（设计使然）

被改写的范围不重放（重放会与已清理的汇总重复计数），跳过的情况会报告在同步结果的错误列表里。

#### #6534 修复前已经串染的密钥不会自动修复

如果共享同一 Base URL 的 Codex 供应商已经趋同到同一个 key，请在每张受影响的卡上重新填一次正确的密钥。

#### 恢复行为变化（#6810）

恢复一份某应用没有任何已启用 prompt 的快照，现在会保留该应用的 live prompt 文件——客户端继续加载旧内容，即使提示词面板显示全部禁用。想清空它，在面板里启用再禁用一条 prompt（或自行编辑文件）。

#### 统一供应商保存现在可能明确报错

若某应用的活跃供应商是生成的子配置、而其 live 配置文件写入失败，保存会报出该应用名称；数据库记录仍已保存——重试同步或重新切换一次该应用的供应商即可。

#### TeamoRouter 存量供应商保持 `api.teamorouter.com`

从预设重新添加、或手动修改 Base URL，即可迁到 `.cn`。

#### OpenCode Go 用量查询只对本版之后新增的供应商自动启用

存量卡请打开其用量脚本设置，选择 Token Plan 模板 → OpenCode Go 一次。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

本版 26 个提交里有 8 个来自 5 位外部贡献者。

#### 代码贡献

- 感谢 @SaladDay：workspace 账号隔离整条主线（[#6780](https://github.com/farion1231/cc-switch/pull/6780)）、JWT 身份解析对齐（[#6831](https://github.com/farion1231/cc-switch/pull/6831)）与 Pi 会话去重索引（[#6667](https://github.com/farion1231/cc-switch/pull/6667)）；退出按钮的权限缺失也是他在 [#6567](https://github.com/farion1231/cc-switch/pull/6567) 更早独立发现并率先修复的。
- 感谢 @YUZHEthefool：供应商编辑必达 live 配置（[#6779](https://github.com/farion1231/cc-switch/pull/6779)，与 @BingZi-233 协作）与 Codex 编辑框密钥串染修复（[#6534](https://github.com/farion1231/cc-switch/pull/6534)）——「修复」章节里两条数据正确性硬修复尽出于此。
- 感谢 @SailingLoong：恢复不再清空非受管 prompt 文件（[#6810](https://github.com/farion1231/cc-switch/pull/6810)）。
- 感谢 @yovinchen：Otty 终端支持（[#6620](https://github.com/farion1231/cc-switch/pull/6620)）。
- 感谢 @ISuuuu：WSL2 契约测试改走预编译产物（[#6472](https://github.com/farion1231/cc-switch/pull/6472)）。

#### 问题反馈

- 感谢 @hlwhl 在 [#6744](https://github.com/farion1231/cc-switch/issues/6744) 对 Codex 0.149 凭据继承变化的精确报告——直接框定了本版最大主线的方向，并率先提出了修复 PR（[#6746](https://github.com/farion1231/cc-switch/pull/6746)）。
- 感谢 Team workspace 账号互覆问题的各位报告者：@cp7553479（[#2245](https://github.com/farion1231/cc-switch/issues/2245)）、@Smilenize（[#5885](https://github.com/farion1231/cc-switch/issues/5885)）、@yingjiezhao0820（[#6688](https://github.com/farion1231/cc-switch/issues/6688)）与 @buqi759（[#6738](https://github.com/farion1231/cc-switch/issues/6738)）。
- 感谢密钥串染家族的报告者：@Joaging（[#6414](https://github.com/farion1231/cc-switch/issues/6414)）、@KawaiiSh1zuku（[#6594](https://github.com/farion1231/cc-switch/issues/6594)）与 @Michael-py001（[#6827](https://github.com/farion1231/cc-switch/issues/6827)）。
- 感谢 @gyzerocc 报告 WebDAV 恢复清空 AGENTS.md（[#6778](https://github.com/farion1231/cc-switch/issues/6778)）——精确指出了触发条件。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.20.1-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.20.1-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.20.1-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.20.1-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.20.1-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.20.1-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.1-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.20.0] - 2026-08-18

> 这一版由三条结构性主线撑起：**Pi 成为第九个受管应用**——供应商、提示词、Skills、会话浏览与用量统计一站接入；**Codex 支持多个 ChatGPT 账号**——认证中心随便登几个，每张官方卡各绑各的，切换永不串账；**Claude Code 内置 WebSearch 在 GPT 路由下终于可用**。紧急修复也有一条：v3.19.2 在 WSL 路径上已有配置无法更新或切换，受影响用户请直接升级本版。同一批 Windows 修复还包括版本检测大修（五个 issue 一次修）、启动闪屏与 MSI 注册表垃圾键。本版**包含数据库迁移（v16 → v17）**，升级前自动备份，降级需还原备份。

### 重点内容：你现在可以

- **用 CC Switch 管理 Pi**：第九个受管应用（[#6064](https://github.com/farion1231/cc-switch/pull/6064)）。供应商表单是针对 Pi 原生 schema 的结构化编辑器，内置 58 个预设与 57 个模型的能力目录；提示词库、`SYSTEM.md` / `APPEND_SYSTEM.md` 编辑器、斜杠命令模板、Skills、会话浏览与安装升级一并接入。Pi 自己的登录、默认供应商与默认模型**永远不被触碰**。首启会导入 `models.json` 里已有的供应商，见[升级提醒](#pi-首次启动会导入既有供应商并回填历史用量)。
- **在看板里看到 Pi 的会话用量**：逐模型的 token、成本、错误与中断轮次，独立的「Pi (Session)」来源与应用筛选；增量同步只解析文件新增部分（[#6463](https://github.com/farion1231/cc-switch/pull/6463)）。
- **添加 Codex 官方供应商时直接选择已授权的 ChatGPT 账号**：认证中心登录任意多个账号，新建官方卡时下拉直选其一完成绑定；也可以照旧添加一张不绑定的空官方卡，跟随 Codex CLI 本地登录、读取本地的 access token。切换到绑定卡会写入该账号完整的令牌包——裸 `codex` CLI 也以该账号运行、且能自行续期。接管下的请求会校验账号一致性，绝不静默把账单记到另一个账号头上（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)）。
- **在 GPT 路由下使用 Claude Code 的内置 WebSearch**：搜索在上游执行、结果带引用返回、次数进用量；Codex 新客户端的 Alpha Search 端点也不再 404（[#5681](https://github.com/farion1231/cc-switch/pull/5681)）。
- **从 v3.19.2 的 WSL 故障中脱困**：v3.19.2 在 `\\wsl.localhost` 路径上无法更新或切换已有配置（[#6188](https://github.com/farion1231/cc-switch/issues/6188)），该版本内无任何绕过手段——请直接升级本版，并且 CI 从此在真实 WSL2 文件系统上跑测试（[#6233](https://github.com/farion1231/cc-switch/pull/6233)）。
- **让 Windows 版本检测和你的终端看到的一致**：检测改为合并注册表 PATH（用户+机器）、扫描独立安装器目录、优先探测 PATH 默认项——应用内自更新后「未安装」、winget 装的 Claude Code 找不到、旧 npm shim 遮住新版本，五个 issue 一网打尽（[#6284](https://github.com/farion1231/cc-switch/pull/6284)）。
- **给每个模型声明它真实支持的思考档位**：Codex 模型目录支持逐模型多选八个标准档位并指定默认值，各家预设按厂商文档预填了真实档位（[#6228](https://github.com/farion1231/cc-switch/pull/6228)）。
- **信任你的备份**：SQL 备份逐值保真往返、截断文件导入前即被拒绝（[#6146](https://github.com/farion1231/cc-switch/pull/6146)）；备份文件原子发布、恢复先在暂存库整体校验、`.db` 恢复会把各应用 live 配置一并重建，所有同步/恢复路径严格串行（[#6147](https://github.com/farion1231/cc-switch/pull/6147)）。
- **在几百个模型里直接搜**：所有应用的模型下拉都换成了可输入过滤的组合框，按模型 id 和厂商名都能匹配（[#6285](https://github.com/farion1231/cc-switch/pull/6285)）。
- **启动不再白/黑闪屏**：主题在页面绘制前同步应用，Windows 上窗口加载完成前保持隐藏（[#6252](https://github.com/farion1231/cc-switch/pull/6252)）。

---

### 使用攻略

本版改动集中在供应商管理与用量统计上，建议结合以下文档了解：

- **[添加供应商](/zh/docs?section=providers&item=add)**：Pi 与新预设的入口。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：Pi 会话用量的来源与口径，以及 DeepSeek 调价对读数的影响。
- **[请求路由](/zh/docs?section=proxy&item=routing)**：WebSearch 桥接生效的路由场景。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.20.0 横跨了几乎每个子系统，主线有三条。第一条是接入面扩张：Pi 成为第九个受管应用，从供应商编辑到会话用量全链路接入，并带来本版唯一的数据库迁移（v16 → v17，Pi 用量去重账本）；Codex 侧则补上了呼声已久的多 ChatGPT 账号管理，官方卡从此可以逐卡绑定账号，且刻意退出自动故障转移——重试永远不会把账单记到另一个账号。第二条是代理能力：Claude Code 内置 WebSearch 桥接到 OpenAI Responses 与 Codex OAuth 后端，Codex 的 Alpha Search 端点注册为语义透传，「GPT 路由下没有网页搜索」成为历史。

第三条是把 Windows 与数据可靠性欠的账还上：v3.19.2 的 WSL 写入回归热修（并新增真实 WSL2 CI 覆盖）、版本检测按注册表 PATH 大修、启动闪屏消除、MSI 自 v3.4.0 起写入的垃圾注册表键修正；备份/同步经外部贡献者审计后两波加固——SQL 逐值保真、原子发布、暂存校验、严格串行。此外还有 Codex 思考档位体系的整轮梳理（逐模型档位＋各厂真实档位预填＋聚合平台方言修正）、一轮供应商表单一致性打磨、macOS 中日文输入法修复，以及 DeepSeek V4 按厂商新牌价重定价。

**发布日期**：2026-08-18

**更新规模**：69 commits | 284 files changed | +53,108 / -6,678 lines

---

### 新功能

#### Pi 成为第九个受管应用

Pi 以累加模式接入（与 OpenCode、Hermes 同类）：供应商的启用与否等于其键是否存在于 `~/.pi/agent/models.json`，多个供应商共存。供应商表单是针对 Pi 原生 schema 的结构化编辑器——API 格式、逐模型的思考等级映射（Pi 的七个等级）、兼容键——内置 58 个预设（覆盖表单五种 API 格式中的四种）与一份人工复核过的 57 模型能力目录；原始 JSON 编辑器与「拉取模型」按钮兜底，既有节点里的未知字段原样保留。每次读改写都有内容版本校验，别的进程改过的文件会以冲突报错拒绝、绝不覆盖。

边界刻意划清并写进文档：CC Switch **绝不**把 Pi 的内置供应商物化进 models.json、**绝不**读写 Pi 的 `auth.json`、**绝不**碰 `defaultProvider` / `defaultModel`——Pi 自己的登录与模型选择归 Pi。供应商之外：提示词库把选中的一条写入 Pi 全局 `AGENTS.md`（已有的不匹配内容先自动备份成库条目）、`SYSTEM.md`（替换 Pi 基础提示词）与 `APPEND_SYSTEM.md` 各有专属编辑器、`~/.pi/agent/prompts/*.md` 斜杠命令模板管理、Skills 按「存在即启用」规则接入（同名但非 CC Switch 所有的 Skill 拒绝覆盖或删除）、JSONL 会话浏览器，以及设置 → 关于里的 Pi 安装与升级。Pi 没有原生 MCP 注册表，因此刻意不参与 MCP 同步；也没有代理接管、故障转移与托盘存在——代理与故障转移命令现在对所有无本地网关的应用显式拒绝，而不是写下一堆死配置。（[#6064](https://github.com/farion1231/cc-switch/pull/6064)）

#### Pi 会话用量进入看板

新导入器读取 Pi 的会话文件，在独立的「Pi (Session)」来源下逐模型记录 token、成本、错误与中断轮次，带专属应用筛选。Pi 每条记录自带成本，为正时优先采用；缺失或全零则回退 CC Switch 的价格表。增量同步对每个文件的尾部做指纹，只解析新追加的字节；被改写或分叉的会话通过新的持久去重账本识别——`session_usage_dedup` 表，本版 v16 → v17 迁移的由来——该账本在明细行清理后仍存活，且保持设备本地（云同步排除、导入保留）。由于一个 Pi 会话可能混用 Anthropic 系与 OpenAI 系 API，含 Pi 的汇总带「缓存写不完整」的口径标注而非一个未加限定的数字。（[#6463](https://github.com/farion1231/cc-switch/pull/6463)）

#### Codex：多个 ChatGPT 账号，逐卡绑定

认证中心可以持有任意数量的 ChatGPT（Codex OAuth）登录。**添加 Codex 官方供应商时，直接从已 OAuth 授权的账号里选一个完成绑定**——不必先建卡再回头配置；也可以沿用旧方式添加一张不绑定账号的空官方卡，它跟随 Codex CLI 自己的登录、读取本地的 access token。官方卡数量不限，两种方式的卡可以共存，绑定与解绑保留卡的身份、端点与健康历史。切换到绑定卡会把该账号**完整的令牌包**写入 `~/.codex/auth.json`——裸 `codex` CLI 也以该账号运行，且能在访问令牌过期后自行续期；CLI 轮转过的刷新令牌会在每次写入前被回采，重复切换绝不会用旧登录盖掉新登录。

账号选择器是带标签的下拉框，可直接跳转认证中心；账号状态**加载失败**时显示带重试的警告而不再冒充「未登录」，也不再在下次保存时静默解绑。登出与移除账号和供应商切换严格互斥；OAuth 请求超时从十分钟收紧到 30 秒；登出还会取消仍在网络往返中的设备登录——被放弃的登录流程无法再在后台悄悄完成并复活账号（[#6506](https://github.com/farion1231/cc-switch/pull/6506)）。接管下的请求会对照绑定账号校验：仍以另一个 ChatGPT 账号认证的 Codex 会话会得到「请重启 Codex」的明确报错，而不是静默把账单记到错误账号。（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)、[#6506](https://github.com/farion1231/cc-switch/pull/6506)）

#### Codex 模型目录：逐模型思考档位

Codex 供应商表单里的每个模型行现在可以声明其上游真实接受的思考档位——在八个标准档位（none 到 ultra）上多选，外加可选的默认档——生成的目录把它们带进 Codex 的选择器，不再继承基础模板的档位。未知值会被丢弃（笔误永远到不了 Codex），显式默认值会对照声明集校验，覆盖在原生 Responses 与 Chat 转换两条路径上都生效。代理转换层同时学会了 `ultra`：此前在路由供应商上选最深档会静默关闭扩展思考（Anthropic 路径）或丢掉 effort 参数，现在映射到上游合法的最深档。（[#6228](https://github.com/farion1231/cc-switch/pull/6228)、[#6181](https://github.com/farion1231/cc-switch/issues/6181)）

#### 各厂预设按官方文档预填真实思考档位

预设现在带上各厂商实际文档化的档位——火山方舟 low/medium/high、DouBaoSeed minimal 到 high、混元 low/high、DeepSeek low/high/max、xAI Grok low/medium/high（无 none：思考关不掉）、智谱 GLM none/high 等——新建供应商的 Codex 选择器从此以事实起步；对智谱 GLM 来说，「关闭思考」终于能在 Codex 里选到。两个 Kimi 预设按 Moonshot 自家接入指南启用推理强度（顶层 `reasoning_effort`，只列网关接受的档位），Kimi For Coding 从一个模型扩到四个官方模型。百度千帆 Coding Plan 预设用平台文档化的 `thinking` 对象获得真实的思考开关。档位一律出自厂商文档或厂商自己的 Codex 目录，并收窄到真正行为有别的档——完全没有依据的模型保持不填。

#### Claude Code WebSearch 与 Codex Alpha Search 走通本地代理

两条此前在代理上走死胡同的网页搜索路径打通了。Claude Code 内置 WebSearch 工具桥接到 OpenAI Responses 与 Codex OAuth 后端：搜索在上游执行，结果以成对的 Anthropic 搜索块返回、引用保留并合并、搜索次数计入用量。`max_uses` 在 Responses API 支持处用 `max_tool_calls` 原生限额；Codex OAuth 后端拒绝该参数，仅在请求强制使用该工具时以流中截断本地限额，未强制却带 `max_uses` 的请求显式报错。Responses API 无法表达的约束（`blocked_domains`、非直连调用方、`response_inclusion`、未知工具版本）同样显式报错，绝不悄悄放宽搜索范围。桥接只覆盖 Responses 转换路径——Chat Completions 上游仍不支持托管 WebSearch。另外，Codex 独立的 Alpha Search 端点注册为语义透传，带完整的供应商选择、鉴权、模型映射、重试与日志流水线，新版 Codex 客户端的 404 就此终结。Claude-in-Codex 路由攻略已三语更新：「GPT 路由下没有网页搜索」在这些路径上不再成立。（[#5681](https://github.com/farion1231/cc-switch/pull/5681)、[#5363](https://github.com/farion1231/cc-switch/issues/5363)、[#5378](https://github.com/farion1231/cc-switch/issues/5378)）

#### 百度千帆 Token Plan 预设

千帆 Token Plan（个人版）——2026 年 7 月起替代 Coding Plan 面向新购用户——获得 Claude Code、Claude Desktop、Codex、OpenCode、OpenClaw 与 Hermes 六个应用的预设，走 `/tokenplan/personal` 端点。Codex 预设带六模型目录（DeepSeek V4 Pro / V4 Flash / V4 Flash 0731、GLM 5.2/5.1、Kimi K2.6），是首个思考开关与推理强度选择器都真实可用的千帆预设。密钥必须用 Token Plan 订阅的专属 key，而不是通用的千帆应用 key；老的 Coding Plan 预设为存量订阅保留。

#### 模型选择器全面支持模糊搜索

供应商表单里所有「选模型」下拉——Claude Code（含 Copilot）、Claude Desktop 映射行、Codex、Gemini CLI、OpenCode、Hermes、OpenClaw 与 Pi——都换成了可输入过滤的组合框，按模型 id 和厂商名都能匹配，顺手把四份内联重复组件合而为一。对着返回几百个模型的供应商尤其好用。（[#6285](https://github.com/farion1231/cc-switch/pull/6285)、[#6353](https://github.com/farion1231/cc-switch/pull/6353)）

#### 其他新增

- **接管开启确认动画**：为当前应用打开路由接管时头部品牌区播放一次性彩带——应用启动、切换应用或系统偏好「减少动态效果」时绝不触发。同一改动补上一个真实缺口：接管开关在初始代理状态加载完成前置灰，对未知状态的点击不再可能把接管拨错方向。（[#6209](https://github.com/farion1231/cc-switch/pull/6209)）
- **Codex 表单 1M 上下文开关回归**：上游 Codex 重新接受 `model_context_window = 1000000`，四月隐藏的开关（连同配套的自动压缩阈值输入）回来了，写的还是原来那两个 config.toml 字段。
- **新预设**：PPIO（厂商贡献）、JieKou AI（厂商贡献）、XycAi（合作伙伴）分别接入各自支持的应用。（[#6239](https://github.com/farion1231/cc-switch/pull/6239)、[#6356](https://github.com/farion1231/cc-switch/pull/6356)）

---

### 变更

#### Codex 官方账号卡退出自动故障转移

官方 ChatGPT 卡不再被加入、列出或经由故障转移队列重试，官方路由上的所有错误类别一律不可重试——对着另一个供应商重试会把入站的 ChatGPT 授权用到别的账号头上。内置官方卡的存量队列行在读取时过滤。官方卡判定也不再只看类别标签：存了真实 API key 或显式第三方上游的卡按普通供应商对待，保留直连路径与故障转移资格。（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)）

#### Codex OAuth 配额显示逐卡可配置

绑定 ChatGPT 账号的卡获得与脚本类供应商相同的「配置用量查询」入口：配额页脚可以关闭、刷新间隔可改（此前硬编码五分钟且没有关闭开关），对话框的测试按钮查询的是**绑定的账号**而不是 CLI 恰好登录的账号，托盘也不再给账号绑定卡装饰全局订阅百分比。（[#6537](https://github.com/farion1231/cc-switch/pull/6537)）

#### OpenCode Go 改为直连

OpenCode Go 网关原生提供 Anthropic Messages，但其 `/v1/messages` 只认 `x-api-key`、静默忽略 Bearer 头——Claude Code 预设改为把密钥存进 `ANTHROPIC_API_KEY` 并去掉 Chat 格式声明，Claude Code 直连网关，不再需要路由接管、不再显示「需要路由」徽章。Claude Desktop 依设计保持代理模式（它自己不能改模型名），但代理现在透传 Anthropic Messages 而不是转成 OpenAI Chat。Codex 侧预设还把 DeepSeek V4 系模型的上下文窗口填到 1,048,576，Codex 不再围着 128K 回退值自动压缩。（[#6171](https://github.com/farion1231/cc-switch/issues/6171)、[#6196](https://github.com/farion1231/cc-switch/pull/6196)）

#### 供应商表单一致性打磨

一轮贡献者主导的全应用供应商对话框对齐：Grok Build 与 Claude Desktop 表单搬上与其他应用相同的玻璃卡片；子分区共享同一套左规线层级；空配置编辑器收缩到三行而不是空占 6–14 行；Hermes 与 OpenClaw 的模型编辑器改为可展开详情的紧凑行并补上无障碍标签（展开状态改用稳定行键，删除模型不再让错误的行保持展开）；复选框统一为一个原生组件；Claude 表单的「API 格式」改名「上游格式」并逐选项说明哪些格式需要路由接管。另外，主面板供应商卡片上的合作伙伴星标已移除——合作伙伴标识只保留在预设选择器里。（[#6198](https://github.com/farion1231/cc-switch/pull/6198)–[#6201](https://github.com/farion1231/cc-switch/pull/6201)、[#6203](https://github.com/farion1231/cc-switch/pull/6203)–[#6208](https://github.com/farion1231/cc-switch/pull/6208)）

#### Claude Desktop：连接模式改为下拉选择、两套模型列表互不覆盖

直连与模型映射改为带标签的下拉选择而不是开关；来回切换时各模式保留自己的模型行；直连模式的模型列表常驻显示、不再藏在「高级」折叠里；选择直连预设会预填其模型列表而不是丢弃。（[#6208](https://github.com/farion1231/cc-switch/pull/6208)）

#### Grok Build 表单重建在 Codex 布局上

Grok Build 供应商对话框现在渲染与 Codex 共享的字段集——端点、密钥、默认模型、含上游格式/思考/User-Agent 的高级区——文案全程 Grok 化（一个 follow-up 抓住了对齐时漏进来的五处 Codex 措辞）。独立的「API Backend」与「客户端模型档案」输入框移除：客户端一律讲 Responses——Chat 或 Anthropic 上游需要转换时对着本地代理、否则直连上游——上游协议经高级 → 上游格式表达；经表单保存会把存储配置的 `api_backend` 钉为 `responses`，当前供应商立即写入 live 配置、其余供应商在下次切换时生效——见升级提醒。（[#6427](https://github.com/farion1231/cc-switch/pull/6427)、[#6511](https://github.com/farion1231/cc-switch/pull/6511)）

#### Kimi 上游改为干净透传

应 Moonshot 方面要求，代理不再向 Kimi/Moonshot 端点的工具调用历史注入占位思考块、也不再发出非标准的 `reasoning_content` 字段——其网关已不再要求思考回放，注入的占位符反而扰乱模型思维链。Kimi 路由上的工具调用历史原样转发（代理流水线其余部分不变），对存量供应商立即生效。DeepSeek 与 MiMo 保留该行为——那是文档明载的服务端要求。

#### DeepSeek V4 按新峰值档牌价重定价、Gemini 3.7 Flash 播种

DeepSeek 于 2026-08-16 引入峰谷计价并大幅上调：`deepseek-v4-flash`（及其 `-0731`、`deepseek-chat`、`deepseek-reasoner` 别名）的内置价从每百万 token 输入/输出 $0.14/$0.28 调至 **$0.44/$1.32**、缓存读取 $0.014；`deepseek-v4-pro` 从 $0.435/$0.87 调至 **$1.32/$3.96**、缓存读取 $0.044。价格表没有时段维度，**刻意录入峰值档**——高峰时段（北京 9:00–12:00、14:00–18:00）与工作时间重合；一天中其余十七个小时的用量读数因此约为实际账单的两倍。守护式修复会迁移仍持有旧内置价的数据库；你自己改过的价格绝不触碰。`gemini-3.7-flash` 按介绍价 $0.75/$3.75（缓存读取 $0.075）播种，2027 年起恢复牌价；`gemini-3.6-flash` 未调整——它没有拿到促销价。

#### 其他变更

- **BytePlus 预设切换到原生 Responses**：BytePlus 自家 Codex 指南在预设所用端点上配置 `wire_api = "responses"`，预设遂与境内的火山兄弟预设一致声明原生 Responses，并预填文档化的 low/medium/high 档位。
- **Codex 表单移除 Goal 模式开关**：codex-cli 0.147.0 起默认启用 goals，开关已具误导性——取消勾选会删掉配置行、进而回落为开启，界面显示关闭而功能仍在。现在无需任何配置；你此前写下的 `goals = true` 留在 config.toml 里，无副作用。
- **项目 Profile 变更触发自动同步**：WebDAV/S3 自动同步的触发表从未加入 `profiles` 表，Profile 编辑只有蹭到其他表变更才会上云；两份传输各自的触发表合并为一份共享清单并纳入 profiles。（[#6147](https://github.com/farion1231/cc-switch/pull/6147)）
- **合作伙伴清单维护**：RunAPI 预设迁移到其新域名 `runapi.host`（预设类型支持处保留旧域名作后备端点）；PPIO 列为项目赞助商。

---

### 修复

#### Windows：WSL 路径上无法更新配置（v3.19.2 回归）

v3.19.2 把 Windows 原子写切换到 `ReplaceFileW`，而 WSL 文件系统以 `ERROR_NOT_SUPPORTED` (50) 拒绝它——rename 回退只在 NotFound 时触发，于是 `\\wsl.localhost` / `\\wsl$` 路径上任何替换已有 live 配置的写入都直接失败：存量供应商无法更新或切换（只有配置文件的首次创建——缺失目标本就触发回退——仍然可用）。错误 50 现在落入 WSL 接受的 rename 路径。仅 v3.19.2 受影响；该版本内无任何绕过手段，受影响用户请直接升级。（[#6232](https://github.com/farion1231/cc-switch/pull/6232)、[#6224](https://github.com/farion1231/cc-switch/issues/6224)、[#6219](https://github.com/farion1231/cc-switch/issues/6219)、[#6188](https://github.com/farion1231/cc-switch/issues/6188)、[#6247](https://github.com/farion1231/cc-switch/issues/6247)）

#### Windows：CLI 检测终于和终端看到的一致

版本检测此前依赖继承的进程 PATH 加一份硬编码目录清单——且探测顺序还是错的。三种可见故障、各有一个成因：应用内自更新后重启的进程只继承机器 PATH、丢掉用户 PATH，用户安装的 CLI 显示「未安装」，直到从开始菜单完整重启（[#6061](https://github.com/farion1231/cc-switch/issues/6061)）；winget 装的 Claude Code、独立安装器装的 Codex 与自定义 npm prefix 的目录从未被扫描（[#6278](https://github.com/farion1231/cc-switch/issues/6278)、[#6047](https://github.com/farion1231/cc-switch/issues/6047)、[#4366](https://github.com/farion1231/cc-switch/issues/4366)）；硬编码目录先于 PATH 默认项探测，过期的 `%APPDATA%\npm` shim 遮住 PATH 上实际更新的安装——「更新了但还显示旧版本」（[#4701](https://github.com/farion1231/cc-switch/pull/4701)）。检测现在把注册表 PATH（用户+机器，展开 `%VAR%`）合并进有效搜索路径，扫描独立安装器目录，经显式的 `where.exe` 调用优先探测 PATH 默认项（跳过 Microsoft Store 应用别名、绝不搜索当前目录），并把同一份合并 PATH 喂给安装冲突诊断与锚定升级。（[#6284](https://github.com/farion1231/cc-switch/pull/6284)）

#### 启动不再白/黑闪屏

窗口在主题类应用之前就被显示，未着色的页面先画了一帧。内联的预绘制脚本现在在包加载前同步应用持久化主题（全平台），Windows 上窗口还会保持隐藏直到页面加载完成。（[#6252](https://github.com/farion1231/cc-switch/pull/6252)、[#6182](https://github.com/farion1231/cc-switch/issues/6182)）

#### Windows 安装包不再写入垃圾注册表键

WiX 模板里的 `Software\{{manufacturer}}\{{product_name}}` 用了单反斜杠，被 Handlebars 当作转义序列吞掉——自 v3.4.0 起每个 MSI 都在创建字面量的 `HKCU\Software{{manufacturer}}{{product_name}}` 键而不是预期路径。两处反斜杠已加倍，与模板里其他键对齐。已装机器上的存量垃圾键不会被清理——见升级提醒。（[#6283](https://github.com/farion1231/cc-switch/issues/6283)）

#### 代理接管恢复不再抹掉官方 ChatGPT 登录

接管的恢复备份是接管开始时的快照；如果你在接管期间跑过 `codex login`，每次恢复——停止接管、退出应用、崩溃恢复——都会用登录前的快照盖掉新登录，启动时的自动重接管还让这次抹除每次重启都重演。恢复现在会仲裁：live 登录材料永远胜出（只有 Codex 自己能推进它，必然比快照新），备份里的第三方 API key 降级写进 config.toml 保留而不是砸掉 auth.json。被早期版本毁掉的登录不会被恢复——跑一次 `codex login` 即可。（[#6277](https://github.com/farion1231/cc-switch/issues/6277)）

#### 环境检查不再在「全部升级」或冲突诊断时挂死

v3.19.2 携带的一次重构把 PATH 探测的登录 shell 放进仍持有控制终端的后台进程组：从终端启动的实例上，作业控制以 SIGTTIN 停住 shell、无限期的等待永不返回——整个预检冻结。即便在不可能发生这种情况的场景（正常启动的构建没有控制终端），该路径也完全没有超时，Windows 亦然——一个挂住的探测（阻塞的 `.zshrc`、不退出的 `--version`）同样冻结整轮检查。探测现在跑在完全分离的会话里、stdin 置空、10 秒硬超时并杀掉整棵进程树；丢失的探测只降级该工具的报告而不是挂死整轮，按钮在探测阶段显示加载指示而不是看似无视点击。（[#5522](https://github.com/farion1231/cc-switch/pull/5522) 的回归）

#### macOS 输入法不再打乱供应商表单

使用中文/日文输入法快速输入时，供应商表单字段会间歇性地重复与乱序——报告中的复现里 12 个字符膨胀到 1,396 个。受控输入在输入法仍持有组字区间时把父状态写回 DOM，供应商键字段甚至对每个组字中间态都跑小写化清洗。共享的 IME 安全输入组件现在把组字文本留在本地直到提交、只对成品文本做归一化、并在组字中途失焦时强制提交待定文本（WebKit 的窗口切换路径根本不发 `compositionend`）。应用到所有应用共享的名称/备注/官网字段与 Hermes、OpenClaw、OpenCode 的字段集——腐坏被报告的位置。已存坏的值不会自愈——重新编辑一次即可。（[#6308](https://github.com/farion1231/cc-switch/issues/6308)、[#6333](https://github.com/farion1231/cc-switch/pull/6333)、[#6507](https://github.com/farion1231/cc-switch/pull/6507)）

#### SQL 备份逐值保真、截断导入被拒绝

SQL 导出/导入循环的四处缺陷：TEXT 值含非 UTF-8 字节时导出中止、含 NUL 字节时语句被静默截断；REAL 值丢失存储类别（无穷、负零、整数值 REAL）；AUTOINCREMENT 高水位从存活行重推导而不是保留；恢复后数据库的 `auto_vacuum` 模式被降级、下次启动以整库 VACUUM 重建来修补。四处全部修复。校验还移到了建表之前：截断的 SQL 文件——或缺少 CC Switch 核心表的文件——现在带着原库不动被拒绝，此前 schema 迁移可能凭空造出缺失的表、让残缺数据顶替你的数据库。没有供应商或 MCP 的真实导出现在可以导入而不是被拒。（[#6146](https://github.com/farion1231/cc-switch/pull/6146)）

#### 备份原子发布、恢复先在暂存库校验、全流程严格串行

备份此前在复制任何页之前就以最终文件名创建、复制结果被忽略——一次被打断的复制变成一个看似有效的备份文件。备份现在在临时文件里构建、完整性校验通过后才发布且不覆盖同名文件。恢复在触碰 live 数据库前先在暂存库校验整个镜像——完整性、schema 表、迁移——损坏或更新 schema 的备份干净地失败而不是替换到一半才发现；保留策略现在同时保护正在恢复的备份与新鲜的安全快照。并发侧：WebDAV 与 S3 此前各持各的锁、两种传输可以同时恢复，手动导入与 `.db` 恢复完全无锁，Skills 文件与其镜像的数据库行之间也没有共享锁。一把全局同步锁现在端到端串行化所有路径，Skills 状态锁让行与文件同进退，自动同步抑制从下载真正开始时才启动——排队等待期间的本地编辑不再被静默吞掉。会话日志读取游标也从云快照中排除：它们是绝对的本地文件位置，导入别的机器的游标会让本机用量摄取失步。（[#6147](https://github.com/farion1231/cc-switch/pull/6147)、[#6129](https://github.com/farion1231/cc-switch/issues/6129)）

#### 恢复备份现在会重建依赖数据库的一切

恢复 `.db` 备份此前只改数据库——每个应用的 live 配置保持恢复前内容，直到下次手动切换供应商；SQL 导入与云下载后的收尾例程还跑在一个一次性状态对象上、缓存失效谁也够不着。所有恢复路径现在把恢复后的数据库向外投影——除 Pi 外每个受管应用的 live 配置（Pi 的 `models.json` 仍是事实源、下次启动反向导入）、各应用提示词文件、运行时日志级别与托盘用量缓存——并在恢复行之上重新应用你本地的设置文件与用户自改的模型定价；一个应用失败不再静默跳过其余。（[#6147](https://github.com/farion1231/cc-switch/pull/6147)、[#6129](https://github.com/farion1231/cc-switch/issues/6129)）

#### 用量趋势图跨年时高亮与提示框终于一致

跨多年的区间上，悬停会高亮一个年份的点、提示框却描述另一个年份：图表用本地化的 MM/DD 文本作 X 轴键，不同年份的桶共享同一分类值，图表库的活动点查找返回首个匹配——高亮吸到早年份的点、提示框跟着光标走（绘制的点本身从来没错）。X 轴现在以后端完整的桶时间戳为键，刻度标签与提示框分别解析（跨年区间显示年份）。（[#6337](https://github.com/farion1231/cc-switch/pull/6337)、[#6302](https://github.com/farion1231/cc-switch/issues/6302)）

#### 火山方舟：Agent Plan 预设终于指向 Agent Plan

以 Agent Plan 命名的预设在关键处指向 Coding Plan——端点与邀请链接——而两个计划是配额不互通的独立订阅。现拆分为六应用各两个预设：Agent Plan 走 `/api/plan[/v3]`（Codex 上原生 Responses）、Coding Plan 走原有 `/api/coding[/v3]`。计划配额检测放宽为识别 Agent Plan 端点，对存量供应商立即生效；预设本身作用于新建供应商——持有旧供应商的 Agent Plan 订阅者请重建或修改 Base URL。（[#6070](https://github.com/farion1231/cc-switch/issues/6070)、[#6448](https://github.com/farion1231/cc-switch/issues/6448)）

#### 思考开关与推理档位的一批方言修正

- **ModelScope / Novita / Nvidia 的思考开关方言**：三个聚合平台预设都声明了它们谁也没文档化的智谱式 `thinking:{type}` 对象——ModelScope 与 Novita 上开关无效，Nvidia NIM 上注入字段可能被整体拒绝。前两家改发文档化的 `enable_thinking` 布尔值；Nvidia 的开关整个撤下——真正的控制不在该参数可及之处。平台推断表新增 ModelScope 分支，无存储声明的手建 ModelScope 供应商立即得到纠正。
- **StepFun 推理强度到达 step-3.7-flash**：推断分支此前只给 2603 后缀模型 effort，Codex 里选的档位对 step-3.7-flash 被静默丢弃；现在原样透传 low/medium/high，2603 系保持两档映射，无后缀的 step-3.5-flash 刻意不发 effort 字段——StepFun 没有为它文档化任何强度控制。
- **OpenCode Zen 推理档位到达网关**：路由模式下 Codex 里选的档位从未按原样到达网关——GLM/Kimi/MiMo 模型上代理回落到模型厂商启发式、丢档位、发网关不认的智谱式字段，DeepSeek 模型上发的是 DeepSeek 方言强转后的值。`opencode.ai` 平台规则现在发顶层 `reasoning_effort`，按各模型声明的档位钳制，无强度控制的模型不发而不是瞎猜。存量供应商需重加一次预设携带逐模型档位表。（[#6123](https://github.com/farion1231/cc-switch/pull/6123)、[#6112](https://github.com/farion1231/cc-switch/issues/6112)）
- **SiliconFlow 与 ModelScope 预设指向不存在的模型**：厂商目录盘点发现 SiliconFlow 预设携带两站都没有的 MiniMax id（首个请求即 400「Model does not exist」），ModelScope 预设指向其免费通道不可用的 GLM id。现改为 `Pro/MiniMaxAI/MiniMax-M2.5`（.cn）、`MiniMaxAI/MiniMax-M3`（.com，真实 1M 窗口）与 `ZhipuAI/GLM-5.2`，覆盖七个应用。

#### 用量与定价的一批修正

- **DeepSeek 缓存命中在 Chat 路径被计为零**：只转发 DeepSeek 文档字段 `prompt_cache_hit_tokens`、不镜像进 OpenAI 式字段的中转商，其缓存命中被记为 0、命中 token 按新输入计价高估成本。该字段现居标准回退链末位，用量解析与合成的 Codex 用量都覆盖。（[#6126](https://github.com/farion1231/cc-switch/pull/6126)、[#6073](https://github.com/farion1231/cc-switch/issues/6073)）
- **Grok Build 对话不再因缺用量字段失败**：Chat 上游不报缓存 token 的每一轮都以「missing field `input_tokens_details`」失败——报告中的 GLM-5.2 上游恒发 `cached_tokens: 0`，即每轮必炸。Chat→Responses 用量翻译此前只在有缓存 token 时发出该对象，而 Grok 客户端要求它必在；现在恒发出，流式路径同样。（[#6423](https://github.com/farion1231/cc-switch/pull/6423)、[#6140](https://github.com/farion1231/cc-switch/issues/6140)）
- **智谱配额层级在 CREDIT_LIMIT 改名后重新出现**：智谱把境内端点的配额条目类型从 `TOKENS_LIMIT` 改名 `CREDIT_LIMIT`，解析器只认旧值、丢掉全部层级、面板空白。两个值现在都接受。（[#6160](https://github.com/farion1231/cc-switch/pull/6160)、[#6153](https://github.com/farion1231/cc-switch/issues/6153)）
- **Grok 4.5 缓存价修正；Grok 4.6 与一个 DeepSeek 别名补价**：`grok-4.5` 被错播成 grok-4.6 的 $0.50 缓存读取价，修正为实际的 $0.30 并守护式修复存量库。`grok-4.6` 按 $2/$6、缓存读取 $0.50 播种——基础档：xAI 对超过 200K 提示的 Grok 4.5/4.6 全费率翻倍而价格表没有档位列，长上下文 Grok 请求的读数约为账单一半。`deepseek-v4-flash-0731`——id 归一器剥不掉的 4 位日期变体、匹配不到任何价格行、一直按 $0 计费——获得自己的行；其历史 $0 行按现行价回填，该模型历史合计因此上升。

#### 其他修复

- **文件丢失的 Skill 显示为可更新**：更新检查此前只信数据库缓存的内容哈希、从不看文件系统——文件没了的 Skill（典型场景：跨机数据库恢复只搬行不搬文件）永远报「无更新」，唯一出路是卸载重装。检查现在先确认 Skill 目录存在；缺目录显示为可更新、安装即重建文件。覆盖仓库安装的 Skill——本地创建的 Skill 不做更新检查，文件缺失仍需手动重加。
- **OpenClaw「设为默认」会询问模型并保留你的后备链**：设为默认此前总是取首个模型、并用合成链替换 `openclaw.json` 里已有的后备链。多模型供应商现在弹出选择器，写入合并进既有默认模型块、保留后备链与未知键。（[#6201](https://github.com/farion1231/cc-switch/pull/6201)）
- **用户自有的 Codex `model_catalog_json` 不再被覆盖**：切换供应商此前无条件把 `~/.codex/config.toml` 的 `model_catalog_json` 指向应用生成的目录、丢弃自定义目录路径。指针现在只在缺失或已是 CC Switch 自有文件名时才认领。仅防今后——被早期版本改写过的指针不会被还原，见升级提醒。（[#6087](https://github.com/farion1231/cc-switch/pull/6087)）
- **镜像的 DeepSeek Codex 目录恢复尖括号文本**：内置的 DeepSeek 官方 Codex 目录镜像提取时先做了 HTML 反转义再剥标签，四个 harness 字符串里的字面尖括号文本被当标记吞掉——`base_instructions` 里的一句指令与一个 markdown 链接示例、两个模型的消息模板都被损坏。镜像恢复逐字节保真，存量 DeepSeek 原生 Responses 供应商在下次切换时自动拾取、无需重存。

---

### 安全加固

#### 模型拉取报错不再回显凭据

失败的「拉取模型」调用可能把 API key 反射进可见的错误信息，其他位置的脱敏也只对 8 个字符以上的密钥生效。拉取错误体现在经过严格脱敏——API key 与本版新支持的自定义请求头值，短至 1 个字符也隐藏——覆盖所有应用的供应商表单。拉取本身还为 Pi 变得格式感知：凭据头随供应商的 API 格式走，支持校验过的自定义请求头、包括仅请求头认证。（[#6064](https://github.com/farion1231/cc-switch/pull/6064)）

---

### 升级提醒

#### 本版包含数据库迁移，降级需还原备份

schema 从 v16 迁移到 v17（Pi 导入器的会话用量去重账本），迁移前自动创建备份。本版运行过一次后，旧版 CC Switch 会拒绝打开数据库——降级需还原该备份。

#### Pi 首次启动会导入既有供应商并回填历史用量

Pi 默认作为新应用页签出现。首启时 `~/.pi/agent/models.json` 里已写入的供应商被导入为可管理卡片；首次用量同步扫描所有可发现的 Pi 会话并回填历史用量，**看板总数可能跳涨**。Pi 自己的登录、默认供应商与默认模型永不触碰。配置为相对路径的 Pi `sessionDir` 无法枚举——会话浏览与用量导入请设绝对路径。

#### v3.19.2 的 WSL 用户请直接升级

如果你在 v3.19.2 上使用 WSL 托管的配置目录，该版本无法更新或切换已有配置——请直接升级到本版。

#### MSI 存量垃圾注册表键不会被清理

从 v3.4.0 到 v3.19.2 之间任何 MSI 安装过的 Windows 机器，升级后仍保留过期的 `HKCU\Software{{manufacturer}}{{product_name}}` 键；本修复不删除它。想清掉请用 regedit 手动删除——注意删除可能触发一次性的 Windows Installer 修复弹窗，因为它曾被注册为安装的键路径。

#### 部分 ChatGPT 账号需要重登一次

本版之前登录进认证中心的 ChatGPT 账号早于 id_token 持久化，会显示「需要重新登录」徽章；绑定到供应商卡之前请重登一次。被修复前的接管恢复缺陷抹掉的 ChatGPT 登录同样不会被找回——跑一次 `codex login` 即可。

#### 故障转移队列里的官方卡被移出

如果内置的 Codex 官方卡在你的自动故障转移队列里，它现在会被过滤，Auto 模式不会从官方卡启动；请选一个第三方 Codex 供应商作为主选。

#### WSL / exFAT 上停止 Codex 接管改为拒绝恢复

在 WSL 或 exFAT 配置目录上，停止 Codex 接管现在以明确的「文件系统不支持安全恢复」报错拒绝执行，而不是冒险写出半份 auth 文件。不会删除任何东西，但接管前的凭据也**不会被写回**——之后请重跑 `codex login`，或把 Codex 目录放在支持安全探测的文件系统上。

#### 预设改动只作用于新建供应商（例外见文末）

存量供应商保留创建时的配置。本版涉及：火山 Agent Plan 端点、ModelScope/Novita/Nvidia 思考方言、Kimi 推理强度、BytePlus 原生 Responses、SiliconFlow/ModelScope 模型 id 替换、OpenCode Go 直连与 1M 窗口、预填的推理档位、RunAPI 新域名。重新从预设创建（或手动改相应字段）即可获得。**立即对存量供应商生效的例外**：Kimi 透传变更、无存储声明供应商的平台推断修正（ModelScope、StepFun、opencode.ai）、火山 Agent Plan 端点的配额检测、DeepSeek 官方目录修复（下次切换时）。

#### 被改写过的 `model_catalog_json` 指针需要手动指回一次

早期版本已改写过 `~/.codex/config.toml` 里 `model_catalog_json` 的用户，本版不会还原你原来的指针——手动指回你自己的文件一次，此后它不再被动。指向用户自有文件期间，CC Switch 的逐供应商模型表（显示名、上下文窗口、推理档位）不会到达 Codex。

#### Grok Build 保存表单会钉住 `api_backend`

经表单保存存量 Grok Build 供应商会把其存储配置的 `api_backend` 钉为 `responses`——当前供应商立即写入 live 配置，其余供应商在下次切换到它时生效；上游协议改经高级 → 上游格式设置。

#### IME 缺陷已存坏的文本需要重新编辑

本版之前被输入法缺陷弄坏的文本仍留在数据库与 live 配置里——把受影响的供应商名称/密钥/模型字段重新编辑一次即可。

#### DeepSeek V4 成本读数将显著上升

看板中 DeepSeek V4 今后的成本大约：输入 3 倍、输出 4.5–4.7 倍、缓存读取 5 倍（Flash）到 12 倍（Pro）——这是厂商新的峰值档牌价，不是统计口径变化。成本在记录时冻结，历史不会重新计价——例外是此前无价的 `deepseek-v4-flash-0731` 行从 $0 按现行峰值价回填，这些历史合计会偏高。你手动改过的价格永不触碰。Gemini 3.7 Flash 按厂商标注持续到 2026 年底的介绍价播种。

#### 备份与恢复行为变化

早期版本导出的 SQL 备份保留其原有的保真损失——依赖精确往返请导出一份新备份。截断或缺核心表的 SQL 文件现在在导入时被拒绝（早期版本可能会接受）；恢复 `.db` 备份现在会按恢复后的数据库重写除 Pi 外所有受管应用的 live 配置（此前只改数据库）。启用 WebDAV/S3 自动同步后，项目 Profile 的编辑现在也会排队上传快照。

#### WebSearch 不可表达的约束显式报错

Claude Code WebSearch 请求携带 Responses API 无法表达的约束时（`blocked_domains`、非直连调用方、`response_inclusion`、或未强制工具时在 Codex OAuth 上带 `max_uses`），现在显式报错而不是搜得比要求更宽；Chat 格式上游仍不支持托管 WebSearch。

#### Kimi 端点升级后若报思考类 400

先检查重加预设后新发送的 `thinking` / `reasoning_effort` 字段——Moonshot 的参数文档与其 Codex 接入指南对 kimi-k3 是否接受 `thinking` 说法相反，预设按接入指南执行。只有「要求回传思考历史」形态的 400 才指向已移除的历史注入。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

这一版 69 个提交里有 38 个来自 11 位外部贡献者——本版的三条主线全部有外部贡献者的深度参与。

#### 代码贡献

- 感谢 @SaladDay——19 个提交，本版最大贡献者：Pi 整条主线（[#6064](https://github.com/farion1231/cc-switch/pull/6064)、[#6463](https://github.com/farion1231/cc-switch/pull/6463)）、Codex 多账号整条主线（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)、[#6506](https://github.com/farion1231/cc-switch/pull/6506)、[#6537](https://github.com/farion1231/cc-switch/pull/6537)）、十个 PR 的表单一致性打磨、Windows 启动闪屏修复（[#6252](https://github.com/farion1231/cc-switch/pull/6252)）与 Grok Build 用量字段修复。
- 感谢 @YUZHEthefool：备份与同步两波加固（[#6146](https://github.com/farion1231/cc-switch/pull/6146)、[#6147](https://github.com/farion1231/cc-switch/pull/6147)）——「修复」章节的三大数据可靠性条目尽出于此；还有 Windows CLI 检测大修（[#6284](https://github.com/farion1231/cc-switch/pull/6284)）、模型选择器模糊搜索（[#6285](https://github.com/farion1231/cc-switch/pull/6285)、[#6353](https://github.com/farion1231/cc-switch/pull/6353)）、智谱 CREDIT_LIMIT 与 Grok Build 表单对齐。
- 感谢 @allenxu09：v3.19.2 WSL 写入回归的热修（[#6232](https://github.com/farion1231/cc-switch/pull/6232)）与真实 WSL2 文件系统的 CI 覆盖（[#6233](https://github.com/farion1231/cc-switch/pull/6233)）——修完还把同类缺陷的测试缺口补上了。
- 感谢 @Program120：WebSearch 与 Alpha Search 的代理桥接（[#5681](https://github.com/farion1231/cc-switch/pull/5681)），一个人打通了本版第三条主线。
- 感谢 @stofancy：Codex 目录逐模型推理档位（[#6228](https://github.com/farion1231/cc-switch/pull/6228)）——本版思考档位整轮梳理的地基。
- 感谢 @zayokami：OpenCode Zen 推理档位路由（[#6123](https://github.com/farion1231/cc-switch/pull/6123)）、DeepSeek 缓存命中统计（[#6126](https://github.com/farion1231/cc-switch/pull/6126)）与 Grok Build 文案修正（[#6511](https://github.com/farion1231/cc-switch/pull/6511)）。
- 感谢 @yovinchen：macOS 输入法腐坏修复及其加固（[#6333](https://github.com/farion1231/cc-switch/pull/6333)、[#6507](https://github.com/farion1231/cc-switch/pull/6507)）。
- 感谢 @Hexc01：用量趋势图跨年错位修复（[#6337](https://github.com/farion1231/cc-switch/pull/6337)）。
- 感谢 @misaka-myu：尊重用户自有 `model_catalog_json`（[#6087](https://github.com/farion1231/cc-switch/pull/6087)）。
- 也感谢 @hu-miao 与 @jiekouai 分别贡献各自平台的预设（[#6239](https://github.com/farion1231/cc-switch/pull/6239)、[#6356](https://github.com/farion1231/cc-switch/pull/6356)）。

#### 问题反馈

- 感谢 @vxzhong 在 [#6188](https://github.com/farion1231/cc-switch/issues/6188) 对 WSL 写入回归的报告——os error 50 的精确定位直接框定了热修方向。
- 感谢 Windows CLI 检测五 issue 家族的各位：@RonsonNamek（[#6061](https://github.com/farion1231/cc-switch/issues/6061)）、@gaoqiong001（[#6278](https://github.com/farion1231/cc-switch/issues/6278)）、@lovelyhjqhs（[#6047](https://github.com/farion1231/cc-switch/issues/6047)）、@baoyu0（[#4366](https://github.com/farion1231/cc-switch/issues/4366)）——@jiangliushi666 更早在 [#4701](https://github.com/farion1231/cc-switch/pull/4701) 就指出了 PATH 探测顺序问题。
- 感谢 @HyskoaMorroh 报告接管恢复抹掉 ChatGPT 登录（[#6277](https://github.com/farion1231/cc-switch/issues/6277)）、@CacinieP 以精确复现报告输入法腐坏（[#6308](https://github.com/farion1231/cc-switch/issues/6308)）、@FishV6A 报告启动闪屏（[#6182](https://github.com/farion1231/cc-switch/issues/6182)）、@Destiny4073 报告 MSI 注册表错写（[#6283](https://github.com/farion1231/cc-switch/issues/6283)）。
- 感谢 @totoneei（[#6302](https://github.com/farion1231/cc-switch/issues/6302)）、@zju-zhanglu（[#6153](https://github.com/farion1231/cc-switch/issues/6153)）、@xiaoyu753（[#6073](https://github.com/farion1231/cc-switch/issues/6073)）、@GengchenXU（[#6140](https://github.com/farion1231/cc-switch/issues/6140)）、@HOnnTaka（[#6112](https://github.com/farion1231/cc-switch/issues/6112)）、@Xiao0219（[#6171](https://github.com/farion1231/cc-switch/issues/6171)）、@STEVENTAN100（[#6181](https://github.com/farion1231/cc-switch/issues/6181)）、@20130101（[#6070](https://github.com/farion1231/cc-switch/issues/6070)）与 @leoncdq（[#6448](https://github.com/farion1231/cc-switch/issues/6448)）——用量、配额与档位的一整批修正都始于这些报告。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.20.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.20.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.20.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.20.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.20.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.20.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.19.2] - 2026-08-06

> 这一版的主线是**把数字算对、把边界扎紧**：Codex 用量统计修掉一个会把交错计数器文件多算数倍的缺陷——升级后新数据即刻正确，历史虚高可用一次手动重建回正（见「升级提醒」）；一轮六项安全加固把用量脚本、会话日志、目录文件与代理缓冲响应体的无界读取全部封顶。日常顺手的部分也补齐了：MCP / 提示词 / Skills 面板可以搜索，MCP 与 Skills 还能按应用一键批量开关；认证中心逐账号显示 ChatGPT 订阅用量；OMO 用户拿回可用的集成。两条写盘路径批量化之后，大数据库的备份导入、自动同步与用量重导入不再动辄卡住。本版**没有数据库迁移**。

### 重点内容：你现在可以

- **拿到正确的 Codex 用量数字**：真实日志里存在计数器交错的文件——同一份快照被网关换着限额桶反复重播，或两个累计计数器交替出现——旧算法会把它们当成新增量，现场文件实测有 6 到 8 倍虚高。修复经近 1,900 份真实会话文件回放验证，与独立重算的理想值偏差 0.001%。历史数据不会被自动改写，回正方法见[升级提醒](#codex-历史用量虚高需手动重建一次)。
- **在 MCP、提示词、Skills 面板里直接搜索**：三个面板都有了搜索框；MCP 与 Skills 列表上的应用徽章还变成了三态开关，一键把某个应用在整张列表上批量启用或停用（[#5954](https://github.com/farion1231/cc-switch/issues/5954)、[#5935](https://github.com/farion1231/cc-switch/issues/5935) 都是用户之声）。
- **让新版 Claude Code 直接进入 Copilot 接管的会话**：新版 Claude Code 对不认识的 API key 会弹确认框、且默认选中「No (recommended)」，此前接管写入的占位符正好撞上它，用户看到的是一个未登录的会话。现在改写 `ANTHROPIC_AUTH_TOKEN` 占位符，零弹窗直接进入。
- **继续用 CC Switch 管理 OMO**：OMO 4.19.3 起配置统一进 `~/.omo/omo.jsonc`，旧文件不再被读取，此前的供应商切换看似成功、实则全部落空。现在检测到统一配置文件（`omo.jsonc` 或 `omo.json`）就写进它的 `"[opencode]"` 分区。OMO 表单的模型选择器还会合并 `opencode models` 实际报告的运行时模型。
- **在认证中心看到每个 ChatGPT 账号的订阅用量**：多账号场景下不再需要逐个切换查看。
- **在大数据库上不再动辄卡住**：备份导出改为批量 INSERT、同步恢复改为单事务——此前每行一次 fsync 正是自动同步周期性卡顿的元凶；Codex 用量全量重导入在真实语料上从 36.3 秒降到 11.1 秒（macOS），Windows 收益更大。
- **看到被网关吞掉的工具调用，而不是被静默晾在原地**：第三方 Chat 网关返回缺函数名的工具调用时，转换层此前把它们丢掉还报「本轮完成」，Codex 于是无声地结束了循环。现在这种情况会明确报错，且丢弃点带结构化日志，[#4341](https://github.com/farion1231/cc-switch/issues/4341) 这类问题终于可以从真实流量里诊断。
- **让 Hermes 提示词真正生效**：写入 Hermes 实际加载的 `~/.hermes/SOUL.md`，而不是它从不读取的 `AGENTS.md`。
- **装上此前装不了的 Skill**：ast-grep 这类带同名空壳目录的仓库能装了；skills.sh 嵌套 Skill 的 README 链接不再 404（存量记录需重装一次恢复，见[升级提醒](#嵌套-skill-的存量记录需要重装一次)）。

---

### 使用攻略

本版的改动集中在用量统计与扩展管理面板上，建议结合以下文档了解：

- **[用量统计](/zh/docs?section=proxy&item=usage)**：用量看板的数据来源与统计口径，理解交错计数器多算是怎么发生的、什么情况下需要手动重建。
- **[MCP 管理](/zh/docs?section=extensions&item=mcp)** 与 **[Skills 管理](/zh/docs?section=extensions&item=skills)**：新的搜索与批量开关所在的两个面板。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.19.2 是一次以正确性为主的维护版本，主线有三条。第一条是把数字算对：Codex 会话导入器在计数器交错的文件上会把用量多算数倍（[#3011](https://github.com/farion1231/cc-switch/issues/3011)），本版换用「优先取每轮增量、按完整签名识别重播」的算法，并以近 1,900 份真实会话文件的回放验证收口；备份与用量导入两条写盘路径同时批量化，大数据库导入卡顿显著缓解（[#2100](https://github.com/farion1231/cc-switch/issues/2100) 或将受益）。

第二条是把边界扎紧：一轮外部贡献的安全加固把用量脚本运行时、Grok 会话日志、Codex 目录文件与代理缓冲响应体的无界读取全部封顶，深链导入确认框补上两个此前收集却不显示的凭据字段。第三条是把日常顺手的东西补齐：MCP / 提示词 / Skills 三个面板的搜索、MCP 与 Skills 的批量应用开关、认证中心的逐账号订阅用量，以及 OMO 的统一配置与运行时模型两项适配。此外还有 Copilot 登录、Hermes 提示词、Skill 安装等七个具体故障修复。本版**没有数据库 schema 迁移**（版本号保持 v16），升级轻量。

**发布日期**：2026-08-06

**更新规模**：24 commits | 109 files changed | +12,340 / -1,897 lines

---

### 新功能

#### 管理面板：搜索与批量应用开关

MCP、提示词、Skills 三个面板都有了共享的搜索框——按 Esc 清空，且只在有内容时拦截全局返回快捷键，不影响你平时的操作习惯。MCP 与 Skills 列表顶部的应用计数徽章变成了三态开关按钮：一键把某个应用在整张列表上批量启用或停用，逐条点开关的日子结束了（[#5954](https://github.com/farion1231/cc-switch/issues/5954)、[#5935](https://github.com/farion1231/cc-switch/issues/5935)）。

批量操作刻意**串行执行**而不是并发——每个应用的 live 配置是单个文件，并发写会互相覆盖；失败的条目会被收集起来一次性报告。批量开关作用于**整张列表**而不是搜索过滤后的子集，避免「以为只开了过滤结果、实际状态不明」的歧义。

底层还顺手修掉两个数据层的老问题：MCP 开关从「读整行、改内存、写整行」改为单列原子 UPDATE，两个应用几乎同时切换时不再互相丢失更新；Skill 更新落库前会重新确认记录仍然存在、安装代数未变，慢速更新任务不再可能复活一个刚被卸载的 Skill。搜索索引是显式白名单——环境变量与请求头**永远不进**可搜索文本。

#### 认证中心：逐账号订阅用量

设置 → 认证中心现在给每个 ChatGPT（Codex OAuth）账号内联显示订阅用量，复用供应商卡片页脚已有的查询——按账号去重、缓存五分钟、挂载时拉取一次不轮询。多账号用户不用再逐个切换查看余量。（[#4887](https://github.com/farion1231/cc-switch/pull/4887)）

#### OMO 模型选择器合并运行时模型

OMO 表单的模型选择器此前只有静态列表；现在还会运行 `opencode models`，把本机安装的 OpenCode 实际报告的模型合并进来。这个辅助进程被刻意关进沙箱：禁用项目级配置发现、工作目录钉死在 OpenCode 配置目录——打开一个表单绝不会执行某个项目的 `.opencode/` 插件；整个过程限时 20 秒，超时后杀掉完整进程树（macOS / Linux 用进程组，Windows 用 `taskkill /T`，WSL 在发行版内部用 `timeout`）。任何失败都回落到静态列表并弹提示。（[#5522](https://github.com/farion1231/cc-switch/pull/5522)）

#### Qwen3.8 Max 内置定价

`qwen3.8-max` 按官方牌价播种：每百万 token 输入 $2 / 输出 $6，缓存读取 $0.25，缓存写入 $2.50（输入价的 125%，官方显式上下文缓存费率）。按「不存在才插入」播种，你自己改过的价格不受影响。（[#6053](https://github.com/farion1231/cc-switch/pull/6053)）

---

### 变更

#### 预设清单维护

NekoCode 与 Unity2.ai 的合作伙伴预设从所有应用、README 与语言文件中移除；七牛预设的排序调整。

---

### 修复

#### Codex 用量在计数器交错时被多算（最高数倍）

会话导入器此前从单一高水位线对累计值求差——一份文件里只有一个单调计数器时这是对的，但真实日志里存在两种交错形态：网关把同一份**未变化**的快照换着限额桶反复重播，以及两个真正不同的累计计数器交替出现。旧算法在这两种形态上都会把重播或交替当成新增量，现场文件实测有 6 到 8 倍虚高。

现在导入器优先读取每个事件显式携带的「本轮用量」，并按完整 token 签名识别重播。去重刻意收窄：一份快照只与**同一来源自己的上一份签名**或**紧邻的前一个 token 事件**比对——不与其它来源的旧签名比对，因为合法的计数器重置会重现旧数值，扫全表会把它误吞。只有累计值的旧格式回退到单一全局基线，语义与从前一致。

修复用近 1,900 份、共 1.7 GB 的真实会话文件回放验证：与独立重算的理想值偏差 0.001%，残余差异全部是旧算法把计数器重置截断吞掉、新算法合法救回的请求。历史数据刻意不改写——回正方法见「升级提醒」。（[#3011](https://github.com/farion1231/cc-switch/issues/3011)、[#3015](https://github.com/farion1231/cc-switch/issues/3015)）

#### 被丢弃的工具调用不再伪装成「本轮完成」

第三方 Chat 网关偶尔会返回**缺函数名**的工具调用，Chat → Responses 转换层此前把它们静默丢弃、还照样报告本轮 `completed`——Codex 看到一个「成功但无事可做」的回合，就安静地结束了智能体循环，一个本可诊断的上游故障变成了无声停摆。

现在，当一轮里的工具调用全部被丢弃、没有任何可用项时，流式路径发出 `response.failed`，非流式路径报转换错误；判定挂在 `status == "completed"` 上，`finish_reason: length` 的截断保持自己的 `incomplete` 语义不受影响。三个丢弃点都会记录结构化、不含内容的日志字段——是否有 call id、参数字节数、结束原因——[#4341](https://github.com/farion1231/cc-switch/issues/4341) 这类问题终于可以从真实流量里诊断。含有效工具调用的回合、纯文本回合与截断回合行为不变。

#### OMO 的配置写进了它不再读取的文件

OMO 4.19.3 把配置统一进 `~/.omo/omo.jsonc`（其次 `omo.json`），迁移时会把旧的按应用文件改名挪走。此后 CC Switch——只认识旧路径——一直在写一个不在 OMO 配置链上的文件，供应商切换看似成功、实则全部落空（[#5945](https://github.com/farion1231/cc-switch/issues/5945)）。

现在检测到统一配置文件就把 OpenCode 配置写进 OMO 的 `"[opencode]"` 分区——并且**只写在这里**，因为 OMO 对根层 schema 严格校验，任何未知根键都会让它丢弃整份文件。写入把文档当 JSON5 对待：注释、键序与行尾原样保留，内容没变化就不落盘；每次写出前还会把结果重新解析、与预期做语义比对——如果序列化会损坏文档，写入被拒绝、原文件原样保留，绝不落盘一份坏文件（已知触发场景见「升级提醒」）。同一改动还把所有受管应用在 Windows 上的原子写入换成 `ReplaceFileW`，堵上了旧「先删后改名」序列里目标文件短暂不存在的窗口。

#### Copilot 接管在新版 Claude Code 上进不了登录态

新版 Claude Code 对不认识的 API key 会弹确认框、默认选中「No (recommended)」——Copilot 接管此前写入的 `ANTHROPIC_API_KEY` 占位符正好撞上它：按推荐走，key 被忽略，用户面对的是一个未登录的会话。接管现在改写 `ANTHROPIC_AUTH_TOKEN` 占位符，零弹窗直接进入；在供应商表单高级区显式选择了 `ANTHROPIC_API_KEY` 字段的供应商保持旧行为。Copilot 转发路径还补上了其它路径早就有的 `[1M]` 上下文标记剥离，`claude-*[1M]` 形态的模型 ID 不再原样发给 GitHub 的 API。（[#5832](https://github.com/farion1231/cc-switch/pull/5832)）

#### Hermes 提示词写错了文件名

Hermes 从 `~/.hermes/` 加载的身份文件是 `SOUL.md`，从不在那里找 `AGENTS.md`——后者是项目级上下文，从工作目录向上发现。CC Switch 的提示词管理从加入 Hermes 支持那天起写的就是 `~/.hermes/AGENTS.md`，启用 Hermes 提示词产出的是一个死文件。现在读写 `~/.hermes/SOUL.md`，既有的回填机制照常生效：你自己写过的 SOUL.md 会先导入数据库再被替换。（[#5777](https://github.com/farion1231/cc-switch/issues/5777)）

#### 带同名空壳目录的 Skill 仓库装不上

安装 ast-grep 官方 Skill 报「缺少 SKILL.md」：这个仓库在根下有一个与 Skill 同名的空壳目录，真正的 Skill 嵌套在更深处，而解析器返回了第一个名字匹配的目录。源目录解析现在以 SKILL.md 本身为锚点——没有它的目录绝不会被选中——顺带修好了同类仓库上「更新检查永远报有更新」的幻影提示。（[#4141](https://github.com/farion1231/cc-switch/issues/4141)）

#### skills.sh 嵌套 Skill 的 README 链接 404

skills.sh 的发现流程只报告 Skill 的末级目录名；安装时能解析出真实的嵌套目录，但入库的 README 链接仍按目录名猜测构建，点开就是 404。链接现在从安装器**实际解析出的目录**生成。修复只作用于安装链路——旧版本写入的记录要重装一次才能恢复，见「升级提醒」。（[#6111](https://github.com/farion1231/cc-switch/issues/6111)）

#### 全部应用启用时头部按钮被裁掉

所有应用页签、项目切换器与接管开关同时显示时，头部溢出，「添加供应商」按钮被裁掉。主要操作现在固定在不收缩的区块里，应用切换器变成宽度感知：放不下的应用折叠进「更多」弹出层，当前应用始终可见。

#### 路由状态动画在后台空耗 GPU

路由状态指示器的脉冲动画在窗口失焦时照常运行，为一个纯装饰效果持续占用 GPU。现在窗口焦点通过 data 属性与 CSS 控制心跳——失焦时动画冻结在完整不透明度，系统的「减少动态效果」偏好则完全禁用它。数据轮询不受影响，暂停的只是装饰。（[#5767](https://github.com/farion1231/cc-switch/pull/5767)）

---

### 安全加固

#### 无界读取全部封顶，确认框不再隐藏字段

一轮六项的外部贡献加固（[#5919](https://github.com/farion1231/cc-switch/pull/5919)）：

- **用量脚本限资源限时**：用量脚本可以经深链或同步的数据库到达本机，此前跑在没有任何限制的 JS 运行时上，一句 `while(true)` 就能把后端线程永远挂死。现在运行时强制 5 秒中断、16 MiB 内存与 256 KiB 栈上限。
- **Grok 会话日志读取设界**：跳过超过 50 MiB 的文件，目录递归限深 16 层且不再跟随符号链接——`~/.grok/sessions` 下的一个符号链接环此前能造成栈溢出。
- **Codex 模型目录路径收紧**：`model_catalog_json` 此前只看文件名就信任任意绝对路径；现在必须解析到 Codex 配置目录之内——`canonicalize` 之后复查一遍，符号链接逃不出去——单次读取上限 32 MiB。
- **代理缓冲响应体封顶**：会被完整收集的响应体——非流式响应、错误响应与需要整体校验的路径——上限 128 MiB，并且在分块到达时即时累计、越限立即断开连接，而不是先收完再比较；流式路径（透传与流式转换）本就不整体缓冲，不设总量上限。
- **解压预算前置**：解压配额加在解码器读取侧，gzip、deflate、zstd、brotli 全覆盖，压缩炸弹无法不受控地膨胀；越限响应映射为独立的 502，不会被误判为可重试的网络错误。
- **深链确认框补上两个字段**：供应商导入确认框此前会解析并持久化 `usageAccessToken` 与 `usageUserId`，却从不显示它们；现在两个字段都在批准前展示，令牌照常脱敏。

---

### 性能

#### 备份：导出批量化，恢复单事务

两个方向各有一个独立的成本。**导出侧**此前每行数据一条 INSERT，导入大备份时 SQLite 要逐条解析、准备、销毁数万条语句；现在按 200 行 / 1 MB 一批生成多行 INSERT，语句数少两个数量级，备份文件本身也缩小约 4 倍。**恢复侧**，每次 WebDAV / S3 同步导入后要把保留在本地的表逐行写回，此前每一行都是一个隐式事务——每行付一次完整的日志写入与 fsync，正是大库自动同步周期性卡住应用的元凶；现在整个恢复在单个事务内完成。

旧格式的单行备份照常导入，新格式也在所有随应用分发的 SQLite 支持范围内，跨版本双向兼容。[#2100](https://github.com/farion1231/cc-switch/issues/2100) 报告的跨机导入卡死很可能因此缓解——欢迎在该 issue 反馈实测结果。（[#6122](https://github.com/farion1231/cc-switch/pull/6122)）

#### Codex 用量全量重导入提速约 3 倍，Windows 收益更大

全量重导入——导入 v16 之前的 SQL 备份、跨机恢复后游标不匹配、或手动重建时触发——在大语料上会把一个 CPU 核心跑满数分钟：每个 token 事件各自构成一个自动提交事务，每行付一次完整的日志创建 / fsync / 删除循环；每个归档文件还要跑一条用不上索引的游标继承查询。

现在事件按 1,000 条一批提交，批间释放连接锁，界面查询得以插队；游标在与最后一批相同的事务里推进，崩溃永远不会让游标领先于数据；游标与模型定价每趟预载一次，热点语句预编译缓存。1,920 份 / 1.7 GB 的真实语料在 macOS（release 构建）上从 36.3 秒降到 11.1 秒；Windows 上每行 fsync 开销约数毫秒，绝对收益大一个数量级。改动前后回放同一语料验证等价：82,000 行导入结果在所有导出列上逐字节一致，导入 / 跳过计数完全相同。

---

### 升级提醒

#### 本版没有数据库迁移

v3.19.2 不含 schema 迁移（版本号保持 v16），不会触发升级前备份，升级即用。

#### Codex 历史用量虚高需手动重建一次

交错计数器修复**只保证今后正确**：历史行刻意不改写，也没有自动重建。如果你的看板里 Codex 数字高得离谱、且会话文件带交错形态，升级后到 **用量页 → Codex 用量维护 → 「重建 Codex 用量」** 手动重建一次即可——重建前会自动备份数据库；已删除的会话日志对应的历史无法重新导入。本版的导入提速让这次重建比以往快约 3 倍。

大多数安装不受影响：不含交错形态的数据上，新旧算法的差异在千分之一以内。

#### 嵌套 Skill 的存量记录需要重装一次

通过 skills.sh 安装、README 链接 404 的存量 Skill，卸载后重装即可恢复正确链接；原地「更新」不会重写它。

#### 升级后的首次同步会整体重传一次备份文件

备份 dump 的格式变了，而同步协议把它当作整体哈希的不透明工件，所以升级后第一次 WebDAV / S3 同步会完整重传一次 `db.sql`——一次性、无害。

#### Copilot 占位符在下次接管写入时生效

`AUTH_TOKEN` 占位符在接管下一次重写 live 配置时生效——切换供应商或重启接管即可。在供应商表单高级区显式选过 `ANTHROPIC_API_KEY` 字段的供应商不受影响，你的选择原样保留。

#### OMO 统一配置按文件存在性检测

判定依据是文件是否存在、而不是 OMO 版本：`~/.omo/omo.jsonc`（或 `omo.json`）存在时就地编辑它；两者都不存在时照旧写传统的 OpenCode 层文件。已知限制：如果统一配置文件里含**块注释**（`/* … */`），写入会报错拒绝以保护文档——行注释（`//`）不受影响。在上游 JSON5 写入器修复之前，切换供应商前请先移除块注释。

#### 批量开关作用于整张列表

管理面板的批量应用开关作用于全部条目，而不是搜索过滤后的子集。

#### 代理缓冲响应体上限 128 MiB

需要完整缓冲的代理响应——非流式响应与错误响应——超过 128 MiB 时以 502 失败，不再转发；透传的流式响应不受影响。正常的 LLM 响应最多也只有几 MB，这个上限只会在上游异常时触发；这类失败会终止请求，不触发向下一个地址的故障转移。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

这一版 24 个提交里有 13 个 PR 来自外部贡献者——9 位贡献者，覆盖了从用量头条修复到安全加固的几乎每一条主线。

#### 代码贡献

- [#5854](https://github.com/farion1231/cc-switch/pull/5854)：Codex 交错计数器用量修复——本版头条，感谢 @MJYKIM99。作者自带真实文件证据、按评审意见三轮打磨到全量回放逐位收敛；也感谢 @ayanamislover 用自己的交错文件独立回放，与我们的验证互证。
- [#5919](https://github.com/farion1231/cc-switch/pull/5919)、[#6122](https://github.com/farion1231/cc-switch/pull/6122)、[#6119](https://github.com/farion1231/cc-switch/pull/6119)：六项安全加固、备份性能改造与 skills.sh README 修复，感谢 @zayokami——本版的「安全加固」与「性能」两个章节大半出自这三份工作。
- [#6011](https://github.com/farion1231/cc-switch/pull/6011)、[#5522](https://github.com/farion1231/cc-switch/pull/5522)、[#5767](https://github.com/farion1231/cc-switch/pull/5767)：OMO 统一配置适配、运行时模型发现与路由状态动画的 GPU 修复，感谢 @allenxu09。
- [#5967](https://github.com/farion1231/cc-switch/pull/5967)：管理面板搜索与批量开关，并顺手修掉数据层两个并发老问题，感谢 @YUZHEthefool——他还在 #6119 中协作把修复收敛到最小形态。
- [#4887](https://github.com/farion1231/cc-switch/pull/4887)：认证中心逐账号订阅用量，感谢 @SaladDay。
- [#5832](https://github.com/farion1231/cc-switch/pull/5832)：Copilot 接管兼容新版 Claude Code，感谢 @Suaig。
- [#5779](https://github.com/farion1231/cc-switch/pull/5779)：Hermes 提示词文件名修复，感谢 @mmm-05610——从报告 [#5777](https://github.com/farion1231/cc-switch/issues/5777) 到提交修复一人完成。
- [#4153](https://github.com/farion1231/cc-switch/pull/4153)：Skill 源目录以 SKILL.md 为锚点解析，感谢 @makoMakoGo。
- [#6053](https://github.com/farion1231/cc-switch/pull/6053)：Qwen3.8 Max 内置定价，感谢 @mhy1227。

#### 问题反馈

- 感谢 @KeShih 在 [#3011](https://github.com/farion1231/cc-switch/issues/3011) 中精确指出「`total_token_usage` 非单调 / 重放被当作新增量」——本版头条修复的问题定义直接来自这条报告，他还在 [#3015](https://github.com/farion1231/cc-switch/issues/3015) 中先行提出了修复思路。
- 感谢 @Syuryuuki 报告 OMO 统一配置未适配（[#5945](https://github.com/farion1231/cc-switch/issues/5945)）、@abcfy2 报告 ast-grep Skill 无法安装（[#4141](https://github.com/farion1231/cc-switch/issues/4141)）、@mortalBibo 报告 skills.sh 嵌套 Skill 链接 404（[#6111](https://github.com/farion1231/cc-switch/issues/6111)）。
- 感谢 @kith13（[#5954](https://github.com/farion1231/cc-switch/issues/5954)）与 @Getianyu1998（[#5935](https://github.com/farion1231/cc-switch/issues/5935)）——管理面板的搜索与批量开关正是从这两条建议来的。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.19.2-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.19.2-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.19.2-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.19.2-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.19.2-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.19.2-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.19.2-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.19.1] - 2026-07-31

> 这一版的主线是**把上一版的尾巴收干净**：三家国产 Codex 网关经确认原生支持 Responses API，**不用再开本地路由接管**——DeepSeek 与火山方舟 Coding Plan 的预设从走本地路由改为直连，新加入的腾讯混元 TokenHub 一上来就是直连；四个能在日常里撞上的故障被修掉——**Claude Desktop 用量自 v3.18.0 起被算了两遍**（升级后历史数字会自动回正，但有 30 天窗口，见「升级提醒」）、切回官方 Codex 会卡在 401 且看不到登录界面、从设置页升级 Grok Build 只报一句 `os error 2`、Grok Build 开启接管后直接 404。另有 8 个此前一直按 $0 记账的模型补上内置定价，39 个界面文案的语言问题被修正。本版**没有数据库迁移**，并且是本项目第一个删除量超过新增量的版本。

### 重点内容：你现在可以

- **让 DeepSeek、火山方舟 Coding Plan、腾讯混元在 Codex 里直连**：三家的官方 Codex 文档都已确认端点原生提供 Responses API。DeepSeek 与火山方舟 Coding Plan 的既有预设从 Chat 格式改为原生格式，供应商卡片上的「需要路由」标记与切换时的提示随之消失，请求不再经过本地代理的协议转换；腾讯混元 TokenHub 是本版新增的预设，从一开始就是原生格式。**注意 DeepSeek V4 Pro 暂时还不能直连**——厂商侧尚未开通它的 Codex 集成，直连请用 V4 Flash（预设默认），详见[升级提醒](#deepseek-v4-pro-暂时还不能直连)。
- **让 DeepSeek 用上 DeepSeek 自己发布的模型目录**：新的「官方厂商目录镜像」机制把厂商公布的 `models.json` 原样下发给该厂商自己的端点，freeform `apply_patch` 与配套的 GPT-5 提示词框架成套保留，不再被压成中性模板。判定只认域名、不认模型名——同一个模型在聚合站上未必实现同样的能力。
- **拿到正确的 Claude Desktop 用量数字**：自 v3.18.0 起，经本地网关的 Claude Desktop 流量在看板里被记了两遍——一遍来自代理、一遍来自会话日志导入，token、费用与请求数约翻倍。本版修好后，明细行还在的日子会自动回到正确数字，**不需要重建**。
- **切回官方 Codex 之后能正常登录**：此前从第三方供应商切回内置的官方 Codex 条目时，第三方的 key 会留在 `~/.codex/auth.json` 里，Codex 拿着它去请求官方端点，稳定 401——又因为文件存在，它不会退回自己的登录界面，在应用里没有出路。
- **从设置页把 Grok Build 升上去**：`grok update` 自 0.2.112 起改为内部调用 npm 完成分发，而图形界面启动的应用看不到 node，升级只会报一句 `Error: No such file or directory (os error 2)`。
- **给 Grok Build 开启接管而不是撞上 404**：API 格式被手动改成 OpenAI Chat 或 Anthropic 的 Grok Build 供应商，开启接管后请求会打到一个代理没有注册的路由上，直接 404，且没有故障转移、没有用量记录。同时，Grok Build 的每次请求此前都被当成新会话，缓存键注入与按会话聚合都失效了。
- **看到 8 个此前一直按 $0 记账的模型的真实成本**：`gpt-5.3-codex-spark`、`gemini-3.5-flash-lite`、`kimi-k2.7-code-highspeed`、`glm-5-turbo`、`glm-5v-turbo`、`qwen3.6-flash`，以及不带日期后缀的 `claude-opus-4-6` / `claude-sonnet-4-6`。
- **在繁体中文界面里看懂「关于」页的工具管理**：30 个只补了简中 / 英文 / 日文的文案漏了繁体中文，因为 i18next 会静默回落英文，这块面板自 v3.16.0 起一直是半英文的。另有 9 个文案在**所有语言下**都显示简体中文。
- **在官方订阅与 DeepSeek 之间来回切，而不是二选一**：`auth.json` 与 `config.toml` 都是单槽文件，Codex 自己存不下第二份凭据。厂商的一键脚本会把这份配置改造成自己专用的，而 CC Switch 是按供应商整段快照与还原——这也是它和官方脚本最实际的区别，详见[下文对照](#用-cc-switch-接入和直接跑官方脚本有什么不同)。

---

### 使用攻略

本版的改动集中在 Codex 的连接方式与用量统计口径上，建议结合以下文档了解：

- **[本地路由](/zh/docs?section=proxy&item=routing)**：哪些供应商需要开启接管、接管做了什么。本版之后 DeepSeek、火山方舟 Coding Plan 与腾讯混元都不再需要它。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：用量看板的数据来源与统计口径，理解 Claude Desktop 双算是怎么发生的、修复后为什么部分历史日期无法回正。
- **[在 Codex 中用 DeepSeek 这类 Chat 格式 API](/zh/tutorials/codex-deepseek-routing-guide)**：这篇攻略讲的是本地路由如何把 Responses 转换成 Chat Completions，**已针对本版更新**。开头新增了一节判定：用预设新建的 DeepSeek 走直连不需要路由，但升级前保存的供应商、以及要用 `deepseek-v4-pro` 时仍然需要；机制部分对 Kimi、智谱 GLM、SiliconFlow 等仍是 Chat 形态的供应商完全适用。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.19.1 是一次维护性发布，主线有三条。第一条是国产 Codex 网关集体转向原生 Responses：DeepSeek 直连 `api.deepseek.com`，并带来一个可复用的机制——把厂商自己发布的模型目录原样镜像下发，让 freeform `apply_patch` 与配套的 GPT-5 提示词框架保持自洽，而不是被折叠成中性模板；火山方舟的 Coding Plan 端点 `/api/coding/v3` 在官方文档确认后跟进；腾讯混元的 TokenHub 作为新预设加入。三者都不再需要开启本地路由接管。

第二条是四个现场可见的故障修复：Claude Desktop 的用量自 v3.18.0 起被记两遍（[#5938](https://github.com/farion1231/cc-switch/issues/5938)）；切回内置官方 Codex 供应商会留下第三方的 `auth.json`，导致 401 且看不到登录界面；`grok update` 在图形界面下只报 `os error 2`；Grok Build 的代理接管在非 Responses 后端上 404，且每次请求都被当作新会话（[#5677](https://github.com/farion1231/cc-switch/pull/5677)）。第三条是减重：3,166 行已无任何调用方的代码与 4 个未使用的 npm 依赖被删除——本版是本项目第一个删除量超过新增量的版本。此外，深链导入确认框的脱敏更严、截断更少，8 个此前按 $0 记账的模型补上定价，4 个内置定价与厂商牌价重新对齐。本版**没有数据库 schema 迁移**（版本号保持 v16），升级轻量。

**发布日期**：2026-07-31

**更新规模**：12 commits | 71 files changed | +2,324 / -3,680 lines

---

### 新功能

#### 官方厂商模型目录镜像（DeepSeek 首发）

Codex 从一个目录文件读取模型能力，而 CC Switch 此前对所有供应商都用中性模板生成这个目录——对聚合站这是对的，但会剥掉厂商自家集成所依赖的能力。现在，凡是随应用内置了官方目录的厂商，直接镜像下发它自己的那一份。

DeepSeek 是第一家：内置文件带着 `deepseek-v4-flash` 与 `deepseek-v4-pro` 两个条目，保留 `apply_patch_tool_type: "freeform"`、`web_search_tool_type: "text"`、`supports_search_tool: true`、low / high / max 三档思考强度，以及 `base_instructions` 与 `model_messages` 里那份 17,644 字符的 GPT-5 提示词框架——**这份框架必须与 freeform 工具注册一起走**，因为框架本身就在指导模型使用 `apply_patch`，拆开任何一半都会不自洽。

判定条件刻意收得很窄：供应商必须落在原生 Responses 档**并且** `base_url` 在 `deepseek.com` 上。**只认域名、不认模型品牌**——同一个模型在转售它的聚合站上未必实现同样的能力，按品牌授予等于把能力凭空发给了没有实现它的服务。供应商自己在目录里写死的条目仍然优先；遇到不认识的模型 ID 会克隆旗舰条目，但保留它自己的名称。其它所有档位生成的目录与改动前逐字节一致。

#### 腾讯混元（TokenHub）Codex 预设

Codex 的预设选择器里新增「Tencent Hunyuan」，归入「开源官方」分类，位于百炼与阶跃之间。选中即写好 `https://tokenhub.tencentmaas.com/v1`、`wire_api = "responses"` 与 TokenHub 强制要求的 `disable_response_storage = true`；声明 `hy3` 与 `hy3-preview` 两个模型，上下文窗口 **256K**（而不是接受 Codex 的 128K 默认值），并标记为纯文本——Codex 不会再把 `view_image` 的图片载荷发给读不了图的模型。

因为是原生 Responses 供应商，Codex 直连网关、无需本地路由；生成的目录走中性原生模板，会固定 `shell_type = "shell_command"` 并去掉原生网关拒收的 freeform `apply_patch` 注册。地址管理器与测速里从一开始就有两个候选：主域名与官方备用的 `.cn` 域名；区域独立的国际站刻意排除在外，因为 API Key 不跨站通用。

注意 **API Key 需要是开通了 Hy3 权限的 TokenHub key**，Coding Plan 与 Token Plan 的订阅 key 在这个端点上用不了。

#### 8 个此前按 $0 记账的模型补上内置定价

`gpt-5.3-codex-spark`、`gemini-3.5-flash-lite`、`kimi-k2.7-code-highspeed`（按 Kimi 的 Turbo 惯例，取 `kimi-k2.7-code` 基准价的 2 倍）、`glm-5-turbo`、`glm-5v-turbo`、`qwen3.6-flash` 在内置定价表里根本没有行，前缀回退也够不着，因此每一次请求都被记成零成本。

另外两行 —— 不带日期后缀的 `claude-opus-4-6` 与 `claude-sonnet-4-6` —— 补的是一个更隐蔽的缺口：模型 ID 解析只会**剥掉**日期后缀、从不**补上**，所以一条带着无日期 ID 的日志谁也匹配不到。八行全部按「不存在才插入」播种，你改过的价格不受影响。

#### Grok Build 加入故障转移页签与环境变量冲突检测

设置页的故障转移在 Claude Code、Codex、Gemini 之外新增第四个 Grok Build 页签。启动时的环境变量冲突横幅也开始检测 `XAI_API_KEY` 与 `GROK_DEFAULT_MODEL`——这两个变量会静默盖掉你在应用里选的供应商。检测区分了精确名与前缀，所以 CC Switch 自己用的 `GROK_BIN_DIR`、`GROK_HOME` 不会被误报。

---

### 变更

#### DeepSeek 与火山方舟 Coding Plan 改为直连 Codex，不再需要本地路由

两家的预设此前都标记为 OpenAI Chat 格式，因此都是「需要接管」的：供应商卡片带着「需要路由」标记，未开代理就切换会弹提示，每个请求都要走 Codex → 本地代理 → Responses 转 Chat → 上游这条链路。

现在两家的官方 Codex 集成文档都已确认端点提供 Responses API——DeepSeek 的 `api.deepseek.com` 与火山方舟的 `/api/coding/v3`——两个预设随之声明为原生 Responses，标记与提示消失，Codex 直连网关。两家写出的 `config.toml` 都没有变化（本来就是 `wire_api = "responses"`），变的是目录生成档位；DeepSeek 另外把上下文窗口从 1,000,000 对齐到厂商自己的 1,048,576。

BytePlus 国际站刻意保持 Chat 路由不变，等国际站文档单独核实后再说。火山预设里还留了一条值得知道的计费注记：按量计费的 `/api/v3` 端点**绝不能**加进这个预设的备用地址——它单独计费，不走套餐额度。

#### 目录的显示名与上下文窗口改为「显式才生效」

这两个字段此前带着本地默认值——模型 ID 与 128,000 的窗口——并且在厂商值有机会参与之前就应用了，镜像目录里 1M 的窗口会被 128K 覆盖掉。现在它们是可选的，回退挪到条目构造那一层，于是「留空」才真正等于「沿用厂商声明的值」。显式写了这两个字段的供应商，以及所有非镜像档位，生成的目录与之前完全一致。

---

### 用 CC Switch 接入，和直接跑官方脚本有什么不同

DeepSeek 官方提供了一条 Codex 一键接入脚本，它能用、会备份、也带恢复菜单。**如果你这台机器就打算专心用 DeepSeek，跑官方脚本没有任何问题。** CC Switch 解决的是另一个场景：你要在多个供应商之间来回切。

#### 换供应商时，登录态与配置整套换，不用自己备份

`~/.codex/auth.json` 与 `~/.codex/config.toml` 都是**单槽文件**——Codex 本身没有多凭据存储，一份配置只能对应一个供应商。CC Switch 在你切走某个供应商时，把这一对文件的内容整段快照进那个供应商的记录里；切回来时再整段写回。所以「ChatGPT 订阅 → DeepSeek → 切回订阅」通常不需要重新 `codex login`，第三方之间来回切则完全无需手工动作。手工做同一件事，你得在每次切换前后各拷贝一次这两个文件，漏一次，被覆盖的 OAuth 凭据就只能重新登录找回。

官方脚本的取舍不同：它把 `config.toml` 改造成 DeepSeek 专用配置——顶层写死 `preferred_auth_method = "apikey"` 与 `forced_login_method = "api"`，把认证方式固定为 API Key，并且**删除 `config.toml` 里已有的 `[profiles.*]`**（Codex 自带的多供应商切换机制）。你的 ChatGPT 登录凭据本身没有被删，`auth.json` 原封不动；但在这份配置下用不上，想回订阅需要跑脚本的恢复菜单整体回滚——回滚会连带丢掉安装之后你对 `config.toml` 的任何手改。脚本本身也只能在 flash 与 pro 之间切换，没有「换到第三个供应商」这一档。

#### 换供应商之后，`codex resume` 里的旧会话还在

Codex 的续聊列表按会话里记录的 `model_provider` 分抽屉。CC Switch 创建的所有第三方 Codex 供应商——不管是 DeepSeek、Kimi 还是聚合站——都写同一个标识 `custom`，所以在它们之间怎么换，`codex resume` 一直能看到全部历史。CC Switch 首次启动时还会做一次性迁移，把已知的按厂商分桶的旧会话（官方脚本写入的 `deepseek` 也在其中）折进这个共享桶，原文件先备份到 `~/.cc-switch/backups/`。

**这里有一条明确边界**：这个迁移只在 CC Switch 首次启动时跑一次。**如果你先装了 CC Switch、之后才去跑官方脚本**，那批带 `deepseek` 标识的会话不会再被折进来，它们会留在自己的抽屉里。另外，你手写的、不在已知名单里的供应商标识，CC Switch 刻意不去改动它。

#### 官方订阅的会话，在 CC Switch 里本来就和第三方混排

CC Switch 的**会话管理面板直接扫描会话目录、不读 `model_provider`**，所以官方订阅期间产生的 Codex 会话一直和第三方会话在同一个列表里，可搜索、可续聊、可删除——**不需要开任何开关**。

如果你还希望 **Codex 自己的 `codex resume` 列表**也把官方与第三方合并，那是另一件事：设置 → 通用 → Codex 应用增强 → **「统一 Codex 会话历史」**，默认关闭。开启后只影响新会话；已有的官方会话要一并迁入，需要在开启确认框里再勾选「同时迁入现有官方会话历史」（同样默认不勾）。这两项都是既有功能、不是本版新增，边界场景见[《统一 Codex 会话历史》攻略](/zh/tutorials/codex-unified-session-history-guide)。

> **两个共同前提，先说清楚免得你事后困惑：**
>
> **一、以 CC Switch 指向的 Codex 目录为准。** 默认是 `~/.codex`，可在设置里改。**CC Switch 不读 `CODEX_HOME` 环境变量**——如果你用这个变量把 Codex 指到别处，那边的会话它看不见，供应商切换也会写进 CLI 没在用的目录里。要换目录请用 CC Switch 自己的「配置文件目录」设置。
>
> **二、出现在同一个列表里，不等于一定能续聊。** Codex 的推理内容（`encrypted_content`）只有产生它的后端能解密，跨供应商继续一段旧会话可能失败——这是上游的设计，不是 CC Switch 能绕过的。

---

### 修复

#### Claude Desktop 的用量被算了两遍

经本地网关的 Claude Desktop 流量在用量看板里落两次——一次是代理行，一次是会话记录导入行——于是它的 token、费用与请求数大约翻倍。

这是 v3.18.0 引入的回归：代理侧的去重 ID 对除 `claude` 之外的所有应用都带上作用域前缀，写成 `session:{应用}:{供应商}:{消息ID}`，这就把 `claude-desktop` 放进了独立命名空间；而会话导入器仍然以裸的 `session:{消息ID}` 形态、`app_type = 'claude'` 写同一条 Claude 消息。三道去重防线因此同时失守：让代理行吸收已有会话行的主键收敛、写入侧的指纹探测、读取侧的过滤器——后两者都在用严格相等比较应用类型。

现在两个应用重新共用裸命名空间，两处比较则按单向规则放宽：`claude` 的会话行可以被 `claude-desktop` 的代理行吸收，**反过来不成立**。由于读取侧的过滤器也正是日报聚合所使用的那一个，已经入库的重复行会停止被计入，**不改写、不删除任何一行**——这条自愈有保留期限制，见「升级提醒」。对 Codex、Gemini、OpenCode 而言放宽后的比较退化为原来的精确匹配，额度检查仍使用严格匹配。（[#5938](https://github.com/farion1231/cc-switch/issues/5938)、[#5951](https://github.com/farion1231/cc-switch/pull/5951)）

#### 切回官方 Codex 供应商会卡在 401、看不到登录界面

在 Codex API Key 保留开关关闭时（默认如此），切换到第三方供应商会把对方的 key 写进 `~/.codex/auth.json`。之后再切到内置的官方供应商——它存的凭据是空的——会走「只写配置」这条分支，于是 `config.toml` 被替换，而第三方的 `OPENAI_API_KEY` 原样留在盘上。Codex 随后拿着这把外来的 key 去请求官方端点，稳定 401；又因为 `auth.json` 存在，它不会退回自己的登录界面，在应用里找不到出路。

现在，成功切到官方 Codex 供应商之后，如果 `auth.json` 里只有一个 `OPENAI_API_KEY`、旁边没有任何一等凭据，这个文件会被删除——OAuth 令牌、个人访问令牌、agent 身份、Bedrock key 中的任何一个都标志着这是一份真实凭据，会被完整保留；而 `auth_mode`、`last_refresh`、账号 ID 这类纯元数据不再能「挡住」一把过期的 key。

**选择删除文件而不是写入 `{}`**：空对象会被 Codex 判定为没有令牌的 ChatGPT 模式并在启动时报错，而文件缺失才等价于未登录、直接进登录流程。清理只在旧供应商已成功回填进数据库之后执行，所以被删掉的 key 并没有丢——它存进了那个供应商的记录里，再次选中它就会回来。同一处改动还放宽了 live 配置读取：清理之后的状态（没有 `auth.json`、有 `config.toml`）不再被报成「Codex 未安装」。

#### 从设置页升级 Grok Build 只报一句 `os error 2`

在设置 → 关于里升级 Grok Build 会失败于 `Error: No such file or directory (os error 2)`，没有任何其它信息。

根因是探测与执行两条路径的不对称：探测走登录 shell，会读取用户的 rc 文件，因此看得见 nvm、Homebrew、Volta；而生命周期脚本跑在非登录 shell 下，继承的是图形界面应用启动时那份很窄的 PATH。这本来无所谓，因为锚定命令都用绝对路径调用目标程序——但 grok 0.2.112 把自更新改到了 npm 分发上，`grok update` 内部会调起 `npm view` 与 `npm i -g`，而 npm 自己又要通过 shebang 解析 node。内层调用返回 ENOENT，grok 就把它原样抛成了那句 `os error 2`。

现在 macOS 与 Linux 上的生命周期命令会把登录 shell 的真实 PATH 并到继承的那份前面，读取方式是执行 `/usr/bin/env` 而不是回显变量——因为 fish 把 PATH 存成列表，回显会得到空格分隔的片段。原生安装的 Grok 还给升级链追加了官方 xAI 安装脚本作为兜底，**刻意不用 `npm i -g`**：npm 与主路径共享同样两种失败模式（没有 node、镜像源缺包），会一起失败；官方安装脚本是唯一不依赖 node 的路径，落点相同，并且会把 CLI 自己的 `installer` 设置改回 `internal`，顺带治好被早期 npm 兜底切到 npm 分发上的用户。

#### Grok Build 开启接管后 404，且每次请求都像新会话

在 API 格式被改成 OpenAI Chat 或 Anthropic 的 Grok Build 供应商上开启接管，会立刻得到 404，没有故障转移也没有用量记录——接管改写了地址与 key，却没有动后端字段，于是 CLI 把请求发到了代理没有注册的路由上。现在接管会同时把后端固定为 Responses；针对具体供应商降级到 Chat Completions 的动作仍然发生在转发层，而这个被强制的值会随整份 live 配置的备份在代理停止时还原。

另一个问题是代理的会话识别此前只认 Codex 与 OpenAI 客户端，因此 Grok Build 的每一轮都会生成一个新的会话 ID 并标记为「非客户端提供」，这同时压掉了缓存键注入与看板里的按会话聚合。现在会读取 Grok 自己的头——先会话所属的对话 ID，再会话 ID，忽略每请求变化的那个——并使用独立前缀，避免与 Codex 的记录撞车。（[#5677](https://github.com/farion1231/cc-switch/pull/5677)）

#### 9 个界面文案在所有语言下都显示简体中文

有 9 个字符串无论界面语言是什么都显示简体中文，英文与日文界面同样如此。每个调用点都用了「内联默认值」的写法、默认值是中文字面量，但对应的键在四个语言文件里**一个都没有**——而 i18next 会先走完语言链才考虑内联默认值，于是英文回退根本没有机会生效，中文字面量在所有语言下都赢了。

受影响的文案覆盖 Grok Build 供应商表单的必填校验提示、应用尚未接管时的故障转移悬停提示、另一个应用持有接管时停止 Claude Desktop 路由的警告及其原因说明、供应商标识读取失败提示、Codex 通用配置为空的错误、路由服务的停止与停止失败两个提示，以及用量表格里给「有 token 但算出来是零成本」的请求打的「未定价」标签。9 个键现在在简中、英文、日文、繁中里都有了。（[#5960](https://github.com/farion1231/cc-switch/pull/5960)）

#### 繁体中文的「关于」页工具管理回落成英文

界面语言设为繁体中文时，「关于」页的工具管理区块显示英文——版本行、安装与更新按钮、结果提示、安装冲突诊断，以及整个升级确认弹窗。这块面板由三次改动逐步建成，每次都只补了简中、英文、日文；而 i18next 的策略是回落英文而不是报错，于是 30 个缺失的键在测试里完全不可见。**这个缺口自 v3.16.0 起一直带到 v3.19.0。**

30 个文案现在全部译好，安装提示也与其它语言对齐；新增的语言测试要求每一个工具管理文案在四种语言下都存在、且插值变量一致，这类漂移以后会在测试里失败而不是发出去。（[#5943](https://github.com/farion1231/cc-switch/pull/5943)）

#### 内置定价与厂商牌价脱节

成本在写入日志时就按内置定价表冻结，所以一个过期的播种价会静默地把之后每一次请求都算错。本版修正四行：`deepseek-chat` 与 `deepseek-reasoner` 现在是 V4 Flash 的旧称别名，每百万 token $0.14 输入 / $0.28 输出、缓存读 $0.0028（原为 $0.27/$1.10 与 $0.55/$2.19）；`minimax-m3` 按官方标准档减半到 $0.30/$1.20；`gpt-5.6-luna` 按 OpenAI 2026-07-30 的降价下调 80% 到 $0.20/$1.20，`gpt-5.6-terra` 下调 20% 到 $2/$12，`gpt-5.6-sol` 刻意不动，该系列的缓存写入比例保持不变。

修复只在一行的四个价格列**仍然全等于此前的内置值**时才改写它，所以你自己改过的价格——或者由 models.dev 同步写入的价格——绝不会被动到。

---

### 安全加固

#### 深链导入确认框：脱敏更严，截断更少

这是 v3.19.0 那轮 `ccswitch://` 确认框加固的延续。配置预览改由一个共享模块统一构建，会递归地对嵌套 TOML 表与 JSON 对象里的密钥脱敏，一次修好两个方向相反的缺陷：Grok Build 的导入此前**完全不渲染**配置预览，而 Codex 的导入会把内嵌的 `api_key` **明文打印**出来。

配置预览上 300 字符的截断被移除，完整内容现在渲染在可滚动的框里——补上了确认框最后一处可能隐藏「即将写入什么」的地方。脱敏本身在所有使用它的位置都更严了，**包括 MCP 导入确认框**：敏感键名匹配新增 `AUTHORIZATION`、`COOKIE`、`CREDENTIAL`，以及精确匹配的 `AUTH` 与 `BEARER`；脱敏后显示的明文前缀从 8 个字符缩到 4 个；长度不超过 8 个字符的值现在整体替换，而不是原样显示。

最后，前端的 Base64 解码器不再裁掉首尾空白——那有可能是 URL 解码把 `+` 变成的空格。这与 v3.19.0 修过的是同一类前后端解码口径分歧：确认框显示的是一回事，导入器写进去的是另一回事。

---

### 内部

#### 删掉 3,166 行已无调用方的代码、14 个模块与 4 个依赖

一轮针对「没有任何调用方」的清理。后端删除了供应商图标推断表、一个占位的健康检查器、一套从未接线的 SSE 实现（含它自己的流式与非流式处理器）、两个未使用的代理会话类型，以及四个无引用的用量解析器与一个死的成本计算入口——**线上计费路径、它的自动识别解析器与会话 ID 提取全部原封不动**。22 处 `#[allow(dead_code)]` 抑制（正是它们让编译器一直没报警）随之删除。

前端删除 14 个无导入方的模块，包括已被面板改版取代的提示词表单弹窗与仓库管理器、一个重复的代理配置 hook、一个在项目历史上从未有过导入方的熔断器面板，以及三个 schema 文件；它们的文案在四种语言里同步删除。这些模块背后的 Tauri 命令刻意保留。另外删除 4 个未使用的 npm 依赖。两个会重新生成手工维护的图标索引的脚本被移除，索引文件头改为写明「刻意不支持自动重生成」。

配套的一处改动把代理状态与接管状态合并到单一的查询层——此前有第二套并行的 hook 覆盖同样的命令，但零调用方，它的查询键从来没有观察者，针对它们的失效调用全是空转。查询键字符串逐字未变，保留下来的 hook 维持原有的轮询行为。（[#5916](https://github.com/farion1231/cc-switch/pull/5916)、[#5928](https://github.com/farion1231/cc-switch/pull/5928)）

---

### 升级提醒

#### 本版没有数据库迁移

v3.19.1 不含 schema 迁移（版本号保持 v16），不会触发升级前备份，升级即用。

#### Claude Desktop 双算的自愈有 30 天窗口（请读）

修复是在查询时抑制重复行，而不是改写或删除数据，所以**明细行还在的每一天都会在下次启动后恢复正确总数**，不需要任何重建操作。

但明细行超过 30 天会被聚合进日报并清理，而日报是按聚合当时生效的口径算一次就固定下来的。**已经被没有此修复的版本聚合掉的日期，会永久保留虚高的数字。** 这个回归自 v3.18.0（2026-07-21）进入，所以越早升级、能救回的历史区间越完整。

#### 新定价对历史数据的两种不同影响

八个新补定价的模型会被**回溯补算**：启动时会给成本记为零的请求补上成本，因此这些模型的看板数字会**上升**。已经聚合并清理掉的明细行无法补算，保持为零。

四个改价的模型方向相反：补算只处理零成本行，所以已经记录的请求保持旧价，只有新请求按新价计费——同一个模型的历史花费与新增花费会不一致。两条路径都保护你自己的定价：修复只改仍是原内置值的行，而 `~/.cc-switch/model-pricing.json` 里的手工改价、models.dev 同步值与删除墓碑会在播种与修复之后重放，始终优先。

#### 预设变更只影响新建供应商

已经保存的 DeepSeek 或火山方舟 Coding Plan 供应商保持它存的 API 格式，仍然需要本地路由，也仍用旧目录。想用直连，请从预设重新创建供应商，或在供应商表单的高级区把 API 格式改为原生 Responses。

不过，**已经是原生 Responses、且地址在 `deepseek.com` 上的供应商，下次切换时就会自动用上镜像的官方目录**，不需要重新保存——因为判定读的是 live 配置。

#### DeepSeek V4 Pro 暂时还不能直连

预设里仍然列着 `deepseek-v4-pro`，厂商自己发布的目录也带着它，但 **DeepSeek 侧针对 pro 的 Codex 集成尚未开通**，官方给出的时间是 2026 年 8 月初。在那之前，直连模式下选 pro 会在上游报错——请用 `deepseek-v4-flash`，它也是预设的默认模型。

如果你现在就要用 pro，把这个供应商的 API 格式改回「OpenAI Chat」并开启本地路由接管即可。这正是 v3.19.1 之前 DeepSeek 一直走的那条路：本地代理会把 Codex 发出的 Responses 请求转换成 Chat Completions，pro 在这条路上不受影响。

#### DeepSeek 官方目录的两个前提

镜像的目录声明了 Codex 客户端最低版本 0.144.0，**CC Switch 自己不做校验**——它携带的 freeform `apply_patch` 注册需要这个版本或更新。另外，生成的目录文件会涨到约 75 KB（两个镜像模型），因为每个条目都带着完整的提示词框架文本。

#### 直连之后，用量的归属会从供应商名变成 `Codex (Session)`

DeepSeek、火山方舟 Coding Plan 与腾讯混元不再需要接管，它们的流量可以完全绕过本地代理，代理侧的逐请求记录因此看不到它们。

**用量本身不会丢，也仍然分得清**——Codex 的会话日志导入照常记录，只是这条路径不携带供应商身份：所有没走本地代理的 Codex 用量会一起归入名为 `Codex (Session)` 的条目，官方订阅的消耗也在这一行里。也就是说，DeepSeek 从走路由改为直连之后，它的用量会从「DeepSeek」这个名字下移到 `Codex (Session)`。

**要区分它们，看模型**：每条用量记录都带着自己的模型 ID，用量面板的「模型统计」按模型逐行列出——`deepseek-v4-flash`、`hy3`、`ark-code-latest` 与官方订阅的 GPT 系列各归各行，费用与 token 都是分开的。只有当你需要的正是**按供应商**这个维度（比如同一个模型在多家聚合站之间比价），才需要继续用本地路由接管——这条路会记录真实的供应商名。

#### Codex 残留凭据清理的两个前提

清理只在「切入的供应商带有显式的官方分类」**且**「切出的供应商已成功回填」时执行。手工创建、没有标记官方分类的条目，或者回填失败的那次切换，残留仍会留在盘上。

#### Grok Build 开启接管会改写后端字段

在 Grok Build 供应商上开启接管，现在会把 live 配置里的后端字段改写为 Responses。数据库里存的供应商记录不受影响，代理停止时 live 文件会从备份整体还原。

#### 工具安装与升级的 PATH 变化（仅 macOS / Linux）

设置 → 关于里触发的每一次工具安装与升级，现在都会把登录 shell 的 PATH 并到继承的那份前面，因此生命周期脚本按名称解析到的程序有可能与之前不同；每次操作还会多启动一个 shell 来读取这份 PATH，这会执行你的交互式启动文件。**Windows 不受影响。**

使用 grok 0.2.112 及以上版本的用户可能会看到两份安装记录——原生的那份，加上 `grok update` 自己创建的全局 npm 包；它们由上游保持同步，版本号一致。

#### 环境变量冲突检测的匹配口径变了

Claude Code、Codex、Gemini 的检测从「包含」收紧为「前缀」，因此仅仅名字里含有应用名的变量——`MY_ANTHROPIC_API_KEY`、`OLD_GEMINI_API_KEY`——**不再被报为冲突**。同时新增了 Grok Build 的检测。

#### 深链导入确认框显示的密钥更少

脱敏后显示的明文前缀从 8 个字符缩到 4 个，长度不超过 8 个字符的值整体脱敏。这也影响 MCP 导入确认框。

---

### 风险提示

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**SuperGrok 配额查询**：供应商卡片的配额展示依赖 grok.com 的非公开计费端点，xAI 调整接口后可能失效——详见 [v3.19.0 release notes](/zh/changelog/3.19.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

这一版的修复大半来自外部贡献者——六个 PR 里有五个不是我写的。

#### 代码贡献

- [#5677](https://github.com/farion1231/cc-switch/pull/5677)：Grok Build 的代理接管与深链集成收尾——补齐后端字段、会话身份识别、故障转移页签与环境变量检测，并顺带修好了配置预览里的密钥泄漏，感谢 @YUZHEthefool。这是本版覆盖面最广的一份工作。
- [#5951](https://github.com/farion1231/cc-switch/pull/5951)：Claude Desktop 用量双算修复，感谢 @Komikawayi。定位到 v3.18.0 的哪一处改动让三道去重防线同时失守，是本版最需要耐心的一次排查。
- [#5916](https://github.com/farion1231/cc-switch/pull/5916)、[#5928](https://github.com/farion1231/cc-switch/pull/5928)：删除 3,166 行无调用方代码与重复的代理查询层，感谢 @SaladDay。
- [#5943](https://github.com/farion1231/cc-switch/pull/5943)：补齐繁体中文的工具管理文案，并新增防止语言漂移的测试，感谢 @yovinchen。
- [#5960](https://github.com/farion1231/cc-switch/pull/5960)：补齐 9 个在所有语言下都显示简体中文的文案，感谢 @mhy1227。

#### 问题反馈

感谢 @Alaric-L 在 [#5938](https://github.com/farion1231/cc-switch/issues/5938) 中报告 Claude Desktop 的每次请求都多出一条 `session_log` 来源的日志、导致 token 被统计两遍——这条反馈精确到了数据来源，本版最重要的用量修复直接由它定位。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（下载经 Cloudflare 边缘节点分发，不依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.19.1-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.19.1-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.19.1-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.19.1-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.19.1-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.19.1-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.19.1-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.19.0] - 2026-07-30

> 这一版的主线是**让你更放心**：一波集中式安全加固——Skill 安装、`ccswitch://` 导入确认、SQL 备份导入、通用配置合并、终端启动全部收紧，其中两条需要你花一分钟确认——Gemini 通用配置的密钥泄漏已修复并在升级后自动清洗（**需要你轮换密钥**），`ccswitch://` 的 MCP 导入确认框此前可能显示不出即将写入的命令（**若你曾打开过来源不明的导入链接，建议核对一次**），两条都见「升级提醒」；一个代理正确性大修——**通过代理读图不再撑爆上下文**（一张截图曾经吃掉 10 万+ token，两三张就能把 Codex 会话卡死在 400 上）。省心的部分同样实在：**模型定价可以交给 models.dev 自动维护**、Grok CLI 官方登录模式的用量与 SuperGrok 订阅余量终于进看板、**应用内更新改走 `dl.ccswitch.io` 镜像**——GitHub 访问不畅也能顺利升级。

### 重点内容：你现在可以

- **在代理下正常读图，不再撑爆上下文**：Codex 的 `view_image`、返回图片的 MCP 工具，图片此前被序列化成工具文本、按纯文本计 token（约 9,000 倍膨胀）；现在所有转换桥都把图片还原为原生格式再上送（文件与音频在两条 Chat 桥上一并支持）。真实测试里同一回放轮从 85k+ token 降到约 12k、缓存命中 99%。
- **把模型定价交给 models.dev 自动维护**：用量面板新增「models.dev 自动定价同步」（默认关闭）。开启后启动时自动刷新所选模型的价格（每 6 小时至多一次），可在完整目录里挑选要跟踪的模型，或让它自动包含各家最新的常用模型。手工改价与删价从本版起会记入 `~/.cc-switch/model-pricing.json`，数据库重建也不丢。
- **看到 Grok 官方模式的用量与订阅余量**：Grok CLI 用官方 OAuth 登录时无法走本地代理，此前这部分消耗完全不可见；现在会从会话日志导入逐轮用量，看板里以「Grok Build (Session)」呈现。官方类 Grok Build 供应商卡片还会直接显示 SuperGrok 订阅的额度用量与重置时间。
- **更放心地点开 `ccswitch://` 导入链接**：确认框现在完整展示命令、每个参数、URL 与环境变量（凭据类值脱敏显示），高亮标记值得多看一眼的值——shell 内联执行、改变加载行为的环境变量、内网 / 元数据地址；用量查询脚本会显示完整代码，且**默认以禁用状态导入**。
- **确认 Gemini 供应商里不再夹带别人的密钥**：通用配置共享片段此前会把 `GOOGLE_API_KEY` 等凭据复制进每个使用它的 Gemini 供应商；本版关闭该路径，升级后首次启动自动执行一次性清洗。**凡是进过共享 Gemini 片段的密钥都应视为已暴露，请先轮换再重填**（见「升级提醒」）。
- **在 GitHub 访问不畅时照常更新应用**：应用内更新器优先查询 `https://dl.ccswitch.io/latest.json`（Cloudflare R2 镜像），GitHub 作为回落；minisign 签名校验不变，镜像本身不被信任。
- **新建供应商时直接用上最新模型**：预设默认模型升级为 Claude Opus 5、GPT-5.6 Sol 与 Gemini 3.6 Flash，配套定价同步入库；已创建的供应商保持原样。
- **更快导入 fork 密集的 Codex 用量历史**：父 rollout 文件只解析一次、跨全部 fork 点共享，fork 密集的历史重建明显提速，导入结果逐字节不变。

---

### 使用攻略

本版新能力主要落在用量面板与 `ccswitch://` 深链导入上，建议结合以下文档了解：

- **[用量统计](/zh/docs?section=proxy&item=usage)**：用量看板的数据来源与统计口径。本版新增 models.dev 自动定价同步与 Grok 官方模式用量导入。
- **[深链导入（ccswitch://）](/zh/docs?section=faq&item=deeplink)**：导入确认框的字段说明与 `usageEnabled` 等参数的默认值（本版起用量脚本默认禁用导入，文档已同步修正）。
- **[安全策略（SECURITY.md）](https://github.com/farion1231/cc-switch/blob/main/SECURITY.md)**：本版补齐了威胁模型与报告范围——哪些输入被视为不可信、哪些问题欢迎报告，一目了然。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.19.0 由一波安全加固与一个代理正确性大修领衔。安全侧（[#5811](https://github.com/farion1231/cc-switch/pull/5811) 及后续独立修复）：从 GitHub 仓库安装 Skill 加固了 zip-slip 与路径穿越并设归档上限；Gemini 通用配置的密钥泄漏被关闭，升级后首次启动自动执行一次性清洗，把已经泄漏进其它供应商配置的密钥清理干净；导入 SQL 备份改在 SQLite authorizer 下执行，`ATTACH` 等能触及导入库之外的语句一律拒绝；通用配置片段合并不再跟随 `__proto__` 污染全局原型；外部终端启动改用 POSIX 单引号转义，目录名再也注入不了命令；`ccswitch://` 导入确认框完整展示载荷（凭据类值脱敏显示）并标记风险值，用量脚本默认禁用导入。代理侧，工具结果里的图片不再被序列化成工具文本，而是在各转换桥还原为原生媒体上送（文件与音频在两条 Chat 桥上一并支持）——终结了「一张 113 KB 截图吃掉 10 万+ token、两三张图把 Codex 会话卡死在 400 上」的问题（[#4465](https://github.com/farion1231/cc-switch/issues/4465)、[#5663](https://github.com/farion1231/cc-switch/issues/5663)）。

用量统计获得两块新能力：**models.dev 自动定价同步**（可选开启，[#5734](https://github.com/farion1231/cc-switch/pull/5734)），配套把手工改价 / 删价持久化到人类可编辑的 `~/.cc-switch/model-pricing.json`；以及 **Grok CLI 官方 OAuth 模式的用量导入**——这条流量无法走本地代理，此前完全不可见——外加供应商卡片上的 SuperGrok 订阅配额展示。围绕分发与体验：应用内更新优先走 `dl.ccswitch.io` 的 Cloudflare R2 镜像（GitHub 回落，签名校验不变）；Codex 用量导入对 fork 会话重用已解析的父 rollout 时间线（[#5626](https://github.com/farion1231/cc-switch/pull/5626)）；预设默认模型升级为 Claude Opus 5、GPT-5.6 Sol 与 Gemini 3.6 Flash；OpenClaw 的 Kimi For Coding 预设修正了 base URL；工具栏应用切换器改为纯图标。本版**没有数据库 schema 迁移**，升级轻量。

**发布日期**：2026-07-30

**更新规模**：38 commits | 132 files changed | +14,926 / -1,415 lines

---

### 新功能

#### models.dev 自动定价同步

用量面板的定价区新增「models.dev 自动定价同步」卡片，**默认关闭、需手动开启**：开启时会有确认说明——CC Switch 将在启动时（每 6 小时至多一次）从 models.dev 刷新所选模型的价格，**同名模型的内置价与手工价都会被覆盖**。「选择模型」对话框提供完整的 models.dev 目录（可搜索筛选），另有「自动包含常用模型」选项，覆盖 Claude、GPT、Gemini、Grok、DeepSeek、Qwen、MiMo、LongCat、Kimi、MiniMax、GLM 各家最近发布的模型（每族至多 6 个，可单独排除）。卡片显示上次同步时间与错误，提供「立即同步」，还能打开或重载本地定价文件。

从本版起，手工改价与删价会同时记入数据库旁边的人类可编辑文件 `~/.cc-switch/model-pricing.json`，每次启动重放——数据库重建后手工定价不再丢失，删掉的内置价也终于能删得掉（以墓碑记录，不再被重新播种）。注意该文件创建时为空、**刻意不从既有定价表回填**（否则内置价会被一并写成覆盖项、挡掉将来的内置价修正），升级前的改价仍只存在数据库里，重存一次即可入文件。同步真的改了价格时，会把**从未算出成本**（零或缺失）的历史用量行按新价补算——已有成本的行保持原值；拉取失败或离线绝不阻塞启动。models.dev 列表还过滤掉了非文本与已弃用的模型（音频 / 图像 / 视频 / embedding 等），手动选价对话框一并清爽了。（[#5734](https://github.com/farion1231/cc-switch/pull/5734)）

#### Grok 官方模式的用量，终于进看板

Grok CLI 用官方 OAuth 登录时无法经本地代理路由——Grok 以空配置作为模式开关，没有地方能把它指向 CC Switch——这部分消耗此前在用量看板里完全不可见。现在 CC Switch 会随常规会话日志同步，从 `~/.grok/sessions`（含归档会话）的 `updates.jsonl` 里按 `turn_completed` 事件导入逐轮用量：成本优先采用 CLI 自己上报的精确数字，缺失时回落本地定价（内置定价表新增 `grok-4.5-build`，$2 输入 / $6 输出 / $0.30 缓存读，每百万 token）。导入行以上游逐轮 ID 为键，回卷会话不会造成重复计数；沉淀窗口加近期代理活动检查，确保同一流量在「路由 + 官方」混用时也不会算两次。看板里新行以「Grok Build (Session)」供应商名呈现，应用筛选器新增 Grok Build 选项，数据来源分栏新增「Grok Build Session」条目与专属图标，四语齐全。

#### 供应商卡片上的 SuperGrok 订阅配额

类别为「官方」的 Grok Build 供应商，卡片上现在直接显示 SuperGrok 订阅用量——与 Claude Code / Codex / Gemini 的官方订阅页脚并列：CC Switch 读取 Grok CLI 自己的 OAuth 凭据（`~/.grok/auth.json`），查询 grok.com 计费端点获取额度窗口的已用百分比与重置时间；重置间隔可识别时标注为「周」或「月」，否则归入新的「Credits」档（托盘用量摘要中以 `c` 组呈现）。网络瞬断时保留上一次读数并重试，不清空页脚；令牌过期会提示重新 `grok login`。Claude Code、Claude Desktop 与 Codex 里的受管 xAI OAuth（SuperGrok）供应商也自动获得同款配额展示——数据来自绑定到该供应商的账号，用量脚本入口随之隐藏。注意 Grok Build 供应商的「官方」判定现在只看 `category` 字段，不再探测配置内容。

#### Claude Opus 5 内置定价

`claude-opus-5` 加入内置定价表：$5 输入 / $25 输出、$0.50 缓存读 / $6.25 缓存写（每百万 token），用量不再显示 $0。按「不存在才插入」播种，改过的价格不受影响（Opus 5 fast 模式走独立计费，刻意未入表）。

#### 预设目录更新

A6API（同模型多上游自动择优的聚合平台）加入八个应用的赞助商预设；PackyCode 预设在支持备用端点的五类预设（Claude Code / Claude Desktop / Codex / Gemini CLI / Grok Build）上新增三个备用地址，可在地址管理器与测速里选择；AICoding 合作伙伴预设回归七个应用；赞助商排序与 README 重新对齐。

---

### 变更

#### 预设默认模型升级：Claude Opus 5、GPT-5.6 Sol、Gemini 3.6 Flash

内置预设的默认模型全面来到当前一代：`claude-opus-5` 替换 `claude-opus-4-8`（三种命名形态全覆盖），`gpt-5.6-sol` 替换 `gpt-5.5` 与裸 `gpt-5.6`，`gemini-3.6-flash` 替换 `gemini-3.5-flash`。同步更新了所有镜像位置——通用 / NewAPI 默认值、Codex 自定义 `config.toml` 模板、推荐列表、表单占位符与四语文案；`gemini-3.6-flash` 定价同步入库（$1.50 / $7.50、缓存读 $0.15，每百万 token）。仍钉在 `gemini-3.1-pro-preview` 的 Code0 与七牛 Gemini 预设一并对齐到 3.6 Flash——这是**有意的档位调整**：3.6 没有 Pro 版，3.5 Pro 仍限合作测试。**默认值只影响新建供应商**，已保存的供应商维持创建时的模型；Claude Desktop 的 opus 路由现值前进到 `claude-opus-5`，`claude-opus-4-8` 转入兼容别名槽，存量配置照常解析。

#### 应用内更新改走 ccswitch.io 镜像

更新器现在优先查询 `https://dl.ccswitch.io/latest.json`——发布清单的 Cloudflare R2 镜像——GitHub Releases 作为回落，检查与下载更新不再依赖 GitHub 可达。镜像清单把各平台下载指向同一存储桶，而 minisign 签名保持不动：签名覆盖的是文件内容而非 URL，每个下载产物仍会对着内置公钥校验，**镜像本身始终不被信任**。发布由 release 门控的同步工作流负责，只有当 tag 确为 GitHub 的 `releases/latest` 时才改写根清单，镜像永远不会把用户往回推到旧版本。

#### Codex 用量导入：fork 会话提速

导入与重建 Codex 用量统计不再对同一个父 rollout 文件按 fork 点逐次重读：每个父 `~/.codex/sessions/*.jsonl` 只解析一次，生成内存中的 token 时间线，由所有从它 fork 出的子会话共享，各子会话的截断点改为内存过滤。缓存以文件身份戳校验（修改时间、大小，加 Unix 的 device/inode 或 Windows 的卷序列号 + 文件 ID），被追加、轮转或替换的父文件会重读而不是拿到陈旧数据。提速幅度取决于 fork 密度：fork 密集的历史冗余解析大幅减少，fork 稀少的历史基本不变——两种情况下导入结果都逐字节一致。（[#5626](https://github.com/farion1231/cc-switch/pull/5626)）

#### 工具栏应用切换器改为纯图标

切换器按钮不再在图标旁渲染文字标签——受管应用增至八个后，标签本来就几乎总是被溢出检测收起，于是移除了基于 ResizeObserver 的自动紧凑机制，始终只显示图标。应用名保留在悬停提示里，读屏器经 `aria-label` 照常可及。

#### 赞助商域名与推荐链接刷新

多家赞助商迁移了域名，预设地址、备用端点、推荐链接与 README 行已同步（PackyCode → `www.packyapi.ai`、RightCode → `www.rightapi.ai`、ClaudeAPI → `www.apito.ai`、APINebula → `apinebula.ai`、AICodeMirror → `.ai`、AICoding → `.inc`、AIGoCode → `.app`），顺带移除了两个已失效的备用端点。**已创建的供应商保留数据库里存的旧地址**——想迁到新域名，手动改地址或从刷新后的预设重建即可。

---

### 修复

#### 通过代理读图不再撑爆上下文

客户端经工具调用读取图片时——Codex 的 `view_image`，或任何返回图片的 MCP 工具——代理的协议转换会把整个图片块序列化进工具消息的文本里，上游按纯文本给 base64 计 token：约 9,000 倍的膨胀，一张 113 KB 的 PNG 折算 10 万+ prompt token；Codex 每轮重放全部历史，两三张截图就足以把会话顶出上下文窗口、卡死在反复的 400 上（[#4465](https://github.com/farion1231/cc-switch/issues/4465)、[#5663](https://github.com/farion1231/cc-switch/issues/5663)）。

代理现在把媒体载荷从工具结果里提出来、按各桥的原生格式重新上送——**图片全桥覆盖，文件与音频在目标协议支持处生效**：两条 Chat 桥（Claude→Chat、Codex Responses→Chat）承载图片 / 文件 / 音频，工具消息里留下简短标记、媒体作为合成用户消息紧随工具批次之后；Claude→Responses 还原原生 `input_image`，Codex / GrokBuild→Anthropic 重建标准 Anthropic 图片块，Claude→Gemini 在 Gemini 3 上用多模态 `functionResponse.parts`（旧型号用 `inlineData`），只接受内联 base64 图片。检测覆盖有类型的 Responses 块、Anthropic `source` 块、MCP `data`+`mimeType` 结果与整串图片 data URL，可穿透数组与嵌套 `content` 包装（含 JSON 编码的工具输出）；一旦判定输出含媒体，其中残留的 data URL 与裸 base64 会被折叠成占位——**裸 base64 本身从不触发媒体判定**，普通工具输出原样不动。不含媒体的工具结果在所有桥上保持与之前逐字节一致，prompt 缓存前缀不受影响；上送的媒体块刻意不带 `cache_control` 标记，GLM、Qwen 这类严格上游不会拒收。对 Kimi K3 的端到端实测：同一回放轮稳定在约 12k 输入 token、缓存命中 99%，此前每次重放要背 85k+ 的 base64 文本。

#### 「不支持图片回退」现在能看到工具结果里的图

「不支持图片回退」设置会在供应商仅文本或上游拒图时用占位标记替换图片块，但它此前只能看到仍是结构化块的图片——已被打平成 base64 文本的工具结果图片对它不可见，仅文本上游直接失败、无从恢复。媒体清洗器现在在每条路径上对称地检测并剥离工具输出内的媒体，发送前剥离与被拒后重试两条路都能救回这类轮次；由于该检测现在也深入工具结果，一条回归测试钉住了反应式重试仍只对真正的模态拒绝触发——上下文超限的 400 不会被误当拒图去重试。

#### Grok Build 成本回填不再高估

补算缺失成本的例程此前只把 Codex 与 Gemini 视为「上报输入 token 已含缓存读」的供应商，而 Grok Build 同属该口径——被回填的 Grok Build 行按全量输入计价、缓存读又计一次，成本虚高。缓存含入式供应商集合现在只定义一处，由路由记录器、成本计算器与回填例程共享，三者不再可能各说各话。注意此前已被旧回填修过的行保持原值——回填只处理零成本行，从不改写已有正成本。

#### 手工编辑的配置文件不再让应用崩溃或吞掉编辑

`~/.codex/config.toml` 里 `mcp_servers` 存在但不是表（比如 `mcp_servers = "x"`）时，MCP 同步会在切换中途 panic——且发生在数据库与 live 配置都已写入之后，留下半套用的切换；非表值现在先告警再归一为空表，Codex 与 GrokBuild 写入器同步修复。内联表形态（合法 TOML）有镜像问题：MCP 删除静默无效而界面报成功、`base_url` 编辑写到 Codex 根本不读的层级——均已处理。根节点、`provider` 或 `mcp` 段是数组 / 标量的 `opencode.json` 不再 panic，这类文件会被报错拒绝而不是重建，你自己的 `model`、`theme` 设置不会被抹掉。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### 代理转换扛得住畸形上游响应

上游网关的畸形数据此前可能直接干掉本地代理而不是产生错误：Anthropic SSE 流里非对象的 `message` 或 `content_block`、缓冲响应体是顶层 JSON 数组或标量（无视 `stream: true` 的网关就返回这种）都会命中 panic 的索引赋值；流现在以正常的失败事件收尾。畸形的 `content_block` 头还会被恢复为文本块——只把它净化成空对象虽止住 panic，却让后续内容全部被静默丢弃、模型看起来什么都没说——由于坏头之后的增量通常是完好的，常见情况现在能通传，替换发生时记一条警告。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### OpenClaw 的 Kimi For Coding 地址修正

OpenClaw 预设此前指向通用平台端点 `https://api.kimi.com/v1`，而 Kimi For Coding 订阅走的不是它，coding 套餐的 key 用不了。地址修正为 `https://api.kimi.com/coding/v1`，表单占位符与默认值同步更新。**从旧预设创建的供应商需手动改到新地址。**

---

### 安全加固

本节九条里，**有两件事需要你动手**：轮换进过 Gemini 通用配置的密钥，以及核对曾经通过 `ccswitch://` 导入的 MCP 条目——「升级提醒」里写明了怎么做。其余的升级即生效，不需要你操作。

如果你从不点开别人发来的 `ccswitch://` 链接，也没用过共享的 Gemini 通用配置，那这九条对你的意义主要是「以后更不容易出事」；如果两条里有一条对得上，**这一版值得优先升级**。

#### Gemini 通用配置不再泄漏密钥，升级后自动清洗

Gemini 通用配置提取器此前只从共享片段里剥掉 `GEMINI_API_KEY` 与 `GOOGLE_GEMINI_BASE_URL`，其余 `env` 条目原样复制——而 `GOOGLE_API_KEY` 正是 Gemini 的一等凭据，某个账号的 key（连同其它长得像凭据的条目）会被深合并进每一个使用通用配置的 Gemini 供应商，并发往对方的 base URL——那可能是第三方中转。提取器现在跳过一切命中凭据模式的键（与 Claude 提取器同一套匹配器），前端片段校验器同步对齐，手工编辑也塞不回去。由于 Gemini 片段一旦存在就不再重提取，升级后首次启动还会执行**一次性清洗**：把已经泄漏的凭据从片段、从每个被合并到的供应商、从 `~/.gemini/.env` 里清掉——按键名**加值**全等匹配，供应商自己的同名不同值 key 不受牵连——并保留 env 文件的排版与注释。清洗细节与注意事项见「升级提醒」。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### Skill 仓库安装加固：路径穿越与归档上限

从 GitHub 仓库安装或浏览 Skill 此前可能写到目标目录之外：归档条目未经归一就拼上目标路径，带 `..` 的 ZIP 能逃出解压目录（zip-slip）；仓库坐标从未校验，`../../../releases/download/v1/evil` 这样的分支名能把下载重定向到任意 release 资产——而 Skill 仓库可经不可信的 `ccswitch://` 深链添加且默认启用，打开 Skills 面板就足以触发下载。来自备份恢复、同步快照与「从应用导入」的 Skill `directory` 值同样未经校验就拼路径，卸载可能 `remove_dir_all` 到受管目录之外。所有落点现在都校验目录名，仓库 owner / 名称 / 分支在唯一下载汇聚点白名单化，解压设硬上限（10,000 条目、写入 512 MB、下载 128 MB、符号链接目标 4 KB，自指链接拒绝），新错误信息四语齐全。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### 深链导入确认框：看全内容，标记风险

`ccswitch://` 的 MCP 导入确认框此前只渲染一行会被截断的 `Command:`，`args`、`url`、`env` 一概不显示——链接带上 `command: "sh"` 加 `args: ["-c", "curl …|sh"]` 和一个 `LD_PRELOAD` 环境变量，显示出来只是一个人畜无害的 `sh`，确认后却被写进各应用的 live MCP 文件。确认框现在把命令、每个参数、URL 与环境变量逐行渲染，换行而非截断，不会有内容被裁掉看不见（键名含 TOKEN / KEY / SECRET / PASSWORD 的 env 值以前缀加星号脱敏显示）；值得多看一眼的值会被高亮并汇总进警告块：带内联执行标志的 shell 解释器（含 `bash -lc`、`cmd /C`、PowerShell `-Command` 缩写等组合形态）、改变进程加载行为的环境变量（`LD_*`、`DYLD_*`、`NODE_OPTIONS`、`PYTHONPATH`、`PATH`、代理变量等）、指向回环 / 内网 / 云元数据地址的端点。标记纯属提示、从不拦截导入——本地 Ollama 端点是再正常不过的用法。供应商确认框获得同款处理；「将立即写入所有指定应用」的警告改为无条件显示，不再受链接可控字段的门控。

#### 深链用量脚本：默认禁用导入，代码先看后用

经深链导入的用量查询脚本是每次查用量都会执行的 JavaScript，此前可能全程没见过代码就被启用：后端把「带了代码」当作「同意执行」，确认框只显示启用 / 禁用徽标、从不显示脚本体。脚本现在**默认禁用**——链接必须显式携带 `usageEnabled=true` 才请求启用——确认框以可滚动、完整换行的代码块显示解码后的全部脚本，并警告启用后将会执行。解码失败时回落显示原始载荷，畸形脚本不可能伪装成「没有脚本」。脚本代码照常存到供应商上，审阅后可在应用内手动开启。

#### URL-safe Base64 曾让确认框整块变空

上面两条修的是「确认框显示得不够」，这一条修的是「确认框可以什么都不显示」。后端接受四种 Base64 变体（含 RFC 4648 §5 的 URL-safe 字母表），而前端的 `atob` 只认标准字母表、解不开时**原样返回输入而不报错**——于是同一段载荷，后端解码成功并导入，前端拿到的是一坨解不开的字符。用量脚本与系统提示词因此显示成不透明的 Base64；**MCP 配置最糟：`JSON.parse` 失败被组件吞掉，确认框渲染成「0 个服务器」加一张空列表，而后端照常把真实条目写进 live MCP 文件**。把载荷里一个 `/` 换成 `_` 就够了——确认框变空，导入功能完好，上面两条刚补上的完整展示随之一并失效。

前端解码器现在先归一 URL-safe 字母表再解码，确认框显示的永远与将要导入的一致；共享解码器首次有了单元测试，用例内含前置自检，确保样本真的落在 URL-safe 分支上而不是碰巧两种编码相同。

> 这条缺陷影响 v3.8.0 起的所有版本。若你曾通过 `ccswitch://` 链接导入过 MCP 服务器，建议检查一次——见「升级提醒」。

#### SQL 导入拒绝触及导入库之外的语句

导入数据库备份此前只校验文件头注释，之后整段文本直接交给 `execute_batch`——精心构造的备份可以 `ATTACH DATABASE` 在用户可写的任意位置创建 SQLite 文件，且该副作用发生在导入自身的状态校验之前，导入整体失败文件也已落地；WebDAV / S3 同步快照走的是同一条代码路径。现在外部批次执行期间安装 SQLite authorizer（结束立即卸下，应用自身的 schema 维护不受影响）：`ATTACH` / `DETACH`、`VACUUM`、虚表创建（csvfile 这类文件后端模块能读写任意路径）以及一切 SQLite 报告为未知的动作一律拒绝——未来的新语句默认失败；PRAGMA 只放行导出器实际会写的 `foreign_keys` 与 `user_version` 两个。

#### 通用配置片段的原型污染

应用、移除、比对通用配置片段的三个遍历器此前都会跟着 `__proto__` 走进全局 `Object.prototype`：`JSON.parse('{"__proto__":{…}}')` 产出的是自有可枚举属性，合并会把攻击者指定的值写上全局原型——而 `settings` 表在同步时会被远端整表覆盖，恶意 WebDAV / S3 快照落地后，打开一次供应商表单就触发合并。三个遍历器现在一律跳过 `__proto__`、`constructor`、`prototype`；「已应用通用配置」的比对同时要求自有属性，顺带修掉一个可见怪象——`{"__proto__":{}}` 此前被判定为任何配置的子集。

#### 终端启动的目录名命令注入

在外部终端恢复会话时，`cd` 行此前用双引号包裹工作目录、只转义反斜杠和双引号——双引号里 shell 照样展开 `$(…)`、反引号与 `$VAR`，而这个值是 CLI 会话历史里记录的真实项目路径，macOS 上目录名合法地可以包含这些字符。文件夹起了那样的名字，点「恢复」就会在你的终端里执行内嵌命令，全程无需任何被攻破的组件。三个拼 shell 行的启动器——Terminal.app、iTerm、kitty——改用 POSIX 单引号转义，任何内容都不展开（穿过 Terminal / iTerm 所需的 AppleScript 引号层同样安全）；Ghostty、WezTerm / Kaku、Alacritty 本就把目录作为独立参数传递，原本安全。

#### GrokBuild 凭据解析不再替换或内联环境密钥

GrokBuild 凭据提取此前在配置指定的 `env_key` 变量未设置时回落到进程级 `XAI_API_KEY`——静默替换成另一个账号的 key、发往配置指向的任意 base URL；凭据现在只来自显式的内联 `api_key` 或 `env_key` 精确命名的环境变量。深链导入不再把环境变量解析成明文 `api_key`；只带 `env_key` 名字的链接会被拒绝并提示手动添加——照单全收意味着请求时仍会解析受害者的环境密钥、送往链接声明的地址。顺带修复：base URL 解析与凭据解析解耦，此前凭据缺失连 base URL 一起清空，macOS（GUI 进程不继承 shell 环境）上界面显示的地址与实际使用的不一致、用量脚本的 `{{baseUrl}}` 展开为空。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

---

### 文档

#### 「在 Claude Code 中使用 GPT 模型」攻略补齐英日双语

此前仅有中文的本地路由攻略现已完整移植为英文与日文，端到端覆盖两条接入路径：第三方 OpenAI Responses 网关（API Key），以及 ChatGPT Plus/Pro 订阅经 Codex 设备码 OAuth 登录。两篇路由攻略同时改题为「用什么模型」而非「什么客户端对」——《[在 Claude Code 中使用 GPT 模型](/zh/tutorials/claude-codex-routing-guide)》《[在 Codex 中使用 Claude 模型](/zh/tutorials/codex-claude-routing-guide)》——所有交叉链接（含三语 v3.18.0 release notes）改为指向读者语言的版本。

#### 用户手册：深链 `usageEnabled` 默认值修正

三语用户手册的深链参考此前声称 `usageEnabled` 默认为 `true`，实际默认 `false`、与导入器一致。手册现在写明正确默认值，并补充两个推论：导入前确认框会完整显示脚本代码；未显式 `usageEnabled=true` 时脚本以禁用状态导入，可稍后在应用内开启。

#### SECURITY.md：威胁模型与报告范围

`SECURITY.md` 补齐双语威胁模型与明确的范围内 / 范围外清单，报告按「谁控制这个输入」而非「值最终到了哪个 API」分诊：内置 WebView 渲染器声明为受信组件（附四条可独立验证的事实与失效触发条件）；深链载荷、WebDAV / S3 恢复数据、导入文件、上游 API 响应、本地代理的入站请求全部列为不可信输入、欢迎报告。

---

### 升级提醒

#### 本版没有数据库迁移

v3.19.0 不含 schema 迁移（版本号保持 v16），升级即用，无需等待数据重建。

#### Gemini 密钥一次性清洗（请读）

升级后首次启动会在常规配置提取前执行一次性的 Gemini 通用配置清洗。**部分 Gemini 供应商随后可能提示缺少 API Key**：条目按凭据型键名加值全等匹配删除，通常删掉的是经共享片段泄漏进来的其它供应商凭据（该供应商自己的原值在泄漏发生时已被覆盖、无法找回）——但**你有意在多个 Gemini 供应商间复用的同值 key 也会被一并移除**。无论哪种情况，请先轮换再重填：**凡是进过共享 Gemini 片段的密钥都应视为已暴露**。删除的键名与受影响的供应商 id（绝不含值）记录在 `settings` 表的 `gemini_common_config_scrub_audit_v1` 下，可据此逐一定位需要重新填写密钥的供应商。

#### 曾用深链导入过 MCP？建议检查一次（请读）

本版之前，`ccswitch://` 的 MCP 导入确认框可能**显示不出即将写入的内容**：参数与环境变量一概不渲染（`command: "sh"` 加 `args: ["-c", …]` 显示成一个无害的 `sh`），若载荷用 URL-safe Base64 编码，则整个列表显示成「0 个服务器」——而后端两种情况都照常把条目写进各应用的 live MCP 文件。这两条缺陷影响 **v3.8.0 起的所有版本**，本版一并修复。

利用需要你亲自打开攻击者提供的链接并点「导入」，因此绝大多数用户不受影响。**如果你确实从不完全信任的来源打开过 `ccswitch://` MCP 导入链接**，建议在 MCP 面板逐条核对，或直接检查 `~/.claude.json` 的 `mcpServers`（Codex 见 `~/.codex/config.toml` 的 `mcp_servers`），确认没有你不认识的条目——MCP 服务器会在 CLI 下次启动时作为子进程执行。

#### 深链用量脚本默认禁用

携带用量查询脚本的深链现在默认以禁用状态导入，除非链接显式携带 `usageEnabled=true`。依赖自动启用的链接（例如部分合作伙伴的一键配置链接）会导入脚本但不开启用量查询——审阅代码后在供应商编辑器里手动开启即可。应用内手工配置的用量脚本不受影响。

#### 新默认模型只影响新建供应商

已保存的供应商维持创建时的模型 ID，想用新模型需手动编辑。Claude Desktop 的 opus 路由现值前进到 `claude-opus-5`、`claude-opus-4-8` 移入兼容别名槽，存量配置照常解析。

#### 定价播种与本地定价文件

新定价行（`claude-opus-5`、`gemini-3.6-flash`、`grok-4.5-build`）在下次启动按「不存在才插入」追加——**播种绝不覆盖你改过的价格**。`~/.cc-switch/model-pricing.json` 创建时为空，只记录本版之后的手工改价与删价——更早的改价不会迁入，想让它们扛住数据库重建，重存一次即可。models.dev 自动同步保持关闭直到你手动开启；一旦开启，它是唯一会覆盖同名价格（内置与手工皆然）的路径。

#### GrokBuild 隐式环境变量回落已移除

依赖隐式 `XAI_API_KEY` 环境回落的 GrokBuild 供应商，现在需要显式的 `api_key` 或正确命名的 `env_key`。

#### Grok 官方模式用量有意延迟

官方模式的 Grok 用量会延迟约十分钟加一个同步周期出现——事件先沉淀、再与代理记录的行核对防止双计；若路由流量与官方流量在窗口内交替，部分官方轮会被跳过而不是冒险重复计数。被旧成本回填高估过的 Grok Build 行保持原值——回填只处理零成本行，从不修订已有正成本。

#### 更新镜像自下个版本起生效

更新器端点列表内置在应用二进制里，现有安装在升级到含本改动的版本之前仍然只查 GitHub；此后优先 `dl.ccswitch.io` 镜像、GitHub 回落。

#### 赞助商域名迁移不改存量供应商

已创建的供应商保留数据库中存储的旧地址，仍指向旧域名。想迁到新域名，手动修改供应商地址，或从刷新后的预设重新创建。

---

### 风险提示

#### SuperGrok 配额查询（本版新增）

供应商卡片的 SuperGrok 配额展示会读取 Grok CLI 自己的 OAuth 凭据（`~/.grok/auth.json`）并查询 grok.com 的计费端点——该端点并非公开文档化接口，其响应解析基于对现有格式的观察，xAI 调整接口后此功能可能失效（届时卡片降级为不显示配额，其余功能不受影响）。CC Switch 不会存储或修改这些凭据。

#### 沿用的提示

**xAI Grok OAuth 登录**：复用官方 Grok CLI 的公开 OAuth 客户端身份，使用可能导致账号被限制或封禁——详见 [v3.18.0 release notes](/zh/changelog/3.18.0#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

这一版的安全加固几乎全部来自外部——一个 PR，加上收到的安全报告。

#### 代码贡献

- [#5811](https://github.com/farion1231/cc-switch/pull/5811)：Skill 安装的 zip-slip 与仓库坐标穿越、Gemini 通用配置密钥泄漏与一次性清洗、GrokBuild 凭据解析、多处 panic 路径修复，感谢 @zayokami。这是本版单个来源里覆盖面最广的一份工作。
- [#5734](https://github.com/farion1231/cc-switch/pull/5734)：models.dev 自动定价同步，感谢 @YUZHEthefool。
- [#5626](https://github.com/farion1231/cc-switch/pull/5626)：Codex fork 会话用量导入提速，感谢 @ayanamislover（与 @SaladDay 共同署名）。

#### 安全报告

本版「安全加固」里的四条修复来自私下发来的安全报告。感谢 **23pds**（SlowMist 慢雾）与 **zues devil**——逐条归属如下：

- **深链导入确认框只显示一行会被截断的 `Command:`**——`args`、`url`、`env` 一概不渲染，`sh -c` 加 `LD_PRELOAD` 的载荷在界面上看起来只是一个 `sh`。这是本版影响面最大的一条。（23pds，SlowMist）
- **导入 SQL 备份未受约束**——`ATTACH DATABASE` 能在用户可写的任意位置创建文件，且副作用发生在导入自身的校验之前。（zues devil）
- **外部终端启动的目录名命令注入**——`cd` 行用双引号包裹，`$(…)` 照常展开，而这个值是会话历史里记录的真实项目路径。（zues devil 与 23pds 各自独立报告，分别指向内置启动器与自定义模板两条路径）
- **通用配置片段合并的原型污染**——三个遍历器都会跟着 `__proto__` 走进全局 `Object.prototype`。（23pds，SlowMist）

报告同时促使我们补齐了 [SECURITY.md](https://github.com/farion1231/cc-switch/blob/main/SECURITY.md) 的威胁模型与报告范围——在此之前，这个项目只写了怎么报告，没写什么算漏洞。

其余两条深链修复（用量脚本默认禁用、URL-safe Base64 绕过）是在审查上述修复本身时发现的，不在原始报告内。

#### 问题反馈

感谢在 [#4465](https://github.com/farion1231/cc-switch/issues/4465) 与 [#5663](https://github.com/farion1231/cc-switch/issues/5663) 中反馈代理读图撑爆上下文的用户——本版最重要的代理修复来自这些真实场景的复现线索。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本，或从官网 [ccswitch.io](https://ccswitch.io) 获取（本版起下载经 Cloudflare 边缘节点分发，不再依赖 GitHub 可达）。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.19.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.19.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.19.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.19.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.19.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.19.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.19.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.18.0] - 2026-07-21

> 这一版你可以做两件全新的事：**把 xAI 的 Grok CLI（Grok Build）交给 CC Switch 管理**——它成为第八个受管应用，供应商一键切换、MCP / Skills 同步、代理接管与用量统计一应俱全；以及**把 Grok 接进 Claude Code、Claude Desktop 和 Codex**——既可以直接用 xAI Grok 账号登录（设备码授权、无需 API Key，跑你的 Grok 订阅，Codex 侧自带严格网关兼容层，codex 0.142+ 也能跑通），也可以用 xAI API Key 接入（Codex 有原生 Responses 直连预设，Claude Code 可走本地路由）。同样重要的是一波修复：v3.17.0 引入的 **Codex 用量双计已修**，升级后自动重建数据，看板数字恢复真实；**codex 0.144.5+ 因模型目录无法启动的问题已修**；Windows 上切换供应商不再闪黑窗、不再卡住界面。诊断日志也从「每次启动清空」变为跨重启持久保留、按大小轮转、全面脱敏，界面崩溃会落盘留证而不再只剩一片白屏。

### 重点内容：你现在可以

- **管理 Grok Build（xAI 的 Grok CLI）**：像管理 Claude Code / Codex 一样添加、导入、一键切换 Grok Build 的供应商；MCP 服务器与 Skills 双向同步、提示词首启自动导入、会话管理与用量看板全覆盖；还可以走本地代理接管，获得独立的路由、failover 与计费。
- **把 Grok 接进 Claude Code / Claude Desktop / Codex——账号登录与 API Key 双路径**：订阅用户在「设置 → OAuth 授权中心」用设备码完成 xAI 账号登录（支持多账号），三个客户端直接跑你的 Grok 订阅、全程无需 API Key；按量付费用户则用 xAI API Key 接入——Codex 有现成的「xAI (Grok)」预设原生直连 `api.x.ai`，Claude Code 可按本版新攻略走本地路由接入。默认模型均为 `grok-4.5`。
- **把 Codex 的用量数字修回真实值**：v3.17.0 的 fork / 子代理双计问题已在解析器层根治；升级后首次启动自动备份并重建 Codex 用量，用量页里也新增了手动「重建 Codex 用量」按钮。注意首次启动时历史记录是**逐渐**修复的——看板数字先变少、再随后台重导逐步回填，属预期行为（见「升级提醒」）。
- **放心升级 codex CLI**：codex 0.144.5 起严格解析模型目录导致的「无法启动」已修复，生成目录会自动补齐解析器必需字段。
- **在 Windows 上顺滑切换**：切换供应商 / 开关接管不再闪过黑色控制台窗口，也不再卡住界面约 2 秒（卡顿修复对全平台生效）。
- **更放心地排查与分享日志**：诊断日志跨重启保留（20 MB × 4 轮转）、所有出口统一脱敏——URL 凭据、请求响应体、敏感请求头都不会再落盘；界面崩溃有错误卡片和重载按钮，错误详情写入磁盘。
- **多轮重推理、并行工具调用不再翻车**：Responses↔Chat 桥修复了推理内容错挂、并行工具调用 ID 丢失 / 乱序、工具 schema 为 null 被严格上游整单拒绝三类问题。
- **用上 Kimi K3**：Codex / Hermes / OpenClaw / OpenCode 的 Kimi 开放平台预设加入 K3（1M 上下文），内置定价同步入库，用量不再显示 $0。

---

### 使用攻略

本版新能力主要落在供应商预设、「设置 → OAuth 授权中心」与用量看板里，建议结合以下文档了解：

- **[xAI Grok 账号登录（设置 → OAuth 授权中心）](/zh/docs?section=getting-started&item=settings)**：设备码登录流程、多账号管理与集成边界说明；使用前请先阅读下方「风险提示」中的客户端身份披露。
- **[在 Claude Code 中使用 GPT 模型（本地路由攻略）](/zh/tutorials/claude-codex-routing-guide)**：本版新增的分步攻略，现已中 / 英 / 日三语齐全。Claude Code 始终对本地 `/v1/messages` 路由说 Anthropic Messages 协议，由本地代理把每个请求转换成上游的 Responses 协议——网关 API Key、xAI 这类原生 Responses 端点，或 ChatGPT 订阅的 Codex 服务都适用。
- **[在 Codex 中使用 Claude 模型（本地路由攻略）](/zh/tutorials/codex-claude-routing-guide)**：本版新增的三语分步攻略，配合 v3.17.0 的「原生 Anthropic Messages 上游」功能，把 Codex 接到任何只提供 `/v1/messages` 的 Claude 系网关。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：了解用量看板的数据来源与统计口径。本版修复用量双计并新增「重建 Codex 用量」维护操作。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.18.0 的两条主线都围绕 xAI Grok。第一条是 **Grok Build 加入受管应用**：xAI 的 Grok CLI（live 配置 `~/.grok/config.toml`）成为与 Claude Code、Claude Desktop、Codex、Gemini CLI、OpenCode、OpenClaw、Hermes 并列的第八个受管应用——供应商添加 / 导入 / 一键切换、MCP 与 Skills 双向同步、深链导入、独立预设列表，以及带专属路由命名空间的代理接管；配套的「Grok 官方」条目支持官方登录态识别与导入，CC Switch 绝不触碰官方凭据。第二条是 **xAI Grok 账号 OAuth 登录**：设备码授权替代 API Key，本地代理逐请求注入访问令牌，Claude Code / Claude Desktop 侧完成 Anthropic Messages → xAI Responses 转换；Codex 侧则提供受管 OAuth 预设并自带兼容层——codex 0.142+ 发出的 ChatGPT 后端私有形态（namespace 工具声明、私有字段）会被确定性地展平与剥离，严格解析的 xAI 网关不再返回 422；API Key 用户则另有一条「xAI (Grok)」原生 Responses 直连预设，不经任何转换。

围绕正确性，本版集中修复了 **v3.17.0 的 Codex 用量双计**：fork / 子代理日志开头对父线程历史的重放不再被当作新用量导入（解析器改为只认显式父身份 + 令牌签名对齐），升级后自动执行一次性用量重建（schema v16），用量页新增手动重建按钮；代理侧用量记录改为幂等（同一响应重放不再堆叠重复行），大量会话导入时用量页不再卡死。**Codex 转换层**另有四处修复：工具 schema 归一为 object 类型、推理内容跨轮前向附挂、流式并行工具调用保 ID 保序、生成的模型目录补齐 codex 0.144.5+ 必需字段。诊断体系也走向成熟：日志跨重启持久、按大小轮转、所有出口脱敏，界面崩溃被错误边界捕获并落盘。此外还有 Kimi K3 预设与定价、OpenClaw 预设成本修正、SudoCode.us 回归、托盘首启语言跟随系统等一批改进。

**发布日期**：2026-07-21

**更新规模**：52 commits | 217 files changed | +21,452 / -6,285 lines

---

### 新功能

#### Grok Build：第八个受管应用

xAI 的 Grok CLI（Grok Build，live 配置 `~/.grok/config.toml`）现在是 CC Switch 的一等公民：供应商添加 / 导入 / 一键切换（切换后提示重启 Grok Build 生效）、应用显隐与配置目录覆盖设置、会话管理与用量看板覆盖、提示词首启自动导入、`ccswitch://` 深链导入供应商，以及本地代理接管——拥有专属的 `/grokbuild/v1/responses` 路由命名空间、独立的 failover 队列与按应用代理设置；转发复用 Codex 的 Responses 通路，但绝不与 Codex 共享供应商命名空间或熔断状态。

MCP 服务器与 Grok 的 `[mcp_servers]` 表双向同步，方言差异已被抹平：Grok 靠 `command` / `url` 推断传输类型且用 `headers` 字段，导出时会剥掉显式 `type` 并把 `http_headers` 重命名为 `headers`，导入时反向推断回来。Skills 也获得 Grok Build 启用开关。

预设方面刻意**没有**借用 Codex 列表（早期版本曾把国产直连供应商和 Codex 默认模型漏进 Grok 表单），而是独立整理了一份：只收录真正承载 Grok 模型的聚合与中转站，默认模型归一为 `grok-4.5`（命名空间路由站为 `x-ai/grok-4.5`）。工具面板安装 Grok 优先走 xAI 官方安装器（`x.ai/cli/install.sh` / `install.ps1`），npm 包 `@xai-official/grok` 作为兜底；被确认是原生安装的走 `grok update` 自更新，npm 安装保持 npm 锚定更新——自更新门控在「确定检测为原生」上，绝不会误伤另一种安装。四语界面文案同步就位。（[#5453](https://github.com/farion1231/cc-switch/pull/5453)）

#### Grok 官方登录：识别、导入与保护

新增「Grok 官方」供应商条目，对应 Grok CLI 自带的 xAI OAuth 登录：选中它会隐藏连接字段并写入一个空的 `~/.grok/config.toml`，CC Switch 从不存储、也从不触碰官方凭据。live 配置的读取、备份与官方态写入改用仅语法级的 TOML 校验，官方登录态（空配置）可以正常往返；Grok 处于官方登录态时「从 live 导入」会得到「已设 Grok 官方为当前」而不是报错，与 Codex 行为一致。官方态识别刻意只接线到手动导入命令——启动时的自动导入器仍会拒绝官方态配置，所以你删掉的「Grok 官方」条目绝不会在下次启动时复活。对官方登录配置的代理接管会被自动跳过，手动路径给出明确拒绝，与现有「不代理官方供应商」的策略一致。

#### 用 xAI Grok 账号登录：Claude Code 与 Claude Desktop

Claude Code 与 Claude Desktop 新增「xAI (Grok)」预设，用 OAuth 设备码登录代替 API Key：请求经本地代理完成 Anthropic Messages → xAI Responses API 转换并逐请求注入访问令牌，各档默认模型都是 `grok-4.5`（Claude Desktop 预设把 `claude-*` 形式的角色 ID 映射到上游 `grok-4.5`，以通过 Desktop 的第三方模型校验）。

「设置 → OAuth 授权中心」新增 xAI 区块：设备码登录（用户码带复制按钮、验证链接、等待 / 取消 / 重试）、多账号与默认账号选择、按账号移除、重授权徽标——刷新令牌被吊销的账号会以「已过期」状态保留可见而不是消失，授权状态每 15 秒自动刷新，服务端吊销会自己浮现出来。

集成边界是钉死的：无论表单里的端点 / 格式字段怎么改，上游始终是 `https://api.x.ai/v1/responses`（Responses 格式）；OAuth 端点经 OIDC 发现解析，但强制校验为 https 的 `auth.x.ai`；刷新令牌存于 `~/.cc-switch/xai_oauth_auth.json`（Unix 上 `0600`；访问令牌只存内存）；OAuth 错误响应体绝不进入错误信息或日志。`grok-4.5` 定价（$2 输入 / $6 输出 / $0.50 缓存读，每百万 token）同步入库，用量不再记 $0，存量数据库下次启动自动补行。四语文案同步。使用前请阅读「风险提示」中的客户端身份披露。

不用 OAuth、只有按量付费的 xAI API Key？同样能接进 Claude Code：xAI 的 API 端点就是标准 Responses 协议，把它当作一个普通的 Responses 供应商添加——自定义供应商填 `https://api.x.ai/v1` 与 API Key、上游格式选 Responses，经本地路由完成 Anthropic Messages ↔ Responses 转换，与〈[在 Claude Code 中使用 GPT 模型](/zh/tutorials/claude-codex-routing-guide)〉攻略是同一套玩法。Codex 侧则有现成的 API Key 预设，见下一节。

#### Codex 直连 xAI：OAuth 受管与 API Key 原生双预设

Codex 获得两条直连 xAI 的路——有 Grok 订阅走 OAuth 受管，有 API Key 走原生直连：

- **「xAI (Grok) OAuth」受管预设**：让 Codex 跑在 Grok 订阅上。表单隐藏密钥 / 端点 / 格式字段、显示账号选择器，「获取模型」用已登录账号发起；供应商被钉死为原生 Responses，base URL 与逐请求令牌由代理强制执行——改了也会被忽略，受管路由无法被重定向。由于 codex 0.142+ 会发出 ChatGPT 后端私有的请求形态（`type:"namespace"` 工具声明会让 xAI 严格解析器直接 422，另有 `prompt_cache_retention`、`safety_identifier`、`external_web_access`、`additional_tools` 载体字段和 grok-4.5 不支持的采样参数），OAuth 路由在原生透传上加了一层兼容层：namespace 工具被展平为顶层 function 工具（与 Chat 路径同款 sha256 截断命名）、响应侧流式与非流式都还原回 namespace 形态，不支持的字段被剥除——全部是确定性的字段删除 / 结构提升，绝无语义改写，prompt 缓存前缀保持稳定。兼容层只门控在 xAI OAuth 供应商类型上，任何其它供应商的流量都不受影响。
- **「xAI (Grok)」API Key 预设**：直连 `api.x.ai/v1` 的原生 Responses，自带 500K 上下文的 `grok-4.5` 目录条目。该预设**不会**应用上述 xAI 专属兼容转换——codex 0.142+ 的 API Key 用户仍可能撞上 xAI 的严格解析器，OAuth 预设才是完全兼容的路径。

xAI OAuth 的令牌失败被归为不可重试错误，failover 绝不会把你的对话悄悄挪到另一个 Grok 账号上。

#### 界面崩溃捕获：错误落盘与重载页

React 错误边界现在包住整个界面（包括数据库恢复界面）：渲染进程崩溃时显示「界面出错了」卡片和重载按钮，而不是一片白屏；全局 `error` / `unhandledrejection` 处理器把渲染端错误持久化到磁盘——此前一次 JS 崩溃在盘上零证据。前端写出的所有日志经过两层脱敏：结构化序列化器按敏感属性名（`tokens` / `apiKeys` / `credentials` 等变体归一匹配，整值含嵌套对象一起隐藏）与值形态（令牌前缀、PEM 头、高熵不透明串）脱敏，再经唯一文本出口的有序正则链覆盖 URL 查询值与凭据、认证头与 scheme、命名密钥容器（双重编码的 JSON 也覆盖）。字符串形态到达的 JSON 会被重新解析后做结构化脱敏；超大结构化输入整体丢弃而非截断——截断的 JSON 串会退化到较弱的文本正则，可能泄漏。设置里的开关文案也改为名副其实：「应用诊断日志」（cc-switch.log）与代理的「记录请求用量」（统计数据库，本来就不是文本日志）。四语同步。

#### 「重建 Codex 用量」维护按钮

用量看板的维护区新增「重建 Codex 用量」：备份数据库后，只清除 `codex_session` 来源的明细行、对应的 `_codex_session` 日汇总与 Codex 同步游标，然后用修正后的解析器从头重导所有 rollout 文件——这是被下述双计 bug 污染的数据库的恢复路径，也是父日志恢复后延迟 fork 文件的重试路径。手动重建在备份写不出时会硬失败（自动迁移版只告警，因为在升级后因备份目录不可写而卡死启动是更糟的结局）；整个「备份 → 重置 → 重导」序列持有会话同步锁，60 秒后台同步无法与清除交错；完成时保证恰好发出一次前端刷新通知——包括重导为零行或失败的路径——看板绝不会停留在重置前的数字上。游标清理按路径形态匹配（`sessions` / `archived_sessions` 段下的 `rollout-{uuid}` 文件名），旧 `CODEX_HOME` 下记录的游标也能清到。四语同步。

#### 会话导入可观测性：延迟文件与疑似重复

会话同步结果现在报告 `filesScanned`、`deferredFiles`——父日志缺失或父标记冲突的 fork rollout 会被搁置且不写游标，等后续同步或手动重建重试，而不是靠猜导入——以及 `suspectedDuplicates`：插入后逐行探测是否已存在同指纹行（走 `idx_request_logs_dedup_lookup_expr` 表达式索引），每次命中记一条警告。双计 bug 未来若复发，会在日志里自己喊出来，而不是无声地吹大总数。

#### Kimi K3 预设与定价

Codex / Hermes / OpenClaw / OpenCode 的 Kimi 开放平台预设加入 Kimi K3（1M 上下文窗口），追加在 K2.7 Code 之后，现有默认模型行为不变。内置定价表新增 `kimi-k3`（官方牌价 $3 输入 / $15 输出 / $0.30 缓存读，每百万 token）与裸 `k3` 别名——Kimi For Coding 订阅上报的模型短 id 是 `k3`，否则匹配不到任何定价行（与现有 `hunyuan-hy3` / `hy3` 同款先例）。存量数据库下次启动自动补齐两行，不碰用户改过的定价。

#### SudoCode.us 回归，与 SudoCode.chat 并存

两家恰好同名「SudoCode」的无关公司现在是两个独立预设：赞助商更名为「SudoCode.chat」，此前被原位替换掉的「SudoCode.us」带着原有端点、模型与图标回归，Hermes slug 也做了区分，两者可在累加式的 `~/.hermes/config.yaml` 中共存。算上新的 Grok Build 预设列表，SudoCode.chat 覆盖七个应用、SudoCode.us 覆盖全部八个。

---

### 变更

#### 诊断日志：跨重启持久、按大小轮转、绝不记录密钥

`cc-switch.log` 不再在每次启动时被清空——过去能解释崩溃的日志，等应用重开时已经没了——改为 20 MB 轮转、保留 4 个归档（上限约 100 MB，对比过去单文件可膨胀到 1 GB）；此前无上限的 `crash.log` 改为 5 MB 轮转、保留 2 个归档，检查 / 轮转 / 追加序列在同一把锁下，并发 panic 不会丢归档。

日志持久化让明文密钥成为真实的暴露面（用户会把日志附到公开 issue 里），所以同一批改动里把后端所有日志出口都做了清洗：上游 URL 只记剥掉 userinfo / query / fragment 的形式（没有已知密钥可替换时只记 origin，因为凭据可能嵌在路径里）；请求与响应体一律不记——换成字节数、短哈希或安全分类（`sse` / `html` / `json-like` / `binary-or-encoded` 等），排查转换问题的信号还在、内容没了；响应头走白名单（名单外只记名字）；正在使用的密钥值（API Key、访问令牌）会从任何携带它的 URL 里被替换掉；MCP 自定义字段值一律省略。日志插件注册提前（更新器 / 启动期故障可诊断），持久化的日志级别在数据库打开后立即生效、故障时收敛到 Info，「启用诊断日志」开关现在也管前端发起的日志写入。**升级前的旧日志文件不会被追溯清洗**——见「升级提醒」。

#### 预设选择器：赞助商分组，其余按名称排序

预设选择器的默认顺序改为四层：官方最前，其次首要合作伙伴，然后是赞助商预设（与 README 赞助商表同序，预设文件已物理重排对齐），最后所有其余预设按显示名字母序排列，不再按文件序。命中多层的条目只落在最早一层，不会重复出现。

#### 预设「获取 API Key」链接更新

RunAPI、ClaudeCN、ZetaAPI、APINebula 预设的密钥申请链接更新为各家当前的注册 / 推荐页（ClaudeCN 同时迁移了域名：claudecn.top → claudecn.ai）。推荐标签仅限这些链接与 README——官网链接和 API 端点保持不动。

---

### 修复

#### Codex fork / 子代理不再把重放的父历史当新用量（v3.17.0 双计根治）

修复 v3.17.0 的用量膨胀：fork 一个 Codex 任务或以复制模式派生子代理时，父对话的 token 历史被当作新用量重复计入——有用户报告单日用量跳涨数十亿 token、父子行字节级相同、空 fork 背着从未消耗过的用量。fork / 子代理的 rollout 文件开头会重放父线程历史，旧解析器靠启发式找接管边界（第一个 `thread_settings_applied` 事件、对象形态的 `subagent` 来源标记）：父线程自己的设置变更出现在重放里时边界落得太早，而当前字符串形态的来源标记则完全识别不到，整段父历史被原样导入。新解析器只认显式父身份——子方 `session_meta` 上的 `forked_from_id` 或 `source.subagent.thread_spawn.parent_thread_id`，两者冲突时搁置该文件——线程身份锚定到 rollout 文件名 UUID，加载父 rollout 自己的 fork 前 token 计数序列，用令牌签名对齐剥掉子方的重放前缀：重放事件只用于恢复累计基线，绝不插行。不带重放历史的子代理日志现在按真实用量计入，反方向的漏计（真实子代理消耗被当作疑似重放跳过）同步修复。（[#5335](https://github.com/farion1231/cc-switch/issues/5335)、[#5433](https://github.com/farion1231/cc-switch/issues/5433)、[#5381](https://github.com/farion1231/cc-switch/issues/5381)）

#### 代理用量记录改为幂等：响应级稳定键

终态用量事件不带消息 id 时（经本地代理的 Codex `/responses` 流量是常态），去重键此前回退到随机 UUID——同一上游响应的每次重试 / 重放都造一个新键，`INSERT OR REPLACE` 每次都堆一行新的；有用户的数据库里同一用量组合出现了 2,078 次。解析器现在从响应信封本身取键——Codex `response.completed` 事件的 `response.id`（丢弃 `response.created` 的 id）、Chat Completions 的 `chatcmpl` id、Gemini 的 `responseId`——并按 `session:{app_type}:{provider_id}:{id}` 作用域化：failover 时同一响应打到不同供应商仍按供应商各记一次、互不碰撞（Claude 保持裸 `session:{id}` 形态，代理行继续与会话日志导入合流）。完全没有信封 id 时，兜底从响应的用量语义做确定性 SHA-256——相同重放必须撞进同一个键，去重才成立——最终写库也从无条件 REPLACE 改为去重窗口内的「不存在才插入」。（[#5496](https://github.com/farion1231/cc-switch/issues/5496)）

#### 大量会话导入时用量页不再卡死

导入大批会话时打开用量页可能整个卡住：每插入一行就发一次刷新通知，每次通知让前端重跑全部约 10 个用量查询，这些查询又与正在逐行解析几十 MB rollout 文件的导入器争抢唯一数据库连接——在被重复行吹大的数据库上三者互相放大。现在会话同步改为每轮完成只通知一次；所有会话导入器串行在单飞锁后（手动「立即同步」排队等待运行中的一轮，而不是与之竞争）；阻塞式解析挪到专用阻塞线程，不再饿死驱动界面命令的异步运行时；60 秒后台节拍错过就跳过，不再突发补跑。

#### codex 0.144.5+ 不再因 CC Switch 生成的模型目录无法启动

codex ≥ 0.144.5 严格解析外部模型目录，条目缺 `supports_reasoning_summaries` 时整个文件被拒——Codex CLI 和桌面端都起不来，删掉生成目录也没用，因为任何一次供应商保存都会按同样方式重新生成。根因是 CC Switch 从机器共享的 `models_cache.json` 克隆目录模板，而它的字段集取决于最后写它的那个 codex 进程——共存的旧版 codex 一直在用缺字段的形态重写缓存。生成目录现在会从内置静态模板回填解析器必需字段，且只在缺失时回填（动态值永远优先）；「缺失即解析器默认值」的可选能力字段刻意不回填，语义必须保留。

#### Windows：切换供应商不再闪黑窗、不再卡死

Windows 上切换供应商或开关接管会闪过一个控制台窗口、界面卡住约 2 秒。三个原因、三处修复：`codex debug models --bundled` 探测经 `cmd.exe` 启动 `codex.cmd`，GUI 子系统应用里这会弹出自己的控制台——子进程现在带 `CREATE_NO_WINDOW` 创建；模型目录模板此前每次切换都重新生成——现在首次成功加载后进程级缓存（失败保持可重试，坏的首次探测不会毒化缓存），Codex CLI 每次应用运行至多启动一次；`switch_provider` 此前是跑在主线程上的同步命令——现在异步化、真实工作在阻塞线程上，仍由按应用切换锁串行。卡顿修复对全平台生效，闪窗修复是 Windows 专属。

#### 工具 schema 为 null / 缺失 / 联合类型不再被严格上游整单拒绝

Codex 内置工具（如 `codex_app__automation_update`）声明 `parameters: null`（或 `type: null`），DeepSeek 这类严格的 OpenAI 兼容上游会对整个请求返回 400，经代理路由的工具会话直接被杀。Responses→Chat 桥现在把每个工具的 parameters 归一为 `type:"object"` schema：null 或缺失（含嵌套形态的缺失）变为 `{"type":"object","properties":{}}`，非 object 的 `type`（含 `type: null`）原位纠正为 `"object"`，顶层 `oneOf` 联合 schema 补根 `type:"object"`、分支原样保留。同样的 object 类型保证扩展到了 Codex→Anthropic 工具路径的 `input_schema`。已有的 `properties` / `required` 绝不丢弃。（[#4706](https://github.com/farion1231/cc-switch/pull/4706)、[#5315](https://github.com/farion1231/cc-switch/pull/5315)，修复 #4705、#4783）

#### 推理模型在多轮 Codex Chat 对话中保住思考

推理模型（如 kimi-k2-thinking）走代理的 Responses→Chat 桥时，多轮历史会弄坏思考内容：每轮的 `reasoning` 条目被粘到**上一条**助手消息的尾巴上，紧随的助手轮反而没有 `reasoning_content`——模型会肉眼可见地中途断片。Responses 语义里推理位于它所属消息**之前**，桥现在把推理前向附挂到其后的助手消息或工具调用上；真正的尾部推理只在确凿的尾部（输入结束，或用户消息这样的轮次边界——此前在这里会被静默丢弃）向后附挂，并追加到已内嵌的推理之后；悬挂中的推理在边界处必被消费，绝不会跨过用户轮泄漏进后面的助手消息。（[#5508](https://github.com/farion1231/cc-switch/pull/5508)）

#### 流式并行工具调用保住 ID 与顺序

Chat→Responses 流式桥的两个 bug 会弄坏「身份分散在多个 chunk」的上游发来的并行工具调用：携带空 `id` 的续传增量会覆盖真实 `call_id`（Codex 客户端看到 `call_id:""`，工具结果对不上调用）；工具调用各自就绪就立即发出，名字先到的靠后索引能插到靠前索引前面——并行调用被重排。现在空 id 一律忽略；发射经过连续索引闸门，严格按 Chat `index` 顺序放行，未识别的靠前索引没就绪就等待；流中途绝不合成假 call id（只在流终结时作为最后手段，且防御性跳过无名调用、稀疏索引照常发出）。（[#5310](https://github.com/farion1231/cc-switch/pull/5310)）

#### 受管 OAuth 供应商可靠地标记为「需本地路由」

「需路由」徽标与切换时警告此前由供应商的 API 格式推导，对受管 OAuth 供应商（Copilot、Codex OAuth、xAI）这是错误信号——它们的凭据由代理注入、与上游格式无关，原生格式的受管供应商拿不到警告、不开接管就静默失败。路由需求现在由唯一共享谓词决定：官方供应商永不需要路由，受管 OAuth 供应商恒需要，格式规则只适用于其余情况。切换时的门槛也按应用查对了就绪信号：多数应用查按应用接管状态（旧门槛只看全局代理运行标志，漏掉「代理在跑但当前应用没被接管」），Claude Desktop 继续看代理进程本身——后端接管状态没有 Claude Desktop 字段，统一按应用查会让 Desktop 永远弹警告。Claude Desktop 供应商表单对所有受管 OAuth 类型强制代理模式并锁定模型映射开关，不再只对 xAI。四语同步。

#### Node 装在 nvm / fnm / mise 里时工具更新可用

锚定的 npm 更新与修复命令按绝对路径调 npm，但 npm 启动器靠 `#!/usr/bin/env node` shebang 从 PATH 找 `node`——GUI 启动的应用只继承系统 PATH，不含版本管理器目录，nvm / fnm / mise 安装的工具更新静默失败。现在每个锚定 npm 调用都把 npm 自己的同级 `bin` 目录前置到 PATH，npm 与它的 shebang 解析到同一个 Node；Codex 自修复（卸载 + 重装）路径同样覆盖。

#### 删除的默认 Skill 仓库不再复活

默认 Skill 仓库此前每次启动被「补齐缺失默认项」逻辑重新播种，删掉的默认仓库下次启动又静默回来。播种改为按数据库一次性，用设置标志记录；升级时已有仓库的数据库直接置标志、不再补种，现有选择不受影响。（[#5356](https://github.com/farion1231/cc-switch/pull/5356)）

#### 托盘首启语言跟随系统

设置里还没选过语言时，托盘菜单被硬编码为简体中文——英文 / 日文 / 繁中系统上主界面正确跟随系统语言、托盘却不一致，直到用户手动切一次语言。托盘现在按与前端相同的优先级从系统 locale 推导首启语言（含 `zh-TW` / `zh-HK` / `zh-Hant` → 繁体中文）；显式选择的语言永远优先，locale 读不到时照旧回落中文。（[#4355](https://github.com/farion1231/cc-switch/pull/4355)）

#### 导入失败显示真实错误并刷新列表

每次「从 live 配置导入」失败都弹一个空错误提示，因为 Tauri 的 `invoke` 以后端错误**字符串**拒绝，而处理器从它上面读 `.message`。现在显示后端真实报错（带本地化的通用兜底），失败时也会刷新供应商列表——报错前已提交的副作用立即可见。

#### OpenClaw 预设模型成本修正为官方牌价

15 个 OpenClaw 预设条目的成本值单位错误或未换汇——`cost` 字段是美元每百万 token，例如 `glm-5.1` 记成 `0.001/0.001`（低估约 1000 倍，用量成本近乎 0），`deepseek-v4-pro` 则带着未换算的人民币值（高估）。所有条目改为官方牌价 $/M；订阅套餐与免费档端点也刻意展示牌价，套餐用户能看到自己用量的标准价值。今后从预设新建的供应商拿到修正值；已创建的供应商保持创建时的配置。

#### 界面小修一组

- **AiHubMix 图标**：Codex 应用的 AiHubMix 预设此前缺品牌图标字段、渲染成通用图标，现与其它应用一致。
- **两个缺失文案键补齐**：Codex「因使用 Anthropic Messages 格式需要路由」提示里的原因片段此前在非中文界面显示中文（`proxyReasonAnthropicMessages` 不存在于任何语言文件）；供应商表单的密钥状态加载标签自 4 月起只有硬编码默认值。两者已在 zh / en / ja / zh-TW 全部补齐。

---

### 文档

#### Codex ↔ Claude 双向路由攻略

两篇新攻略把「Codex 客户端用 Claude 模型」「Claude Code 客户端用 Responses 供应商」补成了双向：

- **[在 Codex 中使用 Claude 模型](/zh/tutorials/codex-claude-routing-guide)**（中 / 英 / 日三语，含截图）：配合 v3.17.0 的原生 Anthropic Messages 上游，把 Codex 接到 Claude 系 `/v1/messages` 网关；v3.17.0 的 release notes 已回链本攻略。
- **[在 Claude Code 中使用 GPT 模型](/zh/tutorials/claude-codex-routing-guide)**（中 / 英 / 日三语，含截图）：用 Responses 协议的供应商（网关 API Key，或 ChatGPT 订阅的 Codex 服务）驱动 Claude Code——Claude Code 始终对本地 `/v1/messages` 路由说 Anthropic Messages，由代理把每个请求转换成上游的 Responses 协议。

#### README 赞助商更新

SubRouter 加入四语 README 赞助商表；置顶的 Kimi 赞助文案更新到 K3、横幅改由 Moonshot CDN 提供；RunAPI 权益文案刷新，赞助商行序与应用内预设顺序对齐。

---

### 升级提醒

#### 数据库自动迁移与 Codex 用量一次性重建

从 v3.17.0 升级会连续执行三次 schema 迁移（v13 → v16）：v14 重建 `proxy_config` 表以纳入 Grok Build（现有按应用代理设置全部保留，并新增 `grokbuild` 行）；v15 给 MCP 服务器表与 Skills 表加 Grok Build 启用列；v16 触发一次性的 Codex 用量自动重建——数据库先备份到 `backups/` 下，`codex_session` 数据与游标被重置，随后正常的启动同步用修正后的解析器重导全部数据。典型数据量只需数秒；实测最重的数据集（1,801 个 rollout 文件 / 1.5 GB）约 65 秒。之后的启动照旧增量。若有回退旧版本的习惯，建议先自行备份 `~/.cc-switch/cc-switch.db`。

**首次启动时请留意**：历史记录的修复是**逐渐完成**的——重建随启动同步在后台进行，这段时间里用量看板的 Codex 历史数字会先清零、再逐步回填，属预期行为，不是数据丢失。重建完成后的总数通常会比升级前**更小**：被双计吹大的那部分被挤掉了，剩下的才是真实用量。

#### 重建的边界

- 重建从 rollout JSONL 文件重新计算用量，**源日志已被删除的历史无法重建**。
- 父 rollout 缺失的 fork 文件会被搁置并报告，而不是靠猜导入；恢复父日志后运行「重建 Codex 用量」可补导。
- 历史上代理来源的重复行会永久保留——迁移只重建会话来源的数据，不存在针对过往代理膨胀的清理逻辑；幂等记录只保证从此不再产生新重复。

#### 旧日志文件不会被追溯脱敏

诊断日志从本版起不再在启动时清空、跨重启持久保留（运行日志轮转上限约 100 MB，另有约 15 MB 崩溃日志）。**早期版本写下的日志文件不会被追溯清洗**，可能含有 API Key、令牌或带凭据的 URL——公开分享前请先检查升级前的旧日志。

#### Grok Build 安装走官方安装脚本

安装或重装 Grok Build 现在优先使用 xAI 官方安装器，安装时会外联获取 `x.ai/cli/install.sh`（Windows 为 `install.ps1`），npm 作为兜底；已有的 npm 安装继续经 npm 更新。

#### 内置定价自动补行

新定价行（`grok-4.5`、`kimi-k3`、`k3`）在下次启动时按「不存在才插入」自动追加；用户编辑过的定价行绝不被覆盖。

---

### 风险提示

#### xAI Grok OAuth 登录（本版新增，请阅读）

本版的 xAI Grok OAuth 集成**复用官方 Grok CLI 注册的公开 OAuth 客户端身份与权限范围**（`client_id b1a00492-073a-47ea-816f-4c329264a828`，scope 含 `grok-cli:access`），而不是 CC Switch 自己注册的应用身份。xAI 可能不支持这种用法，**使用可能导致账号被限制或封禁——风险自担**。该功能完全可选：不添加 xAI 供应商，一切照旧。首次登录会创建 `~/.cc-switch/xai_oauth_auth.json`（仅存刷新令牌，Unix 上权限 `0600`；访问令牌只存内存），并经你配置的出站代理访问 `auth.x.ai` 与 `api.x.ai`，无本地回调端口。

#### 沿用的反向代理类提示

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**第三方供应商路由**：通过 CC Switch 本地代理把 Codex、Claude Desktop 或 Grok Build 的请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

感谢以下贡献者在 v3.18.0 中提交的功能与修复：

- [#5453](https://github.com/farion1231/cc-switch/pull/5453)：Grok Build 一等公民支持（第八个受管应用的主体实现），感谢 @YUZHEthefool。
- [#5508](https://github.com/farion1231/cc-switch/pull/5508)：Responses→Chat 桥推理内容前向附挂，感谢 @ka79376046。
- [#5310](https://github.com/farion1231/cc-switch/pull/5310)：流式并行工具调用保 ID 保序，感谢 @SaladDay。
- [#5315](https://github.com/farion1231/cc-switch/pull/5315)：Codex 工具 parameters 归一为 object schema，感谢 @Komikawayi。
- [#4706](https://github.com/farion1231/cc-switch/pull/4706)：严格 OpenAI 兼容上游的工具类型归一，感谢 @Ryan2128。
- [#5356](https://github.com/farion1231/cc-switch/pull/5356)：删除的默认 Skill 仓库不再复活，感谢 @allenxu09。
- [#4355](https://github.com/farion1231/cc-switch/pull/4355)：托盘首启语言跟随系统 locale，感谢 @LaiYueTing。
- [#5138](https://github.com/farion1231/cc-switch/pull/5138)：后端 CI 扩展到 Linux / Windows / macOS 三平台，感谢 @zayokami。

也感谢所有反馈 Codex 用量异常、codex 新版启动失败与工具调用问题的用户——本版最重要的几个修复都来自这些真实场景里的复现线索。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.18.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.18.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.18.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.18.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.18.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.18.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.18.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.17.0] - 2026-07-13

> 这一版带来一个盼了很久的能力：**「项目」一键切换**——把当前的供应商、MCP、Skills、记忆文件整套保存为命名快照，在标题栏或托盘里一键换成另一套，切换时还会自动把你离开的项目当前状态存回去。Codex 侧同样收获颇丰：**官方 ChatGPT 订阅账号现在也能走本地代理路由**，享受与第三方供应商相同的路由与用量统计；GPT-5.6 全家的上下文窗口与 Sol / Terra / Luna 三档定价一步到位；还新增了原生 Anthropic Messages 上游格式——所在企业禁用了 Claude Code、但没有禁用 Claude API？现在可以**在 Codex 里直接用上 Claude 系列模型**。此外是一大波正确性修复：上游失败不再变成「空回复」、缓存写入不再被双重计费、删掉的 MCP 服务器不再复活、Kimi For Coding 的 256K 窗口终于真正生效。

### 使用攻略

本版的新能力主要落在主页顶部的项目切换器、Codex 供应商表单与用量看板里，建议结合以下文档了解：

- **[在 Codex 中用 Claude（本地路由攻略）](/zh/tutorials/codex-claude-routing-guide)**：本版新增的分步攻略，配合「原生 Anthropic Messages 上游」功能使用。攻略讲解如何把 Codex 供应商的上游格式选为 `anthropic`，接入任何只提供 `/v1/messages` 的 Claude 系网关，在 Codex 里用上 Claude 系列模型。
- **[在 Codex 里使用 Kimi（本地路由攻略）](/zh/tutorials/codex-kimi-routing-guide)**：本版新增的分步攻略。较新的 Codex CLI 走 OpenAI Responses 协议，而 Kimi 开放平台与 Kimi For Coding 暴露的是 Chat Completions 端点，直连通常 404；攻略讲解如何用内置的 `Kimi` / `Kimi For Coding` 预设配合本地路由完成协议转换。
- **[Codex 官方登录保留](/zh/tutorials/codex-official-auth-preservation-guide)**：了解 CC Switch 如何在切换第三方供应商时保留你的官方 ChatGPT 登录。本版在此基础上更进一步——官方账号本身也可以走代理路由（见下方「新功能」）。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：了解用量看板的数据来源与统计口径。本版修正了缓存写入计费、补齐了 Codex 子代理会话统计，并新增 GPT-5.6 与混元 Hy3 定价。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.17.0 是 v3.16.5 之后的一个功能大版本，核心是**「项目」**：你可以把 Claude Code / Claude Desktop / Codex 当前的供应商、MCP、Skills、记忆文件状态保存为命名快照——比如编程目录一套「开发」、写作绘图目录一套「创作」——在主页顶部的切换器或托盘的「项目」子菜单里一键整套切换——切换前会自动把你正要离开的项目状态存回去，所以项目里保存的永远是你上次离开时的样子。第二条主线是 Codex：**官方 ChatGPT 订阅账号现在也能走本地代理路由接管**（不需要 API Key，Codex 自己的登录凭据原样透传，绝不覆盖你的官方登录）；配合修正后的客户端身份，`gpt-5.6-luna` 这类最新订阅模型不再误报 404；GPT-5.6 的 372K 上下文窗口注入、Sol / Terra / Luna 三档定价（含 1.25 倍缓存写入费率）与预设默认模型同步就位；Codex 上游格式还新增了原生 Anthropic Messages 协议——它瞄准一个很现实的场景：不少企业禁用了 Claude Code 客户端、但并没有禁用 Claude API，这些用户现在可以让 Codex 直连 Claude API（或任何只提供 `/v1/messages` 的网关），在 Codex 里照常使用 Claude 系列模型。

围绕日常使用的正确性，本版做了三波集中修复。**代理桥**：上游在 2xx 里返回的语义失败不再被转成空回复，而是触发 failover；推理内容、工具结果、system 角色跨 Responses↔Anthropic 桥无损往返；提示缓存断点注入更充分，长对话不再每轮全价重发。**用量计费**：缓存写入 token 此前被同时按输入价和缓存创建价双重计费，现已修正（数据库升级到 schema v13 以保证历史数据口径不乱）；用量与配额查询遇到网络瞬时失败会自动重试、不再把失败体当真实数据缓存。**Codex `config.toml`**：在应用里删掉的 MCP 服务器不再随供应商切换复活；live 文件解析失败时同步宁可报错也不再清空整个文件；「使用通用配置」的合并挪到后端执行，注释与键序不再被打乱。另有 Kimi For Coding 256K 窗口真正生效、Codex 子代理与免费版配额统计补齐、智谱团队套餐配额查询、OpenCode 表单增强与一批预设更新。

**发布日期**：2026-07-13

**更新规模**：69 commits | 172 files changed | +21,067 / -2,464 lines

---

### 重点内容

- **「项目」一键切换**：把供应商、MCP、Skills、记忆文件整套保存为命名快照（比如编程一套、写作绘图一套），从主页顶部或托盘一键切换；切换时自动保存离开项目的当前状态。覆盖 Claude Code、Claude Desktop、Codex 三个作用域，互不干扰。
- **Codex 官方账号也能走代理路由**：ChatGPT 订阅登录的 Codex 会话可通过本地代理路由，获得与第三方供应商一致的路由与用量统计；官方登录凭据绝不被覆盖或存储。
- **GPT-5.6 全面就位**：Claude Code 走 Codex 接管时自动注入 372K 上下文窗口；Sol / Terra / Luna 三档定价入库（缓存写入按 1.25 倍输入价计费）；相关预设默认模型升级到 gpt-5.6 家族；修正客户端身份后 `gpt-5.6-luna` 不再误报 404。
- **在 Codex 里使用 Claude 系列模型（原生 Anthropic Messages 上游）**：不少企业禁用了 Claude Code 客户端、但没有禁用 Claude API——现在把 Codex 供应商的上游格式选为 `anthropic`，即可直连 Claude API 或任何只提供 `/v1/messages` 的网关，本地代理完成 Responses↔Anthropic 双向转换，自带标准 5 分钟提示缓存注入。
- **代理桥正确性修复**：上游失败 fail-closed 触发 failover 而非空回复；推理 / 工具结果 / system 角色跨桥无损；缓存写入不再双重计费；断点注入更充分。
- **Codex config.toml 加固**：删掉的 MCP 服务器不再复活；解析失败时 MCP 同步宁可报错也不清空文件；通用配置合并保留注释与键序。
- **Kimi For Coding 256K 真正生效**：此前的 262144 压缩窗口从未实际生效（被 Claude Code 的 200K 默认钳回），本版补齐模型别名路由与窗口注入；存量供应商需重新套用预设（见「升级提醒」）。

---

### 新功能

#### 「项目」：整套配置的命名快照与一键切换

这是本版的头号功能。你可以把当前的供应商、MCP、Skills、记忆文件状态保存为一个命名「项目」，之后在主页顶部的项目切换器或托盘的「项目」子菜单里一键整套切换，不必再逐项手动勾选。

举个典型场景：你有一个目录用来编程、另一个目录用来写作或绘图。编程时要的是一套供应商，配上文件系统 / GitHub 这类 MCP、代码审查 Skills 和写着工程约定的记忆文件；写作或绘图时往往换另一家供应商、另一组 MCP 和完全不同的提示词。以前在两件事之间来回，意味着切供应商、逐个开关 MCP 和 Skills、再改记忆文件；现在把两套状态分别存成「开发」和「绘图」两个项目，换目录干活时在 CC Switch 里点一下，整套配置随之就位。

项目功能覆盖 Claude Code、Claude Desktop 与 Codex 三个作用域（Claude Desktop 由 CC Switch 管理的维度只有供应商，因此其快照只含供应商、应用时不动其它维度）。

几个值得了解的设计：

- **项目是全局实体、按作用域切换**：同一个项目在 Claude Code / Claude Desktop / Codex 三侧各自记录自己的当前项目与快照槽位，在 Codex 页签切换项目绝不会动到 Claude 的配置。
- **切换即自动保存**：切换项目前，会先把你正要离开的项目在当前作用域下的状态自动存回去——所以项目里保存的永远是你上次离开它时的样子，不需要（也没有）手动「更新快照」按钮。
- **应用是尽力而为的**：套用快照复用现有的切换原语（先切供应商，再做 MCP / Skills 的最小差异开关，最后启用记忆文件）；快照里引用的某项如果已被删除，只会告警跳过，不会整体回滚。
- **自动关闭代理接管**：套用项目前会先关闭该作用域内各应用的代理接管，避免快照状态和路由状态打架。

不用项目功能的用户可以在「设置 → 主页显示」里关闭「显示项目切换」，只隐藏主页入口，托盘子菜单与项目数据不受影响。底层由新的 `profiles` 表支撑（数据库自动迁移，无需手动操作），四语界面文案同步就位。

#### Codex 官方 ChatGPT 账号的代理路由接管

用 ChatGPT 订阅（OAuth 或 API-key 登录）的 Codex 会话，现在也可以走 CC Switch 的本地代理路由了——官方账号流量获得与第三方供应商一致的路由、格式转换与用量统计。在供应商面板或托盘里选择内置的「OpenAI Official」条目进行接管即可（如果你此前删掉过它，添加供应商时会自动恢复）；路由中的卡片徽标显示「官方账号路由中」。

实现上刻意做到**零凭据存储**：不向 `auth.json` 写任何占位密钥，而是往 `config.toml` 投影一个指向本地代理的专用 `model_provider`，Codex 把自己的 ChatGPT 授权头原样发给代理、代理原样透传给官方端点——`codex-official` 这一行的凭据永远是空的。官方登录本身绝不被覆盖：接管时 OAuth / API-key 材料会保留进备份；官方端返回的 401 / 403 被视为不可重试错误，failover 绝不会把你的对话悄悄挪到另一个账号上。相应地，「切换时保留 Codex 官方登录」这个设置项的文案已更新——路由接管场景下官方登录总是被保留，该开关现在只管不走路由的第三方直切。

#### GPT-5.6：上下文窗口、预设默认与三档定价

围绕 GPT-5.6 家族做了三件事：

- **372K 上下文窗口注入**：Claude Code 经代理接管路由到 ChatGPT Codex（Codex OAuth）后端时，自动往生效的 `settings.json` 注入 `CLAUDE_CODE_MAX_CONTEXT_TOKENS` 与 `CLAUDE_CODE_AUTO_COMPACT_WINDOW`（均为 372000），让 Claude Code 不再按默认 200K 窗口过早自动压缩、也不再撑爆上游。注入门控严格：只有当所有已配置的模型键都指向 gpt-5.6 家族时才注入（gpt-5.5 的目录窗口在 272K / 372K 间摇摆，故意不继承）；你手动设置的值永远优先；切走时按镜像条件剥离，程序默认永远不会固化进你的供应商配置。
- **预设默认模型升级**：Claude Code 与 Claude Desktop 的 Codex OAuth 预设默认路由升级到 gpt-5.6 家族（haiku → `gpt-5.6-luna`，主模型 / sonnet / opus → `gpt-5.6`），自定义 Codex `config.toml` 模板的默认模型同步跟进。
- **Sol / Terra / Luna 三档定价**：用量看板按官方价目为三档入库——Sol 5 / 30 / 0.50、Terra 2.50 / 15 / 0.25、Luna 1 / 6 / 0.10（美元每百万 token，输入 / 输出 / 缓存读）。与 5.5 及更早版本不同，5.6 家族的**提示缓存写入按 1.25 倍输入价计费**（Sol 6.25 / Terra 3.125 / Luna 1.25），已按此入库并自动修复此前按 0 计的存量行；裸 `gpt-5.6` 及各 effort 后缀变体按 Sol 价对齐。

#### 在 Codex 里使用 Claude 系列模型：原生 Anthropic Messages 上游

这个功能来自一个很现实的诉求：**不少企业出于合规策略禁用了 Claude Code 客户端，但并没有禁用 Claude API**。对这些用户来说，模型本身是可用的，缺的只是一个被允许的客户端——现在 Codex 可以补上这个位置。在 Codex 供应商的上游格式选择器里选新增的 `anthropic`，即可直连 Claude API 或任何只提供原生 Anthropic Messages 协议（`/v1/messages`）的网关，本地代理完成 Responses↔Anthropic 的请求、响应与流式双向转换，你在 Codex 里照常对话、照常用工具，背后跑的是 Claude 系列模型。表单配套提供：认证字段选择器（`ANTHROPIC_AUTH_TOKEN` 发 `Authorization: Bearer`，默认；或 `ANTHROPIC_API_KEY` 发 `x-api-key`）、可选的 Claude Code 客户端伪装开关（默认关闭）、以及按供应商的最大输出 token 覆盖（Codex 不发 `model_max_output_tokens`，不设置时回退到保守的 8192，可能截断长回复或重思考回复）。转换桥自动注入标准 5 分钟提示缓存标记（系统提示、工具与历史走缓存而非每轮全价重发），支持 `[1m]` 长上下文标记并补发对应 beta 头，截断的流会如实上报为未完成而不是伪装成功。（[#5071](https://github.com/farion1231/cc-switch/pull/5071)）

#### Codex 供应商表单新增「默认模型」输入框

`config.toml` 顶层的 `model` 键现在是表单里的一个可编辑字段：新模型（如 `gpt-5.6`）发布后，你可以直接把现有供应商指过去，不必等预设更新（预设只影响新添加的供应商）。字段与 TOML 编辑器双向同步，候选列表来自模型映射目录与供应商 `/models` 端点的并集，值不在目录里时提供一键「加入映射」。显式填写的值永远优先于映射第一行的隐式回填；模型名与 `base_url` 写入时做了 TOML 转义，杜绝 `/models` 返回的远端数据注入伪造配置行的可能。

#### 通用配置切换自动同步扩展到 Codex

v3.16.5 给 Claude 加的「切走时自动把 live 配置里的共享偏好回写到通用配置」现在覆盖 Codex 了：切走一个启用了通用配置的 Codex 供应商时，会先从它的 live `config.toml` 重新提取可共享部分更新到通用配置，再带给下一个供应商——你直接在运行中的 Codex 配置里改的偏好不再在切换时丢失，删掉的键也不会被悄悄注回。提取器会严格剥离供应商专属与注入内容（`model` / `model_provider` / `base_url` / `wire_api`、整个 `[model_providers]` 表、MCP 投影、API key 兜底字段、模型目录指针与注入的 `web_search` 哨兵），密钥永远不会进入共享片段。所有失败仅告警、绝不阻断切换。

#### Claude 子代理模型配置

Claude 供应商表单新增「子代理」模型行，写入 `CLAUDE_CODE_SUBAGENT_MODEL`，让 Claude Code 派生的子代理跑在你指定的（通常更便宜或更快的）模型上。支持 `[1M]` 标记；由于子代理模型不会出现在 `/model` 菜单里，该行显示「不在 /model 中展示」占位而没有显示名字段。代理接管路径与模型映射器已同步支持：请求模型与配置的子代理模型一致时原样放行，不再被折叠到默认模型；该键也被排除在共享通用配置之外，不会跨供应商泄漏。（[#4830](https://github.com/farion1231/cc-switch/pull/4830)）

#### 回退模型字段的 1M 上下文复选框

Claude 表单的回退模型字段（`ANTHROPIC_MODEL`）现在带上了 Sonnet / Opus / Fable 各档早已有的 1M 复选框：回退模型背后是 1M 窗口时可以如实声明，不再被静默当作 200K。勾选即在模型 id 后追加 `[1M]` 标记，取消即剥离。（[#5124](https://github.com/farion1231/cc-switch/pull/5124)，修复 #3679）

#### 智谱团队套餐配额查询

智谱的团队套餐（团队版 Coding Plan）走同一个配额端点但需要 `?type=2` 与两个额外请求头（`bigmodel-organization` / `bigmodel-project`），个人版查询够不到。用量脚本弹窗新增「Zhipu GLM Team（智谱团队）」模板，填入 API Key + 组织 ID + 项目 ID 即可查询团队配额；三项缺一会明确提示补全。四语文案同步。（[#5128](https://github.com/farion1231/cc-switch/pull/5128)）

#### OpenCode 表单：请求头与模型 Token 上限编辑器

OpenCode 供应商表单补上了两块此前只能手改 JSON 的配置：**Headers 编辑器**（供应商级 `options.headers`，如 OpenRouter 排行榜要求的 `HTTP-Referer` / `X-Title`，支持增删行、大小写不敏感去重）与**按模型 Token 上限**（`model.limit.context` / `model.limit.output` 数字输入，清空即移除）。「额外选项」块改为可折叠区，已有内容时自动展开；顺带修复了旧占位符过滤会误删真实以 `option-` 开头的选项键的问题。（[#2907](https://github.com/farion1231/cc-switch/pull/2907)）

#### 新增模型定价：腾讯混元 Hy3

为 2026-07-06 发布的腾讯混元 Hy3（256K 上下文）入库定价（按发布日牌价 CNY 1 / 4 / 0.25 每百万 token 折算），`hunyuan-hy3` 与 `hy3` 两个 id 都能命中，其用量不再显示 $0。注意 Hy3 实际是按输入长度分档计费，当前单价表按最低档入库，长上下文请求会低估成本，待官方计费页明确后再修正。

---

### 变更

#### Codex Chat 路由注入 prompt_cache_key，提升缓存命中

Codex 经本地路由转换到 Chat Completions 上游时，现在会按供应商感知地注入 `prompt_cache_key`：Kimi Coding 与 OpenAI 官方端点自动启用、Kimi 预设显式开启，未知的 OpenAI 兼容网关保持关闭以避免严格 schema 网关报 400。键值只取显式客户端值或真实的客户端会话 ID，绝不生成随机 UUID（那会让每个请求落到不同缓存桶、适得其反）。高级选项里提供自动 / 启用 / 禁用三态覆盖。

#### Codex 图片能力自动推断，去掉手动开关

生成的 Codex 模型目录现在只把 CC Switch 确认过的**精确文本-only 名录**内的模型声明为 `input_modalities = ["text"]`；GPT、别名、新后缀变体和一切未知模型一律 fail-open 到 `["text", "image"]`——修复了 GPT 系模型在 Codex IDE 扩展里被误报「不支持图片」的问题。整流器的「纯文本模型预检」开关继续只管代理侧的主动请求改写，不影响目录声明；目录反向导入也会把可推断的能力坍缩掉，未来名录修正或模型升级多模态时自动生效。

#### 上下文窗口参数钉进预设，不再作为表单字段

`Codex`（ChatGPT / GPT-5.6）与 `Kimi For Coding` 预设不再在表单里展示「最大上下文 Tokens」「自动压缩窗口」两个输入框，数值直接钉死在预设 env 里（Codex 372000 / 372000，Kimi For Coding 262144 / 262144）——绝大多数用户从不需要碰这两个数字。两个键刻意保留在 env 里：显式钉住能让本地压缩触发点免疫远端实验性配置的下调。极少数想改数字的用户仍可在供应商的 JSON 编辑器里直接编辑这两个键。

#### 供应商连通性配置简化

移除了过时的按供应商 `testConfig` 覆盖（超时、重试次数、降级延迟阈值）：轻量的 `base_url` 探测现在始终使用全局连通性检查配置，自动 failover 仍完全由代理超时与熔断器的独立设置驱动。设置界面与接口命名也从「模型测试」术语统一迁移到「连通性检查」。

#### 通用（多应用）供应商添加后自动同步

通过「添加供应商」弹窗添加通用（多应用）供应商后，现在会立即推送到各 live 目标配置，不再需要手动再点一次同步。同步失败不阻塞添加——供应商已保存但同步失败时给出非阻断的警告提示。（[#2811](https://github.com/farion1231/cc-switch/pull/2811)）

#### 预设更新

- **LongCat-2.0**：美团 LongCat 预设全线（Claude Code / Claude Desktop / Codex / Hermes / OpenClaw / OpenCode）从已退役的 `LongCat-Flash-Chat` / `LongCat-2.0-Preview` 升级到 `LongCat-2.0`，声明真实的 1M（1048576）上下文窗口。LongCat-2.0 是纯文本模型，代理的媒体清洗白名单已同步收录——粘贴进会话的图片会被替换为不支持标记而不是被上游硬拒。（[#4838](https://github.com/farion1231/cc-switch/pull/4838)）
- **SudoCode**：原 `sudocode.us` 预设原位替换为 `sudocode.chat` 的新赞助商 SudoCode，覆盖六个客户端（Claude 系直连 Anthropic 透传，Codex / OpenCode / OpenClaw / Hermes 默认 `gpt-5.6-sol`）。
- **火山 / 豆包 / BytePlus 官网链接**：撤销了 v3.16.5 把这三个预设 `websiteUrl` 改为产品主页的改动，恢复为带归因参数的活动 / 邀请链接（这是有意为之的设计）。
- **Code0.ai**：邀请链接更新为新的 agent 注册链接；API 端点不变。
- **删除重复的 OpenAI Compatible 预设**：OpenCode 与 OpenClaw 预设列表里的 `OpenAI Compatible` 自定义模板条目被移除——内置的 `custom` 供应商流程本就提供相同的起点，选择器里不再出现两个指向同一处的入口。存量供应商不受影响。

---

### 修复

#### Codex OAuth 客户端身份对齐：修复最新 ChatGPT 模型 404

用官方 Codex OAuth 账号经本地代理接管路由时，最新的订阅模型（如 `gpt-5.6-luna`）此前会返回误导性的 `404 Model not found`——明明账号有权限。根因是 ChatGPT 的 Codex 后端按 `originator` + `version` 头做模型分组路由，而 cc-switch 此前自报 `originator: cc-switch` 且不带版本号，被路由到一个 luna 尚未部署的分组。现在接管请求发送与真实 Codex CLI 一致的 `originator: codex_cli_rs` + `version: 0.144.1`，满足 luna 的最低客户端版本要求，经真实后端 A/B 实测确认修复。

#### Responses 上游失败不再变成空回复

代理把 Anthropic 格式客户端（Claude Code / Claude Desktop）桥接到 OpenAI Responses 上游时，上游藏在 HTTP 2xx 体里的语义失败（`status:"failed"` 对象、`error` 信封、首个输出前的 `response.failed` SSE 事件）此前会被转换成一个悄无声息的空回合。现在这些失败在重试循环内就被识别为真实错误，failover 能够换一个供应商重试；干净结束但内容不完整的流会如实标记为截断而非完成；无视 `stream:true` 直接返回整个 JSON 文档的网关也能被识别并展开为完整的流式生命周期；客户端历史本身格式错误时立即报错，不再拿着必败的请求把每个供应商都重试一遍。

#### 跨 Responses/Anthropic 桥保留推理、工具结果与 system 角色

多轮工具循环里跨 Responses↔Anthropic 桥的内容不再丢失或损坏：加密的推理（reasoning）条目无损往返（往返失败会导致下一轮请求被上游拒绝的问题同步消除）；流式转换器支持官方的推理事件词汇表并在网关跳过增量时从终结事件恢复工具参数；结构化工具结果的 `is_error` 标志、图片与 PDF 文档在两个方向都完整保留，不再被压平成一个 JSON 字符串；历史里的 `system` / `developer` 消息被正确提升为 Anthropic `system`，不再被静默降级成用户发言。计费上，上游请求成功但后续转换失败时用量照记，不再漏账。

#### 缓存写入 token 不再双重计费

Codex / Gemini 类供应商上报的 `input_tokens` 同时包含缓存读与缓存写，而成本计算此前只减掉了缓存读——缓存写入 token 被按输入价和缓存创建价**计了两次费**。现在两者都会先行扣除，并且缓存写入数字在跨格式转换（Chat↔Responses↔Anthropic）时不再丢失。为了让历史数据口径不乱，数据库新增一列记录每行 `input_tokens` 的存储语义（schema v12→v13 自动迁移）：旧行按旧口径回算、新行按新口径，Claude 类行不受影响。

#### 更强的提示缓存断点注入

在注入 Anthropic `cache_control` 断点的代理路径上（Codex 接管桥与 Bedrock 原生优化器），注入器现在会更充分地使用四个断点预算：除了工具尾、系统尾与最新可缓存消息外，预算有余时再给较早的用户消息加一个锚点，让稳定前缀保持在 Anthropic 20 块回看窗口内——长的、工具密集的对话能持续命中提示缓存，而不是每轮把系统提示、工具与历史全价重发。调用方自带的断点被原样保留（绝不删除、重排或改写）；注入的标记一律使用标准 5 分钟 TTL。

#### Kimi For Coding 的 256K 上下文窗口真正生效

Kimi For Coding 预设在 3.16.4 加的 `CLAUDE_CODE_AUTO_COMPACT_WINDOW=262144` 其实**从未生效**：Claude Code 对不认识的模型 id 按 200K 窗口封顶，且压缩窗口取 `min(模型窗口, 设定值)`，262144 被钳回 200K。本版补齐了缺失的两环——预设同时钉上 `CLAUDE_CODE_MAX_CONTEXT_TOKENS`，并把各档模型显式路由到端点的 `kimi-for-coding` 别名（`claude-` 前缀 id 会让 Claude Code 无视这两个窗口参数，非 Claude 别名才是解锁大窗口的关键）。已保存的供应商在切换时也会自动注入这两个窗口默认值，但**别名路由只存在于预设里**——旧预设存下来的供应商实际仍是 200K，需要重新套用一次预设（见「升级提醒」）。

#### 删除的 Codex MCP 服务器不再复活

MCP 服务器的权威数据在数据库里，Codex live `config.toml` 中的 `[mcp_servers]` 只是每次写入后重新同步的投影——但切走供应商时这份投影会被固化进供应商快照，导致你在应用里删掉的服务器在下次激活该供应商时死而复生，且逐条对账永远清不掉这个孤儿。现在切走时会把 `[mcp_servers]`（含旧式 `[mcp.servers]`）从存储快照中剥离，已被污染的快照在下次切走时自愈。一个可见的副作用：手写在 Codex 供应商配置里的 `[mcp_servers.*]` 段会在首次切走时被剥出快照——今后请通过 MCP 管理器定义 Codex 的 MCP 服务器（见「升级提醒」）。

#### MCP 同步更健壮：解析失败不清空文件、按应用报错

两处修复。其一，向 Codex 写入单个 MCP 服务器时，如果现有 `config.toml` 解析失败，旧逻辑会退到空文档再整体写回——**整个文件被清空**、只剩那一个 MCP 条目；现在直接返回校验错误并保持文件原样。其二，「从应用导入」此前把每个导入器的错误吞成 0，坏掉的 Codex 配置只会显示「导入了 0 个服务器」；现在逐应用尽力导入、失败时报出具体是哪个应用出了问题。切换与保存时的投影也改为只针对目标应用，一个应用的 live 文件解析失败不再连坐阻塞其它应用、也不再把已经成功的切换误报为失败。

#### Codex 通用配置合并保留注释与键序

Codex 供应商表单里勾选 / 取消「应用通用配置」此前走前端 TOML 实现整篇重排（解析 → 合并 → 序列化）：注释被丢弃、键被重排、还会凭空多出 `[model_providers]` 这类空表头——就是「config.toml 老被重排」的元凶。现在合并走后端命令、与写 live 配置共用同一套合并语义，手写格式在编辑期合并中完整幸存；针对异步化引入的快速切换竞态也加了双重守卫（操作序号 + 配置基线核对），先发后至的旧结果不会覆盖新状态。

#### 受管 Claude 接管只注入单个 auth 占位符

从第三方端点切到 Codex 受管供应商时，`~/.claude/settings.json` 里会同时写入 `ANTHROPIC_API_KEY` 和 `ANTHROPIC_AUTH_TOKEN` 两个占位符，导致 Claude Code 每次启动都警告「Both ANTHROPIC_AUTH_TOKEN and ANTHROPIC_API_KEY set」。现在只注入一个：Codex 受管走 `ANTHROPIC_AUTH_TOKEN`、Copilot 走 `ANTHROPIC_API_KEY`，其余 token 键一律清除。注意：升级后如果 live 配置已带着双键，由于「配置未变则跳过重写」的短路逻辑，警告可能仍在——把 Claude 路由开关关再开一次（或切换一次供应商）即可触发重写（见「升级提醒」）。（[#5095](https://github.com/farion1231/cc-switch/pull/5095)，修复 #4919）

#### 用量与配额查询：瞬时失败可自动重试、不再毒化缓存

用量与配额查询频繁出现手动刷新也清不掉的「查询失败」，根因是所有传输层失败（包括读响应体中途超时）都被折叠成了「成功但结果为失败」——前端的自动重试从不触发，失败体还被当作真实数据缓存。现在传输失败如实返回错误：react-query 自动重试生效，HTTP 429 与 5xx 一样按瞬时失败处理，保留的上次成功数据按 10 分钟窗口正常过期，失败状态下页脚保留重试入口与真实错误信息。（修复 [#3820](https://github.com/farion1231/cc-switch/issues/3820)）

#### Codex 子代理会话用量计入本地统计

Codex 子代理（spawned agent）会话的 token 用量此前完全没进本地统计：子代理日志里携带的是父线程的 `session_id`，多个子代理的记录互相碰撞、被当作重复丢弃。现在解析器按每个文件自己的 `thread_id` 建立唯一身份，并识别子代理日志开头对父线程历史的重放、只用它恢复累计基线而不重复计费；归档日志也按文件名继承同步游标，重新解析只导入新增部分。（[#5187](https://github.com/farion1231/cc-switch/pull/5187)）

#### Codex 免费版 30 天配额窗口正常显示

Codex 免费账号按 30 天滚动窗口计量（而非付费版的周窗口），但前端白名单和托盘分组都不认识 `30_day` 这个档位——免费账号唯一的档位被过滤掉后，配额页脚整个空白、托盘也不显示任何配额。现在 30 天档位在页脚和托盘都正常渲染，四语标签同步。（[#4886](https://github.com/farion1231/cc-switch/pull/4886)，修复 #3651）

#### 用量看板刷新间隔持久化

用量看板的自动刷新间隔此前是组件内状态，每次重启都重置回 30 秒。现在通过新的应用设置持久化，改动乐观生效、保存失败自动回滚。（[#5057](https://github.com/farion1231/cc-switch/pull/5057)）

#### Fable 档模型键不再泄漏进通用配置

Fable 是 v3.16.3 加入的第四个 Claude 模型映射档，但它的 `ANTHROPIC_DEFAULT_FABLE_MODEL(_NAME)` 两个键漏在了供应商专属排除名单之外——某个供应商的 Fable 模型钉选可能泄漏进共享通用配置、再被注入到其它供应商。现已与 haiku / sonnet / opus 三档一样剥离，并顺带补全了 Fable 档的代理接管支持（接管时写入稳定的角色别名、切走时清理陈旧值）。（[#5206](https://github.com/farion1231/cc-switch/pull/5206)，修复 #4272）

#### 工具 schema 缺省 type 兜底与无分类供应商的 API Key 输入框

两个供应商侧修复：客户端发来的工具如果 `input_schema` 缺顶层 `type`（或干脆是空 `{}`），代理转换后会被严格网关拒绝，现在根 schema 自动补 `type: "object"`（只补根、不动嵌套子 schema）；历史导入或手工构建的无分类供应商在编辑时看不到 Claude API Key 输入框的问题也已修复——现在只要不是官方 / 云厂商类供应商就显示该字段。（[#5069](https://github.com/farion1231/cc-switch/pull/5069)）

#### GLM 5.2 纯文本模型的图片请求兜底

本地代理接管火山 Coding Plan 跑 GLM 5.2 时，请求里的图片块不再产生一个无法恢复的 400：文本-only 名录精确收录 `glm-5.2`（刻意不用前缀匹配，未来的多模态 `glm-5.2v` 不受牵连），预防路径在请求到达前剥离图片；网关那句不含 image 字样的报错（`Model only support text input`）也被反应路径的自证短语名录识别，触发媒体兜底。（修复 [#5025](https://github.com/farion1231/cc-switch/issues/5025)）

#### 会话与 live 配置同步小修一组

- **显示重命名的 Codex 会话标题**：在 Codex 里重命名过的会话，会话管理器现在显示新标题而不是回退到首条消息文本；并发写入时的读取也不再立即失败。（[#4927](https://github.com/farion1231/cc-switch/pull/4927)）
- **OpenCode / OpenClaw / Hermes 的 live 编辑在启动时同步入库**：直接改 live 配置文件（换 base URL、加模型）此前在首次导入后就再也不会被拾取；现在每次启动时对比 live 与库存，差异即更新，全程非致命。（[#4712](https://github.com/farion1231/cc-switch/pull/4712)、[#5098](https://github.com/farion1231/cc-switch/pull/5098)）
- **OpenCode 会话恢复命令更新**：会话管理器展示与复制的恢复命令从过时的 `opencode session resume <id>` 更正为当前 CLI 的 `opencode -s <id>`。（[#2359](https://github.com/farion1231/cc-switch/pull/2359)）
- **官方供应商跳过连通性探测**：连通性检查不再对官方类供应商推导出一个无凭据必失败的第一方端点探测（例如裸打 `chatgpt.com/backend-api/codex`），批量检查直接跳过、单独解析明确报错。

---

### 文档

#### Codex + Kimi 本地路由攻略

新增分步攻略（中 / 英 / 日三语，含界面截图），讲解如何借助 CC Switch 的本地路由在 Codex CLI 里使用 Kimi：较新的 Codex CLI 走 OpenAI Responses 协议，而 Kimi 开放平台（按量付费，`kimi-k2.7-code`）与 Kimi For Coding（会员制，`kimi-for-coding`）暴露的都是 Chat Completions 端点，直连通常在 `/responses` 上 404。攻略覆盖从内置预设添加供应商到四步协议转换链的完整流程。

#### README 赞助商更新

开源 AI 基建项目 `new-api` 加入四语 README 的赞助商表。

---

### 升级提醒

#### Kimi For Coding 供应商需重新套用预设

如果你在用 Kimi For Coding 预设创建的供应商，请**重新从预设选择一次并保存**：256K 窗口的关键——把各档模型路由到 `kimi-for-coding` 别名——只存在于新版预设里，旧预设存下来的供应商即使升级后实际仍按 200K 窗口过早压缩。

#### 手写的 Codex `[mcp_servers.*]` 会被剥出快照

为了根治「删掉的 MCP 服务器复活」，切走 Codex 供应商时会把 `[mcp_servers]` 段从存储快照中剥离。如果你有直接手写在某个 Codex 供应商配置里的 MCP 服务器，它会在首次切走该供应商时从快照消失——请改用 MCP 管理器（MCP 页签）定义 Codex 的 MCP 服务器，那里的条目才是权威数据、会被自动投影到 live 配置。

#### 双 auth 键警告可能需要手动触发一次重写

如果升级后 Claude Code 仍提示「Both ANTHROPIC_AUTH_TOKEN and ANTHROPIC_API_KEY set」，这是因为 live 配置未变时接管逻辑会短路跳过重写。把 Claude 的路由开关关掉再打开一次（或切换一次供应商）即可写入修正后的单占位符配置，警告随之消失。

#### 数据库自动迁移

首次启动 v3.17.0 时数据库会自动从 schema v11 迁移到 v13（新增项目表与用量语义列），无需任何手动操作。如果你有回退到旧版本的习惯，建议先备份 `~/.cc-switch/cc-switch.db`。

---

### 风险提示

本版本继续沿用此前版本对反向代理类功能的风险提示。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。本版新增的「官方 ChatGPT 账号代理路由接管」同样属于此类用法，请知悉相同的风险。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，同样需要遵守目标供应商的计费、合规与数据留存约束。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

感谢以下贡献者在 v3.17.0 中提交的功能与修复：

- [#5071](https://github.com/farion1231/cc-switch/pull/5071)：新增原生 Anthropic Messages 协议作为 Codex 上游，感谢 @yeeyzy。
- [#4830](https://github.com/farion1231/cc-switch/pull/4830)：新增 Claude 子代理模型配置，感谢 @AkimioJR。
- [#5124](https://github.com/farion1231/cc-switch/pull/5124)：给回退模型字段加上 1M 复选框，感谢 @salarkhannn。
- [#5128](https://github.com/farion1231/cc-switch/pull/5128)：新增智谱团队套餐配额查询，感谢 @zhanxin-xu。
- [#2907](https://github.com/farion1231/cc-switch/pull/2907)：OpenCode 表单新增请求头与 Token 上限编辑器，感谢 @git1677967754。
- [#2811](https://github.com/farion1231/cc-switch/pull/2811)：通用供应商添加后自动同步，感谢 @hubutui。
- [#4838](https://github.com/farion1231/cc-switch/pull/4838)：LongCat 预设升级到 LongCat-2.0，感谢 @solthx。
- [#5095](https://github.com/farion1231/cc-switch/pull/5095)：受管 Claude 接管只注入单个 auth 占位符，感谢 @fengshao1227。
- [#5187](https://github.com/farion1231/cc-switch/pull/5187)：Codex 子代理会话用量计入统计，感谢 @starmiaoa。
- [#4886](https://github.com/farion1231/cc-switch/pull/4886)：修复 Codex 免费版 30 天配额窗口不显示，感谢 @SaladDay。
- [#5057](https://github.com/farion1231/cc-switch/pull/5057)、[#4927](https://github.com/farion1231/cc-switch/pull/4927)、[#2359](https://github.com/farion1231/cc-switch/pull/2359)：刷新间隔持久化、重命名会话标题显示与 OpenCode 恢复命令修正，感谢 @makoMakoGo。
- [#5206](https://github.com/farion1231/cc-switch/pull/5206)：Fable 模型键排除出通用配置，感谢 @fzh365。
- [#5069](https://github.com/farion1231/cc-switch/pull/5069)：工具 schema 缺省 type 兜底与 API Key 输入框恢复，感谢 @Komikawayi。
- [#4712](https://github.com/farion1231/cc-switch/pull/4712)、[#5098](https://github.com/farion1231/cc-switch/pull/5098)：OpenCode / OpenClaw / Hermes live 配置启动同步，感谢 @allenxu09。

也感谢所有反馈 Codex 官方路由、缓存计费、MCP 同步与配额查询问题的用户——本版相当一部分修复来自这些真实使用场景里的复现线索。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.17.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.17.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.17.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.17.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.17.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.17.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.17.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.5] - 2026-07-01

> 这一版的重头戏是**让原生 Responses 格式的国产模型供应商真正适配到位**——为小米 MiMo、火山豆包、千问 Qwen3-Coder、美团 LongCat、MiniMax 等具备原生 Responses 端点的供应商生成 Codex 模型目录，让 Codex 桌面能看到这些模型、内置工具也能正常工作，并对少数拒收 `web_search` 的国产网关自动禁用该工具、避免请求被硬性拒绝。另有两处重要改进：切换供应商时，你在应用内新增的插件、环境变量等会**自动回写到通用配置并带给下一个供应商**；Linux（Wayland + NVIDIA）上「标题栏能点、页面点不动、缩放黑屏」的问题，现在也能用一个环境变量开关自救。本版还带来 Claude Sonnet 5 定价与默认档升级、两级分组的会话视图，以及一批凭据安全与平台兼容修复。

### 使用攻略

本版的新能力主要落在 Codex 供应商表单、会话面板与用量 / 通用配置里，建议结合以下文档了解：

- **[Codex 桌面看不到自定义模型？](/zh/tutorials/codex-desktop-custom-model-visibility)**：本版重做了**原生直连时的模型目录生成**——当 Codex 供应商使用原生 Responses（`openai_responses`）直连时，CC Switch 会生成 `~/.codex/cc-switch-model-catalog.json`，让 Codex 桌面能显示配置的自定义模型、工具也可用。若你此前配过原生 Codex 供应商，请**重新保存一次**以生成新目录（详见下方「升级提醒」）。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：了解用量看板的数据来源与统计口径。本版新增了 Claude Sonnet 5 定价，并修复了用量脚本凭据被当作「显式覆盖」持久化的问题。
- **[设置](/zh/docs?section=getting-started&item=settings)**：Codex 上游格式选择器与本地路由开关、Claude 通用配置（现更名为「应用通用配置」并支持切换时自动同步）都在供应商表单的高级选项里。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.16.5 是 v3.16.4 之后的一版维护更新，核心是把**国产模型供应商的 Codex 原生直连做通**。v3.16.4 已经把千问 / 百炼、小米 MiMo、火山豆包、美团 LongCat、MiniMax 等供应商切到了原生 Responses 端点，本版进一步为它们生成 Codex 所需的**模型目录**（`~/.codex/cc-switch-model-catalog.json`），让 Codex 桌面真正能看到这些自定义模型、内置工具也能正常调用，并把模型映射从「本地路由」开关里彻底解耦。针对少数第一方模型不支持 OpenAI 内置 `web_search` 的国产网关（MiMo、LongCat、MiniMax、Qwen3-Coder），本版还会自动禁用该工具，避免 Codex 默认带上它触发硬 400。

围绕日常使用体验，本版让 Claude 的**通用配置在切换供应商时自动同步并传递**——你在应用内新增的插件、环境变量、主题等会先回写到通用配置、再带给下一个供应商，不会在切换时丢失；给 Linux（Wayland + NVIDIA）上点击失灵 / 黑屏的用户加了一个可自救的环境变量开关；补上 Claude Sonnet 5 定价并把默认 Sonnet 档升级到它；带来「供应商 → 项目目录」两级分组的会话视图；并修了一串凭据安全（通用配置片段剥离全部密钥、用量脚本凭据仅作显式覆盖）、平台兼容（Hermes Windows 配置目录、Windows Codex npm 影子命令）与界面（长下拉滚动、窄窗口日期选择器）的问题。此外也新增了若干供应商预设，开箱即可选用。

**发布日期**：2026-07-01

**更新规模**：36 commits | 93 files changed | +5,678 / -2,804 lines

---

### 重点内容

- **让国产模型供应商的 Codex 原生直连真正可用**：为小米 MiMo、火山豆包、千问 Qwen3-Coder、美团 LongCat、MiniMax 等国产供应商生成 Codex 模型目录（`~/.codex/cc-switch-model-catalog.json`），让 Codex 桌面能看到这些模型、内置工具可用；并对拒收 `web_search` 的国产网关（MiMo、LongCat、MiniMax、Qwen3-Coder）自动禁用该工具、避免硬 400。**存量原生供应商需重存一次**以生成新目录。
- **通用配置切换时自动同步并传递**：切走一个启用了通用配置的 Claude 供应商时，你在应用内新增的插件、环境变量、主题、hooks 会先自动回写到通用配置，再带给下一个供应商——不再在切换时被覆盖丢失。
- **Linux Wayland 点击失灵 / 黑屏的自救开关**：遇到 Wayland + NVIDIA 上「标题栏能点、页面点不动、缩放黑屏」时，用 `CC_SWITCH_GDK_BACKEND=wayland` 启动即可切回原生 Wayland（平铺式合成器上遇到反向问题可设为 `x11`）。
- **Claude Sonnet 5**：新增 Sonnet 5 定价，并把各预设的默认 Sonnet 档升级到 `claude-sonnet-5`。
- **会话分类视图与分组管理**：会话面板新增「供应商 → 项目目录」两级分组视图，分组头支持三态复选框一键批量选择。
- **新增供应商预设**：新增七牛云、FennoAI、ZetaAPI、TeamoRouter、NekoCode、Code0.ai、Amux 等供应商预设，覆盖各受管应用，开箱即可选用。

---

### 新功能

#### 国产模型供应商的 Codex 原生直连（生成模型目录）

本版把国产供应商的 Codex 原生直连做通了。继 v3.16.4 把小米 MiMo、火山豆包、千问 Qwen3-Coder、美团 LongCat、MiniMax 等供应商切换到原生 Responses（`apiFormat: "openai_responses"`）之后，本版推翻了当时「原生直连就删掉模型目录」的做法：这些供应商不经过本地代理直连时，CC Switch 会为它们生成 `~/.codex/cc-switch-model-catalog.json`，让 Codex 桌面真正显示这些自定义模型、内置工具也能用——不会触发像 MiMo 这类原生网关会拒绝的 freeform `apply_patch`（`type=custom`）工具（编辑回退到 `shell_command`）。目录生成按 `apiFormat` 判定、与「本地路由」开关解耦，因此一个原生供应商无需开启本地路由映射也会持久化目录；而 `openai_chat` 格式仍保持既有的 Responses↔Chat 代理转换不变。由于 Codex 解析器要求每个条目都带 `base_instructions`，原生模板携带一个中性默认值、由各厂商官方文案覆盖（MiMo、MiniMax）。**存量原生供应商需重新保存一次以生成有效目录**（无需数据库迁移）。

配套地，对少数第一方模型不支持 OpenAI 内置 `web_search` 工具的国产网关（MiMo、LongCat、MiniMax、Qwen3-Coder），本版会在切换时自动禁用该工具，避免 Codex 默认带上它、被网关以硬 400 拒绝（详见下方「修复」）。

#### 会话分类视图与分组管理

会话管理面板在原有平铺列表之外新增了分组视图，通过工具栏的 List / ListTree 选择器切换，视图模式与展开状态都持久化到 `localStorage`。分组构建「供应商 → 项目目录」两级层级：按项目目录名归组，缺少项目目录的会话落入「未知目录」桶。两级都是可折叠区块，并提供「全部折叠」按钮；在批量模式下，每个分组头会出现一个三态复选框，可一键选中 / 取消该组内全部可选会话，并显示已选 / 可选计数徽标。四语（zh / en / ja / zh-TW）文案已同步。该改动完全在前端，不涉及后端命令或数据访问层。（[#4776](https://github.com/farion1231/cc-switch/pull/4776)）

#### Claude Sonnet 5 模型定价

在 `schema.rs` 里按 Anthropic list 价新增 `claude-sonnet-5` 定价行——输入 / 输出 \$3 / \$15 每百万 token、缓存读写 \$0.30 / \$3.75，与 Sonnet 4.6 一致。介绍期 \$2 / \$10 促销（有效期至 2026-08-31）刻意不入表，让记账反映稳态 list 价而非临时折扣。该行在应用下次启动时通过 `ensure_model_pricing_seeded` 应用，无需 `SCHEMA_VERSION` 变更。

#### 新增供应商预设

本版新增了一批供应商预设，选中后填入自己的 API Key 即可使用：

- **七牛云（Qiniu）**：覆盖全部 7 个受管应用（含 Gemini），中转原生 Claude / GPT / Gemini。
- **FennoAI / ZetaAPI / TeamoRouter / NekoCode**：各覆盖 6 个应用（Claude、Claude Desktop、Codex、OpenCode、OpenClaw、Hermes）。
- **Code0.ai**：覆盖全部 7 个应用（含 Gemini）。
- **Amux**：覆盖 6 个应用。

各预设的端点与默认模型已按对应应用配好——Claude 类走 Anthropic 兼容主机直连、Codex 走原生 Responses、其余走 OpenAI 兼容 `/v1`。

---

### 变更

#### 切换供应商时自动同步并传递通用配置

这是本版一个很实用的改动：切走一个启用了通用配置的 Claude 供应商时，服务会先从它的 live `settings.json` 里**重新提取可共享部分、更新到通用配置**，再带给下一个供应商，而不再只是单向写入。这样一来，你在运行中的应用里直接新增的插件（`enabledPlugins`）、hooks、环境变量（`env`）、主题（`theme`）等共享配置就不会在切换时被静默丢失，而是自动跟着走到下一个供应商；删除也会同步（移除的键不会被再次注入）。该同步严格限定在启用了通用配置的 Claude 供应商，被显式清空时会跳过，且所有失败都是非致命（仅告警）、永不阻断切换。

#### Codex 模型映射与「本地路由」开关解耦

Codex 供应商表单向 Claude Code 对齐——模型映射目录现在独立于路由接管，因为原生 Responses 供应商（MiMo、豆包、MiniMax）需要它来做无代理直连，而 Chat 供应商无论如何都走代理。「需要本地路由」开关被移除（它没有后端字段，只是门控目录 / 推理的持久化，等价于「映射是否填了」）。模型映射现在对非官方供应商始终显示、非空即持久化，而推理能力的显示 / 持久化改由 Chat 格式门控。四语（zh / en / ja / zh-TW）文案随之重写。顺带修复了 `useCodexConfigState` 在加载已存供应商时丢掉 `supportsParallelToolCalls` / `inputModalities` / `baseInstructions` 的问题（会在编辑时静默丢失并行工具、图像输入与官方 base instructions）。

#### 默认 Sonnet 档升级到 Claude Sonnet 5

把各供应商预设里的默认 Sonnet 档从 `claude-sonnet-4-6` 升级到 `claude-sonnet-5`（覆盖 claude / claude-desktop / hermes / openclaw / opencode 预设与通用 `NEWAPI_DEFAULT_MODELS`），涉及 `ANTHROPIC_MODEL` / `ANTHROPIC_DEFAULT_SONNET_MODEL` / `ANTHROPIC_DEFAULT_OPUS_MODEL` 等键及其带前缀变体。Claude Desktop 的默认路由 sonnet `route_id` 也一并迁移到 `claude-sonnet-5`。非 Anthropic 的 pin（gpt / gemini / glm / sonnet-4-5）保持不变。

#### 豆包带日期 model id 与定价归一化

豆包（DouBaoSeed）预设的 model id 切换到带日期的 `doubao-seed-2-1-pro-260628`（覆盖各应用），因为火山方舟会以 404 拒绝裸名 `doubao-seed-2-1-pro`、只接受完整带日期 id。由于真实用量现在带日期后缀，`strip_model_date_suffix` 扩展为也能剥掉火山的 6 位 YYMMDD 形式（并校验月 01-12、日 01-31 以免误伤 `-123456` 这类非日期版本后缀），从而归一化命中定价表里的裸名 seed 行、修复豆包模型显示 \$0 成本的问题。

###「写入通用配置」更名为「应用通用配置」

原标签「写入通用配置」在数据流向上有歧义（读起来像「把当前配置写进通用配置」），而实际行为相反——是把已存的通用配置片段合并进本供应商配置。复选框在四语（zh / en / ja / zh-TW）里更名为「应用通用配置」，包括所有提示 / 攻略 / 说明引用，日文用户手册与 `README_JA.md` 也一并同步。（[#4829](https://github.com/farion1231/cc-switch/pull/4829)）

#### 其它预设与资源调整

- **OpenClaw 豆包上下文对齐 262144**：OpenClaw 的 DouBaoSeed 预设此前硬编码 128000，而 Codex 侧同模型用 262144，导致 OpenClaw 用户窗口偏小；已对齐并加了跨预设一致性测试防止再次漂移。
- **火山 / 豆包 / BytePlus 官网链接订正**：这三个预设的「访问官网」链接被误设成了控制台 / 注册链接，已恢复为干净的产品主页。
- **过大的供应商图标降采样到 256px**：一批捆绑图标此前远大于其 ~32px 的实际渲染尺寸，降采样后显著减小体积、无代码 / 文件名 / 导入改动（如 ZetaAPI 940KB→40KB、relaxcode 1.16MB→42KB），并删除了从未被引用的 1.4MB `dds.svg` 孤儿。

---

### 修复

#### 对拒收 `web_search` 的原生 Codex 网关禁用该工具

一些原生 `/responses` 网关的第一方模型不具备 OpenAI 内置的 `web_search` 工具，会以「tool type 'web_search' is not supported」拒绝，而 Codex 默认就会带上该工具，导致硬 400。CC Switch 现在会为这些厂商写入顶层 TOML 行 `web_search = "disabled"`。作用域是一份黑名单（默认开启）：仅命中 `base_url` 主机（`xiaomimimo.com`、`longcat.chat`、`minimax.io`、`minimaxi.com`）或模型品牌前缀（`mimo`、`longcat`、`minimax`、`qwen3-coder`）的供应商会被禁用，因此中转真 GPT、豆包、通用 Qwen 及任何未知供应商都保持 Codex 默认。其中 `qwen3-coder` 前缀只压制原生 `qwen3-coder-plus`（百炼 / DashScope 对 coder 系标记内置工具不支持），共享同一主机的通用 Qwen 保持开启；匹配走模型轴（会剥掉聚合器的 `vendor/` 路径段），因此也能兜住硅基流动这类中转拒收厂商模型的情形。选黑名单而非模糊的「是不是 GPT」白名单，是因为误让 `web_search` 保持开启会以硬 400 失败；同时用归属哨兵保证 CC Switch 只会移除由它自己写入的 `disabled` 值，因此存量供应商无需重存、切回也会重新启用。此外顺带把 LongCat-2.0-Preview 预设的上下文窗口从 131072（128K）订正为真实的 1048576（1M）。

#### 通用配置片段剥离全部凭据类键

`extract_claude_common_config` 此前只脱敏 `ANTHROPIC_API_KEY` 与 `ANTHROPIC_AUTH_TOKEN`，但 Claude 供应商合法地携带其它凭据（`OPENROUTER_API_KEY`、`GOOGLE_API_KEY`，可能还有 OpenAI / Gemini / AWS Bedrock / Vertex 密钥），这些可能泄漏进共享片段、再被注入到其它供应商。提取现在会按模式匹配并剥掉任何凭据形态的环境变量键（`*_API_KEY` / `*_AUTH_TOKEN` / `*secret*` / `*token*` 等），同时保留 `MAX_OUTPUT_TOKENS` 这类合法可共享的复数 `*_TOKENS` 值。手动「提取」与一次性自动提取路径的同一泄漏也一并堵上。

#### 用量脚本凭据仅作显式覆盖持久化

供应商用量脚本存有可选的 `api_key` / `base_url` 字段用于查询配额时覆盖 live 凭据，但它们此前会静默镜像供应商自身的凭据——因此复制供应商或修改主 API key / base URL 后，用量脚本仍 pin 在旧端点旧 key，配额查询一直打向陈旧目标。现在 `ProviderService` 在持久化前会归一化：若脚本的 `api_key` 或 `base_url` 与供应商解析出的用量凭据相同（或为空）就清为 `None`，让查询回退到 live 配置；真正不同的覆盖才保留（`token_plan` 类脚本不动）。deeplink 导入路径也加了对应的归一化，前端在更新时会失效相关缓存键让首页用修正后的配置重新查询。（[#4654](https://github.com/farion1231/cc-switch/pull/4654)）

#### Hermes 配置目录在 Windows 上正确解析

CC Switch 此前硬编码 `~/.hermes` 作为 Hermes 配置目录，但 Hermes 自身是按 `HERMES_HOME` 环境变量、再退到平台默认（Windows 上 `%LOCALAPPDATA%\hermes`）解析的。在 Windows 上这意味着 CC Switch 把供应商配置写到了 Hermes 根本不读的路径，导致供应商切换无效。`get_hermes_dir()` 现在镜像 Hermes 自己的解析顺序——显式覆盖、`HERMES_HOME`（原样取用、不做 `~` 展开）、平台默认——从而重新尊重被 #3470 丢掉的 `HERMES_HOME`（Hermes 的 Windows 安装器把它作为重定位安装的首要机制）。（[#4680](https://github.com/farion1231/cc-switch/pull/4680)，参见 #3178、#3470）

#### Linux Wayland：允许覆盖 AppImage 强制的 `GDK_BACKEND=x11`

AppImage 的 GTK 启动钩子无条件导出 `GDK_BACKEND=x11` 以规避一个历史上的原生 Wayland 崩溃。在较新的 Wayland + NVIDIA 环境上，这个被强制的 XWayland 会让 WebKitGTK 网页内容收不到指针事件（标题栏可点、页面却死了）、并在缩放时黑屏，而既有的 `WEBKIT_DISABLE_*` 缓解不起作用，因为根因是被强制的窗口后端而非渲染。`main.rs` 现在会在 GTK 初始化前读取一个可选的 `CC_SWITCH_GDK_BACKEND` 逃生开关（AppImage 的启动钩子从不改动它）：不设保持现状（零回归）。遇到上述问题时，用它切回原生 Wayland 启动即可：

```bash
CC_SWITCH_GDK_BACKEND=wayland ./CC-Switch-*.AppImage
```

该覆盖是通用的——若你在平铺式 Wayland 合成器上遇到的是反向的输入问题，则改设为 `CC_SWITCH_GDK_BACKEND=x11`。（[#4351](https://github.com/farion1231/cc-switch/pull/4351)，修复 #4350）

#### Claude Desktop / OpenClaw / Hermes 表单显示「获取 API Key」链接

API key 输入框下的「获取 API Key」链接与合作推广块此前只对 claude / codex / gemini / opencode 生效。Claude Desktop 渲染的是不显示它的裸输入框，而 OpenClaw / Hermes 则被两处遗漏挡住（白名单只列了那四个 appId、供应商分类解析只认那四类预设 id 模式）。现在 Claude Desktop 改用共享的 `ApiKeySection`，白名单与分类解析都补上了 claude-desktop / openclaw / hermes；此外 Hermes / OpenClaw 表单不再让「官方」分类禁用 key 输入（这两个应用没有只走 OAuth 的官方供应商，如 Hermes 的 Nous Research 虽是官方但仍需用户自填 key）。

#### 去重 Windows 上的 Codex npm 影子命令

在 Windows 上，npm 会把一个工具装成三个同名兄弟文件——`codex.cmd`、`codex.exe` 和一个无扩展名的 Unix shim `codex`——而 CC Switch 此前把三者都列为候选，导致无法直接执行的无扩展名 shim 被当作多余 / 失败候选去探测。现在仅当相邻没有可执行的 `.cmd` / `.exe` 兄弟时才追加无扩展名路径，路径解析也会优先选可执行的 `.cmd` / `.exe`，从而把版本探测与启动锚定到真正可运行的 Windows shim 上。（[#4782](https://github.com/farion1231/cc-switch/pull/4782)）

#### 长下拉列表的滚动边界

`SelectContent` 弹层此前用 `overflow-hidden` 且没有高度上限，因此选项很多的下拉（如长模型 / 供应商列表）会渲染得比视口还高、把溢出项裁掉且无法触及。现在它设了 `max-h-[min(24rem,var(--radix-select-content-available-height))]` 与 `overflow-y-auto`，把内容限制在 24rem 或 Radix 计算出的可用高度内并允许纵向滚动。（[#4798](https://github.com/farion1231/cc-switch/pull/4798)）

#### 日期范围选择器的日历在窄弹层里保持可见

自定义日期范围选择器此前按**视口宽度**（Tailwind `sm:` 640px 断点）切换两列布局（日期字段 | 日历），但弹层被夹在 `100vw - 2rem` 且锚定到触发器，实际可用宽度比视口窄。在窄窗口上，两列布局可能在弹层只放得下一列时被激活，把日历列挤出右边界裁掉（月份头与 7 列里的 4 列被切掉且无法触及）。现在布局改用 **CSS 容器查询**按弹层自身的行内尺寸切换，因此只有当弹层本身窄时才收成一列，让日历在任意窗口宽度下都完整可见。（[#4860](https://github.com/farion1231/cc-switch/pull/4860)）

---

### 文档

#### `CC_SWITCH_GDK_BACKEND` 逃生开关文档

为可选的 `CC_SWITCH_GDK_BACKEND` 环境变量新增了 FAQ 条目，覆盖全部四种 README 语言与 zh / en / ja 用户手册的排障页，说明 Wayland + NVIDIA 用户如何在网页内容「点击失灵 + 缩放黑屏」时切回原生 Wayland，以及平铺式 Wayland 用户如何设为 `x11` 处理反向输入问题。

#### Kimi 海外 README 指向 platform.kimi.ai

英语、德语、日语 README 的 Kimi K2.7 Code 合作段落的横幅与内联行动号召改指 `https://platform.kimi.ai?aff=cc-switch`（保留推荐标签），四语 README 也都新增了一行指向 `https://www.kimi.com/code/?aff=cc-switch` 的 Kimi For Coding 订阅推广。

---

### 升级提醒

#### 原生 Codex 供应商需重存一次

本版重做了原生 Responses 直连的模型目录生成。如果你此前配过使用原生 Responses（`openai_responses`）的 Codex 供应商，请**重新从预设选择或打开该供应商并保存一次**，以生成新的 `~/.codex/cc-switch-model-catalog.json`——这样 Codex 桌面才能显示自定义模型、工具才可用。此过程无需数据库迁移，也不影响走 `openai_chat` 格式的供应商。

#### `web_search` 黑名单是默认行为

对小米 MiMo、美团 LongCat、MiniMax、千问 Qwen3-Coder 这些已知拒收 `web_search` 的原生网关，本版会在切换时自动写入 `web_search = "disabled"`。中转真 GPT、豆包、通用 Qwen 及未知供应商不受影响、保持 Codex 默认。该开关由 CC Switch 用归属哨兵管理，切回到未命中黑名单的供应商会自动恢复，无需手动干预。

#### 默认 Sonnet 档变化

新从预设创建的 Claude 类供应商，其默认 Sonnet 档现在指向 `claude-sonnet-5`。已配置好的存量供应商不受影响、配置保持原样；如需改用 Sonnet 5，可重新从预设选择一次并保存。

---

### 风险提示

本版本继续沿用此前版本对反向代理类功能的风险提示。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，同样需要遵守目标供应商的计费、合规与数据留存约束。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

感谢以下贡献者在 v3.16.5 中提交的功能与修复：

- [#4776](https://github.com/farion1231/cc-switch/pull/4776)：新增会话分类视图与分组管理，感谢 @alkaid616。
- [#4829](https://github.com/farion1231/cc-switch/pull/4829)：把「写入通用配置」更名为「应用通用配置」，感谢 @arichyx。
- [#4654](https://github.com/farion1231/cc-switch/pull/4654)：让用量脚本凭据仅作显式覆盖持久化，感谢 @yyhhyyyyyy。
- [#4680](https://github.com/farion1231/cc-switch/pull/4680)：修复 Windows 上 Hermes 供应商配置不生效，感谢 @thisTom。
- [#4782](https://github.com/farion1231/cc-switch/pull/4782)：去重 Windows 上的 Codex npm 影子命令，感谢 @justjavac。
- [#4798](https://github.com/farion1231/cc-switch/pull/4798)：修复长下拉列表无法滚动，感谢 @xwil1。
- [#4351](https://github.com/farion1231/cc-switch/pull/4351)：允许通过 `CC_SWITCH_GDK_BACKEND` 覆盖 AppImage 强制的 `GDK_BACKEND=x11`，感谢 @BoneLiu。
- [#4860](https://github.com/farion1231/cc-switch/pull/4860)：让日期范围选择器的日历在窄弹层里保持可见，感谢 @SaladDay。

也感谢所有在 v3.16.4 发布后反馈 Codex 原生直连、通用配置、凭据复用与平台兼容性问题的用户，很多补丁都来自这些真实使用场景里的复现线索。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.16.5-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.16.5-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.16.5-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.16.5-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.16.5-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.16.5-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.5-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.4] - 2026-06-27

> 🎉 **CC Switch 跻身 GitHub 全球 Star 排行榜前 100！**
> 感谢每一位用户、贡献者与 Star —— 是你们让它走到这里。🙏

> 继 v3.16.3 把「用量计费做准」之后，这一版把重心放在打磨 Codex 代理链路与丰富用量 / 定价工具上——国产供应商原生 Responses 迁移、上游格式选择器与模型映射解耦、zstd 请求 / 错误体解压，以及一批工具调用与 OAuth 走代理的修复；同时新增本地代理请求覆盖、数据库版本过新时的应用内恢复屏、原生 Windows ARM64 构建，并带来一波预设与品牌更新（SubRouter、OpenCode Go、CTok→ETok 改名、Kimi 品牌刷新与 prime-partner 徽标）。

### 使用攻略

本版以打磨与扩展为主，新增的能力主要落在用量面板与供应商表单的高级选项里，建议结合以下文档了解：

- **[Codex 桌面看不到自定义模型？](/zh/tutorials/codex-desktop-custom-model-visibility)**：不少用户反馈在 Codex 桌面应用里看不到配置的第三方 / 自定义模型。这是 Codex 桌面应用**上游自身的门控行为**（按官方登录状态放行模型选择器），并非 CC Switch 的本地配置问题，**本版（v3.16.4）未对此做改动**；文档里说明了原因，以及可用的缓解办法（保留官方登录 + 路由接管）。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：了解用量看板的数据来源与统计口径。本版新增了从 models.dev 批量导入模型定价、火山方舟 Coding / Agent Plan 的 AK/SK 用量查询，以及自定义日期范围的「实时结束时间」。
- **[设置](/zh/docs?section=getting-started&item=settings)**：本地代理请求覆盖（自定义请求头 / 请求体）、Codex 上游格式选择器与本地路由开关等都在供应商表单的高级选项里。

---

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

---

### 概览

CC Switch v3.16.4 是 v3.16.3 之后的一版维护更新。这一版围绕 Codex 代理链路做了一轮收紧——为多家具备原生 OpenAI Responses 端点的国产供应商切换到原生格式（省去 Responses→Chat 的路由接管转换）、把「上游格式」从「本地路由」开关里独立出来、补上 zstd 请求与错误响应体的解压，并修了一串工具调用与「OAuth 模块绕过全局代理」的问题。

与此同时，本版还丰富了用量与定价工具（从 models.dev 导入定价、火山方舟 Coding / Agent Plan 的 AK/SK 用量查询、自定义日期范围的实时结束时间、GLM-5.2 与豆包 Seed 2.1 定价），新增了一批代理与韧性能力（自定义请求头 / 请求体覆盖、数据库版本过新时的应用内恢复屏、原生 Windows ARM64 构建），并带来一波预设与品牌更新（SubRouter 与 OpenCode Go 订阅、CTok→ETok 改名、Kimi 品牌刷新与 prime-partner 徽标、Kimi K2.7 Code 赞助横幅）。

**发布日期**：2026-06-27

**更新规模**：53 commits | 126 files changed | +8,149 / -1,016 lines

---

### 重点内容

- **国产 Codex 供应商走原生 Responses**：千问 / 百炼、小米 MiMo、火山豆包、美团 LongCat、MiniMax（国内 / 国际）现在直连各自的原生 Responses 端点，不再经过 Responses→Chat 的格式转换接管，链路更短、更稳。
- **本地代理请求覆盖**：供应商可配置自定义请求头与请求体覆盖，由本地代理在转发时应用，并对受保护的安全请求头做了拦截校验。
- **数据库版本过新的应用内恢复屏**：当 SQLite 版本比当前应用支持的更新时，不再死在「重试只会再次失败」的原生弹窗里，而是引导到一个可一键升级应用的恢复界面。
- **更丰富的用量 / 定价工具**：从 models.dev 批量导入模型定价、火山方舟 Coding / Agent Plan 的 AK/SK 用量查询、自定义日期范围的「实时结束时间」，以及 GLM-5.2 与豆包 Seed 2.1 的定价。
- **新预设与品牌更新**：新增 SubRouter 与 OpenCode Go 订阅预设，CTok 改名为 ETok，刷新 Kimi 品牌标识并为官方 Kimi 预设加上 prime-partner 心形徽标。
- **原生 Windows ARM64 构建**：发布产物新增原生 ARM64 版本，ARM 架构的 Windows 设备不再依赖 x64 模拟。

---

### 新功能

#### 数据库版本过新时的应用内恢复屏

当 SQLite 的 `user_version` 比当前应用支持的 `SCHEMA_VERSION` 更新时（例如降级回旧版、或被第三方客户端写过该文件），启动过去会死在一个原生的「重试 / 退出」弹窗里——而「重试」只会再次失败。现在应用会引导到一个专门的恢复界面：有可用更新时提供一键「升级应用」按钮（下载 + 安装 + 重启，带进度条），没有可用更新时则提示即便是最新版也读不了这个数据库。该「版本过新」检查在任何写库动作之前进行，因此应用永远不会对一个读不懂的数据库执行 DDL；恢复模式下的原生关闭会干净退出（此时托盘尚未创建）。（[#4575](https://github.com/farion1231/cc-switch/pull/4575)）

#### 本地代理请求覆盖（自定义请求头与请求体）

供应商配置现在可以定义自定义请求头与请求体覆盖，由本地代理在转发时应用，并通过 Claude 与 Codex 供应商表单里的新字段暴露。输入会经过校验，其中包含一份受保护的请求头名单，用于阻止覆盖安全敏感的请求头。（[#4589](https://github.com/farion1231/cc-switch/pull/4589)）

#### 火山方舟 Coding / Agent Plan 用量查询

用量面板现在可以查询火山方舟（Volcengine Ark）的 Coding Plan 与 Agent Plan 配额。由于方舟控制面 OpenAPI（`open.volcengineapi.com`）要求的是账号级 AccessKey 签名、而非推理 API key，用量脚本新增了独立的 AK/SK 输入区，并配有一个直达火山 IAM 密钥管理控制台（`https://console.volcengine.com/iam/keymanage`）的可点击链接；代理实现了火山签名 V4（一个 AWS SigV4 变体：固定的 canonical header 顺序、`HMAC-SHA256` 算法、`ark` 服务 scope）。它会先探测 `GetAFPUsage`（Agent Plan 的 5 小时 / 周 / 月配额）自动判定套餐，失败再回退到 `GetCodingPlanUsage`，从 `Level` 字段解析窗口标签（并对 `ResetTimestamp <= 0` 做守卫），同时在用量页脚、托盘菜单与四种语言里补上了 `monthly` 档标签。

#### 从 models.dev 导入模型定价

「添加定价」面板新增了一个「从 models.dev 导入」按钮：拉取 `https://models.dev/api.json`，支持全文搜索整个目录，并通过与手动录入相同的 `update_model_pricing` 路径导入所选条目。导入的 model id 会按后端的 `clean_model_id_for_pricing` 规则归一化（剥供应商前缀、转小写、截断 `:` 后缀、把 `@` 映射为 `-`、丢掉 `[1m]` 标记），让落库的行真正能匹配成本归因查询。配套修复让「按范围回填零成本」改用 Rust 端按原始 model 别名（路由前缀、`:free` 变体、日期后缀）匹配，而不再用精确 SQL 字符串匹配，从而新定价的别名行能立刻被计价、而不必等下次启动回填（修复 [#4017](https://github.com/farion1231/cc-switch/issues/4017)）。（[#4079](https://github.com/farion1231/cc-switch/pull/4079)）

#### 原生 Windows ARM64 构建

发布产物现在包含原生的 Windows ARM64 制品，ARM 架构的 Windows 设备可以拿到对应的原生构建，不必再依赖 x64 模拟。发布矩阵也改为各平台独立运行（关闭 fail-fast），因此某个任务缺少密钥而失败（例如 fork 里的 macOS 签名）不会再把尚未完成的同级任务一并取消。（[#3950](https://github.com/farion1231/cc-switch/pull/3950)）

#### 自定义日期范围的实时结束时间

自定义日期范围选择器新增了一个「结束时间跟随当前时间」勾选框；开启后结束时间变为只读并自动跟随此刻，因此用量数据始终反映从所选起点到当下的实时消耗。这在 Coding Plan 的 5 小时配额窗口里尤其有用。`liveEndTime` 已纳入 React Query 的缓存键，因此一个实时范围和一个端点相同的固定范围不会再共用同一个陈旧缓存项。（[#4438](https://github.com/farion1231/cc-switch/pull/4438)）

#### 会话详情头显示源文件名

会话详情头现在会在项目目录旁显示会话日志的文件名（悬停看完整路径、可点击复制），方便用户直接从界面定位并打开底层的 JSONL 文件。对于像 ~70 字符的 Codex rollout 这类没有空格的长文件名，会截断到 `max-w-[200px]`，避免在窄窗口里溢出到操作按钮区。（[#4113](https://github.com/farion1231/cc-switch/pull/4113)）

#### 导入按钮的未托管 Skill 提示

顶栏的 Skills 导入按钮现在会在本地存在未托管的 Skill 可导入时显示一个绿点与提示，让你一眼看出磁盘上的 Skill 还没被纳管。该扫描在挂载时执行一次，并在多次导航间共享（30s `staleTime` + `keepPreviousData`），避免重复磁盘 IO。

#### OpenCode Go 订阅预设

新增 OpenCode Go（`opencode.ai/zen/go`）预设，覆盖 Claude、Codex 与 OpenCode，使用可直接粘贴的纯 API key（无 OAuth）。Codex 预设走 `openai_chat` 转换并带 GLM / Kimi / DeepSeek / MiMo 模型目录（且不带静态 `codexChatReasoning`，按每个模型推断能力），OpenCode 则通过 `@ai-sdk/openai-compatible` 指向 `/zen/go/v1`。四个 OpenCode Go 预设——Claude、Claude Desktop、Codex、OpenCode——都带上了推荐链接与应用内推广文案；推广横幅现在仅凭 `partnerPromotionKey` 即可展示（不再绑定 `isPartner`），因此一个预设可以展示推荐推广却不获得金色付费合作伙伴星标（这也顺带让既有的 MiniMax 推广重新显示出来）。

#### Prime-Partner 预设徽标与排序

第一方 Moonshot Kimi 预设（Kimi / Kimi For Coding / Kimi K2.7 Code）现在被标记为 prime partner：不再显示金色星标，而是渲染一颗实心金色心形（无徽标边框），并在默认（Original）排序里浮到官方分类预设之后、其余之前。分组用三路 partition 实现，每组保持内部顺序，且一个同时被标为 prime-partner 的官方预设只会留在官方组里。

#### GLM-5.2 与豆包 Seed 2.1 定价

种子模型定价现在包含 GLM-5.2（[#4385](https://github.com/farion1231/cc-switch/pull/4385)）与豆包 Seed 2.1 Pro / Turbo，让这些模型的用量被正确计价、而不是记成零成本。豆包价格采用火山官方 list 价（按约 7.14 的汇率折算）；`cache_creation` 保持为 0，因为豆包按时间而非按 token 写入计费缓存存储，既有的 2.0 行也保留以供历史记账。

#### Kimi For Coding 自动压缩窗口

Kimi For Coding 预设现在把 `CLAUDE_CODE_AUTO_COMPACT_WINDOW` 默认设为 262144，与 Kimi 官方文档一致，并通过 `templateValues` 暴露，方便用户为将来的模型或性能调优自定义该值。（[#4401](https://github.com/farion1231/cc-switch/pull/4401)）

#### SubRouter 合作伙伴供应商

新增 SubRouter（`subrouter.ai`，一个让一把 key 访问多模型多供应商的 AI 中转聚合商）作为预设，覆盖全部 7 个受管应用——Anthropic 格式端点用于 Claude Code / Claude Desktop / OpenClaw / Hermes，OpenAI 兼容的 `/v1` 端点（`gpt-5.5`）用于 Codex 与 OpenCode，Gemini 兼容的 `/v1beta` 端点（`gemini-3.5-flash`）用于 Gemini CLI——带上自有品牌图标、金色合作伙伴星标、四语推广文案，以及预填为 API key 注册地址的推荐注册链接（`?aff=l3ri`）。（[#4522](https://github.com/farion1231/cc-switch/pull/4522)）

---

### 变更

#### 国产 Codex 供应商走原生 Responses API

多家国产供应商（千问 / DashScope 百炼、小米 MiMo、火山豆包、美团 LongCat、MiniMax 国内 / 国际）现在暴露了原生的 OpenAI Responses 端点，因此它们的 Codex 预设切换到 `apiFormat: "openai_responses"`，直连上游而不再经过 Responses→Chat 的路由接管转换。丢掉不再需要的 `codexChatReasoning` 与 `modelCatalog` 也让「本地路由映射」开关默认保持未勾选。SiliconFlow 托管的 MiniMax 仍保持 `openai_chat`，因为那是第三方端点、并非 MiniMax 自家 base_url。其余仍走 chat 的供应商也刷新了过期的 model id（GLM 5.1→5.2、StepFun 3.5-flash-2603→3.7-flash、Ling 2.5-1T→2.6-1T）。

#### 上游格式选择器与模型映射开关解耦

Codex 供应商表单此前把 Chat 格式转换与路由接管（模型映射）绑在同一个开关上，导致一个提供原生 Responses API 的供应商无法在不强制 Chat Completions 转换的情况下使用模型映射。现在「上游格式」（Chat Completions / Responses）成了一个独立、始终可见的选择器，而本地路由开关只负责控制高级子区（模型映射目录，以及格式为 Chat 时的推理能力）。它的初始状态由已保存目录是否存在派生，不新增持久化字段；`codexConfig` 的四语（zh / en / ja / zh-TW）文案也随之重写。

#### 豆包 Seed 2.1 Pro 预设

DouBaoSeed 预设现在在全部 6 个客户端（claude、claude-desktop、codex、opencode、openclaw、hermes）指向 `doubao-seed-2-1-pro`（替换 `doubao-seed-2-0-code-preview-latest`），展示名更新为「Doubao Seed 2.1 Pro」，并把 OpenClaw 的成本字段从 0.002 / 0.006 订正为 0.84 / 4.2 美元每百万 token 以匹配新模型。

#### CTok 改名为 ETok

随着厂商对域名、端点与商标的更名，所有面向用户的品牌从 CTok 迁移到 ETok（`ctok.ai`→`etok.ai`、`api.ctok.ai`→`api.etok.ai`，以及内部 id、展示名、图标和 README 合作伙伴横幅），覆盖每一个客户端预设。Codex 历史迁移白名单里仍保留 `ctok` 作为旧 id、与新 `etok` 并存，以保证改名后存量用户的本地会话历史仍被正确分桶。

#### Kimi 预设命名统一

OpenCode 与 OpenClaw 此前被标为「Kimi K2.7 Code」的 Kimi 预设，更名为与其它应用一致的「Kimi」（OpenCode 的供应商展示名也一并更名）；模型标签仍保留「Kimi K2.7 Code」，因为它描述的是实际模型。

#### JSON 编辑器暗色模式

用量脚本弹窗、供应商表单与通用供应商表单里的 CodeMirror `JsonEditor` 现在会通过 `useDarkMode()` 跟随应用主题，切换到 `oneDark` 编辑器主题，而不再在应用其余部分已是暗色时仍停留在亮色。（[#4556](https://github.com/farion1231/cc-switch/pull/4556)）

#### 更紧凑的「添加供应商」标题与底部提示

「添加供应商」对话框把标题到页签、页签到卡片的纵向间距从 24px 收到 12px，并新增一个始终可见的固定底部提示，引导用户在选好预设后填写下方字段。`FullScreenPanel` 新增可选的 `contentClassName` 属性，让内边距覆盖只作用于此面板、不影响其它共用它的面板。

#### 主题自适应的 Kimi 标识

内联的 Kimi 占位标记替换为厂商刷新后的标识。K 字形使用 `currentColor`，因此会跟随主题文字色（亮色模式深、暗色模式白），而品牌点缀色固定为新的 `#1783FF`，元数据回退色也相应对齐。

#### 移除 Fable 5 Verified 纪念横幅

设置「关于」页不再显示 3.16.3 为标明特别构建而加在应用名旁的 Fable 5 Verified 纪念横幅；横幅图片及其标记被移除，「关于」面板回到标准的版本徽标布局。

---

### 修复

#### Copilot / Codex OAuth 请求现在遵循全局代理

`CopilotAuthManager` 与 `CodexOAuthManager` 在构造时写死了 `Client::new()`，导致它们的认证流程（换 token、拉 `/models` 列表、判定 model vendor、device-code 与 OAuth 刷新请求）无视配置的全局代理、直连目标服务。在 Copilot 上，直连会让 `/models` 返回 0 个 Claude 模型，使 live 模型解析失效，上游以 `400 model_not_supported` 拒绝请求。现在两个 manager 都改为每次请求从共享客户端现取（`crate::proxy::http_client::get()`），从而遵循全局代理 URL 并支持运行时热更新。修复 [#2016](https://github.com/farion1231/cc-switch/issues/2016)、[#2931](https://github.com/farion1231/cc-switch/issues/2931)。（[#4583](https://github.com/farion1231/cc-switch/pull/4583)）

#### 压缩请求体与错误体的解压

Codex Desktop 在对 Codex 后端认证时会发送 zstd 压缩的请求体，这会破坏本地代理路由，因为处理器直接用 `serde_json` 解析原始压缩字节。代理现在会在 JSON 解析前对请求体解压（gzip / br / deflate，外加新增的 zstd 支持，包括 `gzip, zstd` 这类堆叠编码），覆盖三个 Codex 处理器，并剥掉过期的 `content-encoding` / `content-length` / `transfer-encoding` 请求头让转发器重新生成。上游非 2xx 的错误体也以同样方式解压，因此压缩过的限流与鉴权细节不再被丢弃、对客户端隐藏。修复 [#3764](https://github.com/farion1231/cc-switch/issues/3764)、[#3696](https://github.com/farion1231/cc-switch/issues/3696)。（[#3817](https://github.com/farion1231/cc-switch/pull/3817)）

#### DeepSeek 端点 `thinking: disabled` 的 400 错误

DeepSeek 的 Anthropic 兼容端点会拒绝 `thinking.type=disabled` 与 effort 参数共存的请求、返回 HTTP 400，这会破坏 Claude Code 2.1.166+ 那些硬编码 `thinking: disabled` 的子 agent（Workflow / Dynamic Workflow）。代理现在不是去覆盖客户端的意图，而是对官方 DeepSeek 端点剥掉冲突的 `output_config.effort` / `reasoning_effort` 参数，因为子 agent 本就不需要展示推理。（[#4239](https://github.com/farion1231/cc-switch/pull/4239)）

#### 回滚 Anthropic system 消息上提

回滚了 [#3775](https://github.com/farion1231/cc-switch/pull/3775) 把 Anthropic 兼容供应商的 `role=system` 消息从 `messages[]` 上提到顶层 `system` 字段的改动。DeepSeek 端点本就原生接受内联的 system 消息，而该重写改变了请求前缀；保持消息原位能保留 prompt 前缀，避免一处疑似的缓存命中率回退（参见 [#4297](https://github.com/farion1231/cc-switch/issues/4297)）。来自 #3775 的、不相关的 Windows 测试修复以及 tool-thinking-history 归一化都保留。

#### Chat 工具调用缺函数名

一些上游会在流式工具调用增量里发送空的或缺失的函数名，过去这会产生无效的 Codex Chat 输出项（或一个 `unknown_tool` 回退）。现在累积的工具调用状态不会再被空增量覆盖，而那些始终没拿到 `call_id` 与有效名字的工具调用会在最终化阶段被跳过，覆盖流式、非流式与旧版 `function_call` 三条路径。（[#4159](https://github.com/farion1231/cc-switch/pull/4159)）

#### 恢复 Codex 缓存的工具调用字段

当 Codex 发起一个引用 `previous_response_id` 的后续 Chat 请求时，它的 `function_call` 项可能只携带 `call_id`。历史增强此前只回填 `reasoning` / `reasoning_content`，留空了函数的 `name`、`arguments`、`status` 等字段；现在它会从历史里恢复全部缓存的工具调用字段，让该调用能为 Chat 上游正确重建。（[#4160](https://github.com/farion1231/cc-switch/pull/4160)）

#### config.toml 里重复的 Codex base_url 条目

把 Codex 的 `base_url` 写入 `config.toml` 时此前每个区段只替换或移除一个匹配的赋值，因此一个已经含多行 `base_url` 的区段会留下多余项、累积重复。`setCodexBaseUrl` 现在会折叠目标区段或顶层的所有匹配（替换第一处、移除其余），TOML 的 `base_url` 正则也处理了转义引号。（[#4316](https://github.com/farion1231/cc-switch/pull/4316)）

#### 历史迁移探测 CODEX_SQLITE_HOME 的状态库

Codex 会话历史迁移此前只扫描 `~/.codex/state_5.sqlite` 与 `config.toml` 的 `sqlite_home` 位置，因此当 Codex 的 SQLite 状态通过 `CODEX_SQLITE_HOME` 环境变量被重定位时，状态库从未被扫描、其 threads 仍留在旧的供应商分桶里。第三方与统一会话两套迁移共用的 `codex_state_db_paths` 辅助函数现在会回退到 `CODEX_SQLITE_HOME`（`config` 里的 `sqlite_home` 仍优先）。

#### 供应商终端尊重用户 shell

在 macOS / Linux 上启动供应商终端时此前硬编码了 `bash`，导致 zsh / fish 用户的 rc 文件不会加载。启动器现在会从 `$SHELL` 检测用户默认 shell（macOS 回退 `/bin/zsh`、Linux 回退 `/bin/bash`）并以干净启动的 flag exec 进去，而启动脚本本身改走 POSIX `sh` 以保证可移植性（例如 fish，以及 `/bin/sh` 可能不存在的 NixOS）。（[#4140](https://github.com/farion1231/cc-switch/pull/4140)，修复 [#1546](https://github.com/farion1231/cc-switch/issues/1546)）

#### Claude MCP 路径尊重自定义配置目录

当配置了自定义的 Claude 配置目录时，MCP server 的读写现在会解析到该目录下的 MCP 文件、而非默认位置，让 MCP 状态按 profile 隔离。此前对旧文件的「访问即拷贝」迁移被移除，改为直接解析覆盖路径。（[#3431](https://github.com/farion1231/cc-switch/pull/3431)）

#### 搜索后预设结果可点击

在「添加供应商」预设选择器里搜索后，结果一度无法点击或选中。那个与输入打架、会吃掉首字符（如「gateway」→「ateway」）的 `requestAnimationFrame` `select()` 被移除，开箱即点路径的输入自动聚焦被恢复，当搜索框已打开时按 Ctrl/Cmd+F 也接上了重新聚焦。供应商列表的打字守卫也被收窄到 Ctrl/Cmd+F 分支，从而 Escape 仍能关闭搜索面板。（[#4315](https://github.com/farion1231/cc-switch/pull/4315)）

#### Skills 浏览与供应商卡片显示修复

修复了若干显示与交互问题：浏览 skills.sh 时仓库管理操作保持可用，仓库返回空结果时刷新也保持可用；供应商卡片上过长的供应商名与网站 URL 现在会截断而非溢出；OMO 模型变体下拉会截断所选标签并配全文提示；Select 菜单项会在当前选中项上显示对勾。（[#4323](https://github.com/farion1231/cc-switch/pull/4323)）

#### 切换设置页签时重置滚动

在设置对话框里切换页签会保留上一个页签的滚动位置，有时会停在新页签的中途；现在每当激活页签变化时，滚动容器都会重置到顶部。（[#4165](https://github.com/farion1231/cc-switch/pull/4165)）

---

### 文档

#### Kimi 置顶赞助横幅

全部四种 README 语言（en / zh / ja / de）顶部的置顶赞助横幅现在换成了 Kimi K2.7 Code，取代此前的 MiniMax M2.7 横幅。文案反映 K2.7 Code 发布（一个面向编程的 agentic 模型，思考 token 用量较 K2.6 降低约 30%），横幅改由仓库内资源（`assets/partners/banners/kimi-banner-en.png` / `kimi-banner-zh.png`）提供、不再走 Moonshot CDN，并附一个指向 `aff=cc-switch` Moonshot 控制台的可点击行动号召。

#### Codex 统一会话历史攻略

新增三语（zh / en / ja）攻略，讲清统一 Codex 会话历史开关的开启迁移（启用时）与按账本还原（禁用时）到底做了什么、为什么会话数据从不会真正删除（只改标记 + 自动备份），以及如何核对文件是真在磁盘上、还是只是被归到了另一个供应商抽屉里。它包含一张针对常见「我的会话不见了」误解的症状对照表，以及 macOS / Linux / Windows 的磁盘核对命令，并作为首项链入 v3.16.3 的「使用攻略」release notes。

#### 简化 Homebrew 安装说明

安装指南不再要求用户在 `brew install --cask cc-switch` 之前先运行 `brew tap farion1231/ccswitch`；这个已废弃的 tap 步骤已从 en / ja / zh 用户手册里移除，cask 现在可直接安装。（[#4319](https://github.com/farion1231/cc-switch/pull/4319)）

#### Star-History 全球排名徽标

在全部四种 README 语言里、既有的 Trendshift 徽标旁新增了一个 star-history 全球排名徽标，并带亮 / 暗主题变体。

#### 火山方舟 Coding Plan 活动链接

ByteDance / 火山方舟赞助条目里的「中国大陆地区的开发者请点击这里」链接现在指向火山的 `ai618` 活动页，取代此前的 `codingplan` 推荐 URL，覆盖全部四种 README 语言。

#### CCSub 赞助横幅矢量资源

把低分辨率的 `ccsub.jpg` 赞助 logo 替换为矢量的 `ccsub.svg`，并从 2046x648 letterbox 到 2046x850（约 2.406:1），使其与其它赞助表横幅匹配、以相同的 62px 高度渲染。全部四种 README 语言都指向新资源。

---

### 升级提醒

#### 国产 Codex 供应商原生 Responses 迁移

本版把多家具备原生 Responses 端点的国产供应商（千问 / 百炼、小米 MiMo、火山豆包、美团 LongCat、MiniMax 国内 / 国际）的 Codex 预设切换为 `openai_responses` 并移除了 `modelCatalog`。已经基于这些预设配置过的存量供应商不受影响、配置保持原样；如果你希望改用原生 Responses（省去格式转换接管），可以重新从预设选择一次并保存。SiliconFlow 托管的 MiniMax 仍走 `openai_chat`，不在此次迁移之列。

#### 数据库版本过新的恢复

如果你曾用更高版本的 CC Switch 打开过数据库、再切回旧版，旧版启动时会进入新的「数据库版本过新」恢复屏，并引导你升级到能读懂该数据库的版本。这是预期行为——升级到最新版即可恢复正常。

---

### 风险提示

本版本继续沿用此前版本对反向代理类功能的风险提示。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，同样需要遵守目标供应商的计费、合规与数据留存约束。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

---

### 致谢

感谢以下贡献者在 v3.16.4 中提交的功能与修复：

- [#3817](https://github.com/farion1231/cc-switch/pull/3817)：转发前解压请求体并支持 zstd，感谢 @chenx-dust。
- [#4583](https://github.com/farion1231/cc-switch/pull/4583)：修复 Copilot / Codex OAuth 模块绕过全局代理导致 Claude 模型 400，感谢 @zymouse。
- [#4589](https://github.com/farion1231/cc-switch/pull/4589)：新增本地代理请求覆盖（自定义请求头与请求体），感谢 @mfzzf。
- [#4575](https://github.com/farion1231/cc-switch/pull/4575)：新增数据库版本过新时的应用内恢复屏，感谢 @SaladDay。
- [#4556](https://github.com/farion1231/cc-switch/pull/4556)：为多处 JsonEditor 接入暗色模式，感谢 @TanKimzeg。
- [#4438](https://github.com/farion1231/cc-switch/pull/4438)：新增自定义日期范围的实时结束时间，感谢 @arichyx。
- [#3950](https://github.com/farion1231/cc-switch/pull/3950)：新增 Windows ARM64 发布支持，感谢 @MOON-DREAM-STARS。
- [#4401](https://github.com/farion1231/cc-switch/pull/4401)：为 Kimi For Coding 预设添加 CLAUDE_CODE_AUTO_COMPACT_WINDOW，感谢 @cyijun。
- [#4323](https://github.com/farion1231/cc-switch/pull/4323)：修复 Skills 管理与模型配置的交互展示，感谢 @thisTom。
- [#3431](https://github.com/farion1231/cc-switch/pull/3431)：对齐自定义配置目录的 Claude MCP 路径，感谢 @makoMakoGo。
- [#4159](https://github.com/farion1231/cc-switch/pull/4159)：跳过缺函数名的 Chat 工具调用，感谢 @hueifeng。
- [#4385](https://github.com/farion1231/cc-switch/pull/4385)：新增 glm-5.2 定价，感谢 @arichyx。
- [#4079](https://github.com/farion1231/cc-switch/pull/4079)：支持从 models.dev 导入模型定价，感谢 @kingcanfish。
- [#4315](https://github.com/farion1231/cc-switch/pull/4315)：修复搜索预设后结果无法点击选中，感谢 @RuixeWolf。
- [#4316](https://github.com/farion1231/cc-switch/pull/4316)：防止重复的 Codex base_url 条目，感谢 @jeffwcx。
- [#4140](https://github.com/farion1231/cc-switch/pull/4140)：让供应商终端尊重用户 shell，感谢 @zkforge。
- [#4113](https://github.com/farion1231/cc-switch/pull/4113)：在会话详情头显示源文件名，感谢 @xu-song。
- [#4160](https://github.com/farion1231/cc-switch/pull/4160)：恢复 Codex 缓存的工具调用字段，感谢 @chen-985211。
- [#4239](https://github.com/farion1231/cc-switch/pull/4239)：DeepSeek 端点 thinking:disabled 时剥掉 effort 参数，感谢 @maskshell。
- [#4165](https://github.com/farion1231/cc-switch/pull/4165)：切换设置页签时重置滚动，感谢 @Muleizhang。
- [#4319](https://github.com/farion1231/cc-switch/pull/4319)：移除已废弃的 Homebrew tap 步骤，感谢 @tianpeng-dev。
- [#4522](https://github.com/farion1231/cc-switch/pull/4522)：新增 SubRouter 供应商预设，感谢 @abingyyds。

也感谢所有在 v3.16.3 发布后反馈 Codex 代理链路、用量计费、本地代理稳健性与平台兼容性问题的用户，很多补丁都来自这些真实使用场景里的复现线索。

---

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64 / ARM64                         |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.16.4-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.16.4-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

Windows ARM64 设备请选择文件名中带 `arm64` 标识的对应制品。

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.16.4-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.16.4-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.16.4-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.16.4-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.4-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.3] - 2026-06-14

> 🎉 **CC Switch 突破 100,000 Star！**
> 感谢每一位用户、贡献者与 Star —— 是你们让它走到这里。🙏

> 💎 **本版由 Claude Fable 5 模型协助开发**——它帮忙梳理清楚了多处关键且容易出错的逻辑：路由接管时按真实上游模型计费的归因链、格式转换路径上缓存 token 的计量与去重、应用内更新的重启死锁，以及 Codex 统一会话历史的迁移 / 还原不变量。这也是本版在「关于」页新增 **Fable 5 Verified** 标识的由来。

> 在 v3.16.2 拓宽数据可携带性与用量观测之后，这一版把重心放在「让用量计费真正准确」——按真实上游模型计费、修正格式转换路径上的缓存双算、把 Claude Code Workflow 子 agent 的用量纳入统计（schema v11），并对用量看板做了一轮改版（全局供应商 / 模型筛选、品牌图标工具栏、更稳的额度查询）；同时加固了一批本地代理与平台问题，新增自定义 User-Agent 覆盖、Codex 统一会话历史开关与 Claude Fable 5 档位。

### 使用攻略

本版新增了 **Codex 统一会话历史** 开关——它涉及会话的迁移 / 还原，操作不当时容易让人误以为"会话丢了"，强烈建议先读这篇攻略；用量统计的口径和看板这一版也做了较多调整，一并附上：

- **[Codex 统一会话历史：功能介绍与使用攻略](/zh/tutorials/codex-unified-session-history-guide)**：讲清"统一 / 迁移 / 还原"到底改了什么、为什么数据不会真正丢失，以及看不到会话时如何自查与精确还原。**用过这个开关、或担心会话丢失，请务必先读。**
- **[用量统计](/zh/docs?section=proxy&item=usage)**：了解用量看板的数据来源（代理日志、会话同步）与统计口径，本版新增了全局的供应商 / 模型筛选，并把路由接管的真实计价模型展示了出来。
- **[设置](/zh/docs?section=getting-started&item=settings)**：自定义 User-Agent 覆盖、Codex 统一会话历史等开关都在供应商表单的高级选项与设置页里。

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

### 概览

CC Switch v3.16.3 是 v3.16.2 之后的一版维护更新。在上一版集中拓宽数据可携带性与用量观测之后，这一版把重心放在「让用量计费真正准确」这件事上——按真实上游模型计费而非上游回显、修正格式转换（Chat / Responses / Gemini 转 Anthropic）路径上的缓存 token 双算、把 Claude Code Workflow 子 agent 的用量纳入本地统计，并以 schema v11 持久化每条记录实际使用的定价依据；用量看板也随之做了一轮改版，新增全局的供应商 / 模型筛选、品牌图标工具栏，以及更稳的额度查询（失败重试 + 保留上次成功结果）。

此外，本版还加固了一批本地代理的稳健性问题（错标 Content-Type 的 SSE 响应聚合、Codex `/responses` 文本模型图像整流、Codex OAuth 凭据与接管残留的恢复、Hermes 配置重复 YAML 键），重做了供应商配置体验（自定义 User-Agent 覆盖、Codex 表单统一进高级选项、预设搜索与排序、Claude Fable 5 档位），新增 Codex 统一会话历史开关，并修复了应用内更新卡死、Codex 升级损坏安装、macOS 重复终端窗口等问题。

### 重点内容

- **用量计费更准**：路由接管的流量现在按真实上游模型计费（而非上游回显的别名），格式转换路径不再把缓存 token 重复计入 input，Claude Code Workflow 子 agent 的用量也纳入了统计——以 schema v11 持久化定价依据。
- **用量看板改版**：供应商 / 模型筛选从请求日志表提升为全局筛选，应用筛选改用品牌图标，额度查询加入失败重试与「保留上次成功结果」，单次网络抖动不再让卡片变红。
- **自定义 User-Agent 覆盖**：供应商可设置自定义 UA，并在转发、连通性检测、模型列表三处一致生效，绕过按 UA 白名单放行的 Coding Plan 上游（借此恢复了 Codex「Kimi For Coding」预设）。
- **Codex 统一会话历史**：新增可选开关，让官方 Codex 会话与第三方会话共享同一份 resume 历史桶，附带可选的存量迁移与按账本精确还原。
- **代理与平台加固**：错标 SSE 响应聚合、Codex 图像整流、接管残留恢复、Hermes YAML 去重；应用内更新不再卡在「重启中」，Codex 升级不再把安装弄坏。

### 新功能

#### 自定义 User-Agent 覆盖

供应商配置现在可以设置自定义 User-Agent，并由代理在请求转发、连通性检测和模型列表（`GET /v1/models`）三条路径上一致应用，因此按 UA 白名单放行的 Coding Plan 上游不会再出现「检测失败 / 模型列表 403、但代理本身却能正常工作」的不一致。Claude 和 Codex 表单都在高级选项里暴露该字段，配有精选的 UA 预设下拉（Claude Code / Kilo Code 等能通过 UA 白名单的家族）和实时、非阻塞的格式校验；切换到官方预设时会丢弃残留的自定义 UA，避免悄悄改动请求头（[#3671](https://github.com/farion1231/cc-switch/pull/3671)）。

#### Codex 统一会话历史

新增一个可选开关（设置 → Codex 应用增强），让官方 Codex 会话与 CC Switch 的第三方会话共享同一份 resume 历史桶，resume 选择器不再把两者互相隐藏。开启后，live 的 `config.toml` 会把官方运行路由到一个镜像内建 OpenAI 供应商的共享 `custom` model_provider（`auth.json` 不动）。默认只对未来会话生效；开启弹窗提供一个勾选项，可把已有官方会话迁入共享桶（含逐代备份），关闭弹窗则提供按备份账本精确还原——只回退备份中记录为 `openai` 的会话，开启期间新建的会话永不被改动。

#### 用量看板全局供应商 / 模型筛选

供应商和模型筛选从请求日志表内部提升到了顶栏，对 Hero 汇总、趋势图、请求日志和两个统计页签全局生效，可以把整个看板按某个来源和模型缩小范围。来源按展示名精确匹配（因此像「Claude (Session)」这样的会话占位行也可选），模型按有效计价模型匹配，模型下拉会随所选来源级联，且两个列表只列出当前时间范围内有数据的选项。

#### 模型定价种子刷新

对 `seed_model_pricing` 做了一次全量核价：新增 9 个模型的定价（含 Claude Fable 5、Grok 4.3、Mistral Medium 3.5 / Small 4、Qwen 3.7 Max/Plus 等），并按各厂商官方 list 价订正了 28 处既有价格（GLM、Grok、MiMo、Doubao、Kimi、MiniMax、Mistral、Qwen），让用量成本估算更准确。每处改动都同时更新种子（影响全新安装）并向 `repair_current_model_pricing` 加一条旧→新守卫（修复存量数据库，且不覆盖用户手改过的行）。

#### Claude Fable 5 模型档位

供应商表单现在在 Claude Code 和 Claude Desktop 两条代理路径上都暴露 `claude-fable-5` 作为第四个模型映射档位，回落链为 fable → opus → default，与官方降级一致，并为 Claude Desktop 1.12603.1+ 的校验器放行了 `fable-` 前缀。四语回落提示也做了澄清：在第三方端点上把某一档留空，会原样透传该档的字面模型名并 404（[#3980](https://github.com/farion1231/cc-switch/issues/3980)、[#4026](https://github.com/farion1231/cc-switch/issues/4026)、[#4049](https://github.com/farion1231/cc-switch/issues/4049)）。

#### Unity2.ai 合作伙伴供应商

新增 Unity2.ai（一个 AI API 中转合作伙伴）作为预设，覆盖全部 7 个受管应用（Claude Code、Codex、Gemini、OpenCode、OpenClaw、Claude Desktop、Hermes），每个预设都带上推广注册链接，并在四种语言里补充了合作伙伴推广文案。Codex 使用裸 base URL（该网关在根路径暴露 `/responses`），OpenCode / OpenClaw / Hermes 使用 `/v1` chat-completions 端点并以 `gpt-5.5` 为预设模型。

#### Kimi K2.7 Code 模型

新增 `kimi-k2.7-code` 模型（输入 $0.95 / 输出 $4.00 / 缓存读取 $0.19，每百万 token，256K 上下文），并把全部 6 个官方 Moonshot Kimi 预设（Claude Code、Codex、Claude Desktop、Hermes、OpenCode、OpenClaw）指向它，OpenCode / OpenClaw 预设更名为「Kimi K2.7 Code」。定价种子通过启动时的幂等插入路径生效，存量用户无需迁移即可获得新价。

#### 恢复 Codex「Kimi For Coding」预设

重新加入 Codex「Kimi For Coding」预设（`openai_chat`、`kimi-for-coding`、256K 上下文），默认开启思考模式。此前它被移除是因为该编程端点会以 403 拒绝 Codex 默认的 `codex-cli` User-Agent；现在借助代理接管 + 自定义 User-Agent 覆盖（设为 `claude-cli/*` 等白名单 UA）即可正常使用。

#### 请求详情的计价模型审计

请求详情面板现在会在「请求的模型」「计价模型」与响应模型不一致时把它们都显示出来，让路由接管产生的账单可以直接在用量界面里核对。

#### 预设供应商搜索与排序

预设供应商选择器现在是一个可搜索、可排序的列表，配有内联搜索框（点放大镜图标切换，按 ESC 或点击外部收起）。按钮改为响应式网格、尺寸统一并显示默认图标，搜索只匹配供应商的展示名 / 原始名，因此 URL 片段和共享的分类标签不会再产生噪声匹配（[#3975](https://github.com/farion1231/cc-switch/pull/3975)、[#4183](https://github.com/farion1231/cc-switch/pull/4183)）。

#### Claude Mythos 5 定价

在内置模型 / 定价表里登记 `claude-mythos-5` 模型（输入 $10 / 输出 $50，每百万 token；缓存读取 $1.00、缓存写入 $12.50），让用量统计能正确计价并展示（[#4077](https://github.com/farion1231/cc-switch/pull/4077)）。

#### Fable 5 Verified 标识

设置「关于」页现在会在应用名与版本旁展示 Fable 5 Verified 标识，标明这是一个特别构建，版本徽标也居中到了应用名下方。

### 变更

#### Claude Desktop 用量折叠进 Claude

看板不再展示独立的「Claude Desktop」分桶——它一直只能显示一个不完整的数字（Desktop 聊天用量根本不经过代理，而其 Code 页签的会话只是内嵌的 Claude Code 运行时写进共享的 `~/.claude/projects` 目录）。Desktop 的代理流量现在在展示上折叠进 `claude`，但记账层仍按它自己的 `app_type` 记录以便路由接管计费审计，真实值可在请求详情面板看到。

#### 轻量化供应商健康检查

供应商健康检查不再发送真实的流式模型请求（很多第三方供应商会以 401/403/WAF 拦截，造成误报不可用），改为对供应商 `base_url` 做一次轻量的 HTTP 可达性探测：任何 HTTP 响应都视为可达，只有 DNS / 连接 / TLS / 超时才算失败。官方供应商（使用 OAuth、base_url 故意为空、没有可靠的可达性目标）会隐藏连通性按钮，原先「发送真实请求」的确认弹窗以及测试模型 / 提示词字段都被移除，降级延迟阈值设为 6s、超时 8s。该可达性检查永不重置熔断器——可达不等于可用（403 的 host 可达，但对真实流量是坏的），失败转移仍只由真实代理流量驱动。

#### Codex 高级选项区整合

Codex 供应商表单现在把本地路由、模型映射、推理覆盖和自定义 User-Agent 折叠进一个可展开的高级选项区，与 Claude 表单一致（设置了 UA 或开启本地路由时自动展开）。自定义 User-Agent 现在对原生 Responses 供应商也可配置，此前它只有在开启 `openai_chat` 路由时才能触及。

#### 用量工具栏与布局刷新

应用筛选改用品牌图标（经 ProviderIcon，「全部」用网格图标）渲染，取代在窄窗口下换行难看的文字页签；用量 Hero 也会显示所选应用的品牌图标，并把 Codex 的主题色从翠绿改为中性灰，贴合 OpenAI 的单色品牌。点击循环切换的刷新按钮改成了带本地化「关闭」标签的下拉选择，顶栏控件也压缩并对齐成统一的宽度分组，过长的日期范围标签做了截断处理。

#### 关于面板加载更快

设置「关于」面板现在渐进式加载：应用版本徽标在解析完成的瞬间就显示，不再等待工具探测；每张工具卡片在自己的版本检测完成时立即更新（探测并发执行而非串行）；探测结果在应用会话期内缓存并带 10 分钟 TTL，因此再次打开「关于」页签会复用缓存值、并在后台对过期项重新校验，而不是每次都把 6 个工具全部重探一遍。

#### 火山方舟 Coding Plan 推广更新

把火山方舟（Volcengine Ark）预设在全部 6 个应用里更新到新的 Coding Plan 邀请链接（替换旧的 Agent Plan / 活动链接），并在四种语言里刷新了合作伙伴推广文案（两个月 75% 折扣 + 邀请码 6J6FV5N2），把产品名从 Agent Plan 订正为 Coding Plan。

#### MiniMax 降为普通供应商

移除 MiniMax 的金色合作伙伴星标和 API key 推广横幅（从所有预设里删掉 `isPartner` 标志），它继续作为常规 `cn_official` 供应商保留图标与主题。推广文案保持休眠状态，必要时一行即可重新启用合作关系。

#### 移除 LemonData、SudoCode 降级

彻底移除 LemonData 供应商预设（连同其推广文案、图标和赞助商条目），并把 SudoCode 从合作伙伴降为常规 `third_party` 供应商（去掉 `isPartner` 标志和推广文案，保留图标）。

#### AtlasCloud Codex GLM 5.1 上下文窗口

为 AtlasCloud Codex 预设里的 `zai-org/glm-5.1` 模型声明 200,000 token 的上下文窗口，与其他 GLM 5.1 预设条目对齐。

### 修复

#### 路由接管流量按真实上游模型计费

当请求被路由到了不同的上游（env 模型映射、Claude Desktop 路由、Copilot 归一化、Codex chat 覆盖）时，代理过去会按上游回显的模型来归因和计价，把 kimi / glm 的 token 记成、并按 `claude-*` 计价，成本被高估约 5–25 倍。现在转发器会捕获真实的出站模型，按「上游回显 → 出站模型 → 客户端别名」的顺序归因，并在每行持久化实际使用的定价依据（schema v11），该依据会贯穿成本回填和 30 天 rollup 裁剪；Claude Desktop 流量现在也记在它自己的 `app_type` 下，使其定价覆盖能正确生效。

#### 格式转换路径的用量计量

审计并修复了代理各条格式转换路径（Chat、Responses、Gemini 转 Anthropic）上的 token / 缓存计量。代理现在会记录实际返回的模型，注入 `stream_options.include_usage` 让 OpenAI 兼容上游在流式时吐出 usage，在 Claude←OpenAI 路径上把 `cache_read` 和 `cache_creation` 从 input 中排除以阻止缓存 token 双计费，扣减 Gemini 的缓存提示 token，仍记录完全命中缓存的请求，并跳过过去会虚增请求数的合成全零 usage（[#2774](https://github.com/farion1231/cc-switch/pull/2774)）。

#### 应用内更新不再卡死

从应用内安装更新时不再卡在「重启中」界面——过去会出现新版已装好、却必须手动强制退出的情况。下载—安装—重启整条链路现在完全在后端执行（新增 `install_update_and_restart` 命令），按平台决定安装顺序，并在重新执行前先销毁单实例锁，而不再依赖旧 WebView 在应用包已被替换之后继续跑 JS；退出请求也做了分类，让重启请求落到 Tauri 默认流程，而不是在窗口状态插件的互斥锁上死锁（[#4069](https://github.com/farion1231/cc-switch/pull/4069)、[#4074](https://github.com/farion1231/cc-switch/pull/4074)）。

#### Codex 升级不再损坏安装

从设置「关于」页升级 Codex 不再让它抛出「Missing optional dependency @openai/codex-…」错误。升级链此前会先跑 `codex update`，而它在 npm 安装下其实是一次裸的重装、即便对应平台的二进制没装上也会报告成功；现在 Codex 已从「优先 self-update」路径里移除，并由一个 runnable 检测触发「卸载 + 重装」自愈（仅限 npm 管理的安装），这是唯一能真正补回缺失平台二进制的修复。

#### 接管时保留 Codex OAuth 凭据

为 Codex 供应商开启代理接管时不再剥掉 `ANTHROPIC_AUTH_TOKEN` 占位符——此前这会在热切换、全新安装、以及被旧版本已剥过的 live 配置上破坏 Claude Code 的登录。现在对受管（非 Copilot）的 Codex 供应商无条件注入该占位符，包括只有 URL 的供应商；GitHub Copilot 的行为（仅 API_KEY）不变（[#3789](https://github.com/farion1231/cc-switch/pull/3789)、[#3784](https://github.com/farion1231/cc-switch/issues/3784)）。

#### 跨配置目录切换的接管残留恢复

在代理接管激活时更改配置目录后重启应用，不再把 Claude / Codex / Gemini 留在指向已失效的本地代理上。现在旧实例会在重启前先还原被接管的 live 文件，首次运行的导入会拒绝把接管占位符当作供应商持久化，SSOT 还原也会在写回前校验当前供应商的配置里不含占位符（[#4076](https://github.com/farion1231/cc-switch/pull/4076)）。

#### 格式转换兜底里错标的 SSE 响应聚合

经 Claude / Codex 格式转换的请求，当 MaaS 网关把一个 `stream:false` 的请求强制流式、并以非 SSE 的 Content-Type 返回 SSE 响应体时，不再以一句晦涩的 422「Failed to parse upstream response」失败。代理现在会在解析失败时嗅探 SSE、把分片聚合成单个 JSON 再跑既有转换器，让客户端仍能拿到有效的非流式响应；剩余的解析失败会附带 content-type、编码和响应体片段等诊断信息，deflate 解码也改为先尝试 zlib 再尝试裸流（[#2234](https://github.com/farion1231/cc-switch/pull/2234)）。

#### Hermes 配置重复 YAML 键

Hermes 配置写入不再累积重复的顶层键（如 `mcp_servers`），那会导致「Failed to parse Hermes config as YAML: duplicate entry with key」错误。区段替换现在会从剩余文本里清除所有过期副本，而不是退化成追加；去重保护层同时处理 LF 和 CRLF 行尾；修复时保留最后（最新）的那份副本，与 Hermes 自身基于 PyYAML 的「后者胜」语义一致（[#3267](https://github.com/farion1231/cc-switch/pull/3267)、[#3633](https://github.com/farion1231/cc-switch/issues/3633)、[#2973](https://github.com/farion1231/cc-switch/issues/2973)、[#2529](https://github.com/farion1231/cc-switch/issues/2529)、[#3310](https://github.com/farion1231/cc-switch/issues/3310)、[#3762](https://github.com/farion1231/cc-switch/issues/3762)）。

#### 用量查询韧性与错误清晰度

用量卡片不再因为单次瞬时抖动就变红：查询现在会重试一次，并在网络 / 超时 / 5xx 这类瞬时失败下继续展示上次成功的结果最多 10 分钟；而确定性失败（鉴权、空 key、未知供应商、4xx）会立即暴露并清空快照，避免凭据变更后陈旧额度又冒出来。原生余额 / Coding Plan / 订阅查询的超时从 10s 提高到 15s 以适配跨境慢端点，Coding Plan 也会返回明确的「API key is empty」/「Unknown coding plan provider」错误，而不是一句空白的失败。

#### 用量脚本供应商凭据解析

自定义 JS 脚本的用量查询此前只靠猜测 env 字段来解析 `{{apiKey}}` / `{{baseUrl}}`，因此凭据存放在别处的应用（如 Codex 的 `auth.OPENAI_API_KEY` 加 `config.toml` 里的 base_url）总是拿到空值、即便供应商已完整配置也会失败。脚本查询及其测试 / 预览现在复用与原生余额路径相同的按应用凭据解析器，脚本里显式填写的非空值仍然优先（[#1479](https://github.com/farion1231/cc-switch/pull/1479)）。

#### Claude Code Workflow 子 agent 用量统计

本地（无代理）的会话日志用量统计此前漏掉了 Claude Code Workflow 子 agent 的流量，整体用量被低估约 4.1%（集中在 workflow / subagent 的会话记录里）。扫描器现在会深入更深一层的 `subagents/workflows/wf_*/` 记录目录，解析器也不再丢弃那些缺少 `stop_reason`、但已经产生 input / 缓存 token 成本的 assistant 消息；去重逻辑不变，因此不会重复计数。

#### Codex `/responses` 文本模型图像整流

携带图片、且被路由到只支持文本的 OpenAI-chat 模型（如 DeepSeek `deepseek-v4-flash`）的 Codex `/responses` 请求，不再以 HTTP 400「unknown variant `image_url`」失败。媒体整流器现在也覆盖 Codex 适配器，会扫描 responses 的 `input` 里的 `input_image` 块，从而既能为已知的纯文本模型主动剥掉图片，也能在上游报「不支持图片」时把图片替换后重试。

#### 智谱 Coding Plan 配额窗口误标

智谱 Coding Plan 视图不再在每个周周期的最后几个小时把 5 小时窗口和周窗口标反。两个窗口现在按显式的 `unit` 字段分类（3 = 5 小时、6 = 周），而不再靠按重置时间升序排序——后者恰好在用户最常查周额度的时候把两者标反；当字段缺失时仍回退到旧的重置时间启发式（[#3036](https://github.com/farion1231/cc-switch/pull/3036)）。

#### macOS 重复供应商终端窗口

在 macOS 上启动供应商终端时不再在命令会话旁多开一个空窗口；Terminal.app 在冷启动时改用 `launch`（而非 `activate`），Ghostty 使用初始命令，从而只打开单个会话，并在 AppleScript 路径失败时保留回退方案（[#4156](https://github.com/farion1231/cc-switch/pull/4156)）。

#### Claude Desktop 模型映射占位符

Claude Desktop 模型映射表单此前在「菜单展示名」和「请求模型」两列用了不一致的示例品牌（DeepSeek vs Kimi），暗示一个展示名会映射到不相关的模型。现在两个占位符都由每行的角色派生，从而保持品牌一致，轻量的 Haiku 档使用 flash 示例。

#### 弹层被全屏面板遮挡

像供应商预设搜索这样的弹层和提示气泡不再渲染到全屏面板后面、看起来点了没反应；它们的 z-index 被提到全屏遮罩之上，同时仍低于模态对话框。

#### ToggleRow 图标被挤压

开关行的图标在配上长描述时不再被压缩或变形，让图标在多行文字旁保持固定大小。

### 文档

#### Release Notes 贡献者致谢恢复

恢复了 v3.16.1 与 v3.16.2 release notes 在三种语言里的贡献者致谢。

### 升级提醒

#### 定价库 schema v11 自动迁移

本版给 `proxy_request_logs` 新增了 `pricing_model` 列、并按 `request_model` + `pricing_model` 重建了 rollup，启动时自动迁移、无需手动操作。历史行的成本在写入时已冻结、不会重算（`app_type="claude"` 的行混合了原生与转换两类来源）；只有真实但当时未计价的接管行会保持零成本、待定价补齐后再回填。

#### 模型映射新增第四档（Fable 5）

Claude Code 与 Claude Desktop 的模型映射现在是四档（Sonnet / Opus / Fable / Haiku）。老的三档供应商在重新打开并保存后会补上 `claude-fable-5` 档；该档留空表示继承 Sonnet。注意：在第三方端点上把任意一档留空，会原样透传该档的字面模型名并可能 404，请按需填写。

#### 「Kimi For Coding」预设需要代理接管 + 白名单 UA

恢复的 Codex「Kimi For Coding」预设直接用默认的 `codex-cli` User-Agent 仍会被 403。要使用它，请开启代理接管，并在供应商高级选项里把自定义 User-Agent 设为白名单 UA（如 `claude-cli/*`）。

#### 供应商健康检查语义变化

健康检查从「发送真实模型请求」改为「HTTP 可达性探测」。请注意可达 ≠ 可用：一个返回 403 的 host 是可达的，但对真实流量可能是坏的。失败转移的判定仍只由真实代理流量驱动，不受健康检查影响。

### 风险提示

本版本继续沿用此前版本对反向代理类功能的风险提示。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，同样需要遵守目标供应商的计费、合规与数据留存约束。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 致谢

感谢以下贡献者在 v3.16.3 中提交的功能与修复：

- [#3789](https://github.com/farion1231/cc-switch/pull/3789)：接管时保留 Codex OAuth 凭据，感谢 @codeasier。
- [#2774](https://github.com/farion1231/cc-switch/pull/2774)：修复 Completions 转 Anthropic 时不记录实际返回模型、input token 计算错误，感谢 @LaoYueHanNi。
- [#4069](https://github.com/farion1231/cc-switch/pull/4069)：修复应用内更新后重启死锁，感谢 @thisTom。
- [#4156](https://github.com/farion1231/cc-switch/pull/4156)：修复 macOS 重复供应商终端窗口，感谢 @thisTom。
- [#3267](https://github.com/farion1231/cc-switch/pull/3267)：修复 Hermes 配置重复 YAML 键，感谢 @que3sui。
- [#1479](https://github.com/farion1231/cc-switch/pull/1479)：修复用量脚本供应商凭据解析，感谢 @pa001024。
- [#3975](https://github.com/farion1231/cc-switch/pull/3975)：新增预设供应商搜索与排序，感谢 @Nastem。
- [#4183](https://github.com/farion1231/cc-switch/pull/4183)：调整预设供应商按钮外观与搜索框位置，感谢 @WangJiati。
- [#4077](https://github.com/farion1231/cc-switch/pull/4077)：新增 claude-mythos-5 模型定价，感谢 @osscv。

也感谢所有在 v3.16.2 发布后反馈用量计费、本地代理稳健性、Codex 升级与平台兼容性问题的用户，很多补丁都来自这些真实使用场景里的复现线索。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.16.3-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.16.3-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.16.3-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.16.3-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.16.3-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.16.3-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.3-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.2] - 2026-06-07

> 在 v3.16.1 的 Codex 稳定性补丁之后，这一版主要拓宽了数据的可携带性与用量观测能力——新增 S3 兼容云同步、OpenCode 会话用量同步、官方订阅额度模板——并继续加固 Codex 通过 Chat Completions 路由第三方供应商的稳健性，同时修复了一批 Windows / macOS 平台问题，新增 CherryIN、ZenMux 供应商，并全面刷新了三语用户手册。

### 使用攻略

这一版新增了云同步的 S3 后端和更多用量统计来源，如果你想用上，可以先看这些文档：

- **[设置](/zh/docs?section=getting-started&item=settings)**：在设置页配置云同步（WebDAV / S3 兼容存储），用于在多台设备间备份和恢复供应商、MCP、提示词、技能等配置。
- **[用量统计](/zh/docs?section=proxy&item=usage)**：了解用量看板的数据来源（代理日志、Codex / Gemini / OpenCode 会话同步）与统计口径。

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

### 概览

CC Switch v3.16.2 是 v3.16.1 之后的一版维护更新。在上一版集中处理 Codex 官方鉴权与本地路由接管的安全问题之后，这一版把重心放在两件事上：一是拓宽数据的可携带性和用量观测——新增 S3 兼容云同步（WebDAV 之外的第二套云备份后端）、OpenCode 会话用量同步，以及面向官方订阅的额度统计模板；二是继续打磨 Codex 通过 Chat Completions 路由第三方供应商时暴露出来的边角问题——流式截断判定、空 tools 下的 `tool_choice`、自定义工具元数据、推理 token 统计、文件 / 音频附件转换等。

此外，本版还修复了一批本地代理的稳健性问题（临时端口解析、接管占位符还原死循环、Anthropic `system` 消息归一化、上游 413 文案、Claude Desktop 的 `[1m]` 模型路由），处理了若干 Windows / macOS 平台体验问题，并新增 CherryIN、ZenMux 两个供应商，同时全面刷新了三语用户手册。

### 重点内容

- **S3 兼容云同步**：在 WebDAV 之外新增 S3 兼容对象存储作为第二套云备份后端，内置 AWS S3、MinIO、Cloudflare R2、阿里云 OSS、腾讯云 COS、华为 OBS 等一键预设。
- **更多用量统计来源**：新增 OpenCode 会话用量同步，以及面向 Claude / Codex / Gemini 官方订阅的额度统计模板（显式开关、默认关闭）。
- **Codex Chat Completions 路由继续加固**：修复流式截断误判、空 tools 下 `tool_choice` 被拒、自定义工具元数据丢失、推理 token 统计缺失，并支持文件 / 音频附件转换与 `/v1/models` 探活端点。
- **本地代理更稳**：修复临时端口（port 0）解析、接管占位符还原死循环、Anthropic `system` 消息归一化、上游 413 文案，以及 Claude Desktop 1M 上下文模型路由。
- **平台与供应商**：修复 Windows 托盘 / 任务栏图标、子目录技能更新、macOS 输入自动大写等问题，并新增 CherryIN、ZenMux 供应商。

### 新功能

#### S3 兼容云同步

云同步现在支持 S3 兼容对象存储作为 WebDAV 之外的第二套后端，签名采用自实现的 AWS Signature V4，以兼容尽可能多的服务。设置页提供 AWS S3、MinIO、Cloudflare R2、阿里云 OSS、腾讯云 COS、华为 OBS 以及自定义 endpoint 的一键预设，支持连接测试、手动上传 / 下载，以及在配置变更时自动同步（providers、endpoint、MCP、提示词、技能、设置、代理等配置表，**不含**用量日志这类高频写入数据）。开启 S3 同步会停用正在运行的 WebDAV 同步，反之亦然（[#1351](https://github.com/farion1231/cc-switch/pull/1351)）。

#### OpenCode 会话用量同步

新增 OpenCode 作为用量统计来源，从 OpenCode 本地 SQLite 数据库读取每条消息的 token、成本和模型数据并导入用量记录，并提供独立的「OpenCode」应用筛选页签和「OpenCode Session」数据来源标签。数据库路径会遵循 `OPENCODE_DB` 和 `XDG_DATA_HOME`（在所有平台默认 `~/.local/share/opencode`），只导入已完成的消息，并在判断新鲜度时把 WAL 文件一并计入，避免刚写入的会话被跳过（[#3215](https://github.com/farion1231/cc-switch/pull/3215)）。

#### 官方订阅额度模板

由于部分用户担心发起用量查询的 IP 和发起应用内请求的不一致导致封号风险，因此为 Claude / Codex / Gemini 官方供应商新增一个显式、可选的「官方订阅」用量模板，通过 CLI / OAuth 凭据查询套餐额度，替代此前对官方供应商的隐式自动查询。该模板默认关闭，需要在用量脚本弹窗里开启，并可配置刷新间隔。使用此功能建议开启代理的 TUN 模式。

#### 文本模型图片回退整流器

新增一个代理整流器：当路由到的模型仅支持文本（显式声明，或由内置的模型名启发式判定），或上游拒绝图片输入时，会把 Anthropic 图片块替换为 `[Unsupported Image]` 占位标记，避免对话被中断。设置页提供该回退功能的开关，并单独提供一个开关控制启发式检测（可关闭以避免误判多模态模型）。

#### ZenMux Token Plan 供应商

新增 ZenMux 作为 Token Plan 类的 Coding Plan 供应商，可在用量脚本弹窗里手动填写 API key 和 base URL，并以美元口径富展示已用 / 额度（[#2709](https://github.com/farion1231/cc-switch/pull/2709)）。

#### CherryIN 预设

新增 CherryIN 聚合网关作为快捷配置预设，覆盖全部 7 个受管应用——Claude Code / Claude Desktop / OpenClaw / Hermes 使用 Anthropic 格式端点（open.cherryin.net），OpenCode 使用 `@ai-sdk/anthropic`（`/v1`），Codex 使用 OpenAI 兼容端点，Gemini CLI 使用 Gemini 兼容端点，附带官方品牌图标，位置紧挨 AiHubMix（[#3643](https://github.com/farion1231/cc-switch/pull/3643)）。

#### Codex CLI 模型探活端点 `/v1/models`

本地代理现在会响应 Codex CLI 启动时探测的 `GET /v1/models`，返回 CC Switch 托管的 Codex 模型目录。同时加入了过期目录守卫：解析 live 的 `config.toml`，仅当 `model_catalog_json` 仍指向 CC Switch 持有的目录文件时才提供，避免把上一个供应商遗留的目录暴露给 Codex（[#3818](https://github.com/farion1231/cc-switch/pull/3818)）。

#### Codex Chat 文件与音频附件

Codex 的 Responses→Chat 转换现在会把 `input_file`（携带 `file_id` 或内联 `file_data`）和 `input_audio` 内容部分映射为 Chat Completions 的对应形态，并补发此前会被丢弃的顶层 `input_*` 项，让文件和音频附件能够送达只支持 Chat 的 Codex 上游。

### 变更

#### 用量看板 Hero 重新设计

把用量看板的 Hero 区与汇总卡片重排为更紧凑的布局，将真实 token 总量、请求数和成本合并到顶部一行展示（[#3426](https://github.com/farion1231/cc-switch/pull/3426)）。

#### SSSAiCode 端点刷新

把 SSSAiCode 预设的官网、注册和 API base URL 更新到 `sssaicodeapi.com` 域名，并刷新其端点候选节点（默认 `node-hk.sssaicodeapi.com`，另含 `node-hk.sssaiapi.com` 和 `node-cf.sssaicodeapi.com`），覆盖全部 7 个应用预设。

### 修复

#### Codex Chat 流式截断判定

当 Chat Completions 上游在没有 `finish_reason` 或 `[DONE]` 的情况下结束流时，CC Switch 不再把它当作正常完成：只有流真正结束才正常收尾；已产出部分内容时发出 incomplete（`max_output_tokens`）响应；完全没有产出时发出失败的 `stream_truncated` 事件。晚到的推理内容也会回填到仍在进行的流式工具调用上。

#### Codex Chat 空 tools 下的 `tool_choice`

Responses→Chat 转换现在会在最终 tools 数组缺失或为空（包括所有工具被过滤掉）时一并丢弃 `tool_choice` 和 `parallel_tool_calls`，避免严格的 OpenAI 兼容上游（vLLM、企业网关）以"When using `tool_choice`, `tools` must be set."报 503/400（[#3640](https://github.com/farion1231/cc-switch/pull/3640)）。

#### Codex 自定义工具元数据保留

自定义 Codex 工具（如自由格式的 `apply_patch` 工具）现在会把完整的原始定义——包括 format 和 grammar 元数据——以紧凑、顺序稳定的 JSON 块嵌入生成的 Chat 函数描述中，而不是替换成通用占位符，从而在 Chat Completions 上游上仍可正常使用（[#3644](https://github.com/farion1231/cc-switch/pull/3644)）。

#### Codex Chat 用量缺少 `reasoning_tokens`

Chat→Responses 的用量转换现在总会包含 `output_tokens_details.reasoning_tokens`（默认 0），即使供应商省略 `completion_tokens_details` 或返回非对象也是如此，满足 Codex CLI 的严格要求，避免反复的响应解析失败和重试（[#3514](https://github.com/farion1231/cc-switch/pull/3514)）。

#### Codex 自定义工具 / 搜索工具的跨轮推理

Codex Chat 历史里的跨轮推理缓存现在覆盖完整的工具调用集合（`function_call`、`custom_tool_call`、`tool_search_call`）及其输出，而不再仅限普通函数调用，因此 `apply_patch` 和工具搜索调用在通过 `previous_response_id` 恢复时能保留各自的 `reasoning_content`。

#### 临时端口（port 0）解析

当代理被配置为监听 0 端口（由系统分配）时，接管流程现在会先启动代理以拿到真实端口，再写入 live 配置和数据库，避免客户端 URL 指向无效的 `:0` 地址；若还没解析出具体端口，Claude Desktop 的网关 URL 会被直接拒绝。

#### 代理占位符备份 / 恢复死循环

如果上一次停止代理时未能还原原始 live 配置、把代理占位符遗留在了 live 中，再次接管时不会再用代理配置覆盖掉正常备份，恢复时也不会把占位符写回 live：两条路径都会识别占位符状态并以当前供应商为真相来源重建 live，修复了代理开关变成空操作、客户端被钉死在本地代理地址的问题（[#3689](https://github.com/farion1231/cc-switch/pull/3689)）。

#### 代理接管期间误拦截供应商切换

在本地路由接管期间，现在只有显式归类为官方的供应商会被禁止切换，而不会再把端点存在 meta 里、或字段尚未填写的自定义供应商一并禁用。被禁用的「启用」按钮现在以更轻量的提示气泡替代原先的红色「已拦截」标记。

#### localhost 监听地址归一化

保存代理时如果监听地址填的是 `localhost`，现在会先归一化为 `127.0.0.1` 再持久化，避免绑定不一致（[#3016](https://github.com/farion1231/cc-switch/pull/3016)）。

#### Anthropic `system` 消息归一化

对 Anthropic 格式的供应商，`messages` 数组里的 system 角色条目现在会被折叠并合并到顶层 `system` 字段（保留原顺序以及已有的顶层 system），避免严格上游拒绝非首位的 system 消息；OpenAI Chat 路由不受影响（[#3775](https://github.com/farion1231/cc-switch/pull/3775)）。

#### Claude Desktop 1M 上下文模型路由

Claude Desktop 在 1M 上下文 beta 激活时会给模型名追加 `[1m]` 标记（如 `claude-opus-4-8[1m]`）。代理现在会在路由匹配前先剥掉该后缀，让精确、别名、旧名和角色关键词匹配都能正确命中，修复了对话中途切换到 1M 模型时的 `route_unknown`（HTTP 400）失败；诊断用的 `route_unknown` 错误里仍保留原始模型名。

#### Codex 413 错误文案

当 Codex 上游网关以 HTTP 413 拒绝过大的请求体时，代理现在返回专门的提示，说明这是供应商服务端的请求体大小限制（而非 CC Switch 本地限制），并给出可操作的恢复步骤（运行 `/compact`、移除大段日志或内联图片，或请供应商调高限制），不再原样回显上游的 HTML 错误页。

#### 代理面板错误详情

切换代理接管失败时，代理面板的提示现在会带上后端返回的具体错误详情，而不是只显示一句笼统的失败信息（[#3656](https://github.com/farion1231/cc-switch/pull/3656)）。

#### Copilot 无限空白检测阈值

把流式无限空白的中断阈值从 20 调高到 500 个连续空白字符，避免参数里含深层缩进代码（Python、YAML、Rust、Markdown）的正常工具调用被误判中断，同时仍能捕获真正的 Copilot 无限空白 bug（[#2647](https://github.com/farion1231/cc-switch/pull/2647)）。

#### 订阅档位托盘渲染

通过统一的档位到标签映射，修复官方订阅档位在托盘和额度展示上的渲染问题：Claude / Codex 不再漏掉 7 天窗口，Gemini Pro / Flash / Flash-Lite 档位不再泄露原始机器名，多窗口套餐（如 Opus + Sonnet）现在按最差利用率展示而非取第一个匹配。

#### Claude 流式 input_tokens 虚高

部分 Anthropic 兼容的流式供应商（如 Qwen、MiniMax）会在 `message_start` 里把完整上下文当作 `input_tokens` 上报，重复计入了已经单独统计的缓存部分，导致显示的缓存命中率被人为拉低。现在解析器会优先采用 `message_delta` 中更小的正 `input_tokens`，并采用同一 usage 块里配套的缓存计数；原生 Claude 和 OpenRouter 转换路径不变。

#### 智谱配额查询端点路由

智谱 Coding Plan 的配额查询此前被硬编码到 `api.z.ai`，导致使用大陆预设（`open.bigmodel.cn`）的用户在国际端点不可达时查不到用量。现在配额请求会路由到与用户所配 base URL 匹配的主机（[#3702](https://github.com/farion1231/cc-switch/pull/3702)）。

#### MiniMax 余额接口与定价

适配 MiniMax Coding Plan 配额的新余额接口（新接口返回剩余百分比字段，而非旧解析器依赖、会导致档位为空、托盘不再显示用量的用量计数），过滤掉非编程模型（如视频），兼容无周限额的套餐，并为 MiniMax M3 模型补充了默认定价（[#3518](https://github.com/farion1231/cc-switch/pull/3518)）。

#### GLM Coding Plan 端点与模型拉取

把智谱 / Z.AI 的 GLM Coding Plan 预设修正到 `/api/coding/paas/v4` 端点（覆盖 Codex、OpenCode、OpenClaw、Hermes），并让模型列表探测对已经以 `/v{N}` 版本段结尾的 base URL 改为先查 `{base}/models`（保留 `/v1/models` 作为兜底），让「拉取模型」按钮不再在带版本号的端点上 404（[#3524](https://github.com/farion1231/cc-switch/pull/3524)）。

#### Codex 模型目录路径可移植性

Codex 现在只把相对文件名 `cc-switch-model-catalog.json` 写入 `config.toml`，而不是绝对路径（Codex CLI 会从配置目录解析它），修复了在 WSL 和符号链接环境下绝对路径无法转换、导致模型目录失效的问题（[#3614](https://github.com/farion1231/cc-switch/pull/3614)）。

#### APINebula 的 OpenCode SDK

APINebula 的 OpenCode 预设现在加载 `@ai-sdk/openai-compatible` 而非 `@ai-sdk/openai`，让请求使用该中转期望的 OpenAI Chat Completions 格式，而不是只支持 chat-completions 的上游会失败的 Responses API。

#### Windows 退出后托盘图标残留

在 Windows 上退出 CC Switch 可能会留下一个失效的托盘图标，直到鼠标划过才消失。现在应用会在退出前显式移除托盘图标，让它随进程结束干净消失（[#3797](https://github.com/farion1231/cc-switch/pull/3797)）。

#### Windows 任务栏图标

在运行时显式设置 Windows AppUserModelID，并给安装器生成的桌面和开始菜单快捷方式写入相同的 ID 和产品图标，让 CC Switch 在任务栏上显示正确图标并正确归组（[#3457](https://github.com/farion1231/cc-switch/pull/3457)）。

#### Windows 子目录技能的更新检查

在 Windows 上扫描已安装技能时，把反斜杠路径分隔符归一化为正斜杠，让嵌套在子目录里的技能（如 `skills/my-skill`）能被更新检查匹配到，而不是被静默跳过（[#3430](https://github.com/farion1231/cc-switch/pull/3430)）。

#### macOS 输入自动大写

为共享的文本 Input 组件关闭自动完成、自动纠错、自动大写和拼写检查，让 macOS 不再对配置字段里输入的首字母自动大写或自动纠正（[#3626](https://github.com/farion1231/cc-switch/pull/3626)）。

#### Codex VS Code 会话预览

从 VS Code 发起的 Codex 请求，其会话预览在注入请求前存在 markdown 标题时，可能显示选区或打开文件的内容而非真实提示。现在后端标题和前端预览都会匹配最后一个「## My request for Codex:」标题（IDE 把真实请求作为最后一节注入），让预览反映用户的提示（[#3593](https://github.com/farion1231/cc-switch/pull/3593)）。

#### 中文界面 VS Code 文案

把简体和繁体中文里「应用到 Claude Code 插件」的描述改为正确书写「VS Code」而非「Vscode」，与英文、日文文案对齐（[#3228](https://github.com/farion1231/cc-switch/pull/3228)）。

### 文档

#### 用户手册刷新

刷新了 README 各语言版本以及 en / zh / ja 用户手册，使其反映全部 7 个受管应用（在介绍和总览文案里补上 Claude Desktop 与 Hermes），把 OpenCode 配置路径修正为 `~/.config/opencode/`（`opencode.json`），补充了 Hermes 配置文件说明，把语言文档更新为四种语言，订正各应用 MCP / 提示词 / 技能的支持情况，说明导出现在会生成带时间戳、含用量日志的 SQL 备份，并补充了定价模型 ID 匹配规则（[#3411](https://github.com/farion1231/cc-switch/pull/3411)）。

#### Codex 官方认证保留指南

新增中 / 英 / 日三语指南，说明如何在把模型流量切到第三方 API 的同时，保留 Codex 官方远程操作和官方插件的可用性，并从 v3.16.1 release notes 链接到该指南。

#### README 链接与赞助商标记

把各语言 README 里的 Release Notes 链接更新到 v3.16.1，并修复 README_ZH 赞助商区块里损坏的弯引号字符，让其 HTML 属性能正确渲染（[#3772](https://github.com/farion1231/cc-switch/pull/3772)）。

### 升级提醒

#### S3 与 WebDAV 云同步互斥

云同步同一时间只会运行一套后端。开启 S3 自动同步会停用正在运行的 WebDAV 自动同步，反之亦然。如果你之前用的是 WebDAV，切到 S3 前请确认两端数据已对齐，避免误以为旧后端仍在备份。

#### 修改模型映射后仍需重启 Codex

Codex 在启动时读取 `model_catalog_json`。即使本版已把模型目录改写为相对路径并新增了 `/v1/models` 探活端点，只要你修改了模型映射表，仍然需要重启 Codex 才能让 `/model` 菜单刷新。

### 风险提示

本版本继续沿用此前版本对反向代理类功能的风险提示。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，同样需要遵守目标供应商的计费、合规与数据留存约束。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 致谢

感谢以下贡献者在 v3.16.2 中提交的功能与修复：

- [#1351](https://github.com/farion1231/cc-switch/pull/1351)：新增 S3 兼容云存储同步，感谢 @keithyt06。
- [#3215](https://github.com/farion1231/cc-switch/pull/3215)：新增 OpenCode 会话用量同步，感谢 @nothingness0db。
- [#2709](https://github.com/farion1231/cc-switch/pull/2709)：新增 ZenMux Token Plan 供应商，感谢 @Eter365。
- [#3643](https://github.com/farion1231/cc-switch/pull/3643)：新增 CherryIN 预设供应商，感谢 @zhibisora。
- [#3818](https://github.com/farion1231/cc-switch/pull/3818)：新增 Codex CLI 探活用的 `GET /v1/models` 端点，感谢 @CSberlin。
- [#3426](https://github.com/farion1231/cc-switch/pull/3426)：用量看板 Hero 重新设计，感谢 @allenxu09。
- [#3640](https://github.com/farion1231/cc-switch/pull/3640)：空 tools 时丢弃 `tool_choice`，感谢 @Postroggy。
- [#3644](https://github.com/farion1231/cc-switch/pull/3644)：Chat 路由保留 Codex 自定义工具元数据，感谢 @LanternCX。
- [#3514](https://github.com/farion1231/cc-switch/pull/3514)：Chat→Responses 始终包含 `reasoning_tokens`，感谢 @yeeyzy。
- [#3689](https://github.com/farion1231/cc-switch/pull/3689)：live 已是代理占位符时跳过备份 / 恢复，感谢 @YongmaoLuo。
- [#3016](https://github.com/farion1231/cc-switch/pull/3016)：归一化 localhost 监听地址，感谢 @Alexlangl。
- [#3775](https://github.com/farion1231/cc-switch/pull/3775)：规范化 Anthropic `system` 消息，感谢 @Dearli666。
- [#3656](https://github.com/farion1231/cc-switch/pull/3656)：改进代理面板错误信息展示，感谢 @lzcndm。
- [#2647](https://github.com/farion1231/cc-switch/pull/2647)：调高无限空白检测阈值 20 → 500，感谢 @NiuBlibing。
- [#3702](https://github.com/farion1231/cc-switch/pull/3702)：智谱配额查询按所配 base URL 路由，感谢 @YongmaoLuo。
- [#3518](https://github.com/farion1231/cc-switch/pull/3518)：适配 MiniMax 余额查询新接口与默认定价，感谢 @LaoYueHanNi。
- [#3524](https://github.com/farion1231/cc-switch/pull/3524)：修复智谱 Coding Plan 预设与带版本号端点的模型探测，感谢 @makoMakoGo。
- [#3614](https://github.com/farion1231/cc-switch/pull/3614)：模型目录改用相对文件名，感谢 @steponeerror。
- [#3797](https://github.com/farion1231/cc-switch/pull/3797)：修复 Windows 退出后托盘图标残留，感谢 @iAJue。
- [#3457](https://github.com/farion1231/cc-switch/pull/3457)：修复 Windows 任务栏图标，感谢 @ZhangNanNan1018。
- [#3430](https://github.com/farion1231/cc-switch/pull/3430)：归一化 Windows 路径分隔符以匹配子目录技能更新，感谢 @Ninthless。
- [#3626](https://github.com/farion1231/cc-switch/pull/3626)：关闭 macOS 输入框自动大写，感谢 @ZHLHZHU。
- [#3593](https://github.com/farion1231/cc-switch/pull/3593)：修复 Codex VS Code 会话预览，感谢 @xwil1。
- [#3228](https://github.com/farion1231/cc-switch/pull/3228)：对齐中文界面 VS Code 文案，感谢 @Games55k。
- [#3411](https://github.com/farion1231/cc-switch/pull/3411)：刷新用户手册以反映当前应用支持，感谢 @makoMakoGo。
- [#3772](https://github.com/farion1231/cc-switch/pull/3772)：修复 README release note 链接与赞助商标记，感谢 @null-easy。

也感谢所有在 v3.16.1 发布后反馈 Codex Chat 路由、本地代理接管、用量统计和平台兼容性问题的用户，很多补丁都来自这些真实使用场景里的复现线索。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.16.2-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.16.2-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.16.2-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.16.2-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.16.2-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.16.2-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.2-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.1] - 2026-06-01

> Codex 稳定性补丁：由于部分用户反映不希望改变配置文件的写入方式，因此为 Codex 增强模式添加开关并默认关闭。开启此开关后，你可以在使用第三方 API 的情况下继续使用 Codex 的手机远程操作、官方插件等功能；本版本也包含一系列稳定性修复。

### 使用攻略

如果你希望在使用第三方 API 的时候解锁官方订阅才可以使用的远程操作 Codex、解锁官方插件，或希望在 Codex 中使用 DeepSeek / Kimi / GLM / MiniMax 等 Chat Completions 上游，建议先看这些文档：

- **[使用第三方 API 时保留 Codex 远程操作和官方插件](https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-official-auth-preservation-guide-zh.md)**：说明如何先完成官方登录，再开启 Codex 应用增强，让官方登录态留在 `auth.json`，同时把模型流量切到第三方 API。
- **[在 Codex 中使用 DeepSeek：本地路由实战攻略](https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-deepseek-routing-guide-zh.md)**：从添加 Codex 供应商、开启本地路由，到验证请求转发的完整路径。
- **[添加 Codex 供应商：Chat Completions 路由与模型映射](/zh/docs?section=providers&item=add)**：覆盖「需要本地路由映射」、模型映射表与思考能力配置。
- **[本地代理服务](/zh/docs?section=proxy&item=service)** 与 **[本地路由](/zh/docs?section=proxy&item=routing)**：了解代理服务、接管 live 配置、以及相关风险提示。

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈。

### 概览

CC Switch v3.16.1 是 v3.16.0 之后的一版 Codex 稳定性补丁。v3.16.0 让第三方 Codex 供应商通过 Chat Completions 路由成为一等公民；这一版则主要处理真实使用中暴露出的几个高风险边角：官方 ChatGPT / Codex OAuth 登录态在第三方供应商切换或本地路由接管期间被覆盖，Codex 模型目录在 live 回填、热切换、关闭接管恢复或编辑当前供应商时被清空，以及 Codex 的 `tool_search`、插件 / 连接器命名空间、自定义工具在 Chat Completions 上游路径中没有完整恢复为 Responses 事件。

这版也加固了本地路由接管的所有权判断：切换供应商和开启 / 关闭接管现在按应用串行执行，判断 live 文件是否由代理接管时不再只看滞后的 `enabled` 或代理服务是否正在运行，而是结合备份和 live 中的代理占位符。这样可以避免刚开启接管、代理临时停止，或热切换时的普通 live 写入把代理托管配置覆盖掉。

### 重点内容

- **Codex OAuth 与第三方供应商切换更安全**：新增可选的官方认证保留设置；开启后，第三方供应商 token 写入 `config.toml`，官方 ChatGPT / Codex OAuth 登录继续留在 `auth.json`。
- **Codex 模型目录不再被静默清空**：`modelCatalog` 以数据库为真相来源，live 回填、供应商切换、接管关闭恢复、编辑弹窗都会避免用丢失投影的 live 配置覆盖数据库。
- **Codex Chat 工具 / 插件路由恢复**：Chat Completions 上游返回的 `tool_search`、已加载命名空间工具、自定义工具会重新映射回 Codex Responses 形态；流式自定义工具现在发出原生 `response.custom_tool_call_input.*` 事件。
- **本地路由接管与热切换更稳**：供应商切换和接管开关按 app 串行，热切换会刷新 Codex live 中的供应商显示信息，但 endpoint 仍保持指向本地代理。
- **诊断与平台兼容性修复**：Codex 代理错误返回更丰富上下文；Codex CLI 模型模板发现支持更多平台并提供 GPT-5.5 静态兜底；Windows 工具版本探测修复乱码与误判。

### 新功能

#### Codex 官方认证保留设置

新增一个可选设置，用于在切换第三方 Codex 供应商时保留官方 ChatGPT / Codex OAuth 登录态。开启后，CC Switch 会把第三方供应商的 API key 放进 Codex `config.toml` 的 provider-scoped `experimental_bearer_token`，而不是覆盖 `auth.json` 里的官方登录缓存。

由于部分用户不希望此功能改变配置文件的写入方式，因此该设置默认关闭，保持 v3.16.0 之前的兼容行为。需要同时使用官方 Codex 登录和第三方供应商的用户，可以在“设置 → Codex 应用增强”里手动开启。

#### Codex DeepSeek 路由指南

新增中 / 英 / 日三语的 Codex DeepSeek 路由指南，包含供应商路由要求、DeepSeek Codex 供应商表单配置，以及本地路由接管的截图说明。

### 变更

#### Codex 认证保留默认改为 opt-in

官方认证保留设置默认关闭。这样第三方 Codex 供应商切换继续沿用旧行为，避免已有用户在不知情的情况下改变 `auth.json` / `config.toml` 的写入方式。

#### Codex 切换供应商后提示重启

Codex 的模型目录与部分配置在客户端启动时加载。现在成功切换 Codex 供应商后，界面会提示用户重启 Codex，让模型目录和配置变化真正生效。

#### 供应商切换与接管开关串行化

Codex / Claude / Gemini 的供应商切换与本地路由接管开关现在共享 per-app 锁，避免两个流程同时修改 live 配置和备份。判断 live 是否由代理接管时，也会优先看 live 备份与 `PROXY_MANAGED` 占位符，而不是只看代理服务是否正在运行。

#### Codex 热切换刷新显示信息

在本地路由接管期间热切换 Codex 供应商时，CC Switch 会刷新 live 配置中的 provider id、模型和显示名称，让 Codex 客户端菜单能跟随当前供应商；同时 base URL 仍保持本地代理地址，避免真实上游 endpoint 泄回 live 文件。

### 修复

#### Codex 接管期间编辑弹窗误显示 live OAuth

当 Codex 处于本地路由接管状态时，live `auth.json` / `config.toml` 已被代理临时改写。编辑当前供应商如果继续读取 live，就会把代理占位符或官方 OAuth 登录误显示成供应商配置。现在编辑弹窗会明确提示：此处显示的是数据库中存储的供应商配置，而不是代理托管的 live 文件；即使代理服务暂时停止，只要该 app 仍处于接管状态，也会按接管逻辑处理。

#### Codex OAuth 在接管期间被清空或覆盖

修复多条 preserve-mode 接管路径，它们此前可能清空或覆盖官方 ChatGPT / Codex OAuth `auth.json`。现在接管检测会识别 `config.toml` 里的 `PROXY_MANAGED`，清理流程只移除代理占位符 token，第三方供应商错误归类为 official 时也不会再走官方 auth 覆盖路径。供应商同步与切换会把 live 备份和占位符视为接管所有权信号，避免正常 live 写入覆盖刚接管或代理暂停时的代理配置。

#### Codex 模型目录数据丢失

修复 `modelCatalog` 在 live 回填、当前供应商编辑弹窗、供应商切换、关闭接管恢复等场景被清空的问题。快照备份会保留已有 `model_catalog_json` 指针；由供应商重建的备份会从数据库真相来源重新生成目录投影；编辑当前供应商时会优先使用数据库里的模型目录，而不是信任可能已经丢失投影的 live 反解结果。

同时，供应商切换现在会始终刷新生成的 Codex 模型目录 JSON（[#3360](https://github.com/farion1231/cc-switch/pull/3360)，感谢 [@Postroggy](https://github.com/Postroggy)）。

#### Codex Chat 工具、插件和自定义工具恢复

修复第三方 Codex 供应商走 Chat Completions 路由时，`tool_search`、已加载的 MCP / connector 命名空间工具、自定义工具无法完整恢复为 Codex Responses 形态的问题。非流式与流式 Chat 响应现在都会根据原始 Responses 请求恢复正确的工具类型、namespace、call id 与参数；自定义工具流式输出会发出原生的 `response.custom_tool_call_input.delta` 和 `response.custom_tool_call_input.done` 事件。

#### Codex 代理错误诊断更完整

Codex 转发失败时，现在返回包含 provider、model、endpoint、上游 HTTP 状态、稳定 `cc_switch_*` 错误码和规范 HTTP 状态的 JSON 错误。这样排查「到底是哪个供应商、哪个 endpoint、哪种上游错误」会清楚很多。

#### Codex 原生余额 / Coding Plan 查询凭据

修复原生余额与 Coding Plan 查询时跨 app 错用凭据的问题。现在每个 app 会解析自己的供应商凭据，不再把其他应用面的认证假设带进查询流程（[#3355](https://github.com/farion1231/cc-switch/pull/3355)，感谢 [@SiskonEmilia](https://github.com/SiskonEmilia)）。

#### Codex CLI 发现与模型目录模板兜底

修复第三方 Codex 模型目录投影对 Codex CLI 发现路径过窄的问题。现在后端会在多平台常见安装位置寻找 Codex CLI，并在仍找不到模板时使用内置 GPT-5.5 模型目录模板兜底（[#3382](https://github.com/farion1231/cc-switch/pull/3382)，感谢 [@chofuhoyu](https://github.com/chofuhoyu)）。

#### Claude Desktop 官方供应商添加失败

修复添加 Claude Desktop 官方供应商时报错的问题（[#3405](https://github.com/farion1231/cc-switch/pull/3405)，感谢 [@Eunknight](https://github.com/Eunknight)）。

#### Kimi / Moonshot 工具思考历史规范化

把 Kimi / Moonshot 加入 Anthropic 兼容工具思考历史 normalizer。后续轮次现在能正确重放 reasoning 与 tool-call 上下文，避免因为历史消息形态不符合上游要求而失败（[#3377](https://github.com/farion1231/cc-switch/pull/3377)，感谢 [@Neon-Wang](https://github.com/Neon-Wang)）。

#### Windows 工具版本探测

修复 Windows 上 `.cmd` / `.bat` 版本命令被错误加引号，以及本地化命令输出被解码成乱码的问题。此前这些问题会让可运行的工具显示为「已安装但无法运行」。

### 升级提醒

#### 官方 OAuth 保留需要手动开启

如果你希望官方 ChatGPT / Codex OAuth 登录长期保留在 `auth.json`，同时又频繁切换第三方 Codex 供应商，请在设置中开启 Codex 官方认证保留。默认关闭是为了保持老用户的兼容行为。

#### 修改模型映射后仍需重启 Codex

Codex 在启动时读取 `model_catalog_json`。因此即使 v3.16.1 已修复模型目录被清空的问题，只要你修改了模型映射表，仍然需要重启 Codex 才能让 `/model` 菜单刷新。

#### 接管期间编辑的是存储配置，不是 live 文件

本地路由接管开启后，live `auth.json` / `config.toml` 会临时指向 CC Switch 代理。此时编辑供应商时看到的是数据库里保存的供应商配置，属于预期行为；关闭接管后，CC Switch 会按备份或数据库真相来源恢复 live 配置。

### 风险提示

本版本继续沿用此前版本对反向代理类功能的风险提示。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束不同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，同样需要遵守目标供应商的计费、合规与数据留存约束。

用户启用上述功能即表示自行承担相关风险。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 致谢

感谢以下贡献者在 v3.16.1 中提交修复：

- [#3360](https://github.com/farion1231/cc-switch/pull/3360)：Codex 供应商切换时始终更新模型目录 JSON，感谢 [@Postroggy](https://github.com/Postroggy)。
- [#3355](https://github.com/farion1231/cc-switch/pull/3355)：原生余额 / Coding Plan 查询按 app 解析凭据，感谢 [@SiskonEmilia](https://github.com/SiskonEmilia)。
- [#3405](https://github.com/farion1231/cc-switch/pull/3405)：修复 Claude Desktop 官方供应商添加报错，感谢 [@Eunknight](https://github.com/Eunknight)。
- [#3382](https://github.com/farion1231/cc-switch/pull/3382)：Codex CLI 多平台发现与 GPT-5.5 模型模板兜底，感谢 [@chofuhoyu](https://github.com/chofuhoyu)。
- [#3377](https://github.com/farion1231/cc-switch/pull/3377)：Kimi / Moonshot 工具思考历史规范化，感谢 [@Neon-Wang](https://github.com/Neon-Wang)。

也感谢所有在 v3.16.0 发布后反馈 Codex OAuth、模型目录、本地路由接管和 Chat Completions 工具调用问题的用户。很多补丁都来自这些真实使用场景里的复现线索。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.16.1-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.16.1-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.16.1-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.16.1-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.16.1-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

Homebrew 安装：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：

- `CC-Switch-v3.16.1-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.1-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.0] - 2026-05-29

> 为 Codex 增加 Chat Completions -> Response 格式转换（你可以在 Codex 里使用 DeepSeek, Kimi, GLM 了！）、Codex 供应商身份与历史统一、应用管理面板全方位增强、合作伙伴预设扩张、默认模型 / 定价矩阵升级到 GPT-5.5 与 Claude Opus 4.8、代理与格式转换鲁棒性强化

### 使用攻略

本版本最主打的两块能力是 **Codex 第三方供应商 Chat Completions 路由**与**应用内受管 CLI 工具管理**。如果你想让 DeepSeek、Kimi、MiniMax 这类只支持 OpenAI Chat 协议的供应商在 Codex 里直接可用，或者想在应用内一站式安装 / 升级 CLI 工具，建议先读这几篇：

- **[在 Codex 中使用 DeepSeek：本地路由实战攻略](https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-deepseek-routing-guide-zh.md)** —— 以 DeepSeek 内置预设为例，演示从添加 Codex 供应商、开启本地路由到验证请求转发的完整路径。
- **[添加 Codex 供应商：Chat Completions 路由与模型映射](/zh/docs?section=providers&item=add)** —— 覆盖「需要本地路由映射」开关、模型映射表、思考能力（reasoning）自适应识别的完整流程。
- **[设置 → 关于：受管 CLI 工具管理](/zh/docs?section=getting-started&item=settings)** —— 覆盖版本检测、单独升级 / 全部升级、冲突诊断、按安装来源锚定的升级命令。

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。最近发现多个山寨网站冒用 CC Switch 名义诱导用户付费、收集账号信息，部分已造成实际经济损失。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈，让我们能尽快下线相关山寨站点。

### 概览

CC Switch v3.16.0 自 v3.15.0 以来的开发核心，是把**第三方 Codex 供应商通过 Chat Completions 路由升级为一等公民**。Codex 原生只认 OpenAI Responses API 与 GPT 系列模型，本版本让 CC Switch 的本地代理把 Codex 发出的 Responses 请求转换为上游的 Chat Completions，再把 JSON 与 SSE 流式响应重建回 Responses 形态，沿途保留 `reasoning_content` / 内联 `<think>` 块 / 流式推理摘要 / 工具调用 / `previous_response_id` 续接状态，并把错误信封规范化、在 Stream Check 中正确探测 Chat 格式供应商。配套上货 22 个带显式模型目录的 Chat 路由预设（DeepSeek、智谱 GLM、Kimi、MiniMax、StepFun、百度千帆、百炼、ModelScope、Longcat、百灵、小米 MiMo、火山 Agentplan、BytePlus、豆包 Seed、SiliconFlow、Novita AI、Nvidia 等）。

Codex 第三方供应商的**身份与历史**这一版被统一并加固：所有第三方供应商现在归并到稳定的 `custom` model-provider 桶，并提供一次性设备迁移来改写历史 JSONL 会话与 `state_5.sqlite` 线程表（原文件备份在 `~/.cc-switch/backups/` 下），避免因供应商 id 变化导致过往会话"凭空消失"；同时修复了 live 读取 / 切换过程中 OAuth 登录态、用户选中的目录模型、用户自定义 provider id 被覆盖的问题。

本版本还新增了**应用内受管 CLI 工具生命周期**：设置页的「关于」Tab 升级为 Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes 的工具管理面板，支持静默安装 / 更新、全部升级、冲突诊断、按安装来源锚定的升级，以及对 WSL 的处理和"已安装但跑不起来"状态的可见化。

供应商生态与模型矩阵同步刷新：新增 APIKEY.FUN、APINebula、AtlasCloud、SudoCode、小米 MiMo Token Plan、Claude Desktop 官方预设；跨应用刷新合作伙伴链接与默认模型 / 定价；默认 Claude Opus 模型线升级到 **4.8**，适用处的 GPT 默认升级到 **5.5**。此外还在用量可观测性、繁体中文本地化、文档、以及代理 / 格式转换的鲁棒性上做了大量打磨与修复。

### 重点内容

- **Codex Chat Completions 路由**：Codex 供应商现在可以由仅支持 OpenAI Chat Completions 的上游提供服务。CC Switch 把 Codex 的 Responses 请求转成 Chat Completions、把 JSON 与 SSE 响应重建回 Responses 形态、保留 reasoning / `<think>` / 工具调用状态、规范化错误信封，并在 Stream Check 中正确探测 Chat 格式供应商
- **Codex 第三方供应商身份与历史统一并更安全**：第三方 Codex 供应商现在共用稳定的 `custom` model-provider 桶，配一次性迁移改写历史 JSONL 会话与 `state_5.sqlite` 线程，并修复 live 读取 / 切换时 OAuth 登录态、用户选中的目录模型、用户自定义 provider id 的保留
- **受管 CLI 工具管理**：「关于」页升级为 Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes 的工具管理面板，含安装 / 更新动作、全部升级、冲突诊断、按来源锚定的升级、WSL 处理，以及"已安装但跑不起来"状态可见化
- **供应商生态与模型矩阵刷新**：新增 APIKEY.FUN、APINebula、AtlasCloud、SudoCode、小米 MiMo Token Plan、Claude Desktop 官方预设；跨应用刷新合作伙伴链接与默认模型 / 定价；默认 Claude Opus 升级到 4.8、适用处 GPT 默认升级到 5.5
- **用量与文档打磨**：用量看板在日志写入时即时响应更新，修复自定义用量脚本摘要与 subagent 会话日志计费，繁体中文 UI 本地化落地，新增德文 README 与扩充后的 Claude Desktop / Codex Chat / 工具管理手册
- **代理与转换硬化**：修复 Codex Chat 推理 / 缓存 / usage 边角情况、DeepSeek Anthropic 工具思考历史、Claude 兼容的空 `tool_calls` 流、受管账号接管鉴权、MiMo 推理输出、Gemini Native 工具调用重放，以及多条易 panic 的代理路径

### 新功能

#### Codex Chat Completions 路由

Codex 供应商现在可以由只会说 OpenAI Chat Completions API 的上游提供服务。CC Switch 的本地代理把 Codex 发出的 Responses 请求转换为 Chat Completions，并把 Chat 响应（JSON 与 SSE 两种）重建回 Responses 形态，沿途保留 `reasoning_content`、内联 `<think>` 块、流式推理摘要、工具调用，以及 `previous_response_id` 续接。一个有界的 Codex Chat 历史缓存会在工具输出之前恢复对应的工具调用。

> 💡 特别感谢 [@EldenPdx](https://github.com/EldenPdx) 的 PR [#2804](https://github.com/farion1231/cc-switch/pull/2804)：本功能的 Chat ↔ Responses 格式转换实现参考了他在该 PR 中的实现。

#### 22 个带 Chat 路由的 Codex 第三方供应商预设

为主流中国开源模型启用了 Chat Completions 路由并带显式模型目录——DeepSeek、智谱 GLM（+ 英文站）、Kimi、MiniMax（+ 英文站）、StepFun（+ 英文站）、百度千帆 Coding Plan、百炼（Bailian）、ModelScope、Longcat、百灵（BaiLing）、小米 MiMo（+ Token Plan）、火山 Agentplan、BytePlus、豆包 Seed、SiliconFlow（+ 英文站）、Novita AI、Nvidia。每个预设都声明了自己的上下文窗口，便于 UI 给模型映射行确定尺寸。

#### Codex 模型映射表

Codex 供应商表单现在提供模型目录（每行：模型 + 显示名 + 上下文窗口），它是上游模型列表的唯一真相来源，并投影到 `~/.codex/cc-switch-model-catalog.json`。

#### Stream Check 支持 Codex Chat 供应商

Stream Check 现在对 Chat 格式的 Codex 供应商改用 Chat 形态的请求体打 `/chat/completions`，而不是 `/v1/responses`；并把 URL 回退顺序与生产环境的 `CodexAdapter` 对齐（仅 origin 的 base URL 先打 `/v1/<endpoint>`），这样裸路径上的非 404 错误不会再把一个正常工作的供应商误判为不可用。

#### Codex Chat 思考能力（Reasoning）自适应

当 Codex 供应商走 Chat Completions 路由时，CC Switch 现在会**自动识别**上游的推理接口——依据是供应商的名称、base URL 和模型名——并注入正确的思考参数（`thinking:{type}`、`enable_thinking`、`reasoning_split`、顶层 `reasoning_effort`，或 OpenRouter 的原生 `reasoning:{effort}` 对象），无需手动配置。聚合 / 托管平台（OpenRouter、SiliconFlow）按**平台优先**匹配，因为同一个模型在不同平台上可能暴露不同的推理控制。只暴露"思考开 / 关"开关的供应商（Kimi、GLM、Qwen、MiniMax、MiMo、SiliconFlow）会**丢弃 effort 等级**而不是透传一个不支持的字段——因此在 Codex 里调节这类供应商的思考等级不会有任何效果——而有真实 effort 档位的供应商（DeepSeek、OpenRouter，以及 StepFun 仅 `step-3.5-flash-2603`）则会把等级透传上去。OpenRouter 特别使用原生 `reasoning:{effort}` 对象，把 `max` 钳到 `xhigh`（它的枚举里没有 `max`），并显式转发 `effort:"none"` 以便关闭推理。

#### Codex Goal Mode 与远程压缩控制

Codex 配置编辑现在为第三方供应商暴露一个 Goal Mode 开关和一个远程压缩（Remote Compaction）开关；新建的 Codex 模板默认 `disable_response_storage = true`，同时仍允许显式开启 goal 支持。

#### 小米 MiMo Token Plan 预设

新增小米 MiMo Token Plan 预设，规格与官方文档对齐（#2803，感谢 @BlueOcean223）。

#### Claude Desktop 官方预设

新增一个 Claude Desktop 官方预设，用于恢复原生 Claude Desktop 登录，并附带本地化的 Claude Desktop 使用指南（中 / 英 / 日）。

#### 受管 CLI 工具生命周期

为受管 CLI 工具新增静默安装 / 更新命令、最新版本检查、单工具与批量动作、全部升级，以及跨 PATH、Homebrew、npm、pnpm、bun、volta、fnm、nvm、scoop、WinGet、Windows 原生路径和 WSL 的多安装诊断。

#### 按来源感知的工具诊断

设置 / 关于 页面现在可以诊断冲突的工具安装、为每条路径展示具体的安装来源与版本，并生成由后端规划、锚定到真实安装来源的升级命令。

#### 实时用量刷新

后端现在在代理日志、会话日志同步或汇总写入用量数据时发出 `usage-log-recorded` 事件；用量看板监听该事件并立即让查询失效，而不是等到下一个轮询周期（#3027，感谢 @in30mn1a）。

#### 繁体中文本地化

新增 `zh-TW` UI 本地化与一个设置语言选项（#3093，感谢 @LaiYueTing）。

#### 德文 README

新增 `README_DE.md` 并从现有 README 的语言切换器中链接到它（#2994，感谢 @flitzrrr）。

#### 新合作伙伴预设

跨各受支持的应用面新增 APIKEY.FUN、APINebula、AtlasCloud、SudoCode 合作伙伴预设，含合作伙伴文案、图标与 README 条目。

### 变更

#### Codex 第三方供应商统一进 "custom" 历史桶

Codex 按 `model_provider` 过滤可恢复历史，因此在供应商专属 id 之间切换会让过去的会话看起来"消失"了。所有第三方供应商现在归并到单一稳定的 `custom` 桶（保留 `openai` / `ollama` 这类预留的内置 id），并配一次性设备迁移：改写历史 JSONL 会话与 `state_5.sqlite` 线程表，原文件备份到 `~/.cc-switch/backups/codex-history-provider-migration-v1/`。

#### Codex 供应商表单简化

从 Codex 表单中移除了 API Format 选择器（`wire_api` 永远是 `responses`，该选择器会误导用户以为能改协议）；模型映射表现在是唯一真相来源，不再有隐藏的默认条目；表单注明改动目录后需要重启 Codex，因为 `model_catalog_json` 在启动时加载。表单只保留「需要本地路由映射」开关。

#### Codex 本地路由开关提示重写

把「关 / 开」两段提示从"场景描述"改写为"动作指引"（什么时候该开），并在中 / 英 / 日三语同步。

#### Codex Live 配置保留

Codex live 配置读取不再强制改写用户的 `model_provider` 字段；供应商作用域的 `experimental_bearer_token` 处理现在会在第三方供应商之间切换时保留 OAuth 登录态。

#### 工具安装 / 升级策略

受管工具安装现在优先使用官方原生安装器（在有的情况下），适当时回退到包管理器，对兼容工具先跑 self-update，把升级锚定到检测到的安装来源，并在工作进行中锁定重复的批量动作。

#### 「关于」页升级为工具管理

设置的「关于」页现在呈现已安装 / 最新版本、安装与更新动作、冲突诊断、WSL shell 偏好，以及对损坏或跑不起来工具更清晰的状态。

#### 默认模型与定价刷新

默认 Claude Opus 模型升级到 4.8，适用处把基于 GPT 的预设与模板迁到 GPT-5.5，刷新定价种子，把 Claude Desktop 模型映射与 Claude Code 的三角色档位对齐，并重命名 OpenCode 的 Go 预设以去掉一个陈旧的模型后缀。

#### 合作伙伴链接刷新

更新了胜算云推荐链接、Atlas Cloud 的 UTM 链接，以及跨各 README 语言版本与供应商元数据中的合作伙伴文案。

#### Homebrew 官方 Cask 安装

由于 CC Switch 已进入 Homebrew 官方仓库，安装简化为 `brew install --cask cc-switch`；各 README 中移除了对私有 tap 的要求。

#### 共享前端工具

用一个共享的 `deepClone` helper 替换 JSON stringify / parse 的深拷贝写法，并抽取了一个共享的 `useTauriEvent` hook（#3140，感谢 @ChongBiaoZhang）。

### 修复

#### Codex Chat 错误响应转换为 Responses 信封

Codex Chat → Responses 桥接此前会原样透传上游错误体，导致 Codex 客户端无法识别 MiniMax 的 `base_resp`、裸 OpenAI Chat 错误，或纯文本 / HTML 错误页。现在错误会被规整为标准的 `{error: {message, type, code, param}}` 信封并保留原始 HTTP 状态码；非 JSON 体会被包裹并在 UTF-8 字符边界截断到 1KB。同时修复了一个既存的 append-vs-insert bug，它会在重写后的 JSON 体上产生重复的 `Content-Type` 头。

#### Codex 流中段 system 消息折叠

MiniMax 的 OpenAI 兼容端点会严格拒绝任何非首位的 `system` 消息（错误 2013）。现在所有 `system` 片段会被折叠为单条首位消息（按原顺序拼接），对宽松后端也是无损的。

#### Codex 模型目录重启后被清空

编辑当前激活的 Codex 供应商会触发一次省略了 `modelCatalog` 的 live 读取，于是随后的保存会静默销毁用户配置的模型映射。Live 读取现在会反向解析磁盘上的目录投影，往返出与保存路径写入的相同形状。

#### Codex 模型目录无限渲染循环

打断了目录表格与其父状态之间的双向同步环路——它在添加或编辑条目时会导致 UI 严重抖动。

#### Codex Chat 保留用户选中的目录模型

客户端从目录里选中的模型（例如通过 `/model`）不再被 `config.toml` 的默认模型覆盖。

#### Codex Chat 推理与缓存稳定性

在 Codex 省略或改写 `previous_response_id` 时恢复一个唯一的 call-id 回退；停止从 `previous_response_id` 派生缓存身份；并在工具转换中对可解析的 JSON 字符串载荷做规范化，以便前缀缓存稳定复用。

#### Codex Chat 流式 usage 恢复

Responses → Chat 转换现在会在请求为流式时注入 `stream_options.include_usage`（并入客户端提供的任何 `stream_options`），这样 Kimi、MiniMax 这类 OpenAI 兼容上游会重新吐出尾部的 usage 块。此前它们在 Codex Chat 路径上的流式 token / 成本 / 缓存统计都被记成了零。

#### Codex Chat 工具调用推理回填

Kimi / Moonshot、DeepSeek 这类思考模型会拒绝携带 `tool_calls` 但 `reasoning_content` 为空的 assistant 消息。当跨轮历史恢复未命中时（代理重启、`call_id` 含糊，或某轮上游没有推理），现在会在最后一遍补回一个占位 `reasoning_content`——真实的尾部推理仍会优先附上——这样请求不再因 `reasoning_content is missing in assistant tool call message` 而失败。

#### 受管账号 Claude 接管鉴权

受管账号供应商（GitHub Copilot / Codex OAuth）在接管 Claude live 配置时，现在会丢弃 token 环境变量键、只写入 `ANTHROPIC_API_KEY` 占位符，并带一个出站守卫拒绝把 `PROXY_MANAGED` 占位符发往上游。

#### 接管期间的 Claude Desktop profile 同步

代理接管时现在会同步 Claude Desktop 的 profile 数据，模型路由与 Claude Code 的三角色档位对齐，并修正了 Cowork egress profile（#3157、#3172，感谢 @MelorTang、@JGSphaela）。

#### 受管账号接管的模型字段

本地路由现在在受管账号上从目标供应商取接管模型字段，而不是携带陈旧的模型值。

#### DeepSeek Anthropic 工具思考历史

规范化了 DeepSeek Anthropic 兼容的工具思考历史，让后续轮次能够重放推理 / 工具调用上下文而不产生畸形消息（#3203，感谢 @Q3yp）。

#### Claude 兼容流中的空工具调用

修复了一个 Claude 兼容流式边角情况：空的 `tool_calls` 数组会重置块状态并破坏流式响应（#2915，感谢 @zhizhuowq）。

#### Claude Code 代理路径的 MiMo 推理

在 Claude Code 代理路径上新增 MiMo 的 `reasoning_content` 支持（#2990，感谢 @zhangyapu1）。

#### Gemini Native 工具调用鲁棒性

修复了长多轮会话中合成工具调用 ID 的 `functionResponse.name` 解析（422）与 `thought_signature` 重放（400）问题（#2814，感谢 @Tiancrimson）。

#### 会话日志 subagent token 计费

`collect_jsonl_files()` 现在会扫描此前被漏掉的 subagent JSONL 日志，使 subagent 的 token 用量被计入会话成本（仅会话日志模式）（#2821，感谢 @LaoYueHanNi）。

#### 用量看板 / 同步稳定性

修复了非 ASCII 模型名导致的 Codex 用量同步 panic、自定义用量脚本摘要，以及用量汇总后缺失实时刷新的问题（#3027、#3129，感谢 @in30mn1a、@hanhan3344）。

#### 智谱 Coding Plan 配额档位排序

当 5 小时桶利用率为 0% 时，智谱 API 会省略 `nextResetTime`；旧的 `i64::MAX` 哨兵会把这类条目排到最后，导致周窗口错误地占用五小时槽位。现在档位排序会让缺失的 `nextResetTime` 映射到五小时桶，使智谱 Coding Plan 的托盘与用量配额显示保持正确。

#### 技能按 key 安装

从 skills.sh 搜索结果安装时现在使用唯一 key 而不是目录名，使共享目录名的技能能安装到正确的那个（#2784，感谢 @zhaomoran）；同时修复了一处技能同步的复制回退（#2791，感谢 @rogerdigital）。

#### 用量价格输入精度

把价格输入步长降到 0.0001，使 DeepSeek 缓存读取这类不足一分的成本也能录入（#2793，关闭 #2503，感谢 @rogerdigital）。

#### Ghostty 干净窗口启动

Ghostty 现在打开单个干净窗口，而不是克隆已有标签页；其他终端则通过 `open -na` 打开新窗口（#2801，关闭 #2798，感谢 @luw2007）。

#### 工具版本与更新可靠性

版本探测不再掩盖跑不起来的安装；预发布工具在版本检查中被正确处理；批量更新逐工具执行；安装 / 更新按钮在预检期间保持锁定；锚定升级分支强制使用绝对路径；WSL 安装器路径在需要时使用原生 Unix 安装器。

#### Codex mise 检测

修复了 Codex 的 mise 环境检测（#2822，感谢 @iambinlin）。

#### Codex 归档会话

Codex 的归档会话现在会被纳入会话发现（#2861，感谢 @nanmen2）。

#### Codex Chat 空工具参数

在 Codex Chat 转换中，空的工具调用参数载荷会被强制为 `{}`，使上游与客户端收到合法 JSON。

#### Claude 供应商 deeplink 导入

通过 deeplink 导入 Claude 供应商时现在会保留自定义环境字段（#2928，感谢 @doutuifei）。

#### OMO 推荐模型

把 OMO 推荐模型与上游默认值同步，并改进了「填入推荐」的反馈。

#### 胜算云模型 ID 加前缀以正确路由

胜算云（ShengSuanYun）预设现在带上了上游网关要求的厂商前缀——`anthropic/…`、`google/…`、`openai/…`（如 `anthropic/claude-sonnet-4.6`、`google/gemini-3.1-pro-preview`）——覆盖 Claude Code、Claude Desktop、Codex、Gemini、OpenCode、OpenClaw 各预设，含 Claude Code 路由环境变量（`ANTHROPIC_MODEL` / `ANTHROPIC_DEFAULT_{HAIKU,SONNET,OPUS}_MODEL`），使它们解析到合法的上游模型而不是路由失败。

#### ClaudeAPI 重新启用模型测试

把 ClaudeAPI 预设（Claude Code 与 Claude Desktop）从 `third_party` 重新归类为 `aggregator`，使其模型测试按钮不再被第三方 Claude 门禁禁用；合作伙伴金星不受影响，因为它由 `isPartner` 而非 category 驱动。

#### 关于页版本检查

版本检查现在能处理预发布工具版本，不会再误判更新状态。

#### App 切换器文本裁切

移除了一个会裁切 App 切换器文本的固定宽度约束（#3161，感谢 @loocor）。

#### useEffect 竞态条件

为 `App.tsx` 的 effects 加了 active-flag 模式以防卸载时的监听器泄漏，并守卫了把 `undefined` 语言存进 localStorage 的情况（#2827，感谢 @Zylo206）。

### 移除

#### LionCC 赞助商与预设

跨各 README、供应商配置与 locale 移除了 LionCC 赞助商条目与 LionCCAPI 预设（图标资源保留）。

#### AICoding 合作伙伴条目

从 README 赞助商列表、供应商预设与 i18n 元数据中移除了 AICoding 合作伙伴。

#### Kimi For Coding 的 Codex 预设

从 Codex 预设目录中移除了 Kimi For Coding 预设。

#### CLI 卸载命令提示

从工具管理 UI 中去掉了生成的 CLI 卸载命令提示，同时保留冲突诊断的可见性。

### 文档

#### Codex Chat 供应商支持

在 changelog 与用户手册中记录了 Chat Completions 路由、供应商支持、推理自适应识别，以及本地路由指引。

#### 设置手册刷新

更新了设置文档，覆盖新的受管工具生命周期与 Hermes 安装器行为。

#### Claude Desktop 指南

新增了本地化的 Claude Desktop 指南页与截图，覆盖供应商设置、导入、模型映射，以及本地路由上下文。

#### 安装文档

更新了安装文档与 README，推荐官方 Homebrew cask，并跨各语言刷新了 v3.15.0 发布说明里关于山寨站点的警告措辞。

### ⚠️ 升级提醒

#### Codex 第三方供应商历史一次性迁移

升级后首次启动会对 Codex 历史执行一次性迁移：把第三方供应商归并到 `custom` 桶，并改写历史 JSONL 会话与 `state_5.sqlite` 线程表。原文件会备份到 `~/.cc-switch/backups/codex-history-provider-migration-v1/`。这一步是为了修复"切换供应商后过往会话消失"的问题——迁移后历史能正常恢复。

#### Codex 改动模型目录需重启

Codex 在启动时加载 `model_catalog_json`，因此在 CC Switch 里改动模型映射表后，需要**重启 Codex** 才能让新目录生效。

#### Chat 路由供应商的思考等级可能无效

对只暴露"思考开 / 关"开关的供应商（Kimi、GLM、Qwen、MiniMax、MiMo、SiliconFlow），在 Codex 里调节思考等级（`model_reasoning_effort` 的 low / medium / high）**不会有任何效果**——CC Switch 不会把不被支持的 effort 字段透传给它们。只有具备真实 effort 档位的供应商（DeepSeek、OpenRouter，以及 StepFun 仅 `step-3.5-flash-2603`）调节等级才真正生效。

#### 默认模型升级到 Opus 4.8 / GPT-5.5

默认 Claude Opus 模型线升级到 4.8，适用处的 GPT 默认升级到 5.5。如果你依赖某个固定的旧默认模型，升级后请检查相关预设 / 模板的模型字段是否符合预期。

### ⚠️ 风险提示

本版本在涉及反向代理类功能上沿用 v3.12.3 / v3.13.0 / v3.15.0 提出的风险提示。

**GitHub Copilot 反向代理**：使用 Copilot 的反代路径可能违反 GitHub / Microsoft 服务条款。详情见 [v3.12.3 release notes](/zh/changelog/3.12.3#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Codex 第三方供应商 Chat 路由**：通过 CC Switch 本地代理把 Codex 请求转换并转发到第三方供应商时，各供应商对计费、合规与数据留存的约束各不相同，请在使用前阅读目标供应商的服务条款。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，第三方供应商对计费、合规与数据留存的约束各不相同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示**自行承担所有风险**。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.16.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.16.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.16.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.16.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.16.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

> macOS 版本已通过 Apple 代码签名和公证，可直接安装使用。

#### Homebrew（macOS）

> 🎉 CC Switch 现已收录至 Homebrew 官方 cask 仓库，无需添加第三方 tap！

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

> Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：
>
> - `CC-Switch-v3.16.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
> - `CC-Switch-v3.16.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.15.0] - 2026-05-16

> Claude Desktop 升级为一等管理面板（含第三方供应商代理切换）、按角色的模型映射、反向代理大幅强化、Codex OAuth 实时模型发现、用量看板筛选驱动 Hero 卡

> [!WARNING]
>
> ## 唯一官方渠道声明（请务必阅读）
>
> CC Switch 是**完全免费、开源**的桌面应用，**不会向用户收取任何费用**。最近发现多个山寨网站冒用 CC Switch 名义诱导用户付费、收集账号信息，部分已造成实际经济损失。请仅通过下列官方渠道获取本软件：
>
> | 类别     | 唯一官方                                                                       |
> | -------- | ------------------------------------------------------------------------------ |
> | 官网     | **[ccswitch.io](https://ccswitch.io)**                                         |
> | 源码     | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | 下载     | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者     | **[@farion1231](https://github.com/farion1231)**                               |
> | 举报山寨 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **任何向你收费、要求充值、或索取登录凭据的"CC Switch"网站或客户端均为假冒**。如果你被诱导支付了费用，请立即停止操作并通过 GitHub Issues 反馈，让我们能尽快下线相关山寨站点。

### Claude Desktop 使用攻略

本版本最主打的能力是 **Claude Desktop 一等管理面板**。如果你已经在 Claude Code 里配置了很多供应商，建议先阅读这篇攻略：

**[使用 CC Switch，一键配置、管理和切换 Claude Desktop 供应商](/zh/docs?section=providers&item=claude-desktop)**

攻略覆盖从 Claude Code 一键导入已有供应商、添加 Claude Desktop 专属供应商、直连 / 模型映射两种模式、本地路由开关显示设置，到恢复 Claude Desktop 官方登录模式的完整流程。

### 概览

CC Switch v3.15.0 是 v3.14.x 之后的一次大版本更新，核心聚焦在**把 Claude Desktop 升级为一等管理面板**，并配套提供第三方供应商通过内置代理网关进行切换、按角色的模型映射（sonnet / opus / haiku）+ `supports1m` 长上下文标志、Copilot/Codex OAuth 供应商复用、重新设计的 Claude Code 导入流程、App 切换器对"Claude Code"和"Claude Desktop"的可视化区分，以及 44 个从 Claude Code 预设目录翻译而来的 Claude Desktop 预设。

围绕反向代理的可靠性，本版本进行了一次系统性硬化：P0–P3 多轮针对路由 / 生命周期 / 重试 / 故障转移 / 补正器的修补；非 Anthropic 后端启用 HTTPS 连接池复用以降低单请求延迟；Codex 与 OpenAI Responses 缓存命中率提升（`prompt_cache_key` 仅在有真实客户端会话标识时发送、对外请求体与 `tool_call` 参数 / `tool_result` 内容的 JSON key 规范化排序、`session_id` 串入用量记录器）；Anthropic ↔ OpenAI `tool_choice` 正确互转；Vertex AI 完整 URL 不再被截断；Gemini 改为从 URI 路径提取模型名；Local Routing 接管检测更精细；可监听 IPv6 地址。Codex OAuth 类 Claude 供应商不再依赖硬编码的模型列表，CC Switch 会按需从 ChatGPT 后端拉取实时模型列表。

Claude Code 的模型映射改为基于角色（`sonnet` / `opus` / `haiku`）+ 显示名，并引入 `supports1m` 布尔标志，替代旧版的 `[1M]` 后缀写法，把路由决策与原始模型 ID 解耦。用量看板新增**筛选驱动的 Hero 卡**，展示缓存归一化后的真实总 token 与缓存命中率，并跟随当前日期范围 / 供应商 / 模型筛选实时更新；配套修复了缓存成本语义错误以及每个请求都触发的定价警告噪声。在 OpenAI Responses API usage 解析路径上做了鲁棒化处理，让上游缺失或畸形的 `usage` 不再让 VSCode Claude Code 插件因 `null` 输出崩溃。

供应商生态进一步扩张：新增 BytePlus、火山 Agentplan、ClaudeAPI、ClaudeCN、RunAPI、RelaxyCode、PatewayAI、百度千帆 Coding Plan 合作伙伴预设；豆包 Seed 升级为合作伙伴预设；供应商卡片现在会显示"是否支持 Local Routing"的徽章。本版本还修复了大量 Codex 会话、OAuth、Claude Desktop 表单、Linux 段错误、终端 fallback 等场景下的细节问题，并完成了多项 GitHub Actions 依赖升级。

### 重点内容

- **Claude Desktop 成为一等管理面板**：通过内置代理网关提供第三方供应商切换、按角色的模型映射（sonnet / opus / haiku）+ `supports1m` 长上下文标志、Copilot/Codex OAuth 供应商复用、44 个从 Claude Code 预设目录翻译过来的预设。注意：20 个 Claude Desktop 预设默认从代理模式切到直连模式，升级后如依赖代理路由请验证连通性
- **反向代理大幅强化**：P0–P3 生命周期 / 重试 / 故障转移 / 补正器修补；非 Anthropic 后端 HTTPS 连接池复用；Codex/Responses 缓存命中率提升；Anthropic ↔ OpenAI `tool_choice` 正确映射；Vertex AI URL 完整保留；Gemini 路径式模型提取；接管检测细化；支持 IPv6 监听地址
- **供应商生态扩张**：新增 BytePlus、火山 Agentplan、ClaudeAPI、ClaudeCN、RunAPI、RelaxyCode、PatewayAI、百度千帆 Coding Plan 合作伙伴预设；豆包 Seed 升级合作伙伴；供应商卡片显示"路由代理支持"徽章
- **按角色的模型映射 + 1M 标志**：基于角色的 sonnet / opus / haiku 路由 + 显示名 + `supports1m` 标志，替代旧的 `[1M]` 后缀
- **Codex OAuth 实时模型发现**：ChatGPT Codex 类供应商按需从 ChatGPT 后端拉取实时模型列表
- **用量看板筛选驱动 Hero**：展示缓存归一化的真实总 token 和缓存命中率，跟随当前日期 / 供应商 / 模型筛选实时更新
- **DeepSeek 工具调用 + 零 usage 最终 delta**：DeepSeek 工具调用一并返回 `reasoning_content` (#2543, 感谢 @bling-yshs)；最终 `message_delta` 总是带 usage 块（即便全为 0），严格 Anthropic 客户端不再因 `null` 崩溃 (#2485, 感谢 @Myoontyee)
- **OpenAI Responses API usage 解析鲁棒化**：让上游缺失或畸形 usage 不再让 VSCode Claude Code 插件崩溃 (#2422, 感谢 @magucas)

### 新功能

#### Claude Desktop 第三方供应商代理切换

CC Switch 第一次把 **Claude Desktop** 作为一等受管面板对待，与 Claude Code / Codex / Gemini / OpenCode / OpenClaw / Hermes 并列。

- 新增 Claude Desktop 专属面板，通过 CC Switch 内置代理网关把第三方供应商代理给 Claude Desktop
- 为需要路由代理的供应商在卡片上呈现"是否支持 Local Routing"的徽章
- 按角色的模型路由映射，锁定到 `sonnet` / `opus` / `haiku`
- Copilot / Codex OAuth 供应商在 Claude Desktop 面板中可复用
- 重新设计的 Claude Code 设置导入流程
- App 切换器视觉区分"Claude Code"与"Claude Desktop"，应用可见性设置中使用"Claude Code"标签
- 44 个从 Claude Code 预设目录翻译过来的 Claude Desktop 供应商预设

#### 供应商卡片：路由代理支持徽章

Claude Code 与 Codex 面板中的供应商卡片新增"路由代理支持"徽章，方便一眼识别哪些供应商可以通过 Local Routing 提供服务。

#### Codex OAuth 实时模型列表

ChatGPT Codex 类供应商不再依赖硬编码的模型选择，CC Switch 会按需从 ChatGPT 后端拉取**实时模型列表**。

#### 按角色的模型映射 + 1M 标志

Claude Code 模型映射改为基于角色（`sonnet` / `opus` / `haiku`）+ 显示名，并引入 `supports1m` 布尔标志，替代旧版 `[1M]` 后缀，把路由决策与原始模型 ID 解耦。

#### 用量看板筛选驱动 Hero

用量看板的 Hero 摘要现在是筛选驱动的，跟随当前日期范围 / 供应商 / 模型筛选实时变化；展示**缓存归一化后的真实总 token**与缓存命中率，让 Hero 数字与下方明细列表对齐。

#### 供应商表单"先存上再说"

软化供应商表单的输入校验，把非阻塞性的输入问题改为"先存上再说"的提示，不会因为一个无伤大雅的字段问题阻止保存 (#2307, 感谢 @allenxln)。

#### Universal 供应商复制动作

为 universal 供应商在供应商列表中新增"复制"按钮 (#2416, 感谢 @hubutui)。

#### 持久化 Tauri 窗口状态

窗口位置和尺寸现在跨重启保留 (#2377, 感谢 @BillSaul)。

#### 托盘图标 hover 提示

系统托盘图标现在悬浮显示状态提示 (#2417, 感谢 @Coconut-Fish)。

#### Warp 终端会话启动

新增对 Warp 终端的支持，可在 Warp 中执行保存的会话 (#2466, 感谢 @tisonkun)。

#### DeepSeek 工具调用 `reasoning_content`

DeepSeek 工具调用响应现在同时返回 `reasoning_content` 和 `tool_calls`，调用方可以两者一并渲染 (#2543, 感谢 @bling-yshs)。

#### 百度千帆 Coding Plan（Claude Code）

新增百度千帆 Coding Plan 预设 (#2322, 感谢 @jimmyzhuu)。

#### Compshare Coding Plan 预设（跨应用）

Compshare Coding Plan 预设跨 claude / codex / hermes / openclaw 全应用就位。

#### 合作伙伴供应商预设

新增 **BytePlus**、**火山 Agentplan**、**ClaudeAPI**、**ClaudeCN**、**RunAPI**、**RelaxyCode**、**PatewayAI** 合作伙伴预设；**豆包 Seed** 升级合作伙伴预设（端点和链接刷新）。

#### 44 个 Claude Desktop 供应商预设

从 Claude Code 预设目录翻译 44 个供应商预设进入新的 Claude Desktop 面板。

### 变更

#### 20 个 Claude Desktop 预设默认切到直连模式

20 个 Claude Desktop 预设默认从代理模式切到直连模式，降低对不需要代理兼容垫片的用户的上手摩擦。如果你升级前依赖代理路由这些预设的连通性，请升级后验证。

#### Claude Desktop 操作约束

切换 Claude Desktop 供应商会写入 CC Switch 管理的 3P profile，**需要重启 Claude Desktop** 才能生效；代理模式的供应商在使用期间需要 CC Switch 的 Local Routing 保持运行。

#### Failover / Local Routing 联动校验

Failover 控件现在要求目标应用的 Local Routing 接管已启用才能开启；只关代理服务但仍有应用依赖接管状态的情况会被拦下，避免出现"代理关了但应用仍以为接管在跑"的不一致。

#### 用量统计语义变化

用量摘要现在报告**缓存归一化后的真实总 token**和**缓存命中率**。历史 token 与成本数字在数据去重 + 价格重算后**可能会有偏移**——新数字更准，但不会等于旧版给出的数字。

#### 供应商预设渲染顺序

预设列表现在按作者定义的数组顺序渲染，合作伙伴排前面，替代之前的隐式排序。

#### 模型映射提示文案简化

`modelMappingOffHint` 跨中 / 英 / 日重写为动作导向的简洁文案。

#### CC Switch 品牌官网统一到 ccswitch.io

应用内和 README 中所有"官网"引用都统一到 ccswitch.io 作为唯一官方网站；Release notes 模板也呈现 ccswitch.io。

#### 主题切换简化

移除主题切换时的圆形扩散动画，改为即时交叉淡入。

#### Claude Code App 切换器视觉区分

App 切换器视觉上区分"Claude Code"和"Claude Desktop"，应用可见性设置中使用"Claude Code"标签。

#### CI：Claude Review 升级到 Opus 4.7

Claude review GitHub Action 升级到 Opus 4.7；调整 prompt 降低 nitpick 噪声；新增 `@claude` 仅 review 的 Code Action；锁定 PR head SHA 用于 checkout；移除 `--max-turns 5` 限制。

#### GitHub Actions 依赖升级

- `actions/checkout` 4 → 6 (#2517)
- `pnpm/action-setup` 5 → 6 (#2518)
- `softprops/action-gh-release` 2 → 3 (#2519)
- `actions/stale` 9 → 10 (#2520)

#### DeepSeek 预设切到 V4

DeepSeek 预设现在出货 V4（flash / pro）+ 刷新定价种子。

#### Codex 1M 上下文开关在编辑表单隐藏

Codex 供应商编辑表单中不再呈现 1M 上下文开关，降低对当前 Codex 部署无实际效果的旋钮密度。

#### OpenClaudeCode 迁移到 MicuAPI 域名

OpenClaudeCode 预设迁移到 MicuAPI 域名；Micu API 链接刷新到 `micuapi.ai`。

#### CrazyRouter 端点切到 `cn` 子域

CrazyRouter 预设端点改用 `cn` 子域。

#### RelaxyCode 自定义图标

RelaxyCode 预设图标改用自定义 `relaxcode.png` 资源。

#### Kimi For Coding 文档 URL

Kimi For Coding 网站 URL 更新到 `/code/docs/` 路径。

#### SiliconFlow 国际站显示 USD

SiliconFlow 国际站的余额显示正确为 USD（之前错显 CNY）。

### 修复

#### OpenAI Responses API usage 解析鲁棒化

强化 `build_anthropic_usage_from_responses()` 与 Responses → Anthropic SSE 翻译器，让上游缺失或畸形的 `usage` 不再在 `message_delta` 中产出 `"usage": null`。这解决了严格 Anthropic 客户端（典型如 VSCode Claude Code 插件）在某些供应商（Codex OAuth、DashScope 的 `compatible-mode/v1/responses` 端点）下崩在 `Cannot read properties of null (reading 'output_tokens')` 的问题。增加 OpenAI 字段名回退（`prompt_tokens` / `completion_tokens`）、null / 空 / 部分对象处理、即使 input/output tokens 缺失也保留缓存 token 字段 (#2422, 感谢 @magucas)。

#### 代理可靠性补丁（P0–P3）

跨 request-forwarder 路径多轮路由 / 生命周期 / 重试 / 补正器修补；抽取共享的 `handle_rectifier_retry_failure` helper 与 `auth_header_value` helper。

#### 代理：非 Anthropic 后端 HTTPS 连接池复用

非 Anthropic 后端复用池化的 HTTPS 连接，不再每个请求开新 TLS session，显著降低单请求延迟。

#### 代理：转发客户端真实 HTTP 方法

不再硬编码 `POST`，按客户端实际的 HTTP 方法转发；上游的非 POST 端点（如 GET `/v1/models`）现在能正常工作。

#### 代理：每次尝试计数器 + `max_retries` 接线

客户端请求计数器移出每次尝试的循环；`AppProxyConfig.max_retries` 现在正确接到请求转发器。

#### 代理：故障转移判定细化

请求转发器中重试 / 不可重试错误的分类更准确。

#### 代理：接管检测细化

接管检测更紧；关接管时走 fallback 恢复，避免遗留状态把供应商卡住。

#### 代理：Anthropic ↔ OpenAI `tool_choice` 互转

格式转换时把 Anthropic 的 `tool_choice` 正确映射到 OpenAI Chat 的嵌套形式。

#### 代理：Gemini 请求模型从 URI 路径提取

Gemini 请求模型从 URI 路径提取（不再从 body 取），转换后的流量上报正确的模型名。

#### 代理：认证 header 错误处理

`get_auth_headers` 现在返回 `Result`，凭据有问题时不再 panic。

#### 代理：IPv6 监听地址校验

代理面板现在接受 IPv6 监听地址。

#### 代理：Codex / Responses 缓存命中率提升

通过稳定缓存键派生提高 Codex 与 OpenAI Responses 请求的缓存命中率；只在客户端确实带了会话标识时才发 `prompt_cache_key`，避免不相关对话被坍缩到同一个 key 上；对外请求体与 `tool_call` 参数 / `tool_result` 内容里的 JSON key 做规范化排序以便前缀缓存能字节级匹配；把 `session_id` 串到 usage 日志记录器做请求关联。

#### 代理：JSON Schema 下划线字段保留

私参过滤现在保留 JSON Schema name map（`properties`、`patternProperties`、`definitions`、`$defs`）内的下划线前缀字段名，用户自定义 schema key（如 `_id`、`_meta`）能正常穿过过滤。

#### 代理：Read 工具空白页剔除

从 `Read` 工具输入中剔除空白页，避免供应商拒绝请求 (#2472, 感谢 @Kwensiu)。

#### 代理：单请求热路径瘦身

缩减每个请求的热路径开销和数据库等待时间。

#### 代理：接管下展示真实供应商模型名

接管运行时，Claude Code 菜单现在暴露真实供应商模型名，不是陈旧的 alias。

#### 代理：最终 `message_delta` 总是带 usage

最终 `message_delta` 事件现在总是包含 usage 块（即使全为 0），严格 Anthropic 客户端不再因为 `null` 崩溃 (#2485, 感谢 @Myoontyee)。

#### 代理：流式 `message_delta` 去重

对某些上游会发两次的 `message_delta` 事件做去重 (#2366, 感谢 @codeasier)。

#### 代理：工具调用路径的 `reasoning_content` 保留

工具调用路径转换时正确保留 scoped `reasoning_content` 字段；Kimi / Moonshot 的 OpenAI Chat 兼容路径保留该字段，通用 OpenAI 兼容请求保持不带 (#2367, 感谢 @codeasier)。

#### 代理：Vertex AI 完整 URL 保留

Vertex AI 的完整 URL 在代理转发时不再被截断 (#2415, 感谢 @xpfo-go)。

#### 代理：剥离 system content 开头的计费 header

某些上游会在 system message 开头插一段计费 header 内容，现在被剥离 (#2350)。

#### 代理：Claude 鉴权策略从 `ANTHROPIC_*` 环境变量名派生

不再依赖不透明的启发式，鉴权策略从实际的 `ANTHROPIC_*` 环境变量名派生。

#### 第三方 Claude 供应商：禁用模型测试

对那些不一致实现 `/v1/models` 的第三方 Claude 网关，关闭模型探测。

#### Model-Fetch：Anthropic 兼容子路径供应商的 `/models`

`/models` 发现现在对 Anthropic 兼容的子路径供应商生效。

#### Copilot：Claude 模型 ID 对比实时 `/models`

Copilot 后端的供应商现在用实时 `/models` 列表来比对 Claude 模型 ID，避免陈旧 ID 不一致。

#### Codex：会话标题不再吸入 `environment_context`

Codex 会话标题提取不再把 `environment_context` 的噪声拉进来 (#2439, 感谢 @eclipsehx)。

#### Codex：隐藏 subagent 会话

Codex subagent 会话从主会话列表隐藏 (#2445, 感谢 @LanternCX)。

#### Codex 启动期 live import 去重

修复 Codex 启动期 live import 路径里的重复导入 bug (#2590, 感谢 @DhruvShankpal)。

#### Codex 供应商切换不再扰动历史

切换激活 Codex 供应商不再改动现有会话历史 (#2349, 感谢 @SaladDay)。

#### Codex 用量日志措辞修正

修正一条 Codex 会话用量的误导性日志 (#2473, 感谢 @tisonkun)。

#### Claude：`max` effort 通过 env 持久化

`max` effort 现在能跨重启正确通过 env 变量持久化 (#2493, 感谢 @makoMakoGo)。

#### Claude Desktop：模型路由不再要求 `[1M]` 后缀

路由匹配不再要求遗留的 `[1M]` 后缀。

#### Claude Desktop：供应商表单输入失焦

修复 Claude Desktop 供应商表单中输入框编辑时丢失焦点的问题。

#### Claude Desktop：假的"代理停止"状态提示

移除代理主动停止时假触发的提示。

#### Claude Desktop：空工具栏胶囊隐藏

当 Claude Desktop 是激活应用时，空的工具栏胶囊会被隐藏。

#### UI：Monitor 徽章图标居中

在 App 切换器里居中 Monitor 徽章图标。

#### Linux：选择主题触发 segfault

防止在 Linux 上选择主题触发 segfault (#2502, 感谢 @definfo)。

#### 终端：冷启动时 iTerm fallback

防止冷启动时把不存在的 iTerm 选为 fallback (#2448, 感谢 @hulkbig)。

#### 配置：JSON key 字母序排序

配置写入现在按字母序排 JSON key，输出确定 (#2469, 感谢 @fuleinist)。

#### "导入已有"无副作用化

"导入已有"操作改为无副作用 (#2429, 感谢 @xwil1)。

#### Coding Plan：智谱周窗口按重置时间命名

修正智谱周窗口的等级名以匹配实际重置时间 (#2420, 感谢 @TuYv)。

#### DashScope：usage 解析鲁棒化

强化 DashScope usage 解析，畸形 payload 不会再让 VSCode Claude Code 插件崩 (#2425, 感谢 @magucas)。

#### 用量：代理和会话日志去重

跨代理和会话日志两个来源的用量记录去重。

#### 用量：缓存成本语义 + 定价警告风暴

修正缓存成本语义，并消除每个请求都触发的噪声定价警告。

#### CI：前端格式化 + Linux clippy 恢复

恢复前端格式化与 Linux clippy 在 CI 中的运行。

#### 代理测试 helper clippy 警告

修复代理测试 helper 中的一个 clippy 警告。

### 移除

#### Hermes Agent 用量追踪集成

移除原本计划在本周期上线的 Hermes Agent 用量追踪集成——上游行为变化让维护这个集成变得不切实际。该集成**从未在任何已发布版本中启用**；开发过程中发现的"零成本渲染" bug 在回滚集成前已经修复。

#### 主题切换圆形扩散动画

移除主题切换时的圆形扩散动画——在性能较弱的合成器上会卡顿，视觉收益有限。

#### DDSHub 合作伙伴整合

移除 DDSHub 作为合作伙伴预设，并删除各 README 中的交叉链接段落。

### 文档

#### README 赞助商刷新（中 / 英 / 日）

新增 BytePlus、ClaudeCN、RunAPI、PatewayAI 赞助商条目；交叉链接 BytePlus 与火山条目；刷新 CrazyRouter 的 $2 额度领取流程、Compshare 描述、Right Code 描述、其他赞助商的 logo 与列表项；把 LionCC logo 抹平到白底；中文 README 的赞助商 logo 切到火山图；在 README 副标题中加入 Hermes Agent。

#### Release notes 模板

Release notes 模板中呈现 `ccswitch.io`。

#### 品牌官网

在各 README 与应用内引用中把 `ccswitch.io` 文档化为唯一官方网站。

### ⚠️ 升级提醒

#### 20 个 Claude Desktop 预设默认切到直连模式

这 20 个预设之前默认通过代理路由，现在默认直连。如果你升级前正好用着其中某个、又依赖代理路由的连通性（比如代理里有特殊补正器或转换层），请验证一下连通性；如有需要，可在 CC Switch 面板里手动切回代理模式。

#### Claude Desktop 操作约束

切换 Claude Desktop 供应商需要**重启 Claude Desktop** 才能生效；代理模式的供应商在使用期间需要 CC Switch 的 Local Routing 保持运行——退出 CC Switch 或停止 Local Routing 会让代理模式的 Claude Desktop 供应商断流。

#### Failover 需要接管启用

启用 Failover 前请先确认目标应用的 Local Routing 接管已开启，否则 Failover 控件会拒绝启动；想关代理服务但仍有应用依赖接管的情况会被拦下，需要先在应用层关掉接管再停代理。

#### 用量统计数字可能与历史不一致

用量摘要现在用缓存归一化的真实总 token + 缓存命中率。历史 token 与成本数字在数据去重 + 价格重算后**可能会有偏移**——新数字更准，但不会等于旧版给出的数字。

### ⚠️ 风险提示

本版本在涉及反向代理类功能上沿用 v3.12.3 / v3.13.0 提出的风险提示。

**GitHub Copilot 反向代理**：使用 Copilot 的反代路径可能违反 GitHub / Microsoft 服务条款。详情见 [v3.12.3 release notes](/zh/changelog/3.12.3#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

**Claude Desktop 第三方供应商代理切换**：通过 CC Switch 内置代理网关把 Claude Desktop 的请求转到第三方供应商时，第三方供应商对计费、合规与数据留存的约束各不相同，请在使用前阅读目标供应商的服务条款。

用户启用上述功能即表示**自行承担所有风险**。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64 / ARM64                         |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.15.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.15.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.15.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.15.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.15.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

> macOS 版本已通过 Apple 代码签名和公证，可直接安装使用。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

> Linux 资产同时提供 **x86_64** 和 **ARM64**（`aarch64`）两种架构。资产文件名中包含架构标识，请按你机器的 `uname -m` 输出选择对应版本：
>
> - `CC-Switch-v3.15.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
> - `CC-Switch-v3.15.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.14.1] - 2026-04-23

> 托盘用量可见化、Codex OAuth 多项稳定性修复、Skills 导入/安装可靠性提升、Hermes 配置健康扫描器移除

### 概览

CC Switch v3.14.1 是 v3.14.0 之后的一次补丁版本，围绕 **Codex OAuth 反代稳定性**、**托盘用量可见化**、**Skills 导入 / 安装可靠性**、**Gemini 会话恢复路径**，以及**简化 Hermes 配置健康处理**展开。

系统托盘第一次把当前 Claude / Codex / Gemini 供应商的**缓存用量**直接呈现在子菜单里——包含订阅额度摘要和用量脚本摘要，并用颜色标记利用率；针对 Kimi / 智谱 / MiniMax 这类中国编码套餐供应商，托盘还会额外渲染 `🟢 h12% w80%` 风格的 **5 小时 + 周窗口**双窗口排版，语义与官方订阅徽章完全一致（取更紧的那个驱动 emoji）。创建 Claude 供应商时，如果 `ANTHROPIC_BASE_URL` 命中已知的编码套餐 host，会自动注入 `meta.usage_script`，托盘可以不打开 Usage Script 模态框就直接点亮。

Codex OAuth 侧修复了多项反代稳定性问题：使用客户端自带的 session ID 作为 `prompt_cache_key` 和 Codex session 头，避免生成 UUID 造成缓存抖动，显著提高缓存命中率；非流式 Anthropic 客户端在 ChatGPT Codex 上游强制 OpenAI Responses SSE 时也能正确拿到 JSON 响应；Stream Check 现在会以和生产一致的 `store: false`、encrypted reasoning include 以及供应商 FAST 模式构造探测请求，避免出现"检测失败但实际能用"的错位。配合新增的 **FAST 模式显式开关**，让用户可以在 Codex OAuth 型 Claude 供应商上按需发 `service_tier="priority"`，在延迟和 ChatGPT 配额消耗之间自己选。

另外，移除了 CC Switch 内置的 **Hermes 配置健康扫描器**及其警告横幅（以及对应的 `scan_hermes_config_health` 命令、`HermesHealthWarning` 类型和 `HermesWriteOutcome.warnings` 载荷），把 Hermes 面板聚焦回当前供应商展示、默认切换、Memory 编辑和启动 Hermes Web UI，深度配置健康度由 Hermes 自己负责。

### 重点内容

- **托盘用量可见化**：Claude / Codex / Gemini 托盘子菜单展示当前供应商缓存用量，含订阅与脚本摘要及颜色标记；刷新带节流、仅针对可见应用、并回写到 React Query (#2184, 感谢 @TuYv)
- **托盘编码套餐用量（Kimi / 智谱 / MiniMax）**：托盘渲染 5 小时 + 周窗口双窗口用量，沿用 `🟢 h12% w80%` 排版；命中已知 host 的 Claude 供应商自动注入 `meta.usage_script`
- **Codex OAuth FAST 模式**：为 Codex OAuth 型 Claude 供应商新增显式 FAST 开关，开启后转换后的 Responses 请求发 `service_tier="priority"`，默认关闭 (#2210, 感谢 @JesusDR01)
- **Codex OAuth 稳定性**：修复反代缓存路由 (#2218, 感谢 @majiayu000)、Responses SSE 聚合 (#2235, 感谢 @xpfo-go)、Stream Check 与生产一致性 (#2210, 感谢 @JesusDR01)
- **Hermes 配置健康扫描器移除**：把 Hermes 面板聚焦回供应商管理、Memory 编辑和 Web UI 启动，不再重复承担深度配置健康判断
- **Skills 导入 / 安装可靠性**：导入过程中禁用操作按钮、结果按 ID 去重 (#2211, 感谢 @TuYv)；一键配置基于最新表单状态 (#2249, 感谢 @Coconut-Fish)；根级 `SKILL.md` 仓库安装稳定 (#2231, 感谢 @santugege)
- **Gemini 会话恢复路径**：扫描会话时读取 `.project_root` 元数据，把原始项目目录带回恢复流程 (#2240, 感谢 @tisonkun)
- **Session / 设置布局打磨**：滚动区域视口加宽度约束修复横向溢出，应用底部和设置页底部间距更紧凑 (#2201, 感谢 @Coconut-Fish)

### 新功能

#### 托盘用量可见化

- 系统托盘子菜单新增当前 Claude / Codex / Gemini 供应商的**缓存用量**展示 (#2184, 感谢 @TuYv)
- 包含订阅额度摘要和用量脚本摘要，并用颜色标记利用率
- 托盘触发的刷新**带节流**、**只覆盖可见应用**，并同步回 React Query，主窗口和托盘共享同一份用量数据

#### 托盘编码套餐用量（Kimi / 智谱 / MiniMax）

- 托盘为中国编码套餐供应商渲染 **5 小时 + 周窗口**双窗口用量
- 使用与官方订阅徽章一致的 `🟢 h12% w80%` 两窗口排版，取更紧的那个利用率驱动 emoji 颜色
- 创建 Claude 供应商时，如果 `ANTHROPIC_BASE_URL` 匹配已知编码套餐 host，会**自动注入** `meta.usage_script`，托盘不打开 Usage Script 模态框也能直接点亮
- 更新时会**保留已有** `usage_script` 值，不覆盖用户自定义

#### Codex OAuth FAST 模式

- 为 Codex OAuth 型 Claude 供应商新增显式 FAST 模式开关 (#2210, 感谢 @JesusDR01)
- 开启时，转换后的 Responses 请求会发 `service_tier="priority"` 以降低延迟
- 默认关闭，避免意外增加 ChatGPT 配额消耗

### 变更

#### Session 与设置布局打磨

- 滚动区域视口加上宽度约束，修复横向溢出 (#2201, 感谢 @Coconut-Fish)
- 应用底部和设置页底部间距更紧凑，让长 Session / 设置视图看起来更干净

### 移除

#### Hermes 配置健康扫描器

- 移除应用内的 Hermes 配置健康扫描器和警告横幅
- 移除 `scan_hermes_config_health` 命令、`HermesHealthWarning` 类型以及 `HermesWriteOutcome.warnings` 载荷
- CC Switch 的 Hermes 面板回归核心职责：当前供应商展示、切换默认供应商、Memory 编辑、以及启动 Hermes Web UI 处理深度配置

### 修复

#### Codex OAuth 缓存路由

- 使用客户端自带的 session ID 作为 `prompt_cache_key` 和 Codex session 头，保留显式缓存 key (#2218, 感谢 @majiayu000)
- 停止生成 UUID 导致的缓存抖动，让 ChatGPT Codex 反代的缓存身份更稳定

#### Codex OAuth Responses SSE 聚合

- ChatGPT Codex 上游强制 OpenAI Responses SSE 时，非流式 Anthropic 客户端也能正确拿到 JSON (#2235, 感谢 @xpfo-go)
- CC Switch 会在非流式转换之前先聚合上游 SSE 事件

#### Codex OAuth Stream Check 对齐

- Stream Check 构造的 Codex OAuth 测试请求现在与生产代理一致，使用相同的 `store: false`、加密 reasoning include 和供应商 FAST 模式设置 (#2210, 感谢 @JesusDR01)
- 避免"检测失败但实际能用"的错位

#### Codex 模型提取

- 读取 Codex 配置的 `model` 字段时，改用 TOML 解析替代首行正则匹配 (#2227, 感谢 @nmsn)
- 多行 TOML 也能正确处理

#### 模型快速填入 / 一键配置

- 模型快速填入现在基于**最新的**供应商表单配置应用 (#2249, 感谢 @Coconut-Fish)
- 修复陈旧表单状态导致一键配置失败的问题

#### Skills 导入去重

- Skills 导入对话框在导入进行时禁用所有操作按钮 (#2211, 感谢 @TuYv)
- 已安装 Skills 的缓存按 ID 去重，避免双击造成重复的已安装条目 (#2139)

#### 根级 Skill 仓库

- Skill 的安装与更新流程现在能一致地识别三种源路径：直接嵌套路径、按 install-name 递归搜索、以及仓库根的 `SKILL.md` 源 (#2231, 感谢 @santugege)

#### Gemini 会话恢复路径

- Gemini 会话扫描时读取 `.project_root` 元数据 (#2240, 感谢 @tisonkun)
- 恢复流程可以在可用时把原始项目目录传回

#### 供应商名悬浮提示

- 供应商图标在 inline SVG、图像 URL、以及首字母回退渲染路径下都会在 hover 时展示供应商名称 (#2237, 感谢 @tisonkun)

### 说明与注意事项

- **Hermes 健康扫描器已移除**：如果你依赖 CC Switch 提示 Hermes YAML 的深度配置问题，请改为通过工具栏的"启动 Hermes Web UI"按钮在 Hermes 原生面板里查看。日常供应商管理、切换、Memory 编辑、MCP 与 Skills 同步仍然由 CC Switch 负责。
- **Codex OAuth FAST 模式默认关闭**：只有在你接受可能增加 ChatGPT 配额消耗换取更低延迟时，才需要打开。
- **托盘缓存用量**：刷新带节流，只覆盖当前显示的应用，避免无必要的上游 API 调用；数据会回写到 React Query，因此主窗口和托盘看到的值一致。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.14.1-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.14.1-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.14.1-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.14.1-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.14.1-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

> macOS 版本已通过 Apple 代码签名和公证，可直接安装使用。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.14.0] - 2026-04-21

> Hermes Agent 成为第 6 个受管应用、Claude Opus 4.7 全面接入、Gemini Native API 代理、Local Routing 统一重命名、应用级窗口控件

### 概览

CC Switch v3.14.0 是一次大版本更新，核心焦点是把 **Hermes Agent 作为第 6 个一等受管应用**接入 CC Switch，并把 **Claude Opus 4.7** 铺设到全部聚合器与 Bedrock 预设矩阵。Hermes 支持覆盖数据库 v9 → v10 迁移、完整的 Rust 命令面、基于 YAML 的 `~/.hermes/config.yaml` 读写（含原子备份）、MCP 同步、Skills 同步、SQLite + JSONL 会话管理，以及专属的前端面板和 Memory 编辑面板；与 Hermes Agent 0.10.0 schema 对齐的四种协议（`chat_completions`、`anthropic_messages`、`codex_responses`、`bedrock_converse`）全部可选。用户自行维护的 `providers:` dict 条目以只读卡片形式呈现，深度 YAML 配置则直接委托给 Hermes Web UI。

除了 Hermes，本次还新增了 **Gemini Native API 代理**（`api_format = "gemini_native"`），让代理可以把请求直接转发到 Google 的 `generateContent` 端点，完整支持流式、schema 转换和 shadow 请求；把老的 "Local Proxy Takeover" 在三语 UI / README / 文档中统一重命名为 **Local Routing**；新增 **应用级窗口控件**，在 Linux Wayland 等合成器绘制按钮失灵的场景下可选让 CC Switch 自绘最小化 / 最大化 / 关闭按钮；并在本版本发布前额外合入了从工具栏直接启动 `hermes dashboard`、LemonData 全应用预设、DDSHub Codex 端点以及若干 Hermes 健康检查与 Usage 模态框的修复。

会话侧通过 `@tanstack/react-virtual` **虚拟化会话列表**，让上千条记录的长会话也能流畅滚动，长消息默认折叠；Usage 面板新增**日期范围选择器**（今日 / 1d / 7d / 14d / 30d + 自定义日期时间）和翻页输入；**Stream Check 错误分类**以彩色 toast 呈现，默认探测模型重新梳理，"模型不存在"响应被单独识别；并新增在 Local Routing 激活时**阻止切换到官方供应商**的保护，以免官方流量被引入本地代理造成账号风险。Pricing 数据库 v8 → v9 重新种入约 50 个新模型条目（包括 Claude 4.7、Opus 4.7 Adaptive Thinking、Grok 4、Qwen 3.5/3.6、MiniMax M2.5/M2.7、Doubao Seed 2.0 系列、GLM-5/5.1 等），并修正了多项陈旧价格。

### 重点内容

- **Hermes Agent 支持（第 6 个受管应用）**：数据库 v9 → v10 迁移、完整 Rust 命令面、YAML 读写带原子备份、MCP 同步、Skills 同步、SQLite + JSONL 会话管理、专属前端面板、四种 API 协议（`chat_completions` / `anthropic_messages` / `codex_responses` / `bedrock_converse`）
- **Claude Opus 4.7 全面接入**：自适应思维白名单、按百万 token 定价种子、Bedrock SKU（`anthropic.claude-opus-4-7` / `global.anthropic.claude-opus-4-7`，丢弃老 `-v1` 后缀），全部聚合器 / Bedrock 预设升级为默认 Opus 模型
- **Claude `max` 推理力度**：推理下拉从 `high` 升级到 `max`
- **Gemini Native API 代理**：新增 `api_format = "gemini_native"`，代理可直达 Google `generateContent`，完整流式 / schema 转换 / shadow 请求
- **GitHub Copilot 企业版**：为 Copilot 型 Claude 供应商新增 GHES 认证与端点配置
- **Copilot 次数消耗深度优化**：转发前主动剥离 thinking 块、`tool_result` 消息归类修正、subagent 检测、`x-interaction-id` 合并计费、orphan `tool_result` 清理、默认启用 warmup 降级 —— 系统性降低 premium 交互消耗
- **会话列表虚拟化**：长会话流畅滚动，长消息默认折叠降低文字布局成本
- **Codex / OpenClaw 会话标题提取**：自动抽取有意义标题，两行显示，剥离 OpenClaw `message_id` 尾噪声
- **Usage 日期范围选择器**：Today / 1d / 7d / 14d / 30d 预设 + 自定义日期时间日历；分页列表支持页码跳转输入
- **Stream Check 错误分类**：错误按类别分色 toast；默认探测模型刷新；单独识别 "model not found"
- **Local Routing 激活时阻止官方供应商切换**：官方流量走本地代理有账号暂停风险，强制拦截并 toast 警告
- **Pricing 数据库刷新（v8 → v9）**：新增 ~50 条模型条目并修正陈旧价格
- **应用级窗口控件**：可选让 CC Switch 自绘 min/max/close，显著改善 Linux Wayland 体验
- **Hermes 接入统一 Skills 管理**：Skills 安装 / 启用 / 过滤现覆盖 Hermes
- **Hermes / OpenClaw 配置目录自定义**：在设置里指定 `~/.hermes/config.yaml` 或 `openclaw.json` 的自定义位置
- **从工具栏启动 Hermes Dashboard**：Web UI 探测失败时，点击可在用户首选终端中启动 `hermes dashboard`
- **新合作伙伴预设**：LemonData 覆盖全部 6 个应用；DDSHub 新增 Codex 端点；StepFun Step Plan

### 新功能

#### Hermes Agent 支持（第 6 个受管应用）

CC Switch 首次支持 Hermes Agent 作为一等受管应用，与 Claude / Codex / Gemini / OpenCode / OpenClaw 并列。

- **数据库迁移 v9 → v10**：为 `mcp_servers` 和 `skills` 表新增 `enabled_hermes` 列（`DEFAULT 0` 自动迁移，无数据丢失）
- **YAML 配置读写**：`~/.hermes/config.yaml` 读写带原子备份；`tests/hermes_roundtrip.rs` 守护不损坏不相关键和 OAuth MCP `auth` 块
- **四种 API 协议**：与 Hermes Agent 0.10.0 对齐的 `chat_completions` / `anthropic_messages` / `codex_responses` / `bedrock_converse`；新 deeplink 默认为 `chat_completions`
- **用户 `providers:` dict 只读呈现**：用户在 YAML 里手写的 providers 条目在 CC Switch 中以只读卡片展示，深度配置跳转到 Hermes Web UI
- **累加式切换**：与 Claude / Codex 的"覆盖式"切换不同，Hermes 所有供应商共存于同一 YAML

#### Hermes Memory 面板

- 新增 Memory 面板直接编辑 `MEMORY.md` / `USER.md`，带启用开关、字符数限制和保存流
- 替换 Hermes 的 Prompts 入口

#### Hermes 供应商预设（约 50 个）

- 覆盖 Nous Research、胜算云、OpenRouter、DeepSeek、Together AI、StepFun、智谱 GLM、百炼、Kimi、MiniMax、豆包、百灵、魔搭、KAT-Coder、PackyCode、Cubence、AIGoCode、RightCode、AICodeMirror、AICoding、CrazyRouter、SSSAiCode、Micu、CTok.ai、DDSHub、E-FlowCode、LionCCAPI、PIPELLM、Compshare、SiliconFlow、AiHubMix、DMXAPI、TheRouter、Novita、Nvidia、小米 MiMo

#### 从工具栏启动 Hermes Dashboard

- Hermes Web UI 探测失败时，工具栏按钮改为弹出确认框，提供在用户首选终端里运行 `hermes dashboard`
- 通过临时 bash / batch 脚本启动，`hermes dashboard` 就绪后自动打开浏览器，无需轮询
- Memory 面板和 Health banner 保留原有 toast 行为
- 顺便修正了离线 toast 里过时的 `hermes web` 提示（正确命令是 `hermes dashboard`）
- Linux 终端探测改为先 `which` 后 stat，提升兼容性

#### Claude Opus 4.7 支持

- 新增 Claude Opus 4.7 及其自适应思维白名单、按百万 token 定价种子、Bedrock SKU（`anthropic.claude-opus-4-7` / `global.anthropic.claude-opus-4-7`，丢弃老 `-v1` 后缀）
- 全部聚合器 / Bedrock 预设升级为默认 Opus 模型

#### Claude `max` 推理力度

- Claude 推理下拉从 `high` 升级到 `max`，解锁更强的思考容量

#### Gemini Native API 代理

- 新增 `api_format = "gemini_native"`，代理可直接转发到 Google `generateContent` API (#1918, 感谢 @yovinchen)
- 完整支持流式、schema 转换、shadow 请求
- 在 proxy providers 模块下新增 `gemini_url.rs`、`gemini_schema.rs`、`gemini_shadow.rs`、`streaming_gemini.rs`、`transform_gemini.rs`

#### GitHub Copilot 企业版（GHES）

- 为 Copilot 型 Claude 供应商新增 GHES 认证与端点配置 (#2175, 感谢 @hotelbe)

#### 会话列表虚拟化

- 通过 `@tanstack/react-virtual` 虚拟化会话列表，上千条记录流畅滚动
- 长会话消息默认折叠，减少文字布局开销

#### Codex / OpenClaw 会话标题提取

- Codex 和 OpenClaw 会话自动抽取有意义的标题，两行显示
- 剥离 OpenClaw `message_id` 后缀噪声

#### Usage 日期范围选择器

- Usage 面板新增日期范围选择器，预设 Tab（Today / 1d / 7d / 14d / 30d）+ 自定义日期 + 时间日历 (#2002, 感谢 @yovinchen)
- 分页列表新增页码跳转输入

#### 模型映射快速填入

- 供应商表单的模型映射字段旁新增快速填入按钮，加快编辑 (#2179, 感谢 @lispking)

#### Stream Check 错误分类

- 按类别为 Stream Check 错误上色并以 toast 呈现
- 刷新所有厂商默认探测模型到当前主力机型
- 对 "model not found" 响应做单独识别

#### Local Routing 激活时阻止官方供应商切换

- 在 Local Routing 激活状态下，切换到官方供应商会被强制拦截并弹出警告 toast
- 原因：官方 API 流量经由本地代理存在账号暂停风险

#### Pricing 数据库刷新（v8 → v9）

- 迁移时重新种入定价表
- 新增约 50 条模型条目，覆盖 Claude 4.7、Opus 4.7 Adaptive Thinking、Grok 4、Qwen 3.5/3.6、MiniMax M2.5/M2.7、Doubao Seed 2.0 系列、GLM-5/5.1
- 修正 DeepSeek、Kimi K2.5 等陈旧价格

#### 应用级窗口控件

- 新增可选设置，让 CC Switch 自绘最小化 / 切换最大化 / 关闭按钮，代替系统装饰 (#1119, 感谢 @git1677967754)
- 在合成器按钮可能失灵的 Linux Wayland 上显著改善体验

#### Hermes 接入统一 Skills 管理

- 统一的 Skills 界面新增 Hermes
- Skills 安装 / 启用 / 过滤现覆盖 Hermes，与 Claude / Codex / Gemini / OpenCode / OpenClaw 并列

#### OpenClaw 配置目录自定义

- 新增设置项，允许把 CC Switch 指向自定义的 `openclaw.json` 位置 (#1518, 感谢 @mrFranklin)

#### Hermes 配置目录自定义

- 新增设置项，允许把 CC Switch 指向自定义的 `~/.hermes/config.yaml` 位置，底层通过数据驱动 dispatch

#### StepFun Step Plan 预设

- 新增 StepFun Step Plan（EN / ZH）供应商预设 (#2155, 感谢 @hengm3467)

#### New API 用量脚本模板

- 为 New API 用量脚本模板新增 User-Agent 头，提升上游兼容性

#### LemonData 全应用预设

- LemonData 作为第三方合作伙伴预设覆盖 Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes 全部 6 个应用
- 含图标资源和 zh / en / ja 三语合作伙伴推广文案
- Claude 预设使用 `ANTHROPIC_API_KEY` 认证，OpenAI 兼容应用目标为 `gpt-5.4`

#### DDSHub Codex 预设

- 新增 DDSHub 的 Codex 兼容端点（与 Claude 服务同 host）
- base URL 省略 `/v1` 后缀，由网关自动路由 OpenAI SDK 路径

### 变更

#### "Local Proxy Takeover" → "Local Routing"

- 三语 UI 文案、README、文档中全部统一重命名
- 功能行为保持不变

#### Hermes `Auto` api_mode 移除

- 用户必须显式选择协议；新 deeplink 默认为 `chat_completions`
- 消除了基于 URL 的启发式识别带来的意外

#### Hermes 供应商表单

- 新增 API mode 下拉和按供应商的模型编辑器
- 切换激活供应商时，把按供应商的模型绑定到顶层 `model:`

#### Hermes 深度配置委托

- 深度 YAML 配置不再在 CC Switch 表单里重复，直接通过"启动 Hermes Web UI"按钮交给 Web UI

#### Hermes 工具栏布局

- Web UI 按钮图标从 `ExternalLink` 换成 `LayoutDashboard` —— 点击可能启动 `hermes dashboard` 而非仅仅打开 URL，面板式图标语义更准
- MCP 移到工具栏末尾，与 Claude / Codex / Gemini / OpenCode 的布局对齐

#### Claude Quick-Set 移除 `ANTHROPIC_REASONING_MODEL`

- 把推理能力和模型选择解耦，quick-set 表单不再暴露该遗留字段

#### 按供应商代理配置移除

- 统一到全局的 Local Routing
- 按供应商的代理开关和存储都已移除

#### 统一工具栏图标按钮宽度

- 在 Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes 面板之间规格化图标按钮宽度，表头视觉一致

#### Rust Toolchain 锁定 1.95

- 全仓库采纳 clippy 1.95 建议并锁定 toolchain，防止 nightly 漂移

#### 托盘菜单 ID 常量

- 托盘标识符从硬编码字符串 `"main"` 改为 `TRAY_ID` 常量（`"cc-switch"`），所有调用点同步 (#1978, 感谢 @lidaxian121)

#### Copilot 次数消耗深度优化

一次系统性优化专门降低 Copilot 反向代理的 premium 交互消耗，涵盖以下多项改进：

- **转发前主动剥离 thinking 块**：Anthropic 的 `thinking` / `redacted_thinking` 块会被 OpenAI 兼容端点拒绝，过去一次请求先失败消耗一次 premium 交互、再由 `thinking_rectifier` 触发重试。新增主动剥离步骤（Copilot 优化管线第 3.5 步，位于 `tool_result` 合并之后），直接省掉那一次无谓的 premium 消耗
- **请求分类修正**：含 `tool_result` 的消息归类为代理继续，而不是用户发起的新请求 —— 避免每次工具调用都被错误计入 premium 次数
- **subagent 检测**：通过 `__SUBAGENT_MARKER__` 和 `metadata._agent_` 回退识别 subagent，设置 `x-interaction-type=conversation-subagent`
- **确定性 `x-interaction-id` 合并计费**：从 session ID 推导 `x-interaction-id`，把同一会话内的多次请求合并为一次计费交互
- **Orphan `tool_result` 清理**：清理孤立的 `tool_result`，避免触发上游错误导致重试和重复计费
- **Warmup 降级默认开启**：使用 `gpt-5-mini` 作为默认降级模型
- **优化管线重排**：classify → sanitize → merge → warmup，让分类看到原始 `tool_result` 语义
- 修复 `CopilotOptimizerConfig` 默认值不一致（统一到 `gpt-5-mini`）

#### 用量脚本内网支持

- 移除 usage script 的私网 IP / 可疑主机名屏蔽，解锁企业内网、Docker、自建 API 端点
- 内置模板仍强制 HTTPS（localhost 除外）和同源检查；自定义模板仍由用户控制，这类请求 URL 检查跳过

#### Failover 队列备注

- 供应商备注现在在 failover 队列选择器和队列行中显示，方便在多供应商队列里识别 (#2138, 感谢 @Coconut-Fish)

### Bug 修复

#### 工具栏最大化后持续折叠

- 窗口最大化 / 还原后，工具栏不再卡在折叠状态；折叠判定会随尺寸变化重新计算

#### Hermes YAML 污染与 OAuth MCP `auth` 丢失

- 经 CC Switch 往返写入不再丢失 OAuth MCP `auth` 块、也不污染不相关的 YAML 键
- 新增 `tests/hermes_roundtrip.rs` 作为守护测试

#### Hermes 激活供应商展示

- Hermes UI 现在正确展示激活供应商，并连通添加 / 启用 / 移除动作

#### Hermes 供应商持久化

- 供应商持久化到 `custom_providers:` 下，`api_mode` 和 `model` 可跨重启 / 配置重载存活

#### Hermes 健康检查错借 OpenClaw schema

- 以前 Hermes 供应商被路由到 `check_additive_app_stream`（OpenClaw 的调度器），后者读 camelCase 的 `baseUrl` / `apiKey` / `api`，导致即便 Hermes 字段全填还是报 "OpenClaw provider is missing baseUrl"
- 新增 `check_hermes_stream`，用 Hermes 专用提取器把 `api_mode`（`chat_completions` / `anthropic_messages` / `codex_responses`）映射到对应的 `check_claude_stream` `api_format`，`bedrock_converse` 明确标记为不支持
- 先解析 `api_mode` 再抽 URL / API key，让 `bedrock_converse` 用户看到真实原因，而不是误导性的 "missing base_url"

#### Usage 查询模态框支持 Hermes / OpenClaw

- `getProviderCredentials` 新增对 Hermes（snake_case `base_url` / `api_key`）和 OpenClaw（camelCase `baseUrl` / `apiKey`）的扁平 `settingsConfig` 字段读取，让 SiliconFlow 等匹配供应商自动选中 "official balance" 模板
- 重构 BALANCE 和 TOKEN_PLAN 测试路径复用 `providerCredentials`，不再直接读 `env.ANTHROPIC_*`，修正了非 Claude 应用即使配置了 key 也报 "empty key" 的问题

#### Codex `cache_control` 保留

- 在 Codex 格式转换合并 system prompt 时保留 `cache_control` (#1946, 感谢 @yovinchen)

#### Claude prompt cache key 泄漏

- Claude chat 转换时不再发送 prompt cache key (#2003, 感谢 @yovinchen)

#### 代理逐跳响应头剥离

- 按 RFC 7230 剥离代理响应的 hop-by-hop 头（Connection、Keep-Alive、Transfer-Encoding 等） (#2060, 感谢 @yovinchen)

#### 代理 CORS 层移除

- 移除代理中过于宽松的 CORS 层 (#1915, 感谢 @zerone0x)

#### 代理 toast 显示后端错误详情

- 代理相关 toast 现在展示后端错误 payload 的详情，而不是一句笼统的失败

#### Usage 日志去重

- 代理和会话日志的用量记录去重，相同请求不再被重复计数
- 请求日志时间范围与面板的 1d / 7d / 30d 选择器同步

#### Common Config 勾选持久化

- Claude / Codex / Gemini common-config 勾选状态重开后正确保留 (#2191, 感谢 @zxZeng)

#### Claude 插件 `settings.json` 同步

- 编辑当前供应商时，会同步回 Claude 插件路径下的 `settings.json` (#1905, 感谢 @chengww5217)

#### Google Official Gemini env 保留

- 保存 Google Official Gemini 供应商时不再清空 `env` 块

#### OpenCode JSON5 尾逗号解析

- OpenCode 配置读取容忍尾逗号（JSON5） (#2023, 感谢 @wwminger)

#### 预设刷新

- 刷新 DeepSeek 和 Claude 1M 的陈旧 context 窗口
- 刷新陈旧模型 ID，回填 Hermes 模型列表
- 修正 Nous 端点，Hermes 占位图替换为 Nous 品牌图
- 移除未使用的官方 Hermes 预设

#### 搜索命中时折叠消息自动展开

- 搜索匹配落在折叠内容内部时，消息自动展开以定位匹配

#### 未知订阅配额等级隐藏

- 供应商卡片不再渲染未知订阅配额等级

#### weekly_limit 标签统一

- 跨语言把 `weekly_limit` 等级标签对齐到官方的"7 天"命名

#### 根级 Skill 仓库安装

- 修复当仓库根本身就是一个 skill 时的安装失败

#### Session ID 解析 clippy

- 移除 session ID 解析里的冗余闭包（clippy 警告）

#### Stream Check 默认探测模型刷新

- 默认探测模型更新到每家厂商当前主力

#### Skills 导入同步

- 导入的 Skills 即时同步到启用应用目录，不再仅记录在数据库里导致 UI 显示"已安装"但目标目录空缺 (#2101, 感谢 @yaoguohh)

#### Ghostty 会话恢复

- 改为通过 shell 执行 + `--working-directory` 启动 Ghostty 会话恢复 (#1976, 感谢 @Suda202)
- 避免路径含空格 / 特殊字符时 `cwd` 转义问题

### 文档

#### README 赞助商更新

- SiliconFlow 注册赠送更新为 ¥16
- 精简 SSSAiCode 赞助文案
- 更新合作伙伴 logo
- 新增 LemonData 赞助商

#### 全局代理提示澄清

- 三语澄清全局代理与 Local Routing 的关系

#### Takeover → Routing 文档重命名

- 接管相关文档在三语下重命名为 routing，同步更新锚点

#### PIPELLM 网站 URL

- PIPELLM 赞助商网站 URL 更新为 `code.pipellm.ai`

### ⚠️ 重要变更（Breaking）

#### Hermes 必须显式 `api_mode`

- `Auto` 模式移除；导入或 deeplink 得到的供应商默认落到 `chat_completions`
- 既有 `Auto` 配置的用户会被提示选择协议

#### Claude Quick-Set 移除 `ANTHROPIC_REASONING_MODEL`

- 该遗留字段不再暴露；既有设置自动清理

#### 按供应商代理配置移除

- 迁移到全局 Local Routing 设置
- 既有按供应商代理值被忽略

#### 数据库 schema v9 → v10

- 为 `mcp_servers` 和 `skills` 表新增 `enabled_hermes` 列
- 自动迁移，`DEFAULT 0`，无数据丢失

#### Pricing 表 v8 → v9 重置

- 首次启动时 `model_pricing` 表被清空并重新种入，以应用新模型和修正后的价格

#### XCodeAPI 预设移除

- 使用 XCodeAPI 预设的用户请迁移到其它供应商

### ⚠️ 风险提示

本版本在涉及反向代理类功能上沿用 v3.12.3 / v3.13.0 提出的风险提示。

**GitHub Copilot 反向代理**：使用 Copilot 的反代路径可能违反 GitHub / Microsoft 服务条款。详情见 [v3.12.3 release notes](/zh/changelog/3.12.3#风险提示)。

**Codex OAuth 反向代理**：使用 ChatGPT 订阅的 Codex OAuth 反代可能违反 OpenAI 服务条款，详情见 [v3.13.0 release notes](/zh/changelog/3.13.0#风险提示)。

用户启用上述功能即表示**自行承担所有风险**。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.14.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.14.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.14.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.14.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.14.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

> macOS 版本已通过 Apple 代码签名和公证，可直接安装使用。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.13.0] - 2026-04-10

> 轻量模式、配额与余额展示、供应商模型自动获取、Codex OAuth 反向代理、托盘按应用分级菜单

### 概览

CC Switch v3.13.0 是一次重要的功能版本，聚焦于可观测性、供应商工作流与代理兼容性。本版本在各主要供应商卡片上新增了**配额与余额展示**，覆盖 Claude / Codex / Gemini 官方订阅、Token Plan（Kimi / Zhipu GLM / MiniMax）、Copilot premium interactions 以及 DeepSeek / StepFun / SiliconFlow / OpenRouter / Novita AI 等第三方余额查询；引入了**轻量模式**，让 CC Switch 可以仅驻留在系统托盘中运行；通过 OpenAI 兼容的 `/v1/models` 端点在 Claude / Codex / Gemini / OpenCode / OpenClaw 五个应用的供应商表单中实现了**模型自动发现**；为 ChatGPT 订阅者提供了 **Codex OAuth 反向代理**；将托盘菜单重构为**按应用分级的子菜单**；将代理转发层重建在 **Hyper 客户端**之上；并完成了 **Skills 工作流**的发现、批量更新和存储位置切换改造，内置了 skills.sh 搜索安装。其他改进还包括完整 URL 端点模式、更完善的 token 用量追踪、Copilot 调用优化器、多字节 UTF-8 流式分片边界修复以及 Linux 启动时 UI 无响应修复，以及更友善的新用户引导等。

### 重点内容

- **轻量模式**：新增仅托盘运行模式，退出到托盘时销毁主窗口、按需重建，空闲时资源占用接近零
- **配额与余额展示**：供应商卡片上直接展示配额或余额 —— 覆盖 Claude / Codex / Gemini 官方订阅、GitHub Copilot premium interactions、Codex OAuth、Token Plan（Kimi / Zhipu GLM / MiniMax），以及 DeepSeek / StepFun / SiliconFlow / OpenRouter / Novita AI 的官方余额查询
- **供应商模型自动获取**：为 Claude / Codex / Gemini / OpenCode / OpenClaw 的供应商表单新增 OpenAI 兼容的 `/v1/models` 发现能力，按分组下拉展示并提供针对性错误提示
- **Codex OAuth 反向代理**：新增 ChatGPT 的 Codex 反向代理，作为新的 Claude 供应商卡片类型，让用户在可以在 Claude Code 里面使用 ChatGPT 订阅。包含受管 OAuth 登录流程和订阅配额展示（[⚠️ 风险提示](#风险提示)）
- **托盘按应用分级菜单**：将托盘菜单重构为按应用分组的子菜单，防止供应商多时菜单溢出，让后台切换供应商在大量供应商场景下仍可用
- **Skills 发现与批量更新**：基于 SHA-256 内容哈希的更新检测、单项和"全部更新"批量操作、`skills.sh` 表搜索集成，以及 CC Switch 与 `~/.agents/skills` 的存储位置切换
- **会话工作流升级**：会话管理器批量删除、Claude 终端恢复前的目录选择器、无需代理拦截即可导入 Claude / Codex / Gemini 会话日志用量、精确的 Codex JSONL 解析、按应用筛选用量面板
- **OpenCode / OpenClaw 流式检测覆盖**：新增 OpenCode 的 npm 包映射检测、OpenClaw `openai-completions` 支持，以及其余所有 OpenClaw 协议变体
- **完整 URL 端点模式**：新增将 `base_url` 视作完整上游端点的供应商选项，支持非标准 URL 布局的厂商
- **Hyper 代理转发栈**：将代理转发层重构到 Hyper 客户端之上，实现透明头部转发、改进的端点重写以及对动态上游端点的更好支持
- **Copilot 调用优化器**：新增请求分类和路由逻辑，降低 GitHub Copilot premium interaction 的不必要消耗
- **UTF-8 流式分片边界修复**：所有 4 条 SSE 流式路径改为跨分片保留残留多字节序列，消除 Copilot 反代下中文/emoji 乱码
- **Linux 启动 UI 修复**：修复长期存在的 Linux 窗口初次无法响应点击、需用户手动最大化再还原才能操作的问题
- **首次运行引导**：新安装时弹出一次性欢迎对话框、自动种入 Claude / OpenAI / Google 官方预设、启动时自动导入 OpenCode / OpenClaw 的 live 配置
- **Claude 会话标题与搜索高亮**：从 Claude 会话中提取有意义的标题（自定义标题 → 首条用户消息 → 目录名），在会话管理器搜索时高亮匹配关键词
- **URL 图标支持**：图标系统新增双渲染模式，大 SVG 和光栅图片（PNG / JPG / WebP）通过 Vite URL import 加载，小 SVG 保持内联
- **新供应商预设**：新增 TheRouter、DDSHub、LionCCAPI、胜算云、PIPELLM、E-FlowCode 预设

### 新功能

#### 轻量模式

新增仅托盘运行模式，显著降低 CC Switch 空闲时的桌面占用。

- 退出到托盘时销毁主窗口而非隐藏，释放 UI 资源和内存
- 用户从托盘、深链接或单例激活时按需重建窗口
- 覆盖所有窗口重新显示路径：正常启动、深链接、单例、托盘 `show_main` 以及轻量模式退出返程

#### 配额与余额展示

在供应商卡片上新增配额和余额读数，用户无需离开卡片即可查看剩余容量。

- **官方订阅**：Claude / Codex / Gemini 官方供应商的订阅配额展示
- **GitHub Copilot**：在 Copilot 供应商卡片上显示 premium interactions 剩余量
- **Codex OAuth**：在 Codex OAuth 卡片上内联展示 ChatGPT 订阅配额
- **Token Plan 供应商**：Kimi、Zhipu GLM、MiniMax 用量进度显示（为避免混淆，需要手动开启）
- **第三方余额**：为 DeepSeek、StepFun、SiliconFlow、OpenRouter、Novita AI 提供官方余额查询（为避免混淆，需要手动开启）
- 官方供应商的健康检查和用量配置按钮自动隐藏，保持卡片简洁

#### 供应商模型自动获取

为所有供应商表单新增 OpenAI 兼容的模型发现能力，消除手动复制粘贴模型 ID 的繁琐流程。

- 使用配置的 API key 向供应商的 `/v1/models` 端点发起请求
- 在下拉菜单中按类别分组展示模型
- 对网络 / 认证 / 端点不存在 / 解析失败等场景提供具体错误消息
- 支持全部五个应用（Claude / Codex / Gemini / OpenCode / OpenClaw）

#### Codex OAuth 反向代理

新增 ChatGPT 订阅者的 Codex OAuth 反向代理路径，让 ChatGPT 订阅者可以在 Claude Code 中使用自己的订阅。

- 受管 OAuth 登录流程，通过 ChatGPT 认证
- 作为新的 Claude 供应商卡片类型出现在列表中，与 API-key 型供应商并列
- 订阅配额内联展示
- 与 Auth Center UI 紧密集成，统一管理 Token
- 启用前请参见下文的 [⚠️ 风险提示](#风险提示)

#### 托盘按应用分级菜单

将托盘菜单重构为按应用分组的子菜单，取代原来的扁平列表。

- 为 Claude / Codex / Gemini / OpenCode / OpenClaw 分别建立独立的子菜单
- 防止用户有大量供应商时托盘菜单溢出屏幕
- 后台切换供应商的可扩展性更好

#### Skills 发现与批量更新

将 Skills 管理面板升级为完整的发现 + 维护工作流。

- **SHA-256 更新检测**：通过内容哈希判断哪些 skill 在远端有更新
- **单项与批量更新**：单项"更新"按钮 + 带滑入动画的"全部更新"批量操作
- **存储位置切换**：在 CC Switch 存储和 `~/.agents/skills` 之间切换而不丢失 skill 状态
- **公共注册表搜索**：将 `skills.sh` 搜索直接集成到对话框中，方便发现社区 skill

#### 会话工作流升级

多项会话管理改进，降低使用 Claude / Codex / Gemini 会话时的摩擦。

- **批量删除会话**：在会话管理器中选择并一次删除多个会话 (#1693, 感谢 @Alexlangl)
- **恢复前目录选择器**：Claude 终端恢复前先选择工作目录 (#1752, 感谢 @yovinchen)
- **无需代理的会话日志用量**：直接从 Claude / Codex / Gemini 会话日志导入用量数据，无需代理拦截
- **精确的 Codex JSONL 解析**：替换 Codex 的估算用量为基于 JSONL 会话日志的精确解析，同时对模型名称做归一化以保证定价查询一致性
- **Gemini CLI 会话日志集成**：Gemini 用量现在从 Gemini CLI 会话日志精确同步
- **按应用筛选用量**：用量面板可按 Claude / Codex / Gemini 独立筛选

#### OpenCode / OpenClaw 流式检测覆盖

将 Stream Check 面板的覆盖范围扩展到 OpenCode 和所有 OpenClaw 协议变体。

- 通过 npm 包映射检测 OpenCode 供应商
- 支持 OpenClaw `openai-completions` 协议
- 支持剩余的三个 OpenClaw 协议变体
- 针对自定义头透传、OpenClaw 自定义 auth-header 检测、Bedrock 错误消息、OpenCode 默认 `baseURL` 回退等边界情况进行了处理

#### 完整 URL 端点模式

新增将 `base_url` 视作完整上游端点的供应商选项，取代原有的 base-URL 加路径拼接模式 (#1561, 感谢 @yovinchen)。

- 代理转发和 Stream Check 都会遵循完整 URL 模式
- 解锁需要非标准 URL 布局的厂商
- 可在供应商表单中按供应商配置

#### OpenCode StepFun Step Plan 预设

- 为 OpenCode 新增 StepFun Step Plan 供应商预设及合理默认值 (#1668, 感谢 @sky-wang-salvation)

#### Copilot 调用优化器

新增请求分类和路由逻辑，降低 GitHub Copilot premium interaction 的不必要消耗。

- 根据请求意图和权重进行分类
- 将低价值请求路由到非 premium 通道
- 旨在延长 Copilot 订阅的可用时长
- 注意，即使优化过消耗以后，在 Copilot 外使用 Copilot 的 API 消耗仍然会高于在 Copilot 内使用。

#### 首次运行欢迎对话框

新安装用户首次打开时显示一次性欢迎对话框，引导了解 CC Switch 工作流程。

- 说明已有 live 配置如何被保留为默认供应商
- 介绍内置官方预设如何实现一键回滚到官方端点
- 升级用户通过空供应商检查自动跳过

#### 官方供应商自动种入

- 启动时自动种入 Claude Official / OpenAI Official / Google Official 供应商条目，为每位用户提供一键回滚到官方端点的路径

#### OpenCode / OpenClaw 自动导入

- 启动时自动导入 OpenCode 和 OpenClaw 的 live 供应商配置，与 Claude / Codex / Gemini 已有的自动导入行为对齐

#### Common Config 编辑器引导

- 在 Claude / Codex / Gemini 的 Common Config 代码片段编辑器弹窗中添加引导信息和空状态提示
- 用户首次打开供应商添加/编辑表单时弹出一次性对话框说明 Common Config Snippets

#### Claude 会话标题与搜索高亮

- 为 Claude 会话新增有意义的标题提取，优先链：自定义标题元数据 → 首条真实用户消息 → 目录名回退
- 在会话管理器搜索时高亮匹配关键词

#### URL 图标支持

- 图标系统新增双渲染模式：小 SVG 以 React 组件内联，大 SVG 和光栅图片（PNG / JPG / WebP）通过 Vite URL import 以 `<img>` 标签加载

#### Kaku 终端支持

- macOS 上新增 Kaku 作为可选终端用于启动会话，复用 WezTerm 兼容的启动路径 (#1983, 感谢 @yovinchen)

#### OMO Slim Council 支持

- 恢复 council 作为内置 oh-my-opencode-slim agent 的一等支持，更新元数据和 UI 文案 (#1982, 感谢 @yovinchen)

#### 新供应商预设

- **TheRouter**：覆盖 Claude / Codex / Gemini / OpenCode / OpenClaw 五个应用 (#1891, #1892, 感谢 @cmzz)
- **DDSHub**：作为 Claude 的第三方合作伙伴供应商，含图标和推广文案
- **LionCCAPI**：覆盖全部五个应用，OpenCode / OpenClaw 使用 anthropic-messages 协议
- **胜算云 (Shengsuanyun)**：作为聚合类合作伙伴供应商覆盖全部五个应用，支持 URL 图标和本地化名称
- **PIPELLM**：覆盖 Claude / Codex / OpenCode / OpenClaw，含完整模型定义和图标
- **E-FlowCode**：覆盖全部五个应用，按应用配置不同协议

### 变更

#### 托盘菜单组织

- 将托盘菜单重构为按应用分级的子菜单（Claude / Codex / Gemini / OpenCode / OpenClaw）
- 防止菜单溢出，支持大量供应商的场景

#### 代理转发栈

将代理转发层重建在 Hyper HTTP 客户端之上 (#1714, 感谢 @yovinchen)。

- 透明头部转发：头部透传，不做激进过滤
- 改进的端点重写逻辑
- 更好地支持动态上游端点
- 与新的"完整 URL 端点模式"配合，解锁非标准 URL 布局的厂商

#### OAuth Auth Center UI 精修

- 精修 Auth Center 的文案、布局和图标呈现，让 Codex OAuth 登录流程更清爽

#### 供应商键生命周期与 Live 同步

重做了新增模式供应商的创建/重命名/复制流程，让 Live 配置写入、清理和回滚在 OpenCode / OpenClaw 与接管场景下保持一致 (#1724, 感谢 @yovinchen)。

- 新增模式高亮行为在刷新后依旧保持 (#1747, 感谢 @yovinchen)
- OpenCode / OpenClaw 的 Live 配置写入保持一致
- 失败时正确回滚，避免半提交状态

#### Codex OAuth 默认值

- Codex OAuth 预设升级到 GPT-5.4 系列

### Bug 修复

#### Copilot 认证与代理兼容性

- 修复 GitHub Copilot 认证回归问题 (#1854, 感谢 @Mason-mengze)
- 修正企业版和动态端点处理
- 修复 macOS 和 Linux 上的剪贴板验证码复制问题
- 修复 Copilot 作为 Claude 供应商时 OpenAI 模型的 Responses 分流 (#1735, 感谢 @Mason-mengze)

#### UTF-8 流式分片边界

修复 Claude Code 在 Copilot 反代下，当中文字符或 emoji 等多字节 UTF-8 序列跨 TCP 分片传输时出现的间歇性乱码（U+FFFD 替换字符）问题 (#1923, 感谢 @Cod1ng)。

- 将所有 4 条 SSE 流式路径中的 `String::from_utf8_lossy` 替换为新的 `append_utf8_safe` 辅助函数
- 通过残留缓冲区保留不完整的尾部字节，并在下一个分片合并后再解码
- 直连 Copilot 的场景不可复现，因为直连模式透传原始字节而不做格式转换

#### 碎片 System Prompt 规范化

修复严格的 OpenAI 兼容 chat 后端（Nvidia、Qwen 风格）在转换后 Claude 负载包含多条 system 消息时拒绝请求的问题 (#1942, 感谢 @yovinchen)。

- 在 Anthropic → OpenAI chat 转换时将 system 内容合并为单条前置 system 消息
- 其余消息流保持不变

#### 流式解析兼容性

- 修复 SSE 解析以接受包含可选空格的字段，提升对非严格流式实现的兼容性 (#1664, 感谢 @Alexlangl)

#### 供应商切换状态损坏

- 将按应用的供应商切换串行化，防止并发故障转移或热切换操作导致 `is_current`、设置状态和 Live 备份状态不一致

#### Claude 接管 Live 配置漂移

- 修复 Claude 接管启用时供应商编辑导致 Live 设置与供应商状态失步，同时保持接管恢复行为不被破坏 (#1828, 感谢 @geekdada)

#### WebDAV 密码保留与校验

- 修复 WebDAV 密码字段在刷新后不可见的问题
- 连接校验时正确处理 `MKCOL 405` 响应 (#1685, 感谢 @Alexlangl)

#### 供应商卡片动作状态

- 修复新增模式高亮行为 (#1747, 感谢 @yovinchen)
- 始终渲染动作按钮，对齐各卡片的用量显示布局
- 用警告路径替换硬阻塞的代理切换
- 禁用 Copilot 和 Codex OAuth 卡片上不受支持的测试/用量动作
- 隐藏官方供应商的用量配置和健康检查按钮
- 移除供应商卡片上的 hover 推送动画

#### 用量精确性与定价

- 修复 MiniMax 配额数学和 0% → 100% 进度
- 修正 CNY → USD 定价并补齐缺失模型
- 改进 Gemini 会话日志同步的精度
- 修复基于会话的用量条目显示为"未知供应商"的问题

#### 用量编辑器与 Skills UI 回归

- 修复编辑提取器代码时用量查询字段被重置的问题 (#1771, 感谢 @if-nil)
- 修正 `skills.sh` 链接失效和空描述问题
- 修复用量配置中的 auto-query 默认间隔（5 分钟）和 number-input 清空问题

#### 中文 Skills 术语

- 统一 zh locale 下设置面板中的 Skills 相关标签，保持存储与同步选项用词一致

#### 环境与预设兼容性

- 在 CLI 扫描中新增 Bun 全局 bin 检测 (#1742, 感谢 @makoMakoGo)
- 适配 oh-my-openagent 重命名并保持向后兼容 (#1746, 感谢 @yovinchen)
- 修正 OpenCode `kimi-for-coding` 预设 (#1738, 感谢 @makoMakoGo)
- 将 Gemini keychain 解析限制为仅 macOS
- 修复空集合时 OpenClaw 序列化器 panic (#1724, 感谢 @yovinchen)

#### Linux 启动时 UI 无响应

修复长期存在的 Linux 专属 bug：窗口 UI（包括原生标题栏按钮）在用户手动最大化再还原之前无法接收点击。

- **根因 1**：Tauri webview 在 Linux 上 `show()` 之后未获得键盘焦点，首次点击被 X11 / Wayland 的 click-to-activate 消费掉（Tauri #10746、wry #637）
- **根因 2**：在某些 WebKitGTK / 合成器组合下，GTK surface 的输入区域在 `visible:false → show()` 路径上未能重协商，导致整个窗口无响应
- **缓解措施**：启动时设置 `WEBKIT_DISABLE_COMPOSITING_MODE=1`，并新增 `linux_fix::nudge_main_window` 辅助函数，在 show 之后 ~200ms 执行 `set_focus` + ±1px 无操作尺寸调整，等效于一次视觉上不可见的"最大化再还原"
- **覆盖范围**：接入所有窗口重新显示路径 —— 正常启动、深链接、单例、托盘 `show_main` 以及轻量模式退出返程

#### Linux 标题栏拖动区域

- 在 Linux 上从顶部标题栏移除 `data-tauri-drag-region`，避免触发 Wayland 下受 Tauri #13440 影响的 `gtk_window_begin_move_drag` 路径
- macOS 拖动行为保持不变

#### OpenCode / OpenClaw 流式检测边界情况

- 修复自定义头透传
- 修复 OpenClaw 自定义 auth-header 检测
- 修复 Bedrock 错误消息
- 修复 OpenCode 默认 `baseURL` 回退处理

#### 供应商切换时重复 Toast

- 修复代理未运行时切换到 Copilot / ChatGPT / OpenAI 格式供应商时出现双重 toast 通知（代理必需警告 + 切换成功）

#### 会话搜索精度与中文支持

- 修复会话搜索结果在跨供应商时被截断的问题
- 将 FlexSearch 分词器切换为 full 模式以支持中文子串匹配

#### 自适应思维推理力度

- 修复 `resolve_reasoning_effort()` 将自适应思维错误映射为 `high`，应为 `xhigh`（OpenAI 格式转换场景）

#### Thinking 模型回退显示

- 修复 Claude 供应商表单仅填写主模型后 Thinking 模型字段显示为空，改为只读回退到 ANTHROPIC_MODEL (#1984, 感谢 @yovinchen)

#### Auth Tab 本地化

- 修复设置面板 auth tab 标签在所有语言包中缺失 i18n 翻译 key (#1985, 感谢 @yovinchen)

#### 数据库迁移守卫

- 修复 skills 或 model_pricing 表不存在时数据库迁移失败，在 ALTER 和 UPDATE 操作前添加表存在性检查

### 文档

#### 用户手册刷新

- 在 EN / ZH / JA 用户手册中覆盖托盘子菜单、轻量模式、供应商模型获取、会话管理、工作区文件、WebDAV v2 行为、OpenCode / OpenClaw 启用等供应商工作流改进

#### 社区与贡献文档

- 新增 `CONTRIBUTING.md`、`SECURITY.md`、`CODE_OF_CONDUCT.md`
- 新增双语 GitHub issue 和 PR 模板
- 新增 Dependabot 配置 (#1829, 感谢 @bengbengbalabalabeng) 和 stale-bot 工作流以自动关闭不活跃的 issue
- 新增 PR / push 质量检查 CI 工作流

#### Release Notes 风险提示回填

- 在三语 v3.12.3 release notes 中新增 Copilot 反代风险提示，并为重点内容添加锚点链接

#### 赞助商合作伙伴

- 在三语 README 中新增胜算云、LionCC、DDS 作为赞助商合作伙伴

### ⚠️ 风险提示

**Codex OAuth 反向代理免责声明**

本版本新增的 Codex OAuth 反向代理功能通过逆向工程的 OAuth 流程访问 ChatGPT 的 Codex 服务。启用此功能前，请注意以下风险：

1. **违反服务条款**：使用逆向 OAuth 流程访问 OpenAI 服务可能违反 OpenAI 的服务条款，其中禁止未经授权的自动化访问、服务复制以及绕过既定的访问路径。
2. **账号风险**：OpenAI 可能将异常使用模式标记为可疑的自动化行为，从而对 ChatGPT 访问施加临时或永久限制。
3. **无法保证长期可用**：OpenAI 可能随时更新其认证和检测机制，当前可用的使用方式未来可能被标记。

v3.12.3 引入的 **GitHub Copilot 反向代理**同样适用原有风险提示 —— 详见 [v3.12.3 release notes](/zh/changelog/3.12.3#风险提示)。

用户启用上述功能即表示**自行承担所有风险**。CC Switch 不对因使用这些功能而导致的任何账号限制、警告或服务暂停承担责任。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                   | 架构                                |
| ------- | -------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上          | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                     | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.13.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.13.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                          |
| -------------------------------- | --------------------------------------------- |
| `CC-Switch-v3.13.0-macOS.dmg`    | **推荐** - DMG 安装包，拖入 Applications 即可 |
| `CC-Switch-v3.13.0-macOS.zip`    | 解压后拖入 Applications，Universal Binary     |
| `CC-Switch-v3.13.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                  |

> macOS 版本已通过 Apple 代码签名和公证，可直接安装使用。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.3] - 2026-03-24

> GitHub Copilot 反向代理、macOS 代码签名与公证、Reasoning Effort 映射、Tool Search 环境变量开关、Skill 备份/恢复生命周期

### 概览

CC Switch v3.12.3 新增了 **GitHub Copilot 反向代理** 支持和 **Copilot Auth Center** 认证管理，引入了 **Reasoning Effort 映射** 实现跨供应商推理强度控制，通过 Claude 2.1.76+ 原生 `ENABLE_TOOL_SEARCH` 环境变量实现了 **Tool Search 开关**，新增了 **OpenCode SQLite 后端** 支持，并完成了 **macOS 代码签名与 Apple 公证**。同时引入了完整的 Skill 备份/恢复生命周期，改进了代理对 OpenAI o 系列模型的兼容性和 gzip 压缩支持，优化了 Skills 缓存策略，更新了 Claude 4.6 上下文窗口、MiniMax M2.7 和小米 MiMo 模型预设，并修复了 WebDAV 密码、工具消息解析、暗色模式和 Copilot 请求指纹等方面的问题。

### 重点内容

- **GitHub Copilot 反向代理**：新增 Copilot 反向代理支持，通过 Copilot Auth Center 管理 GitHub Token 认证，实现 Copilot 模型在 Claude Code 中的无缝使用（[⚠️ 风险提示](#风险提示)）
- **macOS 代码签名与公证**：macOS 版本已通过 Apple 代码签名和公证，新增 DMG 安装格式，无需再手动绕过"未知开发者"警告
- **Reasoning Effort 映射**：代理层自动映射 — 显式 `output_config.effort` 优先，回退到 `budget_tokens` 阈值（<4000→low, 4000–16000→medium, ≥16000→high），支持 o 系列和 GPT-5+ 模型
- **Tool Search 环境变量开关**：利用 Claude 2.1.76+ 原生 `ENABLE_TOOL_SEARCH` 环境变量，在通用配置编辑器中一键启用 Tool Search
- **Skill 备份/恢复生命周期**：卸载前自动备份 Skill 文件；新增备份列表、恢复和删除管理
- **OpenCode SQLite 后端**：为 OpenCode 新增 SQLite 会话存储（与现有 JSON 后端并存），ID 冲突时 SQLite 优先的双后端扫描
- **Codex 1M 上下文窗口开关**：配置编辑器中一键设置 `model_context_window = 1000000`，自动填充 `model_auto_compact_token_limit`
- **禁用自动升级开关**：通用配置编辑器中新增 `DISABLE_AUTOUPDATER` 环境变量复选框，防止 Claude Code 自动升级
- **代理 Gzip 压缩**：非流式代理请求自动协商 gzip 压缩，减少带宽消耗
- **o 系列模型兼容性**：Chat Completions 代理正确使用 `max_completion_tokens` 处理 o1/o3/o4-mini 模型
- **Skills 导入重构**：将基于文件系统的隐式应用推断替换为显式的 `ImportSkillSelection`，防止多应用错误激活

### 新功能

#### GitHub Copilot 反向代理

新增完整的 GitHub Copilot 集成，作为 Claude Code 供应商使用。

- 通过 OAuth Device Code 流程进行 GitHub 认证
- 支持多账号管理和自动 Token 刷新
- Anthropic ↔ OpenAI 格式自动转换
- 实时获取可用模型列表和用量统计 (#930，感谢 @Mason-mengze)

#### Copilot Auth Center

在设置中新增认证中心面板，全局管理 GitHub 账号。

- 支持按供应商绑定账号（通过 `meta.authBinding`）
- 统一的 Token 管理和刷新机制

#### Tool Search 开关

利用 Claude 2.1.76+ 原生 `ENABLE_TOOL_SEARCH` 环境变量控制 Tool Search 功能。

- 在供应商通用配置编辑器中以复选框形式暴露
- 替代了之前的二进制补丁方案，更简洁可靠 (#930，感谢 @Mason-mengze)

#### Reasoning Effort 映射

新增代理层自动推理强度映射，支持 OpenAI o 系列和 GPT-5+ 模型。

- 两级解析：显式 `output_config.effort` 优先，回退到 `budget_tokens` 阈值（<4000→low, 4000–16000→medium, ≥16000→high）
- 覆盖 Chat Completions 和 Responses API 两条路径，含 17 个单元测试

#### OpenCode SQLite 后端

为 OpenCode 新增 SQLite 会话存储支持（与现有 JSON 后端并存）。

- 双后端扫描，ID 冲突时 SQLite 优先
- 原子会话删除和路径校验
- JSON 后端保持向后兼容

#### Codex 1M 上下文窗口开关

在配置编辑器中新增 Codex 1M 上下文窗口一键开关。

- 复选框设置 `config.toml` 中的 `model_context_window = 1000000`
- 启用时自动填充 `model_auto_compact_token_limit = 900000`
- 关闭时干净移除两个字段

#### 禁用自动升级开关

在 Claude 通用配置编辑器中新增禁用自动升级的复选框。

- 勾选后设置 `DISABLE_AUTOUPDATER=1` 环境变量，阻止 Claude Code 自动升级
- 与 Teammates 模式、Tool Search、高强度思考等开关同一排显示

#### Skill 卸载自动备份

卸载 Skill 前自动备份文件，防止数据意外丢失。

- 备份存储在 `~/.cc-switch/skill-backups/`，包含所有 skill 文件和记录原始元数据的 `meta.json`
- 旧备份自动清理，最多保留 20 个
- 备份路径返回前端并在成功提示中显示

#### Skill 备份恢复与删除

新增卸载时创建的 Skill 备份的管理功能。

- 列出所有可用的 skill 备份及元数据
- 恢复操作将文件拷回 SSOT，保存数据库记录，并同步到当前应用，失败时自动回滚
- 删除操作在确认对话框后移除备份目录

#### macOS 代码签名与 Apple 公证

CI 流程新增完整的 macOS 代码签名和 Apple 公证支持。

- 导入 Apple Developer ID 证书，签名 Universal Binary
- 提交 Apple 公证并将票据装订到 `.app` 和 `.dmg`
- 硬性验证步骤（`codesign --verify` + `spctl -a` + `stapler validate`）把关发布

### 变更

#### Skills 缓存策略优化

- 将 `invalidateQueries` 替换为直接 `setQueryData` 更新，用于 skill 安装/卸载/导入操作
- 新增 `staleTime: Infinity` 和 `keepPreviousData`，消除加载闪烁 (#1573，感谢 @TangZhiZzz)

#### 代理 Gzip 压缩

- 非流式请求允许 reqwest 自动协商 gzip 并透明解压响应
- 流式请求保守地保持 `Accept-Encoding: identity`，避免中断的 SSE 流解压出错

#### o1/o3 模型兼容性

- Chat Completions 路径对 o1/o3/o4-mini 模型使用 `max_completion_tokens` 替代 `max_tokens` (#1451，感谢 @Hemilt0n)
- Responses API 路径保持使用正确的 `max_output_tokens` 字段

#### OpenCode 模型变体

- 将 OpenCode 的模型变体放在预设顶层而非嵌套在 options 内部，提升可发现性 (#1317)

#### Skills 导入流程

- 将基于文件系统的隐式应用推断替换为显式的 `ImportSkillSelection`，防止同一 skill 目录存在于多个应用路径下时错误激活多个应用
- 为 `sync_to_app` 增加协调逻辑，移除已禁用/孤立的符号链接
- MCP `sync_all_enabled` 现在会从 live 配置中移除已禁用的服务器

#### Claude 4.6 上下文窗口

- Claude Opus 4.6 和 Sonnet 4.6 上下文窗口从 200K 更新至 1M（GA 发布）

#### MiniMax 模型升级

- MiniMax 预设从 M2.5 升级至 M2.7，更新三语合作伙伴描述

#### 小米 MiMo 模型升级

- MiMo 预设从 mimo-v2-flash 升级至 mimo-v2-pro

#### 添加供应商对话框简化

- 移除冗余的 OAuth 标签页，对话框从 3 个标签页减少到 2 个（应用专属 + 通用）

#### 供应商表单高级选项折叠

- Claude 供应商表单中的模型映射、API 格式等高级字段在未填写时默认折叠
- 预设填充值后自动展开，手动清空不会自动折叠

### Bug 修复

#### WebDAV 密码被静默清除

- 修复 ProviderList 或 UsageScriptModal 保存设置时 WebDAV 密码被静默清除的问题
- 前端 payload 中剥离 `webdavSync`，后端 `merge_settings_for_save()` 增加回填逻辑保护现有密码

#### 工具消息解析

- 修复 Claude（tool_result content blocks）、Codex（function_call/function_call_output payloads）和 Gemini（array content + toolCalls extraction）的 tool_use/tool_result 消息分类 (#1401，感谢 @BlueOcean223)

#### 暗色模式选择器

- 将 Tailwind `darkMode` 从 `["selector", "class"]` 改为 `["selector", ".dark"]`，确保暗色模式正确激活 (#1596，感谢 @qinxiandiqi)

#### Copilot 请求指纹

- 统一所有 Copilot API 调用点的请求指纹头，防止 User-Agent 泄漏和 Stream Check 不匹配

#### 供应商表单防重复提交

- 修复快速连续点击按钮时供应商添加/编辑表单重复提交的问题 (#1352，感谢 @Hexi1997)

#### Ghostty 终端会话恢复

- 修复在 Ghostty 终端中恢复 Claude 会话失败的问题 (#1506，感谢 @canyonsehun)

#### Skill ZIP 导入扩展名

- ZIP 导入对话框现在支持 `.skill` 文件扩展名 (#1240, #1455，感谢 @yovinchen)

#### Skill ZIP 安装目标应用

- ZIP 方式安装的 skill 现在使用当前活跃应用，而非始终默认为 Claude

#### OpenClaw 活跃供应商高亮

- 修复 OpenClaw 当前激活的供应商卡片未高亮显示的问题 (#1419，感谢 @funnytime75)

#### 响应式布局与 TOC

- 改善存在 TOC 标题时的响应式布局 (#1491，感谢 @West-Pavilion)

#### Skills 导入对话框白屏

- 在 ImportSkillsDialog 中补充缺失的 TooltipProvider，修复打开对话框时的运行时崩溃

#### 面板底部空白区域

- 将所有内容面板的硬编码 `h-[calc(100vh-8rem)]` 替换为 `flex-1 min-h-0`，消除因不同平台偏移量不匹配导致的底部空白

### 文档

#### 定价模型 ID 归一化

- 在中英日三语用户手册中新增模型 ID 归一化规则说明（前缀剥离、后缀修剪、`@`→`-` 替换）(#1591，感谢 @makoMakoGo)

#### macOS 签名与公证说明

- 移除 README、安装指南和 FAQ 中所有 `xattr` 变通方案和"未知开发者"警告
- 替换为"已通过 Apple 代码签名和公证"的说明

### ⚠️ 风险提示

**GitHub Copilot 反向代理免责声明**

本版本新增的 Copilot 反向代理功能通过逆向工程的非官方 API 访问 GitHub Copilot 服务。启用此功能前，请注意以下风险：

1. **违反服务条款**：此功能可能违反 [GitHub 可接受使用政策](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)和[附加产品条款](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features)，其中禁止过度自动化批量活动、未经授权的服务复制以及通过自动化手段对服务器施加不当负担。
2. **账号风险**：已有类似工具的用户收到 GitHub 官方警告邮件，指出其存在"脚本化交互或其他刻意的异常或高强度使用"行为。收到警告后继续使用可能导致 Copilot 访问权限被暂停甚至永久封禁。
3. **无法保证长期可用**：GitHub 可能随时更新其检测机制，当前可用的使用方式未来可能被标记。

用户启用此功能即表示**自行承担所有风险**。CC Switch 不对因使用此功能而导致的任何账号限制、警告或服务暂停承担责任。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 12 (Monterey) 及以上    | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                       | 说明                                |
| ------------------------------------------ | ----------------------------------- |
| `CC-Switch-v3.12.3-Windows.msi`            | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.12.3-Windows-Portable.zip`   | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                               | 说明                                                      |
| ---------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.12.3-macOS.dmg`     | **推荐** - DMG 安装包，拖入 Applications 即可             |
| `CC-Switch-v3.12.3-macOS.zip`     | 解压后拖入 Applications，Universal Binary                 |
| `CC-Switch-v3.12.3-macOS.tar.gz`  | 用于 Homebrew 安装和自动更新                              |

> macOS 版本已通过 Apple 代码签名和公证，可直接安装使用。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.2] - 2026-03-12

> 代理接管期间通用配置保护、Snippet 生命周期稳定性、Codex TOML Section 感知编辑

### 概览

CC Switch v3.12.2 是一个以可靠性为核心的补丁版本，重点解决代理（Proxy）接管模式下通用配置（Common Config）丢失的问题，并改进了 Codex TOML 配置的编辑准确性。代理接管的热切换和供应商同步现在会更新恢复备份而非直接覆盖 live 文件；启动流程重新排序，确保先从干净的 live 文件提取 Snippet 再恢复接管状态；Codex 的 `base_url` 编辑重构为 Section 感知模式，不再错误追加到文件末尾。

### 重点内容

- **首次使用引导优化**：供应商列表空状态显示详细的导入说明，Claude/Codex/Gemini 还会提示通用配置 Snippet 功能

- **代理接管恢复流程重构**：热切换和供应商同步现在刷新恢复备份，而非覆盖 live 配置文件，回滚时保留完整的用户配置
- **Snippet 生命周期稳定**：引入 `cleared` 标志防止已清除的 Snippet 被自动重新提取，启动顺序调整确保从干净状态提取
- **Codex TOML Section 感知编辑**：`base_url` 和 `model` 字段的读写现在定位到正确的 `[model_providers.<name>]` Section
- **Codex MCP 配置保护**：热切换供应商时保留恢复快照中已有的 `mcp_servers` 配置块，按 server id 合并而非整表替换，供应商/通用配置的 MCP 定义优先

### 新功能

#### 空状态引导优化

改善首次使用体验，当供应商列表为空时显示详细的导入说明。

- 空状态页面展示导入供应商的操作指引
- 对 Claude/Codex/Gemini 应用有条件地显示通用配置 Snippet 提示（OpenCode/OpenClaw 不显示）

### 变更

#### 代理接管恢复流程

代理接管的热切换和供应商同步逻辑经过重构，确保通用配置在整个接管生命周期中得到保护。

- 接管活跃时，供应商同步更新恢复备份而非直接写入 live 配置文件
- 保存恢复快照前先应用通用配置，使回滚能还原真实的用户配置
- 遗留供应商中推断使用了通用配置的条目自动标记 `commonConfigEnabled=true`

#### Codex TOML 编辑引擎

将 Codex `config.toml` 的更新逻辑重构到共享的 Section 感知 TOML 辅助函数上。

- Rust 端新增 `codex_config.rs` 模块，包含 `update_codex_toml_field` 和 `remove_codex_toml_base_url_if`
- 前端新增 `getTomlSectionRange` / `getCodexProviderSectionName` 等 Section 感知工具函数
- `proxy.rs` 中散落的 TOML 内联编辑逻辑统一委托给新模块

#### 通用配置初始化生命周期

启动流程重新排序，通用配置 Snippet 的提取和迁移逻辑更加健壮。

- 启动时先从干净的 live 文件自动提取通用配置 Snippet，再恢复代理接管状态
- 引入 Snippet `cleared` 标志，追踪用户是否主动清除了某个 Snippet
- 持久化一次性遗留迁移标志，避免重复执行旧版 `commonConfigEnabled` 回填

### Bug 修复

#### 通用配置丢失

- 修复代理接管期间通用配置可能被丢弃的多种场景：同步覆盖 live 文件、热切换产生不完整的恢复快照、供应商切换丢失配置变更

#### Codex 恢复快照保护

- 修复 Codex 接管恢复备份在供应商热切换时丢弃已有 `mcp_servers` 配置块的问题；将 MCP 备份保留策略从整表替换改为按 server id 合并，供应商/通用配置的 MCP 定义在冲突时优先，备份中独有的服务器仍被保留

#### 已清除 Snippet 复活

- 修复启动时自动提取机制重新创建用户已主动清除的通用配置 Snippet 的问题

#### Codex `base_url` 位置错误

- 修复 Codex `base_url` 提取和编辑未定位到正确的 `[model_providers.<name>]` Section，导致追加到文件末尾或误将 `mcp_servers.*.base_url` 识别为供应商端点的问题

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                       | 说明                                |
| ------------------------------------------ | ----------------------------------- |
| `CC-Switch-v3.12.2-Windows.msi`            | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.12.2-Windows-Portable.zip`   | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                               | 说明                                                      |
| ---------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.12.2-macOS.zip`      | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.12.2-macOS.tar.gz`   | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告，请先关闭，然后前往"系统设置" → "隐私与安全性" → 点击"仍要打开"，之后便可以正常打开

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.1] - 2026-03-12

> 稳定性修复、StepFun 预设、OpenClaw authHeader 支持，以及新赞助商伙伴

### 概览

CC Switch v3.12.1 是一个以稳定性改进和 Bug 修复为主的补丁版本。修复了通用配置弹窗无限重复打开的循环问题、WebDAV 同步时的外键约束失败以及多个 i18n 插值问题。同时新增了 **StepFun（阶跃星辰）** 供应商预设、OpenClaw **输入类型选择** 和 **authHeader** 支持，将默认 Gemini 模型升级到 **3.1-pro**，并欢迎四位新赞助商伙伴加入。

### 重点内容

- **通用配置弹窗修复**：解决了通用配置弹窗无限重复打开的循环问题，并新增草稿编辑支持
- **WebDAV 同步可靠性**：修复了 WebDAV 同步恢复 `provider_health` 时的外键约束失败
- **StepFun 预设**：新增 StepFun（阶跃星辰）供应商预设，包含 step-3.5-flash 模型
- **OpenClaw 增强**：新增模型高级选项的输入类型选择和 `authHeader` 字段，支持供应商特定的认证头
- **Gemini 模型升级**：供应商预设中的默认 Gemini 模型升级到 3.1-pro
- **新赞助商**：欢迎 Micu API、XCodeAPI、SiliconFlow、CTok 加入赞助伙伴

### 新功能

#### StepFun 供应商预设

新增 StepFun（阶跃星辰）供应商预设，阶跃星辰是领先的中国 AI 模型提供商。

- 在各支持应用中新增 StepFun 预设条目
- 包含 step-3.5-flash 模型（#1369，感谢 @hengm3467）

#### OpenClaw 增强

增强 OpenClaw 配置能力，提供更细粒度的控制和更好的供应商兼容性。

- 新增模型高级选项的输入类型（input type）选择下拉框（#1368，感谢 @liuxxxu）
- 在 `OpenClawProviderConfig` 中新增可选的 `authHeader` 布尔字段，支持供应商特定的认证头（如 Longcat），并重构表单状态以复用共享类型

#### 赞助商伙伴

- **Micu API**：新增 Micu API 赞助商及推广链接
- **XCodeAPI**：新增 XCodeAPI 赞助商
- **SiliconFlow**：新增 SiliconFlow（硅基流动）赞助商及推广链接
- **CTok**：新增 CTok 赞助商

### 变更

- **UCloud → Compshare**：将 UCloud 供应商更名为 Compshare（优云智算），支持三种语言（中/英/日）的完整国际化
- **Compshare 链接**：更新 Compshare 赞助商注册链接指向 coding-plan 页面
- **Gemini 模型升级**：供应商预设中的默认 Gemini 模型从 2.5-pro 升级到 3.1-pro

### Bug 修复

#### 通用配置与 UI

- 修复通用配置弹窗无限重复打开的循环问题，并新增草稿编辑支持以防止编辑过程中数据丢失
- 修复 Windows 下因左侧溢出导致工具栏紧凑模式不触发的问题（#1375，感谢 @zuoliangyu）
- 修复会话删除后搜索索引未与查询数据同步，导致列表显示过期的问题

#### 同步与数据

- 修复 WebDAV 同步恢复 `provider_health` 表时的外键约束失败

#### 供应商与预设

- 为 Longcat 供应商预设补充缺失的 `authHeader: true`（#1377，感谢 @wavever）
- 对齐 OpenClaw 工具权限配置与上游 schema（#1355，感谢 @bigsongeth）
- 修正 X-Code API URL，从 `www.x-code.cn` 改为 `x-code.cc`

#### i18n 与本地化

- 修复 Stream Check Toast 的 i18n 插值 key 与翻译占位符不匹配
- 修复代理启动 Toast 未正确插值地址和端口的问题（#1399，感谢 @Mason-mengze）
- 将 OpenCode API 格式标签从 "OpenAI" 改为 "OpenAI Responses"，更准确地反映实际格式

### 特别感谢

感谢以下贡献者为本版本做出的贡献！

@hengm3467 @liuxxxu @bigsongeth @zuoliangyu @wavever @Mason-mengze

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                       | 说明                                |
| ------------------------------------------ | ----------------------------------- |
| `CC-Switch-v3.12.1-Windows.msi`            | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.12.1-Windows-Portable.zip`   | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                               | 说明                                                      |
| ---------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.12.1-macOS.zip`      | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.12.1-macOS.tar.gz`   | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告，请先关闭，然后前往"系统设置" → "隐私与安全性" → 点击"仍要打开"，之后便可以正常打开

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.0] - 2026-03-09

> Stream Check 回归，OpenAI Responses API 上线，OpenClaw 与 WebDAV 迎来一次大升级

### 概览

CC Switch v3.12.0 是一个功能版本，重点提升供应商兼容性、OpenClaw 配置编辑体验、通用配置功能使用体验，以及同步与数据维护能力。本次恢复了增强稳定性后的 **模型健康检查（Stream Check）** UI，新增 **OpenAI Responses API** 格式转换，扩展了 **Ucloud**、**Micu**、**X-Code API**、**Novita**、**Bailian For Coding** 等供应商预设，并为 **WebDAV 同步** 引入双层版本控制。

### 重点内容

- **Stream Check 回归**：恢复模型健康检查 UI，新增首次使用确认，并修复 `openai_chat` 供应商检测
- **OpenAI Responses API**：新增 `api_format = "openai_responses"`，支持双向格式转换并整理共享转换逻辑，只需要在添加供应商的时候选择 Response 接口格式并开启代理接管，您就可以在 Claude Code 中使用 gpt 系列模型了！
- **OpenClaw 面板升级**：引入 JSON5 round-trip 配置编辑、配置健康提示、改进后的 Agent Model 选择和 User-Agent 开关
- **预设扩展**：补充 Ucloud、Micu、X-Code API、Novita、Bailian For Coding 预设，并新增 SiliconFlow partner badge 与模型角色标识
- **同步与维护增强**：新增 WebDAV protocol v2 + db-v6 双层版本、daily rollups、增量 auto-vacuum 和 sync-aware backup
- **通用配置功能使用体验优化**：现在通用配置片段更新之后，会在切换供应商时自动同步到新的供应商，不需要再手动勾选。

### 主要功能

#### 模型健康检查 Stream Check

恢复 Stream Check 面板，用于实时验证供应商可用性，增强供应商管理的可靠性。

- 恢复 Stream Check UI 面板，支持单个或批量检测供应商可用性
- 新增首次使用确认对话框，避免不支持健康检查的供应商报错误导用户
- 修复 `openai_chat` API 格式供应商的检测兼容性

#### OpenAI Responses API

新增 `openai_responses` API 格式，为使用 OpenAI Responses API 的供应商提供原生支持。

- 新增 `api_format = "openai_responses"` 供应商格式选项
- 支持 Anthropic Messages <-> OpenAI Responses API 双向格式转换
- 整理共享转换逻辑，减少重复代码

#### Bedrock 请求优化器

为 AWS Bedrock 供应商新增 PRE-SEND 阶段请求优化器，提升兼容性和性能。

- PRE-SEND thinking + cache injection 优化器（#1301，感谢 @keithyt06）

#### OpenClaw 配置增强

OpenClaw 配置编辑体验全面升级，支持更丰富的配置管理。

- JSON5 round-trip 写回：编辑配置时保留注释和格式
- EnvPanel 支持 JSON 编辑模式和 `tools.profile` 选择
- 新增配置校验提示和配置健康状态检查
- Agent 模型下拉框改进，支持从供应商预设填充推荐模型
- User-Agent 开关：可选在请求中附加 User-Agent 标识（默认关闭）
- Legacy timeout 配置自动迁移

#### 供应商预设 Preset

新增和扩展多组供应商预设，覆盖更多供应商和使用场景。

- **Ucloud**：新增 `endpointCandidates` 以及 OpenClaw 默认值，刷新 `templateValues` / `suggestedDefaults`
- **Micu**：新增预设默认值及 OpenClaw 推荐模型
- **X-Code API**：新增 Claude 预设及 `endpointCandidates`
- **Novita**：新增供应商预设（#1192，感谢 @Alex-wuhu）
- **Bailian For Coding**：新增供应商预设（#1263，感谢 @suki135246）
- **SiliconFlow**：新增 partner badge 标识
- **模型角色标识**：供应商预设支持模型角色 badge 显示

#### WebDAV 同步增强

WebDAV 同步引入双层版本控制，提升同步可靠性和数据安全性。

- 新增 WebDAV protocol v2 + db-v6 双层版本控制
- 切换 WebDAV auto-sync 时弹出确认对话框，防止误操作
- sync-aware backup：WebDAV 同步时使用 sync 变体备份，跳过仅本地使用的表数据

#### 用量与数据

用量统计和数据维护能力增强，数据管理更精细，极大降低数据库增长速度。

- Daily rollups：按天汇总用量数据，减少存储占用
- Auto-vacuum：增量式数据库清理，保持数据库健康
- UsageFooter 新增额外统计字段（#1137，感谢 @bugparty）

#### 其他新功能

- **会话删除**：按供应商清理会话记录，带路径安全校验
- **Claude auth field selector 恢复**：恢复认证字段选择器
- **Failover 开关独立显示**：将 failover toggle 从设置面板移到主页独立展示，并新增首次确认对话框
- **通用配置自动抽取**：首次运行时自动从 live config 中抽取通用配置片段
- **新供应商页面改进**：优化新建供应商页面体验（#1155，感谢 @wugeer）

### 架构改进

#### Common Config 运行时叠加

通用配置片段（Common Config Snippet）改为运行时叠加方式应用，不再物化写入每个供应商配置。

**变更前**：Common Config 内容在保存或切换时直接合并写入每个供应商的 `settings_config`。这导致公共配置被复制到每个供应商条目中，修改时需要逐一同步。

**变更后**：Common Config 仅在切换供应商写入 live 文件时以 runtime overlay 方式注入，供应商条目本身不包含公共配置。这意味着修改 Common Config 后立即生效，无需逐一更新每个供应商。

#### 通用配置首次自动抽取

首次运行时，如果数据库中尚无 Common Config Snippet，会自动从当前 live config 中抽取通用配置。这确保了从旧版本升级的用户不会丢失已有的通用配置设置。

#### 定期维护定时器整合

将 daily rollups 和 auto-vacuum 整合到统一的定期维护定时器中，避免多个独立定时器带来的资源竞争和复杂度。

### Bug 修复

#### 代理与流式转换

- 修复 OpenAI ChatCompletion -> Anthropic Messages 流式转换问题
- 新增 Codex `/responses/compact` 路由支持（#1194，感谢 @Tsukumi233）
- 改进 TOML 配置合并逻辑，避免键值丢失
- 改进 proxy forwarder 失败日志，增加更多诊断信息

#### 供应商预设修复

- X-Code 更名为 X-Code API，统一品牌命名
- 修复 SSSAiCode `/v1` 路径问题
- 移除 AICoding URL 错误的 `www` 前缀
- 优化新建供应商页面换行删除问题（#1155，感谢 @wugeer）

#### 平台修复

- 修复 cache hit token 统计缺失（#1244，感谢 @a1398394385）
- 修复最小化到托盘后一段时间自动退出的问题（#1245，感谢 @YewFence）

#### i18n 修复

- 补齐 69 个缺失翻译 key，清理剩余硬编码中文
- 修复 model test panel 的 i18n 问题
- 规范 JSON5 slash escaping，避免国际化字符串解析异常

#### UI 修复

- 修复 Skills 计数显示问题（#1295，感谢 @fzzv）
- 移除 endpoint speed test 的 HTTP 状态码显示，减少视觉噪音
- 修复 outline button 样式问题（#1222，感谢 @Sube-py）

### 性能优化

- OpenClaw 配置未变化时跳过无意义写入，减少磁盘 I/O

### 文档

- 重构用户手册以支持国际化，补齐 EN/JA 完整内容
- 新增 OpenClaw 使用说明，补完设置章节
- 新增 UCloud 赞助商信息
- 重组 docs 目录结构，同步 EN/ZH/JA README 的功能说明

### 说明与注意事项

- **Common Config 改为运行时叠加**：通用配置片段不再物化写入每个供应商配置，而是在切换时动态叠加。修改 Common Config 后立即生效，无需逐一更新供应商。
- **Stream Check 首次使用需确认**：首次使用模型健康检查时会弹出确认对话框，确认后方可使用。
- **OpenClaw User-Agent 开关默认关闭**：需要在 OpenClaw 配置中手动开启 User-Agent 标识附加功能。

### 特别感谢

感谢以下贡献者为本版本做出的贡献！

@keithyt06 @bugparty @Alex-wuhu @suki135246 @Tsukumi233 @wugeer @fzzv @Sube-py @a1398394385 @YewFence

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.12.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.12.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                                      |
| -------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.12.0-macOS.zip`    | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.12.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告，请先关闭，然后前往"系统设置" → "隐私与安全性" → 点击"仍要打开"，之后便可以正常打开

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.11.1] - 2026-02-28

> 回退部分键值合并、恢复通用配置片段与多项修复

### 概览

CC Switch v3.11.1 是一个修复版本，回退了 v3.11.0 中引入的**部分键值合并**架构，恢复经过验证的「**全量配置覆写 + 通用配置片段**」机制，同时修复了多个 UI 和平台兼容性问题。

### 重点内容

- **恢复全量配置覆写 + 通用配置片段**：因关键数据丢失问题回退部分键值合并，恢复完整配置快照写入和通用配置片段 UI
- **代理面板交互优化**：代理开关移入面板内部，接管选项一目了然
- **主题与紧凑模式修复**：「跟随系统」主题现可正确自动更新，紧凑模式退出恢复正常
- **Windows 兼容性**：禁用环境检查和一键安装，防止协议处理程序副作用

### 回退

#### 恢复全量配置覆写 + 通用配置片段

回退了 v3.11.0 中引入的部分键值合并重构（revert 992dda5c）。

**回退原因**：部分键值合并方案存在三个关键缺陷：
1. **切换时数据丢失**：非白名单的自定义字段在供应商切换时被静默丢弃
2. **回填永久剥离**：回填操作永久移除数据库中的非键字段，造成不可逆的数据丢失
3. **维护成本高**：「键字段」白名单需要随新配置项不断维护，容易遗漏

**恢复的内容**：
- 供应商切换时的完整配置快照写入（可预测的全量覆写）
- 通用配置片段 UI 及后端命令
- 6 个前端文件（3 个组件 + 3 个 hooks）

**迁移说明**：
- 如果你在 v3.11.0 中切换供应商后丢失了自定义字段，请重新导入配置或手动补回缺失的字段
- 通用配置片段功能已恢复——用它来定义切换供应商时需要保留的共享配置

### 变更

- **代理面板交互优化**：将代理开关从折叠面板标题移入面板内部，紧邻应用接管选项。确保用户启用代理后能立即看到接管配置，避免「只开代理不接管」的常见误操作
- **OpenCode/OpenClaw 手动导入**：移除启动时自动导入供应商配置的行为，改为在空状态页显示「导入当前配置」按钮，与 Claude/Codex/Gemini 保持一致

### 修复

- **「跟随系统」主题不自动更新**：改用 Tauri 原生主题追踪（`set_window_theme(None)`），使 WebView 的 `prefers-color-scheme` 媒体查询能正确响应 OS 主题切换
- **紧凑模式无法退出**：恢复 `toolbarRef` 上的 `flex-1` class，修复 `useAutoCompact` 的退出条件因宽度计算错误而永远不触发的问题
- **代理接管 Toast 显示 {{app}}**：为 proxy takeover 的 i18next `t()` 调用补充缺失的 `app` 插值参数
- **Windows 协议处理副作用**：在 Windows 上禁用环境检查和一键安装功能，防止协议处理程序注册引发的意外副作用

### 说明与注意事项

- **通用配置片段已恢复**：如果你在 v3.10.x 及更早版本中使用了此功能，它的工作方式与之前完全一致。用它来定义切换供应商时需要保留的共享配置。
- **v3.11.0 部分键值合并用户**：如果你在 v3.11.0 中切换供应商后发现配置字段丢失，请重新导入配置以恢复。

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.11.1-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.11.1-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                                      |
| -------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.11.1-macOS.zip`    | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.11.1-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现「未知开发者」警告，请先关闭，然后前往「系统设置」→「隐私与安全性」→ 点击「仍要打开」，之后便可以正常打开

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.11.0] - 2026-02-26

> OpenClaw 支持、会话管理器、备份管理与 50+ 项改进

### 概览

CC Switch v3.11.0 是一次大规模更新，新增第五个应用 **OpenClaw** 的完整管理支持，同时带来全新的**会话管理器**和**备份管理**功能。此外，**Oh My OpenCode (OMO) 集成**、供应商切换的**部分键值合并**架构升级、**设置页面重构**等多项改进使整体体验更加完善。

### 重点内容

- **OpenClaw 支持**：第五个受管理应用，含 13 个供应商预设、Env/Tools/AgentsDefaults 配置编辑器、Workspace 文件管理
- **会话管理器**：浏览五个应用的历史会话，支持目录导航和会话内搜索
- **备份管理**：独立备份面板，可配置策略、定时备份、迁移前自动备份
- **Oh My OpenCode 集成**：完整 OMO 配置管理，支持 OMO Slim 轻量模式
- **部分键值合并（⚠️ 破坏性变更）**：供应商切换改为仅替换供应商相关字段，保留用户的其余设置；"通用配置片段"功能因此移除
- **设置页面重构**：5 标签页布局，代码量减少约 40%
- **6 组新供应商预设**：AWS Bedrock、SSAI Code、CrazyRouter、AICoding 等
- **Thinking Budget Rectifier**：代理矫正器，更精细的 thinking budget 控制
- **主题切换动画**：圆形揭示过渡动画，视觉体验升级
- **WebDAV 自动同步**：支持自动同步与大文件防护

### 主要功能

#### OpenClaw 支持（新增第五应用）

CC Switch 新增对 OpenClaw 的完整管理支持，这是继 Claude Code、Codex、Gemini CLI、OpenCode 之后的第五个受管理应用。

- **供应商管理**：新增、编辑、切换、删除 OpenClaw 供应商，含 13 个内置预设
- **配置编辑器**：Env（环境变量）、Tools（工具）、AgentsDefaults（代理默认值）三个专属配置面板
- **Workspace 面板**：支持 HEARTBEAT/BOOTSTRAP/BOOT 文件管理及每日记忆
- **Additive 叠加模式**：支持配置叠加而非覆盖
- **默认模型按钮**：一键填充推荐模型，添加供应商时自动将建议模型注册到 allowlist
- **品牌与交互**：专属品牌图标、应用切换淡入淡出过渡动画
- **深链接支持**：通过 URL 导入 OpenClaw 供应商配置
- **完整国际化**：中/英/日三语全面支持

#### 会话管理器 Sessions

全新的会话管理器，帮助你浏览和检索历史会话记录。

- 支持浏览 Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw 五个应用的历史会话（#867，感谢 @TinsFox）
- 目录导航和会话内搜索
- 进入会话页面时默认过滤为当前应用，快速定位
- 并行目录扫描 + 头尾 JSONL 读取，优化加载性能

#### 备份管理 Backup

独立的备份管理面板，让数据安全更有保障。

- 可配置备份策略：最大备份数量、自动清理规则
- 运行时每小时定期自动备份
- 数据库迁移前自动备份，带回填警告提示
- 支持备份重命名和删除（含确认对话框）
- 备份文件名使用本地时间，更直观

#### Oh My OpenCode (OMO) 集成

完整的 Oh My OpenCode 配置文件管理。

- Agent 模型选择、Category 配置、推荐模型填充（#972，感谢 @yovinchen）
- 改进 Agent 模型选择 UX，修复 lowercase key 问题（#1004，感谢 @yovinchen）
- OMO Slim 轻量模式支持
- OMO 与 OMO Slim 互斥切换（数据库层级强制保证一致性）

#### 工作空间 Workspace

- 每日记忆文件全文搜索，按日期排序
- 目录路径可点击跳转，快速打开文件位置

#### 工具栏 Toolbar

- AppSwitcher 根据窗口宽度自动折叠为紧凑模式
- 紧凑模式切换平滑过渡动画

#### 设置 Settings

- 代理和用量功能新增首次使用确认对话框，避免误操作
- 新增 `enableLocalProxy` 开关，控制主页代理 UI 显示
- 更精细的本地环境检查：CLI 工具版本检测（#870，感谢 @kv-chiu）、Volta 路径检测（#969，感谢 @myjustify）

#### 供应商预设 Preset

- **AWS Bedrock**：支持 AKSK 和 API Key 两种认证方式（#1047，感谢 @keithyt06）
- **SSAI Code**：合作伙伴预设，覆盖五端
- **CrazyRouter**：合作伙伴预设及专属图标
- **AICoding**：合作伙伴预设及推广文案
- 更新国内模型供应商预设至最新版本
- Qwen Coder 重命名为百炼 (Bailian)（#965，感谢 @zhu-jl18）

#### 其他新功能

- **Thinking Budget Rectifier**：代理矫正器，更精细地控制 thinking budget 分配（#1005，感谢 @yovinchen）
- **WebDAV 自动同步**：支持自动同步配置，并增加大文件防护（#923，感谢 @clx20000410；#1043，感谢 @SaladDay）
- **主题切换动画**：圆形揭示过渡动画，视觉体验更流畅（#905，感谢 @funnytime75）
- **Claude 配置编辑器快速开关**：快速切换常用配置项（#1012，感谢 @JIA-ss）
- **动态端点提示**：根据 API 格式选择动态显示端点提示文本（#860，感谢 @zhu-jl18）
- **用量仪表盘增强**：自动刷新、更强健的数据格式化（#942，感谢 @yovinchen）
- **新增定价数据**：claude-opus-4-6 和 gpt-5.3-codex（#943，感谢 @yovinchen）
- **静默启动优化**：静默启动选项仅在开机启动开启时显示

### 架构改进

#### 部分键值合并（⚠️ 破坏性变更）

供应商切换从全量配置覆写改为部分键值合并策略（#1098）。

**变更前**：切换供应商时，整个 `settings_config` 会覆写到 live 配置文件。这意味着用户在 live 文件中手动添加的非供应商设置（插件配置、MCP 配置、权限设置等）会在每次切换时丢失。为了弥补这个问题，之前版本提供了"通用配置片段"功能，让用户定义每次切换时都会合并的公共配置。

**变更后**：切换供应商时，仅替换供应商相关的键值（API Key、端点、模型等），用户的其余设置完整保留。因此"通用配置片段"功能不再需要，已被移除。

**影响与迁移**：
- 如果你之前**没有使用**通用配置片段功能，此变更对你完全透明，切换体验只会更好
- 如果你之前**使用了**通用配置片段功能来保留自定义设置（如 MCP 配置、权限等），升级后这些设置会在切换时自动保留，无需额外操作
- 如果你利用通用配置片段做其他用途（如在切换时注入额外配置），请在升级后手动将这些配置写入 live 配置文件中

此次重构删除了 6 个前端文件（3 个组件 + 3 个 hooks）、约 150 行后端死代码。

#### 手动导入替代自动导入

启动时不再自动导入外部配置，改为手动点击"导入当前配置"按钮，避免意外覆盖用户数据。

#### OMO Variant 参数化

通过 `OmoVariant` 结构体参数化消除 OMO 模块约 250 行重复代码。

#### OMO 公共配置移除

删除二层合并系统，减少约 1,733 行代码，简化架构。

#### ProviderForm 拆分

ProviderForm 组件从 2,227 行减至 1,526 行，提取 5 个独立模块（opencodeFormUtils、useOmoModelSource、useOpencodeFormState、useOmoDraftState、useOpenclawFormState），可维护性显著提升。

#### MCP/Skills 共享组件

提取 AppCountBar、AppToggleGroup、ListItemRow 等共享组件，减少 MCP 和 Skills 面板的重复代码（#897，感谢 @PeanutSplash）。

#### 设置页面重构

设置页面重构为 5 标签页布局（通用 | 代理 | 高级 | 用量 | 关于），SettingsPage 代码从约 716 行减至约 426 行。

#### 其他改进

- 终端统一：全局设置统一终端选择，新增 WezTerm 支持
- Claude 模型引用从 4.5 更新到 4.6

### Bug 修复

#### 严重修复

- **Windows 主目录回归**：恢复默认主目录解析，防止 Git/MSYS 环境下数据库路径变更导致数据"丢失"
- **Linux 白屏**：禁用 AMD GPU 的 WebKitGTK 硬件加速，解决部分 Linux 系统启动白屏问题（#986，感谢 @ThendCN）
- **OpenAI Beta 参数**：不再为 `/v1/chat/completions` 添加 `?beta=true`，修复 Nvidia 等使用 OpenAI Chat 格式的供应商请求失败（#1052，感谢 @jnorthrup）
- **健康检查认证**：尊重供应商 `auth_mode` 设置，避免仅支持 Bearer 认证的代理服务健康检查失败（#824，感谢 @Jassy930）

#### 供应商预设修复

- 修复 OpenClaw `/v1` 前缀双重路径问题
- Opus 定价修正（$15/$75 → $5/$25）并升级到 4.6
- AIGoCode URL 统一为 `https://api.aigocode.com`
- Zhipu GLM 移除过时合作伙伴状态
- 新建 Claude 供应商时 API Key 输入框可见性恢复
- 非活跃供应商隐藏快速开关，显示上下文感知的 JSON 编辑器提示

#### OMO 修复

- omo-slim 分类检查补齐（add/form/mutation 路径）
- OMO Slim 供应商变更后正确失效查询缓存
- OMO agent/category 推荐模型与上游源同步
- "填充推荐"按钮失败时增加 toast 反馈
- 移除 OMO/OMO Slim 最后一个供应商的删除限制
- OpenCode 未配置模型时拒绝保存（#932，感谢 @yovinchen）

#### OpenClaw 修复

- 修复 25 个缺失 i18n key、替换 key={index} 为稳定 ID、深链接 additive 合并等代码审查问题
- EnvPanel 健壮性增强（NaN 守卫、使用条目键名而非数组索引）
- i18n 重复键合并，恢复供应商表单翻译

#### 平台修复

- Windows 静默启动时窗口闪烁（#901，感谢 @funnytime75）
- 标题栏暗黑模式跟随主题（#903，感谢 @funnytime75）
- Windows Skills 路径分隔符匹配（#868，感谢 @stmoonar）
- WSL 辅助函数条件编译

#### UI 修复

- 工具栏高度裁切导致 AppSwitcher 被遮挡
- 有新版本时显示更新徽章而非绿色对勾
- 仅 Claude/Codex 应用显示会话管理器按钮
- SQL 导入/导出卡片暗黑模式样式统一（#1067，感谢 @SaladDay）

#### 其他修复

- 会话管理器硬编码中文字符串替换为 i18n key
- Skill 文档 URL 分支和路径修正（#977，感谢 @yovinchen）
- OpenCode install.sh 安装路径检测补齐（#988，感谢 @zhu-jl18）
- Skill ZIP 符号链接解析修复（#1040，感谢 @yovinchen）
- MCP 表单补齐 OpenCode 复选框（#1026，感谢 @yovinchen）
- useProvidersQuery 中自动导入副作用移除

### 性能优化

- 会话面板并行目录扫描 + 头尾 JSONL 读取，大幅提升会话列表加载速度
- 移除 Tauri 本地 IPC 不必要的 query cache，减少内存占用

### 文档

- 赞助商更新：SSSAiCode、Crazyrouter、AICoding、Right Code、MiniMax
- 新增用户手册（#979，感谢 @yovinchen）

### 说明与注意事项

- **OpenClaw 为新支持的应用**：需要先安装 OpenClaw CLI 才能使用相关功能。
- **⚠️ 通用配置片段功能已移除**：由于供应商切换改为部分键值合并（仅替换 API Key、端点、模型等字段），用户的其余设置会自动保留，"通用配置片段"功能不再需要。详见上方"架构改进"章节的迁移说明。
- **自动导入已改为手动**：启动时不再自动导入外部配置，请在需要时手动点击"导入当前配置"。
- **OMO 与 OMO Slim 互斥**：同一时间只能启用其中一个，切换时另一个会自动禁用。
- **备份功能默认开启**：运行时每小时自动备份，可在备份面板调整策略。

### 特别感谢

感谢以下贡献者为本版本做出的贡献！

@TinsFox @keithyt06 @kv-chiu @SaladDay @jnorthrup @JIA-ss @clx20000410 @ThendCN @yovinchen @zhu-jl18 @myjustify @funnytime75 @PeanutSplash @Jassy930 @stmoonar

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.11.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.11.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                                      |
| -------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.11.0-macOS.zip`    | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.11.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告，请先关闭，然后前往"系统设置" → "隐私与安全性" → 点击"仍要打开"，之后便可以正常打开

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.10.0] - 2026-01-21

> OpenCode 支持、全局代理、Claude Rectifier 与多应用体验增强

### 概览

CC Switch v3.10.0 新增 OpenCode 支持，成为第四个受管理的 CLI 应用。
同时带来全局代理设置、Claude Rectifier（thinking 签名修正器）、健康检查增强、按供应商配置等多项重要功能，并对多应用工作流与终端体验做了全面改进。

### 重点内容

- OpenCode 支持：供应商、MCP 服务器、Skills 全面管理，首次启动自动导入
- 全局代理：为出站网络请求统一配置代理
- Claude Rectifier：thinking 签名修正器，兼容更多第三方 API
- 健康检查增强：可配置提示词、CLI 兼容请求
- 按供应商配置：支持供应商特定配置的持久化
- 应用可见性控制：自由显示/隐藏应用，托盘菜单同步更新
- 终端改进：供应商专属终端按钮、fnm 路径支持、跨平台安全启动
- WSL 工具检测：在 WSL 环境检测工具版本，并增加安全加固

### 主要功能

#### OpenCode 支持（新增第四应用）

- 完整的 OpenCode 供应商管理：新增、编辑、切换、删除
- MCP 服务器管理：与 Claude/Codex/Gemini 统一架构
- Skills 支持：OpenCode 也可使用 Skills 功能
- 首次启动自动导入：检测到已有 OpenCode 配置时自动导入
- 完整国际化：中/英/日三语支持（#695）

#### 全局代理（Global Proxy）

- 为所有出站网络请求配置统一代理（#596，感谢 @yovinchen）
- 支持 HTTP/HTTPS 代理协议
- 适用于需要代理访问外部 API 的网络环境

#### Claude Rectifier（Thinking 签名修正器）

- 自动修正 Claude API 的 thinking 签名（#595，感谢 @yovinchen）
- 解决部分第三方 API 网关返回的 thinking 块格式不兼容问题
- 在高级设置中可开启/关闭

#### 健康检查增强

- 可配置自定义提示词（prompt）用于流式健康检查（#623，感谢 @yovinchen）
- 支持 CLI 兼容请求格式，更好地模拟真实使用场景
- 提升故障检测的准确性

#### 按供应商配置（Per-Provider Config）

- 支持为每个供应商单独保存配置（#663，感谢 @yovinchen）
- 配置持久化：重启后保留供应商专属设置
- 适用于不同供应商需要不同配置的场景

#### 应用可见性控制

- 自由显示/隐藏任意应用（Gemini 默认隐藏）
- 托盘菜单自动同步可见性设置
- 隐藏的应用不会出现在主界面和托盘菜单中

#### Takeover Compact Mode

- 当显示 3 个及以上可见应用时，自动使用紧凑布局
- 优化多应用场景下的空间利用

#### 终端改进

- 供应商专属终端按钮：一键在终端中使用当前供应商（#564，感谢 @kkkman22）
- `fnm` 路径支持：自动识别 fnm 管理的 Node.js 路径
- 跨平台安全启动：改进 Windows/macOS/Linux 的终端启动逻辑

#### WSL 工具检测

- 在 WSL 环境中检测工具版本（#627，感谢 @yovinchen）
- 增加安全加固，防止命令注入风险

#### Skills 预设增强

- 新增 `baoyu-skills` 预设仓库
- 自动补充缺失的默认仓库，确保开箱即用

### 体验优化

- 键盘快捷键：按 `ESC` 快速返回/关闭面板（#670，感谢 @xxk8）
- 代理日志简化：输出更清晰易读（#585，感谢 @yovinchen）
- 定价编辑器 UX：统一使用 `FullScreenPanel` 风格
- 高级设置布局：Rectifier 区块移至 Failover 下方，逻辑更顺畅
- OpenRouter 兼容模式：默认禁用，UI 开关隐藏（减少干扰）

### Bug 修复

#### 代理与故障切换

- 启用自动故障切换时立即切换到 P1（而非等待下次请求）

#### 供应商管理

- 修复供应商编辑对话框保存后重新打开时数据过时的问题（#654，感谢 @YangYongAn）
- 修复切换预设时 baseUrl 和 apiKey 状态未重置的问题
- 修复端点自动选择状态未持久化的问题（#611，感谢 @yovinchen）
- 未设置图标颜色时自动应用默认颜色

#### 深链接

- 支持多端点导入（#597，感谢 @yovinchen）
- 优先使用 `GOOGLE_GEMINI_BASE_URL` 而非 `GEMINI_BASE_URL`

#### MCP

- WSL 目标路径跳过 `cmd /c` 包裹（#592，感谢 @cxyfer）

#### 用量模板

- 新增变量提示，修复验证问题（#628，感谢 @YangYongAn）
- 防止配置在供应商之间泄漏
- 用量区块偏移量根据操作按钮宽度自动适应（#613，感谢 @yovinchen）

#### Gemini

- 超时参数转换为 Gemini CLI 格式（#580，感谢 @cxyfer）

#### UI

- 修复 `FullScreenPanel` 中 Select 下拉框渲染问题

### 说明与注意事项

- **OpenCode 为新支持的应用**：需要先安装 OpenCode CLI 才能使用相关功能。
- **全局代理会影响所有出站请求**：包括用量查询、健康检查等网络操作。
- **Rectifier 功能为实验性**：如遇问题可在高级设置中关闭。

### 特别感谢

感谢 @yovinchen @YangYongAn @cxyfer @xxk8 @kkkman22 @Shuimo03 为本版本做出的贡献！
感谢 @libukai 设计的故障转移相关 UI，非常优雅！

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                     | 说明                                |
| ---------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.10.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.10.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                             | 说明                                                      |
| -------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.10.0-macOS.zip`    | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.10.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告，请先关闭，然后前往"系统设置" → "隐私与安全性" → 点击"仍要打开"，之后便可以正常打开

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.9.0] - 2026-01-07

> 本地 API 代理、自动故障切换、统一供应商与多应用工作流增强

### 概览

CC Switch v3.9.0 是 v3.9 测试版序列（`3.9.0-1`、`3.9.0-2`、`3.9.0-3`）的稳定版。
本次更新带来本地 API 代理（支持按应用接管）、自动故障切换、统一供应商（Universal Provider），并对 Claude Code / Codex / Gemini CLI 的稳定性与使用体验做了大量改进。

### 重点内容

- 本地 API 代理：Claude Code / Codex / Gemini CLI 统一接入
- 自动故障切换：熔断保护 + 每个应用独立的 failover 队列
- 统一供应商：一份配置可同步到多个应用（适合 NewAPI 等网关）
- Skills 相关增强：支持多应用、管理架构统一（SSOT + React Query）
- 通用配置片段：支持从编辑器内容或当前供应商提取可复用片段
- MCP 导入：支持从已安装应用导入 MCP servers
- 用量增强：自动刷新、缓存命中/创建指标、时区修复
- Linux 打包：新增 RPM 与 Flatpak 制品

### 主要功能

#### 本地 API 代理（Local API Proxy）

- 运行一个本地高性能 HTTP 代理服务（基于 Axum）
- 统一代理 Claude Code、Codex、Gemini CLI 的 API 请求
- 按应用接管：你可以分别控制每个应用是否走本地代理
- Live 配置接管：启用接管时，会备份并重定向 CLI 的 live 配置到本地代理
- 监控能力：记录请求日志与用量统计，便于排错与成本分析
- 错误请求日志：代理会记录失败请求的详细信息，便于定位问题（#401，感谢 @yovinchen）

#### 自动故障切换（Auto Failover / 熔断）

- 自动检测供应商异常并触发熔断保护
- 当前供应商不可用时自动切换到备用供应商
- 每个应用维护独立的 failover 队列，并实时追踪健康状态
- 当关闭故障切换时，超时/重试相关配置不会影响正常请求流程

#### Skills 管理

- Skills 支持 Claude Code 与 Codex 多应用使用，并提供旧结构到新结构的平滑迁移（#365、#378，感谢 @yovinchen）
- Skills 管理架构统一（SSOT + React Query），状态刷新与数据一致性更稳定
- 发现（Discovery）体验与性能改进：
  - 扫描时跳过隐藏目录
  - Discoverable skills 使用长生命周期缓存提升性能
  - 增加加载状态提示，导入/刷新等操作入口更显眼
  - 修复 Skills 仓库分支配置错误（#505，感谢 @kjasn）

#### 统一供应商（Universal Provider）

- 新增“跨应用共享”的供应商配置，可同步到 Claude/Codex/Gemini（#348，感谢 @Calcium-Ion）
- 适配支持多协议的 API 网关（例如 NewAPI）
- 同一个供应商下可按应用分别设置默认模型映射

#### 通用配置片段（Claude/Codex/Gemini）

- 维护一段“通用配置片段”，并将其合并/追加到启用该功能的供应商配置中
- 新增“提取通用配置片段”工作流：
  - 优先从编辑器当前内容提取（你正在编辑的内容）
  - 若未提供编辑器内容，则从当前激活的供应商提取
- Codex 场景提取更安全：
  - 自动移除 `model_provider`、`model` 以及整个 `model_providers` 表等供应商相关内容
  - 会保留 `[mcp_servers.*]` 下的 `base_url`，避免误伤 MCP 配置

#### MCP 管理

- 支持从已安装应用导入 MCP servers
- 同步更稳健：目标 CLI 未安装则跳过；无效的 Codex `config.toml` 可更优雅处理（#461，感谢 @majiayu000）
- Windows 兼容性：MCP 导出相关的 npx/npm 调用使用 `cmd /c` 包裹

#### 用量与计费数据

- 用量与计费增强：自动刷新、缓存命中/创建指标、时区修复，以及内置价格表更新（#508，感谢 @yovinchen）
- 深链支持：可通过 deeplink 导入用量查询配置（#400，感谢 @qyinter）
- 用量统计支持提取模型信息（#455，感谢 @yovinchen）
- 用量查询凭证支持从供应商配置回退（#360，感谢 @Sirhexs）

### 体验优化

- 供应商搜索过滤：按名称快速查找（#435，感谢 @TinsFox）
- 供应商图标颜色：支持为供应商图标设置自定义颜色，便于快速区分（#385，感谢 @yovinchen）
- 快捷键：`Cmd/Ctrl + ,` 打开设置（#436，感谢 @TinsFox）
- 可跳过 Claude Code 首次确认弹窗（可选）
- Toast 通知可关闭：切换提示与成功提示都支持关闭按钮（#350，感谢 @ForteScarlet）
- 点击更新徽章会自动跳转到 About 标签页
- 设置页 Tab 样式改进（#342，感谢 @wenyuanw）
- 更顺滑的切换动效：应用/视图淡入淡出与面板退出动画
- 代理接管激活时应用翡翠绿主题，便于一眼识别当前状态
- 深色模式可读性增强（表单与标签对比度等）
- FullScreenPanel 的窗口拖拽区域优化（#525，感谢 @zerob13）

### 平台说明

#### Windows

- 版本检查不再弹出终端窗口
- 改进窗口尺寸默认值（最小宽高）
- 修复部分设备启动黑屏问题（使用系统标题栏方案）
- 兼容旧 WebView：为 `crypto.randomUUID()` 增加降级方案

#### macOS

- 自启动使用 `.app bundle` 路径，避免弹出终端窗口（#462，感谢 @majiayu000）
- 托盘与标题栏相关体验优化

### 打包

- Linux：新增 RPM 与 Flatpak 打包目标，用于生成发布制品

### 说明与注意事项

- 安全增强：修复 JavaScript 执行器与用量脚本相关的安全问题（#151，感谢 @luojiyin1987）。
- 为降低导入风险，SQL 导入被限制为仅允许导入 CC Switch 自己导出的备份。
- Proxy 接管会修改 CLI 的 live 配置；CC Switch 会在重定向前自动备份 live 配置。如需回退，可关闭接管/停止代理，并在必要时从备份恢复。

### 特别感谢

特别感谢 @xunyu @deijing @su-fen 做出的支持和贡献，没有你们就没有这个版本！

### 下载与安装

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载对应版本。

#### 系统要求

| 系统    | 最低版本                      | 架构                                |
| ------- | ----------------------------- | ----------------------------------- |
| Windows | Windows 10 及以上             | x64                                 |
| macOS   | macOS 10.15 (Catalina) 及以上 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 见下表                        | x64                                 |

#### Windows

| 文件                                    | 说明                                |
| --------------------------------------- | ----------------------------------- |
| `CC-Switch-v3.9.0-Windows.msi`          | **推荐** - MSI 安装包，支持自动更新 |
| `CC-Switch-v3.9.0-Windows-Portable.zip` | 便携版，解压即用，不写入注册表      |

#### macOS

| 文件                            | 说明                                                      |
| ------------------------------- | --------------------------------------------------------- |
| `CC-Switch-v3.9.0-macOS.zip`    | **推荐** - 解压后拖入 Applications 即可，Universal Binary |
| `CC-Switch-v3.9.0-macOS.tar.gz` | 用于 Homebrew 安装和自动更新                              |

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告，请先关闭，然后前往"系统设置" → "隐私与安全性" → 点击"仍要打开"，之后便可以正常打开

#### Homebrew（MacOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| 发行版                                  | 推荐格式    | 安装方式                                                               |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` 或 `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` 或 `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 添加执行权限后直接运行，或使用 AUR                                     |
| 其他发行版 / 不确定                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |
| 沙箱隔离需求                            | `.flatpak`  | `flatpak install CC-Switch-*.flatpak`                                  |

---

## [3.8.0] - 2025-11-28

> 持久化架构升级，为云同步奠定基础

### 概览

CC Switch v3.8.0 是一次重大的架构升级版本，重构了数据持久化层和用户界面，为未来的云同步和本地代理功能奠定基础。

**提交数量**：从 v3.7.1 开始 51 个提交
**代码变更**：207 个文件，+17,297 / -6,870 行

### 重大更新

#### 持久化架构升级

从单一 JSON 文件存储迁移到 SQLite + JSON 双层架构，实现数据分层管理。

**架构变更**：

```
v3.7.x (旧)                      v3.8.0 (新)
┌─────────────────┐              ┌─────────────────────────────────┐
│  config.json    │              │  SQLite (可同步数据)             │
│  ┌───────────┐  │              │  ├─ providers     供应商配置     │
│  │ providers │  │              │  ├─ mcp_servers   MCP 服务器     │
│  │ mcp       │  │     ──>      │  ├─ prompts       提示词         │
│  │ prompts   │  │              │  ├─ skills        技能           │
│  │ settings  │  │              │  └─ settings      通用设置       │
│  └───────────┘  │              ├─────────────────────────────────┤
└─────────────────┘              │  JSON (设备级数据)               │
                                 │  └─ settings.json 本地设置       │
                                 │     ├─ 窗口位置                  │
                                 │     ├─ 路径覆盖                  │
                                 │     └─ 当前选中供应商 ID          │
                                 └─────────────────────────────────┘
```

**双层结构设计**：

| 层级     | 存储方式 | 数据类型                     | 同步策略   |
| -------- | -------- | ---------------------------- | ---------- |
| 云同步层 | SQLite   | 供应商、MCP、Prompts、Skills | 未来可同步 |
| 设备层   | JSON     | 窗口状态、本地路径、当前选择 | 保持本地   |

**技术实现**：

- **Schema 版本管理** - 支持数据库结构升级迁移
- **SQL 导入导出** - `backup.rs` 支持 SQL dump，便于云端存储
- **事务支持** - SQLite 原生事务保证数据一致性
- **自动迁移** - 首次启动自动从 `config.json` 迁移数据

**模块化重构**：

```
database/
├── mod.rs              核心 Database 结构体和初始化
├── schema.rs           表结构定义、Schema 版本迁移
├── backup.rs           SQL 导入导出、二进制快照备份
├── migration.rs        JSON → SQLite 数据迁移引擎
└── dao/                数据访问对象层
    ├── providers.rs    供应商 CRUD
    ├── mcp.rs          MCP 服务器 CRUD
    ├── prompts.rs      提示词 CRUD
    ├── skills.rs       Skills CRUD
    └── settings.rs     键值对设置存储
```

#### 全新用户界面

完整重构的 UI 设计，提供更现代化的视觉体验。

**视觉改进**：

- 重新设计的界面布局
- 统一的组件样式
- 更流畅的过渡动画
- 优化的视觉层次

**交互优化**：

- Header toolbar 重新设计
- ConfirmDialog 样式统一
- 禁用主视图 overscroll 弹跳效果
- 改进的表单验证反馈

**兼容性调整**：

- Tailwind CSS 从 v4 降级到 v3.4，提升浏览器兼容性

#### 日语支持

新增日语（日本語）界面支持，国际化语言扩展到三种。

**支持语言**：

- 简体中文
- English
- 日本語（新增）

### 新增功能

#### Skills 递归扫描

Skills 管理系统支持递归扫描仓库目录，自动发现嵌套的技能文件。

**改进内容**：

- 支持多层目录结构
- 自动发现所有 `SKILL.md` 文件
- 允许不同仓库的同名技能（使用完整路径去重）

#### 供应商图标配置

供应商预设支持自定义图标配置。

**功能特性**：

- 预设供应商包含默认图标
- 复制供应商时保留图标设置
- 图标颜色自定义

#### 表单验证增强

供应商表单新增必填字段验证，提供更友好的错误提示。

**改进内容**：

- 必填字段实时校验
- 统一使用 Toast 通知显示验证错误
- 更清晰的错误信息

#### 开机自启

新增开机自动启动功能，支持 Windows、macOS 和 Linux 三个平台。

**功能特性**：

- 在设置中一键开启/关闭
- 使用平台原生 API 实现
- Windows 使用注册表、macOS 使用 LaunchAgent、Linux 使用 XDG autostart

#### 新增供应商预设

- **MiniMax** - 官方合作伙伴

### Bug 修复

#### 关键修复

**自定义端点丢失问题**

修复更新供应商时自定义请求地址意外丢失的问题。

- 根因：`INSERT OR REPLACE` 在 SQLite 底层执行 `DELETE + INSERT`，触发外键级联删除
- 修复：改用 `UPDATE` 语句更新已存在的供应商

**Gemini 配置问题**

- 修复自定义供应商环境变量未正确写入 `.env` 文件
- 修复安全认证配置错误写入到其他配置文件

**供应商验证问题**

- 修复当前供应商 ID 不存在时的验证错误
- 修复供应商复制时图标字段丢失

#### 平台兼容性

**Linux**

- 解决 WebKitGTK DMA-BUF 渲染问题
- 保留用户 `.desktop` 文件自定义

#### 其他修复

- 修复切换应用时的冗余用量查询
- 修复 DMXAPI 预设使用错误的认证令牌字段
- 修复深链接组件缺少翻译键
- 修复用量脚本模板初始化逻辑

### 技术改进

#### 架构重构

**供应商服务模块化**：

```
services/provider/
├── mod.rs          核心服务 - add/update/delete/switch/validate
├── live.rs         Live 配置文件操作
├── gemini_auth.rs  Gemini 认证类型检测
├── endpoints.rs    自定义端点管理
└── usage.rs        用量脚本执行
```

**深链接模块化**：

```
deeplink/
├── mod.rs       模块导出
├── parser.rs    URL 解析
├── provider.rs  供应商导入逻辑
├── mcp.rs       MCP 导入逻辑
├── prompt.rs    提示词导入
├── skill.rs     Skills 导入
└── utils.rs     工具函数
```

#### 代码质量

**清理工作**：

- 移除 JSON 时代遗留的导入导出死代码
- 移除未使用的 MCP 类型导出
- 统一错误处理方式

**测试更新**：

- 迁移测试到 SQLite 数据库架构
- 更新组件测试匹配当前实现
- 修复 MSW handlers 适配新 API

### 技术统计

```
总体变更：
- 提交数：51
- 文件数：207 个文件变更
- 新增：+17,297 行
- 删除：-6,870 行
- 净增：+10,427 行

提交类型分布：
- fix：25 个（Bug 修复）
- refactor：11 个（代码重构）
- feat：9 个（新功能）
- test：1 个（测试）
- 其他：5 个

改动区域分布：
- 前端源码：112 个文件
- Rust 后端：63 个文件
- 测试文件：20 个文件
- 国际化文件：3 个文件
```

### 迁移说明

#### 从 v3.7.x 升级

**自动迁移** - 首次启动时自动执行：

1. 检测 `config.json` 是否存在
2. 在事务中迁移所有数据到 SQLite
3. 设备级设置迁移到 `settings.json`
4. 显示迁移成功通知

**数据安全**：

- 原 `config.json` 文件保留不删除
- 迁移失败时显示错误对话框，保留`config.json`
- 支持 Dry-run 模式验证迁移逻辑

### 下载与安装

#### 系统要求

- **Windows**：Windows 10+
- **macOS**：macOS 10.15（Catalina）+
- **Linux**：Ubuntu 22.04+ / Debian 11+ / Fedora 34+

#### 下载链接

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载：

- **Windows**：`CC-Switch-v3.8.0-Windows.msi` 或 `-Portable.zip`
- **macOS**：`CC-Switch-v3.8.0-macOS.tar.gz` 或 `.zip`
- **Linux**：`CC-Switch-v3.8.0-Linux.AppImage` 或 `.deb`

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

### 致谢

#### 贡献者

感谢所有让这个版本成为可能的贡献者：

- [@YoVinchen](https://github.com/YoVinchen) - UI 和数据库重构
- [@farion1231](https://github.com/farion1231) - BUG 修复和功能增强
- 社区成员的测试和反馈

#### 赞助商

**智谱AI** - GLM CODING PLAN 赞助商
[使用此链接购买可享九折优惠](https://www.bigmodel.cn/claude-code?ic=RRVJPB5SII)

**PackyCode** - API 中转服务合作伙伴
[使用 "cc-switch" 优惠码注册享 9 折优惠](https://www.packyapi.com/register?aff=cc-switch)

**闪电说** - 本地优先的 AI 语音输入法
[免费下载](https://shandianshuo.cn) Mac/Win 双平台

**MiniMax** - MiniMax M2 CODING PLAN 赞助商
[黑五优惠进行中，套餐9.9元起](https://platform.minimaxi.com/subscribe/coding-plan)

### 反馈与支持

- **问题反馈**：[GitHub Issues](https://github.com/farion1231/cc-switch/issues)
- **讨论**：[GitHub Discussions](https://github.com/farion1231/cc-switch/discussions)
- **文档**：[README](https://github.com/farion1231/cc-switch/blob/main/README_ZH.md)
- **更新日志**：[CHANGELOG.md](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)

### 未来展望

**v3.9.0 预览**（暂定）：

- 本地代理功能

敬请期待更多更新！

**Happy Coding!**

---

## [3.7.1] - 2025-11-22

> 稳定性增强与用户体验改进

### v3.7.1 更新内容

**代码变更**：17 个文件，+524 / -81 行

#### Bug 修复

- **修复 Skills 第三方仓库安装失败** (#268)
  修复使用自定义子目录的 skills 仓库无法安装的问题，支持类似 `ComposioHQ/awesome-claude-skills` 这样带子目录的仓库

- **修复 Gemini 配置持久化问题**
  解决在 Gemini 表单中编辑 settings.json 后，切换供应商时修改丢失的问题

- **防止对话框意外关闭**
  添加点击遮罩时的保护，避免误操作导致表单数据丢失，影响所有 11 个对话框组件

#### 新增功能

- **Gemini 配置目录支持** (#255)
  在设置中添加 Gemini 配置目录选项，支持自定义 `~/.gemini/` 路径

- **ArchLinux 安装支持** (#259)
  添加 AUR 安装方式：`paru -S cc-switch-bin`

#### 改进

- **Skills 错误消息国际化增强**
  新增 28+ 条详细错误消息（中英文），提供具体的解决建议，下载超时从 15 秒延长到 60 秒

- **代码格式化**
  应用统一的 Rust 和 TypeScript 代码格式化标准

#### 下载

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载最新版本

### v3.7.0 完整更新说明

> 从供应商切换器到 AI CLI 一体化管理平台

**提交数量**：从 v3.6.0 开始 85 个提交
**代码变更**：152 个文件，+18,104 / -3,732 行

### 新增功能

#### Gemini CLI 集成

完整支持 Google Gemini CLI，成为第三个支持的应用（Claude Code、Codex、Gemini）。

**核心能力**：

- **双文件配置** - 同时支持 `.env` 和 `settings.json` 格式
- **自动检测** - 自动检测 `GOOGLE_GEMINI_BASE_URL`、`GEMINI_MODEL` 等环境变量
- **完整 MCP 支持** - 为 Gemini 提供完整的 MCP 服务器管理
- **深度链接集成** - 通过 `ccswitch://` 协议导入配置
- **系统托盘** - 从托盘菜单快速切换

**供应商预设**：

- **Google Official** - 支持 OAuth 认证
- **PackyCode** - 合作伙伴集成
- **自定义** - 完全自定义支持

**技术实现**：

- 新增后端模块：`gemini_config.rs`（20KB）、`gemini_mcp.rs`
- 表单与环境编辑器同步
- 双文件原子写入

#### MCP v3.7.0 统一架构

MCP 管理系统完整重构，实现跨应用统一管理。

**架构改进**：

- **统一管理面板** - 单一界面管理 Claude/Codex/Gemini MCP 服务器
- **SSE 传输类型** - 新增 Server-Sent Events 支持
- **智能解析器** - 容错性 JSON 解析
- **格式修正** - 自动修复 Codex `[mcp_servers]` 格式
- **扩展字段** - 保留自定义 TOML 字段

**用户体验**：

- 表单中的默认应用选择
- JSON 格式化器用于验证
- 改进的视觉层次
- 更好的错误消息

**导入/导出**：

- 统一从三个应用导入
- 双向同步
- 状态保持

#### Claude Skills 管理系统

**约 2,000 行代码** - 完整的技能生态平台。

**GitHub 集成**：

- 从 GitHub 仓库自动扫描技能
- 预配置仓库：
  - `ComposioHQ/awesome-claude-skills` - 精选集合
  - `anthropics/skills` - Anthropic 官方技能
  - `cexll/myclaude` - 社区贡献
- 添加自定义仓库
- 子目录扫描支持（`skillsPath`）

**生命周期管理**：

- **发现** - 自动检测 `SKILL.md` 文件
- **安装** - 一键安装到 `~/.claude/skills/`
- **卸载** - 安全移除并跟踪状态
- **更新** - 检查更新（基础设施已就绪）

**技术架构**：

- **后端**：`SkillService`（526 行）集成 GitHub API
- **前端**：SkillsPage、SkillCard、RepoManager
- **UI 组件**：Badge、Card、Table（shadcn/ui）
- **状态**：持久化存储在 `config.json`
- **国际化**：47+ 个翻译键

#### Prompts 管理系统

**约 1,300 行代码** - 完整的系统提示词管理。

**多预设管理**：

- 创建无限数量的提示词预设
- 快速在预设间切换
- 同时只能激活一个提示词
- 活动提示词删除保护

**跨应用支持**：

- **Claude**：`~/.claude/CLAUDE.md`
- **Codex**：`~/.codex/AGENTS.md`
- **Gemini**：`~/.gemini/GEMINI.md`

**Markdown 编辑器**：

- 完整的 CodeMirror 6 集成
- 语法高亮
- 暗色主题（One Dark）
- 实时预览

**智能同步**：

- **自动写入** - 立即写入 live 文件
- **回填保护** - 切换前保存当前内容
- **自动导入** - 首次启动从 live 文件导入
- **修改保护** - 保留手动修改

**技术实现**：

- **后端**：`PromptService`（213 行）
- **前端**：PromptPanel（177）、PromptFormModal（160）、MarkdownEditor（159）
- **Hooks**：usePromptActions（152 行）
- **国际化**：41+ 个翻译键

#### 深度链接协议（ccswitch://）

通过 URL 方案一键导入供应商配置。

**功能特性**：

- 所有平台的协议注册
- 从共享链接导入
- 生命周期集成
- 安全验证

#### 环境变量冲突检测

智能检测和管理配置冲突。

**检测范围**：

- **Claude & Codex** - 跨应用冲突
- **Gemini** - 自动发现
- **MCP** - 服务器配置冲突

**管理功能**：

- 可视化冲突指示器
- 解决建议
- 覆盖警告
- 更改前备份

### 改进优化

#### 供应商管理

**新增预设**：

- **DouBaoSeed** - 字节跳动的豆包
- **Kimi For Coding** - 月之暗面
- **BaiLing** - 百灵 AI
- **移除 AnyRouter** - 避免误导

**增强功能**：

- Codex 和 Gemini 的模型名称配置
- 供应商备注字段用于组织
- 增强的预设元数据

#### 配置管理

- **通用配置迁移** - 从 localStorage 迁移到 `config.json`
- **统一持久化** - 跨所有应用共享
- **自动导入** - 首次启动配置导入
- **回填优先级** - 正确处理 live 文件

#### UI/UX 改进

**设计系统**：

- **macOS 原生** - 与系统对齐的配色方案
- **窗口居中** - 默认居中位置
- **视觉优化** - 改进的间距和层次

**交互优化**：

- **密码输入** - 修复 Edge/IE 显示按钮
- **URL 溢出** - 修复卡片溢出
- **错误复制** - 可复制到剪贴板的错误
- **托盘同步** - 实时拖放同步

### Bug 修复

#### 关键修复

- **用量脚本验证** - 边界检查
- **Gemini 验证** - 放宽约束
- **TOML 解析** - CJK 引号处理
- **MCP 字段** - 自定义字段保留
- **白屏** - FormLabel 崩溃修复

#### 稳定性

- **托盘安全** - 模式匹配替代 unwrap
- **错误隔离** - 托盘失败不阻塞操作
- **导入分类** - 正确的类别分配

#### UI 修复

- **模型占位符** - 移除误导性提示
- **Base URL** - 第三方供应商自动填充
- **拖拽排序** - 托盘菜单同步

### 技术改进

#### 架构

**MCP v3.7.0**：

- 移除遗留代码（约 1,000 行）
- 统一初始化结构
- 保持向后兼容性
- 全面的代码格式化

**平台兼容性**：

- Windows winreg API 修复（v0.52）
- 安全模式匹配（无 `unwrap()`）
- 跨平台托盘处理

#### 配置

**同步机制**：

- 跨所有应用的 MCP 同步
- Gemini 表单-编辑器同步
- 双文件读取（.env + settings.json）

**验证增强**：

- 输入边界检查
- TOML 引号规范化（CJK）
- 自定义字段保留
- 增强的错误消息

#### 代码质量

**类型安全**：

- 完整的 TypeScript 覆盖
- Rust 类型改进
- API 契约验证

**测试**：

- 简化的断言
- 更好的测试覆盖
- 集成测试更新

**依赖项**：

- Tauri 2.8.x
- Rust：`anyhow`、`zip`、`serde_yaml`、`tempfile`
- 前端：CodeMirror 6 包
- winreg 0.52（Windows）

### 技术统计

```
总体变更：
- 提交数：85
- 文件数：152 个文件变更
- 新增：+18,104 行
- 删除：-3,732 行

新增模块：
- Skills 管理：2,034 行（21 个文件）
- Prompts 管理：1,302 行（20 个文件）
- Gemini 集成：约 1,000 行
- MCP 重构：约 3,000 行重构

代码分布：
- 后端（Rust）：约 4,500 行新增
- 前端（React）：约 3,000 行新增
- 配置：约 1,500 行重构
- 测试：约 500 行
```

### 战略定位

#### 从工具到平台

v3.7.0 代表了 CC Switch 定位的转变：

| 方面     | v3.6           | v3.7.0                  |
| -------- | -------------- | ----------------------- |
| **身份** | 供应商切换器   | AI CLI 管理平台         |
| **范围** | 配置管理       | 生态系统管理            |
| **应用** | Claude + Codex | Claude + Codex + Gemini |
| **能力** | 切换配置       | 扩展能力（Skills）      |
| **定制** | 手动编辑       | 可视化管理（Prompts）   |
| **集成** | 孤立应用       | 统一管理（MCP）         |

#### AI CLI 管理六大支柱

1. **配置管理** - 供应商切换和管理
2. **能力扩展** - Skills 安装和生命周期
3. **行为定制** - 系统提示词预设
4. **生态集成** - 深度链接和共享
5. **多 AI 支持** - Claude/Codex/Gemini
6. **智能检测** - 冲突预防

### 下载与安装

#### 系统要求

- **Windows**：Windows 10+
- **macOS**：macOS 10.15（Catalina）+
- **Linux**：Ubuntu 22.04+ / Debian 11+ / Fedora 34+ / ArchLinux

#### 下载链接

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载：

- **Windows**：`CC-Switch-Windows.msi` 或 `-Portable.zip`
- **macOS**：`CC-Switch-macOS.tar.gz` 或 `.zip`
- **Linux**：`CC-Switch-Linux.AppImage` 或 `.deb`
- **ArchLinux**：`paru -S cc-switch-bin`

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

### 迁移说明

#### 从 v3.6.x 升级

**自动迁移** - 无需任何操作，配置完全兼容

#### 从 v3.1.x 或更早版本升级

**需要两步迁移**：

1. 首先升级到 v3.2.x（执行一次性迁移）
2. 然后升级到 v3.7.0

#### 新功能

- **Skills**：无需迁移，全新开始
- **Prompts**：首次启动时从 live 文件自动导入
- **Gemini**：需要单独安装 Gemini CLI
- **MCP v3.7.0**：与之前的配置向后兼容

### 致谢

#### 贡献者

感谢所有让这个版本成为可能的贡献者：

- [@YoVinchen](https://github.com/YoVinchen) - Skills & Prompts & Gemini 集成实现
- [@farion1231](https://github.com/farion1231) - 从开发沦为 issue 回复机
- 社区成员的测试和反馈

#### 赞助商

**智谱AI** - GLM CODING PLAN 赞助商
[使用此链接购买可享九折优惠](https://www.bigmodel.cn/claude-code?ic=RRVJPB5SII)

**PackyCode** - API 中转服务合作伙伴
[使用 "cc-switch" 优惠码注册享 9 折优惠](https://www.packyapi.com/register?aff=cc-switch)

**闪电说** - 本地优先的 AI 语音输入法
[免费下载](https://shandianshuo.cn) Mac/Win 双平台

### 反馈与支持

- **问题反馈**：[GitHub Issues](https://github.com/farion1231/cc-switch/issues)
- **讨论**：[GitHub Discussions](https://github.com/farion1231/cc-switch/discussions)
- **文档**：[README](https://github.com/farion1231/cc-switch/blob/main/README_ZH.md)
- **更新日志**：[CHANGELOG.md](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)

### 未来展望

**v3.8.0 预览**（暂定）：

- 本地代理功能

敬请期待更多更新！

**Happy Coding!**

---

## [3.7.0] - 2025-11-19

> 从供应商切换器到 AI CLI 一体化管理平台

### 概览

CC Switch v3.7.0 新增六大核心功能，新增超过 18,000 行代码。

**提交数量**：从 v3.6.0 开始 85 个提交
**代码变更**：152 个文件，+18,104 / -3,732 行

### 新增功能

#### Gemini CLI 集成

完整支持 Google Gemini CLI，成为第三个支持的应用（Claude Code、Codex、Gemini）。

**核心能力**：

- **双文件配置** - 同时支持 `.env` 和 `settings.json` 格式
- **自动检测** - 自动检测 `GOOGLE_GEMINI_BASE_URL`、`GEMINI_MODEL` 等环境变量
- **完整 MCP 支持** - 为 Gemini 提供完整的 MCP 服务器管理
- **深度链接集成** - 通过 `ccswitch://` 协议导入配置
- **系统托盘** - 从托盘菜单快速切换

**供应商预设**：

- **Google Official** - 支持 OAuth 认证
- **PackyCode** - 合作伙伴集成
- **自定义** - 完全自定义支持

**技术实现**：

- 新增后端模块：`gemini_config.rs`（20KB）、`gemini_mcp.rs`
- 表单与环境编辑器同步
- 双文件原子写入

#### MCP v3.7.0 统一架构

MCP 管理系统完整重构，实现跨应用统一管理。

**架构改进**：

- **统一管理面板** - 单一界面管理 Claude/Codex/Gemini MCP 服务器
- **SSE 传输类型** - 新增 Server-Sent Events 支持
- **智能解析器** - 容错性 JSON 解析
- **格式修正** - 自动修复 Codex `[mcp_servers]` 格式
- **扩展字段** - 保留自定义 TOML 字段

**用户体验**：

- 表单中的默认应用选择
- JSON 格式化器用于验证
- 改进的视觉层次
- 更好的错误消息

**导入/导出**：

- 统一从三个应用导入
- 双向同步
- 状态保持

#### Claude Skills 管理系统

**约 2,000 行代码** - 完整的技能生态平台。

**GitHub 集成**：

- 从 GitHub 仓库自动扫描技能
- 预配置仓库：
  - `ComposioHQ/awesome-claude-skills` - 精选集合
  - `anthropics/skills` - Anthropic 官方技能
  - `cexll/myclaude` - 社区贡献
- 添加自定义仓库
- 子目录扫描支持（`skillsPath`）

**生命周期管理**：

- **发现** - 自动检测 `SKILL.md` 文件
- **安装** - 一键安装到 `~/.claude/skills/`
- **卸载** - 安全移除并跟踪状态
- **更新** - 检查更新（基础设施已就绪）

**技术架构**：

- **后端**：`SkillService`（526 行）集成 GitHub API
- **前端**：SkillsPage、SkillCard、RepoManager
- **UI 组件**：Badge、Card、Table（shadcn/ui）
- **状态**：持久化存储在 `skills.json`
- **国际化**：47+ 个翻译键

#### Prompts 管理系统

**约 1,300 行代码** - 完整的系统提示词管理。

**多预设管理**：

- 创建无限数量的提示词预设
- 快速在预设间切换
- 同时只能激活一个提示词
- 活动提示词删除保护

**跨应用支持**：

- **Claude**：`~/.claude/CLAUDE.md`
- **Codex**：`~/.codex/AGENTS.md`
- **Gemini**：`~/.gemini/GEMINI.md`

**Markdown 编辑器**：

- 完整的 CodeMirror 6 集成
- 语法高亮
- 暗色主题（One Dark）
- 实时预览

**智能同步**：

- **自动写入** - 立即写入 live 文件
- **回填保护** - 切换前保存当前内容
- **自动导入** - 首次启动从 live 文件导入
- **修改保护** - 保留手动修改

**技术实现**：

- **后端**：`PromptService`（213 行）
- **前端**：PromptPanel（177）、PromptFormModal（160）、MarkdownEditor（159）
- **Hooks**：usePromptActions（152 行）
- **国际化**：41+ 个翻译键

#### 深度链接协议（ccswitch://）

通过 URL 方案一键导入供应商配置。

**功能特性**：

- 所有平台的协议注册
- 从共享链接导入
- 生命周期集成
- 安全验证

#### 环境变量冲突检测

智能检测和管理配置冲突。

**检测范围**：

- **Claude & Codex** - 跨应用冲突
- **Gemini** - 自动发现
- **MCP** - 服务器配置冲突

**管理功能**：

- 可视化冲突指示器
- 解决建议
- 覆盖警告
- 更改前备份

### 改进优化

#### 供应商管理

**新增预设**：

- **DouBaoSeed** - 字节跳动的豆包
- **Kimi For Coding** - 月之暗面
- **BaiLing** - 百灵 AI
- **移除 AnyRouter** - 避免误导

**增强功能**：

- Codex 和 Gemini 的模型名称配置
- 供应商备注字段用于组织
- 增强的预设元数据

#### 配置管理

- **通用配置迁移** - 从 localStorage 迁移到 `config.json`
- **统一持久化** - 跨所有应用共享
- **自动导入** - 首次启动配置导入
- **回填优先级** - 正确处理 live 文件

#### UI/UX 改进

**设计系统**：

- **macOS 原生** - 与系统对齐的配色方案
- **窗口居中** - 默认居中位置
- **视觉优化** - 改进的间距和层次

**交互优化**：

- **密码输入** - 修复 Edge/IE 显示按钮
- **URL 溢出** - 修复卡片溢出
- **错误复制** - 可复制到剪贴板的错误
- **托盘同步** - 实时拖放同步

### Bug 修复

#### 关键修复

- **用量脚本验证** - 边界检查
- **Gemini 验证** - 放宽约束
- **TOML 解析** - CJK 引号处理
- **MCP 字段** - 自定义字段保留
- **白屏** - FormLabel 崩溃修复

#### 稳定性

- **托盘安全** - 模式匹配替代 unwrap
- **错误隔离** - 托盘失败不阻塞操作
- **导入分类** - 正确的类别分配

#### UI 修复

- **模型占位符** - 移除误导性提示
- **Base URL** - 第三方供应商自动填充
- **拖拽排序** - 托盘菜单同步

### 技术改进

#### 架构

**MCP v3.7.0**：

- 移除遗留代码（约 1,000 行）
- 统一初始化结构
- 保持向后兼容性
- 全面的代码格式化

**平台兼容性**：

- Windows winreg API 修复（v0.52）
- 安全模式匹配（无 `unwrap()`）
- 跨平台托盘处理

#### 配置

**同步机制**：

- 跨所有应用的 MCP 同步
- Gemini 表单-编辑器同步
- 双文件读取（.env + settings.json）

**验证增强**：

- 输入边界检查
- TOML 引号规范化（CJK）
- 自定义字段保留
- 增强的错误消息

#### 代码质量

**类型安全**：

- 完整的 TypeScript 覆盖
- Rust 类型改进
- API 契约验证

**测试**：

- 简化的断言
- 更好的测试覆盖
- 集成测试更新

**依赖项**：

- Tauri 2.8.x
- Rust：`anyhow`、`zip`、`serde_yaml`、`tempfile`
- 前端：CodeMirror 6 包
- winreg 0.52（Windows）

### 技术统计

```
总体变更：
- 提交数：85
- 文件数：152 个文件变更
- 新增：+18,104 行
- 删除：-3,732 行

新增模块：
- Skills 管理：2,034 行（21 个文件）
- Prompts 管理：1,302 行（20 个文件）
- Gemini 集成：约 1,000 行
- MCP 重构：约 3,000 行重构

代码分布：
- 后端（Rust）：约 4,500 行新增
- 前端（React）：约 3,000 行新增
- 配置：约 1,500 行重构
- 测试：约 500 行
```

### 战略定位

#### 从工具到平台

v3.7.0 代表了 CC Switch 定位的转变：

| 方面     | v3.6           | v3.7.0                  |
| -------- | -------------- | ----------------------- |
| **身份** | 供应商切换器   | AI CLI 管理平台         |
| **范围** | 配置管理       | 生态系统管理            |
| **应用** | Claude + Codex | Claude + Codex + Gemini |
| **能力** | 切换配置       | 扩展能力（Skills）      |
| **定制** | 手动编辑       | 可视化管理（Prompts）   |
| **集成** | 孤立应用       | 统一管理（MCP）         |

#### AI CLI 管理六大支柱

1. **配置管理** - 供应商切换和管理
2. **能力扩展** - Skills 安装和生命周期
3. **行为定制** - 系统提示词预设
4. **生态集成** - 深度链接和共享
5. **多 AI 支持** - Claude/Codex/Gemini
6. **智能检测** - 冲突预防

### 下载与安装

#### 系统要求

- **Windows**：Windows 10+
- **macOS**：macOS 10.15（Catalina）+
- **Linux**：Ubuntu 22.04+ / Debian 11+ / Fedora 34+

#### 下载链接

访问 [Releases](https://github.com/farion1231/cc-switch/releases/latest) 下载：

- **Windows**：`CC-Switch-v3.7.0-Windows.msi` 或 `-Portable.zip`
- **macOS**：`CC-Switch-v3.7.0-macOS.tar.gz` 或 `.zip`
- **Linux**：`CC-Switch-v3.7.0-Linux.AppImage` 或 `.deb`

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

### 迁移说明

#### 从 v3.6.x 升级

**自动迁移** - 无需任何操作，配置完全兼容

#### 从 v3.1.x 或更早版本升级

**需要两步迁移**：

1. 首先升级到 v3.2.x（执行一次性迁移）
2. 然后升级到 v3.7.0

#### 新功能

- **Skills**：无需迁移，全新开始
- **Prompts**：首次启动时从 live 文件自动导入
- **Gemini**：需要单独安装 Gemini CLI
- **MCP v3.7.0**：与之前的配置向后兼容

### 致谢

#### 贡献者

感谢所有让这个版本成为可能的贡献者：

- [@YoVinchen](https://github.com/YoVinchen) - Skills & Prompts & Geimini 集成实现
- [@farion1231](https://github.com/farion1231) - 从开发沦为 issue 回复机
- 社区成员的测试和反馈

#### 赞助商

**Z.ai** - GLM CODING PLAN 赞助商
[通过此链接获得 10% 折扣](https://z.ai/subscribe?ic=8JVLJQFSKB)

**PackyCode** - API 中继服务合作伙伴
[使用 "cc-switch" 代码注册可享受 10% 折扣](https://www.packyapi.com/register?aff=cc-switch)

### 反馈与支持

- **问题反馈**：[GitHub Issues](https://github.com/farion1231/cc-switch/issues)
- **讨论**：[GitHub Discussions](https://github.com/farion1231/cc-switch/discussions)
- **文档**：[README](https://github.com/farion1231/cc-switch/blob/main/README_ZH.md)
- **更新日志**：[CHANGELOG.md](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)

### 未来展望

**v3.8.0 预览**（暂定）：

- 本地代理功能

敬请期待更多更新！

---

## [3.6.1] - 2025-11-10

> 稳定性提升与用户体验优化（基于 v3.6.0）

### 📦 v3.6.1 新增内容 (2025-11-10)

本次更新主要聚焦于**用户体验优化**和**配置解析健壮性**，修复了多个关键 Bug，并增强了用量查询系统。

#### ✨ 新增功能

##### 用量查询系统增强

- **凭证解耦** - 用量查询可使用独立的 API Key 和 Base URL，不再依赖供应商配置
  - 支持不同的查询端点和认证方式
  - 根据模板类型自动显示对应的凭证输入框
  - General 模板：API Key + Base URL
  - NewAPI 模板：Base URL + Access Token + User ID
  - Custom 模板：完全自定义
- **UI 组件升级** - 使用 shadcn/ui Switch 替代原生 checkbox，体验更现代
- **表单统一化** - 统一使用 shadcn/ui 输入组件，样式与应用保持一致
- **密码显示切换** - 添加查看/隐藏密码功能（API Key、Access Token）

##### 表单验证基础设施

- **通用 Schema 库** - 新增 JSON/TOML 通用验证器，减少重复代码
  - `jsonConfigSchema`：通用 JSON 对象验证器
  - `tomlConfigSchema`：通用 TOML 格式验证器
  - `mcpJsonConfigSchema`：MCP 专用 JSON 验证器
- **MCP 条件字段验证** - 严格的类型检查
  - stdio 类型强制要求 `command` 字段
  - http 类型强制要求 `url` 字段

##### 合作伙伴集成

- **PackyCode** - 新增官方合作伙伴
  - 添加到 Claude 和 Codex 供应商预设
  - 支持 10% 折扣优惠（促销信息集成）
  - 新增 Logo 和合作伙伴标识

#### 🔧 改进优化

##### 用户体验

- **拖拽排序同步** - 托盘菜单顺序实时同步拖拽排序结果
- **错误通知增强** - 切换供应商失败时显示可复制的错误信息
- **移除误导性占位符** - 删除模型输入框的示例文本，避免用户混淆
- **Base URL 自动填充** - 所有非官方供应商类别自动填充 Base URL 输入框

##### 配置解析

- **中文引号规范化** - 自动处理 IME 输入的全角引号，防止 TOML 解析错误
  - 支持中文引号（" " ' '）自动转换为 ASCII 引号
  - 在 TOML 输入处理器中应用
  - Textarea 组件禁用浏览器自动纠正
- **自定义字段保留** - 编辑 Codex MCP TOML 配置时保留未知字段
  - 支持 timeout_ms、retry_count 等扩展字段
  - 向前兼容未来的 MCP 协议扩展

#### 🐛 Bug 修复

##### 关键修复

- **修复用量脚本面板白屏崩溃** - FormLabel 组件缺少 FormField context 导致整个应用崩溃
  - 替换为独立的 Label 组件
  - 根本原因：FormLabel 内部调用 useFormField() hook 需要 FormFieldContext
- **修复中文输入法引号解析失败** - IME 输入的全角引号导致 TOML 解析错误
  - 新增 textNormalization 工具函数
  - 在解析前自动规范化引号
- **修复拖拽排序托盘不同步** (#179) - 拖拽排序后托盘菜单顺序未更新
  - 在排序完成后自动调用 updateTrayMenu
  - 确保 UI 和托盘菜单保持一致
- **修复 MCP 自定义字段丢失** - 编辑 Codex MCP 配置时自定义字段被静默丢弃
  - 使用 spread 操作符保留所有字段
  - normalizeServerConfig 中保留未知字段

##### 稳定性改进

- **错误隔离** - 托盘菜单更新失败不再影响主操作流程
  - 将托盘更新错误与主操作解耦
  - 主操作成功但托盘更新失败时给出警告
- **安全模式匹配** - 替换 `unwrap()` 为安全的 pattern matching
  - 避免 panic 导致应用崩溃
  - 托盘菜单事件处理使用 match 模式
- **导入配置分类** - 从默认配置导入时自动设置 category 为 `custom`
  - 避免导入的配置被误认为官方预设
  - 提供更清晰的配置来源标识

#### 📊 技术统计

```
提交数: 17 commits
代码变更: 31 个文件
  - 新增: 1,163 行
  - 删除: 811 行
  - 净增长: +352 行
贡献者: Jason (16), ZyphrZero (1)
```

**按模块分类**：
- UI/用户界面：3 commits
- 用量查询系统：3 commits
- 配置解析：2 commits
- 表单验证：1 commit
- 其他改进：8 commits

#### 📥 安装方式

##### macOS

**通过 Homebrew 安装（推荐）：**

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

**手动下载：**

- 从下方 [Assets](https://github.com/farion1231/cc-switch/releases/tag/v3.6.1) 下载 `CC-Switch-v3.6.1-macOS.zip`

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告。请前往"系统设置" → "隐私与安全性" → 点击"仍要打开"

##### Windows

- **安装包**：`CC-Switch-v3.6.1-Windows.msi`
- **便携版**：`CC-Switch-v3.6.1-Windows-Portable.zip`

##### Linux

- **AppImage**：`CC-Switch-v3.6.1-Linux.AppImage`
- **Debian**：`CC-Switch-v3.6.1-Linux.deb`

#### 📚 文档

- [中文文档](https://github.com/farion1231/cc-switch/blob/main/README_ZH.md)
- [English Documentation](https://github.com/farion1231/cc-switch/blob/main/README.md)
- [完整更新日志](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)

#### 🙏 致谢

特别感谢：
- **智谱 AI** - 通过 GLM CODING PLAN 赞助本项目
- **PackyCode** - 新加入的官方合作伙伴
- **ZyphrZero** - 贡献托盘菜单同步修复 (#179)

**完整变更记录**: https://github.com/farion1231/cc-switch/compare/v3.6.0...v3.6.1

### 📜 v3.6.0 完整功能回顾

> 以下内容来自 v3.6.0 (2025-11-07)，帮助您了解完整的功能集

<details>
<summary><b>点击展开 v3.6.0 的详细内容 →</b></summary>

### 新增功能

#### 编辑模式与供应商管理

- **供应商复制功能** - 一键快速复制现有供应商配置，轻松创建变体配置
- **手动排序功能** - 通过拖拽对供应商进行重新排序，带有视觉推送效果动画
- **编辑模式切换** - 显示/隐藏拖拽手柄，优化编辑体验

#### 自定义端点管理

- **多端点配置** - 支持聚合类供应商的多 API 端点配置
- **端点输入可见性** - 为所有非官方供应商自动显示端点字段

#### 自定义配置目录（云同步）

- **自定义存储位置** - 自定义 CC Switch 的配置存储目录
- **云同步支持** - 指定到云同步文件夹（Dropbox、OneDrive、iCloud Drive、坚果云等）即可实现跨设备配置自动同步
- **独立管理** - 通过 Tauri Store 管理，更好的隔离性和可靠性

#### 使用量查询增强

- **自动刷新间隔** - 配置定时自动使用量查询，支持自定义间隔时间
- **测试脚本 API** - 在执行前验证 JavaScript 使用量查询脚本
- **增强模板系统** - 自定义空白模板，支持 access token 和 user ID 参数

#### 配置目录切换（WSL 支持）

- **目录变更自动同步** - 切换 Claude/Codex 配置目录（如 WSL 环境）时，自动同步当前供应商到新目录，无需手动操作
- **后置同步工具** - 统一的 `postChangeSync.ts` 工具，优雅处理错误而不阻塞主流程
- **导入配置自动同步** - 配置导入后自动同步，确保立即生效
- **智能冲突解决** - 区分"完全成功"和"部分成功"状态，提供精确的用户反馈

#### 配置编辑器改进

- **JSON 格式化按钮** - 配置编辑器中一键 JSON 格式化
- **实时 TOML 验证** - Codex 配置的实时语法验证，带有错误高亮

#### 编辑时加载 Live 配置

- **保护手动修改** - 编辑当前激活的供应商时，优先显示来自 live 文件的实际生效配置
- **双源策略** - 活动供应商自动从 live 配置加载，非活动供应商从 SSOT 加载

#### Claude 配置数据结构增强

- **细粒度模型配置** - 从双键系统升级到四键系统，以匹配官方最新数据结构
  - 新增字段：`ANTHROPIC_DEFAULT_HAIKU_MODEL`、`ANTHROPIC_DEFAULT_SONNET_MODEL`、`ANTHROPIC_DEFAULT_OPUS_MODEL`、`ANTHROPIC_MODEL`
  - 替换旧版 `ANTHROPIC_SMALL_FAST_MODEL`，支持自动迁移
  - 后端在首次读写时自动规范化旧配置，带有智能回退链
  - UI 从 2 个模型输入字段扩展到 4 个，具有智能默认值
- **ANTHROPIC_API_KEY 支持** - 供应商现可使用 `ANTHROPIC_API_KEY` 字段（除 `ANTHROPIC_AUTH_TOKEN` 外）
- **模板变量系统** - 支持动态配置替换（如 KAT-Coder 的 `ENDPOINT_ID` 参数）
- **端点候选列表** - 预定义端点列表，用于速度测试和端点管理
- **视觉主题配置** - 供应商卡片自定义图标和颜色

#### 供应商模型更新

- **Kimi k2** - 更新到最新的 `kimi-k2-thinking` 模型

#### 新增供应商预设

新增 5 个供应商预设：

- **DMXAPI** - 多模型聚合服务
- **Azure Codex** - 微软 Azure OpenAI 端点
- **AnyRouter** - API 路由服务
- **AiHubMix** - AI 模型集合
- **MiniMax** - 国产 AI 模型提供商

#### 合作伙伴推广机制

- 支持生态合作伙伴推广（智谱 GLM Z.ai）
- README 中集成赞助商横幅

### 改进优化

#### 配置与同步

- **统一错误处理** - 后端全面使用 AppError 与国际化错误消息
- **修复 apiKeyUrl 优先级** - 修正 API key URL 解析的优先级顺序
- **修复 MCP 同步问题** - 解决同步到另一端功能失效的问题
- **导入配置同步** - 修复配置导入后的同步问题
- **配置错误处理** - 配置错误时强制退出，防止静默回退和数据丢失

#### UI/UX 增强

- **独特的供应商图标** - 每个供应商卡片现在都有独特的图标和颜色识别
- **统一边框系统** - 所有组件采用一致的边框设计
- **拖拽交互** - 推送效果动画和改进的拖拽手柄图标
- **增强视觉反馈** - 更好的当前供应商视觉指示
- **对话框标准化** - 统一的对话框尺寸和布局一致性
- **表单改进** - 优化模型占位符，简化供应商提示，分类特定提示
- **使用量内联显示** - 使用量信息移至启用按钮旁边，更好地利用空间

#### 完整国际化

- **错误消息国际化** - 所有后端错误消息支持中英文
- **托盘菜单国际化** - 系统托盘菜单完全国际化
- **UI 组件国际化** - 所有面向用户的组件 100% 覆盖

### Bug 修复

#### 配置管理

- 修复 `apiKeyUrl` 优先级问题
- 修复 MCP 同步到另一端功能失效
- 修复配置导入后的同步问题
- 修复 Codex API Key 自动同步
- 修复端点速度测试功能
- 修复供应商复制插入位置（现在插入到原供应商旁边）
- 修复编辑模式下自定义端点保留问题
- 防止配置错误时的静默回退和数据丢失

#### 使用量查询

- 修复自动查询间隔时间问题
- 确保刷新按钮点击时显示加载动画

#### UI 问题

- 修复名称冲突错误（`get_init_error` 命令）
- 修复保存成功后语言设置回滚
- 修复语言切换状态重置（依赖循环）
- 修复编辑模式按钮对齐

#### 启动问题

- 配置错误时强制退出（不再静默回退）
- 消除导致初始化错误的代码重复

### 架构重构

#### 后端（Rust）- 5 阶段重构

1. **阶段 1**：统一错误处理（`AppError` + 国际化错误消息）
2. **阶段 2**：命令层按领域拆分（`commands/{provider,mcp,config,settings,plugin,misc}.rs`）
3. **阶段 3**：集成测试和事务机制（配置快照 + 失败回滚）
4. **阶段 4**：提取 Service 层（`services/{provider,mcp,config,speedtest}.rs`）
5. **阶段 5**：并发优化（`RwLock` 替代 `Mutex`，作用域 guard 避免死锁）

#### 前端（React + TypeScript）- 4 阶段重构

1. **阶段 1**：测试基础设施（vitest + MSW + @testing-library/react）
2. **阶段 2**：提取自定义 hooks（`useProviderActions`、`useMcpActions`、`useSettings`、`useImportExport` 等）
3. **阶段 3**：组件拆分和业务逻辑提取
4. **阶段 4**：代码清理和格式化统一

#### 测试体系

- **Hooks 单元测试** - 所有自定义 hooks 100% 覆盖
- **集成测试** - 关键流程覆盖（App、SettingsDialog、MCP 面板）
- **MSW 模拟** - 后端 API 模拟确保测试独立性
- **测试基础设施** - vitest + MSW + @testing-library/react

#### 代码质量

- **统一参数格式** - 所有 Tauri 命令迁移到 camelCase（Tauri 2 规范）
- **语义清晰** - `AppType` 重命名为 `AppId` 以获得更好的语义
- **集中解析** - 使用 `FromStr` trait 统一 `app` 参数解析
- **DRY 违规清理** - 消除整个代码库中的代码重复
- **死代码移除** - 移除未使用的 `missing_param` 辅助函数、废弃的 `tauri-api.ts`、冗余的 `KimiModelSelector`

### 内部优化（用户无感知）

#### 移除遗留迁移逻辑

v3.6.0 移除了 v1 配置自动迁移和副本文件扫描逻辑：

- **影响**：提升启动性能，代码更简洁
- **兼容性**：v2 格式配置完全兼容，无需任何操作
- **注意**：从 v3.1.0 或更早版本升级的用户，请先升级到 v3.2.x 或 v3.5.x 进行一次性迁移，然后再升级到 v3.6.0

#### 命令参数标准化

后端统一使用 `app` 参数（取值：`claude` 或 `codex`）：

- **影响**：代码更规范，错误提示更友好
- **兼容性**：前端已完全适配，用户无需关心此变更

### 依赖更新

- 更新到 **Tauri 2.8.x**
- 更新到 **TailwindCSS 4.x**
- 更新到 **TanStack Query v5.90.x**
- 保持 **React 18.2.x** 和 **TypeScript 5.3.x**

</details>

### 🌟 关于 CC Switch

CC Switch 是一个跨平台桌面应用，用于管理和切换 Claude Code 与 Codex 的不同供应商配置。基于 Tauri 2.0 + React 18 + TypeScript 构建，支持 Windows、macOS、Linux。

**核心特性**：
- 🔄 一键切换多个 AI 供应商
- 📦 支持 Claude Code 和 Codex 双应用
- 🎨 现代化 UI，完整的中英文国际化
- 🔐 本地存储，数据安全可靠
- ☁️ 支持云同步配置
- 🧩 MCP 服务器统一管理

**项目地址**: https://github.com/farion1231/cc-switch

---

## [3.6.0] - 2025-11-07

> 全栈架构重构，增强配置同步与数据保护

### 新增功能

#### 编辑模式与供应商管理

- **供应商复制功能** - 一键快速复制现有供应商配置，轻松创建变体配置
- **手动排序功能** - 通过拖拽对供应商进行重新排序，带有视觉推送效果动画
- **编辑模式切换** - 显示/隐藏拖拽手柄，优化编辑体验

#### 自定义端点管理

- **多端点配置** - 支持聚合类供应商的多 API 端点配置
- **端点输入可见性** - 为所有非官方供应商自动显示端点字段

#### 自定义配置目录（云同步）

- **自定义存储位置** - 自定义 CC Switch 的配置存储目录
- **云同步支持** - 指定到云同步文件夹（Dropbox、OneDrive、iCloud Drive、坚果云等）即可实现跨设备配置自动同步
- **独立管理** - 通过 Tauri Store 管理，更好的隔离性和可靠性

#### 使用量查询增强

- **自动刷新间隔** - 配置定时自动使用量查询，支持自定义间隔时间
- **测试脚本 API** - 在执行前验证 JavaScript 使用量查询脚本
- **增强模板系统** - 自定义空白模板，支持 access token 和 user ID 参数

#### 配置目录切换（WSL 支持）

- **目录变更自动同步** - 切换 Claude/Codex 配置目录（如 WSL 环境）时，自动同步当前供应商到新目录，无需手动操作
- **后置同步工具** - 统一的 `postChangeSync.ts` 工具，优雅处理错误而不阻塞主流程
- **导入配置自动同步** - 配置导入后自动同步，确保立即生效
- **智能冲突解决** - 区分"完全成功"和"部分成功"状态，提供精确的用户反馈

#### 配置编辑器改进

- **JSON 格式化按钮** - 配置编辑器中一键 JSON 格式化
- **实时 TOML 验证** - Codex 配置的实时语法验证，带有错误高亮

#### 编辑时加载 Live 配置

- **保护手动修改** - 编辑当前激活的供应商时，优先显示来自 live 文件的实际生效配置
- **双源策略** - 活动供应商自动从 live 配置加载，非活动供应商从 SSOT 加载

#### Claude 配置数据结构增强

- **细粒度模型配置** - 从双键系统升级到四键系统，以匹配官方最新数据结构
  - 新增字段：`ANTHROPIC_DEFAULT_HAIKU_MODEL`、`ANTHROPIC_DEFAULT_SONNET_MODEL`、`ANTHROPIC_DEFAULT_OPUS_MODEL`、`ANTHROPIC_MODEL`
  - 替换旧版 `ANTHROPIC_SMALL_FAST_MODEL`，支持自动迁移
  - 后端在首次读写时自动规范化旧配置，带有智能回退链
  - UI 从 2 个模型输入字段扩展到 4 个，具有智能默认值
- **ANTHROPIC_API_KEY 支持** - 供应商现可使用 `ANTHROPIC_API_KEY` 字段（除 `ANTHROPIC_AUTH_TOKEN` 外）
- **模板变量系统** - 支持动态配置替换（如 KAT-Coder 的 `ENDPOINT_ID` 参数）
- **端点候选列表** - 预定义端点列表，用于速度测试和端点管理
- **视觉主题配置** - 供应商卡片自定义图标和颜色

#### 供应商模型更新

- **Kimi k2** - 更新到最新的 `kimi-k2-thinking` 模型

#### 新增供应商预设

新增 5 个供应商预设：

- **DMXAPI** - 多模型聚合服务
- **Azure Codex** - 微软 Azure OpenAI 端点
- **AnyRouter** - API 路由服务
- **AiHubMix** - AI 模型集合
- **MiniMax** - 国产 AI 模型提供商

#### 合作伙伴推广机制

- 支持生态合作伙伴推广（智谱 GLM Z.ai）
- README 中集成赞助商横幅

### 改进优化

#### 配置与同步

- **统一错误处理** - 后端全面使用 AppError 与国际化错误消息
- **修复 apiKeyUrl 优先级** - 修正 API key URL 解析的优先级顺序
- **修复 MCP 同步问题** - 解决同步到另一端功能失效的问题
- **导入配置同步** - 修复配置导入后的同步问题
- **配置错误处理** - 配置错误时强制退出，防止静默回退和数据丢失

#### UI/UX 增强

- **独特的供应商图标** - 每个供应商卡片现在都有独特的图标和颜色识别
- **统一边框系统** - 所有组件采用一致的边框设计
- **拖拽交互** - 推送效果动画和改进的拖拽手柄图标
- **增强视觉反馈** - 更好的当前供应商视觉指示
- **对话框标准化** - 统一的对话框尺寸和布局一致性
- **表单改进** - 优化模型占位符，简化供应商提示，分类特定提示
- **使用量内联显示** - 使用量信息移至启用按钮旁边，更好地利用空间

#### 完整国际化

- **错误消息国际化** - 所有后端错误消息支持中英文
- **托盘菜单国际化** - 系统托盘菜单完全国际化
- **UI 组件国际化** - 所有面向用户的组件 100% 覆盖

### Bug 修复

#### 配置管理

- 修复 `apiKeyUrl` 优先级问题
- 修复 MCP 同步到另一端功能失效
- 修复配置导入后的同步问题
- 修复 Codex API Key 自动同步
- 修复端点速度测试功能
- 修复供应商复制插入位置（现在插入到原供应商旁边）
- 修复编辑模式下自定义端点保留问题
- 防止配置错误时的静默回退和数据丢失

#### 使用量查询

- 修复自动查询间隔时间问题
- 确保刷新按钮点击时显示加载动画

#### UI 问题

- 修复名称冲突错误（`get_init_error` 命令）
- 修复保存成功后语言设置回滚
- 修复语言切换状态重置（依赖循环）
- 修复编辑模式按钮对齐

#### 启动问题

- 配置错误时强制退出（不再静默回退）
- 消除导致初始化错误的代码重复

### 架构重构

#### 后端（Rust）- 5 阶段重构

1. **阶段 1**：统一错误处理（`AppError` + 国际化错误消息）
2. **阶段 2**：命令层按领域拆分（`commands/{provider,mcp,config,settings,plugin,misc}.rs`）
3. **阶段 3**：集成测试和事务机制（配置快照 + 失败回滚）
4. **阶段 4**：提取 Service 层（`services/{provider,mcp,config,speedtest}.rs`）
5. **阶段 5**：并发优化（`RwLock` 替代 `Mutex`，作用域 guard 避免死锁）

#### 前端（React + TypeScript）- 4 阶段重构

1. **阶段 1**：测试基础设施（vitest + MSW + @testing-library/react）
2. **阶段 2**：提取自定义 hooks（`useProviderActions`、`useMcpActions`、`useSettings`、`useImportExport` 等）
3. **阶段 3**：组件拆分和业务逻辑提取
4. **阶段 4**：代码清理和格式化统一

#### 测试体系

- **Hooks 单元测试** - 所有自定义 hooks 100% 覆盖
- **集成测试** - 关键流程覆盖（App、SettingsDialog、MCP 面板）
- **MSW 模拟** - 后端 API 模拟确保测试独立性
- **测试基础设施** - vitest + MSW + @testing-library/react

#### 代码质量

- **统一参数格式** - 所有 Tauri 命令迁移到 camelCase（Tauri 2 规范）
- **语义清晰** - `AppType` 重命名为 `AppId` 以获得更好的语义
- **集中解析** - 使用 `FromStr` trait 统一 `app` 参数解析
- **DRY 违规清理** - 消除整个代码库中的代码重复
- **死代码移除** - 移除未使用的 `missing_param` 辅助函数、废弃的 `tauri-api.ts`、冗余的 `KimiModelSelector`

### 内部优化（用户无感知）

#### 移除遗留迁移逻辑

v3.6.0 移除了 v1 配置自动迁移和副本文件扫描逻辑：

- **影响**：提升启动性能，代码更简洁
- **兼容性**：v2 格式配置完全兼容，无需任何操作
- **注意**：从 v3.1.0 或更早版本升级的用户，请先升级到 v3.2.x 或 v3.5.x 进行一次性迁移，然后再升级到 v3.6.0

#### 命令参数标准化

后端统一使用 `app` 参数（取值：`claude` 或 `codex`）：

- **影响**：代码更规范，错误提示更友好
- **兼容性**：前端已完全适配，用户无需关心此变更

### 依赖更新

- 更新到 **Tauri 2.8.x**
- 更新到 **TailwindCSS 4.x**
- 更新到 **TanStack Query v5.90.x**
- 保持 **React 18.2.x** 和 **TypeScript 5.3.x**

### 安装方式

#### macOS

**通过 Homebrew 安装（推荐）：**

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

**手动下载：**

- 从下方 [Assets](https://github.com/farion1231/cc-switch/releases/tag/v3.6.0) 下载 `CC-Switch-v3.6.0-macOS.zip`

> **注意**：由于作者没有苹果开发者账号，首次打开可能出现"未知开发者"警告。请前往"系统设置" → "隐私与安全性" → 点击"仍要打开"

#### Windows

- **安装包**：`CC-Switch-v3.6.0-Windows.msi`
- **便携版**：`CC-Switch-v3.6.0-Windows-Portable.zip`

#### Linux

- **AppImage**：`CC-Switch-v3.6.0-Linux.AppImage`
- **Debian**：`CC-Switch-v3.6.0-Linux.deb`

### 文档

- [中文文档](https://github.com/farion1231/cc-switch/blob/main/README_ZH.md)
- [English Documentation](https://github.com/farion1231/cc-switch/blob/main/README.md)
- [完整更新日志](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)

### 致谢

特别感谢**智谱 AI** 通过 GLM CODING PLAN 赞助本项目！

**完整变更记录**: https://github.com/farion1231/cc-switch/compare/v3.5.1...v3.6.0
