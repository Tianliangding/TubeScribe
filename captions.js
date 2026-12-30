const TubeCaptions = (() => {
  function pack(rows, language = null) {
    const transcript = rows.filter(r => Number.isFinite(r.start) && r.start >= 0 && typeof r.text === "string")
      .map(r => ({start:r.start, duration:Math.max(0, Number(r.duration)||0),
        text:r.text.replace(/\s+/g," ").trim(), language}))
      .filter(r => r.text).sort((a,b) => a.start-b.start);
    if (!transcript.length) throw Error("No readable captions");
    const time = s => Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
    return {success:true, transcript, language,
      transcriptText:transcript.map(r=>r.text).join(" "),
      transcriptTextTimestamped:transcript.map(r=>"["+time(r.start)+"] "+r.text).join("\n")};
  }
  function parseFile(raw) {
    const sec = s => s.replace(",",".").split(":").reduce((v,x)=>v*60+Number(x),0);
    const rows = [];
    for (const block of raw.replace(/\r\n?/g,"\n").split(/\n[ \t]*\n/)) {
      const m = block.match(/^((?:\d+:)?\d\d:\d\d[.,]\d+)\s+-->\s+((?:\d+:)?\d\d:\d\d[.,]\d+)[^\n]*\n/m);
      if (!m) continue;
      const text = block.slice(m.index+m[0].length).replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">");
      if (sec(m[2])>sec(m[1])) rows.push({start:sec(m[1]),duration:sec(m[2])-sec(m[1]),text});
    }
    return pack(rows);
  }
  // Serialized by Chrome. Only read player metadata in the page world.
  function metadata(id) {
    if (new URL(location.href).searchParams.get("v")!==id) return null;
    const player = document.getElementById("movie_player");
    const data = [player?.getPlayerResponse?.(), window.ytInitialPlayerResponse]
      .find(x=>x?.videoDetails?.videoId===id && x.captions);
    const list = data?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
    const track = list.find(t=>t.languageCode==="en" && t.kind!=="asr") ||
      list.find(t=>t.languageCode==="en") || list[0];
    return track ? {url:track.baseUrl, language:track.languageCode} : null;
  }
  async function read(id, track) {
    const current = () => new URL(location.href).searchParams.get("v")===id;
    if (!current()) return null;
    if (track?.url) {
      try {
        const u = new URL(track.url);
        if (u.origin!==location.origin || u.pathname!=="/api/timedtext" || u.searchParams.get("v")!==id)
          throw Error("Wrong track");
        u.searchParams.set("fmt","json3");
        const res = await fetch(u,{redirect:"error",signal:AbortSignal.timeout(6500)});
        if (res.ok) {
          const data = await res.json();
          const rows = (data.events||[]).filter(e=>e.segs?.length).map(e=>({
            start:e.tStartMs/1000, duration:(e.dDurationMs||0)/1000,
            text:e.segs.map(s=>s.utf8||"").join("")
          })).filter(r=>r.text.trim());
          if (rows.length && current()) return {rows,language:track.language};
        }
      } catch { /* Fall back to the open transcript panel. */ }
    }
    if (!current()) return null;
    const selector = "ytd-transcript-segment-renderer, transcript-segment-view-model, yt-transcript-segment-view-model, .ytwTranscriptSegmentViewModelHost";
    const visible = el => el.getClientRects().length;
    const segments = () => [...document.querySelectorAll(selector)].filter(visible);
    const find = (query, pattern) => [...document.querySelectorAll(query)].find(el =>
      visible(el) && pattern.test((el.getAttribute("aria-label") || el.innerText || "").trim()));
    const waitFor = async (fn, attempts) => {
      for (let i=0; current() && i<attempts; i++) {
        const value=fn();
        if(value) return value;
        await new Promise(resolve=>setTimeout(resolve,200));
      }
    };
    if (!segments().length && current()) {
      const button = () => find("button, [role=button]",/^(内容转文字|显示文字稿|显示转写文稿|Show transcript|顯示轉錄稿)$/i);
      let open = button();
      if (!open) {
        const info = find('[role=tab],button', /^(说明|說明|Description)(?:$|，|,|\s)/i);
        if (info) info.click();
        else document.querySelector("ytd-watch-metadata #description-inline-expander #expand")?.click();
        open = await waitFor(button,8);
      }
      if (open && current()) {
        open.click();
        await waitFor(()=>segments().length,30);
      }
    }
    if (!current()) return null;
    const rows = [];
    for (const el of segments()) {
      if (!el.getClientRects().length) continue;
      const match = el.innerText.trim().match(/^(\d+(?::\d\d){1,2})\s+([\s\S]+)/);
      if (match) rows.push({start:match[1].split(":").reduce((v,x)=>v*60+Number(x),0),text:match[2]});
    }
    return {rows, panel:true};
  }
  // YouTube exposes a second, screen-reader time label in innerText.
  // Only strip a prefix when its numeric value agrees with the row timestamp.
  function cleanPanel(rows) {
    return rows.map(row => {
      const text = row.text.replace(/^(?:(\d+)\s*(?:小时|小時|hours?)\s*[,，]?\s*)?(?:(\d+)\s*(?:分钟|分鐘|minutes?)\s*[,，]?\s*)?(?:(\d+)\s*(?:秒钟|秒鐘|seconds?))?(?=\s)\s+/i,
        (label,h,m,s) => (h||m||s) && (+h||0)*3600+(+m||0)*60+(+s||0)===row.start ? "" : label);
      return {...row,text};
    });
  }

  async function obtain(id) {
    try {
      const tabs = await chrome.tabs.query({url:"https://www.youtube.com/watch*"});
      const tab = tabs.filter(t=>new URL(t.url).searchParams.get("v")===id).sort((a,b)=>Number(b.active)-Number(a.active))[0];
      if (!tab) throw Error();
      const run = async (func,world,args) => (await chrome.scripting.executeScript({
        target:{tabId:tab.id}, world, func, args
      }))[0]?.result;
      const track = await run(metadata,"MAIN",[id]).catch(()=>null);
      const data = await run(read,"ISOLATED",[id,track||null]);
      return pack(data.panel ? cleanPanel(data.rows) : data.rows,data.language);
    } catch {
      return {success:false,error:"NO_CAPTIONS",message:"请打开「说明 → 内容转文字」后重试，或导入 SRT / VTT 文件。 Open Show transcript and retry, or import subtitles."};
    }
  }
  return {parseFile,pack,cleanPanel,metadata,read,obtain};
})();
if (typeof module !== "undefined") module.exports = TubeCaptions;
