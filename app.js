"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {
  get(k, d){ try{ const v = localStorage.getItem("accesslens:"+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem("accesslens:"+k, JSON.stringify(v)); }catch(e){} }
};
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isBN = t => /[\u0980-\u09FF]/.test(t);
const bnRatio = t => { const letters = t.replace(/[^A-Za-z\u0980-\u09FF]/g,""); if(!letters.length) return 0;
  return (letters.match(/[\u0980-\u09FF]/g)||[]).length / letters.length; };
function announce(msg){ $("#live").textContent = msg; }

/* ---------- i18n (interface) ---------- */
const I18N = {
  bn:{kicker:"কম দৃষ্টি · ডিসলেক্সিয়া · নতুন পাঠক · ক্লান্ত চোখের জন্য",h1:"যেকোনো লেখা বসান।<br>নিজের মতো করে পড়ুন।<br>অথবা শুধু শুনুন।",
  lede:"AccessLens এলোমেলো লেখা ও ওয়েবপেজ পরিষ্কার করে, বাংলা বা ইংরেজিতে শব্দ ধরে ধরে শোনায়, কঠিন লেখা সহজ ভাষায় বোঝায়, আর যেকোনো পেজ সবার জন্য ব্যবহারযোগ্য কিনা যাচাই করে। অ্যাকাউন্ট লাগে না।",
  p1:"পরিষ্কার পড়ার মোড + ফোকাস রুলার",p2:"বাংলা + ইংরেজি কণ্ঠ, শব্দ ধরে ধরে",p3:"সহজ ভাষায় সারসংক্ষেপ",p4:"যেকোনো পেজের অ্যাক্সেসিবিলিটি স্কোর",
  step1:"আপনার লেখা আনুন",tabText:"লেখা বসান",tabUrl:"ওয়েবসাইটের লিংক",tabSamples:"নমুনা দেখুন",
  pasteLabel:"যেকোনো লেখা বসান — নোটিশ, পড়া, খবর, চিঠি",urlLabel:"ওয়েবসাইটের লিংক বসান — পড়ার মতো লেখা আমরা এনে দেব",
  fetch:"আনুন",urlHint:"কিছু সাইট আনতে বাধা দেয়। তখন লেখা কপি করে বসালেই হবে — সেটা সবসময় কাজ করে।",
  sampleHint:"এক ট্যাপে উদাহরণ লোড হবে, সবকিছু কাজ করতে দেখবেন।",makeReadable:"পড়ার মতো করুন →",clear:"মুছুন",openFile:"টেক্সট ফাইল খুলুন",
  step2:"আরামদায়ক করুন",theme:"রঙের থিম",font:"পড়ার ফন্ট",size:"লেখার আকার",lineHeight:"লাইনের ফাঁক",
  letterSpacing:"অক্ষরের ফাঁক (ইংরেজি)",width:"লাইনের প্রস্থ",dyslexia:"ডিসলেক্সিয়া-বান্ধব ফাঁক",ruler:"ফোকাস রুলার",
  bold:"মোটা লেখা",firstLetters:"প্রথম অক্ষর মোটা",rulerHint:"ফোকাস রুলার: মাউস/আঙুল লেখার ওপর নিন, অথবা ↑ ↓ চাপুন — লাইন ধরে এগোন।",
  step3:"বুঝে নিন",statsEmpty:"লেখা লোড করলে পড়তে কত সময় লাগবে, কতটা কঠিন, আর সহজ সারসংক্ষেপ দেখাব।",
  summarize:"সহজ ভাষায় সারসংক্ষেপ",listenSummary:"▶ সারসংক্ষেপ শুনুন",history:"সাম্প্রতিক পড়া",clearHistory:"ইতিহাস মুছুন",
  historyHint:"শুধু এই ডিভাইসে, আপনার ব্রাউজারে সেভ থাকে। অন্য কেউ দেখতে পারে না।",
  reader:"পড়ার জায়গা",copy:"লেখা কপি",download:"ডাউনলোড .txt",print:"বড় করে ছাপুন",
  emptyBig:"আপনার পরিষ্কার, শান্ত পেজ এখানে আসবে।",emptySmall:"বাঁয়ে লেখা বসান, ওয়েবসাইট আনুন, বা নমুনা ট্যাপ করুন — তারপর “পড়ার মতো করুন” চাপুন।",
  clickWord:"টিপ: যেকোনো শব্দে ট্যাপ করলে সেখান থেকে শোনা শুরু হবে।",
  checkerKicker:"ওয়েবসাইট নির্মাতা, স্কুল, অফিস, দোকানের জন্য",checkerH:"আপনার পেজ কি সবার জন্য খোলা?",
  checkerLede:"পেজের HTML বসান, অথবা লিংক দিন। ছবির বর্ণনা, হেডিংয়ের ক্রম, লিংকের লেখা, ফর্মের লেবেল, পেজের ভাষা, কনট্রাস্টসহ অনেক কিছু যাচাই করে স্কোর ও সহজ সমাধান দেব। যাচাই আপনার ব্রাউজারেই হয়।",
  htmlLabel:"HTML কোড বসান",checkUrlLabel:"…অথবা যাচাইয়ের ওয়েবসাইট লিংক",runCheck:"অ্যাক্সেসিবিলিটি যাচাই করুন",
  sampleBad:"খারাপ পেজ দেখুন",sampleGood:"ভালো পেজ দেখুন",scoreEmpty:"আপনার স্কোর ও সমাধানের তালিকা এখানে আসবে।",
  whyH:"কেন এটি আছে",why1h:"সবাই একভাবে পড়ে না",why1:"ছোট ধূসর লেখা, ভিড় করা পেজ আর শুধু-ইংরেজি টুল দাদা-দাদি, নতুন পাঠক আর কম দৃষ্টি বা ডিসলেক্সিয়া থাকা মানুষকে বাইরে রাখে। AccessLens পাঠককেই নিয়ন্ত্রণ দেয় — আকার, ফাঁক, রঙ, গতি।",
  why2h:"বাংলা আগে, পরে নয়",why2:"বাংলা লেখায় যুক্তাক্ষর ঠিক থাকে, অক্ষরের ফাঁক শূন্য থাকে যাতে যুক্তাক্ষর ভাঙে না, আর বাংলা কখনো ইংরেজির চেয়ে ছোট হয় না। লেখা বাংলা হলে বাংলা কণ্ঠ নিজে থেকেই বেছে নেওয়া হয়।",
  why3h:"গোপনীয়তা নকশাতেই",why3:"বসানো লেখা আপনার ডিভাইস ছাড়ে না। ইতিহাস ও সেটিংস ব্রাউজারের লোকাল স্টোরেজে থাকে। একমাত্র নেটওয়ার্ক কল হলো আপনার চাওয়া পেজটি আনা।",
  shortcutsH:"কিবোর্ড শর্টকাট",footer:"সবার জন্য ফ্রি। Code for Humanity-র জন্য তৈরি — প্রযুক্তি যা অন্তর্ভুক্ত করে, বাদ দেয় না।",
  footer2:"কণ্ঠ আসে আপনার ডিভাইস/ব্রাউজার থেকে, তাই বাংলা কণ্ঠের মান ইনস্টল করা কণ্ঠের ওপর নির্ভর করে। Android-এ Google Text-to-Speech-এ বাংলা আছে।",
  stop:"থামান",speed:"গতি",ttsReady:"শুনতে প্রস্তুত"}
};
let uiLang = store.get("uiLang","en");
const enText = {};
$$("[data-i18n]").forEach(el => enText[el.dataset.i18n] = el.innerHTML);
function applyLang(){
  $$("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = uiLang === "bn" && I18N.bn[k] ? I18N.bn[k] : enText[k];
    if(uiLang === "bn") el.setAttribute("lang","bn"); else el.removeAttribute("lang");
  });
  document.documentElement.lang = uiLang === "bn" ? "bn" : "en";
  store.set("uiLang", uiLang);
}
$("#uiLangBtn").addEventListener("click", () => { uiLang = uiLang === "bn" ? "en" : "bn"; applyLang(); });

