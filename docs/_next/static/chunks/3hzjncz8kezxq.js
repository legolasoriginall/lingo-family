(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,85301,e=>{"use strict";var t=e.i(43476),n=e.i(71645),l=e.i(22016),i=e.i(50322),a=e.i(30422),r=e.i(84398),s=e.i(42589),o=e.i(69104),b=e.i(48195),x=e.i(44169),h=e.i(46330);let f={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function p(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let n=k(),l=null;for(let e of t)if(!(e.length<3))for(let t of n){let n=t.en.toLowerCase();if(Math.abs(n.length-e.length)>2)continue;let i=(0,a.W)(e,n),r=n.length>5?2:1;i>0&&i<=r&&(!l||i<l.d)&&(l={w:t,d:i})}return l?l.w:null}let c=["📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🗣️ تو رستوران چی بگم؟","🗂️ واژه‌های موضوعی","📅 برنامه امروز","📅 برنامه هفتگی","دیکته بگیر 🎧","🚀 از صفر شروع کن","🔤 تلفظ را یادم بده","📖 خواندن را تقویت کن","🧠 حافظه را تقویت کن","📱 راهنمای اپ","❓ سوال پرسیدن","🧱 هم‌نشینی","📍 حرف اضافه","🔗 کلمهٔ ربط","🧠 کمک می‌توانی چه کاری؟"];function $(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function u(e,t=4){for(let n of i.f)for(let l of n.units)if(l.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return l.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,t).map(e=>({en:e.en,fa:e.fa}));return[]}function d(e,t){if(0===Object.keys(e).length&&t){let e="B1"===t?5:"A2+"===t?4:"A2"===t?3:"A1+"===t?2:+("A1"===t),n=i.f.find(t=>t.level===e)??i.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!1}}for(let t of i.f)for(let n of t.units)if(!e[String(100*t.level+n.position)])return{slug:t.slug,level:t.level,pos:n.position,titleFa:n.titleFa,titleEn:n.titleEn,bookFa:t.titleFa,review:!1};let n=i.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!0}}function m(e,t){for(let n of i.f){if(n.level!==e)continue;let l=n.units.find(e=>e.position===t);if(l)return{b:n,u:l}}return null}let g={پایه:0,متوسط:3,پیشرفته:5};function k(){let e=[];return i.f.forEach(t=>t.units.forEach(n=>n.vocab.forEach(l=>e.push({...l,bookFa:t.titleFa,unitFa:n.titleFa,slug:t.slug,level:t.level,pos:n.position})))),b.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:g[t.level]??2,pos:0})),e}function w(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function v(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function E(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function y(e){let t=k(),n=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(n.sort((e,t)=>t.length-e.length),n)){let n=t.find(t=>t.en.toLowerCase()===e);if(n)return n}for(let e of n){let n=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(n)return n}let l=E(e),i=null,a=0;for(let e of t){let t=0;for(let n of l)e.fa.includes(n)&&n.length>1&&(t+=n.length);t>a&&(a=t,i=e)}return a>=2?i:null}function F(e){let t=[...E(e),...e.toLowerCase().match(/[a-z']+/g)||[]],n=-1,l=0,a=0;if(i.f.forEach((e,i)=>e.units.forEach((e,r)=>{let s=0;for(let n of t){let t=n.toLowerCase();!(n.length<=2)&&(e.gFa.toLowerCase().includes(t)||e.gEn.toLowerCase().includes(t)?s+=4*n.length:e.titleFa.includes(n)?s+=2*n.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(t)&&(s+=n.length))}s>n&&(n=s,l=i,a=r)})),n<3)return null;let r=i.f[l],s=r.units[a];return{b:r,u:s}}function j(){return(0,a.T)(k(),1,(0,a.N)()+"-tutor")[0]}let I=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}],N=[["big","بزرگ","small","کوچک"],["hot","داغ","cold","سرد"],["fast","سریع","slow","آهسته"],["happy","خوشحال","sad","ناراحت"],["up","بالا","down","پایین"],["open","باز","close","بسته"],["day","روز","night","شب"],["good","خوب","bad","بد"],["new","نو","old","قدیمی"],["tall","بلند","short","کوتاه"],["clean","تمیز","dirty","کثیف"],["loud","بلند","quiet","آرام"],["hungry","گرسنه","full","سیر"],["wet","خیس","dry","خشک"],["first","اول","last","آخر"],["light","روشن","dark","تاریک"]];var C=e.i(1824),M=e.i(65161),q=e.i(73256),z=e.i(73197),A=e.i(93739),P=e.i(85541),S=e.i(45987),L=e.i(10092),T=e.i(59227),W=e.i(77314),O=e.i(54792),_=e.i(36045),B=e.i(32257),R=e.i(67576),D=e.i(98984);function H(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let J=(e,t)=>H(e).slice(0,t),Q=(e,t,n,l,i,a,r)=>({qEn:e,qFa:t,options:n,answer:l,explainFa:i,bookFa:a,unitFa:r,level:0,pos:0});function V(e=5){return J(C.x,e).map(e=>{let t=J(C.x.filter(t=>t.en!==e.en&&t.fa!==e.fa),3).map(e=>e.fa),n=H([e.fa,...t]);return Q(`What does "${e.en}" mean?`,`\xab${e.en}\xbb یعنی چه؟`,n,n.indexOf(e.fa),`${e.en} = ${e.fa} (${e.meaning}) — مثال: ${e.exEn}`,"فعل‌های عبارتی 🧩",e.level)})}function K(e=5){return J(M.N,e).map(e=>{let t=.5>Math.random(),n=t?e.a:e.b;t?e.b:e.a;let l=n.exEn.replace(RegExp(`\\b${n.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),"___"),i=H([e.a.w,e.b.w]);return Q(l.includes("___")?l:`${e.a.w} or ${e.b.w}: ___`,"کدام کلمه در جای خالی درست است؟",i,i.indexOf(n.w),`${e.a.w} = ${e.a.fa} • ${e.b.w} = ${e.b.fa} — ${e.tip}`,"کلمات گیج‌کننده 🔀",e.level)})}function Z(e=5){return J(q.t,e).map(e=>Q(e.q,"زمان درست را انتخاب کن:",e.options,e.answer,e.explain,"۱۲ زمان 🕰️","زمان‌ها"))}function U(e=5){return J(z.B,e).map(e=>{let t=.5>Math.random(),n=t?e.p:e.pp,l=J(z.B.filter(l=>l.b!==e.b&&(t?l.p:l.pp)!==n),3).map(e=>t?e.p:e.pp),i=H([n,...l]);return Q(t?`Past simple of "${e.b}"?`:`Past participle (V3) of "${e.b}"?`,t?`شکل دوم (گذشتهٔ سادهٔ) \xab${e.b}\xbb چیست؟`:`شکل سوم \xab${e.b}\xbb چیست؟`,i,i.indexOf(n),`${e.b} – ${e.p} – ${e.pp} (${e.fa})`,"افعال بی‌قاعده 📕",e.pattern)})}function X(e=5){return J(A.g,e).map(e=>{let t=J(A.g.filter(t=>t.right!==e.right&&t.wrong!==e.wrong),3).map(e=>e.wrong),n=H([e.right,...t]);return Q("Which sentence is correct?","کدام جمله درست است؟",n,n.indexOf(e.right),`❌ ${e.wrong} → ✅ ${e.right} — ${e.fa}`,"اشتباه‌های رایج 🚫",e.cat)})}function G(e=5){return J(P.T,e).map(e=>{let t=J(P.T.filter(t=>t.verb!==e.verb&&t.fa!==e.fa),3).map(e=>e.en),n=H([e.en,...t]);return Q("Which collocation has this meaning?",`کدام ترکیب برای \xab${e.fa}\xbb درست است؟`,n,n.indexOf(e.en),`${e.en} = ${e.fa} — ${e.exEn}`,"هم‌نشینی‌ها 🧱",e.verb)})}function Y(e=5){let t=S.W.filter(e=>e.wrong&&"زمان"!==e.cat&&"مکان"!==e.cat),n=S.W.filter(e=>e.wrong).map(e=>e.wrong);return J(t,e).map(e=>{let t=J(n.filter(t=>t!==e.wrong&&t!==e.exEn),3),l=H([e.exEn,...t]);return Q("Which sentence is correct?","کدام جمله درست است؟",l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrong}
${e.tip??""}`,"حرف اضافه 📍",e.cat)})}function ee(e=5){return J(L.o.map(e=>({l:e,cloze:e.exEn.replace(RegExp(`(^|[^a-z])${e.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}([^a-z]|$)`,"i"),"$1___$2")})).filter(e=>e.cloze.includes("___")),e).map(({l:e,cloze:t})=>{let n=J(L.o.filter(t=>t.cat!==e.cat&&t.word!==e.word),3).map(e=>e.word),l=H([e.word,...n]);return Q(t,"کدام کلمهٔ ربط در جای خالی درست است؟",l,l.indexOf(e.word),`${e.word} = ${e.fa} — ${e.exEn} (${e.exFa})`,"کلمات ربط 🔗",e.cat)})}function et(e=5){let t=T.v.filter(e=>e.wrongEn),n=t.map(e=>e.wrongEn);return J(t,e).map(e=>{let t=J(n.filter(t=>t!==e.wrongEn&&t!==e.exEn),3),l=H([e.exEn,...t]);return Q("Which sentence is correct?",`کدام جمله با \xab${e.verb}\xbb درست است؟`,l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrongEn}
${e.note??e.form}`,"الگوی فعل 🧩",T.M.find(t=>t.kind===e.kind)?.label??"")})}function en(e=5){let t=W.z.filter(e=>e.wrongEn),n=t.map(e=>e.wrongEn);return J(t,e).map(e=>{let t=J(n.filter(t=>t!==e.wrongEn&&t!==e.exEn),3),l=H([e.exEn,...t]);return Q("Which sentence is correct?",`کدام جمله با الگوی \xab${e.fa}\xbb درست است؟`,l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrongEn}
فرمول: ${e.formula}
💡 ${e.tip}`,"ساختار جمله 🏗️",e.level)})}function el(e=5){let t=new Set;return J(O.D,e).map(e=>{let n=J(O.D.filter(n=>n.fa!==e.fa&&!t.has(n.fa)),3).map(e=>e.fa);t.add(e.fa);let l=H([e.fa,...n]);return Q(`What does "${e.en}" mean in "${e.derived}"?`,`\xab${e.en}\xbb (${e.kind}) در واژهٔ \xab${e.derived}\xbb چه معنی می‌دهد؟`,l,l.indexOf(e.fa),`${e.base} + ${e.en} → ${e.derived} = ${e.derivedFa}
${e.exEn}
${e.exFa}${e.note?`
💡 ${e.note}`:""}`,"ساخت واژه 🧬",e.kind)})}function ei(e=5){let t=_.y.filter(e=>!/\s/.test(e.right)&&!/\s/.test(e.wrong)&&e.right!==e.wrong),n=Array.from(new Set(t.map(e=>e.wrong)));return J(t,e).map(e=>{let t=J(n.filter(t=>t!==e.wrong&&t!==e.right),3),l=H([e.right,...t]);return Q(`Which spelling is correct? (${e.fa})`,`املای درست \xab${e.fa}\xbb کدام است؟`,l,l.indexOf(e.right),`✅ ${e.right}  ❌ ${e.wrong}
${e.rule}
${e.exEn} — ${e.exFa}`,"املای دشوار 🔤",e.kind)})}function ea(e=5){let t=B.m.flatMap(e=>e.pairs.map(t=>({p:e,...t}))),n=new Set,l=[];for(let i of H(t))if(!(n.has(i.a)||n.has(i.b))&&(n.add(i.a),n.add(i.b),l.push(i),l.length>=e))break;return l.map(e=>{let n=.5>Math.random()?"a":"b",l="a"===n?e.a:e.b,i="a"===n?e.aFa:e.bFa,a=t.filter(e=>e.a!==l&&e.b!==l&&e.aFa!==i&&e.bFa!==i).map(e=>.5>Math.random()?e.a:e.b),r=H([l,e.a===l?e.b:e.a,...J(Array.from(new Set(a)),2)]);return Q(`Which word means "${i}"?`,`کدام واژه به معنی \xab${i}\xbb است؟`,r,r.indexOf(l),`✅ ${e.a} (${e.aFa}) / ${e.b} (${e.bFa})
${e.p.a} در برابر ${e.p.b}: ${e.p.title}
⚠️ ${e.p.l1Tip}`,"تلفظ مقایسه‌ای 🎧",e.p.a+" / "+e.p.b)})}function er(e=5){let t=R.q.flatMap(e=>e.phrases.map(t=>({t:e,phrase:t}))),n=new Set,l=[];for(let i of H(t))if(!n.has(i.phrase)&&(n.add(i.phrase),l.push(i),l.length>=e))break;return l.map(({t:e,phrase:t})=>{let n=e.template.includes(t),l=n?e.template.replace(t,"___"):"",i=J(Array.from(new Set(R.q.flatMap(e=>e.phrases))).filter(n=>n!==t&&!e.template.includes(n)),3),a=H([t,...i]);return Q(n?`Complete the sentence: ${l.split("\n").find(e=>e.includes("___"))??l}`:`Choose a useful phrase for: ${e.title}`,n?`در قالب \xab${e.fa}\xbb کدام عبارت در جای خالی درست است؟`:`کدام عبارت برای \xab${e.fa}\xbb (${e.level}) مناسب است؟`,a,a.indexOf(t),`✅ ${t}
${e.title}: ${e.when}
💡 ${e.checklist[0]}`,"الگوی نوشتاری ✉️",e.cat)})}function es(e=5,t){let n=D.I.filter(e=>!t||e.level===t).flatMap(e=>e.questions.map(t=>({p:e,q:t})));return J(n.length?n:D.I.flatMap(e=>e.questions.map(t=>({p:e,q:t}))),e).map(({p:e,q:t})=>Q(t.qEn,t.qFa,t.options,t.answer,`${t.explainFa}
📖 از متن \xab${e.titleFa}\xbb (${e.level})`,"درک مطلب 📖",`${e.level} • ${e.titleFa}`))}var eo=e.i(78783),eb=e.i(52019),ex=e.i(42985),eh=e.i(962),ef=e.i(21178);let ep=(e,t)=>({...e,ctx:t??null}),ec=(e,t)=>({...e,ctx:t});function e$(){let e=0;return i.f.forEach(t=>{e+=t.units.length}),e}function eu(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,t)}function ed(e,t){return ep({text:`🧩 ${e.en} = ${e.fa}${e.meaning?`
${e.meaning}`:""}

مثال: ${e.exEn}
${e.exFa}${e.level?`

سطح: ${e.level}`:""}`,speakEn:e.en,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},t)}var em=e.i(29481),eg=e.i(75644);let ek=["۱","۲","۳","۴"],ew=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),ev=e=>e[Math.floor(Math.random()*e.length)];function eE({lesson:e,onPick:n,onNext:l,onSpeak:i}){let a=e.steps[e.i],r=e.steps.length,s=Math.round((e.i+1)/r*100),o="sq"===a.t||"gq"===a.t?a.q:"wq"===a.t?{qEn:`What does "${a.en}" mean?`,qFa:`\xab${a.en}\xbb یعنی چی؟`,options:a.options,answer:a.answer,explainFa:`${a.en} یعنی ${a.fa}.`,bookFa:"",unitFa:""}:null;return(0,t.jsxs)("div",{className:"bg-white border-2 border-amber-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["📖 تدریس: ",e.pick.titleFa," • قدم ",e.i+1," از ",r]}),(0,t.jsxs)("span",{children:["⭐ ",e.score]})]}),(0,t.jsx)("div",{className:"mt-1.5 h-2 bg-amber-50 rounded-full overflow-hidden",children:(0,t.jsx)("div",{className:"h-full bg-gradient-to-l from-amber-400 to-orange-500",style:{width:`${s}%`}})}),"word"===a.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:a.emoji}),(0,t.jsx)("div",{className:"font-en font-black text-2xl mt-1",children:a.en}),(0,t.jsx)("div",{className:"font-en text-[11px] text-slate-400",children:a.ph}),(0,t.jsx)("div",{className:"font-black text-lg mt-1",children:a.fa}),(0,t.jsxs)("div",{className:"font-en text-xs text-slate-500 mt-1",dir:"ltr",children:["“",a.exEn,"”"]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>i(a.en),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 بشنو و تکرار کن"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"story"===a.t&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsx)("div",{className:"font-black text-sm",children:"📖 گوش بده استاد می‌خواند:"}),(0,t.jsx)("div",{className:"font-en text-sm leading-7 mt-1 bg-slate-50 rounded-xl p-2",dir:"ltr",style:{textAlign:"left"},children:a.text}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>i(a.text),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 پخش"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"gram"===a.t&&(0,t.jsx)(ey,{pick:e.pick,onNext:l,onSpeak:i}),o&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["❓ ","wq"===a.t?"یعنی چی؟":"sq"===a.t?"سوال داستان:":"سوال گرامر:"]}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:o.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:o.options.map((l,i)=>{let a=null!==e.picked,r=a&&i===o.answer,s=e.picked===i&&i!==o.answer;return(0,t.jsxs)("button",{onClick:()=>n(i),disabled:a,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${r?"border-emerald-400 bg-emerald-50":s?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[ek[i],"."]})," ",l]},i)})}),null!==e.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",o.explainFa]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"بعدی ←"})]})]}),"done"===a.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:"🎉"}),(0,t.jsxs)("div",{className:"font-black mt-1",children:["تدریس تمام شد! نمره تمرین‌ها: ",e.score]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"🏁 پایان + ۴۰ XP"})]})]})}function ey({pick:e,onNext:n,onSpeak:l}){let i=m(e.level,e.pos);if(!i)return null;let a=i.u;return(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["🧠 گرامر: ",a.gFa," ",(0,t.jsx)("span",{className:"font-en text-[11px] text-slate-400",children:a.gEn})]}),(0,t.jsx)("p",{className:"text-[13px] text-slate-600 leading-7 mt-1",children:a.gExplain}),(0,t.jsx)("div",{className:"mt-1 space-y-1",children:a.gEx.slice(0,2).map((e,n)=>(0,t.jsxs)("button",{onClick:()=>l(e.en),className:"w-full text-right bg-violet-50 border border-violet-100 rounded-xl px-3 py-1.5 text-[12px]",children:[(0,t.jsx)("span",{className:"font-en font-bold",dir:"ltr",children:e.en})," ",(0,t.jsxs)("span",{className:"text-slate-500",children:["• ",e.fa," 🔊"]})]},n))}),(0,t.jsx)("button",{onClick:n,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"فهمیدم ←"})]})}e.s(["default",0,function(){let[e,g]=(0,n.useState)([]),[Q,ey]=(0,n.useState)(""),[eF,ej]=(0,n.useState)([...c,"🧭 مسیر صفر تا صد","📅 چالش ۳۰ روزه","🧩 فعل عبارتی","🔀 فرق کلمات","🚫 اشتباه رایج","🧱 هم‌نشینی","📍 حرف اضافه","🏗️ ساختار جمله","🧬 ساخت واژه","✍️ تمرین جمله‌سازی","🔤 املا","🎧 تلفظ مشابه","✉️ الگوی نوشتاری","📖 متن بخوان"]),[eI,eN]=(0,n.useState)(null),[eC,eM]=(0,n.useState)(null),[eq,ez]=(0,n.useState)(null),[eA,eP]=(0,n.useState)(""),[eS,eL]=(0,n.useState)([]),[eT,eW]=(0,n.useState)(null),[eO,e_]=(0,n.useState)(""),[eB,eR]=(0,n.useState)(null),[eD,eH]=(0,n.useState)(null),[eJ,eQ]=(0,n.useState)(""),eV=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e,t="";try{let e=(0,em.F)();e.name&&"زبان‌آموز"!==e.name&&(t=` ${e.name}`)}catch{}g([{role:"tutor",text:`${(e=new Date().getHours())>=5&&e<12?"صبح بخیر":e>=12&&e<17?"ظهر بخیر":e>=17&&e<20?"عصر بخیر":"شب بخیر"}${t}! 🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو که ${(0,ef.P)(ef.c.lessons)} درس، ${(0,ef.P)(ef.c.words)} واژه، ${(0,ef.P)(ef.c.tenses)} زمان، ${(0,ef.P)(ef.c.phrasalAll)} فعل عبارتی، ${(0,ef.P)(ef.c.confusingPairs)} جفت کلمهٔ گیج‌کننده، ${(0,ef.P)(ef.c.mistakes)} اشتباه رایج، ${(0,ef.P)(ef.c.collocations)} هم‌نشینی، ${(0,ef.P)(ef.c.prepositions)} حرف اضافه، ${(0,ef.P)(ef.c.linkingWords)} کلمهٔ ربط، ${(0,ef.P)(ef.c.verbPatterns)} الگوی فعل، ${(0,ef.P)(ef.c.sentenceBuilders)} الگوی جمله، ${(0,ef.P)(ef.c.wordForms)} پیشوند/پسوند/ریشه، ${(0,ef.P)(ef.c.spelling)} قاعدهٔ املا، ${(0,ef.P)(ef.c.minimalPairs)} جفت صدا، ${(0,ef.P)(ef.c.writingTemplates)} قالب نوشتاری، ${(0,ef.P)(ef.c.readingPassages)} متن خواندنی و ${(0,ef.P)(eo.u.length)} نکتهٔ یکتا را بلدم!
می‌توانم از صفر شروع کنم، تلفظ را یاد بدهم، معنی هر فعل عبارتی را بگویم، خودت را معرفی کنی، یا آزمون بگیرم. بپرس، می‌خواهی چه چیزی یاد بگیری؟`}]),fetch("/api/achievements").then(e=>e.json()).then(e=>{e?.placed?.cefr&&eQ(e.placed.cefr)}).catch(()=>{});try{let e=localStorage.getItem("lf_tutor_chat");if(e){let t=JSON.parse(e);Array.isArray(t)&&t.length>0&&g(t.slice(-30))}}catch{}},[]),(0,n.useEffect)(()=>{eV.current?.scrollIntoView({behavior:"smooth"})},[e,eI,eC]),(0,n.useEffect)(()=>{try{e.length>0&&localStorage.setItem("lf_tutor_chat",JSON.stringify(e.slice(-30)))}catch{}},[e]);let eK=e=>g(t=>[...t,e]),eZ=(e,t)=>{let n=e??function(e=5){let t=[];i.f.forEach(e=>e.units.forEach(n=>n.questions.forEach(l=>t.push({...l,bookFa:e.titleFa,unitFa:n.titleFa,level:e.level,pos:n.position}))));let n=[...t];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,e)}(5);eP(n[0]?.bookFa??""),eL([]),eN({list:n,i:0,picked:null,score:0,fin:!1}),eK({role:"tutor",text:t??"باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!"})},eU=e=>{if(!eC||null!==eC.picked)return;let t=eC.steps[eC.i],n="wq"===t.t?t.answer:"sq"===t.t||"gq"===t.t?t.q.answer:-1;n<0||(e===n?((0,em.P)(5,"tutor"),eM({...eC,picked:e,score:eC.score+1,checks:eC.checks+1})):eM({...eC,picked:e}))},eX=()=>{let e=ev(i.f),t=ev(e.units),n=t.storyEn.split(/(?<=[.!?])\s+/).map(e=>e.trim()).filter(e=>e.length>=12&&e.length<=110)[0]??t.storyEn.split(".")[0]+".";eW({en:n,src:`${e.titleFa} • ${t.titleFa}`}),e_(""),eR(null),eK({role:"tutor",text:`🎧 دیکته! خوب گوش بده و جمله را بنویس:`,speakEn:n}),(0,em.j)(n)},eG=()=>{if(!eT||!eO.trim())return;let e=ew(eO)===ew(eT.en);eR(e),e&&(0,em.P)(20,"tutor")},eY=e=>{let t=e.trim();if(!t)return;if(eK({role:"user",text:t}),ey(""),/رها کن|انصراف/.test(t)&&eq){ez(null),eK({role:"tutor",text:"باشه، تمرین را رها کردیم. هر وقت خواستی دوباره بگیر! 😊"});return}if(/مرور غلط‌ها|غلط‌های آزمون/.test(t)&&eS.length)return void eK({role:"tutor",text:`📌 نکته‌هایی که در آزمون آخر لغزید:
${eS.slice(0,5).map((e,t)=>`${t+1}) ${e}`).join("\n")}

هر یک را یک بار بلند بخوان، بعد دوباره آزمون بده! 💪`});if(eq){let e=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),n=e(eq.en).split(" ").filter(Boolean),l=e(t).split(" ").filter(Boolean),i=n.filter(e=>l.includes(e)).length,a=n.length?i/n.length:0,r=l.filter(e=>!n.includes(e)).length;if(a>=.75&&l.length>=n.length-2&&r<=Math.max(2,n.length/2)){(0,em.P)(20,"tutor"),(0,em.j)(eq.en),eK({role:"tutor",text:`🎉 آفرین! جملهٔ درست:
✅ ${eq.en}
(${eq.fa})
💡 ${eq.tip}`,speakEn:eq.en,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}}),ez(null),ej(["✍️ تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"]);return}let s=eq.tries+1;s>=2?((0,em.j)(eq.en),eK({role:"tutor",text:`💪 نزدیک بود! الگوی درست:
✅ ${eq.en}
(${eq.fa})
💡 ${eq.tip}

همین جمله را ۳ بار بلند بگو، بعد تمرین بعدی!`,speakEn:eq.en}),ez(null),ej(["✍️ تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"])):(eK({role:"tutor",text:`🤔 هنوز یک چیز کم است! یادآوری:
${eq.formula}
معنی به فارسی: \xab${eq.fa}\xbb
یک بار دیگر امتحان کن — ${Math.round(100*a)}٪ واژه‌های الگو را درست آورده‌ای 💡`}),ez({...eq,tries:s}));return}if(/تمرین ترجمه|تمرین جمله|جمله.?سازی|ترجمه بده|ساخت جمله تمرین/i.test(t)){let e=ev(W.z);ez({id:e.id,fa:e.exFa,en:e.exEn,formula:e.formula,tip:e.tip,tries:0}),eK({role:"tutor",text:`✍️ تمرین جمله‌سازی (${e.level}):
این فکر را به انگلیسی بساز:
\xab${e.exFa}\xbb

یادآوری: ${e.formula}
فقط جملهٔ انگلیسی را بنویس، من تصحیح می‌کنم! 🎯`});return}if(/دیکته|املا بگیر|گوش بده و بنویس/.test(t))return void eX();if(/تدریس|قدم.?به.?قدم|درس بده/.test(t))return void(()=>{let e=d((0,em.D)(),eJ),t=m(e.level,e.pos);if(!t)return;let{b:n,u:l}=t,i=l.vocab.slice(0,4),a=[];i.forEach(e=>a.push({t:"word",en:e.en,fa:e.fa,ph:e.ph,exEn:e.exEn,emoji:e.emoji})),(0,em.Z)([...i]).slice(0,2).forEach(e=>{let t=(0,em.Z)([e.fa,...(0,em.Z)(l.vocab.filter(t=>t.en!==e.en)).slice(0,3).map(e=>e.fa)]);a.push({t:"wq",en:e.en,fa:e.fa,options:t,answer:t.indexOf(e.fa)})}),a.push({t:"story",text:l.storyEn.split(".").slice(0,2).join(". ").trim()+"."});let r=l.questions.find(e=>"reading"===e.kind)??l.questions[0];a.push({t:"sq",q:{...r,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),a.push({t:"gram"});let s=l.questions.find(e=>"grammar"===e.kind)??l.questions[1]??l.questions[0];a.push({t:"gq",q:{...s,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),a.push({t:"done"}),eM({pick:e,steps:a,i:0,picked:null,score:0,checks:0}),eK({role:"tutor",text:`📖 باشه! قدم‌به‌قدم درس \xab${e.titleFa}\xbb (${e.bookFa}) را با هم می‌خوانیم:${e.review?"\n(مرور دوباره برای قوی‌تر شدن! 💪)":""}
قدم ۱ از ${a.length}: واژه‌ها! خوب گوش بده و تکرار کن 🗣️`,speakEn:i[0]?.en}),i[0]&&(0,em.j)(i[0].en)})();if(/آزمون متضاد|تست متضاد|کوییز متضاد|متضاد.*آزمون/.test(t))return void eZ(function(e=5){let t=[...N];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t.slice(0,e).map(e=>{let t=N.filter(t=>t[3]!==e[3]).map(e=>e[3]);for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}let n=[e[3],...t.slice(0,3)];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return{qEn:`What is the opposite of "${e[0]}"?`,qFa:`متضاد \xab${e[0]}\xbb چیست؟`,options:n,answer:n.indexOf(e[3]),explainFa:`${e[0]} یعنی ${e[1]} و متضادش ${e[2]} یعنی ${e[3]}.`,bookFa:"معلم هوشمند",unitFa:"متضادها",level:0,pos:0}})}(5),"باشه! 🎯 ۵ سوال متضاد می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!");if(/آزمون (?:فعل|افعال) عبارتی|تست (?:فعل|افعال) عبارتی|کوییز (?:فعل|افعال) عبارتی/.test(t))return void eZ(V(5),"باشه! 🧩 ۵ سوال فعل عبارتی می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!");if(/آزمون (?:کلمات|واژه.?های) (?:اشتباه|گیج.?کننده)|آزمون فرق|تست فرق کلمات|کوییز کلمات/.test(t))return void eZ(K(5),"باشه! 🔀 ۵ سوال کلمات گیج‌کننده می‌پرسم. کلمهٔ درست را انتخاب کن!");if(/آزمون زمان|تست زمان|کوییز زمان|آزمون ۱۲ زمان|آزمون 12 زمان/.test(t))return void eZ(Z(5),"باشه! 🕰️ ۵ سوال زمان‌ها می‌پرسم. زمان درست را انتخاب کن!");if(/آزمون (?:افعال )?بی.?قاعده|تست (?:افعال )?بی.?قاعده|کوییز افعال/.test(t))return void eZ(U(5),"باشه! 📕 ۵ سوال فعل بی‌قاعده می‌پرسم. شکل درست را انتخاب کن!");if(/آزمون اشتباه|تست اشتباه|آزمون غلط|کوییز اشتباه/.test(t))return void eZ(X(5),"باشه! 🚫 ۵ سوال از اشتباه‌های رایج می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:هم.?نشینی|ترکیب)|تست (?:هم.?نشینی|ترکیب)|کوییز (?:هم.?نشینی|ترکیب)/.test(t))return void eZ(G(5),"باشه! 🧱 ۵ سوال هم‌نشینی می‌پرسم. ترکیب درست را انتخاب کن!");if(/آزمون (?:حرف اضافه|حروف اضافه)|تست (?:حرف اضافه|حروف اضافه)|کوییز (?:حرف اضافه|حروف اضافه)/.test(t))return void eZ(Y(5),"باشه! 📍 ۵ سوال حرف اضافه می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:کلمه.?های? ربط|کلمات ربط|پیوند)|تست (?:کلمه.?های? ربط|کلمات ربط|پیوند)|کوییز (?:کلمه.?های? ربط|کلمات ربط|پیوند)/.test(t))return void eZ(ee(5),"باشه! 🔗 ۵ سوال کلمه‌های ربط می‌پرسم. جای خالی را پر کن!");if(/آزمون (?:الگوی فعل|مصدر|gerund)|تست (?:الگوی فعل|مصدر)|کوییز (?:الگوی فعل|ing)/.test(t))return void eZ(et(5),"باشه! 🧩 ۵ سوال الگوی فعل می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:ساختار جمله|ترتیب کلمات|جمله.?سازی)|تست (?:ساختار جمله|جمله.?سازی)|کوییز (?:ساختار جمله|جمله.?سازی)/.test(t))return void eZ(en(5),"باشه! 🏗️ ۵ سوال ساختار جمله می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:ساخت واژه|پیشوند|پسوند|ریشه)|تست (?:ساخت واژه|پیشوند|پسوند|ریشه)|کوییز (?:ساخت واژه|پیشوند|پسوند|ریشه)/.test(t))return void eZ(el(5),"باشه! 🧬 ۵ سوال ساخت واژه می‌پرسم. معنی درست را انتخاب کن!");if(/آزمون (?:امل|هجی)|تست (?:امل|هجی)|کوییز (?:امل|هجی)/.test(t))return void eZ(ei(5),"باشه! 🔤 ۵ سوال املا می‌پرسم. شکل درست را انتخاب کن!");if(/آزمون (?:تلفظ|جفت صدا)|تست (?:تلفظ|جفت صدا)|کوییز (?:تلفظ|جفت صدا)/.test(t))return void eZ(ea(5),"باشه! 🎧 ۵ سوال تلفظ مقایسه‌ای می‌پرسم. معنی درست را انتخاب کن!");if(/آزمون (?:نوشتار|کلمات کلیدی)|تست نوشتار|کوییز نوشتار/.test(t))return void eZ(er(5),"باشه! ✉️ ۵ سوال عبارت‌های نوشتاری می‌پرسم. عبارت مناسب را انتخاب کن!");if(/آزمون (?:درک مطلب|خواندن|متن)|تست (?:درک مطلب|خواندن)|کوییز (?:درک مطلب|خواندن)/.test(t))return void eZ(es(5),"باشه! 📖 ۵ سوال درک مطلب از متن‌های درجه‌بندی‌شده می‌پرسم!");if(/آزمون ترکیبی|آزمون جامع|تست ترکیبی/.test(t))return void eZ(function(e=5){let t=[V,K,Z,U,X,G,Y,ee,et,en,el,ei,ea,er,es];return J(t,Math.min(e,t.length)).flatMap(e=>{if(e!==K)return e(1);let t=K(5)[0],n=J(M.N.filter(e=>!t.options.includes(e.a.w)&&!t.options.includes(e.b.w)).flatMap(e=>[e.a.w,e.b.w]).filter(e=>!t.options.includes(e)),2),l=H([...t.options,...n]);return[{...t,options:l,answer:l.indexOf(t.options[t.answer])}]})}(5),"باشه! 🎯 ۵ سوال ترکیبی از موضوعات گوناگون می‌پرسم!");if(/آزمون|تست|کوییز|امتحان|از من (?:یک )?سوال بپرس/.test(t)){let e=function(e,t=5){let n=[{re:/سخت|پیشرفته|سطح (۴|4|۵|5)|B1|A2\+/,levels:[4,5],label:"سخت (سطح ۴ و ۵)"},{re:/متوسط|سطح (۲|2|۳|3)|A1|A2/,levels:[2,3],label:"متوسط (سطح ۲ و ۳)"},{re:/آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/,levels:[0,1],label:"آسان (استارتر و سطح ۱)"}].find(t=>t.re.test(e));if(!n)return null;let l=[];i.f.forEach(e=>{n.levels.includes(e.level)&&e.units.forEach(t=>t.questions.forEach(n=>l.push({...n,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})))});let a=[...l];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return{list:a.slice(0,t),label:n.label}}(t);return e?void eZ(e.list,`باشه! 🎯 ۵ سوال ${e.label} می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!`):void eZ()}let n=(0,em.D)(),l=(0,em.F)(),g={done:n,cefr:eJ,ctx:eD,name:l.name,stats:{done:Object.keys(n).length,streak:l.streak||0}},Q=function(e,t={}){var n,l;let a=e.trim(),r=t.ctx??null;if(!a)return null;if(r?.kind==="topic"){if(/مثال (?:بیشتر|دیگه|دیگری|بده)|نمونه بده|چند مثال/.test(a))return ec({text:`📚 مثال‌های \xab${r.label}\xbb:
${r.examples.map(e=>`• ${e}`).join("\n")}${r.tip?`

💡 ${r.tip}`:""}`,speakEn:r.examples[0]??r.speakEn,link:r.link,chips:["ساده‌تر بگو ✨","آزمونش بگیر 📝","دوباره بگو 🔁"]},r);if(/ساده.?تر|خلاصه|کوتاه.?تر|مثل بچه|توضیح ساده/.test(a)){let e=r.examples[0]??"";return ec({text:`✨ خیلی ساده دربارهٔ \xab${r.label}\xbb:
${r.summary}${e?`

مثال: ${e}`:""}${r.tip?`
💡 ${r.tip}`:""}

همین یک مثال را ۵ بار بلند بگو، کافی است! 💪`,speakEn:e||r.speakEn,link:r.link,chips:["مثال بده 📚","آزمونش بگیر 📝","دوباره بگو 🔁"]},r)}if(/آزمونش بگیر|آزمون (?:همین|این) موضوع|تستش بگیر|آزمون همین/.test(a)){let e=r.quiz??(n=r.label,/هم.?نشینی/.test(n)?G(5):/حرف اضافه/.test(n)?Y(5):/کلمه.? ربط/.test(n)?ee(5):/الگوی فعل/.test(n)?et(5):/ساختار جمله/.test(n)?en(5):/ساخت واژه/.test(n)?el(5):/امل|هجی/.test(n)?ei(5):/تلفظ|صدای/.test(n)?ea(5):/نوشتاری/.test(n)?er(5):/درک مطلب|متن/.test(n)?es(5):/فعل عبارتی/.test(n)?V(5):/زمان/.test(n)?Z(5):/بی.?قاعده/.test(n)?U(5):/اشتباه/.test(n)?X(5):K(5));return ec({text:`🎯 باشه! ۵ سوال دقیقاً دربارهٔ \xab${r.label}\xbb می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,startQuiz:e,chips:["مثال بده 📚","ساده‌تر بگو ✨","دوباره بگو 🔁"]},r)}if(/سطحش|چه سطح|سطح.*(?:چیه|چیست|کدام)|سختی اش/i.test(a))return ec({text:`📊 سطح \xab${r.label}\xbb:
${r.summary}

اگر تمرینش سخت بود، بگو \xabساده‌تر بگو ✨\xbb؛ اگر راحت بود، بگو \xabآزمونش بگیر 📝\xbb.`,link:r.link,chips:["ساده‌تر بگو ✨","آزمونش بگیر 📝","مثال بده 📚"]},r);if(/جمله بساز|جمله‌ای بساز|با.*جمله/i.test(a)){let e=r.examples[0]??r.speakEn??"";return ec({text:`✍️ با \xab${r.label}\xbb چنین جمله‌ای بساز:
${e}

الان همان ساختار را با فاعل خودت (I / My friend / She) دوباره بنویس! 💪`,speakEn:e||r.speakEn,link:r.link,chips:["مثال بده 📚","آزمونش بگیر 📝","ساده‌تر بگو ✨"]},r)}if(/کاربردش|چه وقتی|کی (?:از|استفاده)|کجا (?:از|استفاده)/i.test(a))return ec({text:`🧭 کاربرد \xab${r.label}\xbb:
${r.summary}${r.tip?`

💡 ${r.tip}`:""}

${r.examples[0]??""}`,speakEn:r.examples[0]??r.speakEn,link:r.link,chips:["مثال بده 📚","آزمونش بگیر 📝","ساده‌تر بگو ✨"]},r);if(/دوباره|تکرار کن|بازگو|از اول/.test(a))return ec({text:`${r.summary}${r.examples.length?`

${r.examples.join("\n")}`:""}${r.tip?`

💡 ${r.tip}`:""}`,speakEn:r.speakEn??r.examples[0],link:r.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},r)}if(/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(a))return ep({text:`👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,link:{href:"/parents",label:"راهنمای کامل والدین 👪"},chips:["👶 نکته‌های کودکان","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},r);if(/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(a))return ep({text:`🗣️ کتابچهٔ جمله‌های کاربردی: ${s.H.length+eh.K.length} جملهٔ ضروری در ${s.Y.length+eh.e.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},r);if(/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(a)&&!/والدین|والد|کودک|بچه|فرزند/.test(a)){let e,t=x.j.reduce((e,t)=>e+t.lines.length,0),n=0;return i.f.forEach(e=>e.units.forEach(e=>{n+=e.questions.length})),ep({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${(e=b.r.length,i.f.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length})),e)} واژه)
📚 ${e$()} درس و داستان • ${n} تست
🧠 گرامر: ${e$()} درس کتاب + ${eb.q.length} برگهٔ تکمیلی + ${q.V.length} زمان با فرمول و مثال
🧩 ${C.x.length} فعل عبارتی + ${o.J.length} اصطلاح • 🔀 ${ef.c.confusingPairs} جفت کلمهٔ گیج‌کننده
🚫 ${A.g.length} اشتباه رایج • 📕 ${z.B.length} فعل بی‌قاعده
🧱 ${P.T.length} هم‌نشینی • 📍 ${S.W.length} حرف اضافه • 🔗 ${L.o.length} کلمهٔ ربط • 🧩 ${T.v.length} الگوی فعل
🏗️ ${W.z.length} الگوی جمله • 🧬 ${O.D.length} پیشوند/پسوند/ریشه
🔤 ${_.y.length} قاعدهٔ املا • 🎧 ${B.m.length} جفت صدا • ✉️ ${R.q.length} قالب نوشتاری • 📖 ${D.I.length} متن خواندنی (${ef.c.readingQuestions} سؤال)
🗣️ ${s.H.length+eh.K.length} جملهٔ کاربردی • ${t} جملهٔ موقعیتی در ${x.j.length} موقعیت
✍️ ${h.i.length} موضوع نوشتن • 💡 ${eo.u.length} نکتهٔ یکتای یادگیری در ${eo.t.length} دسته
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه

📱 راهنمای سریع اپ: \xabاز صفر شروع کن\xbb → beginner • \xabمسیر صفر تا صد\xbb → journey • \xabبرنامه امروز\xbb → برنامهٔ روز • \xabاز من آزمون بگیر\xbb → آزمون • \xabتدریس قدم‌به‌قدم\xbb → درس تعاملی • \xabنقش‌بازی\xbb → تمرین مکالمه

فقط بپرس! مثلاً: \xabمعنی get over\xbb، \xabفرق affect و effect\xbb، \xabحال کامل استمراری\xbb، \xabگذشتهٔ go\xbb، \xabترکیب‌های make\xbb، \xabحرف اضافهٔ depend\xbb، \xabفرق however و but\xbb، \xabبعد از enjoy چی میاد؟\xbb، \xabشرطی نوع سوم\xbb، \xabپسوند -ness\xbb، \xabاملای because\xbb، \xabفرق v و w\xbb، \xabقالب ایمیل رسمی\xbb، \xabمتن A2 بخوان\xbb، \xabبرنامه ۲۰ دقیقه برای مکالمه\xbb`,link:{href:"/journey",label:"مسیر کامل صفر تا صد 🧭"},chips:["🧩 فعل عبارتی","🔀 فرق کلمات","🕰️ ۱۲ زمان","💡 یه نکته بگو"]},r)}if(/\b(?:in|on|at)\b.*\b(?:in|on|at)\b/i.test(a)&&/فرق|تفاوت|زمان|مکان|difference/i.test(a)||/^in[\s,،/]+on[\s,،/]+at/i.test(a.trim()))return ep({text:`📍 قاعدهٔ سریع in / on / at:

🕰️ زمان:
• in — ماه، فصل، سال، بخش بزرگِ روز (in July, in 2024, in the morning)
• on — روز، تاریخ، مناسبتِ دارای day (on Monday, on June 5, on my birthday)
• at — ساعت دقیق، شب، تعطیلات بدون day (at 7:30, at night, at Christmas)

📍 مکان:
• in — داخل فضای بسته، شهر و کشور (in the room, in Tehran)
• on — روی سطح یا خیابان (on the table, on Main Street)
• at — نقطهٔ دقیق (at the door, at the bus stop)

💡 \xabصبحِ دوشنبه\xbb می‌شود on Monday morning، چون day مشخص است.`,speakEn:"in July, on Monday, at 7:30",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},r);let f=(0,W.o)(a);if(f){let e;return e={kind:"topic",label:`ساختار جمله: ${f.fa}`,summary:`🏗️ ${f.fa}
فرمول: ${f.formula}`,examples:[`${f.exEn}
${f.exFa}`],tip:f.tip,speakEn:f.exEn,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}},ec({text:`🏗️ ${f.fa} (${f.level}) — ${f.cat}
فرمول: ${f.formula}

✅ ${f.exEn}
${f.exFa}${f.wrongEn?`
❌ ${f.wrongEn}`:""}

💡 ${f.tip}`,speakEn:f.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/ساختار جمله|ترتیب کلمات|الگوی جمله|جمله.?سازی|sentence (?:structure|pattern)|word order/i.test(a)){let e=W.b.map(e=>`${e} (${W.z.filter(t=>t.cat===e).length})`).join(" • "),t=eu(W.z,5);return ep({text:`🏗️ ${W.z.length} الگوی جمله از A1 تا C1:
${e}

چند نمونه:
${t.map(e=>`• ${e.fa}: ${e.exEn}`).join("\n")}

بپرس: \xabشرطی نوع سوم\xbb، \xabمجهول حال ساده\xbb، \xabترتیب چند صفت\xbb یا \xabسؤال غیرمستقیم\xbb.`,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"},chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},{kind:"topic",label:"ساختار جمله",summary:`🏗️ ${W.z.length} الگوی جمله از A1 تا C1`,examples:W.z.slice(0,3).map(e=>`${e.exEn}
${e.exFa}`),link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}})}let p=(0,O.c)(a);if(p){let e;return e={kind:"topic",label:`${p.kind} ${p.en}`,summary:`🧬 ${p.en} (${p.kind}) = ${p.fa}
${p.base} + ${p.en} → ${p.derived} = ${p.derivedFa}`,examples:[`${p.exEn}
${p.exFa}`],tip:p.note,speakEn:p.derived,link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"}},ec({text:`🧬 ${p.en} (${p.kind}) = ${p.fa}
${p.base} + ${p.en} → ${p.derived} = ${p.derivedFa}

${p.exEn}
${p.exFa}${p.note?`

💡 ${p.note}`:""}`,speakEn:p.derived,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/پیشوند|پسوند|ریشه.?شناسی|ساخت واژه|word formation|prefix|suffix|affix/i.test(a)){let e=O.x.filter(e=>"همه"!==e).map(e=>`${e} (${O.D.filter(t=>t.kind===e).length})`).join(" • "),t=eu(O.D,6);return ep({text:`🧬 ${O.D.length} پیشوند، پسوند و ریشه:
${e}

چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa} (${e.base} → ${e.derived})`).join("\n")}

بپرس: \xabمعنی un-\xbb، \xabپسوند -ness\xbb یا \xabریشهٔ port\xbb.`,link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"},chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},{kind:"topic",label:"ساخت واژه",summary:`🧬 ${O.D.length} پیشوند، پسوند و ریشه`,examples:O.D.slice(0,3).map(e=>`${e.en} = ${e.fa} (${e.base} → ${e.derived})`),link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"}})}let c=/(?:^|[\s،«»])امل(?:ای|ا|ی|\s|$)|هجی|چگونه نوشته|چطوری نوشته|نوشته می.?شود|غلط املای|اشتباه املای|درست نوشتن|جمع اسم|انگلیسی.*آمریکایی|بریتانیایی.*آمریکایی|spelling|correct spelling/i.test(a),$=_.y.find(e=>e.wrong&&e.wrong.length>=6&&RegExp(`(^|[^a-z])${e.wrong.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}([^a-z]|$)`,"i").test(a)),u=/^(?:جمع|plural)\s+[a-z]+/i.test(a.trim())?_.y.find(e=>e.head===(/y\b/i.test(a)?"y → ies":/[xschz]\b/i.test(a)?"plural +es":/f\b/i.test(a)?"f / fe → ves":"plural +s")):void 0,m=_.y.find(e=>"انگلیسی / آمریکایی"===e.kind&&(a.toLowerCase().includes(e.head.toLowerCase())||a.toLowerCase().includes(e.right.toLowerCase())&&a.toLowerCase().includes(e.wrong.toLowerCase()))),g=u??m??(c?(0,_.o)(a):$);if(g){let e;return e={kind:"topic",label:`املای ${g.right}`,summary:`🔤 ${g.right} (درست) ❌ ${g.wrong}
${g.fa}: ${g.rule}`,examples:[g.exEn],tip:g.tip,speakEn:g.exEn,link:{href:"/spelling",label:"همهٔ قواعد املا 🔤"}},ec({text:`🔤 ${g.head} — ${g.fa}
✅ درست: ${g.right}
❌ غلط رایج: ${g.wrong}

${g.rule}

${g.exEn}
${g.exFa}${g.tip?`

💡 ${g.tip}`:""}`,speakEn:g.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(c){let e=eu(_.y,6);return ep({text:`🔤 ${_.y.length} قاعده و واژهٔ املایی در ${_.d.length} دسته (${_.d.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.right} ❌ ${e.wrong} — ${e.fa}`).join("\n")}

بپرس: \xabاملای because\xbb، \xabجمع city\xbb، \xabپسوند -able\xbb یا \xabcolour یا color\xbb.`,link:{href:"/spelling",label:"همهٔ قواعد املا 🔤"},chips:["🔤 املا","آزمون املا 📝","🎧 تلفظ مشابه"]},r)}let k=/تلفظ|فرق|تفاوت|چطوری.*(?:بگم|تلفظ)|چگونه.*(?:بگم|تلفظ)|جفت صدا|minimal pair|pronounce/i.test(a)?(0,B.s)(a):void 0;if(k){let e;return e={kind:"topic",label:`تلفظ ${k.a} در برابر ${k.b}`,summary:`🎧 ${k.a} در برابر ${k.b} — ${k.title}
👄 ${k.mouth}`,examples:k.pairs.map(e=>`${e.a} = ${e.aFa}  ↔  ${e.b} = ${e.bFa}`),tip:k.l1Tip,speakEn:k.pairs[0]?.a,link:{href:"/minimal-pairs",label:"همهٔ حداقل جفت‌ها 🎧"}},ec({text:`🎧 ${k.a} در برابر ${k.b} — ${k.title}
👄 ${k.mouth}

${k.pairs.map(e=>`• ${e.a} (${e.aFa})  ↔  ${e.b} (${e.bFa})`).join("\n")}

⚠️ ${k.l1Tip}

${k.sentence}
${k.sentenceFa}`,speakEn:`${k.pairs[0]?.a}, ${k.pairs[0]?.b}`,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/حداقل جفت|جفت.?های? صدا|صداهای? مشابه|تلفظ فارسی.?زبان/i.test(a)){let e=eu(B.m,4);return ep({text:`🎧 ${B.m.length} جفت صدای پراشتباه برای فارسی‌زبانان:
${e.map(e=>`• ${e.a} / ${e.b} — ${e.title}`).join("\n")}

بپرس: \xabفرق v و w\xbb، \xabتلفظ th\xbb، \xabفرق ship و sheep\xbb یا \xabتلفظ p و b\xbb.`,link:{href:"/minimal-pairs",label:"همهٔ حداقل جفت‌ها 🎧"},chips:["🎧 تلفظ مشابه","آزمون تلفظ 📝","🔤 املا"]},r)}let w=/قالب|الگوی نوشت|الگوی ایمیل|چطور.*(?:ایمیل|نامه|انشا|پاراگراف|رزومه).*نویس|چگونه.*(?:ایمیل|نامه|انشا|رزومه).*نویس|نوشتن (?:ایمیل|نامه|انشا|رزومه|خلاصه)|آیلتس.*(?:انشا|task|نوشت)|انشا.*آیلتس|cover letter|writing template|\bcv\b|رزومه/i.test(a),v=w?(0,R.t)(a):void 0;if(v){let e;return e={kind:"topic",label:`الگوی نوشتاری ${v.fa}`,summary:`✉️ ${v.fa} (${v.title}) — ${v.when}`,examples:v.phrases.slice(0,4),tip:v.checklist[0],speakEn:v.phrases[0],link:{href:"/writing-templates",label:"همهٔ الگوهای نوشتاری ✉️"}},ec({text:`✉️ ${v.fa} — ${v.title} (${v.level})
🕰️ ${v.when}

🧱 مراحل:
${v.structure.map((e,t)=>`${t+1}) ${e}`).join("\n")}

📝 قالب:
${v.template}

🔑 عبارت‌های کلیدی:
${v.phrases.slice(0,5).map(e=>`• ${e}`).join("\n")}

✅ ${v.checklist.join(" | ")}`,speakEn:v.phrases[0],link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(w){let e=eu(R.q,6);return ep({text:`✉️ ${R.q.length} قالب آماده در ${R.W.length} دسته (${R.W.join("، ")}):
${e.map(e=>`• ${e.fa} (${e.level}) — ${e.title}`).join("\n")}

بپرس: \xabقالب ایمیل رسمی\xbb، \xabانشای آیلتس opinion\xbb، \xabقالب رزومه\xbb یا \xabچطور نامهٔ شکایت بنویسم؟\xbb.`,link:{href:"/writing-templates",label:"همهٔ الگوهای نوشتاری ✉️"},chips:["✉️ الگوی نوشتاری","آزمون نوشتار 📝","✍️ تصحیح جمله"]},r)}if(/متن|خواندن.*متن|درک مطلب|یک داستان.*سطح|reading passage/i.test(a)){let e=D.c.find(e=>RegExp(`\\b${e}\\b`,"i").test(a)),t=(0,D.J)(a),n=t??eu(D.I.filter(t=>!e||t.level===e),1)[0];if(n&&(t||/بخوان|بده|درجه|سطح|درک مطلب|خواندن|reading/i.test(a)))return function(e,t=!1){let n={kind:"topic",label:`متن ${e.titleFa}`,summary:`📖 ${e.titleFa} (${e.level}): ${e.text.slice(0,220)}…`,examples:e.gloss.map(e=>`${e.en} = ${e.fa}`),tip:e.titleFa,speakEn:e.text,link:{href:"/reading",label:"همهٔ متن‌های خواندنی 📖"}};return ec({text:`📖 ${e.titleFa} (${e.level} • ${e.topic})
${e.title}

${e.text}

🇮🇷 ترجمه:
${e.textFa}

📕 واژه‌های کلیدی:
${e.gloss.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}`,speakEn:e.text,link:n.link,startQuiz:t?e.questions.map(t=>({...t,bookFa:"درک مطلب 📖",unitFa:`${e.level} • ${e.titleFa}`,level:0,pos:0})):void 0,chips:["آزمون درک مطلب 📝","ساده‌تر بگو ✨","مثال بده 📚"]},n)}(n,/سؤال|آزمون|تست/.test(a))}if(/جمله.{0,4}ساز.*(?:با|برای|درباره)|با.*(?:کلمه|واژه|ترکیب|فعل).*جمله/i.test(a)){let e=function(e){let t=e.toLowerCase().replace(/.*(?:با|برای|درباره)\s+/,"").replace(/[؟?!.]/g,"").trim();if(t.length<2)return null;let n=P.T.filter(e=>e.en.toLowerCase().includes(t)||e.fa.includes(t)),l=C.x.filter(e=>e.en.toLowerCase().includes(t)||e.fa.includes(t)),i=L.o.filter(e=>e.word.toLowerCase()===t||e.fa.includes(t)),a=[...n.slice(0,2).map(e=>`🧱 ${e.en} = ${e.fa}
${e.exEn}
${e.exFa}`),...l.slice(0,2).map(e=>`🧩 ${e.en} = ${e.fa}
${e.exEn}`),...i.slice(0,1).map(e=>`🔗 ${e.word} = ${e.fa}
${e.exEn}
${e.exFa}`)];return a.length?ep({text:`✍️ جمله‌هایی با \xab${t}\xbb:

${a.join("\n\n")}

یکی را انتخاب کن، با فاعلِ خودت دوباره بساز! 💪`,speakEn:a[0].split("\n")[1]??t,link:{href:"/sentence-builders",label:"الگوهای جمله 🏗️"},chips:["تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"]},null):null}(a);if(e)return e}if(/^(?:ادامه بده|درس بعدی|بعدی|مرور کن|یه درس بده)$/i.test(a)){let e=d(t.done??{},t.cefr);return ep({text:`📚 ${/مرور/.test(a)?"مرورِ امروز":"قدم بعدی تو"}: درس \xab${e.titleFa}\xbb از ${e.bookFa}${e.review?" (مرور)":""}.

پس از خواندن، بگو \xabتدریس قدم‌به‌قدم\xbb تا با هم تمرین کنیم یا \xabاز من آزمون بگیر 📝\xbb تا بسنجیم.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.titleFa}\xbb 📖`},chips:["تدریس قدم‌به‌قدم","از من آزمون بگیر 📝","💡 یه نکته بگو"]},r)}let E=/فرق|تفاوت|difference/i.test(a),F=(0,M.K)(a);if(F)return ep({text:`🔀 ${F.a.w} یا ${F.b.w}؟

• ${F.a.w} = ${F.a.fa}
  ${F.a.exEn}
  ${F.a.exFa}
• ${F.b.w} = ${F.b.fa}
  ${F.b.exEn}
  ${F.b.exFa}

💡 ${F.tip}`,speakEn:F.a.exEn,link:{href:"/confusing-words",label:"همهٔ کلمات گیج‌کننده 🔀"},chips:["🔀 فرق کلمات","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},r);if(E){let e=(0,q.Q)(a);if(e.length>=2){let t=e.map(e=>`${e.emoji} ${e.fa} (${e.en}):
  فرمول: ${e.formula.pos}
  کاربرد: ${e.use[0]}
  کلیدواژه: ${e.keys.slice(0,3).join(" • ")}
  مثال: ${e.examples[0].en}`).join("\n");return ep({text:`⚖️ فرق این دو زمان:
${t}

💡 ساده‌ترین راه تشخیص: به کلیدواژه‌ها و \xabنتیجه یا مدت\xbb نگاه کن.`,speakEn:e[0].examples[0].en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},r)}let t=(0,z.I)(a);if(t){let e=[...new Set([t.b,...t.p.split("/"),...t.pp.split("/")])],n=a.toLowerCase();if(e.filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(n)).length>=2)return ep({text:`📕 ${t.b} – ${t.p} – ${t.pp} (${t.fa})

• شکل اول (${t.b}) برای حال ساده: I ${t.b}…
• شکل دوم (${t.p}) برای گذشتهٔ ساده: I ${t.p}…
• شکل سوم (${t.pp}) برای حال کامل و مجهول: I have ${t.pp}…`,speakEn:`${t.b}. ${t.p}. ${t.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},r)}let n=(a.toLowerCase().match(/[a-z]+/g)??[]).filter(e=>e.length>1);if(n.length>=2){let e=A.g.filter(e=>{let t=`${e.wrong} ${e.right} ${e.fa} ${e.tip}`;return n.every(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(t.toLowerCase()))}).slice(0,2);if(e.length)return ep({text:`⚖️ ${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}
💡 ${e.tip}`).join("\n\n")}`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["🚫 اشتباه رایج","🔀 فرق کلمات","از من آزمون بگیر 📝"]},r)}let l=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return[];let n=[];for(let e of C.x)RegExp(`(^| )${e.en}( |$)`).test(t)&&n.push(e);for(let e of o.J)"فعل عبارتی"===e.kind&&RegExp(`(^| )${e.en.toLowerCase()}( |$)`).test(t)&&n.push({en:e.en,fa:e.fa,exEn:e.exEn,exFa:e.exFa,level:e.level});return n}(a);if(l.length>=2){let e=l.slice(0,3).map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n");return ep({text:`⚖️ فرق این فعل‌های عبارتی:
${e}`,speakEn:l[0].exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},r)}if(1===l.length)return ed(l[0],r)}else{let e=(0,C.m)(a);if(e)return ed(e,r);if(/فعل.?های? عبارتی|افعال عبارتی|phrasal|فعل عبارتی/i.test(a)){let e=(0,C.H)(a);if(e){let t=C.x.filter(t=>t.base===e.base),n=t.slice(0,8);return ep({text:`🧩 فعل‌های عبارتی با \xab${e.base}\xbb (${t.length} مورد):
${n.map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}

در کل ${ef.c.phrasalAll} فعل عبارتی داری (شامل ${ef.c.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها).`,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","🔀 فرق کلمات"]},r)}let t=eu(C.x,5);return ep({text:`🧩 ${C.x.length} فعل عبارتی پرکاربرد (به‌علاوهٔ ${ef.c.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

مثلاً بپرس: \xabمعنی get over چیه؟\xbb یا \xabفعل‌های عبارتی با take\xbb.`,link:{href:"/phrasal-verbs",label:"باز کردن فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},r)}if(/معنی|یعنی|چیه|چیست|ترجمه|what does|mean/i.test(a)){let e=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return;let n=o.J.find(e=>"فعل عبارتی"===e.kind&&t.includes(e.en.toLowerCase()));return n?{en:n.en,fa:n.fa,literal:n.literal,exEn:n.exEn,exFa:n.exFa,level:n.level}:void 0}(a);if(e)return ep({text:`🧩 ${e.en} = ${e.fa}${e.literal?`
${e.literal}`:""}

مثال: ${e.exEn}
${e.exFa}`,speakEn:e.en,link:{href:"/idioms",label:"اصطلاح‌ها و فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},r)}if(/۱۲ زمان|12 زمان|زمان.?های? انگلیسی|چند زمان|tenses|زمان.?ها را/.test(a)){let e=q.V.map(e=>`${e.emoji} ${e.fa} (${e.level}) — ${e.formula.pos}`).join("\n");return ep({text:`🕰️ ${q.V.length} زمان انگلیسی با فرمول، مثال و اشتباه رایج:
${e}

با ۴ زمان اول ۸۰٪ مکالمهٔ روزمره را می‌زنی؛ بقیه را کم‌کم اضافه کن.`,link:{href:"/tenses",label:"دیدن ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","📕 افعال بی‌قاعده"]},r)}let t=(0,q.Y)(a);if(t){let e;return e=t.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n"),ep({text:`${t.emoji} ${t.fa} (${t.en}) — سطح ${t.level}
✅ مثبت: ${t.formula.pos}
❌ منفی: ${t.formula.neg}
❓ سؤال: ${t.formula.q}

🎯 کاربرد:
${t.use.map(e=>`• ${e}`).join("\n")}

🔑 کلیدواژه‌ها: ${t.keys.join(" • ")}

مثال‌ها:
${e}

🚫 اشتباه رایج: ${t.mistake}
💡 ${t.tip}`,speakEn:t.examples[0]?.en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},r)}if(/(?:گذشتهٔ?|شکل (?:دوم|سوم)|قسمت (?:دوم|سوم)|صرف|past|v2|v3|بی.?قاعده|irregular)/i.test(a)){let e=(0,z.I)(a);if(e)return ep({text:`📕 ${e.b} – ${e.p} – ${e.pp}
معنی: ${e.fa}
الگو: ${e.pattern}

شکل دوم برای گذشتهٔ ساده (I ${e.p}…) و شکل سوم برای حال کامل و مجهول (I have ${e.pp}…) به کار می‌رود.`,speakEn:`${e.b}. ${e.p}. ${e.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},r);if(/بی.?قاعده|irregular/i.test(a)){let e=eu(z.B,4).map(e=>`• ${e.b} – ${e.p} – ${e.pp} (${e.fa})`).join("\n");return ep({text:`📕 ${z.B.length} فعل بی‌قاعده در ۴ الگو: AAA (هر سه یکی)، ABB (دوم و سوم یکی)، ABC (هر سه متفاوت) و ABA (اول و سوم یکی).
${e}

بپرس: \xabگذشتهٔ go چیه؟\xbb یا \xabشکل سوم eat\xbb.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},r)}}}let j=(0,P.c)(a);if(j){let e;return e={kind:"topic",label:`هم‌نشینی ${j.en}`,summary:`🧱 ${j.en} = ${j.fa}`,examples:[`${j.exEn}
${j.exFa}`],tip:j.note,speakEn:j.en,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"}},ec({text:`🧱 ${j.en} = ${j.fa}
${j.exEn}
${j.exFa}${j.note?`

💡 ${j.note}`:""}`,speakEn:j.en,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/هم.?نشین|ترکیب.?های?|ترکیب (?:کلمه|واژه)|collocation|کالوکیشن/i.test(a)){let e=(0,P._)(a);if(e){let t=P.T.filter(t=>t.verb===e.verb),n=P.C.find(t=>t.verb===e.verb);return ep({text:`🧱 هم‌نشینی‌های \xab${e.verb}\xbb (${t.length} مورد)${n?` — ${n.fa}`:""}:
${t.slice(0,8).map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}${t.length>8?"\n… و بقیه در صفحهٔ کامل":""}

💡 ${n?.tip??""}`,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},r)}let t=eu(P.T,6);return ep({text:`🧱 ${P.T.length} هم‌نشینی پرکاربرد در ${P.C.length} فعل (make, do, take, have, get…) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

بپرس: \xabترکیب‌های make\xbb یا \xabمعنی make a mistake\xbb.`,link:{href:"/collocations",label:"باز کردن هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},r)}if(/\b(?:since|for)\b.*\b(?:for|since)\b/i.test(a)&&/فرق|تفاوت|difference/i.test(a))return ep({text:`📍 فرق since و for:
• since = \xabازِ فلان وقت\xbb (نقطهٔ شروع): since 2020, since Monday, since I was a child
• for = \xabبه مدتِ…\xbb (طول مدت): for three years, for two hours, for a long time

✅ I have lived here for five years. / I have lived here since 2021.
❌ I have lived here since five years.

💡 امتحان سریع: اگر بتوانی بگویی \xabچقدر طول کشید؟\xbb → for؛ اگر \xabاز کی؟\xbb → since.`,speakEn:"for five years, since 2021",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},r);let I=(0,S.f)(a);if(I){let e;return e={kind:"topic",label:`حرف اضافه ${I.head}`,summary:`📍 ${I.head} = ${I.fa}`,examples:[I.exEn],tip:I.tip,speakEn:I.exEn,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"}},ec({text:`📍 ${I.head} = ${I.fa}
${I.exEn}
${I.exFa}${I.wrong?`

❌ ${I.wrong}`:""}${I.tip?`
💡 ${I.tip}`:""}`,speakEn:I.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/حرف اضافه|حروف اضافه|preposition|(?:فرق|تفاوت).*\b(?:in|on|at|since|for|by|until|during|while|ago)\b|\bin\b.*\bon\b.*\bat\b/i.test(a)){let e=/زمان|time/i.test(a)?"زمان":/مکان|place/i.test(a)?"مکان":null,t=["in","on","at","since","for","by","until","during","while","ago"].filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`,"i").test(a.toLowerCase())),n=S.W;if(t.length){let e=S.W.filter(e=>t.some(t=>e.head.toLowerCase().startsWith(`${t} `)||e.head.toLowerCase()===t));e.length&&(n=e)}else e&&(n=S.W.filter(t=>t.cat===e));let l=eu(n,6);return ep({text:`📍 ${S.W.length} حرف اضافه در ${S.G.length} دسته (${S.G.join("، ")}).

چند نمونه:
${l.map(e=>`• ${e.head} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabحرف اضافهٔ depend\xbb یا \xabgood at\xbb یا \xabin on at\xbb.`,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🧱 هم‌نشینی"]},r)}/[\u0600-\u06FF]/.test(a);let N=/بعد از|الگوی فعل|gerund|مصدر|to do|doing|ing\b|پس از/i.test(a),H=N?(0,T.s)(a):void 0;if(H){let e,t;return e=T.M.find(e=>e.kind===H.kind),t={kind:"topic",label:`الگوی فعل ${H.verb}`,summary:`🧩 ${H.verb} — ${H.form} (${e?.label??""}) = ${H.fa}`,examples:[`${H.exEn}
${H.exFa}`],tip:H.note,speakEn:H.exEn,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"}},ec({text:`🧩 ${H.verb} — ${H.form} (${e?.label??""})
${H.fa}

✅ ${H.exEn}
${H.exFa}${H.wrongEn?`
❌ ${H.wrongEn}`:""}${H.note?`

${"both-different"===H.kind?"⚠️":"💡"} ${H.note}`:""}`,speakEn:H.exEn,link:t.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},t)}if(/الگوی فعل|verb pattern|gerund|افعال (?:با|بعد از) ing|فعل.?هایی که.*ing/i.test(a)){let e=T.M.map(e=>`${e.emoji} ${e.label} (${T.v.filter(t=>t.kind===e.kind).length}): ${e.desc}`).join("\n"),t=eu(T.v,5);return ep({text:`🧩 ${T.v.length} الگوی فعل:
${e}

چند نمونه:
${t.map(e=>`• ${e.verb} — ${e.form} (${e.fa})`).join("\n")}

بپرس: \xabبعد از enjoy چی میاد؟\xbb یا \xabفرق stop doing و stop to do\xbb.`,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"},chips:["🧩 الگوی فعل","از من آزمون بگیر 📝","🔗 کلمهٔ ربط"]},r)}let J=N?[]:(0,L.Q)(a);if(J.length>=2){let e=J.slice(0,3).map(e=>`• ${e.word} = ${e.fa} (${e.register})
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n");return ep({text:`🔗 فرق این کلمه‌های ربط:
${e}`,speakEn:J[0].exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},r)}if(1===J.length){let e;return l=J[0],e={kind:"topic",label:`کلمهٔ ربط ${l.word}`,summary:`🔗 ${l.word} = ${l.fa} (${l.cat}، ${l.register})`,examples:[`${l.exEn}
${l.exFa}`],tip:l.tip,speakEn:l.exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"}},ec({text:`🔗 ${l.word} = ${l.fa}
دسته: ${l.cat} • کاربرد: ${l.register}

${l.exEn}
${l.exFa}${l.tip?`

💡 ${l.tip}`:""}`,speakEn:l.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/کلمه.?های? ربط|کلمات ربط|linking|connector|پیوند دهنده|حرف ربط|کلمهٔ ربط/i.test(a)){let e=eu(L.o,6);return ep({text:`🔗 ${L.o.length} کلمهٔ ربط در ${L.X.length} دسته (${L.X.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.word} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabفرق however و but\xbb یا \xabمعنی although\xbb.`,link:{href:"/linking-words",label:"باز کردن کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},r)}if(/اشتباه|غلط/.test(a)&&/رایج|ایرانی|شایع|متداول|ما/.test(a)){let e=eu(A.g,3);return ep({text:`🚫 ${A.g.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:
${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}`).join("\n\n")}`,link:{href:"/mistakes",label:`همهٔ ${A.g.length} اشتباه 🚫`},chips:["🚫 اشتباه رایج","از من آزمون بگیر 📝","🔀 فرق کلمات"]},r)}if(/نقش.?بازی|role.?play|مکالمه کن|با من مکالمه|تمرین مکالمه|مکالمهٔ? واقعی/i.test(a)){let e=eu(x.j,1)[0];if(e){let t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return ep({text:`🎭 نقش‌بازی — موقعیت \xab${e.titleFa}\xbb
فرض کن من طرف مقابل هستم و تو باید انگلیسی جواب بدهی. با یکی از این جمله‌ها شروع کن:
${t}

جمله‌ات را انگلیسی بنویس تا تصحیح کنم ✍️`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`همهٔ جمله‌های \xab${e.titleFa}\xbb 🗣️`},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","🗣️ جمله‌های کاربردی"]},r)}}if(/وضعیت من|کارنامه|چقدر یاد گرفتم|پیشرفتم چطور|خلاصهٔ پیشرفت/.test(a)){let e=t.stats?.done??0,n=t.stats?.streak??0,l=t.name&&"زبان‌آموز"!==t.name?t.name:"دوست من",i=ef.c.lessons?Math.round(e/ef.c.lessons*100):0;return ep({text:`📊 کارنامهٔ ${l}:
✅ درس‌های تمام‌شده: ${e} از ${ef.c.lessons} (${i}٪)
🔥 استریک: ${n} روز
🎯 سطح: ${t.cefr||"هنوز تعیین سطح نکرده‌ای"}
💡 پیشنهاد بعدی: ${e<ef.c.lessons?"یک درس تازه را با «تدریس قدم‌به‌قدم» شروع کن.":"وقتش است یک آزمون جامع بدهی و مرور کنی."}`,link:{href:"/progress",label:"داشبورد پیشرفت 📊"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},r)}if(/نکته/.test(a)&&!/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(a)&&!/نکته.*آزمون|نکته.*گرامر/.test(a)){let e=(0,eo.c)();return ep({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${eo.u.length} نکتهٔ یکتا در ${eo.t.length} دسته`,link:{href:"/tips",label:`همهٔ ${eo.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 مسیر صفر تا صد","یه کلمه یادم بده 🎲"]},r)}if(/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(a)){let e=ex.V.map(e=>`${e.emoji} ${e.cefr} (${e.titleFa}): ${e.hours} • ${e.words}`).join("\n");return ep({text:`🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${e}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,link:{href:"/journey",label:"دیدن مسیر کامل A1 تا C2 🧭"},chips:["📅 چالش ۳۰ روزه","📅 برنامه امروز","🎯 تعیین سطح"]},r)}if(/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(a)){let e=ex.O.slice(0,3).map(e=>`• روز ${e.day}: ${e.title} — ${e.task}`).join("\n");return ep({text:`📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${e}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,link:{href:"/journey",label:"شروع چالش ۳۰ روزه 📅"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","یه کلمه یادم بده 🎲"]},r)}if(/(?:برنامه|پلن).*(?:دقیقه|ساعت|آیلتس|ایلتس|تافل|مکالمه|کاری|صفر|مبتدی|کودک|شخصی|هدف)|^(?:پلن|برنامه شخصی)/i.test(a)){let e,t,n,l,i,s,o,b,x,h;return e=a.replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))),t=(e.match(/\d+/g)?.map(Number)??[]).find(e=>e>=5&&e<=240)??15,n=/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین.?المللی/i.test(a)?"exam":/مکالمه|صحبت|اسپیکینگ|روان/i.test(a)?"speaking":/کار|شغلی|ایمیل|بیزینس/i.test(a)?"work":/کودک|بچه|فرزند/i.test(a)?"kid":/صفر|مبتدی|از اول|A1/i.test(a)?"zero":"general",i=(l=e=>Math.max(2,Math.round(t*e/100)))(25),s=l(25),o=l(25),b=l(25),h=(x={zero:["🔤 الفبا و صداها + ۵ واژهٔ ساده","🃏 فلش‌کارت و تلفظ","📖 یک داستان ۴ جمله‌ای","🗣️ معرفی خودت بلند"],speaking:["🗣️ ۳ جمله دربارهٔ امروزت بلند","🎧 یک دیالوگ کوتاه و تکرار","💬 نقش‌بازی در یک موقعیت","🎙️ ضبط صدای خودت و گوش دادن"],exam:["📖 یک متن کوتاه با تایمر","📝 یک پاراگراف ۵ جمله‌ای","🎧 یک بخش شنیداری + مرور","📊 آزمون کوتاه و تحلیل غلط‌ها"],work:["✉️ یک ایمیل کوتاه","🧱 ۵ هم‌نشینی کاری","🗣️ تمرین معرفی در جلسه","📍 حرف اضافه‌های رایج ایمیل"],kid:["🎮 یک بازی واژه","🎵 یک آهنگ کوتاه","📖 یک داستان مصور","🗣️ تکرار ۳ جمله با عروسک"],general:["🃏 واژه و فلش‌کارت","🧠 یک الگوی گرامر","📖 داستان یا خواندن","🗣️ جمله‌سازی و آزمون"]})[n]??x.general,ep({text:`📅 پلن شخصی تو — هدف: ${{zero:"شروع از صفر",speaking:"روانی مکالمه",exam:"آمادگی آزمون بین‌المللی",work:"انگلیسی کاری",kid:"یادگیری کودک",general:"پیشرفت عمومی"}[n]} • ${t} دقیقه در روز
هر روز چهار تکهٔ ${i}، ${s}، ${o}، ${b} دقیقه‌ای:

۱) ${h[0]} (${i} د)
۲) ${h[1]} (${s} د)
۳) ${h[2]} (${o} د)
۴) ${h[3]} (${b} د)

🔁 شنبه تا پنجشنبه همین چرخه، جمعه فقط مرور و بازی. یک هفته دوام بیاور، بعد سطح را بالا ببر! 💪`,link:"exam"===n?{href:"/tips",label:"نکته‌های آزمون 🎓"}:{href:"/journey",label:"مسیر صفر تا صد 🧭"},chips:["📅 برنامه امروز","💡 یه نکته بگو","از من آزمون بگیر 📝"]},r)}let Q=(0,eb.T)(a);if(Q){let e=Q.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return ep({text:`🧠 ${Q.titleFa} (${Q.titleEn}) — سطح ${Q.level}
فرمول: ${Q.formula}
${Q.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${Q.mistake}`,speakEn:Q.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]},r)}if(/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(a))return ep({text:`🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,link:{href:"/journey",label:"دیدن مسیر A1 تا C2 🧭"},chips:["🎯 تعیین سطح","💡 نکتهٔ آزمون","📖 تدریس قدم‌به‌قدم"]},r);if(/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(a))return ep({text:`💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,link:{href:"/situations",label:"جمله‌های موقعیتی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💡 نکتهٔ کاری","از من آزمون بگیر 📝"]},r);if(/لهجه|آمریکایی|بریتانیایی|american|british/.test(a))return ep({text:`🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","💡 یه نکته بگو"]},r);if(/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(a))return ep({text:`🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,link:{href:"/placement",label:"شروع تعیین سطح 🎯"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","از من آزمون بگیر 📝"]},r);if(/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(a)){let e=d(t.done??{},t.cefr);return ep({text:`📚 برای تو کتاب \xab${e.bookFa}\xbb و درس \xab${e.titleFa}\xbb را پیشنهاد می‌کنم${e.review?" (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)":""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["🎯 تعیین سطح","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},r)}if(/معنی|ترجمه|یعنی/.test(a)){let e=a.replace(/[\u0600-\u06FF]/g," ").trim();if((e.match(/[A-Za-z][A-Za-z'’-]*/g)??[]).length>=2){let t=function(e){let t=e.match(/[A-Za-z][A-Za-z'’-]*/g)??[],n=[],l=0;for(let e of t){let t=y(e);t?(l+=1,n.push(`• ${e} = ${t.fa} ${t.emoji}`)):n.push(`• ${e} = ❓ (در واژه‌نامه نبود)`)}return{lines:n,known:l,total:t.length}}(e);if(t.known>0)return ep({text:`🌐 ترجمهٔ کلمه‌به‌کلمهٔ \xab${e}\xbb:
${t.lines.join("\n")}

${t.known===t.total?"همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩":`از ${t.total} کلمه، ${t.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,speakEn:e,link:{href:"/dictionary",label:"دیکشنری تصویری 📖"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},r)}}return/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(a)?ep({text:`❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},r):null}(t,g)??function(e,t={}){let n=e.trim(),l=t.ctx??null,g=(e,t)=>({...e,ctx:t});if(!n)return g({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:c},l);if(l?.kind==="word"){let e=y(l.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(n)){let t=u(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return g({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:w(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(n))return g({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},l);if(e&&/املا|هجی|اسپل/.test(n))return g({text:`✍️ املای \xab${e.en}\xbb:
${$(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:$(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(n)){let t=u(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return g({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:w(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},l)}}if(l?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(n)){let e=m(l.level,l.pos);if(e){let{b:t,u:n}=e,i=n.gExplain.split(".")[0]+".";return g({text:`🧠 خیلی ساده: ${i}
مثال: ${n.gEx[0]?.en} یعنی \xab${n.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},l)}}if(l?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(n)){let e=m(l.level,l.pos);if(e){let{b:t,u:n}=e,i=n.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🧠 ${n.gFa} — توضیح کامل:
${n.gExplain}

همه مثال‌ها:
${i}`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},l)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(n))return g({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(n)&&!(y(n)??p(n))){let e=(0,r.Q)();return g({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(n))return g({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(n))return g({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(n))return g({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(n))return g({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(n))return g({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(n)){let e=d(t.done??{},t.cefr);return g({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},l)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(n))return g({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},l);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(n)){let e=r.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,r.Q)();return g({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(n))return g({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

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

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:c},l);if(/^(سلام|hi|hello|درود|hey)/i.test(n))return g({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:c},l);let C=n.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(C){let e=C[1].replace(/[؟?!.]+$/,"").trim(),t=y(e);if(t)return g({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${v(t)}`,speakEn:t.exEn,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let n=(0,x.n)(e);if(n){let t=n.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${n.titleFa}\xbb 👇`,speakEn:n.lines[0]?.en,link:{href:`/situations#${n.id}`,label:`دیدن \xab${n.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}return g({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},l)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(n)){let e=b.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return g({text:`🗂️ واژه‌نامهٔ موضوعی: ${b.r.length} واژهٔ تازه در ${b.D.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},l)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(n)){let e=(0,x.n)(n)??(0,x.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(n))return g({text:`✍️ تمرین نوشتن: ${h.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${h.i[0].titleFa}\xbb و \xab${h.i[h.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(n))return g({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(n))return g({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},l);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(n)){let e=0,t=0,n=0;i.f.forEach(l=>l.units.forEach(l=>{e+=l.vocab.length,t+=1,n+=l.questions.length}));let a=x.j.reduce((e,t)=>e+t.lines.length,0);return g({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+b.r.length} واژه (${e} کتاب + ${b.r.length} موضوعی)
• 📖 ${t} درس و داستان
• 📝 ${n} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${s.H.length} جملهٔ کاربردی + ${a} جملهٔ موقعیتی در ${x.j.length} موقعیت
• 🧩 ${o.J.length} اصطلاح • 💡 ${r.v.length} نکته • ✍️ ${h.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},l)}if(n.includes("کلمه روز")||n.includes("کلمه امروز")){let e=j();return g({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:w(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(n)||n.includes("یادم بده")){let e,t=(e=k())[Math.floor(Math.random()*e.length)];return g({text:`🎲 کلمه شانسی: ${t.en} یعنی \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})`,speakEn:t.en,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:t.en})}if(n.includes("مرسی")||n.includes("ممنون")||n.includes("تشکر"))return g({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:c},l);if(n.includes("تلفظ مثال")||"🔊"===n)return g({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:c},l);let M=function(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let n=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),l=n(t[1]),i=n(t[2]);return l&&i?[l,i]:null}(n);if(M){let e=y(M[0]),t=y(M[1]);if(e&&t)return g({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let n=e??t,l=e?M[1]:M[0];if(n)return g({text:`⚖️ \xab${l}\xbb هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی \xab${n.en}\xbb را خوب بلدم:
• ${n.en} یعنی \xab${n.fa}\xbb ${n.emoji}
  مثال: ${n.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:n.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(n)){let e=n.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),l=t?y(t):null;if(l)return g({text:`✍️ با \xab${l.en}\xbb جمله بساز:
الگو: ${l.exEn}
(${l.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:l.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:l.en})}{let e=n.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!l&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(n)){let t=y(e[1]);if(t)return g({text:`✍️ املای \xab${t.en}\xbb:
${$(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:$(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(n)){let e=d(t.done??{},t.cefr);return g({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},l)}if(/سطح من|سطحم/.test(n)){let e=t.cefr;return g({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},l)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(n))return g({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},l);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(n)){let e=(0,r.Q)();return g({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${r.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},l)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(n)){let e=d(t.done??{},t.cefr),n=j();return g({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${n.en} یعنی \xab${n.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(n)){let e=(0,r.Q)(),n=t.name&&"زبان‌آموز"!==t.name?t.name:"عزیزم";return g({text:`🤗 اشکالی ندارد ${n}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},l)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(n))return g({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l);{let e=n.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=y(e[1]);if(t)return g({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(n))return g({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(n)&&/\s/.test(n.trim())&&n.trim().length>=6){var q;let e,t,i,a,r=(q=n.trim(),e=[],i=t=q.replace(/\s+/g," ").trim(),/\bi\b/.test(i)&&(i=i.replace(/\bi\b/g,"I"),e.push("«i» تنها همیشه بزرگ نوشته می‌شود: I")),a=i,(i=i.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==a&&e.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(i)&&(i=i[0].toUpperCase()+i.slice(1),e.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(i)||(i+=".",e.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:i,notes:e,changed:i!==t});return r.changed?g({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${r.text}
${r.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:r.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l):g({text:`🌟 جمله‌ات عالی است: \xab${n.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:n.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(n))return g({text:`🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},l);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(n))return g({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},l);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(n))return g({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/صفت‌ها|adjectives|دنیای صفت/.test(n)||/صفت/.test(n)&&!/تفضیلی|عالی|مقایسه|برترین/.test(n))return g({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},l);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=F(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(n)){let e=function(){let e=0,t=0;try{let n=(0,a.U)();i.f.forEach(l=>l.units.forEach(i=>i.vocab.forEach(i=>{t++;let a=n[`${l.slug}:${i.en}`];(!a||Date.now()>=a.next)&&e++})))}catch{t=720,e=720}return{due:e,total:t}}(),n=d(t.done??{},t.cefr);return g({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${n.titleFa}\xbb (${n.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},l)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(n)){let e=t.stats??{done:Object.keys(t.done??{}).length,streak:0},n=d(t.done??{},t.cefr);return g({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${n.titleFa}\xbb از ${n.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*n.level+n.pos}`,label:`ادامه \xab${n.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},l)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(n)){let e=i.f[Math.floor(2*Math.random())],t=e.units[Math.floor(Math.random()*e.units.length)],n=t.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),l=t.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return g({text:`🌙 قصه شب: \xab${t.sFaTitle}\xbb
${n}
${l}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:n,link:{href:`/learn/${100*e.level+t.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:t.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(n))return g({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(n))return g({text:`📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},l);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(n)){let e=function(e=5){let t=[];try{let n=(0,a.U)();i.f.forEach(l=>l.units.forEach(i=>i.vocab.forEach(i=>{if(t.length>=e)return;let a=n[`${l.slug}:${i.en}`];a&&(a.box??0)===0&&t.push({en:i.en,fa:i.fa})}))),i.f.forEach(l=>l.units.forEach(i=>i.vocab.forEach(i=>{t.length>=e||n[`${l.slug}:${i.en}`]||t.some(e=>e.en===i.en)||t.push({en:i.en,fa:i.fa})})))}catch{}return t.slice(0,e)}(5);return 0===e.length?g({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},l):g({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(n)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return g({text:`📅 امروز ${t} است!
به انگلیسی: ${n}
حالا بلند بگو: Today is ${n}! 🗣️`,speakEn:`Today is ${n}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},l)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(n)){let e=I[Math.floor(Math.random()*I.length)];return g({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},l)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(n))return g({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(n))return g({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},l);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(n))return g({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},l);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(n))return g({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},l);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(n))return g({text:`📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},l);{let e=n.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),n=function(e){let t=e.toLowerCase().trim();for(let n of N)if(n[0]===t||n[2]===t||n[1].includes(e.trim())||n[3].includes(e.trim()))return n;return null}(t);if(n)return g({text:`🔗 \xab${t}\xbb:
• ${n[0]} یعنی \xab${n[1]}\xbb 🤝
• ${n[2]} یعنی \xab${n[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${n[0]}. ${n[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l);let i=N[Math.floor(Math.random()*N.length)];return g({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${i[0]} یعنی \xab${i[1]}\xbb 🤝
• ${i[2]} یعنی \xab${i[3]}\xbb ⚡`,speakEn:`${i[0]}. ${i[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(n))return g({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},l);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(n))return g({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},l);{let e=n.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,n=e[1].trim(),i=(t=n.toLowerCase().trim(),k().find(e=>e.en.toLowerCase()===t)??null);if(i)return g({text:`✅ آفرین! املای \xab${i.en}\xbb کاملاً درست است!
یعنی \xab${i.fa}\xbb ${i.emoji}
مثال: ${i.exEn}`,speakEn:i.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:i.en});let r=function(e,t=2){let n=e.toLowerCase().trim(),l=null,i=99;for(let e of k()){let t=(0,a.W)(n,e.en.toLowerCase());t<i&&(i=t,l=e)}return i<=t?l:null}(n);return r?g({text:`🔍 نزدیک بود! \xab${n}\xbb غلط است.
✅ درستش: ${r.en} یعنی \xab${r.fa}\xbb
مثال: ${r.exEn}`,speakEn:r.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:r.en}):g({text:`🤔 \xab${n}\xbb را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(n)){let e=y(n)??p(n);if(e)return g({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:w(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(n))return g({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(n))return g({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(n))return g({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},l);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(n))return g({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(n))return g({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(n))return g({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},l);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(n))return g({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},l);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(n))return g({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(n))return g({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/شرطی|conditional|if .* would/.test(n))return g({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مجهول|passive|被動|معلوم/.test(n))return g({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(n))return g({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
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
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},l);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(n))return g({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(n))return g({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},l);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(n))return g({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},l);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(n))return g({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(n))return g({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کогда), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},l);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(n))return g({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},l);if(/خواب|sleep|استراحت|مغز/.test(n))return g({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(n))return g({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},l);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(n))return g({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(n))return g({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);let z=y(n);if(z)return g({text:`📖 ${z.en}
معنی: \xab${z.fa}\xbb
تلفظ: ${z.ph}
مثال: ${z.exEn}
(${z.exFa})
${v(z)}`,speakEn:z.en,link:w(z),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:z.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=F(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return g({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(n.includes("داستان")||n.includes("قصه")){let e,t,l,a,r=(e=E(n),t=-1,l=0,a=0,(i.f.forEach((n,i)=>n.units.forEach((n,r)=>{let s=`${n.sFaTitle} ${n.sEnTitle} ${n.titleFa} ${n.themeFa}`,o=0;for(let t of e)t.length>1&&s.includes(t)&&(o+=2*t.length);o>t&&(t=o,l=i,a=r)})),t<2)?null:{b:i.f[l],u:i.f[l].units[a]});if(r){let e=r.u.storyEn.split(".")[0]+".";return g({text:`📖 \xab${r.u.sFaTitle}\xbb (${r.u.sEnTitle})
${e}
${r.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:e,link:{href:`/learn/${100*r.b.level+r.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:r.b.level,pos:r.u.position})}let s=i.f[Math.floor(Math.random()*i.f.length)],o=s.units[Math.floor(Math.random()*s.units.length)],b=o.storyEn.split(".")[0]+".";return g({text:`📖 بذار یه داستان برات بگویم: \xab${o.sFaTitle}\xbb
${b}
${o.storyFa.split(".")[0]}.`,speakEn:b,link:{href:`/learn/${100*s.level+o.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:s.level,pos:o.position})}let A=function(e){let t=e.replace(/[۰-۹]/g,e=>f[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)),n=null,l=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(l?n=Math.min(5,Math.max(0,parseInt(l[1],10))):/استارتر|starter/i.test(t)&&(n=0),null===n)return null;let i=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return i?{level:n,pos:Math.min(15,Math.max(1,parseInt(i[1],10)))}:null}(n);if(A){let e=m(A.level,A.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(n)){let t=function(e,t,n=5){let l=m(e,t);if(!l)return[];let i=[...l.u.questions.map(e=>({...e,bookFa:l.b.titleFa,unitFa:l.u.titleFa,level:l.b.level,pos:l.u.position}))];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i.slice(0,n)}(e.b.level,e.u.position,5);if(t.length)return{...g({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:t}}return g({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},l)}}if(/اشتباه|غلط/.test(n)&&!/املا|هجی|اسپل/.test(n)){let e=function(e=5){try{if(!window.localStorage)return[];let t=new Set;for(let e=0;e<window.localStorage.length;e++){let n=window.localStorage.key(e)||"";if(n.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(n)||"[]").forEach(e=>{e&&e.qEn&&t.add(e.qEn)})}catch{}}if(!t.size)return[];let n=[];i.f.forEach(e=>e.units.forEach(l=>l.questions.forEach(i=>{t.has(i.qEn)&&n.push({...i,bookFa:e.titleFa,unitFa:l.titleFa,level:e.level,pos:l.position})})));let l=[...n];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,e)}catch{return[]}}(5);return e.length?{...g({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:e}:g({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},l)}let P=p(n);if(P)return g({text:`🔍 منظورت \xab${P.en}\xbb بود؟
معنی: \xab${P.fa}\xbb
تلفظ: ${P.ph}
مثال: ${P.exEn}
(${P.exFa})
${v(P)}`,speakEn:P.en,link:w(P),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:P.en});let S="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";return l?.kind==="word"?S=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:l?.kind==="grammar"?S=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:l?.kind==="story"&&(S=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`),g({text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${S}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...c,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"]},l)}(t,g);eH(Q.ctx),eK({role:"tutor",text:Q.text,speakEn:Q.speakEn,link:Q.link}),ej(Q.chips),Q.speakEn&&(0,em.j)(Q.speakEn),Q.startQuiz&&Q.startQuiz.length&&eZ(Q.startQuiz)},e0=e=>{if(!eI||null!==eI.picked||eI.fin)return;let t=eI.list[eI.i],n=e===t.answer;n?(0,em.P)(10,"tutor"):eL(e=>[...e,`${t.qFa} → ${t.explainFa.split("\n")[0]}`]),eN({...eI,picked:e,score:n?eI.score+1:eI.score})};(0,n.useEffect)(()=>{let e=e=>{let t=e.target;if(t&&("INPUT"===t.tagName||"TEXTAREA"===t.tagName))return;let n=["1","2","3","4"].indexOf(e.key);if(!(n<0)){if(eI&&!eI.fin&&null===eI.picked&&n<eI.list[eI.i].options.length)return void e0(n);if(eC&&null===eC.picked){let e=eC.steps[eC.i];n<("wq"===e.t?e.options.length:"sq"===e.t||"gq"===e.t?e.q.options.length:0)&&eU(n)}}};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)});let e1=eI&&!eI.fin?eI.list[eI.i]:null;return(0,t.jsxs)("div",{className:"max-w-3xl mx-auto px-4 py-6",children:[(0,t.jsxs)("div",{className:"rounded-[2rem] overflow-hidden border shadow-xl bg-white",children:[(0,t.jsxs)("div",{className:"btn-magic text-white px-6 py-4 flex items-center gap-3",children:[(0,t.jsx)("span",{className:"text-4xl anim-wiggle inline-block",children:"🦉"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"font-black text-lg",children:"استاد هوهو — معلم هوشمند تو"}),(0,t.jsxs)("div",{className:"text-[11px] text-white/75 font-bold",children:[(0,ef.P)(ef.c.words)," واژه • ",(0,ef.P)(ef.c.lessons)," درس • ",(0,ef.P)(ef.c.tenses)," زمان • ",(0,ef.P)(ef.c.phrasalAll)," فعل عبارتی • ",(0,ef.P)(ef.c.collocations)," هم‌نشینی • ",(0,ef.P)(ef.c.sentenceBuilders)," الگوی جمله • ",(0,ef.P)(ef.c.spelling)," املا • ",(0,ef.P)(ef.c.readingPassages)," متن • تصحیح جمله ✍️"]})]}),(0,t.jsx)("span",{className:"mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full",children:"● آنلاین"})]}),(0,t.jsxs)("div",{className:"h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute",children:[e.map((e,n)=>(0,t.jsxs)("div",{className:`flex ${"user"===e.role?"justify-start flex-row-reverse":"justify-start"}`,children:[(0,t.jsx)("span",{className:"text-2xl ml-2 shrink-0",children:"user"===e.role?"🧒":"🦉"}),(0,t.jsxs)("div",{className:`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${"user"===e.role?"btn-magic text-white":"bg-white border"}`,children:[(0,t.jsx)("div",{className:"font-bold",children:e.text}),(0,t.jsxs)("div",{className:"mt-1.5 flex gap-1.5 flex-wrap",children:[e.speakEn&&(0,t.jsx)("button",{onClick:()=>(0,em.j)(e.speakEn),className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-indigo-50 text-indigo-700"}`,children:"🔊 تلفظ"}),e.link&&(0,t.jsx)(l.default,{href:e.link.href,className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-amber-100 text-amber-800"}`,children:e.link.label})]})]})]},n)),e1&&(0,t.jsxs)("div",{className:"bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["سوال ",eI.i+1," از ",eI.list.length," • ",e1.bookFa]}),(0,t.jsxs)("span",{children:["⭐ ",eI.score]})]}),(0,t.jsx)("div",{className:"mt-1 font-black text-sm",children:e1.qFa}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:e1.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:e1.options.map((e,n)=>{let l=null!==eI.picked,i=l&&n===e1.answer,a=eI.picked===n&&n!==e1.answer;return(0,t.jsxs)("button",{onClick:()=>e0(n),disabled:l,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${i?"border-emerald-400 bg-emerald-50":a?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[ek[n],"."]})," ",e]},n)})}),null!==eI.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",e1.explainFa," ",(0,t.jsxs)("span",{className:"text-slate-400",children:["(",e1.unitFa,")"]})]}),(0,t.jsx)("button",{onClick:()=>{if(eI)if(eI.i+1>=eI.list.length){eN({...eI,fin:!0}),(0,em.P)(30,"tutor");let e=eI.score>=4?"فوق‌العاده‌ای ستاره من! 🌟":eI.score>=2?"خوب بود! یه کم مرور و دوباره! 💪":"اشکالی ندارد! با هم مرور می‌کنیم 📚",t=eS.length?`

📌 ${eS.length} نکته برای مرور: بگو \xabمرور غلط‌ها\xbb تا تک‌تکشان را ببینی.`:"";eK({role:"tutor",text:`🏁 آزمون${eA?` \xab${eA}\xbb`:""} تمام شد! نمره‌ات: ${eI.score} از ${eI.list.length}
${e}${t}${eI.score<4?"\n\nقدم بعدی: یک بار مرور، سپس آزمون دوباره.":""}`,link:{"املای دشوار 🔤":{href:"/spelling",label:"مرور قواعد املا 🔤"},"تلفظ مقایسه‌ای 🎧":{href:"/minimal-pairs",label:"مرور حداقل جفت‌ها 🎧"},"الگوی نوشتاری ✉️":{href:"/writing-templates",label:"مرور الگوهای نوشتاری ✉️"},"درک مطلب 📖":{href:"/reading",label:"مرور متن‌های خواندنی 📖"},"هم‌نشینی‌ها 🧱":{href:"/collocations",label:"مرور هم‌نشینی‌ها 🧱"},"حرف اضافه 📍":{href:"/prepositions",label:"مرور حرف اضافه‌ها 📍"}}[eA]}),ej(eS.length?["مرور غلط‌ها 📌","دوباره آزمون بگیر 📝","آزمون ترکیبی 🎯"]:["دوباره آزمون بگیر 📝","آزمون ترکیبی 🎯","یه داستان بگو 📖"])}else eN({...eI,i:eI.i+1,picked:null})},className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:eI.i+1>=eI.list.length?"🏁 پایان":"بعدی ←"})]})]}),eI?.fin&&(0,t.jsx)("div",{className:"flex justify-center",children:(0,t.jsx)(eg.f,{text:`🦉 استاد هوهو از من آزمون گرفت: ${eI.score} از ${eI.list.length} 🏆`})}),eC&&(0,t.jsx)(eE,{lesson:eC,onPick:eU,onNext:()=>{if(!eC)return;let e=eC.steps[eC.i];if(("wq"===e.t||"sq"===e.t||"gq"===e.t)&&null===eC.picked)return;if(eC.i+1>=eC.steps.length){(0,em.P)(40,"tutor");let e=m(eC.pick.level,eC.pick.pos);eK({role:"tutor",text:`🎉 آفرین! تدریس \xab${eC.pick.titleFa}\xbb تمام شد!
نمره تمرین‌ها: ${eC.score} ✅
حالا برو درس کامل را بخوان و آزمون بده تا تثبیت شود!`,link:e?{href:`/learn/${100*eC.pick.level+eC.pick.pos}`,label:"رفتن به درس کامل 📖"}:void 0}),ej(["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه داستان بگو 📖"]),eM(null);return}let t=eC.i+1;eM({...eC,i:t,picked:null});let n=eC.steps[t];"word"===n.t&&(0,em.j)(n.en),"story"===n.t&&(0,em.j)(n.text)},onSpeak:em.j}),eT&&(0,t.jsxs)("div",{className:"bg-white border-2 border-teal-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"text-[11px] font-black text-slate-500",children:["🎧 دیکته • ",eT.src]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("button",{onClick:()=>(0,em.j)(eT.en),className:"flex-1 py-2.5 rounded-2xl bg-teal-500 text-white font-black text-sm",children:"🔊 گوش بده"}),(0,t.jsx)("button",{onClick:eX,className:"px-4 py-2.5 rounded-2xl bg-slate-100 font-black text-sm",children:"🔀 جمله جدید"})]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("input",{value:eO,onChange:e=>e_(e.target.value),onKeyDown:e=>"Enter"===e.key&&eG(),placeholder:"...هرچه شنیدی بنویس",dir:"ltr",style:{textAlign:"left"},className:"flex-1 min-w-0 px-4 py-2.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm font-en"}),(0,t.jsx)("button",{onClick:eG,className:"px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"✓"})]}),null!==eB&&(0,t.jsx)("div",{className:`mt-2 text-[13px] rounded-xl p-2.5 font-bold ${eB?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-600"}`,children:eB?"🌟 دقیق بود! +۲۰ XP":(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"💪 درستش: "}),(0,t.jsx)("span",{className:"font-en",dir:"ltr",children:eT.en})]})})]}),(0,t.jsx)("div",{ref:eV})]}),(0,t.jsxs)("div",{className:"p-3 border-t bg-white",children:[(0,t.jsx)("div",{className:"flex gap-1.5 overflow-x-auto scrollbar-cute pb-2",children:eF.map(e=>(0,t.jsx)("button",{onClick:()=>eY(e),className:"whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100",children:e},e))}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("input",{value:Q,onChange:e=>ey(e.target.value),onKeyDown:e=>"Enter"===e.key&&eY(Q),placeholder:"...از استاد بپرس (مثل: apple یعنی چی؟)",className:"flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm"}),(0,t.jsx)("button",{onClick:()=>eY(Q),className:"px-5 py-3 rounded-2xl btn-magic text-white font-black",children:"➤"})]})]})]}),(0,t.jsx)("p",{className:"text-center text-[11px] text-slate-400 font-bold mt-3",children:"استاد هوهو همه مطالب ۶ کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨"})]})}],85301)}]);