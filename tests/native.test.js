const test=require("node:test"), assert=require("node:assert/strict");
test("screen reader labels must agree with video time",()=>{
 const rows=captions.cleanPanel([{start:0,text:"0秒钟 Hello"},{start:67,text:"1分钟7秒钟 calls"},{start:5,text:"9 seconds ago"}]);
 assert.deepEqual(rows.map(x=>x.text),["Hello","calls","9 seconds ago"]);
});
const settings=require("../settings"), captions=require("../captions"), options=require("../options");
test("save a single key, clear it on host change and handle denied permission",async()=>{
 const fields={}, data={};
 const doc={readyState:"loading",querySelectorAll:()=>[],documentElement:{},
 getElementById:id=>fields[id]??={value:"",addEventListener(k,f){this[k]=f}},
 addEventListener(k,f){this[k]=f}};
 const local={get:async()=>data,set:async v=>Object.assign(data,v)};
 const root={document:doc,YTD_SETTINGS:settings,chrome:{storage:{local},permissions:{request:async()=>false}}};
 options.initialize(root);
 await doc.DOMContentLoaded();
 const save=()=>fields.settingsForm.submit({preventDefault(){}});
 fields.aiApiKey.value="demo";
 await save();
 assert.equal(data.ytd_settings.aiApiKey,"demo");
 assert.equal(data.ytd_settings.supadataApiKey,undefined);
 fields.aiBaseUrl.value="http://localhost:11434/v1";
 fields.aiBaseUrl.input();
 assert.equal(fields.aiApiKey.value,"");
 await save();
 assert.equal(data.ytd_settings.aiApiKey,"demo");
 root.chrome.permissions.request=async()=>true;
 await save();
 assert.equal(data.ytd_settings.aiApiKey,"");
 assert.equal(data.ytd_settings.localModel,true);
});
test("compatible endpoints are constrained and normalized",()=>{
 for(const url of ["http://example.com","https://user@host","https://host/?key=test","file:///a"]) assert.throws(()=>settings.endpoint(url));
 const s=settings.normalize({provider:"compatible",aiBaseUrl:"https://example.org/v1/chat/completions/",aiModel:"a",aiApiKey:"demo"});
 assert.equal(settings.chatCompletionsUrl(s),"https://example.org/v1/chat/completions");
 assert.equal(settings.originPattern(s.aiBaseUrl),"https://example.org/*");
 assert.deepEqual(settings.normalize(s),s);
});
test("SRT and VTT preserve fractional timestamps",()=>{
 assert.equal(captions.parseFile("1\r\n00:01:02,345 --> 00:01:03,500\r\nHi").transcript[0].start,62.345);
 assert.equal(captions.parseFile("WEBVTT\n\n00:02.000 --> 00:03.500 align:start\n<i>Hello</i>").transcriptTextTimestamped,"[0:02] Hello");
 assert.throws(()=>captions.parseFile("bad"));
});
test("YouTube track, rejected origin and transcript panel fallback",async()=>{
 const url="https://www.youtube.com";
 global.location={href:url+"/watch?v=abc123",origin:url};
 global.document={querySelectorAll:()=>[{getClientRects:()=>[1],innerText:"1:02\nFallback"}]};
 let calls=0;
 global.fetch=async()=>{calls++;return {ok:true,json:async()=>({events:[{tStartMs:1500,segs:[{utf8:"Hello"}]}]})}};
 const a=await captions.read("abc123",{url:url+"/api/timedtext?v=abc123"});
 assert.equal(a.rows[0].start,1.5);
 const b=await captions.read("abc123",{url:"https://example.org/api/timedtext?v=abc123"});
 assert.equal(b.rows[0].start,62);
 assert.equal(calls,1);
 assert.equal(await captions.read("wrong",null),null);
});
test("open the native transcript from the Chinese description tab",async()=>{
 global.location={href:"https://www.youtube.com/watch?v=abc123",origin:"https://www.youtube.com"};
 let step=0;
 const control=(innerText)=>({innerText,getClientRects:()=>[1],getAttribute:()=>null,click:()=>step++});
 global.document={querySelectorAll:q=>{
   if(q.includes("segment")) return step===2?[control("1:00:30\nTranscript")]:[];
   if(q.includes("tab")) return [control("说明，键盘快捷键 (Shift + 2)")];
   return step===1?[control("内容转文字")]:[];
 }};
 const result=await captions.read("abc123",null);
 assert.equal(result.rows[0].start,3630);
});