/* ---------- samples ---------- */
const SAMPLES = {
  bnNotice:{title:"স্কুলের নোটিশ", text:`আগামী রবিবার থেকে বিদ্যালয়ের সকল শ্রেণির পাঠদান সকাল নয়টায় শুরু হবে। শিক্ষার্থীদের অবশ্যই সকাল পৌনে নয়টার মধ্যে বিদ্যালয়ে উপস্থিত হতে হবে।

বার্ষিক ক্রীড়া প্রতিযোগিতা আগামী মাসের পনেরো তারিখে অনুষ্ঠিত হবে। যারা অংশ নিতে চায়, তাদের নাম শ্রেণি শিক্ষকের কাছে জমা দিতে হবে। প্রতিযোগিতায় দৌড়, লাফ এবং বল নিক্ষেপ থাকবে।

অভিভাবকদের অনুরোধ করা হচ্ছে, সন্তানদের নিয়মিত পড়াশোনার দিকে খেয়াল রাখুন। কোনো সমস্যা হলে বিদ্যালয়ের কার্যালয়ে যোগাযোগ করুন। ধন্যবাদ।`},
  enNews:{title:"City library opens late for students", text:`The city library will stay open until ten at night from this week, giving students a quiet place to study after school. The reading room has new lights, more chairs, and free drinking water.

"We heard from many families that home is not always quiet," said the head librarian. "Now every student has a desk, a lamp, and help if they need it."

Membership is free for anyone under eighteen. Bring a school card to the front desk, and staff will make your library card in five minutes. Books can be borrowed for three weeks at a time.`},
  bnStory:{title:"নদীর ধারে", text:`ভোরবেলা নদীর ধারে কুয়াশা জমেছিল। রফিক তার ছোট নৌকাটা ঠেলে পানিতে নামাল। আজ সে ওপারের হাটে যাবে, মায়ের জন্য ওষুধ আনতে।

নদীটা শান্ত ছিল। পাখিরা ডাকছিল, আর দূরে একটা বড় জাহাজ ধীরে ধীরে এগিয়ে আসছিল। রফিক বৈঠা চালাতে চালাতে ভাবল, পড়াশোনা শেষ করে একদিন সে-ও বড় জাহাজের ক্যাপ্টেন হবে।

হাটে পৌঁছে সে ওষুধ কিনল, আর মায়ের প্রিয় মিষ্টি কিনতে ভুলল না। ফেরার পথে সূর্য উঠে গেছে, কুয়াশা মিলিয়ে গেছে। নদীটা তখন রুপালি আলোয় ঝলমল করছিল।`},
  enHard:{title:"A difficult paragraph", text:`The utilization of complicated administrative procedures frequently creates significant obstacles for individuals who are attempting to obtain essential public services. Consequently, numerous citizens experience considerable frustration when they endeavor to navigate bureaucratic requirements that are inadequately explained. Furthermore, the absence of accessible information in plain language disproportionately affects elderly residents and people with limited formal education. Municipal authorities should therefore prioritize the simplification of official communications and ensure that important announcements are available in multiple formats, including large print and audio.`}
};

/* ---------- state ---------- */
let doc = { title:"", text:"", source:"" };
let settings = Object.assign({theme:"paper",font:"default",size:22,lh:1.8,ls:0,width:38,
  dyslexia:false,ruler:false,bold:false,bionic:false,rate:1,voice:""}, store.get("settings",{}));
const THEMES = {
  paper:{bg:"#fffdf6",ink:"#1c2422"}, white:{bg:"#ffffff",ink:"#111111"},
  sepia:{bg:"#f3e5c8",ink:"#3d2c14"}, dark:{bg:"#161c1a",ink:"#f0ead6"},
  contrast:{bg:"#000000",ink:"#ffe600"}, blue:{bg:"#dfe7ec",ink:"#16262e"}
};
const FONTS = {
  default:'"DM Sans","Hind Siliguri",sans-serif',
  atkinson:'"Atkinson Hyperlegible","Hind Siliguri",sans-serif',
  lexend:'"Lexend","Hind Siliguri",sans-serif',
  serif:'"Fraunces","Hind Siliguri",serif'
};

