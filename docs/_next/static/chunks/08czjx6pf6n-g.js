(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,85301,e=>{"use strict";var t=e.i(43476),l=e.i(71645),n=e.i(22016),a=e.i(50322),i=e.i(30422),r=e.i(84398),s=e.i(42589),o=e.i(69104),b=e.i(48195),h=e.i(44169),x=e.i(46330);let c={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function f(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let l=k(),n=null;for(let e of t)if(!(e.length<3))for(let t of l){let l=t.en.toLowerCase();if(Math.abs(l.length-e.length)>2)continue;let a=(0,i.W)(e,l),r=l.length>5?2:1;a>0&&a<=r&&(!n||a<n.d)&&(n={w:t,d:a})}return n?n.w:null}let u=["📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🗣️ تو رستوران چی بگم؟","🗂️ واژه‌های موضوعی","📅 برنامه امروز","📅 برنامه هفتگی","دیکته بگیر 🎧","🚀 از صفر شروع کن","🔤 تلفظ را یادم بده","📖 خواندن را تقویت کن","🧠 حافظه را تقویت کن","📱 راهنمای اپ","❓ سوال پرسیدن","🧠 کمک می‌توانی چه کاری؟"];function p(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function d(e,t=4){for(let l of a.f)for(let n of l.units)if(n.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return n.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,t).map(e=>({en:e.en,fa:e.fa}));return[]}function $(e,t){if(0===Object.keys(e).length&&t){let e="B1"===t?5:"A2+"===t?4:"A2"===t?3:"A1+"===t?2:+("A1"===t),l=a.f.find(t=>t.level===e)??a.f[0],n=l.units[0];return{slug:l.slug,level:l.level,pos:n.position,titleFa:n.titleFa,titleEn:n.titleEn,bookFa:l.titleFa,review:!1}}for(let t of a.f)for(let l of t.units)if(!e[String(100*t.level+l.position)])return{slug:t.slug,level:t.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:t.titleFa,review:!1};let l=a.f[0],n=l.units[0];return{slug:l.slug,level:l.level,pos:n.position,titleFa:n.titleFa,titleEn:n.titleEn,bookFa:l.titleFa,review:!0}}function m(e,t){for(let l of a.f){if(l.level!==e)continue;let n=l.units.find(e=>e.position===t);if(n)return{b:l,u:n}}return null}let g={پایه:0,متوسط:3,پیشرفته:5};function k(){let e=[];return a.f.forEach(t=>t.units.forEach(l=>l.vocab.forEach(n=>e.push({...n,bookFa:t.titleFa,unitFa:l.titleFa,slug:t.slug,level:t.level,pos:l.position})))),b.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:g[t.level]??2,pos:0})),e}function w(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function v(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function E(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function y(e){let t=k(),l=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(l.sort((e,t)=>t.length-e.length),l)){let l=t.find(t=>t.en.toLowerCase()===e);if(l)return l}for(let e of l){let l=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(l)return l}let n=E(e),a=null,i=0;for(let e of t){let t=0;for(let l of n)e.fa.includes(l)&&l.length>1&&(t+=l.length);t>i&&(i=t,a=e)}return i>=2?a:null}function j(e){let t=[...E(e),...e.toLowerCase().match(/[a-z']+/g)||[]],l=-1,n=0,i=0;if(a.f.forEach((e,a)=>e.units.forEach((e,r)=>{let s=0;for(let l of t){let t=l.toLowerCase();!(l.length<=2)&&(e.gFa.toLowerCase().includes(t)||e.gEn.toLowerCase().includes(t)?s+=4*l.length:e.titleFa.includes(l)?s+=2*l.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(t)&&(s+=l.length))}s>l&&(l=s,n=a,i=r)})),l<3)return null;let r=a.f[n],s=r.units[i];return{b:r,u:s}}function F(){return(0,i.T)(k(),1,(0,i.N)()+"-tutor")[0]}let N=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}],I=[["big","بزرگ","small","کوچک"],["hot","داغ","cold","سرد"],["fast","سریع","slow","آهسته"],["happy","خوشحال","sad","ناراحت"],["up","بالا","down","پایین"],["open","باز","close","بسته"],["day","روز","night","شب"],["good","خوب","bad","بد"],["new","نو","old","قدیمی"],["tall","بلند","short","کوتاه"],["clean","تمیز","dirty","کثیف"],["loud","بلند","quiet","آرام"],["hungry","گرسنه","full","سیر"],["wet","خیس","dry","خشک"],["first","اول","last","آخر"],["light","روشن","dark","تاریک"]];var C=e.i(78783),M=e.i(52019),q=e.i(42985),A=e.i(962),S=e.i(1824),T=e.i(65161),P=e.i(73256),L=e.i(73197),z=e.i(93739),W=e.i(21178);let O=(e,t)=>({...e,ctx:t??null});function B(){let e=0;return a.f.forEach(t=>{e+=t.units.length}),e}function R(e,t){let l=[...e];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,t)}function H(e,t){return O({text:`🧩 ${e.en} = ${e.fa}${e.meaning?`
${e.meaning}`:""}

مثال: ${e.exEn}
${e.exFa}${e.level?`

سطح: ${e.level}`:""}`,speakEn:e.en,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},t)}function _(e){let t=[...e];for(let e=t.length-1;e>0;e--){let l=Math.floor(Math.random()*(e+1));[t[e],t[l]]=[t[l],t[e]]}return t}let D=(e,t)=>_(e).slice(0,t),J=(e,t,l,n,a,i,r)=>({qEn:e,qFa:t,options:l,answer:n,explainFa:a,bookFa:i,unitFa:r,level:0,pos:0});var Q=e.i(29481),V=e.i(75644);let K=["۱","۲","۳","۴"],Z=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),U=e=>e[Math.floor(Math.random()*e.length)];function X({lesson:e,onPick:l,onNext:n,onSpeak:a}){let i=e.steps[e.i],r=e.steps.length,s=Math.round((e.i+1)/r*100),o="sq"===i.t||"gq"===i.t?i.q:"wq"===i.t?{qEn:`What does "${i.en}" mean?`,qFa:`\xab${i.en}\xbb یعنی چی؟`,options:i.options,answer:i.answer,explainFa:`${i.en} یعنی ${i.fa}.`,bookFa:"",unitFa:""}:null;return(0,t.jsxs)("div",{className:"bg-white border-2 border-amber-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["📖 تدریس: ",e.pick.titleFa," • قدم ",e.i+1," از ",r]}),(0,t.jsxs)("span",{children:["⭐ ",e.score]})]}),(0,t.jsx)("div",{className:"mt-1.5 h-2 bg-amber-50 rounded-full overflow-hidden",children:(0,t.jsx)("div",{className:"h-full bg-gradient-to-l from-amber-400 to-orange-500",style:{width:`${s}%`}})}),"word"===i.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:i.emoji}),(0,t.jsx)("div",{className:"font-en font-black text-2xl mt-1",children:i.en}),(0,t.jsx)("div",{className:"font-en text-[11px] text-slate-400",children:i.ph}),(0,t.jsx)("div",{className:"font-black text-lg mt-1",children:i.fa}),(0,t.jsxs)("div",{className:"font-en text-xs text-slate-500 mt-1",dir:"ltr",children:["“",i.exEn,"”"]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>a(i.en),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 بشنو و تکرار کن"}),(0,t.jsx)("button",{onClick:n,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"story"===i.t&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsx)("div",{className:"font-black text-sm",children:"📖 گوش بده استاد می‌خواند:"}),(0,t.jsx)("div",{className:"font-en text-sm leading-7 mt-1 bg-slate-50 rounded-xl p-2",dir:"ltr",style:{textAlign:"left"},children:i.text}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>a(i.text),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 پخش"}),(0,t.jsx)("button",{onClick:n,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"gram"===i.t&&(0,t.jsx)(Y,{pick:e.pick,onNext:n,onSpeak:a}),o&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["❓ ","wq"===i.t?"یعنی چی؟":"sq"===i.t?"سوال داستان:":"سوال گرامر:"]}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:o.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:o.options.map((n,a)=>{let i=null!==e.picked,r=i&&a===o.answer,s=e.picked===a&&a!==o.answer;return(0,t.jsxs)("button",{onClick:()=>l(a),disabled:i,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${r?"border-emerald-400 bg-emerald-50":s?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[K[a],"."]})," ",n]},a)})}),null!==e.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",o.explainFa]}),(0,t.jsx)("button",{onClick:n,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"بعدی ←"})]})]}),"done"===i.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:"🎉"}),(0,t.jsxs)("div",{className:"font-black mt-1",children:["تدریس تمام شد! نمره تمرین‌ها: ",e.score]}),(0,t.jsx)("button",{onClick:n,className:"mt-2 px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"🏁 پایان + ۴۰ XP"})]})]})}function Y({pick:e,onNext:l,onSpeak:n}){let a=m(e.level,e.pos);if(!a)return null;let i=a.u;return(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["🧠 گرامر: ",i.gFa," ",(0,t.jsx)("span",{className:"font-en text-[11px] text-slate-400",children:i.gEn})]}),(0,t.jsx)("p",{className:"text-[13px] text-slate-600 leading-7 mt-1",children:i.gExplain}),(0,t.jsx)("div",{className:"mt-1 space-y-1",children:i.gEx.slice(0,2).map((e,l)=>(0,t.jsxs)("button",{onClick:()=>n(e.en),className:"w-full text-right bg-violet-50 border border-violet-100 rounded-xl px-3 py-1.5 text-[12px]",children:[(0,t.jsx)("span",{className:"font-en font-bold",dir:"ltr",children:e.en})," ",(0,t.jsxs)("span",{className:"text-slate-500",children:["• ",e.fa," 🔊"]})]},l))}),(0,t.jsx)("button",{onClick:l,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"فهمیدم ←"})]})}e.s(["default",0,function(){let[e,g]=(0,l.useState)([]),[Y,G]=(0,l.useState)(""),[ee,et]=(0,l.useState)([...u,"🧭 مسیر صفر تا صد","📅 چالش ۳۰ روزه","🧩 فعل عبارتی","🔀 فرق کلمات","🚫 اشتباه رایج"]),[el,en]=(0,l.useState)(null),[ea,ei]=(0,l.useState)(null),[er,es]=(0,l.useState)(null),[eo,eb]=(0,l.useState)(""),[eh,ex]=(0,l.useState)(null),[ec,ef]=(0,l.useState)(null),[eu,ep]=(0,l.useState)(""),ed=(0,l.useRef)(null);(0,l.useEffect)(()=>{let e,t="";try{let e=(0,Q.F)();e.name&&"زبان‌آموز"!==e.name&&(t=` ${e.name}`)}catch{}g([{role:"tutor",text:`${(e=new Date().getHours())>=5&&e<12?"صبح بخیر":e>=12&&e<17?"ظهر بخیر":e>=17&&e<20?"عصر بخیر":"شب بخیر"}${t}! 🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو که ${(0,W.P)(W.c.lessons)} درس، ${(0,W.P)(W.c.words)} واژه، ${(0,W.P)(W.c.tenses)} زمان، ${(0,W.P)(W.c.phrasalAll)} فعل عبارتی، ${(0,W.P)(W.c.confusingPairs)} جفت کلمهٔ گیج‌کننده، ${(0,W.P)(W.c.mistakes)} اشتباه رایج و ${(0,W.P)(C.u.length)} نکتهٔ یکتا را بلدم!
می‌توانم از صفر شروع کنم، تلفظ را یاد بدهم، معنی هر فعل عبارتی را بگویم، خودت را معرفی کنی، یا آزمون بگیرم. بپرس، می‌خواهی چه چیزی یاد بگیری؟`}]),fetch("/api/achievements").then(e=>e.json()).then(e=>{e?.placed?.cefr&&ep(e.placed.cefr)}).catch(()=>{});try{let e=localStorage.getItem("lf_tutor_chat");if(e){let t=JSON.parse(e);Array.isArray(t)&&t.length>0&&g(t.slice(-30))}}catch{}},[]),(0,l.useEffect)(()=>{ed.current?.scrollIntoView({behavior:"smooth"})},[e,el,ea]),(0,l.useEffect)(()=>{try{e.length>0&&localStorage.setItem("lf_tutor_chat",JSON.stringify(e.slice(-30)))}catch{}},[e]);let e$=e=>g(t=>[...t,e]),em=(e,t)=>{en({list:e??function(e=5){let t=[];a.f.forEach(e=>e.units.forEach(l=>l.questions.forEach(n=>t.push({...n,bookFa:e.titleFa,unitFa:l.titleFa,level:e.level,pos:l.position}))));let l=[...t];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,e)}(5),i:0,picked:null,score:0,fin:!1}),e$({role:"tutor",text:t??"باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!"})},eg=e=>{if(!ea||null!==ea.picked)return;let t=ea.steps[ea.i],l="wq"===t.t?t.answer:"sq"===t.t||"gq"===t.t?t.q.answer:-1;l<0||(e===l?((0,Q.P)(5,"tutor"),ei({...ea,picked:e,score:ea.score+1,checks:ea.checks+1})):ei({...ea,picked:e}))},ek=()=>{let e=U(a.f),t=U(e.units),l=t.storyEn.split(/(?<=[.!?])\s+/).map(e=>e.trim()).filter(e=>e.length>=12&&e.length<=110)[0]??t.storyEn.split(".")[0]+".";es({en:l,src:`${e.titleFa} • ${t.titleFa}`}),eb(""),ex(null),e$({role:"tutor",text:`🎧 دیکته! خوب گوش بده و جمله را بنویس:`,speakEn:l}),(0,Q.j)(l)},ew=()=>{if(!er||!eo.trim())return;let e=Z(eo)===Z(er.en);ex(e),e&&(0,Q.P)(20,"tutor")},ev=e=>{let t=e.trim();if(!t)return;if(e$({role:"user",text:t}),G(""),/دیکته|املا بگیر|گوش بده و بنویس/.test(t))return void ek();if(/تدریس|قدم.?به.?قدم|درس بده/.test(t))return void(()=>{let e=$((0,Q.D)(),eu),t=m(e.level,e.pos);if(!t)return;let{b:l,u:n}=t,a=n.vocab.slice(0,4),i=[];a.forEach(e=>i.push({t:"word",en:e.en,fa:e.fa,ph:e.ph,exEn:e.exEn,emoji:e.emoji})),(0,Q.Z)([...a]).slice(0,2).forEach(e=>{let t=(0,Q.Z)([e.fa,...(0,Q.Z)(n.vocab.filter(t=>t.en!==e.en)).slice(0,3).map(e=>e.fa)]);i.push({t:"wq",en:e.en,fa:e.fa,options:t,answer:t.indexOf(e.fa)})}),i.push({t:"story",text:n.storyEn.split(".").slice(0,2).join(". ").trim()+"."});let r=n.questions.find(e=>"reading"===e.kind)??n.questions[0];i.push({t:"sq",q:{...r,bookFa:l.titleFa,unitFa:n.titleFa,level:l.level,pos:n.position}}),i.push({t:"gram"});let s=n.questions.find(e=>"grammar"===e.kind)??n.questions[1]??n.questions[0];i.push({t:"gq",q:{...s,bookFa:l.titleFa,unitFa:n.titleFa,level:l.level,pos:n.position}}),i.push({t:"done"}),ei({pick:e,steps:i,i:0,picked:null,score:0,checks:0}),e$({role:"tutor",text:`📖 باشه! قدم‌به‌قدم درس \xab${e.titleFa}\xbb (${e.bookFa}) را با هم می‌خوانیم:${e.review?"\n(مرور دوباره برای قوی‌تر شدن! 💪)":""}
قدم ۱ از ${i.length}: واژه‌ها! خوب گوش بده و تکرار کن 🗣️`,speakEn:a[0]?.en}),a[0]&&(0,Q.j)(a[0].en)})();if(/آزمون متضاد|تست متضاد|کوییز متضاد|متضاد.*آزمون/.test(t))return void em(function(e=5){let t=[...I];for(let e=t.length-1;e>0;e--){let l=Math.floor(Math.random()*(e+1));[t[e],t[l]]=[t[l],t[e]]}return t.slice(0,e).map(e=>{let t=I.filter(t=>t[3]!==e[3]).map(e=>e[3]);for(let e=t.length-1;e>0;e--){let l=Math.floor(Math.random()*(e+1));[t[e],t[l]]=[t[l],t[e]]}let l=[e[3],...t.slice(0,3)];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return{qEn:`What is the opposite of "${e[0]}"?`,qFa:`متضاد \xab${e[0]}\xbb چیست؟`,options:l,answer:l.indexOf(e[3]),explainFa:`${e[0]} یعنی ${e[1]} و متضادش ${e[2]} یعنی ${e[3]}.`,bookFa:"معلم هوشمند",unitFa:"متضادها",level:0,pos:0}})}(5),"باشه! 🎯 ۵ سوال متضاد می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!");if(/آزمون (?:فعل|افعال) عبارتی|تست (?:فعل|افعال) عبارتی|کوییز (?:فعل|افعال) عبارتی/.test(t))return void em(function(e=5){return D(S.x,e).map(e=>{let t=D(S.x.filter(t=>t.en!==e.en&&t.fa!==e.fa),3).map(e=>e.fa),l=_([e.fa,...t]);return J(`What does "${e.en}" mean?`,`\xab${e.en}\xbb یعنی چه؟`,l,l.indexOf(e.fa),`${e.en} = ${e.fa} (${e.meaning}) — مثال: ${e.exEn}`,"فعل‌های عبارتی 🧩",e.level)})}(5),"باشه! 🧩 ۵ سوال فعل عبارتی می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!");if(/آزمون (?:کلمات|واژه.?های) (?:اشتباه|گیج.?کننده)|آزمون فرق|تست فرق کلمات|کوییز کلمات/.test(t))return void em(function(e=5){return D(T.N,e).map(e=>{let t=.5>Math.random(),l=t?e.a:e.b;t?e.b:e.a;let n=l.exEn.replace(RegExp(`\\b${l.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),"___"),a=_([e.a.w,e.b.w]);return J(n.includes("___")?n:`${e.a.w} or ${e.b.w}: ___`,"کدام کلمه در جای خالی درست است؟",a,a.indexOf(l.w),`${e.a.w} = ${e.a.fa} • ${e.b.w} = ${e.b.fa} — ${e.tip}`,"کلمات گیج‌کننده 🔀",e.level)})}(5),"باشه! 🔀 ۵ سوال کلمات گیج‌کننده می‌پرسم. کلمهٔ درست را انتخاب کن!");if(/آزمون زمان|تست زمان|کوییز زمان|آزمون ۱۲ زمان|آزمون 12 زمان/.test(t))return void em(function(e=5){return D(P.t,e).map(e=>J(e.q,"زمان درست را انتخاب کن:",e.options,e.answer,e.explain,"۱۲ زمان 🕰️","زمان‌ها"))}(5),"باشه! 🕰️ ۵ سوال زمان‌ها می‌پرسم. زمان درست را انتخاب کن!");if(/آزمون (?:افعال )?بی.?قاعده|تست (?:افعال )?بی.?قاعده|کوییز افعال/.test(t))return void em(function(e=5){return D(L.B,e).map(e=>{let t=.5>Math.random(),l=t?e.p:e.pp,n=D(L.B.filter(n=>n.b!==e.b&&(t?n.p:n.pp)!==l),3).map(e=>t?e.p:e.pp),a=_([l,...n]);return J(t?`Past simple of "${e.b}"?`:`Past participle (V3) of "${e.b}"?`,t?`شکل دوم (گذشتهٔ سادهٔ) \xab${e.b}\xbb چیست؟`:`شکل سوم \xab${e.b}\xbb چیست؟`,a,a.indexOf(l),`${e.b} – ${e.p} – ${e.pp} (${e.fa})`,"افعال بی‌قاعده 📕",e.pattern)})}(5),"باشه! 📕 ۵ سوال فعل بی‌قاعده می‌پرسم. شکل درست را انتخاب کن!");if(/آزمون اشتباه|تست اشتباه|آزمون غلط|کوییز اشتباه/.test(t))return void em(function(e=5){return D(z.g,e).map(e=>{let t=D(z.g.filter(t=>t.right!==e.right&&t.wrong!==e.wrong),3).map(e=>e.wrong),l=_([e.right,...t]);return J("Which sentence is correct?","کدام جمله درست است؟",l,l.indexOf(e.right),`❌ ${e.wrong} → ✅ ${e.right} — ${e.fa}`,"اشتباه‌های رایج 🚫",e.cat)})}(5),"باشه! 🚫 ۵ سوال از اشتباه‌های رایج می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون|تست|کوییز|امتحان|از من (?:یک )?سوال بپرس/.test(t)){let e=function(e,t=5){let l=[{re:/سخت|پیشرفته|سطح (۴|4|۵|5)|B1|A2\+/,levels:[4,5],label:"سخت (سطح ۴ و ۵)"},{re:/متوسط|سطح (۲|2|۳|3)|A1|A2/,levels:[2,3],label:"متوسط (سطح ۲ و ۳)"},{re:/آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/,levels:[0,1],label:"آسان (استارتر و سطح ۱)"}].find(t=>t.re.test(e));if(!l)return null;let n=[];a.f.forEach(e=>{l.levels.includes(e.level)&&e.units.forEach(t=>t.questions.forEach(l=>n.push({...l,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})))});let i=[...n];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return{list:i.slice(0,t),label:l.label}}(t);return e?void em(e.list,`باشه! 🎯 ۵ سوال ${e.label} می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!`):void em()}let l=(0,Q.D)(),n=(0,Q.F)(),g={done:l,cefr:eu,ctx:ec,name:n.name,stats:{done:Object.keys(l).length,streak:n.streak||0}},V=function(e,t={}){let l=e.trim(),n=t.ctx??null;if(!l)return null;if(/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(l))return O({text:`👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,link:{href:"/parents",label:"راهنمای کامل والدین 👪"},chips:["👶 نکته‌های کودکان","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},n);if(/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(l))return O({text:`🗣️ کتابچهٔ جمله‌های کاربردی: ${s.H.length+A.K.length} جملهٔ ضروری در ${s.Y.length+A.e.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},n);if(/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(l)&&!/والدین|والد|کودک|بچه|فرزند/.test(l)){let e,t=h.j.reduce((e,t)=>e+t.lines.length,0),l=0;return a.f.forEach(e=>e.units.forEach(e=>{l+=e.questions.length})),O({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${(e=b.r.length,a.f.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length})),e)} واژه)
📚 ${B()} درس و داستان • ${l} تست
🧠 گرامر: ${B()} درس کتاب + ${M.q.length} برگهٔ تکمیلی + ${P.V.length} زمان با فرمول و مثال
🧩 ${S.x.length} فعل عبارتی + ${o.J.length} اصطلاح • 🔀 ${W.c.confusingPairs} جفت کلمهٔ گیج‌کننده
🚫 ${z.g.length} اشتباه رایج • 📕 ${L.B.length} فعل بی‌قاعده
🗣️ ${s.H.length+A.K.length} جملهٔ کاربردی • ${t} جملهٔ موقعیتی در ${h.j.length} موقعیت
✍️ ${x.i.length} موضوع نوشتن • 💡 ${C.u.length} نکتهٔ یکتای یادگیری در ${C.t.length} دسته
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه

📱 راهنمای سریع اپ: \xabاز صفر شروع کن\xbb → beginner • \xabمسیر صفر تا صد\xbb → journey • \xabبرنامه امروز\xbb → برنامهٔ روز • \xabاز من آزمون بگیر\xbb → آزمون • \xabتدریس قدم‌به‌قدم\xbb → درس تعاملی • \xabنقش‌بازی\xbb → تمرین مکالمه

فقط بپرس! مثلاً: \xabمعنی get over\xbb، \xabفرق affect و effect\xbb، \xabحال کامل استمراری\xbb، \xabگذشتهٔ go\xbb، \xabفرق a و an\xbb`,link:{href:"/journey",label:"مسیر کامل صفر تا صد 🧭"},chips:["🧩 فعل عبارتی","🔀 فرق کلمات","🕰️ ۱۲ زمان","💡 یه نکته بگو"]},n)}let i=/فرق|تفاوت|difference/i.test(l),r=(0,T.K)(l);if(r)return O({text:`🔀 ${r.a.w} یا ${r.b.w}؟

• ${r.a.w} = ${r.a.fa}
  ${r.a.exEn}
  ${r.a.exFa}
• ${r.b.w} = ${r.b.fa}
  ${r.b.exEn}
  ${r.b.exFa}

💡 ${r.tip}`,speakEn:r.a.exEn,link:{href:"/confusing-words",label:"همهٔ کلمات گیج‌کننده 🔀"},chips:["🔀 فرق کلمات","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},n);if(i){let e=(0,P.Q)(l);if(e.length>=2){let t=e.map(e=>`${e.emoji} ${e.fa} (${e.en}):
  فرمول: ${e.formula.pos}
  کاربرد: ${e.use[0]}
  کلیدواژه: ${e.keys.slice(0,3).join(" • ")}
  مثال: ${e.examples[0].en}`).join("\n");return O({text:`⚖️ فرق این دو زمان:
${t}

💡 ساده‌ترین راه تشخیص: به کلیدواژه‌ها و \xabنتیجه یا مدت\xbb نگاه کن.`,speakEn:e[0].examples[0].en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},n)}let t=(0,L.I)(l);if(t){let e=[...new Set([t.b,...t.p.split("/"),...t.pp.split("/")])],a=l.toLowerCase();if(e.filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(a)).length>=2)return O({text:`📕 ${t.b} – ${t.p} – ${t.pp} (${t.fa})

• شکل اول (${t.b}) برای حال ساده: I ${t.b}…
• شکل دوم (${t.p}) برای گذشتهٔ ساده: I ${t.p}…
• شکل سوم (${t.pp}) برای حال کامل و مجهول: I have ${t.pp}…`,speakEn:`${t.b}. ${t.p}. ${t.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},n)}let a=(l.toLowerCase().match(/[a-z]+/g)??[]).filter(e=>e.length>1);if(a.length>=2){let e=z.g.filter(e=>{let t=`${e.wrong} ${e.right} ${e.fa} ${e.tip}`;return a.every(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(t.toLowerCase()))}).slice(0,2);if(e.length)return O({text:`⚖️ ${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}
💡 ${e.tip}`).join("\n\n")}`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["🚫 اشتباه رایج","🔀 فرق کلمات","از من آزمون بگیر 📝"]},n)}let i=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return[];let l=[];for(let e of S.x)RegExp(`(^| )${e.en}( |$)`).test(t)&&l.push(e);for(let e of o.J)"فعل عبارتی"===e.kind&&RegExp(`(^| )${e.en.toLowerCase()}( |$)`).test(t)&&l.push({en:e.en,fa:e.fa,exEn:e.exEn,exFa:e.exFa,level:e.level});return l}(l);if(i.length>=2){let e=i.slice(0,3).map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n");return O({text:`⚖️ فرق این فعل‌های عبارتی:
${e}`,speakEn:i[0].exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},n)}if(1===i.length)return H(i[0],n)}else{let e=(0,S.m)(l);if(e)return H(e,n);if(/فعل.?های? عبارتی|افعال عبارتی|phrasal|فعل عبارتی/i.test(l)){let e=(0,S.H)(l);if(e){let t=S.x.filter(t=>t.base===e.base),l=t.slice(0,8);return O({text:`🧩 فعل‌های عبارتی با \xab${e.base}\xbb (${t.length} مورد):
${l.map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}

در کل ${W.c.phrasalAll} فعل عبارتی داری (شامل ${W.c.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها).`,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","🔀 فرق کلمات"]},n)}let t=R(S.x,5);return O({text:`🧩 ${S.x.length} فعل عبارتی پرکاربرد (به‌علاوهٔ ${W.c.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

مثلاً بپرس: \xabمعنی get over چیه؟\xbb یا \xabفعل‌های عبارتی با take\xbb.`,link:{href:"/phrasal-verbs",label:"باز کردن فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},n)}if(/معنی|یعنی|چیه|چیست|ترجمه|what does|mean/i.test(l)){let e=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return;let l=o.J.find(e=>"فعل عبارتی"===e.kind&&t.includes(e.en.toLowerCase()));return l?{en:l.en,fa:l.fa,literal:l.literal,exEn:l.exEn,exFa:l.exFa,level:l.level}:void 0}(l);if(e)return O({text:`🧩 ${e.en} = ${e.fa}${e.literal?`
${e.literal}`:""}

مثال: ${e.exEn}
${e.exFa}`,speakEn:e.en,link:{href:"/idioms",label:"اصطلاح‌ها و فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},n)}if(/۱۲ زمان|12 زمان|زمان.?های? انگلیسی|چند زمان|tenses|زمان.?ها را/.test(l)){let e=P.V.map(e=>`${e.emoji} ${e.fa} (${e.level}) — ${e.formula.pos}`).join("\n");return O({text:`🕰️ ${P.V.length} زمان انگلیسی با فرمول، مثال و اشتباه رایج:
${e}

با ۴ زمان اول ۸۰٪ مکالمهٔ روزمره را می‌زنی؛ بقیه را کم‌کم اضافه کن.`,link:{href:"/tenses",label:"دیدن ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","📕 افعال بی‌قاعده"]},n)}let t=(0,P.Y)(l);if(t){let e;return e=t.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n"),O({text:`${t.emoji} ${t.fa} (${t.en}) — سطح ${t.level}
✅ مثبت: ${t.formula.pos}
❌ منفی: ${t.formula.neg}
❓ سؤال: ${t.formula.q}

🎯 کاربرد:
${t.use.map(e=>`• ${e}`).join("\n")}

🔑 کلیدواژه‌ها: ${t.keys.join(" • ")}

مثال‌ها:
${e}

🚫 اشتباه رایج: ${t.mistake}
💡 ${t.tip}`,speakEn:t.examples[0]?.en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},n)}if(/(?:گذشتهٔ?|شکل (?:دوم|سوم)|قسمت (?:دوم|سوم)|صرف|past|v2|v3|بی.?قاعده|irregular)/i.test(l)){let e=(0,L.I)(l);if(e)return O({text:`📕 ${e.b} – ${e.p} – ${e.pp}
معنی: ${e.fa}
الگو: ${e.pattern}

شکل دوم برای گذشتهٔ ساده (I ${e.p}…) و شکل سوم برای حال کامل و مجهول (I have ${e.pp}…) به کار می‌رود.`,speakEn:`${e.b}. ${e.p}. ${e.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},n);if(/بی.?قاعده|irregular/i.test(l)){let e=R(L.B,4).map(e=>`• ${e.b} – ${e.p} – ${e.pp} (${e.fa})`).join("\n");return O({text:`📕 ${L.B.length} فعل بی‌قاعده در ۴ الگو: AAA (هر سه یکی)، ABB (دوم و سوم یکی)، ABC (هر سه متفاوت) و ABA (اول و سوم یکی).
${e}

بپرس: \xabگذشتهٔ go چیه؟\xbb یا \xabشکل سوم eat\xbb.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},n)}}}if(/اشتباه|غلط/.test(l)&&/رایج|ایرانی|شایع|متداول|ما/.test(l)){let e=R(z.g,3);return O({text:`🚫 ${z.g.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:
${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}`).join("\n\n")}`,link:{href:"/mistakes",label:`همهٔ ${z.g.length} اشتباه 🚫`},chips:["🚫 اشتباه رایج","از من آزمون بگیر 📝","🔀 فرق کلمات"]},n)}if(/نقش.?بازی|role.?play|مکالمه کن|با من مکالمه|تمرین مکالمه|مکالمهٔ? واقعی/i.test(l)){let e=R(h.j,1)[0];if(e){let t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return O({text:`🎭 نقش‌بازی — موقعیت \xab${e.titleFa}\xbb
فرض کن من طرف مقابل هستم و تو باید انگلیسی جواب بدهی. با یکی از این جمله‌ها شروع کن:
${t}

جمله‌ات را انگلیسی بنویس تا تصحیح کنم ✍️`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`همهٔ جمله‌های \xab${e.titleFa}\xbb 🗣️`},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","🗣️ جمله‌های کاربردی"]},n)}}if(/وضعیت من|کارنامه|چقدر یاد گرفتم|پیشرفتم چطور|خلاصهٔ پیشرفت/.test(l)){let e=t.stats?.done??0,l=t.stats?.streak??0,a=t.name&&"زبان‌آموز"!==t.name?t.name:"دوست من",i=W.c.lessons?Math.round(e/W.c.lessons*100):0;return O({text:`📊 کارنامهٔ ${a}:
✅ درس‌های تمام‌شده: ${e} از ${W.c.lessons} (${i}٪)
🔥 استریک: ${l} روز
🎯 سطح: ${t.cefr||"هنوز تعیین سطح نکرده‌ای"}
💡 پیشنهاد بعدی: ${e<W.c.lessons?"یک درس تازه را با «تدریس قدم‌به‌قدم» شروع کن.":"وقتش است یک آزمون جامع بدهی و مرور کنی."}`,link:{href:"/progress",label:"داشبورد پیشرفت 📊"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},n)}if(/نکته/.test(l)&&!/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(l)&&!/نکته.*آزمون|نکته.*گرامر/.test(l)){let e=(0,C.c)();return O({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${C.u.length} نکتهٔ یکتا در ${C.t.length} دسته`,link:{href:"/tips",label:`همهٔ ${C.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 مسیر صفر تا صد","یه کلمه یادم بده 🎲"]},n)}if(/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(l)){let e=q.V.map(e=>`${e.emoji} ${e.cefr} (${e.titleFa}): ${e.hours} • ${e.words}`).join("\n");return O({text:`🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${e}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,link:{href:"/journey",label:"دیدن مسیر کامل A1 تا C2 🧭"},chips:["📅 چالش ۳۰ روزه","📅 برنامه امروز","🎯 تعیین سطح"]},n)}if(/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(l)){let e=q.O.slice(0,3).map(e=>`• روز ${e.day}: ${e.title} — ${e.task}`).join("\n");return O({text:`📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${e}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,link:{href:"/journey",label:"شروع چالش ۳۰ روزه 📅"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","یه کلمه یادم بده 🎲"]},n)}let c=(0,M.T)(l);if(c){let e=c.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return O({text:`🧠 ${c.titleFa} (${c.titleEn}) — سطح ${c.level}
فرمول: ${c.formula}
${c.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${c.mistake}`,speakEn:c.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]},n)}if(/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(l))return O({text:`🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,link:{href:"/journey",label:"دیدن مسیر A1 تا C2 🧭"},chips:["🎯 تعیین سطح","💡 نکتهٔ آزمون","📖 تدریس قدم‌به‌قدم"]},n);if(/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(l))return O({text:`💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,link:{href:"/situations",label:"جمله‌های موقعیتی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💡 نکتهٔ کاری","از من آزمون بگیر 📝"]},n);if(/لهجه|آمریکایی|بریتانیایی|american|british/.test(l))return O({text:`🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","💡 یه نکته بگو"]},n);if(/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(l))return O({text:`🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,link:{href:"/placement",label:"شروع تعیین سطح 🎯"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","از من آزمون بگیر 📝"]},n);if(/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(l)){let e=$(t.done??{},t.cefr);return O({text:`📚 برای تو کتاب \xab${e.bookFa}\xbb و درس \xab${e.titleFa}\xbb را پیشنهاد می‌کنم${e.review?" (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)":""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["🎯 تعیین سطح","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},n)}if(/معنی|ترجمه|یعنی/.test(l)){let e=l.replace(/[\u0600-\u06FF]/g," ").trim();if((e.match(/[A-Za-z][A-Za-z'’-]*/g)??[]).length>=2){let t=function(e){let t=e.match(/[A-Za-z][A-Za-z'’-]*/g)??[],l=[],n=0;for(let e of t){let t=y(e);t?(n+=1,l.push(`• ${e} = ${t.fa} ${t.emoji}`)):l.push(`• ${e} = ❓ (در واژه‌نامه نبود)`)}return{lines:l,known:n,total:t.length}}(e);if(t.known>0)return O({text:`🌐 ترجمهٔ کلمه‌به‌کلمهٔ \xab${e}\xbb:
${t.lines.join("\n")}

${t.known===t.total?"همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩":`از ${t.total} کلمه، ${t.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,speakEn:e,link:{href:"/dictionary",label:"دیکشنری تصویری 📖"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},n)}}return/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(l)?O({text:`❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},n):null}(t,g)??function(e,t={}){let l=e.trim(),n=t.ctx??null,g=(e,t)=>({...e,ctx:t});if(!l)return g({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:u},n);if(n?.kind==="word"){let e=y(n.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(l)){let t=d(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return g({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:w(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},n)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(l))return g({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},n);if(e&&/املا|هجی|اسپل/.test(l))return g({text:`✍️ املای \xab${e.en}\xbb:
${p(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:p(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},n);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(l)){let t=d(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return g({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:w(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},n)}}if(n?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(l)){let e=m(n.level,n.pos);if(e){let{b:t,u:l}=e,a=l.gExplain.split(".")[0]+".";return g({text:`🧠 خیلی ساده: ${a}
مثال: ${l.gEx[0]?.en} یعنی \xab${l.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:l.gEx[0]?.en,link:{href:`/learn/${100*t.level+l.position}`,label:`تمرین در درس \xab${l.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},n)}}if(n?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(l)){let e=m(n.level,n.pos);if(e){let{b:t,u:l}=e,a=l.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🧠 ${l.gFa} — توضیح کامل:
${l.gExplain}

همه مثال‌ها:
${a}`,speakEn:l.gEx[0]?.en,link:{href:`/learn/${100*t.level+l.position}`,label:`تمرین در درس \xab${l.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},n)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(l))return g({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},n);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(l)&&!(y(l)??f(l))){let e=(0,r.Q)();return g({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},n)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(l))return g({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},n);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(l))return g({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},n);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(l))return g({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},n);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(l))return g({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},n);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(l))return g({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},n);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(l)){let e=$(t.done??{},t.cefr);return g({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},n)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(l))return g({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},n);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(l)){let e=r.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,r.Q)();return g({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},n)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(l))return g({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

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

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:u},n);if(/^(سلام|hi|hello|درود|hey)/i.test(l))return g({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:u},n);let C=l.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(C){let e=C[1].replace(/[؟?!.]+$/,"").trim(),t=y(e);if(t)return g({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${v(t)}`,speakEn:t.exEn,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let l=(0,h.n)(e);if(l){let t=l.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${l.titleFa}\xbb 👇`,speakEn:l.lines[0]?.en,link:{href:`/situations#${l.id}`,label:`دیدن \xab${l.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},n)}return g({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},n)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(l)){let e=b.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return g({text:`🗂️ واژه‌نامهٔ موضوعی: ${b.r.length} واژهٔ تازه در ${b.D.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},n)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(l)){let e=(0,h.n)(l)??(0,h.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},n)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(l))return g({text:`✍️ تمرین نوشتن: ${x.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${x.i[0].titleFa}\xbb و \xab${x.i[x.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},n);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(l))return g({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},n);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(l))return g({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},n);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(l)){let e=0,t=0,l=0;a.f.forEach(n=>n.units.forEach(n=>{e+=n.vocab.length,t+=1,l+=n.questions.length}));let i=h.j.reduce((e,t)=>e+t.lines.length,0);return g({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+b.r.length} واژه (${e} کتاب + ${b.r.length} موضوعی)
• 📖 ${t} درس و داستان
• 📝 ${l} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${s.H.length} جملهٔ کاربردی + ${i} جملهٔ موقعیتی در ${h.j.length} موقعیت
• 🧩 ${o.J.length} اصطلاح • 💡 ${r.v.length} نکته • ✍️ ${x.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},n)}if(l.includes("کلمه روز")||l.includes("کلمه امروز")){let e=F();return g({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:w(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(l)||l.includes("یادم بده")){let e,t=(e=k())[Math.floor(Math.random()*e.length)];return g({text:`🎲 کلمه شانسی: ${t.en} یعنی \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})`,speakEn:t.en,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:t.en})}if(l.includes("مرسی")||l.includes("ممنون")||l.includes("تشکر"))return g({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:u},n);if(l.includes("تلفظ مثال")||"🔊"===l)return g({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:u},n);let M=function(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let l=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),n=l(t[1]),a=l(t[2]);return n&&a?[n,a]:null}(l);if(M){let e=y(M[0]),t=y(M[1]);if(e&&t)return g({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let l=e??t,n=e?M[1]:M[0];if(l)return g({text:`⚖️ \xab${n}\xbb هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی \xab${l.en}\xbb را خوب بلدم:
• ${l.en} یعنی \xab${l.fa}\xbb ${l.emoji}
  مثال: ${l.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:l.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:l.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(l)){let e=l.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),n=t?y(t):null;if(n)return g({text:`✍️ با \xab${n.en}\xbb جمله بساز:
الگو: ${n.exEn}
(${n.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:n.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}{let e=l.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!n&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(l)){let t=y(e[1]);if(t)return g({text:`✍️ املای \xab${t.en}\xbb:
${p(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:p(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(l)){let e=$(t.done??{},t.cefr);return g({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},n)}if(/سطح من|سطحم/.test(l)){let e=t.cefr;return g({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},n)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(l))return g({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},n);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(l)){let e=(0,r.Q)();return g({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${r.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},n)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(l)){let e=$(t.done??{},t.cefr),l=F();return g({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${l.en} یعنی \xab${l.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(l)){let e=(0,r.Q)(),l=t.name&&"زبان‌آموز"!==t.name?t.name:"عزیزم";return g({text:`🤗 اشکالی ندارد ${l}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},n)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(l))return g({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},n);{let e=l.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=y(e[1]);if(t)return g({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(l))return g({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},n);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(l)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(l)&&/\s/.test(l.trim())&&l.trim().length>=6){var q;let e,t,a,i,r=(q=l.trim(),e=[],a=t=q.replace(/\s+/g," ").trim(),/\bi\b/.test(a)&&(a=a.replace(/\bi\b/g,"I"),e.push("«i» تنها همیشه بزرگ نوشته می‌شود: I")),i=a,(a=a.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==i&&e.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(a)&&(a=a[0].toUpperCase()+a.slice(1),e.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(a)||(a+=".",e.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:a,notes:e,changed:a!==t});return r.changed?g({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${r.text}
${r.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:r.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n):g({text:`🌟 جمله‌ات عالی است: \xab${l.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:l.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(l))return g({text:`🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},n);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(l))return g({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},n);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(l))return g({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},n);if(/صفت‌ها|adjectives|دنیای صفت/.test(l)||/صفت/.test(l)&&!/تفضیلی|عالی|مقایسه|برترین/.test(l))return g({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},n);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(l)){let e=j(l);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(l)){let e=function(){let e=0,t=0;try{let l=(0,i.U)();a.f.forEach(n=>n.units.forEach(a=>a.vocab.forEach(a=>{t++;let i=l[`${n.slug}:${a.en}`];(!i||Date.now()>=i.next)&&e++})))}catch{t=720,e=720}return{due:e,total:t}}(),l=$(t.done??{},t.cefr);return g({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${l.titleFa}\xbb (${l.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},n)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(l)){let e=t.stats??{done:Object.keys(t.done??{}).length,streak:0},l=$(t.done??{},t.cefr);return g({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${l.titleFa}\xbb از ${l.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*l.level+l.pos}`,label:`ادامه \xab${l.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},n)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(l)){let e=a.f[Math.floor(2*Math.random())],t=e.units[Math.floor(Math.random()*e.units.length)],l=t.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),n=t.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return g({text:`🌙 قصه شب: \xab${t.sFaTitle}\xbb
${l}
${n}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:l,link:{href:`/learn/${100*e.level+t.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:t.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(l))return g({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(l))return g({text:`📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},n);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(l)){let e=function(e=5){let t=[];try{let l=(0,i.U)();a.f.forEach(n=>n.units.forEach(a=>a.vocab.forEach(a=>{if(t.length>=e)return;let i=l[`${n.slug}:${a.en}`];i&&(i.box??0)===0&&t.push({en:a.en,fa:a.fa})}))),a.f.forEach(n=>n.units.forEach(a=>a.vocab.forEach(a=>{t.length>=e||l[`${n.slug}:${a.en}`]||t.some(e=>e.en===a.en)||t.push({en:a.en,fa:a.fa})})))}catch{}return t.slice(0,e)}(5);return 0===e.length?g({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},n):g({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},n)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(l)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],l=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return g({text:`📅 امروز ${t} است!
به انگلیسی: ${l}
حالا بلند بگو: Today is ${l}! 🗣️`,speakEn:`Today is ${l}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},n)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(l)){let e=N[Math.floor(Math.random()*N.length)];return g({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},n)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(l))return g({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(l))return g({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},n);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(l))return g({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},n);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(l))return g({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},n);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(l))return g({text:`📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},n);{let e=l.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),l=function(e){let t=e.toLowerCase().trim();for(let l of I)if(l[0]===t||l[2]===t||l[1].includes(e.trim())||l[3].includes(e.trim()))return l;return null}(t);if(l)return g({text:`🔗 \xab${t}\xbb:
• ${l[0]} یعنی \xab${l[1]}\xbb 🤝
• ${l[2]} یعنی \xab${l[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${l[0]}. ${l[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},n);let a=I[Math.floor(Math.random()*I.length)];return g({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${a[0]} یعنی \xab${a[1]}\xbb 🤝
• ${a[2]} یعنی \xab${a[3]}\xbb ⚡`,speakEn:`${a[0]}. ${a[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},n)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(l))return g({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},n);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(l))return g({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},n);{let e=l.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,l=e[1].trim(),a=(t=l.toLowerCase().trim(),k().find(e=>e.en.toLowerCase()===t)??null);if(a)return g({text:`✅ آفرین! املای \xab${a.en}\xbb کاملاً درست است!
یعنی \xab${a.fa}\xbb ${a.emoji}
مثال: ${a.exEn}`,speakEn:a.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:a.en});let r=function(e,t=2){let l=e.toLowerCase().trim(),n=null,a=99;for(let e of k()){let t=(0,i.W)(l,e.en.toLowerCase());t<a&&(a=t,n=e)}return a<=t?n:null}(l);return r?g({text:`🔍 نزدیک بود! \xab${l}\xbb غلط است.
✅ درستش: ${r.en} یعنی \xab${r.fa}\xbb
مثال: ${r.exEn}`,speakEn:r.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:r.en}):g({text:`🤔 \xab${l}\xbb را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},n)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(l)){let e=y(l)??f(l);if(e)return g({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:w(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(l))return g({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},n);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(l))return g({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},n);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(l))return g({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},n);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(l))return g({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},n);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(l))return g({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},n);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(l))return g({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},n);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(l))return g({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},n);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(l))return g({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},n);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(l))return g({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},n);if(/شرطی|conditional|if .* would/.test(l))return g({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},n);if(/مجهول|passive|被動|معلوم/.test(l))return g({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},n);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(l))return g({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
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
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},n);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(l))return g({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},n);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(l))return g({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},n);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(l))return g({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},n);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(l))return g({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},n);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(l))return g({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کогда), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},n);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(l))return g({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},n);if(/خواب|sleep|استراحت|مغز/.test(l))return g({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},n);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(l))return g({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},n);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(l))return g({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(l))return g({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},n);let A=y(l);if(A)return g({text:`📖 ${A.en}
معنی: \xab${A.fa}\xbb
تلفظ: ${A.ph}
مثال: ${A.exEn}
(${A.exFa})
${v(A)}`,speakEn:A.en,link:w(A),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:A.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(l)){let e=j(l);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(l.includes("داستان")||l.includes("قصه")){let e,t,n,i,r=(e=E(l),t=-1,n=0,i=0,(a.f.forEach((l,a)=>l.units.forEach((l,r)=>{let s=`${l.sFaTitle} ${l.sEnTitle} ${l.titleFa} ${l.themeFa}`,o=0;for(let t of e)t.length>1&&s.includes(t)&&(o+=2*t.length);o>t&&(t=o,n=a,i=r)})),t<2)?null:{b:a.f[n],u:a.f[n].units[i]});if(r){let e=r.u.storyEn.split(".")[0]+".";return g({text:`📖 \xab${r.u.sFaTitle}\xbb (${r.u.sEnTitle})
${e}
${r.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:e,link:{href:`/learn/${100*r.b.level+r.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:r.b.level,pos:r.u.position})}let s=a.f[Math.floor(Math.random()*a.f.length)],o=s.units[Math.floor(Math.random()*s.units.length)],b=o.storyEn.split(".")[0]+".";return g({text:`📖 بذار یه داستان برات بگویم: \xab${o.sFaTitle}\xbb
${b}
${o.storyFa.split(".")[0]}.`,speakEn:b,link:{href:`/learn/${100*s.level+o.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:s.level,pos:o.position})}let S=function(e){let t=e.replace(/[۰-۹]/g,e=>c[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)),l=null,n=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(n?l=Math.min(5,Math.max(0,parseInt(n[1],10))):/استارتر|starter/i.test(t)&&(l=0),null===l)return null;let a=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return a?{level:l,pos:Math.min(15,Math.max(1,parseInt(a[1],10)))}:null}(l);if(S){let e=m(S.level,S.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(l)){let t=function(e,t,l=5){let n=m(e,t);if(!n)return[];let a=[...n.u.questions.map(e=>({...e,bookFa:n.b.titleFa,unitFa:n.u.titleFa,level:n.b.level,pos:n.u.position}))];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return a.slice(0,l)}(e.b.level,e.u.position,5);if(t.length)return{...g({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},n),startQuiz:t}}return g({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},n)}}if(/اشتباه|غلط/.test(l)&&!/املا|هجی|اسپل/.test(l)){let e=function(e=5){try{if(!window.localStorage)return[];let t=new Set;for(let e=0;e<window.localStorage.length;e++){let l=window.localStorage.key(e)||"";if(l.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(l)||"[]").forEach(e=>{e&&e.qEn&&t.add(e.qEn)})}catch{}}if(!t.size)return[];let l=[];a.f.forEach(e=>e.units.forEach(n=>n.questions.forEach(a=>{t.has(a.qEn)&&l.push({...a,bookFa:e.titleFa,unitFa:n.titleFa,level:e.level,pos:n.position})})));let n=[...l];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,e)}catch{return[]}}(5);return e.length?{...g({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},n),startQuiz:e}:g({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},n)}let T=f(l);if(T)return g({text:`🔍 منظورت \xab${T.en}\xbb بود؟
معنی: \xab${T.fa}\xbb
تلفظ: ${T.ph}
مثال: ${T.exEn}
(${T.exFa})
${v(T)}`,speakEn:T.en,link:w(T),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:T.en});let P="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";return n?.kind==="word"?P=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:n?.kind==="grammar"?P=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:n?.kind==="story"&&(P=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`),g({text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${P}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...u,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"]},n)}(t,g);ef(V.ctx),e$({role:"tutor",text:V.text,speakEn:V.speakEn,link:V.link}),et(V.chips),V.speakEn&&(0,Q.j)(V.speakEn),V.startQuiz&&V.startQuiz.length&&em(V.startQuiz)},eE=e=>{if(!el||null!==el.picked||el.fin)return;let t=e===el.list[el.i].answer;t&&(0,Q.P)(10,"tutor"),en({...el,picked:e,score:t?el.score+1:el.score})};(0,l.useEffect)(()=>{let e=e=>{let t=e.target;if(t&&("INPUT"===t.tagName||"TEXTAREA"===t.tagName))return;let l=["1","2","3","4"].indexOf(e.key);if(!(l<0)){if(el&&!el.fin&&null===el.picked&&l<el.list[el.i].options.length)return void eE(l);if(ea&&null===ea.picked){let e=ea.steps[ea.i];l<("wq"===e.t?e.options.length:"sq"===e.t||"gq"===e.t?e.q.options.length:0)&&eg(l)}}};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)});let ey=el&&!el.fin?el.list[el.i]:null;return(0,t.jsxs)("div",{className:"max-w-3xl mx-auto px-4 py-6",children:[(0,t.jsxs)("div",{className:"rounded-[2rem] overflow-hidden border shadow-xl bg-white",children:[(0,t.jsxs)("div",{className:"btn-magic text-white px-6 py-4 flex items-center gap-3",children:[(0,t.jsx)("span",{className:"text-4xl anim-wiggle inline-block",children:"🦉"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"font-black text-lg",children:"استاد هوهو — معلم هوشمند تو"}),(0,t.jsxs)("div",{className:"text-[11px] text-white/75 font-bold",children:[(0,W.P)(W.c.words)," واژه • ",(0,W.P)(W.c.lessons)," درس • ",(0,W.P)(W.c.tenses)," زمان • ",(0,W.P)(W.c.phrasalAll)," فعل عبارتی • مسیر A1 تا C2 • تصحیح جمله ✍️"]})]}),(0,t.jsx)("span",{className:"mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full",children:"● آنلاین"})]}),(0,t.jsxs)("div",{className:"h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute",children:[e.map((e,l)=>(0,t.jsxs)("div",{className:`flex ${"user"===e.role?"justify-start flex-row-reverse":"justify-start"}`,children:[(0,t.jsx)("span",{className:"text-2xl ml-2 shrink-0",children:"user"===e.role?"🧒":"🦉"}),(0,t.jsxs)("div",{className:`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${"user"===e.role?"btn-magic text-white":"bg-white border"}`,children:[(0,t.jsx)("div",{className:"font-bold",children:e.text}),(0,t.jsxs)("div",{className:"mt-1.5 flex gap-1.5 flex-wrap",children:[e.speakEn&&(0,t.jsx)("button",{onClick:()=>(0,Q.j)(e.speakEn),className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-indigo-50 text-indigo-700"}`,children:"🔊 تلفظ"}),e.link&&(0,t.jsx)(n.default,{href:e.link.href,className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-amber-100 text-amber-800"}`,children:e.link.label})]})]})]},l)),ey&&(0,t.jsxs)("div",{className:"bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["سوال ",el.i+1," از ",el.list.length," • ",ey.bookFa]}),(0,t.jsxs)("span",{children:["⭐ ",el.score]})]}),(0,t.jsx)("div",{className:"mt-1 font-black text-sm",children:ey.qFa}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:ey.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:ey.options.map((e,l)=>{let n=null!==el.picked,a=n&&l===ey.answer,i=el.picked===l&&l!==ey.answer;return(0,t.jsxs)("button",{onClick:()=>eE(l),disabled:n,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${a?"border-emerald-400 bg-emerald-50":i?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[K[l],"."]})," ",e]},l)})}),null!==el.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",ey.explainFa," ",(0,t.jsxs)("span",{className:"text-slate-400",children:["(",ey.unitFa,")"]})]}),(0,t.jsx)("button",{onClick:()=>{el&&(el.i+1>=el.list.length?(en({...el,fin:!0}),(0,Q.P)(30,"tutor"),e$({role:"tutor",text:`🏁 آزمون تمام شد! نمره‌ات: ${el.score} از ${el.list.length}
${el.score>=4?"فوق‌العاده‌ای ستاره من! 🌟":el.score>=2?"خوب بود! یه کم مرور و دوباره! 💪":"اشکالی ندارد! با هم مرور می‌کنیم 📚"}`}),et(["دوباره آزمون بگیر 📝","یه کلمه یادم بده 🎲","یه داستان بگو 📖"])):en({...el,i:el.i+1,picked:null}))},className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:el.i+1>=el.list.length?"🏁 پایان":"بعدی ←"})]})]}),el?.fin&&(0,t.jsx)("div",{className:"flex justify-center",children:(0,t.jsx)(V.f,{text:`🦉 استاد هوهو از من آزمون گرفت: ${el.score} از ${el.list.length} 🏆`})}),ea&&(0,t.jsx)(X,{lesson:ea,onPick:eg,onNext:()=>{if(!ea)return;let e=ea.steps[ea.i];if(("wq"===e.t||"sq"===e.t||"gq"===e.t)&&null===ea.picked)return;if(ea.i+1>=ea.steps.length){(0,Q.P)(40,"tutor");let e=m(ea.pick.level,ea.pick.pos);e$({role:"tutor",text:`🎉 آفرین! تدریس \xab${ea.pick.titleFa}\xbb تمام شد!
نمره تمرین‌ها: ${ea.score} ✅
حالا برو درس کامل را بخوان و آزمون بده تا تثبیت شود!`,link:e?{href:`/learn/${100*ea.pick.level+ea.pick.pos}`,label:"رفتن به درس کامل 📖"}:void 0}),et(["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه داستان بگو 📖"]),ei(null);return}let t=ea.i+1;ei({...ea,i:t,picked:null});let l=ea.steps[t];"word"===l.t&&(0,Q.j)(l.en),"story"===l.t&&(0,Q.j)(l.text)},onSpeak:Q.j}),er&&(0,t.jsxs)("div",{className:"bg-white border-2 border-teal-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"text-[11px] font-black text-slate-500",children:["🎧 دیکته • ",er.src]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("button",{onClick:()=>(0,Q.j)(er.en),className:"flex-1 py-2.5 rounded-2xl bg-teal-500 text-white font-black text-sm",children:"🔊 گوش بده"}),(0,t.jsx)("button",{onClick:ek,className:"px-4 py-2.5 rounded-2xl bg-slate-100 font-black text-sm",children:"🔀 جمله جدید"})]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("input",{value:eo,onChange:e=>eb(e.target.value),onKeyDown:e=>"Enter"===e.key&&ew(),placeholder:"...هرچه شنیدی بنویس",dir:"ltr",style:{textAlign:"left"},className:"flex-1 min-w-0 px-4 py-2.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm font-en"}),(0,t.jsx)("button",{onClick:ew,className:"px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"✓"})]}),null!==eh&&(0,t.jsx)("div",{className:`mt-2 text-[13px] rounded-xl p-2.5 font-bold ${eh?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-600"}`,children:eh?"🌟 دقیق بود! +۲۰ XP":(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"💪 درستش: "}),(0,t.jsx)("span",{className:"font-en",dir:"ltr",children:er.en})]})})]}),(0,t.jsx)("div",{ref:ed})]}),(0,t.jsxs)("div",{className:"p-3 border-t bg-white",children:[(0,t.jsx)("div",{className:"flex gap-1.5 overflow-x-auto scrollbar-cute pb-2",children:ee.map(e=>(0,t.jsx)("button",{onClick:()=>ev(e),className:"whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100",children:e},e))}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("input",{value:Y,onChange:e=>G(e.target.value),onKeyDown:e=>"Enter"===e.key&&ev(Y),placeholder:"...از استاد بپرس (مثل: apple یعنی چی؟)",className:"flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm"}),(0,t.jsx)("button",{onClick:()=>ev(Y),className:"px-5 py-3 rounded-2xl btn-magic text-white font-black",children:"➤"})]})]})]}),(0,t.jsx)("p",{className:"text-center text-[11px] text-slate-400 font-bold mt-3",children:"استاد هوهو همه مطالب ۶ کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨"})]})}],85301)}]);