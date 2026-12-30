# TubeScribe

**简体中文**  ·  [繁體中文](docs/zh-TW.md)  ·  [English](docs/en.md)  ·  [日本語](docs/ja.md)

**看 YouTube 时，左边看视频，右边读中英双语逐字稿。**

TubeScribe 是一款开源的 Chrome 侧栏扩展。它会跟着视频滚动，听漏一句，点时间戳就能回放。看完一段，可以把原文、译文和笔记留作复习。

**[下载 Chrome 扩展 v1.4.1（ZIP） ↓](https://github.com/Tianliangding/TubeScribe/raw/main/releases/tube-scribe-v1.4.1.zip)**　 · 　[安装教程](#安装教程)　 · 　[开启双语](#开启双语)　 · 　[常见问题](#常见问题)

**只读原文无需密钥，也无需 Supadata。** 翻译、概览和讲解使用你自己配置的 AI 服务，可能产生费用。

![双语阅读示意图。视频播放到 02:18 时，侧栏自动高亮同一时间的原文与译文。](docs/preview.svg)

## 安装教程

适用于电脑端 Chrome 116 及以上版本。无需 Git、Node.js 或命令行。

1. **下载并解压。** [点击下载插件](https://github.com/Tianliangding/TubeScribe/raw/main/releases/tube-scribe-v1.4.1.zip)，将 ZIP 解压到准备长期保留的文件夹。
2. **加载扩展。** 在 Chrome 地址栏输入 `chrome://extensions` 并回车。打开右上角的「开发者模式」，点击「加载未打包的扩展程序」（部分版本叫「加载已解压的扩展程序」），选择能直接看到 `manifest.json` 的文件夹。
3. **打开视频。** 在 Chrome 工具栏的拼图菜单里固定 TubeScribe。刷新已打开的 YouTube 视频，点视频下方的 **TubeScribe** 或工具栏图标。

看到右侧出现带时间戳的原文，就安装成功了。可以用[这段英文访谈](https://www.youtube.com/watch?v=AqxgBREOkNM)试一下。

## 开启双语

使用 DeepSeek 时，只需要填一项。

1. [在 DeepSeek 创建 API Key](https://platform.deepseek.com/api_keys)，复制密钥。
2. 打开 TubeScribe 侧栏右上角的 **设置**，保留默认服务地址和模型名，把密钥粘贴到 **API Key**，向下滚动并点 **保存设置**。
3. 关闭并重新打开侧栏，在右上角选择 **双语**。中文会分批出现。只想读译文时，选 **中文**。

<details>
<summary>使用其他模型或本地服务</summary>

服务需要兼容 OpenAI Chat Completions 和 JSON 输出。先填服务地址、模型名，再填密钥。修改地址会清空密钥输入框。

| 服务 | API Base URL | Model ID |
| --- | --- | --- |
| DeepSeek | `https://api.deepseek.com` | `deepseek-v4-flash` |
| 其他兼容服务 | 服务商提供的 HTTPS 基础地址 | 服务商提供的模型名 |
| 本机服务示例 | `http://localhost:11434/v1` | 本机已部署的模型名 |

保存时请核对 Chrome 请求授权的域名。本地服务如未启用鉴权，可留空密钥。只有说明书提供四种语言，插件界面支持简体中文和英文，字幕翻译目标为简体中文。

</details>

## 边看边学

| 想做什么 | 怎么操作 |
| --- | --- |
| 跟着视频读 | 默认自动滚动。双语模式下，当前译文尽量对齐画面中线，上方保留约三行或更多上下文。 |
| 回看前一句 | 滚动查看上文。播放中停止滚动 5 秒后会继续跟随，也可点「跟随播放」立即返回。 |
| 找到某个观点 | 在逐字稿里搜索关键词，点时间戳跳转。清空搜索、取消文字选区后可恢复跟随。 |
| 读懂一段话 | 选中文字使用「讲解」，或打开「概览」查看章节和重点。 |
| 保存学习资料 | 记录带时间戳的笔记，或点「导出」下载当前语言模式的 TXT。Notion 和得到笔记需要另行配置。 |

## 常见问题

<details>
<summary>没有字幕，或者逐字稿不完整？</summary>

在 YouTube 视频的「说明」中点「内容转文字」或「显示文字稿」，等文字稿加载后再重试。页面有时只显示部分内容，可核对最后一条时间戳。读取失败时，错误页支持导入不超过 4 MB 的 UTF-8 SRT 或 VTT 文件。插件不直接转写音频。

</details>

<details>
<summary>看到 API key not configured，或者一直等待翻译？</summary>

先切到「原文」确认字幕正常。检查密钥是否保存、服务账户是否有可用额度、模型名称是否正确，再重新打开侧栏。若仍提示填写 Supadata，请在扩展管理页检查是否打开了旧版。

</details>

<details>
<summary>怎么更新？为什么会出现两个插件按钮？</summary>

先导出重要资料。若已通过 ZIP 安装，请把新包解压覆盖到原文件夹，在扩展管理页点「重新加载」，再刷新视频。换目录加载可能产生独立的扩展和存储。若有重复版本，请先停用旧版，确认数据后再决定是否移除。

</details>

<details>
<summary>密钥和字幕会发到哪里？</summary>

密钥保存在当前 Chrome 个人资料的扩展存储里，未额外加密。使用 AI 时，所需文本和相关视频上下文会发送到你配置的服务。曾开启双语的视频再次打开时可能继续翻译。请勿在截图或反馈中包含密钥。

</details>

[详细使用说明](README.zh-CN.md) · [隐私](PRIVACY.md) · [反馈问题](https://github.com/Tianliangding/TubeScribe/issues) · [MIT 许可](LICENSE)

基于 [Zara Zhang 的 YouTube Digest](https://github.com/zarazhangrui/youtube-digest) 改造，感谢原作者。[查看改动记录](FORK.md)。