function applySettings(){
  const r = document.documentElement.style, t = THEMES[settings.theme] || THEMES.paper;
  r.setProperty("--reader-bg", t.bg); r.setProperty("--reader-ink", t.ink);
  r.setProperty("--reader-size", settings.size + "px");
  r.setProperty("--reader-lh", settings.lh);
  r.setProperty("--reader-ls", (settings.dyslexia ? Math.max(settings.ls, .06) : settings.ls) + "em");
  r.setProperty("--reader-w", settings.width + "em");
  r.setProperty("--reader-font", FONTS[settings.font] || FONTS.default);
  $("#reader").classList.toggle("bold", settings.bold);
  $("#sizeOut").textContent = settings.size + "px";
  $("#lhOut").textContent = Number(settings.lh).toFixed(1);
  $("#lsOut").textContent = Number(settings.ls).toFixed(2);
  $("#wOut").textContent = settings.width + "em";
  $("#rateOut").textContent = Number(settings.rate).toFixed(1) + "×";
  $("#themeSel").value = settings.theme; $("#fontSel").value = settings.font;
  $("#sizeRange").value = settings.size; $("#lhRange").value = settings.lh;
  $("#lsRange").value = settings.ls; $("#wRange").value = settings.width;
  $("#rateRange").value = settings.rate;
  $("#dyslexiaBtn").setAttribute("aria-pressed", settings.dyslexia);
  $("#rulerBtn").setAttribute("aria-pressed", settings.ruler);
  $("#boldBtn").setAttribute("aria-pressed", settings.bold);
  $("#syllableBtn").setAttribute("aria-pressed", settings.bionic);
  $("#ruler").hidden = !settings.ruler;
  store.set("settings", settings);
}
[["themeSel","theme"],["fontSel","font"]].forEach(([id,key]) =>
  $("#"+id).addEventListener("change", e => { settings[key] = e.target.value; applySettings(); }));
[["sizeRange","size"],["lhRange","lh"],["lsRange","ls"],["wRange","width"],["rateRange","rate"]].forEach(([id,key]) =>
  $("#"+id).addEventListener("input", e => { settings[key] = parseFloat(e.target.value); applySettings(); }));
[["dyslexiaBtn","dyslexia"],["rulerBtn","ruler"],["boldBtn","bold"]].forEach(([id,key]) =>
  $("#"+id).addEventListener("click", () => { settings[key] = !settings[key]; applySettings(); }));
$("#syllableBtn").addEventListener("click", () => { settings.bionic = !settings.bionic; applySettings(); if(doc.text) renderReader(); });
$("#bigTextBtn").addEventListener("click", e => {
  const on = document.body.classList.toggle("big-ui");
  e.currentTarget.setAttribute("aria-pressed", on);
});

/* ---------- tabs ---------- */
$$(".tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".tab").forEach(t => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", t === tab); });
  ["text","url","samples"].forEach(name => $("#pane-"+name).hidden = name !== tab.id.replace("tab-",""));
}));

/* ---------- text pipeline ---------- */
function cleanText(t){
  return t.replace(/\r/g,"").replace(/[ \t]+/g," ")
    .replace(/\n{3,}/g,"\n\n").split("\n").map(l => l.trim()).join("\n").trim();
}
function wordsOf(t){ return t.split(/\s+/).filter(Boolean); }
function sentencesOf(t){
  const m = t.replace(/\n+/g," ").match(/[^.!?।…]+[.!?।…]+["'”)]?|[^.!?।…]+$/g);
  return (m || []).map(s => s.trim()).filter(s => s.length > 1);
}
function updateCount(){
  const t = $("#textInput").value;
  $("#charCount").textContent = t.length + " characters · " + wordsOf(t).length + " words";
}
$("#textInput").addEventListener("input", updateCount);

let wordSpans = []; // {el, text, charStart}
function renderReader(){
  stopSpeech();
  const reader = $("#reader"); wordSpans = [];
  if(!doc.text){ return; }
  const paras = doc.text.split(/\n{2,}|\n/).map(p => p.trim()).filter(Boolean);
  let charPos = 0, html = "";
  paras.forEach(p => {
    const bn = bnRatio(p) > 0.3;
    html += `<p class="para${bn ? " bn-para" : ""}"${bn ? ' lang="bn"' : ""}>`;
    p.split(/(\s+)/).forEach(tok => {
      if(!tok) return;
      if(/^\s+$/.test(tok)){ html += " "; charPos += tok.length; return; }
      let inner = esc(tok);
      if(settings.bionic && !isBN(tok) && tok.length > 3){
        const cut = Math.ceil(tok.length / 2);
        inner = `<span class="bionic">${esc(tok.slice(0,cut))}</span>${esc(tok.slice(cut))}`;
      }
      html += `<span class="w" data-i="${wordSpans.length}" data-pos="${charPos}">${inner}</span>`;
      wordSpans.push({text:tok, pos:charPos});
      charPos += tok.length;
    });
    html += "</p>"; charPos += 2;
  });
  reader.innerHTML = html;
  wordSpans.forEach((w,i) => w.el = reader.querySelector(`[data-i="${i}"]`));
  reader.querySelectorAll(".w").forEach(el =>
    el.addEventListener("click", () => speakFrom(parseInt(el.dataset.i,10))));
  const title = $("#docTitle");
  title.hidden = !doc.title; title.textContent = doc.title || "";
  if(doc.title && isBN(doc.title)) title.setAttribute("lang","bn"); else title.removeAttribute("lang");
  const mins = Math.max(1, Math.round(wordsOf(doc.text).length / 150));
  $("#docMeta").textContent = wordsOf(doc.text).length + " words · about " + mins +
    " min to read · " + (bnRatio(doc.text) > .3 ? "Bengali" : "English") +
    (doc.source ? " · from " + doc.source : "");
  renderStats();
  $("#summaryBox").hidden = true;
  pickVoiceForText();
}
function loadDoc(title, text, source){
  doc = { title: title || "", text: cleanText(text), source: source || "" };
  if(!doc.text){ announce("No text found."); return; }
  renderReader(); saveHistory();
  announce("Readable page ready. " + wordsOf(doc.text).length + " words.");
  if(window.innerWidth <= 900) $("#reader").scrollIntoView({behavior:"smooth", block:"start"});
}
$("#readBtn").addEventListener("click", () => {
  const t = $("#textInput").value.trim();
  if(t) return loadDoc("", t, "pasted text");
  const u = $("#urlInput").value.trim();
  if(u) return fetchUrl(u);
  announce("Paste some text first, or try a sample.");
  $("#textInput").focus();
});
$("#clearBtn").addEventListener("click", () => {
  $("#textInput").value = ""; $("#urlInput").value = ""; updateCount(); stopSpeech();
  doc = {title:"",text:"",source:""}; wordSpans = [];
  $("#reader").innerHTML = `<div class="empty-state"><p class="empty-big">Your clean, calm page will appear here.</p><p>Paste text, fetch a website, or tap a sample.</p><p lang="bn" class="empty-bn">এখানে আপনার লেখা বড়, পরিষ্কার করে দেখা যাবে।</p></div>`;
  $("#docTitle").hidden = true; $("#docMeta").textContent = "";
  $("#stats").innerHTML = `<p class="muted">Load some text to see reading time, difficulty and a summary.</p>`;
  $("#summaryBox").hidden = true;
});
$$(".sample").forEach(b => b.addEventListener("click", () => {
  const s = SAMPLES[b.dataset.sample];
  $("#textInput").value = s.text; updateCount();
  loadDoc(s.title, s.text, "sample");
}));
$("#fileInput").addEventListener("change", e => {
  const f = e.target.files[0]; if(!f) return;
  f.text().then(t => { $("#textInput").value = t; updateCount(); loadDoc(f.name.replace(/\.(txt|md)$/i,""), t, "file"); });
});

/* ---------- URL fetch (reader proxies, free, CORS-enabled) ---------- */
async function fetchReadable(url){
  const tries = [
    "https://r.jina.ai/" + url,
    "https://api.allorigins.win/raw?url=" + encodeURIComponent(url)
  ];
  let lastErr;
  for(const u of tries){
    try{
      const res = await fetch(u);
      if(!res.ok) throw new Error("HTTP " + res.status);
      const body = await res.text();
      if(body && body.trim().length > 80) return body;
      throw new Error("Empty response");
    }catch(e){ lastErr = e; }
  }
  throw lastErr || new Error("Fetch failed");
}
function htmlToText(html){
  const d = new DOMParser().parseFromString(html, "text/html");
  d.querySelectorAll("script,style,nav,header,footer,aside,form,iframe,noscript,svg").forEach(n => n.remove());
  const title = (d.querySelector("title")?.textContent || "").trim();
  const main = d.querySelector("main,article") || d.body;
  const blocks = [...main.querySelectorAll("h1,h2,h3,p,li,blockquote")]
    .map(n => n.textContent.replace(/\s+/g," ").trim()).filter(t => t.length > 25);
  const text = blocks.length ? [...new Set(blocks)].join("\n\n")
    : main.textContent.replace(/\s+/g," ").trim();
  return { title, text };
}
function markdownToText(md){
  let title = "";
  const lines = md.split("\n").filter(l => {
    if(/^Title:/i.test(l)){ title = l.replace(/^Title:\s*/i,"").trim(); return false; }
    if(/^(URL Source|Published Time|Markdown Content):/i.test(l)) return false;
    return true;
  });
  const text = lines.join("\n")
    .replace(/!\[[^\]]*\]\([^)]*\)/g,"")
    .replace(/\[([^\]]+)\]\([^)]*\)/g,"$1")
    .replace(/^#{1,6}\s+/gm,"").replace(/[*_`>]/g,"");
  return { title, text };
}
async function fetchUrl(raw){
  let url = raw.trim();
  if(!/^https?:\/\//i.test(url)) url = "https://" + url;
  const st = $("#fetchStatus");
  st.textContent = "Fetching the page… / পেজটি আনা হচ্ছে…";
  $("#fetchBtn").disabled = true;
  try{
    const body = await fetchReadable(url);
    const parsed = /<html[\s>]/i.test(body.slice(0,2000)) ? htmlToText(body) : markdownToText(body);
    if(wordsOf(parsed.text).length < 20) throw new Error("Very little readable text on that page.");
    st.textContent = "✓ Fetched. Clean text is in the reading area.";
    $("#textInput").value = parsed.text; updateCount();
    loadDoc(parsed.title, parsed.text, new URL(url).hostname);
  }catch(e){
    st.textContent = "Could not fetch that page (" + e.message + "). Copy its text and paste it in the first tab instead.";
    announce("Fetch failed. Paste the text instead.");
  }finally{ $("#fetchBtn").disabled = false; }
}
$("#fetchBtn").addEventListener("click", () => { const u = $("#urlInput").value.trim(); if(u) fetchUrl(u); });
$("#urlInput").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); $("#fetchBtn").click(); } });

