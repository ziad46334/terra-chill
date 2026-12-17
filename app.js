/* TERRA CHILL: texts, language, dark mode, navigation, day cards, charts and animations.
   The test values are in data.js, not here. */

/* ================= TEXTS (English / Arabic) ================= */
const TEXT = {
en:{
  nav_home:"Home", nav_about:"About", nav_methods:"Methods", nav_days:"Test Days", nav_live:"Live Readings", nav_results:"Results", nav_team:"Team",
  menu:"Menu", toDark:"Switch to dark mode", toLight:"Switch to light mode", open:"Open",
  homeIntro:"A passive package that keeps green peppers fresh for longer by evaporative cooling. We test it for 5 days next to a plain plastic box, and a red-cabbage strip shows the freshness from outside.",
  go_about:"The idea, the prototype and the control box.",
  go_methods:"What we measure, the tools, their errors and the test steps.",
  go_days:"The values, video, photos and notes of each day, from Day 0 to Day 5.",
  go_results:"Four charts that compare the prototype with the control.",
  how:"How the Test Is Done",
  howList:["We prepare two boxes of the same size, with the same paper, mesh, 3 green peppers and indicator strip. Only the prototype has the clay pot and the wet sponges.",
    "On Day 0 (0 h) we record the starting values of both boxes.",
    "We repeat the measurements every 24 hours, until Day 5 (120 h).",
    "Each day we weigh the 3 peppers, read the temperature and RH, and take photos of the peppers and the indicator strips.",
    "From these we calculate the weight loss, find the hue angle with ImageJ, and find the pH by comparing the strip with the buffer colour scale.",
    "We compare the prototype with the control. A weight loss of 5 % marks the end of shelf life."],
  s5:"Team Members",
  subtitle:"Smart Food Packaging for Green Pepper", team:"Team 23202 – Qena STEM School",
  s1:"About the Project", s2:"What We Measure", s3:"Test Days", s4:"Summary",
  intro:"TERRA CHILL is a passive package that keeps green peppers fresh for longer by evaporative cooling, without electricity for cooling. A natural red-cabbage pH indicator shows the freshness of the peppers from outside, without opening the package.",
  proto:"Prototype", control:"Control",
  protoList:["A large unglazed clay pot is the outer body.",
    "Inside it is a plastic box with kitchen paper on the base, a PP mesh above the paper, and 3 green peppers on the mesh.",
    "Two wet sponges sit on the sides of the box, inside the pot.",
    "A DHT22 sensor is inside the plastic box. The ESP32 board is outside the pot.",
    "A red-cabbage pH indicator strip (PVI) is inside the box and can be seen from outside."],
  controlText:"A plain plastic box of the same size, with the same paper, mesh, 3 peppers and indicator strip, but without the clay pot and the sponges.",
  protoCaption:"Figure 1: The Terra Chill prototype",
  thM:"Measurement", thT:"Tool", thE:"Error",
  mrows:[["Weight of 3 peppers","Digital balance"],["Weight loss","Calculated: "],["Temperature","DHT22 + ESP32 (Blynk)"],["Relative humidity (RH)","DHT22 + ESP32 (Blynk)"],["Pepper colour (hue angle)","Phone photo + ImageJ"],["PVI pH","Indicator colour vs. buffer colour scale"]],
  day:"Day", h:"h", chooseDay:"Choose a test day",
  temp:"Temperature", rh:"RH", mass:"Mass of 3 peppers", loss:"Weight loss", hue:"Hue", ph:"PVI pH",
  measured:"Measured",
  stripE:"Strip colour", stripM:"Measured strip colour",
  c1:"Purple", c2:"Purple with a slight red tint", c3:"Reddish purple", c4:"Magenta / pinkish purple", c0:"No pH value yet",
  doc:"Documentation", notes:"Notes", noNotes:"Notes for this day will be added here.",
  videoPh:"Video for this day", photoPh:"Photo", protoPh:"Prototype photo", openVideo:"Open the video in a new tab",
  caps:["Prototype: peppers","Prototype: indicator strip","Control: peppers","Control: indicator strip"],
  preTest:"Values not marked “Measured” are predictions made before the test.",
  someM:(m,n)=>`${m} of ${n} values are measured.`,
  allM:"All values shown are measured.",
  lgE:"Hollow point: not measured yet", lgM:"Filled point: measured", lgB:"Error bar",
  xAxis:"Time (hours)", limit:n=>`${n} % = end of shelf life`,
  tableView:"Show all values in a table", series:"Box",
  info:"For further information", names:["Omar Mohamed","Yassin Abdelbaset","Youssef Mostafa","Ziad Ahmed"],
  footTeam:"Team 23202 – Qena STEM School – Grade 11 – 2026/2027", close:"Close",
  liveLoading:"Loading…", liveError:"Could not load the readings.", liveRetry:"The page tries again every 30 seconds.",
  liveEmpty:"Waiting for sensor readings…", liveOffline:"Device offline", liveLast:"Last reading:", liveUpdated:"Last update",
  liveOn:"LIVE", liveOnText:"These are readings from the sensor.",
  liveAxis:"Time (Egypt)", liveHours:"Hours since start",
  schoolLogo:"School logo", ministryLogo:"Ministry of Education logo"
},
ar:{
  nav_home:"الرئيسية", nav_about:"عن المشروع", nav_methods:"طريقة القياس", nav_days:"أيام الاختبار", nav_live:"القراءات المباشرة", nav_results:"النتائج", nav_team:"الفريق",
  menu:"القائمة", toDark:"التبديل إلى الوضع الداكن", toLight:"التبديل إلى الوضع الفاتح", open:"افتح",
  homeIntro:"عبوة تحافظ على الفلفل الأخضر طازجًا لمدة أطول عن طريق التبريد بالتبخير. نختبرها لمدة 5 أيام مقارنةً بعلبة بلاستيكية عادية، ويوضح شريط من الكرنب الأحمر مدى النضارة من الخارج.",
  go_about:"الفكرة والنموذج الأولي والعينة الضابطة.",
  go_methods:"ماذا نقيس، والأدوات، ونسب الخطأ، وخطوات الاختبار.",
  go_days:"القيم والفيديو والصور والملاحظات لكل يوم، من اليوم 0 إلى اليوم 5.",
  go_results:"أربعة رسوم بيانية تقارن النموذج الأولي بالعينة الضابطة.",
  how:"كيف يُجرى الاختبار؟",
  howList:["نجهز علبتين بالحجم نفسه، وبهما الورق نفسه والشبكة و3 ثمار فلفل أخضر وشريط الكاشف. النموذج الأولي وحده به الإناء الفخاري والإسفنج المبلل.",
    "في اليوم 0 (0 ساعة) نسجل القيم الابتدائية للعلبتين.",
    "نكرر القياسات كل 24 ساعة حتى اليوم 5 (120 ساعة).",
    "في كل يوم نزن ثمار الفلفل الثلاث، ونقرأ درجة الحرارة والرطوبة النسبية، ونصور الفلفل وشريطي الكاشف.",
    "من هذه القياسات نحسب الفقد في الوزن، ونحدد زاوية اللون ببرنامج ImageJ، ونحدد pH بمقارنة لون الشريط بتدريج ألوان المحاليل المنظمة.",
    "نقارن النموذج الأولي بالعينة الضابطة. ويمثل فقد 5% من الوزن نهاية مدة الصلاحية."],
  s5:"أعضاء الفريق",
  subtitle:"تغليف ذكي للفلفل الأخضر", team:"الفريق 23202 – مدرسة قنا للمتفوقين (STEM)",
  s1:"عن المشروع", s2:"ماذا نقيس؟", s3:"أيام الاختبار", s4:"الملخص",
  intro:"«تيرا تشيل» عبوة تحافظ على الفلفل الأخضر طازجًا لمدة أطول عن طريق التبريد بالتبخير، دون استخدام الكهرباء في التبريد. ويوضح كاشف طبيعي للأس الهيدروجيني مصنوع من الكرنب الأحمر مدى نضارة الفلفل من الخارج دون فتح العبوة.",
  proto:"النموذج الأولي", control:"العينة الضابطة",
  protoList:["إناء فخاري كبير غير مطلي يمثل الجسم الخارجي.",
    "بداخله علبة بلاستيكية في قاعها ورق مطبخ، وفوقه شبكة من البولي بروبلين (PP)، وعلى الشبكة 3 ثمار فلفل أخضر.",
    "إسفنجتان مبللتان على جانبي العلبة داخل الإناء.",
    "حساس DHT22 داخل العلبة البلاستيكية، ولوحة ESP32 خارج الإناء.",
    "شريط كاشف للأس الهيدروجيني من الكرنب الأحمر (PVI) داخل العلبة ويمكن رؤيته من الخارج."],
  controlText:"علبة بلاستيكية عادية بالحجم نفسه، وبها الورق نفسه والشبكة و3 ثمار فلفل وشريط الكاشف، لكن بدون الإناء الفخاري والإسفنج.",
  protoCaption:"شكل 1: نموذج Terra Chill الأولي",
  thM:"القياس", thT:"الأداة", thE:"نسبة الخطأ",
  mrows:[["كتلة 3 ثمار فلفل","ميزان رقمي"],["الفقد في الوزن","يُحسب من المعادلة: "],["درجة الحرارة","DHT22 + ESP32 (Blynk)"],["الرطوبة النسبية (RH)","DHT22 + ESP32 (Blynk)"],["لون الفلفل (زاوية اللون Hue)","صورة بالهاتف + برنامج ImageJ"],["الأس الهيدروجيني للكاشف (PVI pH)","مقارنة لون الكاشف بتدريج ألوان المحاليل المنظمة"]],
  day:"اليوم", h:"ساعة", chooseDay:"اختر يوم الاختبار",
  temp:"درجة الحرارة", rh:"الرطوبة النسبية", mass:"كتلة 3 ثمار فلفل", loss:"الفقد في الوزن", hue:"زاوية اللون", ph:"pH الكاشف",
  measured:"مقيسة",
  stripE:"لون الشريط", stripM:"اللون المقيس للشريط",
  c1:"بنفسجي", c2:"بنفسجي مائل قليلًا إلى الأحمر", c3:"بنفسجي محمر", c4:"أرجواني / بنفسجي وردي", c0:"لا توجد قيمة pH بعد",
  doc:"التوثيق", notes:"ملاحظات", noNotes:"ستُضاف ملاحظات هذا اليوم هنا.",
  videoPh:"فيديو هذا اليوم", photoPh:"صورة", protoPh:"صورة النموذج الأولي", openVideo:"افتح الفيديو في نافذة جديدة",
  caps:["النموذج الأولي: الفلفل","النموذج الأولي: شريط الكاشف","العينة الضابطة: الفلفل","العينة الضابطة: شريط الكاشف"],
  preTest:"القيم غير المعلَّمة بكلمة «مقيسة» هي توقعات ما قبل الاختبار.",
  someM:(m,n)=>`عدد القيم المقيسة: ${m} من ${n}.`,
  allM:"جميع القيم المعروضة مقيسة.",
  lgE:"نقطة مفرغة: لم تُقَس بعد", lgM:"نقطة ممتلئة: قيمة مقيسة", lgB:"شريط الخطأ",
  xAxis:"الزمن (ساعة)", limit:n=>`${n}% = نهاية مدة الصلاحية`,
  tableView:"عرض جميع القيم في جدول", series:"العلبة",
  info:"لمزيد من المعلومات", names:["عمر محمد","ياسين عبد الباسط","يوسف مصطفى","زياد أحمد"],
  footTeam:"الفريق 23202 – مدرسة قنا للمتفوقين (STEM) – الصف الثاني الثانوي – 2026/2027", close:"إغلاق",
  liveLoading:"جارٍ التحميل…", liveError:"تعذر تحميل القراءات.", liveRetry:"ستُعاد المحاولة تلقائيًا كل 30 ثانية.",
  liveEmpty:"في انتظار قراءات الحساس…", liveOffline:"الجهاز غير متصل", liveLast:"آخر قراءة:", liveUpdated:"آخر تحديث",
  liveOn:"مباشر", liveOnText:"القيم المعروضة قراءات من الحساس.",
  liveAxis:"الوقت (بتوقيت مصر)", liveHours:"الساعات منذ البداية",
  schoolLogo:"شعار المدرسة", ministryLogo:"شعار وزارة التربية والتعليم"
}};

