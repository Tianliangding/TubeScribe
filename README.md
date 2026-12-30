# TubeScribe

[中文使用说明](README.zh-CN.md) · MIT · Based on Tianliangding/TubeScribe and Zara Zhang’s youtube-digest.

Load the folder containing manifest.json as an unpacked extension in Chrome 116+ and refresh a standard YouTube watch page. Open the side panel. Original transcripts require no key. TubeScribe prefers English tracks. If direct access fails, open Show transcript and retry. The rendered transcript can be incomplete. Alternatively import UTF-8 SRT or VTT up to 4 MB on the error screen. No audio transcription.

For bilingual reading, explanations and summaries, save your DeepSeek key in Settings. For other OpenAI-compatible Chat Completions services with JSON output, set the HTTPS base URL and model first, then enter the key and grant the selected host access. Localhost and 127.0.0.1 allow HTTP and keyless operation. Reopen the panel. AI usage may incur charges. Export to Notion or GetNote is optional.

Node 20+ for development. Run npm test, npm run check and npm run package. No build or install step is needed to load the source.

Playback following aligns translated text with the player midpoint and reserves space for three lines above. Scrolling pauses following for five seconds while playing. Search or text selection holds the position. Sentence timing within untimed cues is approximate.
