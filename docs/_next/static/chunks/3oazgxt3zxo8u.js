(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,85301,e=>{"use strict";var t=e.i(43476),n=e.i(71645),l=e.i(22016),i=e.i(50322),a=e.i(30422),r=e.i(84398),s=e.i(42589),o=e.i(69104),b=e.i(48195),x=e.i(44169),h=e.i(46330);let c={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function f(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let n=k(),l=null;for(let e of t)if(!(e.length<3))for(let t of n){let n=t.en.toLowerCase();if(Math.abs(n.length-e.length)>2)continue;let i=(0,a.W)(e,n),r=n.length>5?2:1;i>0&&i<=r&&(!l||i<l.d)&&(l={w:t,d:i})}return l?l.w:null}let u=["📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🗣️ تو رستوران چی بگم؟","🗂️ واژه‌های موضوعی","📅 برنامه امروز","📅 برنامه هفتگی","دیکته بگیر 🎧","🚀 از صفر شروع کن","🔤 تلفظ را یادم بده","📖 خواندن را تقویت کن","🧠 حافظه را تقویت کن","📱 راهنمای اپ","❓ سوال پرسیدن","🧱 هم‌نشینی","📍 حرف اضافه","🔗 کلمهٔ ربط","🧠 کمک می‌توانی چه کاری؟"];function p(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function d(e,t=4){for(let n of i.f)for(let l of n.units)if(l.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return l.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,t).map(e=>({en:e.en,fa:e.fa}));return[]}function $(e,t){if(0===Object.keys(e).length&&t){let e="B1"===t?5:"A2+"===t?4:"A2"===t?3:"A1+"===t?2:+("A1"===t),n=i.f.find(t=>t.level===e)??i.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!1}}for(let t of i.f)for(let n of t.units)if(!e[String(100*t.level+n.position)])return{slug:t.slug,level:t.level,pos:n.position,titleFa:n.titleFa,titleEn:n.titleEn,bookFa:t.titleFa,review:!1};let n=i.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!0}}function g(e,t){for(let n of i.f){if(n.level!==e)continue;let l=n.units.find(e=>e.position===t);if(l)return{b:n,u:l}}return null}let m={پایه:0,متوسط:3,پیشرفته:5};function k(){let e=[];return i.f.forEach(t=>t.units.forEach(n=>n.vocab.forEach(l=>e.push({...l,bookFa:t.titleFa,unitFa:n.titleFa,slug:t.slug,level:t.level,pos:n.position})))),b.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:m[t.level]??2,pos:0})),e}function w(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function v(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function E(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function y(e){let t=k(),n=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(n.sort((e,t)=>t.length-e.length),n)){let n=t.find(t=>t.en.toLowerCase()===e);if(n)return n}for(let e of n){let n=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(n)return n}let l=E(e),i=null,a=0;for(let e of t){let t=0;for(let n of l)e.fa.includes(n)&&n.length>1&&(t+=n.length);t>a&&(a=t,i=e)}return a>=2?i:null}function j(e){let t=[...E(e),...e.toLowerCase().match(/[a-z']+/g)||[]],n=-1,l=0,a=0;if(i.f.forEach((e,i)=>e.units.forEach((e,r)=>{let s=0;for(let n of t){let t=n.toLowerCase();!(n.length<=2)&&(e.gFa.toLowerCase().includes(t)||e.gEn.toLowerCase().includes(t)?s+=4*n.length:e.titleFa.includes(n)?s+=2*n.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(t)&&(s+=n.length))}s>n&&(n=s,l=i,a=r)})),n<3)return null;let r=i.f[l],s=r.units[a];return{b:r,u:s}}function F(){return(0,a.T)(k(),1,(0,a.N)()+"-tutor")[0]}let N=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}],I=[["big","بزرگ","small","کوچک"],["hot","داغ","cold","سرد"],["fast","سریع","slow","آهسته"],["happy","خوشحال","sad","ناراحت"],["up","بالا","down","پایین"],["open","باز","close","بسته"],["day","روز","night","شب"],["good","خوب","bad","بد"],["new","نو","old","قدیمی"],["tall","بلند","short","کوتاه"],["clean","تمیز","dirty","کثیف"],["loud","بلند","quiet","آرام"],["hungry","گرسنه","full","سیر"],["wet","خیس","dry","خشک"],["first","اول","last","آخر"],["light","روشن","dark","تاریک"]];var C=e.i(78783),M=e.i(52019),q=e.i(42985),A=e.i(962),S=e.i(1824),T=e.i(65161),P=e.i(73256),W=e.i(73197),L=e.i(93739),z=e.i(21178),O=e.i(85541),B=e.i(45987),R=e.i(10092),_=e.i(59227);let H=(e,t)=>({...e,ctx:t??null});function J(){let e=0;return i.f.forEach(t=>{e+=t.units.length}),e}function D(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,t)}function Q(e,t){return H({text:`🧩 ${e.en} = ${e.fa}${e.meaning?`
${e.meaning}`:""}

مثال: ${e.exEn}
${e.exFa}${e.level?`

سطح: ${e.level}`:""}`,speakEn:e.en,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},t)}function V(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let K=(e,t)=>V(e).slice(0,t),Z=(e,t,n,l,i,a,r)=>({qEn:e,qFa:t,options:n,answer:l,explainFa:i,bookFa:a,unitFa:r,level:0,pos:0});var U=e.i(29481),X=e.i(75644);let G=["۱","۲","۳","۴"],Y=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),ee=e=>e[Math.floor(Math.random()*e.length)];function et({lesson:e,onPick:n,onNext:l,onSpeak:i}){let a=e.steps[e.i],r=e.steps.length,s=Math.round((e.i+1)/r*100),o="sq"===a.t||"gq"===a.t?a.q:"wq"===a.t?{qEn:`What does "${a.en}" mean?`,qFa:`\xab${a.en}\xbb یعنی چی؟`,options:a.options,answer:a.answer,explainFa:`${a.en} یعنی ${a.fa}.`,bookFa:"",unitFa:""}:null;return(0,t.jsxs)("div",{className:"bg-white border-2 border-amber-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["📖 تدریس: ",e.pick.titleFa," • قدم ",e.i+1," از ",r]}),(0,t.jsxs)("span",{children:["⭐ ",e.score]})]}),(0,t.jsx)("div",{className:"mt-1.5 h-2 bg-amber-50 rounded-full overflow-hidden",children:(0,t.jsx)("div",{className:"h-full bg-gradient-to-l from-amber-400 to-orange-500",style:{width:`${s}%`}})}),"word"===a.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:a.emoji}),(0,t.jsx)("div",{className:"font-en font-black text-2xl mt-1",children:a.en}),(0,t.jsx)("div",{className:"font-en text-[11px] text-slate-400",children:a.ph}),(0,t.jsx)("div",{className:"font-black text-lg mt-1",children:a.fa}),(0,t.jsxs)("div",{className:"font-en text-xs text-slate-500 mt-1",dir:"ltr",children:["“",a.exEn,"”"]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>i(a.en),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 بشنو و تکرار کن"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"story"===a.t&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsx)("div",{className:"font-black text-sm",children:"📖 گوش بده استاد می‌خواند:"}),(0,t.jsx)("div",{className:"font-en text-sm leading-7 mt-1 bg-slate-50 rounded-xl p-2",dir:"ltr",style:{textAlign:"left"},children:a.text}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>i(a.text),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 پخش"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"gram"===a.t&&(0,t.jsx)(en,{pick:e.pick,onNext:l,onSpeak:i}),o&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["❓ ","wq"===a.t?"یعنی چی؟":"sq"===a.t?"سوال داستان:":"سوال گرامر:"]}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:o.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:o.options.map((l,i)=>{let a=null!==e.picked,r=a&&i===o.answer,s=e.picked===i&&i!==o.answer;return(0,t.jsxs)("button",{onClick:()=>n(i),disabled:a,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${r?"border-emerald-400 bg-emerald-50":s?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[G[i],"."]})," ",l]},i)})}),null!==e.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",o.explainFa]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"بعدی ←"})]})]}),"done"===a.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:"🎉"}),(0,t.jsxs)("div",{className:"font-black mt-1",children:["تدریس تمام شد! نمره تمرین‌ها: ",e.score]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"🏁 پایان + ۴۰ XP"})]})]})}function en({pick:e,onNext:n,onSpeak:l}){let i=g(e.level,e.pos);if(!i)return null;let a=i.u;return(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["🧠 گرامر: ",a.gFa," ",(0,t.jsx)("span",{className:"font-en text-[11px] text-slate-400",children:a.gEn})]}),(0,t.jsx)("p",{className:"text-[13px] text-slate-600 leading-7 mt-1",children:a.gExplain}),(0,t.jsx)("div",{className:"mt-1 space-y-1",children:a.gEx.slice(0,2).map((e,n)=>(0,t.jsxs)("button",{onClick:()=>l(e.en),className:"w-full text-right bg-violet-50 border border-violet-100 rounded-xl px-3 py-1.5 text-[12px]",children:[(0,t.jsx)("span",{className:"font-en font-bold",dir:"ltr",children:e.en})," ",(0,t.jsxs)("span",{className:"text-slate-500",children:["• ",e.fa," 🔊"]})]},n))}),(0,t.jsx)("button",{onClick:n,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"فهمیدم ←"})]})}e.s(["default",0,function(){let[e,m]=(0,n.useState)([]),[en,el]=(0,n.useState)(""),[ei,ea]=(0,n.useState)([...u,"🧭 مسیر صفر تا صد","📅 چالش ۳۰ روزه","🧩 فعل عبارتی","🔀 فرق کلمات","🚫 اشتباه رایج","🧱 هم‌نشینی","📍 حرف اضافه"]),[er,es]=(0,n.useState)(null),[eo,eb]=(0,n.useState)(null),[ex,eh]=(0,n.useState)(null),[ec,ef]=(0,n.useState)(""),[eu,ep]=(0,n.useState)(null),[ed,e$]=(0,n.useState)(null),[eg,em]=(0,n.useState)(""),ek=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e,t="";try{let e=(0,U.F)();e.name&&"زبان‌آموز"!==e.name&&(t=` ${e.name}`)}catch{}m([{role:"tutor",text:`${(e=new Date().getHours())>=5&&e<12?"صبح بخیر":e>=12&&e<17?"ظهر بخیر":e>=17&&e<20?"عصر بخیر":"شب بخیر"}${t}! 🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو که ${(0,z.P)(z.c.lessons)} درس، ${(0,z.P)(z.c.words)} واژه، ${(0,z.P)(z.c.tenses)} زمان، ${(0,z.P)(z.c.phrasalAll)} فعل عبارتی، ${(0,z.P)(z.c.confusingPairs)} جفت کلمهٔ گیج‌کننده، ${(0,z.P)(z.c.mistakes)} اشتباه رایج، ${(0,z.P)(z.c.collocations)} هم‌نشینی، ${(0,z.P)(z.c.prepositions)} حرف اضافه، ${(0,z.P)(z.c.linkingWords)} کلمهٔ ربط، ${(0,z.P)(z.c.verbPatterns)} الگوی فعل و ${(0,z.P)(C.u.length)} نکتهٔ یکتا را بلدم!
می‌توانم از صفر شروع کنم، تلفظ را یاد بدهم، معنی هر فعل عبارتی را بگویم، خودت را معرفی کنی، یا آزمون بگیرم. بپرس، می‌خواهی چه چیزی یاد بگیری؟`}]),fetch("/api/achievements").then(e=>e.json()).then(e=>{e?.placed?.cefr&&em(e.placed.cefr)}).catch(()=>{});try{let e=localStorage.getItem("lf_tutor_chat");if(e){let t=JSON.parse(e);Array.isArray(t)&&t.length>0&&m(t.slice(-30))}}catch{}},[]),(0,n.useEffect)(()=>{ek.current?.scrollIntoView({behavior:"smooth"})},[e,er,eo]),(0,n.useEffect)(()=>{try{e.length>0&&localStorage.setItem("lf_tutor_chat",JSON.stringify(e.slice(-30)))}catch{}},[e]);let ew=e=>m(t=>[...t,e]),ev=(e,t)=>{es({list:e??function(e=5){let t=[];i.f.forEach(e=>e.units.forEach(n=>n.questions.forEach(l=>t.push({...l,bookFa:e.titleFa,unitFa:n.titleFa,level:e.level,pos:n.position}))));let n=[...t];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,e)}(5),i:0,picked:null,score:0,fin:!1}),ew({role:"tutor",text:t??"باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!"})},eE=e=>{if(!eo||null!==eo.picked)return;let t=eo.steps[eo.i],n="wq"===t.t?t.answer:"sq"===t.t||"gq"===t.t?t.q.answer:-1;n<0||(e===n?((0,U.P)(5,"tutor"),eb({...eo,picked:e,score:eo.score+1,checks:eo.checks+1})):eb({...eo,picked:e}))},ey=()=>{let e=ee(i.f),t=ee(e.units),n=t.storyEn.split(/(?<=[.!?])\s+/).map(e=>e.trim()).filter(e=>e.length>=12&&e.length<=110)[0]??t.storyEn.split(".")[0]+".";eh({en:n,src:`${e.titleFa} • ${t.titleFa}`}),ef(""),ep(null),ew({role:"tutor",text:`🎧 دیکته! خوب گوش بده و جمله را بنویس:`,speakEn:n}),(0,U.j)(n)},ej=()=>{if(!ex||!ec.trim())return;let e=Y(ec)===Y(ex.en);ep(e),e&&(0,U.P)(20,"tutor")},eF=e=>{let t=e.trim();if(!t)return;if(ew({role:"user",text:t}),el(""),/دیکته|املا بگیر|گوش بده و بنویس/.test(t))return void ey();if(/تدریس|قدم.?به.?قدم|درس بده/.test(t))return void(()=>{let e=$((0,U.D)(),eg),t=g(e.level,e.pos);if(!t)return;let{b:n,u:l}=t,i=l.vocab.slice(0,4),a=[];i.forEach(e=>a.push({t:"word",en:e.en,fa:e.fa,ph:e.ph,exEn:e.exEn,emoji:e.emoji})),(0,U.Z)([...i]).slice(0,2).forEach(e=>{let t=(0,U.Z)([e.fa,...(0,U.Z)(l.vocab.filter(t=>t.en!==e.en)).slice(0,3).map(e=>e.fa)]);a.push({t:"wq",en:e.en,fa:e.fa,options:t,answer:t.indexOf(e.fa)})}),a.push({t:"story",text:l.storyEn.split(".").slice(0,2).join(". ").trim()+"."});let r=l.questions.find(e=>"reading"===e.kind)??l.questions[0];a.push({t:"sq",q:{...r,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),a.push({t:"gram"});let s=l.questions.find(e=>"grammar"===e.kind)??l.questions[1]??l.questions[0];a.push({t:"gq",q:{...s,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),a.push({t:"done"}),eb({pick:e,steps:a,i:0,picked:null,score:0,checks:0}),ew({role:"tutor",text:`📖 باشه! قدم‌به‌قدم درس \xab${e.titleFa}\xbb (${e.bookFa}) را با هم می‌خوانیم:${e.review?"\n(مرور دوباره برای قوی‌تر شدن! 💪)":""}
قدم ۱ از ${a.length}: واژه‌ها! خوب گوش بده و تکرار کن 🗣️`,speakEn:i[0]?.en}),i[0]&&(0,U.j)(i[0].en)})();if(/آزمون متضاد|تست متضاد|کوییز متضاد|متضاد.*آزمون/.test(t))return void ev(function(e=5){let t=[...I];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t.slice(0,e).map(e=>{let t=I.filter(t=>t[3]!==e[3]).map(e=>e[3]);for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}let n=[e[3],...t.slice(0,3)];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return{qEn:`What is the opposite of "${e[0]}"?`,qFa:`متضاد \xab${e[0]}\xbb چیست؟`,options:n,answer:n.indexOf(e[3]),explainFa:`${e[0]} یعنی ${e[1]} و متضادش ${e[2]} یعنی ${e[3]}.`,bookFa:"معلم هوشمند",unitFa:"متضادها",level:0,pos:0}})}(5),"باشه! 🎯 ۵ سوال متضاد می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!");if(/آزمون (?:فعل|افعال) عبارتی|تست (?:فعل|افعال) عبارتی|کوییز (?:فعل|افعال) عبارتی/.test(t))return void ev(function(e=5){return K(S.x,e).map(e=>{let t=K(S.x.filter(t=>t.en!==e.en&&t.fa!==e.fa),3).map(e=>e.fa),n=V([e.fa,...t]);return Z(`What does "${e.en}" mean?`,`\xab${e.en}\xbb یعنی چه؟`,n,n.indexOf(e.fa),`${e.en} = ${e.fa} (${e.meaning}) — مثال: ${e.exEn}`,"فعل‌های عبارتی 🧩",e.level)})}(5),"باشه! 🧩 ۵ سوال فعل عبارتی می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!");if(/آزمون (?:کلمات|واژه.?های) (?:اشتباه|گیج.?کننده)|آزمون فرق|تست فرق کلمات|کوییز کلمات/.test(t))return void ev(function(e=5){return K(T.N,e).map(e=>{let t=.5>Math.random(),n=t?e.a:e.b;t?e.b:e.a;let l=n.exEn.replace(RegExp(`\\b${n.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),"___"),i=V([e.a.w,e.b.w]);return Z(l.includes("___")?l:`${e.a.w} or ${e.b.w}: ___`,"کدام کلمه در جای خالی درست است؟",i,i.indexOf(n.w),`${e.a.w} = ${e.a.fa} • ${e.b.w} = ${e.b.fa} — ${e.tip}`,"کلمات گیج‌کننده 🔀",e.level)})}(5),"باشه! 🔀 ۵ سوال کلمات گیج‌کننده می‌پرسم. کلمهٔ درست را انتخاب کن!");if(/آزمون زمان|تست زمان|کوییز زمان|آزمون ۱۲ زمان|آزمون 12 زمان/.test(t))return void ev(function(e=5){return K(P.t,e).map(e=>Z(e.q,"زمان درست را انتخاب کن:",e.options,e.answer,e.explain,"۱۲ زمان 🕰️","زمان‌ها"))}(5),"باشه! 🕰️ ۵ سوال زمان‌ها می‌پرسم. زمان درست را انتخاب کن!");if(/آزمون (?:افعال )?بی.?قاعده|تست (?:افعال )?بی.?قاعده|کوییز افعال/.test(t))return void ev(function(e=5){return K(W.B,e).map(e=>{let t=.5>Math.random(),n=t?e.p:e.pp,l=K(W.B.filter(l=>l.b!==e.b&&(t?l.p:l.pp)!==n),3).map(e=>t?e.p:e.pp),i=V([n,...l]);return Z(t?`Past simple of "${e.b}"?`:`Past participle (V3) of "${e.b}"?`,t?`شکل دوم (گذشتهٔ سادهٔ) \xab${e.b}\xbb چیست؟`:`شکل سوم \xab${e.b}\xbb چیست؟`,i,i.indexOf(n),`${e.b} – ${e.p} – ${e.pp} (${e.fa})`,"افعال بی‌قاعده 📕",e.pattern)})}(5),"باشه! 📕 ۵ سوال فعل بی‌قاعده می‌پرسم. شکل درست را انتخاب کن!");if(/آزمون اشتباه|تست اشتباه|آزمون غلط|کوییز اشتباه/.test(t))return void ev(function(e=5){return K(L.g,e).map(e=>{let t=K(L.g.filter(t=>t.right!==e.right&&t.wrong!==e.wrong),3).map(e=>e.wrong),n=V([e.right,...t]);return Z("Which sentence is correct?","کدام جمله درست است؟",n,n.indexOf(e.right),`❌ ${e.wrong} → ✅ ${e.right} — ${e.fa}`,"اشتباه‌های رایج 🚫",e.cat)})}(5),"باشه! 🚫 ۵ سوال از اشتباه‌های رایج می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:هم.?نشینی|ترکیب)|تست (?:هم.?نشینی|ترکیب)|کوییز (?:هم.?نشینی|ترکیب)/.test(t))return void ev(function(e=5){return K(O.T,e).map(e=>{let t=K(O.T.filter(t=>t.verb!==e.verb&&t.fa!==e.fa),3).map(e=>e.en),n=V([e.en,...t]);return Z("Which collocation has this meaning?",`کدام ترکیب برای \xab${e.fa}\xbb درست است؟`,n,n.indexOf(e.en),`${e.en} = ${e.fa} — ${e.exEn}`,"هم‌نشینی‌ها 🧱",e.verb)})}(5),"باشه! 🧱 ۵ سوال هم‌نشینی می‌پرسم. ترکیب درست را انتخاب کن!");if(/آزمون (?:حرف اضافه|حروف اضافه)|تست (?:حرف اضافه|حروف اضافه)|کوییز (?:حرف اضافه|حروف اضافه)/.test(t))return void ev(function(e=5){let t=B.W.filter(e=>e.wrong&&"زمان"!==e.cat&&"مکان"!==e.cat),n=B.W.filter(e=>e.wrong).map(e=>e.wrong);return K(t,e).map(e=>{let t=K(n.filter(t=>t!==e.wrong&&t!==e.exEn),3),l=V([e.exEn,...t]);return Z("Which sentence is correct?","کدام جمله درست است؟",l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrong}
${e.tip??""}`,"حرف اضافه 📍",e.cat)})}(5),"باشه! 📍 ۵ سوال حرف اضافه می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:کلمه.?های? ربط|کلمات ربط|پیوند)|تست (?:کلمه.?های? ربط|کلمات ربط|پیوند)|کوییز (?:کلمه.?های? ربط|کلمات ربط|پیوند)/.test(t))return void ev(function(e=5){return K(R.o.map(e=>({l:e,cloze:e.exEn.replace(RegExp(`(^|[^a-z])${e.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}([^a-z]|$)`,"i"),"$1___$2")})).filter(e=>e.cloze.includes("___")),e).map(({l:e,cloze:t})=>{let n=K(R.o.filter(t=>t.cat!==e.cat&&t.word!==e.word),3).map(e=>e.word),l=V([e.word,...n]);return Z(t,"کدام کلمهٔ ربط در جای خالی درست است؟",l,l.indexOf(e.word),`${e.word} = ${e.fa} — ${e.exEn} (${e.exFa})`,"کلمات ربط 🔗",e.cat)})}(5),"باشه! 🔗 ۵ سوال کلمه‌های ربط می‌پرسم. جای خالی را پر کن!");if(/آزمون (?:الگوی فعل|مصدر|gerund)|تست (?:الگوی فعل|مصدر)|کوییز (?:الگوی فعل|ing)/.test(t))return void ev(function(e=5){let t=_.v.filter(e=>e.wrongEn),n=t.map(e=>e.wrongEn);return K(t,e).map(e=>{let t=K(n.filter(t=>t!==e.wrongEn&&t!==e.exEn),3),l=V([e.exEn,...t]);return Z("Which sentence is correct?",`کدام جمله با \xab${e.verb}\xbb درست است؟`,l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrongEn}
${e.note??e.form}`,"الگوی فعل 🧩",_.M.find(t=>t.kind===e.kind)?.label??"")})}(5),"باشه! 🧩 ۵ سوال الگوی فعل می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون|تست|کوییز|امتحان|از من (?:یک )?سوال بپرس/.test(t)){let e=function(e,t=5){let n=[{re:/سخت|پیشرفته|سطح (۴|4|۵|5)|B1|A2\+/,levels:[4,5],label:"سخت (سطح ۴ و ۵)"},{re:/متوسط|سطح (۲|2|۳|3)|A1|A2/,levels:[2,3],label:"متوسط (سطح ۲ و ۳)"},{re:/آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/,levels:[0,1],label:"آسان (استارتر و سطح ۱)"}].find(t=>t.re.test(e));if(!n)return null;let l=[];i.f.forEach(e=>{n.levels.includes(e.level)&&e.units.forEach(t=>t.questions.forEach(n=>l.push({...n,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})))});let a=[...l];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return{list:a.slice(0,t),label:n.label}}(t);return e?void ev(e.list,`باشه! 🎯 ۵ سوال ${e.label} می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!`):void ev()}let n=(0,U.D)(),l=(0,U.F)(),m={done:n,cefr:eg,ctx:ed,name:l.name,stats:{done:Object.keys(n).length,streak:l.streak||0}},X=function(e,t={}){var n;let l=e.trim(),a=t.ctx??null;if(!l)return null;if(/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(l))return H({text:`👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,link:{href:"/parents",label:"راهنمای کامل والدین 👪"},chips:["👶 نکته‌های کودکان","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},a);if(/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(l))return H({text:`🗣️ کتابچهٔ جمله‌های کاربردی: ${s.H.length+A.K.length} جملهٔ ضروری در ${s.Y.length+A.e.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},a);if(/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(l)&&!/والدین|والد|کودک|بچه|فرزند/.test(l)){let e,t=x.j.reduce((e,t)=>e+t.lines.length,0),n=0;return i.f.forEach(e=>e.units.forEach(e=>{n+=e.questions.length})),H({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${(e=b.r.length,i.f.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length})),e)} واژه)
📚 ${J()} درس و داستان • ${n} تست
🧠 گرامر: ${J()} درس کتاب + ${M.q.length} برگهٔ تکمیلی + ${P.V.length} زمان با فرمول و مثال
🧩 ${S.x.length} فعل عبارتی + ${o.J.length} اصطلاح • 🔀 ${z.c.confusingPairs} جفت کلمهٔ گیج‌کننده
🚫 ${L.g.length} اشتباه رایج • 📕 ${W.B.length} فعل بی‌قاعده
🧱 ${O.T.length} هم‌نشینی • 📍 ${B.W.length} حرف اضافه • 🔗 ${R.o.length} کلمهٔ ربط • 🧩 ${_.v.length} الگوی فعل
🗣️ ${s.H.length+A.K.length} جملهٔ کاربردی • ${t} جملهٔ موقعیتی در ${x.j.length} موقعیت
✍️ ${h.i.length} موضوع نوشتن • 💡 ${C.u.length} نکتهٔ یکتای یادگیری در ${C.t.length} دسته
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه

📱 راهنمای سریع اپ: \xabاز صفر شروع کن\xbb → beginner • \xabمسیر صفر تا صد\xbb → journey • \xabبرنامه امروز\xbb → برنامهٔ روز • \xabاز من آزمون بگیر\xbb → آزمون • \xabتدریس قدم‌به‌قدم\xbb → درس تعاملی • \xabنقش‌بازی\xbb → تمرین مکالمه

فقط بپرس! مثلاً: \xabمعنی get over\xbb، \xabفرق affect و effect\xbb، \xabحال کامل استمراری\xbb، \xabگذشتهٔ go\xbb، \xabترکیب‌های make\xbb، \xabحرف اضافهٔ depend\xbb، \xabفرق however و but\xbb، \xabبعد از enjoy چی میاد؟\xbb`,link:{href:"/journey",label:"مسیر کامل صفر تا صد 🧭"},chips:["🧩 فعل عبارتی","🔀 فرق کلمات","🕰️ ۱۲ زمان","💡 یه نکته بگو"]},a)}if(/\b(?:in|on|at)\b.*\b(?:in|on|at)\b/i.test(l)&&/فرق|تفاوت|زمان|مکان|difference/i.test(l)||/^in[\s,،/]+on[\s,،/]+at/i.test(l.trim()))return H({text:`📍 قاعدهٔ سریع in / on / at:

🕰️ زمان:
• in — ماه، فصل، سال، بخش بزرگِ روز (in July, in 2024, in the morning)
• on — روز، تاریخ، مناسبتِ دارای day (on Monday, on June 5, on my birthday)
• at — ساعت دقیق، شب، تعطیلات بدون day (at 7:30, at night, at Christmas)

📍 مکان:
• in — داخل فضای بسته، شهر و کشور (in the room, in Tehran)
• on — روی سطح یا خیابان (on the table, on Main Street)
• at — نقطهٔ دقیق (at the door, at the bus stop)

💡 \xabصبحِ دوشنبه\xbb می‌شود on Monday morning، چون day مشخص است.`,speakEn:"in July, on Monday, at 7:30",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},a);let r=/فرق|تفاوت|difference/i.test(l),c=(0,T.K)(l);if(c)return H({text:`🔀 ${c.a.w} یا ${c.b.w}؟

• ${c.a.w} = ${c.a.fa}
  ${c.a.exEn}
  ${c.a.exFa}
• ${c.b.w} = ${c.b.fa}
  ${c.b.exEn}
  ${c.b.exFa}

💡 ${c.tip}`,speakEn:c.a.exEn,link:{href:"/confusing-words",label:"همهٔ کلمات گیج‌کننده 🔀"},chips:["🔀 فرق کلمات","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},a);if(r){let e=(0,P.Q)(l);if(e.length>=2){let t=e.map(e=>`${e.emoji} ${e.fa} (${e.en}):
  فرمول: ${e.formula.pos}
  کاربرد: ${e.use[0]}
  کلیدواژه: ${e.keys.slice(0,3).join(" • ")}
  مثال: ${e.examples[0].en}`).join("\n");return H({text:`⚖️ فرق این دو زمان:
${t}

💡 ساده‌ترین راه تشخیص: به کلیدواژه‌ها و \xabنتیجه یا مدت\xbb نگاه کن.`,speakEn:e[0].examples[0].en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},a)}let t=(0,W.I)(l);if(t){let e=[...new Set([t.b,...t.p.split("/"),...t.pp.split("/")])],n=l.toLowerCase();if(e.filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(n)).length>=2)return H({text:`📕 ${t.b} – ${t.p} – ${t.pp} (${t.fa})

• شکل اول (${t.b}) برای حال ساده: I ${t.b}…
• شکل دوم (${t.p}) برای گذشتهٔ ساده: I ${t.p}…
• شکل سوم (${t.pp}) برای حال کامل و مجهول: I have ${t.pp}…`,speakEn:`${t.b}. ${t.p}. ${t.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},a)}let n=(l.toLowerCase().match(/[a-z]+/g)??[]).filter(e=>e.length>1);if(n.length>=2){let e=L.g.filter(e=>{let t=`${e.wrong} ${e.right} ${e.fa} ${e.tip}`;return n.every(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(t.toLowerCase()))}).slice(0,2);if(e.length)return H({text:`⚖️ ${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}
💡 ${e.tip}`).join("\n\n")}`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["🚫 اشتباه رایج","🔀 فرق کلمات","از من آزمون بگیر 📝"]},a)}let i=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return[];let n=[];for(let e of S.x)RegExp(`(^| )${e.en}( |$)`).test(t)&&n.push(e);for(let e of o.J)"فعل عبارتی"===e.kind&&RegExp(`(^| )${e.en.toLowerCase()}( |$)`).test(t)&&n.push({en:e.en,fa:e.fa,exEn:e.exEn,exFa:e.exFa,level:e.level});return n}(l);if(i.length>=2){let e=i.slice(0,3).map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n");return H({text:`⚖️ فرق این فعل‌های عبارتی:
${e}`,speakEn:i[0].exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},a)}if(1===i.length)return Q(i[0],a)}else{let e=(0,S.m)(l);if(e)return Q(e,a);if(/فعل.?های? عبارتی|افعال عبارتی|phrasal|فعل عبارتی/i.test(l)){let e=(0,S.H)(l);if(e){let t=S.x.filter(t=>t.base===e.base),n=t.slice(0,8);return H({text:`🧩 فعل‌های عبارتی با \xab${e.base}\xbb (${t.length} مورد):
${n.map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}

در کل ${z.c.phrasalAll} فعل عبارتی داری (شامل ${z.c.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها).`,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","🔀 فرق کلمات"]},a)}let t=D(S.x,5);return H({text:`🧩 ${S.x.length} فعل عبارتی پرکاربرد (به‌علاوهٔ ${z.c.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

مثلاً بپرس: \xabمعنی get over چیه؟\xbb یا \xabفعل‌های عبارتی با take\xbb.`,link:{href:"/phrasal-verbs",label:"باز کردن فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},a)}if(/معنی|یعنی|چیه|چیست|ترجمه|what does|mean/i.test(l)){let e=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return;let n=o.J.find(e=>"فعل عبارتی"===e.kind&&t.includes(e.en.toLowerCase()));return n?{en:n.en,fa:n.fa,literal:n.literal,exEn:n.exEn,exFa:n.exFa,level:n.level}:void 0}(l);if(e)return H({text:`🧩 ${e.en} = ${e.fa}${e.literal?`
${e.literal}`:""}

مثال: ${e.exEn}
${e.exFa}`,speakEn:e.en,link:{href:"/idioms",label:"اصطلاح‌ها و فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},a)}if(/۱۲ زمان|12 زمان|زمان.?های? انگلیسی|چند زمان|tenses|زمان.?ها را/.test(l)){let e=P.V.map(e=>`${e.emoji} ${e.fa} (${e.level}) — ${e.formula.pos}`).join("\n");return H({text:`🕰️ ${P.V.length} زمان انگلیسی با فرمول، مثال و اشتباه رایج:
${e}

با ۴ زمان اول ۸۰٪ مکالمهٔ روزمره را می‌زنی؛ بقیه را کم‌کم اضافه کن.`,link:{href:"/tenses",label:"دیدن ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","📕 افعال بی‌قاعده"]},a)}let t=(0,P.Y)(l);if(t){let e;return e=t.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n"),H({text:`${t.emoji} ${t.fa} (${t.en}) — سطح ${t.level}
✅ مثبت: ${t.formula.pos}
❌ منفی: ${t.formula.neg}
❓ سؤال: ${t.formula.q}

🎯 کاربرد:
${t.use.map(e=>`• ${e}`).join("\n")}

🔑 کلیدواژه‌ها: ${t.keys.join(" • ")}

مثال‌ها:
${e}

🚫 اشتباه رایج: ${t.mistake}
💡 ${t.tip}`,speakEn:t.examples[0]?.en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},a)}if(/(?:گذشتهٔ?|شکل (?:دوم|سوم)|قسمت (?:دوم|سوم)|صرف|past|v2|v3|بی.?قاعده|irregular)/i.test(l)){let e=(0,W.I)(l);if(e)return H({text:`📕 ${e.b} – ${e.p} – ${e.pp}
معنی: ${e.fa}
الگو: ${e.pattern}

شکل دوم برای گذشتهٔ ساده (I ${e.p}…) و شکل سوم برای حال کامل و مجهول (I have ${e.pp}…) به کار می‌رود.`,speakEn:`${e.b}. ${e.p}. ${e.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},a);if(/بی.?قاعده|irregular/i.test(l)){let e=D(W.B,4).map(e=>`• ${e.b} – ${e.p} – ${e.pp} (${e.fa})`).join("\n");return H({text:`📕 ${W.B.length} فعل بی‌قاعده در ۴ الگو: AAA (هر سه یکی)، ABB (دوم و سوم یکی)، ABC (هر سه متفاوت) و ABA (اول و سوم یکی).
${e}

بپرس: \xabگذشتهٔ go چیه؟\xbb یا \xabشکل سوم eat\xbb.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},a)}}}let f=(0,O.c)(l);if(f)return H({text:`🧱 ${f.en} = ${f.fa}
${f.exEn}
${f.exFa}${f.note?`

💡 ${f.note}`:""}`,speakEn:f.en,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},a);if(/هم.?نشین|ترکیب.?های?|ترکیب (?:کلمه|واژه)|collocation|کالوکیشن/i.test(l)){let e=(0,O._)(l);if(e){let t=O.T.filter(t=>t.verb===e.verb),n=O.C.find(t=>t.verb===e.verb);return H({text:`🧱 هم‌نشینی‌های \xab${e.verb}\xbb (${t.length} مورد)${n?` — ${n.fa}`:""}:
${t.slice(0,8).map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}${t.length>8?"\n… و بقیه در صفحهٔ کامل":""}

💡 ${n?.tip??""}`,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},a)}let t=D(O.T,6);return H({text:`🧱 ${O.T.length} هم‌نشینی پرکاربرد در ${O.C.length} فعل (make, do, take, have, get…) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

بپرس: \xabترکیب‌های make\xbb یا \xabمعنی make a mistake\xbb.`,link:{href:"/collocations",label:"باز کردن هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},a)}if(/\b(?:since|for)\b.*\b(?:for|since)\b/i.test(l)&&/فرق|تفاوت|difference/i.test(l))return H({text:`📍 فرق since و for:
• since = \xabازِ فلان وقت\xbb (نقطهٔ شروع): since 2020, since Monday, since I was a child
• for = \xabبه مدتِ…\xbb (طول مدت): for three years, for two hours, for a long time

✅ I have lived here for five years. / I have lived here since 2021.
❌ I have lived here since five years.

💡 امتحان سریع: اگر بتوانی بگویی \xabچقدر طول کشید؟\xbb → for؛ اگر \xabاز کی؟\xbb → since.`,speakEn:"for five years, since 2021",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},a);let u=(0,B.f)(l);if(u)return H({text:`📍 ${u.head} = ${u.fa}
${u.exEn}
${u.exFa}${u.wrong?`

❌ ${u.wrong}`:""}${u.tip?`
💡 ${u.tip}`:""}`,speakEn:u.exEn,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🧱 هم‌نشینی"]},a);if(/حرف اضافه|حروف اضافه|preposition|(?:فرق|تفاوت).*\b(?:in|on|at|since|for|by|until|during|while|ago)\b|\bin\b.*\bon\b.*\bat\b/i.test(l)){let e=/زمان|time/i.test(l)?"زمان":/مکان|place/i.test(l)?"مکان":null,t=["in","on","at","since","for","by","until","during","while","ago"].filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`,"i").test(l.toLowerCase())),n=B.W;if(t.length){let e=B.W.filter(e=>t.some(t=>e.head.toLowerCase().startsWith(`${t} `)||e.head.toLowerCase()===t));e.length&&(n=e)}else e&&(n=B.W.filter(t=>t.cat===e));let i=D(n,6);return H({text:`📍 ${B.W.length} حرف اضافه در ${B.G.length} دسته (${B.G.join("، ")}).

چند نمونه:
${i.map(e=>`• ${e.head} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabحرف اضافهٔ depend\xbb یا \xabgood at\xbb یا \xabin on at\xbb.`,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🧱 هم‌نشینی"]},a)}/[\u0600-\u06FF]/.test(l);let p=/بعد از|الگوی فعل|gerund|مصدر|to do|doing|ing\b|پس از/i.test(l),d=p?(0,_.s)(l):void 0;if(d){let e;return e=_.M.find(e=>e.kind===d.kind),H({text:`🧩 ${d.verb} — ${d.form} (${e?.label??""})
${d.fa}

✅ ${d.exEn}
${d.exFa}${d.wrongEn?`
❌ ${d.wrongEn}`:""}${d.note?`

${"both-different"===d.kind?"⚠️":"💡"} ${d.note}`:""}`,speakEn:d.exEn,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"},chips:["🧩 الگوی فعل","از من آزمون بگیر 📝","🔗 کلمهٔ ربط"]},a)}if(/الگوی فعل|verb pattern|gerund|افعال (?:با|بعد از) ing|فعل.?هایی که.*ing/i.test(l)){let e=_.M.map(e=>`${e.emoji} ${e.label} (${_.v.filter(t=>t.kind===e.kind).length}): ${e.desc}`).join("\n"),t=D(_.v,5);return H({text:`🧩 ${_.v.length} الگوی فعل:
${e}

چند نمونه:
${t.map(e=>`• ${e.verb} — ${e.form} (${e.fa})`).join("\n")}

بپرس: \xabبعد از enjoy چی میاد؟\xbb یا \xabفرق stop doing و stop to do\xbb.`,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"},chips:["🧩 الگوی فعل","از من آزمون بگیر 📝","🔗 کلمهٔ ربط"]},a)}let g=p?[]:(0,R.Q)(l);if(g.length>=2){let e=g.slice(0,3).map(e=>`• ${e.word} = ${e.fa} (${e.register})
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n");return H({text:`🔗 فرق این کلمه‌های ربط:
${e}`,speakEn:g[0].exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},a)}if(1===g.length)return n=g[0],H({text:`🔗 ${n.word} = ${n.fa}
دسته: ${n.cat} • کاربرد: ${n.register}

${n.exEn}
${n.exFa}${n.tip?`

💡 ${n.tip}`:""}`,speakEn:n.exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},a);if(/کلمه.?های? ربط|کلمات ربط|linking|connector|پیوند دهنده|حرف ربط|کلمهٔ ربط/i.test(l)){let e=D(R.o,6);return H({text:`🔗 ${R.o.length} کلمهٔ ربط در ${R.X.length} دسته (${R.X.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.word} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabفرق however و but\xbb یا \xabمعنی although\xbb.`,link:{href:"/linking-words",label:"باز کردن کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},a)}if(/اشتباه|غلط/.test(l)&&/رایج|ایرانی|شایع|متداول|ما/.test(l)){let e=D(L.g,3);return H({text:`🚫 ${L.g.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:
${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}`).join("\n\n")}`,link:{href:"/mistakes",label:`همهٔ ${L.g.length} اشتباه 🚫`},chips:["🚫 اشتباه رایج","از من آزمون بگیر 📝","🔀 فرق کلمات"]},a)}if(/نقش.?بازی|role.?play|مکالمه کن|با من مکالمه|تمرین مکالمه|مکالمهٔ? واقعی/i.test(l)){let e=D(x.j,1)[0];if(e){let t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return H({text:`🎭 نقش‌بازی — موقعیت \xab${e.titleFa}\xbb
فرض کن من طرف مقابل هستم و تو باید انگلیسی جواب بدهی. با یکی از این جمله‌ها شروع کن:
${t}

جمله‌ات را انگلیسی بنویس تا تصحیح کنم ✍️`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`همهٔ جمله‌های \xab${e.titleFa}\xbb 🗣️`},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","🗣️ جمله‌های کاربردی"]},a)}}if(/وضعیت من|کارنامه|چقدر یاد گرفتم|پیشرفتم چطور|خلاصهٔ پیشرفت/.test(l)){let e=t.stats?.done??0,n=t.stats?.streak??0,l=t.name&&"زبان‌آموز"!==t.name?t.name:"دوست من",i=z.c.lessons?Math.round(e/z.c.lessons*100):0;return H({text:`📊 کارنامهٔ ${l}:
✅ درس‌های تمام‌شده: ${e} از ${z.c.lessons} (${i}٪)
🔥 استریک: ${n} روز
🎯 سطح: ${t.cefr||"هنوز تعیین سطح نکرده‌ای"}
💡 پیشنهاد بعدی: ${e<z.c.lessons?"یک درس تازه را با «تدریس قدم‌به‌قدم» شروع کن.":"وقتش است یک آزمون جامع بدهی و مرور کنی."}`,link:{href:"/progress",label:"داشبورد پیشرفت 📊"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},a)}if(/نکته/.test(l)&&!/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(l)&&!/نکته.*آزمون|نکته.*گرامر/.test(l)){let e=(0,C.c)();return H({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${C.u.length} نکتهٔ یکتا در ${C.t.length} دسته`,link:{href:"/tips",label:`همهٔ ${C.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 مسیر صفر تا صد","یه کلمه یادم بده 🎲"]},a)}if(/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(l)){let e=q.V.map(e=>`${e.emoji} ${e.cefr} (${e.titleFa}): ${e.hours} • ${e.words}`).join("\n");return H({text:`🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${e}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,link:{href:"/journey",label:"دیدن مسیر کامل A1 تا C2 🧭"},chips:["📅 چالش ۳۰ روزه","📅 برنامه امروز","🎯 تعیین سطح"]},a)}if(/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(l)){let e=q.O.slice(0,3).map(e=>`• روز ${e.day}: ${e.title} — ${e.task}`).join("\n");return H({text:`📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${e}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,link:{href:"/journey",label:"شروع چالش ۳۰ روزه 📅"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","یه کلمه یادم بده 🎲"]},a)}let m=(0,M.T)(l);if(m){let e=m.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return H({text:`🧠 ${m.titleFa} (${m.titleEn}) — سطح ${m.level}
فرمول: ${m.formula}
${m.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${m.mistake}`,speakEn:m.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]},a)}if(/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(l))return H({text:`🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,link:{href:"/journey",label:"دیدن مسیر A1 تا C2 🧭"},chips:["🎯 تعیین سطح","💡 نکتهٔ آزمون","📖 تدریس قدم‌به‌قدم"]},a);if(/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(l))return H({text:`💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,link:{href:"/situations",label:"جمله‌های موقعیتی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💡 نکتهٔ کاری","از من آزمون بگیر 📝"]},a);if(/لهجه|آمریکایی|بریتانیایی|american|british/.test(l))return H({text:`🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","💡 یه نکته بگو"]},a);if(/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(l))return H({text:`🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,link:{href:"/placement",label:"شروع تعیین سطح 🎯"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","از من آزمون بگیر 📝"]},a);if(/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(l)){let e=$(t.done??{},t.cefr);return H({text:`📚 برای تو کتاب \xab${e.bookFa}\xbb و درس \xab${e.titleFa}\xbb را پیشنهاد می‌کنم${e.review?" (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)":""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["🎯 تعیین سطح","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},a)}if(/معنی|ترجمه|یعنی/.test(l)){let e=l.replace(/[\u0600-\u06FF]/g," ").trim();if((e.match(/[A-Za-z][A-Za-z'’-]*/g)??[]).length>=2){let t=function(e){let t=e.match(/[A-Za-z][A-Za-z'’-]*/g)??[],n=[],l=0;for(let e of t){let t=y(e);t?(l+=1,n.push(`• ${e} = ${t.fa} ${t.emoji}`)):n.push(`• ${e} = ❓ (در واژه‌نامه نبود)`)}return{lines:n,known:l,total:t.length}}(e);if(t.known>0)return H({text:`🌐 ترجمهٔ کلمه‌به‌کلمهٔ \xab${e}\xbb:
${t.lines.join("\n")}

${t.known===t.total?"همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩":`از ${t.total} کلمه، ${t.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,speakEn:e,link:{href:"/dictionary",label:"دیکشنری تصویری 📖"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},a)}}return/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(l)?H({text:`❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},a):null}(t,m)??function(e,t={}){let n=e.trim(),l=t.ctx??null,m=(e,t)=>({...e,ctx:t});if(!n)return m({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:u},l);if(l?.kind==="word"){let e=y(l.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(n)){let t=d(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return m({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:w(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(n))return m({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},l);if(e&&/املا|هجی|اسپل/.test(n))return m({text:`✍️ املای \xab${e.en}\xbb:
${p(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:p(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(n)){let t=d(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return m({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:w(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},l)}}if(l?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(n)){let e=g(l.level,l.pos);if(e){let{b:t,u:n}=e,i=n.gExplain.split(".")[0]+".";return m({text:`🧠 خیلی ساده: ${i}
مثال: ${n.gEx[0]?.en} یعنی \xab${n.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},l)}}if(l?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(n)){let e=g(l.level,l.pos);if(e){let{b:t,u:n}=e,i=n.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return m({text:`🧠 ${n.gFa} — توضیح کامل:
${n.gExplain}

همه مثال‌ها:
${i}`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},l)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(n))return m({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(n)&&!(y(n)??f(n))){let e=(0,r.Q)();return m({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(n))return m({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(n))return m({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(n))return m({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(n))return m({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(n))return m({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(n)){let e=$(t.done??{},t.cefr);return m({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},l)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(n))return m({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},l);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(n)){let e=r.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,r.Q)();return m({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(n))return m({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

📖 معنی و تلفظ هر واژه (۹۴۰ واژه)
🧠 گرامر ساده و کامل (۹۰ درس)
🗣️ جمله‌های موقعیتی (رستوران، فرودگاه، دکتر، هتل…)
📚 داستان کوتاه با معنی
📝 آزمون و تمرین (از من آزمون بگیر)
✍️ تصحیح جمله انگلیسی شما
🔤 تلفظ و فونیکس
📅 برنامه روزانه و هفتگی
💡 نکته‌های طلایی (۳۲۹ نکته)
🗺️ نقشه راه صفر تا صد
🎯 تعیین سطح CEFR

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:u},l);if(/^(سلام|hi|hello|درود|hey)/i.test(n))return m({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:u},l);let C=n.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(C){let e=C[1].replace(/[؟?!.]+$/,"").trim(),t=y(e);if(t)return m({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${v(t)}`,speakEn:t.exEn,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let n=(0,x.n)(e);if(n){let t=n.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return m({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${n.titleFa}\xbb 👇`,speakEn:n.lines[0]?.en,link:{href:`/situations#${n.id}`,label:`دیدن \xab${n.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}return m({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},l)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(n)){let e=b.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return m({text:`🗂️ واژه‌نامهٔ موضوعی: ${b.r.length} واژهٔ تازه در ${b.D.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},l)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(n)){let e=(0,x.n)(n)??(0,x.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return m({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(n))return m({text:`✍️ تمرین نوشتن: ${h.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${h.i[0].titleFa}\xbb و \xab${h.i[h.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(n))return m({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(n))return m({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},l);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(n)){let e=0,t=0,n=0;i.f.forEach(l=>l.units.forEach(l=>{e+=l.vocab.length,t+=1,n+=l.questions.length}));let a=x.j.reduce((e,t)=>e+t.lines.length,0);return m({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+b.r.length} واژه (${e} کتاب + ${b.r.length} موضوعی)
• 📖 ${t} درس و داستان
• 📝 ${n} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${s.H.length} جملهٔ کاربردی + ${a} جملهٔ موقعیتی در ${x.j.length} موقعیت
• 🧩 ${o.J.length} اصطلاح • 💡 ${r.v.length} نکته • ✍️ ${h.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},l)}if(n.includes("کلمه روز")||n.includes("کلمه امروز")){let e=F();return m({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:w(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(n)||n.includes("یادم بده")){let e,t=(e=k())[Math.floor(Math.random()*e.length)];return m({text:`🎲 کلمه شانسی: ${t.en} یعنی \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})`,speakEn:t.en,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:t.en})}if(n.includes("مرسی")||n.includes("ممنون")||n.includes("تشکر"))return m({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:u},l);if(n.includes("تلفظ مثال")||"🔊"===n)return m({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:u},l);let M=function(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let n=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),l=n(t[1]),i=n(t[2]);return l&&i?[l,i]:null}(n);if(M){let e=y(M[0]),t=y(M[1]);if(e&&t)return m({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let n=e??t,l=e?M[1]:M[0];if(n)return m({text:`⚖️ \xab${l}\xbb هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی \xab${n.en}\xbb را خوب بلدم:
• ${n.en} یعنی \xab${n.fa}\xbb ${n.emoji}
  مثال: ${n.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:n.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(n)){let e=n.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),l=t?y(t):null;if(l)return m({text:`✍️ با \xab${l.en}\xbb جمله بساز:
الگو: ${l.exEn}
(${l.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:l.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:l.en})}{let e=n.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!l&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(n)){let t=y(e[1]);if(t)return m({text:`✍️ املای \xab${t.en}\xbb:
${p(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:p(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(n)){let e=$(t.done??{},t.cefr);return m({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},l)}if(/سطح من|سطحم/.test(n)){let e=t.cefr;return m({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},l)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(n))return m({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},l);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(n)){let e=(0,r.Q)();return m({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${r.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},l)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(n)){let e=$(t.done??{},t.cefr),n=F();return m({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${n.en} یعنی \xab${n.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(n)){let e=(0,r.Q)(),n=t.name&&"زبان‌آموز"!==t.name?t.name:"عزیزم";return m({text:`🤗 اشکالی ندارد ${n}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},l)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(n))return m({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l);{let e=n.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=y(e[1]);if(t)return m({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(n))return m({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(n)&&/\s/.test(n.trim())&&n.trim().length>=6){var q;let e,t,i,a,r=(q=n.trim(),e=[],i=t=q.replace(/\s+/g," ").trim(),/\bi\b/.test(i)&&(i=i.replace(/\bi\b/g,"I"),e.push("«i» تنها همیشه بزرگ نوشته می‌شود: I")),a=i,(i=i.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==a&&e.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(i)&&(i=i[0].toUpperCase()+i.slice(1),e.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(i)||(i+=".",e.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:i,notes:e,changed:i!==t});return r.changed?m({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${r.text}
${r.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:r.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l):m({text:`🌟 جمله‌ات عالی است: \xab${n.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:n.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(n))return m({text:`🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},l);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(n))return m({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},l);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(n))return m({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/صفت‌ها|adjectives|دنیای صفت/.test(n)||/صفت/.test(n)&&!/تفضیلی|عالی|مقایسه|برترین/.test(n))return m({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},l);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=j(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return m({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(n)){let e=function(){let e=0,t=0;try{let n=(0,a.U)();i.f.forEach(l=>l.units.forEach(i=>i.vocab.forEach(i=>{t++;let a=n[`${l.slug}:${i.en}`];(!a||Date.now()>=a.next)&&e++})))}catch{t=720,e=720}return{due:e,total:t}}(),n=$(t.done??{},t.cefr);return m({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${n.titleFa}\xbb (${n.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},l)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(n)){let e=t.stats??{done:Object.keys(t.done??{}).length,streak:0},n=$(t.done??{},t.cefr);return m({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${n.titleFa}\xbb از ${n.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*n.level+n.pos}`,label:`ادامه \xab${n.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},l)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(n)){let e=i.f[Math.floor(2*Math.random())],t=e.units[Math.floor(Math.random()*e.units.length)],n=t.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),l=t.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return m({text:`🌙 قصه شب: \xab${t.sFaTitle}\xbb
${n}
${l}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:n,link:{href:`/learn/${100*e.level+t.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:t.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(n))return m({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(n))return m({text:`📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},l);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(n)){let e=function(e=5){let t=[];try{let n=(0,a.U)();i.f.forEach(l=>l.units.forEach(i=>i.vocab.forEach(i=>{if(t.length>=e)return;let a=n[`${l.slug}:${i.en}`];a&&(a.box??0)===0&&t.push({en:i.en,fa:i.fa})}))),i.f.forEach(l=>l.units.forEach(i=>i.vocab.forEach(i=>{t.length>=e||n[`${l.slug}:${i.en}`]||t.some(e=>e.en===i.en)||t.push({en:i.en,fa:i.fa})})))}catch{}return t.slice(0,e)}(5);return 0===e.length?m({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},l):m({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(n)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return m({text:`📅 امروز ${t} است!
به انگلیسی: ${n}
حالا بلند بگو: Today is ${n}! 🗣️`,speakEn:`Today is ${n}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},l)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(n)){let e=N[Math.floor(Math.random()*N.length)];return m({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},l)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(n))return m({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(n))return m({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},l);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(n))return m({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},l);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(n))return m({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},l);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(n))return m({text:`📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},l);{let e=n.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),n=function(e){let t=e.toLowerCase().trim();for(let n of I)if(n[0]===t||n[2]===t||n[1].includes(e.trim())||n[3].includes(e.trim()))return n;return null}(t);if(n)return m({text:`🔗 \xab${t}\xbb:
• ${n[0]} یعنی \xab${n[1]}\xbb 🤝
• ${n[2]} یعنی \xab${n[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${n[0]}. ${n[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l);let i=I[Math.floor(Math.random()*I.length)];return m({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${i[0]} یعنی \xab${i[1]}\xbb 🤝
• ${i[2]} یعنی \xab${i[3]}\xbb ⚡`,speakEn:`${i[0]}. ${i[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(n))return m({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},l);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(n))return m({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},l);{let e=n.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,n=e[1].trim(),i=(t=n.toLowerCase().trim(),k().find(e=>e.en.toLowerCase()===t)??null);if(i)return m({text:`✅ آفرین! املای \xab${i.en}\xbb کاملاً درست است!
یعنی \xab${i.fa}\xbb ${i.emoji}
مثال: ${i.exEn}`,speakEn:i.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:i.en});let r=function(e,t=2){let n=e.toLowerCase().trim(),l=null,i=99;for(let e of k()){let t=(0,a.W)(n,e.en.toLowerCase());t<i&&(i=t,l=e)}return i<=t?l:null}(n);return r?m({text:`🔍 نزدیک بود! \xab${n}\xbb غلط است.
✅ درستش: ${r.en} یعنی \xab${r.fa}\xbb
مثال: ${r.exEn}`,speakEn:r.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:r.en}):m({text:`🤔 \xab${n}\xbb را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(n)){let e=y(n)??f(n);if(e)return m({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:w(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(n))return m({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(n))return m({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(n))return m({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},l);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(n))return m({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(n))return m({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(n))return m({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},l);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(n))return m({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},l);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(n))return m({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(n))return m({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/شرطی|conditional|if .* would/.test(n))return m({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مجهول|passive|被動|معلوم/.test(n))return m({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(n))return m({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
۱) 🚀 \xabاز صفر شروع کن\xbb → راهنمای صفر تا صد
۲) 🗺️ \xabنقشه راه\xbb → ۸ مرحله با وضعیت پیشرفت
۳) 📖 \xabکتاب‌ها\xbb → ۹۰ درس با داستان و گرامر
۴) 🃏 \xabفلش‌کارت\xbb → تکرار هوشمند (لایتنر)
۵) 🗣️ \xabجمله‌های کاربردی\xbb → ۶۰ جمله ضروری
۶) 🗂️ \xabواژه‌نامهٔ موضوعی\xbb → ۲۲۰ واژه تازه
۷) 🗣️ \xabجمله‌های موقعیتی\xbb → ۱۶۰ جمله در ۱۶ موقعیت
۸) ✍️ \xabتمرین نوشتن\xbb → تصحیح فوری
۹) 🎧 \xabتمرین شنیداری\xbb → ۳ سرعت و ۳ سطح
۱۰) 🦉 \xabمعلم هوشمند\xbb → من! هر سوالی داری بپرس
۱۱) 📊 \xabپیشرفت\xbb → داشبورد و نمودار
۱۲) 🎯 \xabتعیین سطح\xbb → ۳ دقیقه، سطح CEFR
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},l);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(n))return m({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(n))return m({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},l);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(n))return m({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},l);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(n))return m({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(n))return m({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کогда), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},l);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(n))return m({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},l);if(/خواب|sleep|استراحت|مغز/.test(n))return m({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(n))return m({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},l);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(n))return m({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(n))return m({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);let A=y(n);if(A)return m({text:`📖 ${A.en}
معنی: \xab${A.fa}\xbb
تلفظ: ${A.ph}
مثال: ${A.exEn}
(${A.exFa})
${v(A)}`,speakEn:A.en,link:w(A),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:A.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=j(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return m({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(n.includes("داستان")||n.includes("قصه")){let e,t,l,a,r=(e=E(n),t=-1,l=0,a=0,(i.f.forEach((n,i)=>n.units.forEach((n,r)=>{let s=`${n.sFaTitle} ${n.sEnTitle} ${n.titleFa} ${n.themeFa}`,o=0;for(let t of e)t.length>1&&s.includes(t)&&(o+=2*t.length);o>t&&(t=o,l=i,a=r)})),t<2)?null:{b:i.f[l],u:i.f[l].units[a]});if(r){let e=r.u.storyEn.split(".")[0]+".";return m({text:`📖 \xab${r.u.sFaTitle}\xbb (${r.u.sEnTitle})
${e}
${r.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:e,link:{href:`/learn/${100*r.b.level+r.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:r.b.level,pos:r.u.position})}let s=i.f[Math.floor(Math.random()*i.f.length)],o=s.units[Math.floor(Math.random()*s.units.length)],b=o.storyEn.split(".")[0]+".";return m({text:`📖 بذار یه داستان برات بگویم: \xab${o.sFaTitle}\xbb
${b}
${o.storyFa.split(".")[0]}.`,speakEn:b,link:{href:`/learn/${100*s.level+o.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:s.level,pos:o.position})}let S=function(e){let t=e.replace(/[۰-۹]/g,e=>c[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)),n=null,l=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(l?n=Math.min(5,Math.max(0,parseInt(l[1],10))):/استارتر|starter/i.test(t)&&(n=0),null===n)return null;let i=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return i?{level:n,pos:Math.min(15,Math.max(1,parseInt(i[1],10)))}:null}(n);if(S){let e=g(S.level,S.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(n)){let t=function(e,t,n=5){let l=g(e,t);if(!l)return[];let i=[...l.u.questions.map(e=>({...e,bookFa:l.b.titleFa,unitFa:l.u.titleFa,level:l.b.level,pos:l.u.position}))];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i.slice(0,n)}(e.b.level,e.u.position,5);if(t.length)return{...m({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:t}}return m({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},l)}}if(/اشتباه|غلط/.test(n)&&!/املا|هجی|اسپل/.test(n)){let e=function(e=5){try{if(!window.localStorage)return[];let t=new Set;for(let e=0;e<window.localStorage.length;e++){let n=window.localStorage.key(e)||"";if(n.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(n)||"[]").forEach(e=>{e&&e.qEn&&t.add(e.qEn)})}catch{}}if(!t.size)return[];let n=[];i.f.forEach(e=>e.units.forEach(l=>l.questions.forEach(i=>{t.has(i.qEn)&&n.push({...i,bookFa:e.titleFa,unitFa:l.titleFa,level:e.level,pos:l.position})})));let l=[...n];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,e)}catch{return[]}}(5);return e.length?{...m({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:e}:m({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},l)}let T=f(n);if(T)return m({text:`🔍 منظورت \xab${T.en}\xbb بود؟
معنی: \xab${T.fa}\xbb
تلفظ: ${T.ph}
مثال: ${T.exEn}
(${T.exFa})
${v(T)}`,speakEn:T.en,link:w(T),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:T.en});let P="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";return l?.kind==="word"?P=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:l?.kind==="grammar"?P=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:l?.kind==="story"&&(P=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`),m({text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${P}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...u,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"]},l)}(t,m);e$(X.ctx),ew({role:"tutor",text:X.text,speakEn:X.speakEn,link:X.link}),ea(X.chips),X.speakEn&&(0,U.j)(X.speakEn),X.startQuiz&&X.startQuiz.length&&ev(X.startQuiz)},eN=e=>{if(!er||null!==er.picked||er.fin)return;let t=e===er.list[er.i].answer;t&&(0,U.P)(10,"tutor"),es({...er,picked:e,score:t?er.score+1:er.score})};(0,n.useEffect)(()=>{let e=e=>{let t=e.target;if(t&&("INPUT"===t.tagName||"TEXTAREA"===t.tagName))return;let n=["1","2","3","4"].indexOf(e.key);if(!(n<0)){if(er&&!er.fin&&null===er.picked&&n<er.list[er.i].options.length)return void eN(n);if(eo&&null===eo.picked){let e=eo.steps[eo.i];n<("wq"===e.t?e.options.length:"sq"===e.t||"gq"===e.t?e.q.options.length:0)&&eE(n)}}};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)});let eI=er&&!er.fin?er.list[er.i]:null;return(0,t.jsxs)("div",{className:"max-w-3xl mx-auto px-4 py-6",children:[(0,t.jsxs)("div",{className:"rounded-[2rem] overflow-hidden border shadow-xl bg-white",children:[(0,t.jsxs)("div",{className:"btn-magic text-white px-6 py-4 flex items-center gap-3",children:[(0,t.jsx)("span",{className:"text-4xl anim-wiggle inline-block",children:"🦉"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"font-black text-lg",children:"استاد هوهو — معلم هوشمند تو"}),(0,t.jsxs)("div",{className:"text-[11px] text-white/75 font-bold",children:[(0,z.P)(z.c.words)," واژه • ",(0,z.P)(z.c.lessons)," درس • ",(0,z.P)(z.c.tenses)," زمان • ",(0,z.P)(z.c.phrasalAll)," فعل عبارتی • ",(0,z.P)(z.c.collocations)," هم‌نشینی • ",(0,z.P)(z.c.prepositions)," حرف اضافه • تصحیح جمله ✍️"]})]}),(0,t.jsx)("span",{className:"mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full",children:"● آنلاین"})]}),(0,t.jsxs)("div",{className:"h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute",children:[e.map((e,n)=>(0,t.jsxs)("div",{className:`flex ${"user"===e.role?"justify-start flex-row-reverse":"justify-start"}`,children:[(0,t.jsx)("span",{className:"text-2xl ml-2 shrink-0",children:"user"===e.role?"🧒":"🦉"}),(0,t.jsxs)("div",{className:`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${"user"===e.role?"btn-magic text-white":"bg-white border"}`,children:[(0,t.jsx)("div",{className:"font-bold",children:e.text}),(0,t.jsxs)("div",{className:"mt-1.5 flex gap-1.5 flex-wrap",children:[e.speakEn&&(0,t.jsx)("button",{onClick:()=>(0,U.j)(e.speakEn),className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-indigo-50 text-indigo-700"}`,children:"🔊 تلفظ"}),e.link&&(0,t.jsx)(l.default,{href:e.link.href,className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-amber-100 text-amber-800"}`,children:e.link.label})]})]})]},n)),eI&&(0,t.jsxs)("div",{className:"bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["سوال ",er.i+1," از ",er.list.length," • ",eI.bookFa]}),(0,t.jsxs)("span",{children:["⭐ ",er.score]})]}),(0,t.jsx)("div",{className:"mt-1 font-black text-sm",children:eI.qFa}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:eI.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:eI.options.map((e,n)=>{let l=null!==er.picked,i=l&&n===eI.answer,a=er.picked===n&&n!==eI.answer;return(0,t.jsxs)("button",{onClick:()=>eN(n),disabled:l,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${i?"border-emerald-400 bg-emerald-50":a?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[G[n],"."]})," ",e]},n)})}),null!==er.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",eI.explainFa," ",(0,t.jsxs)("span",{className:"text-slate-400",children:["(",eI.unitFa,")"]})]}),(0,t.jsx)("button",{onClick:()=>{er&&(er.i+1>=er.list.length?(es({...er,fin:!0}),(0,U.P)(30,"tutor"),ew({role:"tutor",text:`🏁 آزمون تمام شد! نمره‌ات: ${er.score} از ${er.list.length}
${er.score>=4?"فوق‌العاده‌ای ستاره من! 🌟":er.score>=2?"خوب بود! یه کم مرور و دوباره! 💪":"اشکالی ندارد! با هم مرور می‌کنیم 📚"}`}),ea(["دوباره آزمون بگیر 📝","یه کلمه یادم بده 🎲","یه داستان بگو 📖"])):es({...er,i:er.i+1,picked:null}))},className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:er.i+1>=er.list.length?"🏁 پایان":"بعدی ←"})]})]}),er?.fin&&(0,t.jsx)("div",{className:"flex justify-center",children:(0,t.jsx)(X.f,{text:`🦉 استاد هوهو از من آزمون گرفت: ${er.score} از ${er.list.length} 🏆`})}),eo&&(0,t.jsx)(et,{lesson:eo,onPick:eE,onNext:()=>{if(!eo)return;let e=eo.steps[eo.i];if(("wq"===e.t||"sq"===e.t||"gq"===e.t)&&null===eo.picked)return;if(eo.i+1>=eo.steps.length){(0,U.P)(40,"tutor");let e=g(eo.pick.level,eo.pick.pos);ew({role:"tutor",text:`🎉 آفرین! تدریس \xab${eo.pick.titleFa}\xbb تمام شد!
نمره تمرین‌ها: ${eo.score} ✅
حالا برو درس کامل را بخوان و آزمون بده تا تثبیت شود!`,link:e?{href:`/learn/${100*eo.pick.level+eo.pick.pos}`,label:"رفتن به درس کامل 📖"}:void 0}),ea(["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه داستان بگو 📖"]),eb(null);return}let t=eo.i+1;eb({...eo,i:t,picked:null});let n=eo.steps[t];"word"===n.t&&(0,U.j)(n.en),"story"===n.t&&(0,U.j)(n.text)},onSpeak:U.j}),ex&&(0,t.jsxs)("div",{className:"bg-white border-2 border-teal-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"text-[11px] font-black text-slate-500",children:["🎧 دیکته • ",ex.src]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("button",{onClick:()=>(0,U.j)(ex.en),className:"flex-1 py-2.5 rounded-2xl bg-teal-500 text-white font-black text-sm",children:"🔊 گوش بده"}),(0,t.jsx)("button",{onClick:ey,className:"px-4 py-2.5 rounded-2xl bg-slate-100 font-black text-sm",children:"🔀 جمله جدید"})]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("input",{value:ec,onChange:e=>ef(e.target.value),onKeyDown:e=>"Enter"===e.key&&ej(),placeholder:"...هرچه شنیدی بنویس",dir:"ltr",style:{textAlign:"left"},className:"flex-1 min-w-0 px-4 py-2.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm font-en"}),(0,t.jsx)("button",{onClick:ej,className:"px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"✓"})]}),null!==eu&&(0,t.jsx)("div",{className:`mt-2 text-[13px] rounded-xl p-2.5 font-bold ${eu?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-600"}`,children:eu?"🌟 دقیق بود! +۲۰ XP":(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"💪 درستش: "}),(0,t.jsx)("span",{className:"font-en",dir:"ltr",children:ex.en})]})})]}),(0,t.jsx)("div",{ref:ek})]}),(0,t.jsxs)("div",{className:"p-3 border-t bg-white",children:[(0,t.jsx)("div",{className:"flex gap-1.5 overflow-x-auto scrollbar-cute pb-2",children:ei.map(e=>(0,t.jsx)("button",{onClick:()=>eF(e),className:"whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100",children:e},e))}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("input",{value:en,onChange:e=>el(e.target.value),onKeyDown:e=>"Enter"===e.key&&eF(en),placeholder:"...از استاد بپرس (مثل: apple یعنی چی؟)",className:"flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm"}),(0,t.jsx)("button",{onClick:()=>eF(en),className:"px-5 py-3 rounded-2xl btn-magic text-white font-black",children:"➤"})]})]})]}),(0,t.jsx)("p",{className:"text-center text-[11px] text-slate-400 font-bold mt-3",children:"استاد هوهو همه مطالب ۶ کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨"})]})}],85301)}]);