/* ================= HELPERS ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ltr = s => `<bdi dir="ltr">${s}</bdi>`;
const still = matchMedia("(prefers-reduced-motion: reduce)");

/* Language and theme are remembered in localStorage. When the files are opened
   directly from a folder, some browsers do not share localStorage between pages,
   so in that case the choice is also carried in the links. */
const isFile = location.protocol === "file:";
const load = k => {
  const q = isFile && new URLSearchParams(location.search).get(k);
  if(q) return q;
  try{ return localStorage.getItem(k); }catch(e){ return null; }
};
const save = (k,v) => {
  try{ localStorage.setItem(k,v); }catch(e){}
  if(!isFile) return;
  const q = new URLSearchParams(location.search); q.set(k,v);
  try{ history.replaceState(null,"","?"+q+location.hash); }catch(e){}
};

let lang  = load("lang")==="ar" ? "ar" : "en";
let theme = load("theme")==="dark" ? "dark" : "light";
let t = TEXT[lang];
let day = Math.min(DATA.days.length-1, +((location.hash.match(/^#day(\d)$/)||[])[1]||0));
const PAGE = document.body.dataset.page;

// old links such as index.html#day3 still work
if(PAGE==="home" && /^#day\d$/.test(location.hash)) location.replace("days.html"+location.search+location.hash);

const FIELDS = {
  temp:{unit:" °C",dec:1}, rh:{unit:" %",dec:0}, mass:{unit:" g",dec:2},
  loss:{unit:" %",dec:2}, hue:{unit:"°",dec:1}, ph:{unit:"",dec:1}
};
const ORDER = ["temp","rh","mass","loss","hue","ph"];
const isNum = v => typeof v==="number" && isFinite(v);

/* One value + its status. Weight loss: WL = (m0 - mt) / m0 x 100 */
function get(i, who, key){
  if(key!=="loss"){ const [v,s]=DATA.days[i][who][key]; return {v:isNum(v)?v:null, m:s===Measured}; }
  const a=get(0,who,"mass"), b=get(i,who,"mass");
  return {v:a.v&&b.v!==null ? (a.v-b.v)/a.v*100 : null, m:a.m&&b.m};
}
const fmt = (v,key) => { // keep extra decimals if a measured value has them
  const d=FIELDS[key].dec, own=key==="loss"?0:(String(v).split(".")[1]||"").length;
  return v.toFixed(Math.max(d,own));
};
const badge = m => m ? `<span class="badge m">${t.measured}</span>` : "";
/* How many values are measured, and the line that explains the others */
function measuredCount(){
  let n=0,m=0;
  DATA.days.forEach((_,i)=>["proto","control"].forEach(w=>ORDER.forEach(k=>{ if(k!=="loss"){n++; if(get(i,w,k).m)m++;} })));
  return [m,n];
}
const statusLine = () => { const [m,n]=measuredCount(); return m===n ? t.allM : (m?t.someM(m,n)+" ":"")+t.preTest; };

function stripColour(ph){
  if(ph===null) return ["transparent","c0"];
  if(ph>=6.95) return ["#6A3D9A","c1"];
  if(ph>=6.45) return ["#833B93","c2"];
  if(ph>=5.9)  return ["#9E3084","c3"];
  return ["#C9308C","c4"];
}

const svg24 = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON = {
  photo: svg24('<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>'),
  video: svg24('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>'),
  moon:  svg24('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
  sun:   svg24('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>'),
  menu:  svg24('<path d="M4 7h16M4 12h16M4 17h16"/>')
};
const placeholder = (icon,label,file) => `<div class="ph">${ICON[icon]}<span>${esc(label)}</span>${file&&!/^https?:/.test(file)?`<code>${esc(file)}</code>`:""}</div>`;

/* Shows the photo if the file exists, otherwise a neat placeholder */
function picture(box, src, alt, emptyHTML){
  box.innerHTML = emptyHTML;
  if(!src) return;
  const img = new Image();
  img.alt = alt;
  img.onload = () => {
    const b=document.createElement("button"); b.type="button"; b.append(img);
    b.onclick=()=>{ const z=$("#zoom"), zi=z.querySelector("img"); zi.src=src; zi.alt=alt; z.showModal(); };
    box.replaceChildren(b);
  };
  img.src = src;
}

function showVideo(box, src){
  const empty = `<div class="video">${placeholder("video",t.videoPh,src||"")}</div>`;
  if(!src){ box.innerHTML=empty; return; }
  const yt = src.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:.*[?&]v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  const gd = src.match(/drive\.google\.com\/.*(?:\/d\/|[?&]id=)([\w-]+)/);
  if(yt||gd){
    const url = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : `https://drive.google.com/file/d/${gd[1]}/preview`;
    box.innerHTML = `<div class="video"><iframe src="${url}" title="${esc(t.videoPh)}" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <a class="vlink" href="${esc(src)}" target="_blank" rel="noopener">${t.openVideo}</a>`;
    return;
  }
  box.innerHTML = empty;
  const v = document.createElement("video");
  v.controls=true; v.playsInline=true; v.preload="metadata";
  v.onloadedmetadata = () => box.firstElementChild.replaceChildren(v);
  v.src = src;
}

/* ================= SHARED PARTS: navigation, header, footer ================= */
const PAGES = [["home","index.html"],["about","about.html"],["methods","methods.html"],["days","days.html"],["live","live.html"],["results","results.html"],["team","team.html"]];

function buildShell(){
  document.body.insertAdjacentHTML("afterbegin", `
  <nav id="nav"><div class="navin">
    <a class="brand" href="index.html" dir="ltr">TERRA CHILL</a>
    <div class="links" id="links">${PAGES.map(([k,f])=>`<a href="${f}" data-t="nav_${k}"${k===PAGE?' aria-current="page"':""}></a>`).join("")}</div>
    <div class="tools">
      <div class="lang" role="group" aria-label="Language / اللغة">
        <button type="button" data-lang="ar" lang="ar" aria-label="العربية">AR</button>
        <button type="button" data-lang="en" lang="en" aria-label="English">EN</button>
      </div>
      <button type="button" class="icon" id="theme"></button>
      <button type="button" class="icon" id="menu" aria-expanded="false" aria-controls="links">${ICON.menu}</button>
    </div>
  </div></nav>
  <header class="${PAGE==="home"?"hero":""}"><div class="mast">
    <div class="logo school"><img id="logoSchool" src="${DATA.logoSchool}" alt=""></div>
    <div class="title">
      <h1 dir="ltr">TERRA CHILL</h1>
      <div class="rule"></div>
      <p class="sub" data-t="subtitle"></p>
      <p class="team" data-t="team"></p>
    </div>
    <div class="logo"><img id="logoMinistry" src="${DATA.logoMinistry}" alt=""></div>
  </div></header>`);
  $("main").insertAdjacentHTML("afterend", `
  <footer><a href="team.html" data-t="info"></a><div class="rule"></div><p data-t="footTeam"></p></footer>
  <dialog id="zoom"><img alt=""><button type="button" data-t="close"></button></dialog>`);

  $$("[data-lang]").forEach(b=>b.onclick=()=>{ lang=b.dataset.lang; save("lang",lang); renderPage(); });
  $("#theme").onclick = () => { theme = theme==="dark"?"light":"dark"; save("theme",theme); applyTheme(); };
  const menu=$("#menu"), setMenu=o=>{ $("#nav").classList.toggle("open",o); menu.setAttribute("aria-expanded",o); };
  menu.onclick = () => setMenu(!$("#nav").classList.contains("open"));
  document.addEventListener("keydown", e=>{ if(e.key==="Escape"&&$("#nav").classList.contains("open")){ setMenu(false); menu.focus(); } });
  document.addEventListener("click", e=>{ if(!e.target.closest("#nav")) setMenu(false); });
  $("#zoom").onclick = e => { if(e.target.tagName!=="IMG") $("#zoom").close(); };

  /* Quick fade when moving to another page of the site */
  document.addEventListener("click", e=>{
    const a=e.target.closest("a[href]");
    if(!a || a.target || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const file=a.getAttribute("href");
    if(!PAGES.some(p=>p[1]===file)) return;
    e.preventDefault();
    const go=()=>{ location.href = file + (isFile?`?lang=${lang}&theme=${theme}`:""); };
    if(still.matches) return go();
    document.body.classList.add("leaving"); setTimeout(go,150);
  });
  addEventListener("pageshow", e=>{ // coming back with the browser's Back button
    document.body.classList.remove("leaving");
    if(e.persisted){ lang=load("lang")==="ar"?"ar":"en"; theme=load("theme")==="dark"?"dark":"light"; renderPage(); }
  });
}

function applyTheme(){
  document.documentElement.dataset.theme = theme;
  const b=$("#theme"), label = theme==="dark" ? t.toLight : t.toDark;
  b.innerHTML = theme==="dark" ? ICON.sun : ICON.moon;
  b.title = label; b.setAttribute("aria-label",label);
}

/* ================= RENDER ================= */
function renderPage(){
  t = TEXT[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
  document.title = PAGE==="home" ? "TERRA CHILL – "+t.subtitle : t["nav_"+PAGE]+" – TERRA CHILL";
  $$("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  $$("[data-list]").forEach(e=>e.innerHTML=t[e.dataset.list].map(x=>`<li>${x}</li>`).join(""));
  $$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lang===lang));
  $("#menu").setAttribute("aria-label", t.menu);
  $("#logoSchool").alt = t.schoolLogo;
  $("#logoMinistry").alt = t.ministryLogo;
  applyTheme();

  if($("#homePhoto")){ $("#homePhoto").src = DATA.prototypeSmall; $("#homePhoto").alt = t.protoCaption; }
  if($("#protoPhoto")) picture($("#protoPhoto"), DATA.prototypePhoto, t.protoCaption, placeholder("photo",t.protoPh,DATA.prototypePhoto));
  if($("#mrows")){
    const errs = [["mass"," g"],["loss"," %"],["temp"," °C"],["rh"," %"],["hue","°"],["ph",""]];
    $("#mrows").innerHTML = t.mrows.map(([a,b],i)=>`<tr><th scope="row">${a}</th><td>${b}${i===1?ltr("WL = (m<sub>0</sub> − m<sub>t</sub>) / m<sub>0</sub> × 100"):""}</td><td>${ltr("±"+DATA.error[errs[i][0]]+errs[i][1])}</td></tr>`).join("");
  }
  if($("#pair")) renderDays();
  if($("#charts")) renderSummary();
  if($("#live")) renderLive();
}

/* ================= TEST DAYS PAGE ================= */
function renderDays(){
  $("#status").textContent = statusLine();
  $("#dayBtns").setAttribute("aria-label", t.chooseDay);
  $("#dayBtns").innerHTML = DATA.days.map((x,i)=>`<button type="button" data-day="${i}">${t.day} ${i}<small>${x.hour} ${t.h}</small></button>`).join("");
  $("#dayBtns").onclick = e => {
    const b=e.target.closest("[data-day]"); if(!b || +b.dataset.day===day) return;
    const from=day; day=+b.dataset.day;
    try{ history.replaceState(null,"",location.search+"#day"+day); }catch(_){}
    renderDay(from);
  };
  renderDay();
}

let counting=0;
function renderDay(from){
  const d = DATA.days[day], animate = from!==undefined && !still.matches;
  $$("[data-day]").forEach((b,i)=>b.setAttribute("aria-pressed", i===day));

  $("#pair").innerHTML = ["proto","control"].map(who=>{
    const rows = ORDER.map(k=>{
      const {v,m}=get(day,who,k), f=FIELDS[k], e=DATA.error[k];
      return `<div class="row"><dt>${t[k]}</dt><dd class="val">${v===null?"–":ltr(`<span data-n="${who} ${k}">${fmt(v,k)}</span> <small>± ${e}</small>${f.unit}`)}</dd><dd>${v===null?"":badge(m)}</dd></div>`;
    }).join("");
    const ph=get(day,who,"ph"), [auto,name]=stripColour(ph.v), own=d[who].strip;
    return `<div class="box${who==="control"?" c":""}"><h3>${t[who]}</h3><dl>${rows}</dl>
      <div class="strip"><div class="swatch" style="background:${esc(own||auto)}"></div>
      <div><b>${ph.m?t.stripM:t.stripE}</b>${t[name]}${ph.v===null?"":` (${ltr("pH "+fmt(ph.v,"ph"))})<br>${badge(ph.m)}`}</div></div></div>`;
  }).join("");

  const dayName = `${t.day} ${day}`;
  $("#docTitle").textContent = `${t.doc}: ${dayName}`;
  showVideo($("#video"), d.video);
  $("#photos").replaceChildren(...[0,1,2,3].map(i=>{
    const f=document.createElement("figure");
    f.innerHTML=`<div class="slot"></div><figcaption>${t.caps[i]}</figcaption>`;
    picture(f.firstChild, d.photos[i], `${dayName}, ${t.caps[i]}`, placeholder("photo",`${t.photoPh} ${i+1}`,d.photos[i]));
    return f;
  }));
  const note = d.notes[lang] || d.notes.en || d.notes.ar, n=$("#notesText");
  n.textContent = note || t.noNotes; n.className = note ? "" : "none"; n.dir="auto";
  if(!note) n.removeAttribute("dir");

  cancelAnimationFrame(counting);
  const parts = [$("#pair"), $(".docs")];
  parts.forEach(p=>p.classList.remove("swap"));
  if(!animate) return;
  void parts[0].offsetWidth; // restart the slide-in animation
  parts.forEach(p=>p.classList.add("swap"));
  const nums = $$("[data-n]").map(el=>{
    const [who,k]=el.dataset.n.split(" "), end=el.textContent, a=get(from,who,k).v;
    return {el, end, a:a===null?0:a, b:+end, dec:(end.split(".")[1]||"").length};
  });
  const t0=performance.now();
  const tick=now=>{
    const p=Math.max(0,Math.min(1,(now-t0)/500)), q=1-(1-p)**3;
    nums.forEach(x=>x.el.textContent = p===1 ? x.end : (x.a+(x.b-x.a)*q).toFixed(x.dec));
    if(p<1) counting=requestAnimationFrame(tick);
  };
  counting=requestAnimationFrame(tick);
}

/* ================= RESULTS PAGE: charts ================= */
const COL = {proto:"var(--proto)", control:"var(--control)"};
const CHARTS = [ // lo/hi: normal axis range; it grows if real data go outside it
  {key:"loss", unit:"%",  lo:0,  hi:7,   step:1},
  {key:"temp", unit:"°C", lo:18, hi:24,  step:1},
  {key:"rh",   unit:"%",  lo:40, hi:100, step:10},
  {key:"ph",   unit:"",   lo:5,  hi:7.5, step:.5}
];

function renderSummary(){
  $("#status").textContent = statusLine();

  $("#legend").innerHTML =
    `<span><svg viewBox="0 0 36 14"><path d="M0 7H36" style="stroke:${COL.proto}" stroke-width="2.5"/></svg>${t.proto}</span>
     <span><svg viewBox="0 0 36 14"><path d="M0 7H36" style="stroke:${COL.control}" stroke-width="2.5" stroke-dasharray="7 4"/></svg>${t.control}</span>
     <span><svg viewBox="0 0 14 14" class="sm"><circle class="key" cx="7" cy="7" r="4.5"/></svg>${t.lgE}</span>
     <span><svg viewBox="0 0 14 14" class="sm"><circle class="key full" cx="7" cy="7" r="4.5"/></svg>${t.lgM}</span>
     <span><svg viewBox="0 0 14 14" class="sm"><path class="key" d="M7 1V13M3 1H11M3 13H11"/></svg>${t.lgB}</span>`;

  $("#charts").innerHTML = CHARTS.map(c=>`<div class="chart"><h3>${t[c.key]} ${ltr(`${c.unit?`(${c.unit}) `:""}± ${DATA.error[c.key]}`)}</h3><div class="plot"></div><div class="xt">${t.xAxis}</div></div>`).join("");
  drawCharts();

  $("#fullTable").innerHTML = `<table><thead><tr><th>${t.day}</th><th>${t.series}</th>${ORDER.map(k=>`<th>${t[k]}${FIELDS[k].unit?" "+ltr(`(${FIELDS[k].unit.trim()})`):""}</th>`).join("")}</tr></thead><tbody>`+
    DATA.days.map((d,i)=>["proto","control"].map(w=>`<tr><th scope="row">${i} (${d.hour} ${t.h})</th><td>${t[w]}</td>${ORDER.map(k=>{const g=get(i,w,k);return `<td${g.m?' class="m"':""}>${g.v===null?"–":fmt(g.v,k)}${g.m?" ✓":""}</td>`}).join("")}</tr>`).join("")).join("")+
    `</tbody></table><p class="xt">✓ = ${t.measured}</p>`;
}

function drawCharts(){
  $$(".plot").forEach((el,i)=>drawChart(el,CHARTS[i]));
}
function drawChart(el,c){
  const W=Math.max(220,el.clientWidth), H=270, L=40, R=46, Tp=14, B=26, err=DATA.error[c.key];
  const S={}; ["proto","control"].forEach(w=>S[w]=DATA.days.map((d,i)=>({h:d.hour,...get(i,w,c.key)})));
  const vals=[...S.proto,...S.control].filter(p=>p.v!==null).map(p=>p.v);
  let lo=Math.min(c.lo,...vals.map(v=>c.key==="loss"&&v>=0?v:v-err)), hi=Math.max(c.hi,...vals.map(v=>v+err)), step=c.step;
  while((hi-lo)/step>8) step*=2;
  lo=Math.floor(lo/step+1e-9)*step; hi=Math.ceil(hi/step-1e-9)*step;
  const maxH=DATA.days[DATA.days.length-1].hour;
  const x=h=>L+12+(W-L-R-12)*h/maxH, y=v=>Tp+(H-Tp-B)*(hi-v)/(hi-lo);
  let s="";
  for(let v=lo; v<=hi+1e-9; v+=step) s+=`<path class="grid" d="M${L} ${y(v)}H${W-R}"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${+v.toFixed(2)}</text>`;
  s+=`<path class="axis" d="M${L} ${H-B}H${W-R}"/>`;
  DATA.days.forEach(d=>s+=`<path class="axis" d="M${x(d.hour)} ${H-B}v5"/><text x="${x(d.hour)}" y="${H-5}" text-anchor="middle">${d.hour}</text>`);
  if(c.key==="loss"){
    const Y=y(DATA.shelfLifeLimit);
    s+=`<path class="limit" d="M${L} ${Y}H${W-R}"/>
      <text class="limit-t" x="${L+8}" y="${Y-8}" style="direction:${lang==="ar"?"rtl":"ltr"}" text-anchor="${lang==="ar"?"end":"start"}">${t.limit(DATA.shelfLifeLimit)}</text>`;
  }
  s+=`<path class="cross" visibility="hidden"/><clipPath id="clip-${c.key}"><rect class="wipe" width="${W}" height="${H}"/></clipPath><g clip-path="url(#clip-${c.key})">`;
  ["control","proto"].forEach(w=>{
    const col=COL[w], o=w==="proto"?-3:3; // small sideways shift so error bars do not hide each other
    const pts=S[w].filter(p=>p.v!==null);
    if(!pts.length) return;
    s+=`<path d="M${pts.map(p=>`${x(p.h)+o} ${y(p.v)}`).join("L")}" fill="none" style="stroke:${col}" stroke-width="2.5" stroke-linejoin="round"${w==="control"?' stroke-dasharray="7 5"':""}/>`;
    pts.forEach(p=>{ const X=x(p.h)+o, a=y(p.v+err), b=y(Math.max(lo,p.v-err));
      s+=`<path d="M${X} ${a}V${b}M${X-4} ${a}h8M${X-4} ${b}h8" style="stroke:${col}" stroke-width="1.5"/>
        <circle cx="${X}" cy="${y(p.v)}" r="4" style="fill:${p.m?col:"var(--plot)"};stroke:${col}" stroke-width="2"/>`; });
  });
  // last values, written beside the lines and kept apart if they are close
  const ends=["proto","control"].map(w=>S[w][S[w].length-1]).filter(p=>p.v!==null).map(p=>({y:y(p.v),s:fmt(p.v,c.key)})).sort((a,b)=>a.y-b.y);
  if(ends.length===2 && ends[1].y-ends[0].y<15){ const mid=(ends[0].y+ends[1].y)/2; ends[0].y=mid-8; ends[1].y=mid+8; }
  ends.forEach(e=>s+=`<text class="end" x="${x(maxH)+12}" y="${e.y+4}">${e.s}</text>`);
  s+="</g>";

  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(t[c.key])}">${s}</svg><div class="tip" hidden></div>`;
  const svg=el.firstChild, tip=el.lastChild, cross=svg.querySelector(".cross");
  const hide=()=>{ tip.hidden=true; cross.setAttribute("visibility","hidden"); };
  const move=ev=>{
    const px=(ev.clientX-svg.getBoundingClientRect().left)*W/svg.clientWidth;
    const i=DATA.days.reduce((b,d,j)=>Math.abs(x(d.hour)-px)<Math.abs(x(DATA.days[b].hour)-px)?j:b,0), X=x(DATA.days[i].hour);
    cross.setAttribute("d",`M${X} ${Tp}V${H-B}`); cross.setAttribute("visibility","visible");
    tip.dir=document.documentElement.dir;
    tip.innerHTML=`<b>${t.day} ${i} (${DATA.days[i].hour} ${t.h})</b>`+["proto","control"].map(w=>{const p=S[w][i];return `<br><span class="dot${w==="control"?" c":""}"></span>${t[w]}: <b>${p.v===null?"–":ltr(`${fmt(p.v,c.key)} ± ${err} ${c.unit}`)}</b> ${p.m?` (${t.measured})`:""}`}).join("");
    tip.hidden=false;
    const w=tip.offsetWidth;
    tip.style.left=Math.max(0,Math.min(W-w, X+14+w>W ? X-w-14 : X+14))+"px";
  };
  svg.onpointermove=move; svg.onpointerdown=move; svg.onpointerleave=hide;
}
/* The lines are drawn from left to right */
function animateChart(chart){
  const t0=performance.now();
  const tick=now=>{
    const r=chart.querySelector(".wipe"), full=r.ownerSVGElement.viewBox.baseVal.width;
    const p=Math.max(0,Math.min(1,(now-t0)/1200));
    r.setAttribute("width", full*(1-(1-p)**2));
    if(p<1) requestAnimationFrame(tick);
  };
  tick(t0);
}

/* ================= LIVE READINGS PAGE: ThingSpeak ================= */
const LIVE = {
  url: "https://api.thingspeak.com/channels/3623519/feeds.json?results=200",
  every: 30*1000,          // ask for new readings every 30 seconds
  zone: "Africa/Cairo",    // times are shown in Egypt time on every device
  offlineAfter: 5*60*1000  // "Device offline" if the last reading is older than 5 minutes
};
const LIVE_CARDS = [ // field: the number of the field in the ThingSpeak channel
  {who:"proto",   key:"temp", field:1, unit:"°C"},
  {who:"proto",   key:"rh",   field:2, unit:"%"},
  {who:"control", key:"temp", field:3, unit:"°C"},
  {who:"control", key:"rh",   field:4, unit:"%"}
];
const live = {rows:null, newest:null, failed:false, drawn:false}; // rows: sensor readings only, null = nothing received yet; newest: the last message of any kind

/* An empty field, or a text such as "nan", is not a number */
const liveNum = v => v===null || v===undefined || String(v).trim()==="" || !isFinite(v) ? null : +v;

async function fetchLive(){
  const stop = new AbortController(), timer = setTimeout(()=>stop.abort(), 20000);
  try{
    const r = await fetch(LIVE.url, {cache:"no-store", signal:stop.signal});
    if(!r.ok) throw new Error("HTTP "+r.status);
    const j = await r.json();
    if(!j || !Array.isArray(j.feeds)) throw new Error("No feeds in the answer");
    const all = j.feeds.map(f=>({time:Date.parse(f.created_at), f:[0,1,2,3,4,5,6].map(n=>n ? liveNum(f["field"+n]) : null)}))
      .filter(r=>isFinite(r.time));
    let mode=null; // a message without field6 has the mode of the message before it
    all.forEach(r=>{ if(r.f[6]!==null) mode=r.f[6]; r.sensor = mode===0; });
    live.rows = all.filter(r=>r.sensor); // field6 = 1 is not a sensor reading, so it is not shown
    live.newest = all[all.length-1];
    live.failed = false;
  }catch(e){
    live.failed = true; // the last readings stay on the page
    console.warn("ThingSpeak:", e);
  }
  clearTimeout(timer);
  renderLive();
}

const liveTime = (ms,opt) => new Intl.DateTimeFormat(lang==="ar"?"ar-EG-u-nu-latn":"en-GB", {hourCycle:"h23",timeZone:LIVE.zone,...opt}).format(ms);
const liveStamp = ms => liveTime(ms,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit"});
const lastOf = n => live.rows.findLast(r=>r.f[n]!==null); // the latest reading that has this field

function renderLive(){
  const rows=live.rows, last=rows&&rows[rows.length-1], newest=live.newest, offline=!!newest && Date.now()-newest.time>LIVE.offlineAfter,
    waiting=!!rows && !(newest&&newest.sensor);

  let msg="";
  if(!rows && !live.failed) msg=`<p class="loading"><i></i>${t.liveLoading}</p>`;
  if(live.failed) msg+=`<p class="note bad"><b>${t.liveError}</b> ${t.liveRetry}</p>`;
  if(waiting) msg+=`<p class="note">${t.liveEmpty}</p>`;
  if(offline) msg+=`<p class="note bad"><b>${t.liveOffline}</b> ${last?`${t.liveLast} <bdi>${liveStamp(last.time)}</bdi>`:""}</p>`;
  const box=$("#liveMsg");
  if(box.dataset.now!==msg){ box.innerHTML=msg; box.dataset.now=msg; } // screen readers only hear real changes

  $("#liveMode").innerHTML = last ? `<span class="mode on${offline||waiting?" off":""}"><i></i>${t.liveOn}</span><span>${t.liveOnText}</span>` : "";
  if(!last){ // no sensor readings: no cards and no charts
    ["#liveCards","#liveLegend","#liveCharts"].forEach(s=>$(s).innerHTML="");
    delete $("#liveCharts").dataset.keys;
    return;
  }

  const cards = LIVE_CARDS.map(c=>({...c, r:lastOf(c.field)})).filter(c=>c.r); // an empty field has no card
  $("#liveCards").innerHTML = cards.map(c=>`<div class="lc${c.who==="control"?" c":""}"><h3>${t[c.who]}<span>${t[c.key]}</span></h3>
    <p class="big">${ltr(`${c.r.f[c.field].toFixed(1)}<small> ${c.unit}</small>`)}</p>
    <p class="when">${t.liveUpdated}<br><bdi>${liveStamp(c.r.time)}</bdi></p></div>`).join("");

  // charts: the boxes are made once, so a new reading only redraws the lines
  const keys=["temp","rh"].filter(k=>cards.some(c=>c.key===k)), both=cards.some(c=>c.who==="control") && cards.some(c=>c.who==="proto");
  $("#liveLegend").innerHTML = ["proto","control"].filter(w=>both||cards.some(c=>c.who===w)).map(w=>
    `<span><svg viewBox="0 0 36 14"><path d="M0 7H36" style="stroke:${COL[w]}" stroke-width="2.5"${w==="control"?' stroke-dasharray="7 4"':""}/></svg>${t[w]}</span>`).join("");
  const wrap=$("#liveCharts");
  if(wrap.dataset.keys!==keys.join()){
    wrap.dataset.keys=keys.join();
    wrap.innerHTML=keys.map(()=>`<div class="chart"><h3></h3><div class="plot"></div><div class="xt"></div></div>`).join("");
  }
  keys.forEach((k,i)=>{
    const ch=wrap.children[i], lines=cards.filter(c=>c.key===k);
    ch.querySelector("h3").innerHTML=`${t[k]} ${ltr(`(${lines[0].unit})`)}`;
    ch.querySelector(".xt").textContent=t.liveAxis;
    drawLive(ch.querySelector(".plot"),k,lines);
    if(!live.drawn && !still.matches) animateChart(ch);
  });
  live.drawn=true;
}

function drawLive(el,key,lines){
  const W=Math.max(220,el.clientWidth), H=290, L=40, R=48, Tp=14, B=28, MIN=60000, rows=live.rows;
  // up and down: the axis fits the readings
  const vals=rows.flatMap(r=>lines.map(c=>r.f[c.field])).filter(v=>v!==null);
  let lo=Math.min(...vals), hi=Math.max(...vals);
  const room=Math.max(0,((key==="temp"?2:10)-(hi-lo))/2); lo-=room; hi+=room; // a small change must not look huge
  const step=[.5,1,2,5,10,20,50,100,200,500].find(s=>(hi-lo)/s<=6)||1000;
  lo=Math.floor(lo/step)*step; hi=Math.ceil(hi/step)*step;
  if(key==="rh"){ if(Math.min(...vals)>=0) lo=Math.max(0,lo); if(Math.max(...vals)<=100) hi=Math.min(100,hi); }
  // sideways: time
  let a=rows[0].time, b=rows[rows.length-1].time;
  if(b-a<2*MIN){ a-=MIN; b+=MIN; }
  const x=ms=>L+8+(W-L-R-8)*(ms-a)/(b-a), y=v=>Tp+(H-Tp-B)*(hi-v)/(hi-lo);

  let s="";
  for(let v=lo; v<=hi+1e-9; v+=step) s+=`<path class="grid" d="M${L} ${y(v)}H${W-R}"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${+v.toFixed(2)}</text>`;
  s+=`<path class="axis" d="M${L} ${H-B}H${W-R}"/>`;
  const days=b-a>36*60*MIN, fits=Math.max(2,Math.floor((W-L-R)/(days?92:62)));
  const gap=MIN*([1,2,5,10,15,30,60,120,180,360,720,1440,2880,7200,14400,43200].find(m=>(b-a)/(m*MIN)<=fits)||Math.ceil((b-a)/MIN/fits));
  const zone=Math.round((a-Date.parse(new Date(a).toLocaleString("en-US",{timeZone:LIVE.zone})+" UTC"))/MIN)*MIN; // marks fall on round hours in Egypt time
  for(let k=Math.ceil((a-zone)/gap)*gap+zone; k<=b; k+=gap)
    s+=`<path class="axis" d="M${x(k)} ${H-B}v5"/><text x="${x(k)}" y="${H-7}" text-anchor="middle">${esc(liveTime(k,days?{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"}))}</text>`;

  s+=`<path class="cross" visibility="hidden"/><clipPath id="live-${key}"><rect class="wipe" width="${W}" height="${H}"/></clipPath><g clip-path="url(#live-${key})">`;
  const ends=[];
  lines.forEach(c=>{ // Control is drawn last: its dashes stay visible when both values are the same
    const col=COL[c.who], pts=rows.filter(r=>r.f[c.field]!==null);
    // no line across a long stop of the device: there are no readings there
    const steps=pts.slice(1).map((p,i)=>p.time-pts[i].time).sort((p,q)=>p-q), stop=Math.max(LIVE.offlineAfter,5*(steps[steps.length>>1]||0));
    const parts=[]; pts.forEach((p,i)=>{ if(!i||p.time-pts[i-1].time>stop) parts.push([]); parts[parts.length-1].push(p); });
    parts.forEach(q=>{ s+= q.length===1 ? `<circle cx="${x(q[0].time)}" cy="${y(q[0].f[c.field])}" r="3" style="fill:${col}"/>` :
      `<path class="line" d="M${q.map(p=>`${x(p.time).toFixed(1)} ${y(p.f[c.field]).toFixed(1)}`).join("L")}" fill="none" style="stroke:${col}" stroke-width="2.5" stroke-linejoin="round"${c.who==="control"?' stroke-dasharray="7 5"':""}/>`; });
    const e=pts[pts.length-1], v=e.f[c.field];
    s+=`<circle cx="${x(e.time)}" cy="${y(v)}" r="4" style="fill:${col};stroke:var(--plot)" stroke-width="2"/>`;
    ends.push({y:y(v),s:v.toFixed(1)});
  });
  ends.sort((p,q)=>p.y-q.y);
  if(ends.length===2 && ends[1].y-ends[0].y<15){ const mid=(ends[0].y+ends[1].y)/2; ends[0].y=mid-8; ends[1].y=mid+8; }
  ends.forEach(e=>s+=`<text class="end" x="${W-R+9}" y="${e.y+4}">${e.s}</text>`);
  s+="</g>";

  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(t[key])}">${s}</svg><div class="tip" hidden></div>`;
  const svg=el.firstChild, tip=el.lastChild, cross=svg.querySelector(".cross");
  const show=px=>{
    const r=rows.reduce((m,q)=>Math.abs(x(q.time)-px)<Math.abs(x(m.time)-px)?q:m), X=x(r.time);
    cross.setAttribute("d",`M${X} ${Tp}V${H-B}`); cross.setAttribute("visibility","visible");
    tip.dir=document.documentElement.dir;
    tip.innerHTML=`<b><bdi>${liveStamp(r.time)}</bdi></b>`+
      lines.map(c=>`<br><span class="dot${c.who==="control"?" c":""}"></span>${t[c.who]}: <b>${r.f[c.field]===null?"–":ltr(r.f[c.field].toFixed(1)+" "+c.unit)}</b>`).join("")+
      (r.f[5]===null?"":`<br>${t.liveHours}: ${ltr(+r.f[5].toFixed(2))}`);
    tip.hidden=false;
    const w=tip.offsetWidth;
    tip.style.left=Math.max(0,Math.min(W-w, X+14+w>W ? X-w-14 : X+14))+"px";
  };
  svg.onpointermove=svg.onpointerdown=ev=>show(el.mouse=(ev.clientX-svg.getBoundingClientRect().left)*W/svg.clientWidth);
  svg.onpointerleave=()=>{ el.mouse=null; tip.hidden=true; cross.setAttribute("visibility","hidden"); };
  if(isNum(el.mouse)) show(el.mouse); // keep the open tooltip when a new reading arrives
}

/* ================= START ================= */
buildShell();
renderPage();

if($("#charts")){
  let lastW=$("#charts").clientWidth;
  new ResizeObserver(()=>{ const w=$("#charts").clientWidth; if(w!==lastW){ lastW=w; drawCharts(); } }).observe($("#charts"));
}

if($("#live")){
  fetchLive();
  setInterval(fetchLive, LIVE.every);
  document.addEventListener("visibilitychange", ()=>{ if(!document.hidden) fetchLive(); }); // fresh values when the visitor comes back
  let lastW=$("#live").clientWidth;
  new ResizeObserver(()=>{ const w=$("#live").clientWidth; if(w!==lastW){ lastW=w; renderLive(); } }).observe($("#live"));
}

/* Cards fade in and slide up when they scroll into view */
if(!still.matches && "IntersectionObserver" in window){
  const io = new IntersectionObserver(list=>list.forEach(({isIntersecting,target})=>{
    if(!isIntersecting) return;
    io.unobserve(target);
    target.classList.add("in");
    if(target.matches(".chart")) animateChart(target);
  }), {rootMargin:"0px 0px -30px 0px"});
  $$(".card,.go,.chart,.members li").forEach(e=>{
    e.classList.add("reveal"); io.observe(e);
    e.addEventListener("animationend", ev=>{ if(ev.target===e) e.classList.remove("reveal","in"); });
  });
}