/* ---------- stats, difficulty, summary ---------- */
function syllables(w){
  w = w.toLowerCase().replace(/[^a-z]/g,""); if(!w) return 1;
  const m = w.match(/[aeiouy]+/g); let n = m ? m.length : 1;
  if(w.endsWith("e") && n > 1) n--;
  return Math.max(1, n);
}
function analyze(t){
  const words = wordsOf(t), sents = sentencesOf(t);
  const bn = bnRatio(t) > .3;
  const avgSent = sents.length ? words.length / sents.length : words.length;
  let ease = null, grade = null;
  if(!bn && words.length > 20){
    const syl = words.reduce((a,w) => a + syllables(w), 0);
    ease = Math.round(206.835 - 1.015 * avgSent - 84.6 * (syl / words.length));
    grade = Math.max(1, Math.round(0.39 * avgSent + 11.8 * (syl / words.length) - 15.59));
  }
  const hard = [...new Set(words.map(w => w.replace(/[^\p{L}\p{M}-]/gu,""))
    .filter(w => w.length >= (bn ? 9 : 10)))].slice(0, 14);
  const longSents = sents.filter(s => wordsOf(s).length > 25).length;
  let level, pct;
  if(ease !== null){ pct = Math.max(4, Math.min(100, 100 - ease));
    level = ease >= 70 ? "Easy" : ease >= 50 ? "Medium" : ease >= 30 ? "Hard" : "Very hard"; }
  else { pct = Math.min(100, Math.round(avgSent * 3.2));
    level = avgSent <= 12 ? "Easy" : avgSent <= 18 ? "Medium" : avgSent <= 25 ? "Hard" : "Very hard"; }
  return { words: words.length, sents: sents.length, avgSent: avgSent.toFixed(1),
    mins: Math.max(1, Math.round(words.length / 150)), ease, grade, hard, longSents, level, pct, bn };
}
function renderStats(){
  if(!doc.text) return;
  const a = analyze(doc.text);
  $("#stats").innerHTML = `
    <div class="stat"><b>${a.words}</b><span>words</span></div>
    <div class="stat"><b>${a.mins} min</b><span>reading time</span></div>
    <div class="stat"><b>${a.sents}</b><span>sentences</span></div>
    <div class="stat"><b>${a.avgSent}</b><span>words / sentence</span></div>
    <div class="difficulty"><p style="margin:4px 0"><strong>Difficulty: ${a.level}</strong>
      ${a.ease !== null ? `· reading ease ${a.ease}/100 · about grade ${a.grade}` : "· based on sentence length"}
      ${a.longSents ? `· ${a.longSents} very long sentence${a.longSents>1?"s":""}` : ""}</p>
      <div class="meter" role="img" aria-label="Difficulty ${a.level}"><i style="width:${a.pct}%"></i></div></div>`;
}
const SIMPLE = {utilization:"use",utilize:"use",approximately:"about",consequently:"so",furthermore:"also",
  numerous:"many",individuals:"people",attempting:"trying",obtain:"get",essential:"needed",significant:"big",
  obstacles:"problems",endeavor:"try",inadequately:"poorly",absence:"lack",disproportionately:"unfairly",
  prioritize:"put first",simplification:"making simpler",communications:"messages",assistance:"help",
  purchase:"buy",require:"need",sufficient:"enough",demonstrate:"show",indicate:"show",therefore:"so",
  however:"but",regarding:"about",commence:"start",terminate:"end",additional:"more",previous:"earlier",
  immediately:"now",frequently:"often",considerable:"a lot of",frustration:"annoyance",navigate:"get through",
  bureaucratic:"office",requirements:"rules",accessible:"easy to use",elderly:"older",residents:"people",
  authorities:"officials",municipal:"city",announcements:"notices",available:"ready",including:"with"};
