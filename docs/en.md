# TubeScribe

[简体中文](../README.md)  ·  [繁體中文](zh-TW.md)  ·  **English**  ·  [日本語](ja.md)

**Watch YouTube with a transcript that follows the speaker.**

TubeScribe opens beside your video in Chrome. Read the original alongside Simplified Chinese, click a timestamp to replay a sentence, and save notes for later.

**[Download TubeScribe 1.4.1 for Chrome (ZIP) ↓](https://github.com/Tianliangding/TubeScribe/raw/main/releases/tube-scribe-v1.4.1.zip)**　 · 　[Install](#install) · [Translation](#translation) · [Troubleshooting](#troubleshooting)

Original captions require no API key or Supadata account. AI features use your own provider and may incur charges.

![Reading example with the current English sentence and Chinese translation highlighted at 02:18](preview.svg)

## Install

1. Use desktop Chrome 116 or later. Extract the ZIP into a permanent folder. No developer tools or build step are needed.
2. Enter `chrome://extensions` in the address bar. Turn on **Developer mode**, click **Load unpacked**, then select the folder that directly contains `manifest.json`.
3. Pin TubeScribe from the Extensions menu. Refresh a standard YouTube video, then click **TubeScribe** below the video or in the toolbar. [Try an English interview](https://www.youtube.com/watch?v=AqxgBREOkNM).

Look for timestamps in the side panel. Use **EN** to switch the interface to English. The interface supports English and Simplified Chinese. Translation output is Simplified Chinese.

## Translation

1. [Create a DeepSeek key](https://platform.deepseek.com/api_keys). In the panel, open **Settings** (设置).
2. Keep the default URL and model. Paste your **API Key**, scroll down and select **Save settings**.
3. Reopen the side panel. Select **双语** (Bilingual) for both languages or **中文** for Chinese only. Translations appear in batches.

<details>
<summary>Other providers and local models</summary>

Use an OpenAI-compatible Chat Completions endpoint with JSON output. Set the HTTPS base URL and model ID before entering a key. Changing the URL clears the key field. Check the requested host before granting permission. Local servers such as `http://localhost:11434/v1` can run without a key if authentication is disabled.

</details>

## Reading and review

| Goal | Action |
| --- | --- |
| Follow the speaker | The highlighted translation stays near the middle of the video with room for three lines above when possible. Sentence timing within a caption can be estimated. |
| Read back | Scroll up. Following resumes after five seconds of inactivity while playing. Clear search and text selections, or click **Follow playback**. |
| Review a passage | Search for a phrase and click its timestamp. Select text for an AI explanation or open **Overview** for chapters. |
| Save your work | Save timestamped notes or export the displayed transcript as TXT. Notion and GetNote require separate credentials. |

## Troubleshooting

- **No transcript or missing lines** · Open **Show transcript** in the video description and retry once it loads. Compare the final timestamp with the video. On the error screen you can import a UTF-8 SRT or VTT file up to 4 MB. Audio transcription is not included.
- **No translation** · Check the saved key, model, available credit and host permission. Reopen the side panel. If asked for Supadata, check for an older installation.
- **Updating** · Export important material first. Extract the update over the original extension folder, reload in Chrome and refresh YouTube. A different folder can create a separate installation with its own data.

Keys are stored locally without extra encryption. AI sends relevant text and context to the configured provider. Reopening a video may resume translation. Never share keys in issue reports.

[Privacy](../PRIVACY.md) · [Report a problem](https://github.com/Tianliangding/TubeScribe/issues) · [MIT](../LICENSE) · Based on [YouTube Digest](https://github.com/zarazhangrui/youtube-digest).
