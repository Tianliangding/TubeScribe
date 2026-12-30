# TubeScribe

[简体中文](../README.md)  ·  **繁體中文**  ·  [English](en.md)  ·  [日本語](ja.md)

**看 YouTube 時，讓雙語逐字稿跟著影片走。**

TubeScribe 是開源的 Chrome 側邊欄擴充功能。你可以對照原文和簡體中文翻譯，點時間戳重聽一句話，或記下值得回顧的段落。

**[下載 Chrome 擴充功能 v1.4.1（ZIP） ↓](https://github.com/Tianliangding/TubeScribe/raw/main/releases/tube-scribe-v1.4.1.zip)**　 · 　[安裝方式](#安裝方式) · [啟用翻譯](#啟用翻譯) · [疑難排解](#疑難排解)

閱讀原文不需要 API 金鑰或 Supadata 帳號。翻譯、摘要和解說會使用你設定的 AI 服務，可能產生費用。

![雙語閱讀示意圖，影片播放至 02:18 時同步標示原文與翻譯](preview.svg)

## 安裝方式

1. 使用電腦版 Chrome 116 或更新版本。下載 ZIP 後，解壓縮到會長期保留的資料夾，不需要安裝開發工具。
2. 在網址列輸入 `chrome://extensions`，開啟「開發人員模式」，按「載入未封裝項目」，選擇直接包含 `manifest.json` 的資料夾。
3. 在擴充功能選單釘選 TubeScribe。重新整理 YouTube 影片頁面，按影片下方的 **TubeScribe** 或工具列圖示。可用[這段英文訪談](https://www.youtube.com/watch?v=AqxgBREOkNM)測試。

側邊欄出現有時間戳的逐字稿就完成了。介面支援簡體中文與英文，目前譯文為簡體中文。

## 啟用翻譯

1. [建立 DeepSeek API 金鑰](https://platform.deepseek.com/api_keys)，開啟側邊欄右上角的「设置」。
2. 保留預設的服務網址和模型名稱，貼上 **API Key**，往下捲動並按「保存设置」。
3. 重新開啟側邊欄，按「双语」對照原文與翻譯，或按「中文」只看譯文。翻譯會分批顯示。

<details>
<summary>其他模型與本機服務</summary>

服務須相容於 OpenAI Chat Completions 並支援 JSON 輸出。請先輸入 HTTPS 服務網址與模型名稱，再填入金鑰。變更網址會清空金鑰欄位。授權前請核對網域。本機服務如 `http://localhost:11434/v1` 若未啟用驗證，可留空金鑰。

</details>

## 閱讀與複習

| 想做什麼 | 操作方式 |
| --- | --- |
| 跟著影片讀 | 目前譯文會盡量對齊畫面中線，上方預留至少三行文字的空間。只有段落時間時，逐句時間為估算值。 |
| 回看上一段 | 手動捲動後，播放中停止捲動 5 秒會恢復跟隨。清除搜尋及選取範圍，或按「跟随播放」即可繼續。 |
| 找重點 | 搜尋關鍵字，點時間戳跳轉。選取文字可請 AI 解說，開啟「概览」可查看章節。 |
| 保存資料 | 記下帶時間戳的筆記，或匯出目前語言模式的 TXT。Notion 和得到筆記須另外設定。 |

## 疑難排解

- **沒有逐字稿或內容不完整** · 在影片說明中開啟「顯示轉錄稿」，載入後重試並核對最後的時間戳。讀取失敗時，可匯入不超過 4 MB 的 UTF-8 SRT 或 VTT 字幕檔。沒有音訊轉文字功能。
- **沒有翻譯** · 確認金鑰已儲存、額度足夠、模型名稱正確，再重新開啟側邊欄。若仍要求 Supadata，請檢查是否開啟舊版。
- **更新版本** · 先匯出重要資料，再將新檔案解壓縮至原資料夾，重新載入擴充功能並重新整理影片頁面。改用其他資料夾可能產生獨立的安裝與儲存空間。

金鑰儲存在本機 Chrome 中，未額外加密。使用 AI 時，相關文字與影片資訊會傳送至指定服務。再次開啟影片可能繼續翻譯。請勿公開金鑰。

[隱私說明](../PRIVACY.md) · [回報問題](https://github.com/Tianliangding/TubeScribe/issues) · [MIT 授權](../LICENSE) · 改作自 [YouTube Digest](https://github.com/zarazhangrui/youtube-digest)。