function simplifySentence(s){
  let out = s.replace(/[A-Za-z]+/g, w => {
    const rep = SIMPLE[w.toLowerCase()];
    if(!rep) return w;
    return /^[A-Z]/.test(w) ? rep[0].toUpperCase() + rep.slice(1) : rep;
  });
  return out;
}
function summarize(t){
  const sents = sentencesOf(t);
  if(sents.length <= 3) return sents.map(simplifySentence);
  const freq = {};
  wordsOf(t.toLowerCase()).forEach(w => { w = w.replace(/[^\p{L}\p{M}]/gu,""); if(w.length > 3) freq[w] = (freq[w]||0)+1; });
  const scored = sents.map((s,i) => {
    const ws = wordsOf(s.toLowerCase());
    const score = ws.reduce((a,w) => a + (freq[w.replace(/[^\p{L}\p{M}]/gu,"")] || 0), 0) / Math.max(6, ws.length)
      + (i === 0 ? 2.5 : i === sents.length - 1 ? 1 : 0)
      - (ws.length > 32 ? 2 : 0);
    return { s, i, score };
  });
  const keep = Math.min(5, Math.max(2, Math.ceil(sents.length / 3)));
  return scored.sort((a,b) => b.score - a.score).slice(0, keep)
    .sort((a,b) => a.i - b.i).map(x => simplifySentence(x.s));
}
let lastSummary = "";
$("#summaryBtn").addEventListener("click", () => {
  if(!doc.text){ announce("Load some text first."); return; }
  const a = analyze(doc.text), points = summarize(doc.text);
  lastSummary = points.join(" ");
  const box = $("#summaryBox");
  box.innerHTML = `<h3>${a.bn ? "সহজ ভাষায় মূল কথা" : "The main points, in plain words"}</h3>
    <ul>${points.map(p => `<li${isBN(p) ? ' lang="bn"' : ""}>${esc(p)}</li>`).join("")}</ul>
    ${a.hard.length ? `<p style="margin:.6em 0 0"><strong>${a.bn ? "কঠিন শব্দ" : "Hard words in this text"}:</strong></p>
      <div class="hard-words">${a.hard.map(w => `<span${isBN(w)?' lang="bn"':""}>${esc(w)}</span>`).join("")}</div>` : ""}
    <p class="muted small">${a.bn ? "মূল লেখার সবচেয়ে গুরুত্বপূর্ণ বাক্যগুলো বেছে সহজ শব্দে সাজানো হয়েছে।" : "Built on your device from the most important sentences, with hard words swapped for plain ones."}</p>`;
  box.hidden = false; box.focus();
});
$("#listenSummaryBtn").addEventListener("click", () => {
  if(!lastSummary) $("#summaryBtn").click();
  if(lastSummary) speakText(lastSummary);
});

/* ---------- history ---------- */
function saveHistory(){
  let h = store.get("history", []);
  const item = { title: doc.title || doc.text.slice(0, 60) + "…", text: doc.text.slice(0, 20000),
    source: doc.source, when: Date.now() };
  h = [item, ...h.filter(x => x.text !== item.text)].slice(0, 8);
  store.set("history", h); renderHistory();
}
function renderHistory(){
  const h = store.get("history", []), list = $("#historyList");
  list.innerHTML = h.length ? "" : `<li class="muted" style="padding:8px 0">Nothing yet — your recent reading will appear here.</li>`;
  h.forEach((item, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.innerHTML = `${esc(item.title)}<small>${new Date(item.when).toLocaleString()} · ${wordsOf(item.text).length} words${item.source ? " · " + esc(item.source) : ""}</small>`;
    if(isBN(item.title)) b.setAttribute("lang","bn");
    b.addEventListener("click", () => { $("#textInput").value = item.text; updateCount(); loadDoc(item.title, item.text, item.source); });
    li.appendChild(b); list.appendChild(li);
  });
}
$("#clearHistoryBtn").addEventListener("click", () => { store.set("history", []); renderHistory(); });

/* ---------- copy / download / print ---------- */
$("#copyBtn").addEventListener("click", async () => {
  if(!doc.text) return;
  try{ await navigator.clipboard.writeText(doc.text); announce("Text copied."); $("#copyBtn").textContent = "✓ Copied"; }
  catch(e){ announce("Copy failed."); }
  setTimeout(() => $("#copyBtn").textContent = "Copy text", 1800);
});
$("#downloadBtn").addEventListener("click", () => {
  if(!doc.text) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([doc.text], {type:"text/plain;charset=utf-8"}));
  a.download = "accesslens-reading.txt"; a.click(); URL.revokeObjectURL(a.href);
});
$("#printBtn").addEventListener("click", () => window.print());

/* ---------- focus ruler ---------- */
const readerEl = $("#reader"), ruler = $("#ruler");
let rulerY = 60;
function placeRuler(y){
  const wrap = $("#readerWrap").getBoundingClientRect();
  const lineH = settings.size * settings.lh;
  rulerY = Math.max(0, Math.min(wrap.height - lineH, y - lineH / 2));
  ruler.style.top = rulerY + "px"; ruler.style.height = lineH + "px";
}
readerEl.addEventListener("pointermove", e => {
  if(!settings.ruler) return;
  placeRuler(e.clientY - $("#readerWrap").getBoundingClientRect().top);
});
readerEl.addEventListener("keydown", e => {
  if(!settings.ruler) return;
  const lineH = settings.size * settings.lh;
  if(e.key === "ArrowDown"){ e.preventDefault(); placeRuler(rulerY + lineH * 1.5); }
  if(e.key === "ArrowUp"){ e.preventDefault(); placeRuler(rulerY - lineH * 1.5); }
});

/* ---------- TTS with word highlighting ---------- */
const synth = window.speechSynthesis;
let voices = [], speaking = false, paused = false, chunks = [], chunkIdx = 0, hlTimer = null, currentWord = -1;
function loadVoices(){
  if(!synth) return;
  voices = synth.getVoices();
  const sel = $("#voiceSel");
  const bn = voices.filter(v => /^bn/i.test(v.lang)), en = voices.filter(v => /^en/i.test(v.lang));
  const rest = voices.filter(v => !/^bn|^en/i.test(v.lang));
  const ordered = [...bn, ...en, ...rest];
  sel.innerHTML = ordered.length
    ? ordered.map(v => `<option value="${esc(v.name)}">${/^bn/i.test(v.lang) ? "বাংলা · " : ""}${esc(v.name)} (${esc(v.lang)})</option>`).join("")
    : `<option value="">Default device voice</option>`;
  if(settings.voice && ordered.some(v => v.name === settings.voice)) sel.value = settings.voice;
  pickVoiceForText();
}
function pickVoiceForText(){
  if(!voices.length || !doc.text) return;
  const wantBN = bnRatio(doc.text) > .3;
  const sel = $("#voiceSel");
  const current = voices.find(v => v.name === sel.value);
  if(current && (wantBN ? /^bn/i.test(current.lang) : /^en/i.test(current.lang))) return;
  const match = voices.find(v => wantBN ? /^bn/i.test(v.lang) : /^en[-_]/i.test(v.lang));
  if(match){ sel.value = match.name; settings.voice = match.name; store.set("settings", settings); }
  $("#ttsStatus").textContent = wantBN && !voices.some(v => /^bn/i.test(v.lang))
    ? "No Bengali voice on this device — using default voice"
    : "Ready to listen";
}
if(synth){ loadVoices(); synth.onvoiceschanged = loadVoices; }
else $("#ttsStatus").textContent = "Speech is not supported in this browser";
$("#voiceSel").addEventListener("change", e => { settings.voice = e.target.value; store.set("settings", settings); });

function highlight(i){
  if(currentWord >= 0 && wordSpans[currentWord]?.el) wordSpans[currentWord].el.classList.remove("speaking");
  currentWord = i;
  const w = wordSpans[i];
  if(w?.el){
    w.el.classList.add("speaking");
    const r = w.el.getBoundingClientRect(), box = readerEl.getBoundingClientRect();
    if(r.top < box.top + 30 || r.bottom > box.bottom - 30)
      readerEl.scrollTop += r.top - box.top - box.height / 3;
    if(settings.ruler) placeRuler(r.top - $("#readerWrap").getBoundingClientRect().top + r.height / 2);
  }
}
function clearHighlight(){ highlight(-1); currentWord = -1; }
function setPlayUI(){
  $("#playBtn").textContent = speaking && !paused ? "⏸" : "▶";
  $("#playBtn").setAttribute("aria-label", speaking && !paused ? "Pause listening" : "Play listening");
  $("#ttsStatus").textContent = speaking ? (paused ? "Paused" : "Listening…") : "Ready to listen";
}
function speakChunks(list){
  chunks = list; chunkIdx = 0; speaking = true; paused = false; setPlayUI(); nextChunk();
}
function nextChunk(){
  if(chunkIdx >= chunks.length){ speaking = false; paused = false; clearHighlight(); setPlayUI(); announce("Finished listening."); return; }
  const chunk = chunks[chunkIdx];
  const u = new SpeechSynthesisUtterance(chunk.text);
  const v = voices.find(x => x.name === $("#voiceSel").value);
  if(v){ try{ u.voice = v; }catch(e){} u.lang = v.lang; }
  else u.lang = bnRatio(chunk.text) > .3 ? "bn-BD" : "en-US";
  u.rate = settings.rate; u.pitch = 1;
  let boundarySeen = false;
  u.onboundary = e => {
    if(e.charIndex === undefined || chunk.startWord === undefined) return;
    boundarySeen = true;
    const before = chunk.text.slice(0, e.charIndex);
    const n = before.split(/\s+/).filter(Boolean).length;
    highlight(Math.min(chunk.startWord + n, chunk.endWord));
  };
  u.onend = () => { clearInterval(hlTimer); chunkIdx++; if(speaking && !paused) nextChunk(); };
  u.onerror = e => { clearInterval(hlTimer); if(e.error !== "canceled" && e.error !== "interrupted"){ chunkIdx++; if(speaking) nextChunk(); } };
  synth.speak(u);
  // Fallback highlighting for voices that never fire boundary events
  if(chunk.startWord !== undefined){
    const total = chunk.endWord - chunk.startWord + 1;
    const estMs = Math.max(900, chunk.text.length * 62 / settings.rate);
    let step = 0; highlight(chunk.startWord);
    clearInterval(hlTimer);
    hlTimer = setInterval(() => {
      if(boundarySeen || paused) return;
      step++;
      const i = chunk.startWord + Math.min(total - 1, Math.floor(step * 200 / estMs * total));
      highlight(i);
    }, 200);
  }
}
function speakFrom(wordIndex){
  if(!synth || !doc.text) return;
  synth.cancel(); clearInterval(hlTimer);
  const sents = sentencesOf(doc.text);
  // Map sentences to word ranges
  let pos = 0; const ranges = sents.map(s => {
    const n = wordsOf(s).length; const r = { text:s, startWord:pos, endWord:pos + n - 1 }; pos += n; return r;
  });
  const start = Math.max(0, ranges.findIndex(r => wordIndex <= r.endWord));
  speakChunks(ranges.slice(start === -1 ? 0 : start));
  announce("Listening from here.");
}
function speakText(t){
  if(!synth) return;
  synth.cancel(); clearInterval(hlTimer);
  speakChunks(sentencesOf(t).map(s => ({ text:s })));
}
function stopSpeech(){
  if(synth) synth.cancel();
  clearInterval(hlTimer); speaking = false; paused = false; chunks = []; clearHighlight(); setPlayUI();
}
$("#playBtn").addEventListener("click", () => {
  if(!synth){ announce("Speech is not supported in this browser."); return; }
  if(speaking && !paused){ synth.pause(); paused = true; setPlayUI(); return; }
  if(speaking && paused){ synth.resume(); paused = false; setPlayUI(); return; }
  if(!doc.text){ announce("Load some text first, then press play."); return; }
  speakFrom(0);
});
$("#stopBtn").addEventListener("click", stopSpeech);

/* ---------- keyboard shortcuts ---------- */
document.addEventListener("keydown", e => {
  if(!e.altKey) return;
  const k = e.key.toLowerCase();
  if(k === "p"){ e.preventDefault(); $("#playBtn").click(); }
  if(k === "s"){ e.preventDefault(); stopSpeech(); }
  if(k === "r"){ e.preventDefault(); $("#rulerBtn").click(); }
  if(k === "+" || k === "="){ e.preventDefault(); settings.size = Math.min(44, settings.size + 2); applySettings(); }
  if(k === "-"){ e.preventDefault(); settings.size = Math.max(16, settings.size - 2); applySettings(); }
});

/* ---------- accessibility checker ---------- */
const BAD_SAMPLE = `<html><head></head><body>
<h1>Welcome</h1><h3>Our shop</h3>
<img src="shop.jpg"><img src="team.jpg" alt="">
<p style="color:#bbbbbb;background:#ffffff;font-size:11px">Tiny light grey text nobody can read.</p>
<a href="/page">click here</a> <a href="/x">here</a>
<form><input type="text" placeholder="Your name"><input type="submit" value=""></form>
<button></button>
</body></html>`;
const GOOD_SAMPLE = `<!DOCTYPE html>
<html lang="en"><head><title>Neighbourhood Library — Opening Hours</title>
<meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body><header><h1>Neighbourhood Library</h1></header>
<main><h2>Opening hours</h2>
<p style="color:#1c2422;background:#ffffff;font-size:18px">We are open every day from 9am to 10pm.</p>
<img src="reading-room.jpg" alt="Students reading at long tables in the bright reading room">
<h2>Join the library</h2>
<form><label for="name">Your name</label><input id="name" type="text">
<button type="submit">Join now</button></form>
<p>See our <a href="/events">full list of this month's reading events</a>.</p>
</main></body></html>`;
$("#checkSampleBad").addEventListener("click", () => { $("#htmlInput").value = BAD_SAMPLE; runCheck(BAD_SAMPLE); });
$("#checkSampleGood").addEventListener("click", () => { $("#htmlInput").value = GOOD_SAMPLE; runCheck(GOOD_SAMPLE); });

function lum(hex){
  const c = hex.replace("#","");
  const v = c.length === 3 ? c.split("").map(x => x + x).join("") : c;
  const [r,g,b] = [0,2,4].map(i => parseInt(v.substr(i,2),16) / 255)
    .map(x => x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4));
  return .2126*r + .7152*g + .0722*b;
}
function contrastRatio(fg, bg){
  const a = lum(fg), b = lum(bg);
  return (Math.max(a,b) + .05) / (Math.min(a,b) + .05);
}
function runCheck(html){
  const d = new DOMParser().parseFromString(html, "text/html");
  const checks = [];
  const add = (status, title, detail, fix) => checks.push({status, title, detail, fix});

  const lang = d.documentElement.getAttribute("lang");
  add(lang ? "pass" : "fail", "Page language declared",
    lang ? `Screen readers will use the right pronunciation (lang="${lang}").`
         : "No lang attribute — screen readers may pronounce Bengali text as English, or the reverse.",
    lang ? "" : 'Add lang="bn" or lang="en" to the <html> tag.');

  const title = d.querySelector("title")?.textContent.trim();
  add(title ? "pass" : "fail", "Page title",
    title ? `“${title.slice(0,70)}” — the first thing a screen reader announces.`
          : "No <title>. People using screen readers or many tabs cannot tell what this page is.",
    title ? "" : "Add a short, clear <title> in the <head>.");

  add(d.querySelector('meta[name="viewport"]') ? "pass" : "warn", "Mobile viewport",
    d.querySelector('meta[name="viewport"]') ? "Page can adapt to phone screens and zoom."
      : "No viewport meta tag — text may render tiny on phones and block zoom.",
    d.querySelector('meta[name="viewport"]') ? "" : 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.');

  const imgs = [...d.querySelectorAll("img")];
  const noAlt = imgs.filter(i => !i.hasAttribute("alt"));
  const emptyAlt = imgs.filter(i => i.getAttribute("alt") === "");
  if(!imgs.length) add("pass","Image descriptions (alt text)","No images on this page, so nothing to describe.");
  else if(noAlt.length) add("fail","Image descriptions (alt text)",
    `${noAlt.length} of ${imgs.length} images have no alt text. A blind visitor hears only the file name — or nothing.`,
    'Add alt="what the image shows" to every meaningful image.');
  else add("pass","Image descriptions (alt text)",
    `All ${imgs.length} images have alt text${emptyAlt.length ? ` (${emptyAlt.length} marked decorative with empty alt — correct if they carry no meaning)` : ""}.`);

  const heads = [...d.querySelectorAll("h1,h2,h3,h4,h5,h6")];
  const levels = heads.map(h => +h.tagName[1]);
  let skip = false;
  for(let i = 1; i < levels.length; i++) if(levels[i] > levels[i-1] + 1) skip = true;
  const h1s = levels.filter(l => l === 1).length;
  if(!heads.length) add("fail","Heading structure","No headings at all. Screen-reader users navigate by headings — this page is one undifferentiated block.",
    "Use one <h1> for the page title and <h2>/<h3> for sections, in order.");
  else if(skip || h1s !== 1) add("warn","Heading structure",
    `${heads.length} headings found${h1s !== 1 ? `, but ${h1s} <h1> elements (should be exactly one)` : ""}${skip ? ", and levels jump (e.g. h1 → h3), which breaks the outline" : ""}.`,
    "Keep one <h1>, then nest h2 → h3 without skipping levels.");
  else add("pass","Heading structure",`${heads.length} headings in a clean order — easy to navigate by ear.`);

  const links = [...d.querySelectorAll("a[href]")];
  const generic = /^(click here|here|link|read more|more|this|go|এখানে|আরও)$/i;
  const badLinks = links.filter(a => generic.test(a.textContent.trim()) || !a.textContent.trim());
  if(!links.length) add("pass","Link wording","No links on this page.");
  else if(badLinks.length) add("fail","Link wording",
    `${badLinks.length} of ${links.length} links say things like “click here”. Read out of context, they tell a screen-reader user nothing.`,
    'Make link text describe the destination, e.g. “See this month\'s events”.');
  else add("pass","Link wording",`All ${links.length} links describe where they go.`);

  const inputs = [...d.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea")];
  const unlabelled = inputs.filter(inp => {
    const id = inp.id;
    return !(id && d.querySelector(`label[for="${CSS.escape(id)}"]`)) &&
      !inp.closest("label") && !inp.getAttribute("aria-label") && !inp.getAttribute("aria-labelledby");
  });
  if(!inputs.length) add("pass","Form labels","No form fields on this page.");
  else if(unlabelled.length) add("fail","Form labels",
    `${unlabelled.length} of ${inputs.length} fields have no label. Placeholder text disappears while typing and is often unread by screen readers.`,
    'Give every field a visible <label for="…">.');
  else add("pass","Form labels",`All ${inputs.length} fields have proper labels.`);

  const buttons = [...d.querySelectorAll("button,input[type=submit],input[type=button]")];
  const emptyBtns = buttons.filter(b => !(b.textContent.trim() || b.value || b.getAttribute("aria-label")));
  if(!buttons.length) add("warn","Buttons","No buttons found — check interactive parts are real <button> elements, not clickable divs.",
    "Use <button> so keyboard and screen-reader users can reach actions.");
  else if(emptyBtns.length) add("fail","Buttons",
    `${emptyBtns.length} button(s) have no text or label — announced as just “button”.`,
    "Put clear words inside every button, or an aria-label for icon buttons.");
  else add("pass","Buttons",`All ${buttons.length} buttons say what they do.`);

  // contrast hints from inline styles
  let contrastIssues = 0, contrastChecked = 0, worst = null;
  d.querySelectorAll("[style]").forEach(el => {
    const s = el.getAttribute("style") || "";
    const fg = (s.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-f]{3,6})/i) || [])[1];
    const bg = (s.match(/background(?:-color)?\s*:\s*(#[0-9a-f]{3,6})/i) || [])[1];
    if(fg && bg){
      contrastChecked++;
      const ratio = contrastRatio(fg, bg);
      if(ratio < 4.5){ contrastIssues++; if(!worst || ratio < worst) worst = ratio; }
    }
    const fs = (s.match(/font-size\s*:\s*(\d+(?:\.\d+)?)px/i) || [])[1];
    if(fs && parseFloat(fs) < 13) contrastIssues++;
  });
  if(contrastIssues) add("fail","Colour contrast & tiny text",
    `${contrastIssues} inline style(s) fail readability${worst ? ` — worst contrast is ${worst.toFixed(1)}:1 (needs at least 4.5:1)` : " — including text smaller than 13px"}. Low-vision and older readers simply cannot see it.`,
    "Darken text / lighten background until contrast is 4.5:1 or more; keep body text at 16px+.");
  else add("pass","Colour contrast & tiny text",
    contrastChecked ? `Inline colours checked (${contrastChecked}) meet the 4.5:1 contrast guideline.`
                    : "No inline colour pairs to measure here — still verify your stylesheet reaches 4.5:1 contrast.");

  const landmarks = d.querySelectorAll("main,nav,header,footer,article").length;
  add(landmarks ? "pass" : "warn", "Page landmarks",
    landmarks ? `${landmarks} landmark region(s) (main/nav/header…) let screen-reader users jump straight to content.`
              : "No <main>, <nav> or <header>. Screen-reader users must listen through everything from the top.",
    landmarks ? "" : "Wrap the main content in <main> and navigation in <nav>.");

  const tabBad = d.querySelectorAll("[tabindex]").length &&
    [...d.querySelectorAll("[tabindex]")].some(el => parseInt(el.getAttribute("tabindex"),10) > 0);
  add(tabBad ? "warn" : "pass", "Keyboard order",
    tabBad ? "Positive tabindex values scramble the natural keyboard order."
           : "No positive tabindex — keyboard order follows the page, as it should.",
    tabBad ? "Remove tabindex values above 0; order the HTML instead." : "");

  const weights = {pass:1, warn:.5, fail:0};
  const score = Math.round(checks.reduce((a,c) => a + weights[c.status], 0) / checks.length * 100);
  const grade = score >= 90 ? "Excellent — open to everyone" : score >= 75 ? "Good, small fixes left"
    : score >= 50 ? "Partly accessible" : "Many people are locked out";
  const counts = {pass:0,warn:0,fail:0}; checks.forEach(c => counts[c.status]++);
  const circ = 2 * Math.PI * 52;
  $("#checkResults").innerHTML = `
    <div class="score-head">
      <svg class="score-ring" viewBox="0 0 120 120" role="img" aria-label="Accessibility score ${score} out of 100">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#2a5a55" stroke-width="11"/>
        <circle cx="60" cy="60" r="52" fill="none" stroke="${score>=75?"#7bc47f":score>=50?"#f2c14e":"#e5736b"}"
          stroke-width="11" stroke-linecap="round" stroke-dasharray="${circ}"
          stroke-dashoffset="${circ * (1 - score/100)}" transform="rotate(-90 60 60)"/>
        <text x="60" y="70" text-anchor="middle" font-size="34" font-weight="700" fill="#fdf6df" font-family="Fraunces,serif">${score}</text>
      </svg>
      <div><p class="score-grade">${grade}</p>
      <p style="color:#cfe0d8;margin:.3em 0">Score out of 100, from ${checks.length} checks run in your browser.</p></div>
    </div>
    <div class="check-counts"><span>✓ ${counts.pass} passed</span><span>! ${counts.warn} warnings</span><span>✕ ${counts.fail} failed</span></div>
    <ul class="check-list">${checks.map(c => `
      <li class="${c.status}"><b>${esc(c.title)}</b><p>${esc(c.detail)}</p>
      ${c.fix ? `<p class="fix">Fix: ${esc(c.fix)}</p>` : ""}</li>`).join("")}
    </ul>`;
  announce("Accessibility check complete. Score " + score + " out of 100. " + grade);
  return score;
}
$("#checkBtn").addEventListener("click", async () => {
  const html = $("#htmlInput").value.trim();
  const url = $("#checkUrlInput").value.trim();
  const st = $("#checkStatus");
  if(html){ st.textContent = ""; runCheck(html); return; }
  if(!url){ st.textContent = "Paste HTML, give a link, or try a sample page."; return; }
  let u = /^https?:\/\//i.test(url) ? url : "https://" + url;
  st.textContent = "Fetching the page to check it…";
  try{
    const res = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(u));
    if(!res.ok) throw new Error("HTTP " + res.status);
    const body = await res.text();
    if(!/<html[\s>]/i.test(body.slice(0,3000))) throw new Error("That link did not return a web page.");
    st.textContent = "✓ Fetched " + new URL(u).hostname + " — results below. (Inline styles only; external CSS contrast needs a manual look.)";
    runCheck(body);
  }catch(e){
    st.textContent = "Could not fetch that page (" + e.message + "). Open it, view source, and paste the HTML instead.";
  }
});

/* ---------- init ---------- */
applySettings(); applyLang(); renderHistory(); updateCount(); setPlayUI();
if(settings.ruler) placeRuler(80);
