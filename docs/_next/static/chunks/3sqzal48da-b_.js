(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,85301,e=>{"use strict";var t=e.i(43476),n=e.i(71645),l=e.i(22016),a=e.i(50322),i=e.i(30422),r=e.i(84398),s=e.i(42589),o=e.i(69104),f=e.i(48195),h=e.i(44169),u=e.i(46330),b=e.i(33319),c=e.i(33223),p=e.i(76859),$=e.i(10092),x=e.i(65161),d=e.i(35680),m=e.i(70070),g=e.i(1824),k=e.i(85541),w=e.i(45987),y=e.i(73256),v=e.i(73197),E=e.i(93739),j=e.i(59227),F=e.i(77314),I=e.i(54792),C=e.i(36045),z=e.i(32257),M=e.i(67576),S=e.i(98984),_=e.i(55704),A=e.i(42888),q=e.i(38192);function L(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let N=(e,t)=>L(e).slice(0,t),W=(e,t,n,l,a,i,r)=>({qEn:e,qFa:t,options:n,answer:l,explainFa:a,bookFa:i,unitFa:r,level:0,pos:0});function T(e=5){let t=Array.from(new Set(g.x.map(e=>e.fa)));return N(g.x,e).map(e=>{let n=N(t.filter(t=>t!==e.fa),3),l=L([e.fa,...n]);return W(`What does "${e.en}" mean?`,`\xab${e.en}\xbb یعنی چه؟`,l,l.indexOf(e.fa),`${e.en} = ${e.fa} (${e.meaning}) — مثال: ${e.exEn}`,"فعل‌های عبارتی 🧩",e.level)})}function B(e=5){return N(x.N,e).map(e=>{let t=.5>Math.random(),n=t?e.a:e.b;t?e.b:e.a;let l=n.exEn.replace(RegExp(`\\b${n.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),"___"),a=L([e.a.w,e.b.w]);return W(l.includes("___")?l:`${e.a.w} or ${e.b.w}: ___`,"کدام کلمه در جای خالی درست است؟",a,a.indexOf(n.w),`${e.a.w} = ${e.a.fa} • ${e.b.w} = ${e.b.fa} — ${e.tip}`,"کلمات گیج‌کننده 🔀",e.level)})}function O(e=5){return N(y.t,e).map(e=>W(e.q,"زمان درست را انتخاب کن:",e.options,e.answer,e.explain,"۱۲ زمان 🕰️","زمان‌ها"))}function H(e=5){return N(v.B,e).map(e=>{let t=.5>Math.random(),n=t?e.p:e.pp,l=N(v.B.filter(l=>l.b!==e.b&&(t?l.p:l.pp)!==n),3).map(e=>t?e.p:e.pp),a=L([n,...l]);return W(t?`Past simple of "${e.b}"?`:`Past participle (V3) of "${e.b}"?`,t?`شکل دوم (گذشتهٔ سادهٔ) \xab${e.b}\xbb چیست؟`:`شکل سوم \xab${e.b}\xbb چیست؟`,a,a.indexOf(n),`${e.b} – ${e.p} – ${e.pp} (${e.fa})`,"افعال بی‌قاعده 📕",e.pattern)})}function Z(e=5){return N(E.g,e).map(e=>{let t=N(E.g.filter(t=>t.right!==e.right&&t.wrong!==e.wrong),3).map(e=>e.wrong),n=L([e.right,...t]);return W("Which sentence is correct?","کدام جمله درست است؟",n,n.indexOf(e.right),`❌ ${e.wrong} → ✅ ${e.right} — ${e.fa}`,"اشتباه‌های رایج 🚫",e.cat)})}function P(e=5){return N(k.T,e).map(e=>{let t=N(k.T.filter(t=>t.verb!==e.verb&&t.fa!==e.fa),3).map(e=>e.en),n=L([e.en,...t]);return W("Which collocation has this meaning?",`کدام ترکیب برای \xab${e.fa}\xbb درست است؟`,n,n.indexOf(e.en),`${e.en} = ${e.fa} — ${e.exEn}`,"هم‌نشینی‌ها 🧱",e.verb)})}function U(e=5){let t=w.W.filter(e=>e.wrong&&"زمان"!==e.cat&&"مکان"!==e.cat),n=w.W.filter(e=>e.wrong).map(e=>e.wrong);return N(t,e).map(e=>{let t=N(n.filter(t=>t!==e.wrong&&t!==e.exEn),3),l=L([e.exEn,...t]);return W("Which sentence is correct?","کدام جمله درست است؟",l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrong}
${e.tip??""}`,"حرف اضافه 📍",e.cat)})}function D(e=5){return N($.o.map(e=>({l:e,cloze:e.exEn.replace(RegExp(`(^|[^a-z])${e.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}([^a-z]|$)`,"i"),"$1___$2")})).filter(e=>e.cloze.includes("___")),e).map(({l:e,cloze:t})=>{let n=N($.o.filter(t=>t.cat!==e.cat&&t.word!==e.word),3).map(e=>e.word),l=L([e.word,...n]);return W(t,"کدام کلمهٔ ربط در جای خالی درست است؟",l,l.indexOf(e.word),`${e.word} = ${e.fa} — ${e.exEn} (${e.exFa})`,"کلمات ربط 🔗",e.cat)})}function Q(e=5){let t=j.v.filter(e=>e.wrongEn),n=t.map(e=>e.wrongEn);return N(t,e).map(e=>{let t=N(n.filter(t=>t!==e.wrongEn&&t!==e.exEn),3),l=L([e.exEn,...t]);return W("Which sentence is correct?",`کدام جمله با \xab${e.verb}\xbb درست است؟`,l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrongEn}
${e.note??e.form}`,"الگوی فعل 🧩",j.M.find(t=>t.kind===e.kind)?.label??"")})}function J(e=5){let t=F.z.filter(e=>e.wrongEn),n=t.map(e=>e.wrongEn);return N(t,e).map(e=>{let t=N(n.filter(t=>t!==e.wrongEn&&t!==e.exEn),3),l=L([e.exEn,...t]);return W("Which sentence is correct?",`کدام جمله با الگوی \xab${e.fa}\xbb درست است؟`,l,l.indexOf(e.exEn),`✅ ${e.exEn}
❌ ${e.wrongEn}
فرمول: ${e.formula}
💡 ${e.tip}`,"ساختار جمله 🏗️",e.level)})}function R(e=5){let t=new Set,n=Array.from(new Set(I.D.map(e=>e.fa)));return N(I.D,e).map(e=>{let l=N(n.filter(n=>n!==e.fa&&!t.has(n)),3);t.add(e.fa);let a=L([e.fa,...l]);return W(`What does "${e.en}" mean in "${e.derived}"?`,`\xab${e.en}\xbb (${e.kind}) در واژهٔ \xab${e.derived}\xbb چه معنی می‌دهد؟`,a,a.indexOf(e.fa),`${e.base} + ${e.en} → ${e.derived} = ${e.derivedFa}
${e.exEn}
${e.exFa}${e.note?`
💡 ${e.note}`:""}`,"ساخت واژه 🧬",e.kind)})}function K(e=5){let t=C.y.filter(e=>!/\s/.test(e.right)&&!/\s/.test(e.wrong)&&e.right!==e.wrong),n=Array.from(new Set(t.map(e=>e.wrong)));return N(t,e).map(e=>{let t=N(n.filter(t=>t!==e.wrong&&t!==e.right),3),l=L([e.right,...t]);return W(`Which spelling is correct? (${e.fa})`,`املای درست \xab${e.fa}\xbb کدام است؟`,l,l.indexOf(e.right),`✅ ${e.right}  ❌ ${e.wrong}
${e.rule}
${e.exEn} — ${e.exFa}`,"املای دشوار 🔤",e.kind)})}function V(e=5){let t=z.m.flatMap(e=>e.pairs.map(t=>({p:e,...t}))),n=new Set,l=[];for(let a of L(t))if(!(n.has(a.a)||n.has(a.b))&&(n.add(a.a),n.add(a.b),l.push(a),l.length>=e))break;return l.map(e=>{let n=.5>Math.random()?"a":"b",l="a"===n?e.a:e.b,a="a"===n?e.aFa:e.bFa,i=e.a===l?e.b:e.a,r=e.a===l?e.bFa:e.aFa,s=Array.from(new Set(t.filter(e=>e.a!==l&&e.b!==l&&e.a!==i&&e.b!==i&&e.aFa!==a&&e.bFa!==a).map(e=>.5>Math.random()?e.a:e.b))),o=L([l,...N(s,3)]);return W(`Which word means "${a}"?`,`کدام واژه به معنی \xab${a}\xbb است؟`,o,o.indexOf(l),`✅ ${l} = ${a}
👂 جفت تلفظی‌اش ${i} (${r}) است — این دو فقط در ${e.p.a} / ${e.p.b} فرق دارند.
⚠️ ${e.p.l1Tip}`,"تلفظ مقایسه‌ای 🎧",e.p.a+" / "+e.p.b)})}function G(e=5){let t=M.q.flatMap(e=>e.phrases.map(t=>({t:e,phrase:t}))),n=new Set,l=[];for(let a of L(t))if(!n.has(a.phrase)&&(n.add(a.phrase),l.push(a),l.length>=e))break;return l.map(({t:e,phrase:t})=>{let n=e.template.includes(t),l=n?e.template.replace(t,"___"):"",a=N(Array.from(new Set(M.q.flatMap(e=>e.phrases))).filter(n=>n!==t&&!e.template.includes(n)),3),i=L([t,...a]);return W(n?`Complete the sentence: ${l.split("\n").find(e=>e.includes("___"))??l}`:`Choose a useful phrase for: ${e.title}`,n?`در قالب \xab${e.fa}\xbb کدام عبارت در جای خالی درست است؟`:`کدام عبارت برای \xab${e.fa}\xbb (${e.level}) مناسب است؟`,i,i.indexOf(t),`✅ ${t}
${e.title}: ${e.when}
💡 ${e.checklist[0]}`,"الگوی نوشتاری ✉️",e.cat)})}function X(e=5,t){let n=S.I.filter(e=>!t||e.level===t).flatMap(e=>e.questions.map(t=>({p:e,q:t})));return N(n.length?n:S.I.flatMap(e=>e.questions.map(t=>({p:e,q:t}))),e).map(({p:e,q:t})=>W(t.qEn,t.qFa,t.options,t.answer,`${t.explainFa}
📖 از متن \xab${e.titleFa}\xbb (${e.level})`,"درک مطلب 📖",`${e.level} • ${e.titleFa}`))}function Y(e=5){let t=[T,B,O,H,Z,P,U,D,Q,J,R,K,V,G,X,_.K,A.T,q.U];return N(t,Math.min(e,t.length)).flatMap(e=>{if(e!==B)return e(1);let t=B(5)[0],n=N(x.N.filter(e=>!t.options.includes(e.a.w)&&!t.options.includes(e.b.w)).flatMap(e=>[e.a.w,e.b.w]).filter(e=>!t.options.includes(e)),2),l=L([...t.options,...n]);return[{...t,options:l,answer:l.indexOf(t.options[t.answer])}]})}var ee=e.i(64952);let et={went:"go",saw:"see",had:"have",did:"do",made:"make",took:"take",came:"come",got:"get",said:"say",told:"tell",ate:"eat",gave:"give",wrote:"write",spoke:"speak",knew:"know",thought:"think",bought:"buy"},en=[[/\bpeoples\b/gi,"people","people خودش جمع است."],[/\binformations\b/gi,"information","information غیرقابل شمارش است."],[/\badvices\b/gi,"advice","advice غیرقابل شمارش است."],[/\bhomeworks\b/gi,"homework","homework غیرقابل شمارش است."],[/\bfurnitures\b/gi,"furniture","furniture غیرقابل شمارش است."],[/\bequipments\b/gi,"equipment","equipment غیرقابل شمارش است."],[/\bmoneys\b/gi,"money","money غیرقابل شمارش است."],[/\bnews are\b/gi,"news is","news مفرد است."],[/\bevery peoples\b/gi,"every person","every + اسم مفرد."]];function el(e){let t=(e.match(/[A-Za-z][A-Za-z0-9' ,.;:!?-]{5,}/g)??[]).map(e=>e.trim()).sort((e,t)=>t.length-e.length)[0];if(!t||t.split(/\s+/).length<3)return null;let n=t.replace(/\s+/g," ").trim(),l=n,a=[],i=(e,t,n)=>{if(!e.test(l))return;let i=l;(l=l.replace(e,t))!==i&&a.push({wrong:i,right:l,why:n})};for(let e of E.g){let t=e.wrong.replace(/[.!?]$/,"").toLowerCase();!(t.length<6)&&l.toLowerCase().includes(t)&&i(RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),e.right.replace(/[.!?]$/,""),e.fa)}for(let[e,t,n]of en)i(e,t,n);i(/\b(he|she|it)\s+(don't|do not)\b/gi,"$1 doesn't","سوم‌شخص مفرد با doesn't می‌آید."),i(/\b(he|she|it)\s+(have)\b/gi,"$1 has","سوم‌شخص مفرد: has."),i(/\b(he|she|it)\s+(go|like|want|need|make|take|play|study|watch|work|live|eat|come|know|think)\b/gi,(e,t,n)=>{let l;return`${t} ${"have"===(l=n.toLowerCase())?"has":/(s|sh|ch|x|z|o)$/.test(l)?l+"es":/[^aeiou]y$/.test(l)?l.slice(0,-1)+"ies":l+"s"}`},"سوم‌شخص مفرد به فعل s می‌گیرد (go→goes، study→studies)."),i(/\b(I|you|we|they)\s+(goes|likes|wants|needs|makes|takes|plays|studies|watches|works|lives)\b/gi,(e,t,n)=>{let l;return`${t} ${l=n.toLowerCase(),/ies$/.test(l)?l.slice(0,-3)+"y":/(ches|shes|xes|sses|zes|oes)$/.test(l)?l.slice(0,-2):/s$/.test(l)?l.slice(0,-1):l}`},"با I/you/we/they فعل بدون s است."),i(/\b(they|we|you)\s+was\b/gi,(e,t)=>`${t} were`,"با they/we/you فعل were می‌آید."),i(/\b(he|she|it)\s+were\b/gi,(e,t)=>`${t} was`,"با he/she/it فعل was می‌آید."),i(/\bI\s+were\b/g,"I was","با I فعل was می‌آید."),i(/\bdidn't\s+(\w+ed|went|saw|had|did|made|took|came|got|said|told)\b/gi,(e,t)=>`didn't ${et[t.toLowerCase()]??t.replace(/ed$/,"")}`,"بعد از didn't فعل ساده می‌آید."),i(/\bmore\s+(better|worse|easier|bigger|faster|taller|older)\b/gi,"$1","خود صفت تفضیلی است؛ more لازم ندارد."),i(/\bthe\s+most\s+(easiest|best|worst|biggest|fastest)\b/gi,"the $1","صفت عالی است؛ most لازم ندارد."),i(/\ba\s+([aeiou]\w+)/g,"an $1","قبل از صدای واکه an می‌آید."),i(/\ban\s+([^aeiou\s]\w*)/g,"a $1","قبل از صدای همخوان a می‌آید."),i(/\b(don't|doesn't|didn't|can't|won't)\s+(\w+)\s+(no|nothing|nobody)\b/gi,"$1 $2 anything","در انگلیسی معیار دو منفی نمی‌آید."),i(/\bsince\s+(\d+|two|three|four|five|ten)\s+(years?|months?|weeks?|days?|hours?)\b/gi,"for $1 $2","برای مدت از for استفاده کن."),i(/\bI\s+am\s+(go|come|eat|study|work|play|read|write)\b/gi,"I am $1ing","حال استمراری: am + ing."),i(/\bI\s+have\s+(\d+)\s+years?\b/gi,"I am $1 years old","سن با am گفته می‌شود."),i(/\bhow much\s+(years|people|books|friends|days|hours)\b/gi,"how many $1","قابل شمارش با how many."),i(/\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g,"on $1","روزهای هفته با on می‌آیند."),i(/\bin the weekend\b/gi,"at the weekend","آخر هفته با at the weekend."),i(/\bmarried with\b/gi,"married to","married to درست است."),i(/\bdiscuss about\b/gi,"discuss","discuss مفعول مستقیم می‌گیرد."),i(/\bexplain me\b/gi,"explain to me","explain ... to somebody."),i(/\bmake a photo\b/gi,"take a photo","عکس گرفتن با take."),i(/\bopen the light\b/gi,"turn on the light","روشن کردن چراغ با turn on."),i(/\bclose the light\b/gi,"turn off the light","خاموش کردن چراغ با turn off."),i(/\b(very|too)\s+much\s+(like|love)\b/gi,"$2 very much","very much بعد از فعل می‌آید.");let r=[];0===a.length&&/^[a-z]/.test(l)&&(l=l.charAt(0).toUpperCase()+l.slice(1),a.push({wrong:n,right:l,why:"جمله با حرف بزرگ شروع می‌شود."})),a.some(e=>e.why.includes("برای مدت از for"))&&r.push("با for/since معمولاً حال کامل طبیعی‌تر است: I have lived here for two years."),a.length&&!/[.!?]$/.test(l)&&(l+=".",r.push("نقطهٔ پایان جمله را فراموش نکن."));let s=a.slice(0,4);if(0===s.length&&0===r.length)return{text:`✅ از نظر ساختارهای پرتکرار ایرادی ندیدم:
\xab${n}\xbb

برای بررسی کامل‌تر (امل، واژه، لحن) از صفحهٔ بررسی نوشته استفاده کن. اگر جمله را در موقعیت واقعی هم بگویی، سریع‌تر تثبیت می‌شود.`,speakEn:n,link:{href:"/writing-check",label:"بررسی کامل نوشته ✍️"},chips:["جملهٔ دیگری چک کن ✍️","فرق affect و effect","روش یادگیری 🧠"]};let o=s.map((e,t)=>`${t+1}) ❌ ${e.wrong}
   ✅ ${e.right}
   💡 ${e.why}`).join("\n\n"),f=r.length?`

📝 ${r.join("\n📝 ")}`:"";return{text:`✍️ چند نکته در جمله‌ات دیدم:

${o}${f}

📌 نسخهٔ اصلاح‌شده:
${l}`,speakEn:l,link:{href:"/writing-check",label:"بررسی کامل نوشته ✍️"},chips:["جملهٔ دیگری چک کن ✍️","اشتباه‌های رایج 🚫","از من آزمون بگیر 📝"]}}function ea(e){let t=e.trim();if(!t)return null;let n=!/[\u0600-\u06FF]/.test(t)&&/^(i|you|he|she|it|we|they|this|that|there|my|his|her|our|your|their)\b/i.test(t.trim())&&t.trim().split(/\s+/).length>=3;if(/درسته|صحیح|تصحیح|غلط|چک\s*[‌]?کن|correct|check\s+this/i.test(t)||n){let e=el(t);if(e)return e}let l=function(e){if(!/قدم بعدی|از کجا شروع|چی بخونم|چی بخوانم|next step|برنامهٔ دوره|دورهٔ صفر|صفر تا/.test(e))return null;let t=ee.k[0],n=ee.U.slice(0,4).map(e=>`• ${e.emoji} مرحلهٔ ${(0,m.f)(e.n)} (${e.cefr}) — ${e.title}`).join("\n");return{text:`🗺️ دورهٔ ${(0,m.f)(ee.k.length)} گامی، ${(0,m.f)(ee.U.length)} مرحله از صفر تا C1:
${n}
…

قدم اول: \xab${t.fa}\xbb — ${t.goal}
معیار موفقیت: ${t.test}

اگر سطحت را نمی‌دانی، اول سطح‌سنجی بده تا از مرحلهٔ درست شروع کنی.`,link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:["سطح‌سنجی 📍","قدم بعدی 🚀","برنامهٔ امروز 📅"]}}(t);if(l)return l;let a=[...t].reduce((e,t)=>e+t.charCodeAt(0),0),i=e=>e[a%e.length];if(/اصطلاح|idiom/i.test(t)&&!/فرق|تفاوت/.test(t)){let e=i(o.J);return{text:`🧩 ${e.en} = ${e.fa}
ترجمهٔ تحت‌اللفظی: ${e.literal}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/idioms",label:"همهٔ اصطلاح‌ها"},chips:["یه اصطلاح دیگه 🧩","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/فعل\s*عبارتی|phrasal/i.test(t)){let e=i(g.x);return{text:`🔗 ${e.en} = ${e.fa}
معنی: ${e.meaning}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"},chips:["فعل عبارتی بعدی 🔗","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/هم\s*[‌]?نشینی|collocation/i.test(t)){let e=i(k.T);return{text:`🧱 ${e.en} = ${e.fa}

${e.exEn}
${e.exFa}${e.note?`

💡 ${e.note}`:""}`,speakEn:e.exEn,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"},chips:["هم‌نشینی بعدی 🧱","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/حرف\s*اضافه|preposition/i.test(t)){let e=i(w.W);return{text:`📍 ${e.head} = ${e.fa}
${e.exEn}
${e.exFa}${e.wrong?`
❌ ${e.wrong}`:""}${e.tip?`
💡 ${e.tip}`:""}`,speakEn:e.exEn,link:{href:"/prepositions",label:"همهٔ حروف اضافه"},chips:["حرف اضافهٔ بعدی 📍","از من آزمون بگیر 📝","مثال بیشتر 📚"]}}if(/کلمات?\s*ربط|linking\s*words?/i.test(t)){let e=i($.o);return{text:`🔗 ${e.word} = ${e.fa}
${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/linking-words",label:"همهٔ کلمات ربط"},chips:["کلمهٔ ربط بعدی 🔗","از من آزمون بگیر 📝","فرق however و but"]}}if(/تلفظ|pronounce|phonetic/i.test(t)){let e=(t.replace(/[\u0600-\u06FF]/g," ").match(/[A-Za-z][A-Za-z'’-]{2,}/g)?.filter(e=>!/^(?:pronounce|pronunciation|phonetic|phonetics|word|english)$/i.test(e))??[])[0];if(e){let t=p.M.find(t=>t.examples.some(t=>t.en.toLowerCase()===e.toLowerCase())),n=t?.examples.find(t=>t.en.toLowerCase()===e.toLowerCase());return{text:t&&n?`🔊 ${n.stress}
(${n.en} = ${n.fa})

قاعده: ${t.title} — ${t.ruleFa}

${t.examples.slice(0,3).map(e=>`• ${e.stress} (${e.fa})`).join("\n")}`:`🔊 \xab${e}\xbb
تکیه را روی هجای اصلی بگذار و بقیه را کوتاه‌تر بخوان. دکمهٔ پخش را بزن، سه بار تکرار کن: آهسته، معمولی، سریع.`,speakEn:e,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🎯 جفت‌های کمینه","🎵 تکیه و آهنگ","از من آزمون بگیر 📝"]}}}if(/آزمون|کوییز|quiz|تست/i.test(t)&&!/دیکته|dictation/i.test(t)){let e=Z(5);return{text:`📝 آزمون سریع: ${(0,m.f)(e.length)} سؤال. جملهٔ درست را انتخاب کن؛ بعد از هر جواب توضیح می‌بینی.`,startQuiz:e,link:{href:"/review",label:"آزمون‌های بیشتر 📝"},chips:["آزمون دیگه 📝","دیکته بگیر 🎧","روش یادگیری 🧠"]}}if(/دیکته|dictation|املا/i.test(t))return{text:"🎧 دیکته: یک جملهٔ کوتاه پخش می‌شود؛ هرچه شنیدی بنویس، بعد با متن اصلی مقایسه کن. ۵ جمله در هر دور کافی است — کیفیت مهم‌تر از تعداد است.",link:{href:"/dictation",label:"شروع دیکته 🎧"},chips:["دیکته بگیر 🎧","تمرین شنیداری 🎧","روش یادگیری 🧠"]};let r=(t.match(/[A-Za-z][A-Za-z' -]{3,}/g)??[]).map(e=>e.trim().toLowerCase()).sort((e,t)=>t.length-e.length)[0]??"";if(r&&r.split(/\s+/).length>=2&&(/معنی|یعنی|چی\s*[‌]?می\s*[‌]?شه|what does|meaning/i.test(t)||t.toLowerCase()===r)){let e=o.J.find(e=>e.en.toLowerCase()===r);if(e)return{text:`🧩 ${e.en} = ${e.fa}
ترجمهٔ تحت‌اللفظی: ${e.literal}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/idioms",label:"همهٔ اصطلاح‌ها"},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","یه اصطلاح دیگه 🧩"]};let t=g.x.find(e=>e.en.toLowerCase()===r);if(t)return{text:`🔗 ${t.en} = ${t.fa}
معنی: ${t.meaning}

${t.exEn}
${t.exFa}`,speakEn:t.exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"},chips:["مثال بیشتر 📚","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]};let n=k.T.find(e=>e.en.toLowerCase()===r);if(n)return{text:`🧱 ${n.en} = ${n.fa}

${n.exEn}
${n.exFa}${n.note?`

💡 ${n.note}`:""}`,speakEn:n.exEn,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"},chips:["هم‌نشینی‌های این فعل 🧱","از من آزمون بگیر 📝","مثال بیشتر 📚"]}}if(/تکیه|استرس کلمه|استرس کلمات|آهنگ جمله|آهنگ سؤال|آهنگ سوال|intonation|word stress/i.test(t)){let e=t.replace(/[«»"'?؟!.,،:]/g," ").split(/\s+/).find(e=>/^[a-zA-Z-]{3,}$/.test(e)&&!/^(word|stress|intonation)$/i.test(e)),n=e?(0,p.f)(e):null;if(n){let e=n.examples.map(e=>`• ${e.stress} — ${e.fa}`).join("\n");return{text:`🎵 قاعدهٔ \xab${n.title}\xbb
${n.ruleFa}

${e}${n.tip?`

💡 ${n.tip}`:""}

با دکمهٔ صدا گوش بده و هجای بزرگ را بلندتر بگو.`,speakEn:n.examples[0]?.en,link:{href:"/stress",label:"همهٔ قواعد تکیه و آهنگ"},chips:["آهنگ سؤال چطور است؟ 🎵","مثال بیشتر 📚","از من آزمون بگیر 📝"]}}let l=/آهنگ|intonation/i.test(t)?p.M.filter(e=>"آهنگ"===e.kind):[];if(l.length){let e=l.map(e=>`• ${e.title}: ${e.examples[0]?.stress} — ${e.ruleFa}`).join("\n");return{text:`🎵 آهنگ جمله، معنا را عوض می‌کند:
${e}`,speakEn:l[0]?.examples[0]?.en,link:{href:"/stress",label:"همهٔ قواعد آهنگ"},chips:["تکیهٔ important","مثال بیشتر 📚","از من آزمون بگیر 📝"]}}let a=p.M.slice(0,6).map(e=>`• ${e.title}: ${e.examples[0]?.stress}`).join("\n");return{text:`🎵 تکیه، معنای کلمه را عوض می‌کند. شش قاعدهٔ پرکاربرد:
${a}

اسم کلمه‌ات را بنویس (مثلاً \xabتکیهٔ education\xbb) تا قاعدهٔ دقیقش را بگویم.`,link:{href:"/stress",label:`${p.M.length} قاعدهٔ تکیه و آهنگ`},chips:["تکیهٔ important","آهنگ سؤال چطور است؟ 🎵","تلفظش 🔊"]}}if(/روش\s*[‌]?\s*(?:یادگیری|مطالعه|حفظ)|چطور (?:حفظ|یاد بگیرم|درس بخونم)|چرا یادم می\s*[‌]?\s*(?:ره|رود)|فراموش می\s*[‌]?\s*کنم|تکنیک مطالعه|study (?:method|technique)|یادگیری مؤثر|یادگیری موثر/.test(t)){let e=e=>d.C.find(t=>e.test(t.id)||e.test(t.title)||e.test(t.fa));if(/^(?:روش\s*[‌]?\s*(?:یادگیری|مطالعه)|تکنیک مطالعه|study (?:method|technique))[؟?!. ]*$/.test(t)){let e=d.C.slice(0,8).map(e=>`• ${e.emoji} ${e.fa} — ${e.time}`).join("\n");return{text:`🧠 ${d.C.length} روش علمی یادگیری داریم. هشت روش پایه:
${e}

بگو مشکلت چیست (حفظ کردن، تلفظ، شنیدن، نوشتن، صحبت) تا روش دقیقش را با گام‌ها بدهم.`,link:{href:"/methods",label:`${d.C.length} روش یادگیری با گام‌ها`},chips:["چطور حفظ کنم؟ 🧠","تلفظ را چطور تمرین کنم؟ 🎧","روان صحبت کردن 🗣️"]}}let n=/حفظ|فراموش|یادم می/.test(t)&&e(/srs|bedsrs|recall/)||/تلفظ|لهجه/.test(t)&&e(/shadowing|record/)||/گوش|شنیدن/.test(t)&&e(/predict|narrow/)||/نوشت/.test(t)&&e(/journal|backtrans/)||/صحبت|روان|حرف بزن/.test(t)&&e(/oneminute|selftalk/)||/واژه|کلمه/.test(t)&&e(/chunks|vnotebook|collofirst/)||d.C[t.length%d.C.length],l=n.steps.map((e,t)=>`${t+1}) ${e}`).join("\n");return{text:`🧠 ${n.emoji} ${n.fa} (${n.title})
${n.why}

گام‌ها:
${l}

⏱️ ${n.time}
⚠️ اشتباه رایج: ${n.pitfall}`,link:{href:"/methods",label:`${d.C.length} روش یادگیری`},chips:["یک روش دیگر 🧠","برنامه امروز 📅","از من آزمون بگیر 📝"]}}let s=(0,x.K)(t);if(s)return{text:`🔀 ${s.a.w} یا ${s.b.w}؟

• ${s.a.w} = ${s.a.fa}
  ${s.a.exEn}
  ${s.a.exFa}
• ${s.b.w} = ${s.b.fa}
  ${s.b.exEn}
  ${s.b.exFa}

💡 ${s.tip}`,speakEn:s.a.exEn,link:{href:"/confusing-words",label:"همهٔ جفت‌های گیج‌کننده"},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","تفاوت however و but"]};if(/فرق|تفاوت|difference/i.test(t)){let e=t.toLowerCase().match(/[a-z][a-z-]{1,19}/g)??[],n=$.o.filter(t=>e.includes(t.word.toLowerCase()));if(n.length>=1){let e=n.slice(0,3).map(e=>`• ${e.word} (${e.cat} • ${e.register}) = ${e.fa}
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n\n");return{text:`🔗 ${e}

هر دو درست‌اند؛ تفاوتشان در \xabنقش\xbb و \xabلحن\xbb است: اما/ولی → but، با این حال → however.`,speakEn:n[0]?.exEn,link:{href:"/linking-words",label:`${$.o.length} کلمهٔ ربط`},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","کلمات ربط 🔗"]}}}if(/مؤدب|مودب|رسمی|خودی|محاوره|لحن|how (?:can|do) i say/i.test(t)||/چی بگم وقتی|چی بگویم وقتی|چطور بگم وقتی/.test(t)){let e=(0,c.z)(t);if(e)return{text:`🎭 \xab${e.fa}\xbb در سه لحن:

🎩 رسمی: ${e.formal}
🙂 معمولی: ${e.neutral}
👕 خودی: ${e.casual}${e.tip?`

💡 ${e.tip}`:""}`,speakEn:e.neutral,link:{href:"/functions",label:"همهٔ کارکردها در سه لحن"},chips:["یک لحن دیگر 🎭","مثال در جمله 📚","با من نقش‌بازی کن 🎬"]};if(!/مؤدب|مودب|رسمی|خودی|محاوره|لحن/i.test(t))return null;let n=[...new Set(c.e.map(e=>e.cat))].slice(0,8).join(" • ");return{text:`🎭 برای هر کاری یک جملهٔ آماده هست: ${n}…
بگو چه کاری می‌خواهی (مثلاً \xabعذرخواهی مؤدبانه\xbb یا \xabرد کردن دعوت\xbb) تا سه لحنش را بدهم.`,link:{href:"/functions",label:`${c.e.length} کارکرد زبان`},chips:["عذرخواهی مؤدبانه","رد کردن دعوت","شکایت رسمی"]}}if(/small.?talk|گفت.?وگوی روزمره|مکالمهٔ روزمره|مکالمه روزمره|چی بگم وقتی|با من گفتگو|با من حرف بزن|تمرین مکالمهٔ کوتاه/i.test(t)){let e=(0,b.x)(t)??(0,b.I)(t);return{text:`💬 یک سؤال واقعی از مکالمهٔ روزمره (${e.cat} • ${e.level}):

❓ ${e.qEn}
(${e.qFa})

اول خودت بلند جواب بده؛ بعد پاسخ مدل:
✅ ${e.aEn}
(${e.aFa})${e.tip?`

💡 ${e.tip}`:""}`,speakEn:e.qEn,link:{href:"/small-talk",label:`${b.H.length} گفت‌وگوی روزمره`},chips:["یک سؤال دیگر 💬","موضوع خانواده 👨‍👩‍👧","با من نقش‌بازی کن 🎬"]}}return null}var ei=e.i(962),er=e.i(23197),es=e.i(78783),eo=e.i(52019),ef=e.i(39418);let eh=null;function eu(){return eh||(eh=[],a.f.forEach(e=>e.units.forEach(t=>t.vocab.forEach(n=>{eh.push({...n,bookFa:e.titleFa,slug:e.slug,level:e.level,pos:t.position})})))),eh}let eb={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function ec(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let n=ek(),l=null;for(let e of t)if(!(e.length<3))for(let t of n){let n=t.en.toLowerCase();if(Math.abs(n.length-e.length)>2)continue;let a=(0,i.W)(e,n),r=n.length>5?2:1;a>0&&a<=r&&(!l||a<l.d)&&(l={w:t,d:a})}return l?l.w:null}let ep=["📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🗣️ تو رستوران چی بگم؟","💬 با من small talk تمرین کن","🎭 مؤدبانه چطور بگم؟","🎵 تکیهٔ کلمه‌ها را یادم بده","🧠 روش یادگیری بهم بگو","🗂️ واژه‌های موضوعی","📅 برنامه امروز","📅 برنامه هفتگی","دیکته بگیر 🎧","🚀 از صفر شروع کن","🔤 تلفظ را یادم بده","📖 خواندن را تقویت کن","🧠 حافظه را تقویت کن","📱 راهنمای اپ","❓ سوال پرسیدن","🧱 هم‌نشینی","📍 حرف اضافه","🔗 کلمهٔ ربط","🧠 کمک می‌توانی چه کاری؟"];function e$(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function ex(e,t=4){for(let n of a.f)for(let l of n.units)if(l.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return l.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,t).map(e=>({en:e.en,fa:e.fa}));return[]}function ed(e,t){if(0===Object.keys(e).length&&t){let e="B2"===t||"B1+"===t?6:"B1"===t?5:"A2+"===t?4:"A2"===t?3:"A1+"===t?2:+("A1"===t),n=a.f.find(t=>t.level===e)??a.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!1}}for(let t of a.f)for(let n of t.units)if(!e[String(100*t.level+n.position)])return{slug:t.slug,level:t.level,pos:n.position,titleFa:n.titleFa,titleEn:n.titleEn,bookFa:t.titleFa,review:!1};let n=a.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!0}}function em(e,t){for(let n of a.f){if(n.level!==e)continue;let l=n.units.find(e=>e.position===t);if(l)return{b:n,u:l}}return null}let eg={پایه:0,متوسط:3,پیشرفته:5};function ek(){let e=[];return a.f.forEach(t=>t.units.forEach(n=>n.vocab.forEach(l=>e.push({...l,bookFa:t.titleFa,unitFa:n.titleFa,slug:t.slug,level:t.level,pos:n.position})))),f.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:eg[t.level]??2,pos:0})),e}function ew(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function ey(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function ev(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function eE(e){let t=ek(),n=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(n.sort((e,t)=>t.length-e.length),n)){let n=t.find(t=>t.en.toLowerCase()===e);if(n)return n}for(let e of n){let n=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(n)return n}let l=ev(e),a=null,i=0;for(let e of t){let t=0;for(let n of l)e.fa.includes(n)&&n.length>1&&(t+=n.length);t>i&&(i=t,a=e)}return i>=2?a:null}function ej(e){let t=[...ev(e),...e.toLowerCase().match(/[a-z']+/g)||[]],n=-1,l=0,i=0;if(a.f.forEach((e,a)=>e.units.forEach((e,r)=>{let s=0;for(let n of t){let t=n.toLowerCase();!(n.length<=2)&&(e.gFa.toLowerCase().includes(t)||e.gEn.toLowerCase().includes(t)?s+=4*n.length:e.titleFa.includes(n)?s+=2*n.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(t)&&(s+=n.length))}s>n&&(n=s,l=a,i=r)})),n<3)return null;let r=a.f[l],s=r.units[i];return{b:r,u:s}}function eF(){return(0,i.T)(ek(),1,(0,i.N)()+"-tutor")[0]}let eI=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}],eC=[["big","بزرگ","small","کوچک"],["hot","داغ","cold","سرد"],["fast","سریع","slow","آهسته"],["happy","خوشحال","sad","ناراحت"],["up","بالا","down","پایین"],["open","باز","close","بسته"],["day","روز","night","شب"],["good","خوب","bad","بد"],["new","نو","old","قدیمی"],["tall","بلند","short","کوتاه"],["clean","تمیز","dirty","کثیف"],["loud","بلند","quiet","آرام"],["hungry","گرسنه","full","سیر"],["wet","خیس","dry","خشک"],["first","اول","last","آخر"],["light","روشن","dark","تاریک"]];function ez(e){let t=e.toLowerCase().trim();for(let n of eC)if(n[0]===t||n[2]===t||n[1].includes(e.trim())||n[3].includes(e.trim()))return n;return null}let eM={shop:{title:"🛍️ در فروشگاه (تو خریداری، من فروشنده‌ام)",role:"فروشنده",turns:[{say:"Hello! Welcome to our shop!",fa:"سلام! به مغازه ما خوش آمدی!"},{say:"How much is this apple?",fa:"این سیب چند است؟"},{say:"Here you are. Thank you!",fa:"بفرما. ممنون!"},{say:"Goodbye! Have a nice day!",fa:"خداحافظ! روز خوبی داشته باشی!"}]},school:{title:"🏫 در مدرسه (تو دانش‌آموزی، من معلمم)",role:"معلم",turns:[{say:"Good morning, class!",fa:"صبح بخیر کلاس!"},{say:"Please open your books.",fa:"لطفاً کتاب‌هایتان را باز کنید."},{say:"Very good! Excellent!",fa:"آفرین! عالی!"},{say:"See you tomorrow!",fa:"فردا می‌بینمت!"}]},restaurant:{title:"🍕 در رستوران (تو مشتری‌ای، من گارسونم)",role:"گارسون",turns:[{say:"Hello! A table for you?",fa:"سلام! یک میز برای شما؟"},{say:"Some pizza, please.",fa:"کمی پیتزا لطفاً."},{say:"Mmm, delicious!",fa:"ممم، خوشمزه!"},{say:"The bill, please. Goodbye!",fa:"صورتحساب لطفاً. خداحافظ!"}]}};var eS=e.i(6757),e_=e.i(13830),eA=e.i(19042),eq=e.i(35339),eL=e.i(98229);function eN(e){let t="u"<typeof localStorage?null:localStorage.getItem(eq.s);return(0,eq.e)(t)}let eW=/(?:دفتر\s*اشتباهات|اشتباه(?:های|ها|م|م رو|م را)\s*(?:من|م؟)?\s*(?:را\s*)?(?:مرور|ببین|نشان|چیه|چیست|چقدر)|چه\s*اشتباه(?:هایی|ی)\s*(?:کردم|داشتم)|مرور\s*اشتباه(?:های|م))/i,eT=/(?:تبدیل\s*جمله|مجهول.?سازی|نقل\s*قول|شرطی\s*(?:سازی|تمرین)|بازنویسی|ترکیب\s*جمله|تمرین\s*ساختار|send\s*me\s*a\s*transformation)/i,eB=/(?:واژهٔ\s*(?:امروز|طلایی|ناآشنا|بلد\s*نیستم)|چالش\s*واژه|با\s*یک\s*واژه\s*جمله\s*بساز|از\s*واژه‌های\s*طلایی\s*(?:آزمون|تمرین)|تازه\s*ترین\s*واژه)/i,eO=e=>e.replace(/[\u200c\u200e\u200f]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/\s+/g," ").trim(),eH=/(?:^|\s)(?:تمام|بس|کافیه|پایان|خداحافظ)(?:\s|$)|پایان مکالمه|تمامش کن/i;function eZ(e){let t,n=(0,i.U)(),l=Date.now();return(t=[],a.f.forEach(e=>e.units.forEach(n=>n.vocab.forEach(n=>{t.push({key:`${e.slug}:${n.en}`,en:n.en,fa:n.fa,exEn:n.exEn})}))),f.D.forEach(e=>e.words.forEach(n=>{t.push({key:`pack:${e.id}:${n.en}`,en:n.en,fa:n.fa,exEn:n.exEn})})),t).filter(t=>{if(t.key===e)return!1;let a=n[t.key];return!a||l>=(a.next??0)})}function eP(e,t,n,l=""){return{text:`${l}🃏 کارت ${(0,m.f)(t+1)} (سررسید: ${(0,m.f)(n)} کارت)

معنی \xab${e.en}\xbb چیست؟ اول از حافظه بگو 🔊
معنی را بنویس، یا بگو \xabنمایش\xbb تا جواب را ببینی. برای پایان: \xabتمام\xbb`,speakEn:e.en,link:{href:"/flashcards",label:"فلش‌کارت‌ها 🃏"},chips:["نمایش 👀","تمام ✋"],ctx:{kind:"leitner-review",key:e.key,en:e.en,fa:e.fa,exEn:e.exEn,stage:"ask",reviewed:t}}}function eU(e,t,n){let l=eZ(t);return l.length?eP(l[Math.floor(Math.random()*l.length)],e,l.length,n):{text:`${n}🎉 مرور امروز تمام شد! ${(0,m.f)(e)} کارت مرور کردی و جعبه‌های لایتنر به‌روز شدند.
فردا کارت‌های شکست‌خورده زودتر برمی‌گردند — همان جادوی مرور فاصله‌دار!`,link:{href:"/flashcards",label:"دیدن جعبه‌ها 🃏"},chips:["گزارش پیشرفتم 📊","چالش واژهٔ امروز 🎯","💡 یه نکته بگو"],ctx:null}}function eD(e){return b.H[(7*e+3)%b.H.length]}function eQ(){let e=f.r.filter(e=>/^[a-z]{3,10}$/.test(e.en)),t=e[Math.floor(Math.random()*e.length)];return{en:t.en,fa:t.fa}}function eJ(e,t,n=""){return{text:`${n}🎧 واژه را گوش بده و املاش را بنویس!
معنی: \xab${e.fa}\xbb • امتیاز: ${(0,m.f)(t)}
🔊 اگر نشنیدی بگو \xabدوباره بگو\xbb. برای پایان: \xabتمام\xbb`,speakEn:e.en,link:{href:"/spelling",label:"قواعد املا ✍️"},chips:["دوباره بگو 🔊","جواب را ببین 👀","تمام ✋"],ctx:{kind:"spelling-bee",en:e.en,fa:e.fa,tries:0,score:t}}}var eR=e.i(19956),eK=e.i(59303),eV=e.i(53262);let eG=/(?:^|\s)(?:تمام|بس|کافیه|پایان)(?:\s|$)|تمامش کن/i;function eX(e){for(let t=0;t<6;t++){let t=(0,eR.l)("all","all",1,Math.floor(500*Math.random()))[0];if(t&&t.id!==e)return t}return null}function eY(e,t,n,l=""){return{text:`${l}✍️ تمرین جای خالی — امتیاز: ${(0,m.f)(t)}

${e.before}___${e.after}
🇮🇷 ${e.fa}

کلمهٔ جاافتاده را بنویس. \xabسرنخ\xbb یا \xabجواب\xbb هم می‌توانی بگویی. پایان: \xabتمام\xbb`,link:{href:"/gap-fill",label:"تمرین جای خالی 📝"},chips:["سرنخ 💡","جواب را ببین 👀","تمام ✋"],ctx:{kind:"gap-drill",id:e.id,before:e.before,after:e.after,answer:e.answer,hint:e.hint,fa:e.fa,tries:0,score:t,answered:n}}}function e0(e,t,n,l){let a=eX(n);return a?eY(a,e,t,l):{text:`${l}🏁 تمرین تمام شد! امتیاز نهایی: ${(0,m.f)(e)} از ${(0,m.f)(t)}.`,link:{href:"/gap-fill",label:"ادامه در صفحهٔ جای خالی 📝"},chips:["تمرین جای خالی ✍️","تمرین ترجمه 🔁","💡 یه نکته بگو"],ctx:null}}function e1(e){let t=eK.m.filter(t=>{let n=t.en.split(/\s+/).length;return n>=3&&n<=12&&t.en!==e});if(!t.length)return null;let n=t[Math.floor(Math.random()*t.length)];return{en:n.en,fa:n.fa}}function e2(e,t,n,l=""){return{text:`${l}🔁 تمرین ترجمه — امتیاز: ${(0,m.f)(t)}

این جمله را انگلیسی بنویس:
🇮🇷 ${e.fa}

\xabراهنما\xbb شکل کلمه‌ها را نشان می‌دهد؛ \xabجواب\xbb پاسخ کامل. پایان: \xabتمام\xbb`,link:{href:"/translate",label:"تمرین ترجمه 🔁"},chips:["راهنما 💡","جواب را ببین 👀","تمام ✋"],ctx:{kind:"translate-drill",en:e.en,fa:e.fa,tries:0,score:t,answered:n}}}function e5(e,t,n,l){let a=e1(n);return a?e2(a,e,t,l):{text:`${l}🏁 تمرین تمام شد! امتیاز نهایی: ${(0,m.f)(e)} از ${(0,m.f)(t)}.`,link:{href:"/translate",label:"ادامه در صفحهٔ ترجمه 🔁"},chips:["تمرین ترجمه 🔁","تمرین جای خالی ✍️","💡 یه نکته بگو"],ctx:null}}let e3=[["big","large","بزرگ"],["small","little","کوچک"],["happy","glad","خوشحال"],["sad","unhappy","ناراحت"],["fast","quick","سریع"],["smart","clever","باهوش"],["begin","start","شروع کردن"],["end","finish","تمام کردن"],["beautiful","pretty","زیبا"],["angry","mad","عصبانی"],["rich","wealthy","ثروتمند"],["buy","purchase","خریدن"],["help","assist","کمک کردن"],["answer","reply","پاسخ دادن"],["choose","pick","انتخاب کردن"],["difficult","hard","سخت"],["easy","simple","آسان"],["correct","right","درست"],["wrong","incorrect","نادرست"],["famous","well-known","معروف"],["maybe","perhaps","شاید"],["ill","sick","بیمار"],["gift","present","هدیه"],["couch","sofa","مبل"],["movie","film","فیلم"],["kid","child","بچه"],["fix","repair","تعمیر کردن"],["almost","nearly","تقریباً"]],e4={man:"men",woman:"women",child:"children",foot:"feet",tooth:"teeth",mouse:"mice",goose:"geese",person:"people",ox:"oxen",fish:"fish",sheep:"sheep",deer:"deer",species:"species",series:"series"},e6=new Set(["leaf","loaf","wolf","knife","wife","life","thief","shelf","half","calf","elf","self"]),e9=new Set(["potato","tomato","hero","echo","veto"]);function e7(e,t){let n=e.toLowerCase().match(/[a-z][a-z'-]{1,}/g);return n?.length?n[n.length-1]:e.replace(t,"").replace(/[؟?!.،]/g,"").trim()}let e8=new Set(["نکته","نکات","راهبرد","راهنما","راهنمای","روش","روشها","یادگیری","یاد","بگیر","بگیرم","بگیری","برای","درباره","دربارهٔ","درمورد","یک","یه","چند","بده","بگو","بگویم","میخوام","می‌خوام","میخواهم","چی","چه","کدام","چطور","چگونه","چجوری","کنم","کردن","کن","شه","است","هست","بهترین","های","ها","هایی","بودن","داره","دارم","هستم","باشه","برنامه","برنامه‌ریزی","پلن","مسیر","روتین","تمرین","قدم","شروع","بدم","بدهم"]),te=/نکته|نکات|راهبرد|راهنمای یادگیری|روش یادگیری/i,tt=/چطور بگم|چی بگم|چی می.?شه|ترجمهٔ? کن|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .+ .+ و /i;function tn(e){let t=[...new Set(e.replace(/[\u200c\u200e\u200f]/g," ").split(/[^\u0600-\u06FF\u200c]+/).map(e=>e.trim().replace(/(?:هایی|های|ها)$/u,"")).filter(e=>e.length>=3&&!e8.has(e)))];if(!t.length)return null;let n=es.u.map(e=>{let n=`${e.t} ${e.d} ${e.cat}`,l=0;for(let a of t)n.includes(a)&&(l+=e.cat.includes(a)?2:1);return{t:e,s:l}}).filter(e=>e.s>0).sort((e,t)=>t.s-e.s);if(!n.length)return null;let l=[];for(let{t:e}of n){if(l.length>=3)break;l.some(t=>t.cat===e.cat)||l.push(e)}for(let{t:e}of n){if(l.length>=3)break;l.includes(e)||l.push(e)}return{label:function(e){let t=null,n=0;for(let l of es.t){let a=e.reduce((e,t)=>e+ +!!l.includes(t),0);a>n&&(n=a,t=l)}return t}(t)??t[0],tokens:t,tips:l}}let tl=/تمرین|برنامه|پلن|مسیر|روتین|قدم|شروع|چی کار کنم|چیکار کنم|از کجا/,ta=/هفتگی|هفته|امروز|روزانه|فردا|ماهانه|این ماه|جدول/,ti=[...s.H,...ei.K,...er.W],tr=/می‌?خوا(?:م|هم|هی|هید|د)[^.!؟\n]{0,40}?(?:یاد|بتونم|بتوانم|قوی|حرفه|بهتر|راحت|مسلط|بلد|پیشرفت)|دوست دارم[^.!؟\n]{0,30}?(?:یاد|بتونم|قوی|حرفه|مسلط|بلد)|هدفم[^.!؟\n]{0,25}?(?:یاد|تقویت|قوی|پیشرفت|تسلط)|باید[^.!؟\n]{0,20}?(?:یاد بگیرم|بلد (?:بشم|باشم)|قوی شم)/,ts=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی|تلفظ|فرق .{1,25} و |آزمون|کوییز|تصحیح|غلط|اشتباه|حرف اضافه|گرامر|زمان/,to=/موضوعات|موضوع‌ها|موضوع‌?های|چه موضوع|چند موضوع|دسته‌?های|چه دسته|چند دسته|فهرست (?:موضوع|نکته|دسته)|لیست (?:موضوع|نکته|دسته)|همهٔ (?:موضوع|نکته|دسته)|راهنمای (?:موضوعات|دسته)/,tf=/چطور بگم|چی بگم|ترجمه|معنی|تلفظ|فرق .{1,25} و |مثال بده/,th=/چالش|چلنج/,tu=/هفت|۷|7|موضوعی|هفتگی|روز|روزه|یک هفته/,tb=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .{1,25} و /,tc=/یک|چالش|چلنج|موضوعی|هفتگی|هفت\s?روزه|هفت|۷|7|روزانه|روزه|روز|هفته|بساز|بده|بدهم|برام|برای|می‌?خوا(?:م|هم)|می‌?خواهم|یه/g,tp=["روز ۱ — یاد بگیر","روز ۲ — تکرار کن","روز ۳ — بلند بگو","روز ۴ — در جمله به کار ببر","روز ۵ — بنویس","روز ۶ — مرور کن","روز ۷ — امتحان بده"],t$=/موضوع (?:تصادفی|تازه|جدید)|موضوعی (?:تصادفی|تازه|جدید)|پیشنهاد موضوع|چه چیزی (?:یاد بگیرم|بخونم|تمرین کنم)|چی (?:یاد بگیرم|بخونم)|امروز چی(?:کار)? (?:بخونم|یاد بگیرم|تمرین کنم)|راهنمایی کن چی یاد بگیرم/,tx=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .{1,25} و /,td=/مرور فاصله‌دار|فاصله‌دار|یادآور(?:ی)? کن|کی مرور کنم|زمان‌بندی مرور|برنامهٔ مرور|برنامه مرور/,tm=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .{1,25} و /,tg=/برنامه|مرور|فاصله‌دار|یادآور(?:ی)?|زمان‌بندی|کن|کنم|بده|بدهم|برام|برای|یک|یه|بساز|چه|کدام|موضوعی|موضوع/g,tk=[["امروز","برای اولین بار یاد بگیر و بلند تکرار کن."],["فردا","کوتاه مرور کن تا در حافظهٔ کوتاه‌مدت تثبیت شود."],["۳ روز بعد","دوباره مرور کن و یک جملهٔ تازه با آن بساز."],["۷ روز بعد","بدون نگاه‌کردن، نکته را از حفظ بگو."],["۱۴ روز بعد","در یک مکالمه یا نوشتهٔ واقعی به کارش ببر."],["۳۰ روز بعد","آزمون بگیر: بگو «از من آزمون بگیر» تا سنجیده شود."]],tw=/آزمون موضوعی|امتحان موضوعی|کوییز موضوعی|موضوعی (?:آزمون|امتحان) بگیر|از موضوع .{1,30} (?:آزمون|امتحان)/,ty=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .{1,25} و /,tv=/آزمون|امتحان|کوییز|موضوعی|موضوع|دسته|بگیر|بده|بدهم|برام|برای|یک|یه|از|چه|کدام/g,tE=/مقایسه/,tj=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|آزمون|امتحان|کوییز|quiz|تست/i,tF=new Set(["مقایسه","با","هم","چیست","چیه","کدام","بهتر","بیشتر","مهم‌تر","مهمتر","بگو","کن","کنم","کنید","برای","من","را","از","یک","یه","و","یا","به"]);function tI(e){return e.split(/\s+/).map(e=>e.replace(/[؟?.,!،:؛"'«»]/g,"").trim()).filter(e=>e&&!tF.has(e)).join(" ")}let tC=/(?:دو ?هفته|۲ ?هفته|14 ?روز|۱۴ ?روز)[\s\S]*?(?:برنامه|پلن|نقشه|جدول|بده|بساز)|(?:برنامه|پلن|نقشه|جدول)[\s\S]*?(?:دو ?هفته|۲ ?هفته|14 ?روز|۱۴ ?روز)/,tz=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)/,tM=["🎧 شنیداری: ۲۰ دقیقه پادکستِ ساده گوش کن و ۵ واژهٔ نو یادداشت کن.","🗣️ گفتار: ۱۰ دقیقه متن را بلند بخوان و صدای خودت را ضبط کن.","🃏 واژگان: ۱۵ کارتِ سررسیده را با سیستم لایتنر مرور کن.","🧱 گرامر: یک ساختارِ تازه را انتخاب کن و ۱۰ جمله با آن بساز.","📖 خواندن: یک متنِ کوتاه بخوان و در دو خط خلاصه‌اش را بنویس.","✍️ نوشتار: یک پاراگراف دربارهٔ روزت بنویس و با معلم تصحیح کن.","🔁 مرور: کارت‌های هفته را مرور کن و یک آزمونِ کوتاه بده."],tS=/(?:A1|A2|B1|B2|C1|C2|سطح\s*(?:پایه|مقدماتی|متوسط|بالا|پیشرفته))/i,t_=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)/,tA={A1:"روی جمله‌های کوتاه، واژه‌های روزمره و فعل‌های پرکاربرد تمرکز کن؛ روزی ۵ واژه و ۱۰ جملهٔ ساده.",A2:"مکالمهٔ کوتاه و زمان‌های ساده؛ روزی یک گفت‌وگوی کوتاه و ۱۰ دقیقه شنیدن.",B1:"روایتِ تجربه و بیانِ نظر؛ یک متنِ کوتاه بخوان، خلاصه کن و دربارهٔ آن سه جمله بگو.",B2:"بحث دربارهٔ موضوع‌های پیچیده و متقاعدسازی؛ یک مقالهٔ کوتاه و ۵ واژهٔ نو.",C1:"دقت و ظرافتِ زبان، اصطلاح‌ها و لحن؛ یک متنِ دشوار بخوان و بازنویسی کن.",C2:"تسلطِ نزدیک به بومی؛ نقد، طنز و سبک را تمرین کن و دامنهٔ اصطلاح‌ها را گسترش بده."},tq=/چند\s*(?:ساعت|ماه|وقت|هفته|روز|سال)|چقدر\s*(?:زمان|وقت|طول)|چقدر\s*طول|می\s*رسم|طول\s*می\s*کشد|زمان\s*لازم|چقدر\s*باید/,tL=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|دو\s?هفته|۱۴\s?روز|14\s?روز|هفت\s?روز|۷\s?روز|7\s?روز|۳۰\s?روز|30\s?روز/,tN=["A1","A2","B1","B2","C1","C2"],tW={A1:100,A2:200,B1:400,B2:600,C1:800,C2:1100},tT={مبتدی:"A1",پایه:"A1",مقدماتی:"A2",متوسط:"B1",بالا:"B2",بالاتر:"B2",پیشرفته:"C1"};function tB(e,t){return Math.max(1,Math.round(e/t/30))}let tO=/(?:سه|۳|3)\s*ماهه|(?:سه|۳|3)\s*ماه|(?:۹۰|90)\s*روز|بلندمدت|فصلی/,tH=/برنامه|پلن|نقشه|جدول|راهنما|بساز|بده|بچین|طراحی/,tZ=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|دو\s?هفته|۱۴\s?روز|14\s?روز|هفت\s?روز|۷\s?روز|7\s?روز/,tP=[{title:"فاز ۱ — ماه اول: بنیان و روانی اولیه",goal:"پایه‌ها را محکم کن؛ تا پایان ماه خودت را معرفی کنی، خرید کنی و مسیر بپرسی.",weeks:["هفتهٔ ۱: صداها و الفبا + ۱۰۰ واژهٔ پربسامد روزمره.","هفتهٔ ۲: فعل‌های پایه، جملهٔ ساده و معرفی خود و خانواده.","هفتهٔ ۳: زمان‌های حال ساده و حال استمراری + پرسش‌های روزمره.","هفتهٔ ۴: خرید، مسیر و مکالمهٔ کوتاه + مرور فاصله‌دار هفته‌های گذشته."]},{title:"فاز ۲ — ماه دوم: کاربرد و چهار مهارت",goal:"از واژه به کاربرد برو؛ گفت‌وگوی واقعی و شنیدن، خواندن و نوشتن را جدی بگیر.",weeks:["هفتهٔ ۵: گفت‌وگوی روزمره و نقش‌آفرینی موقعیت‌های واقعی.","هفتهٔ ۶: شنیدن فعال (پادکست/ویدیو) و تمرین سایه‌گویی (shadowing).","هفتهٔ ۷: خواندن متنِ ساده و خلاصه‌نویسی با واژه‌های کلیدی.","هفتهٔ ۸: نوشتن پیام و ایمیل کوتاه + یک آزمون کوتاه سنجش."]},{title:"فاز ۳ — ماه سوم: تسلط، دقت و سنجش",goal:"روانی و دقت را بالا ببر؛ روایت کن، نظر بده و خودت را بسنج.",weeks:["هفتهٔ ۹: زمان گذشته و آینده؛ روایتِ تجربه و برنامه‌ریزی.","هفتهٔ ۱۰: بیان نظر، بحث و اصطلاح‌های پرکاربرد.","هفتهٔ ۱۱: تلفظ، لحن و گفتار پیوسته (connected speech).","هفتهٔ ۱۲: آزمون سنجش سطح + جمع‌بندی و تعیین هدف دورهٔ بعد."]}],tU=/هدف\s*(?:هوشمند|اسمارت|دقیق|واضح|قابل\s*اندازه)|هدفی\s*(?:هوشمند|دقیق|واضح)|هدفم\s*را\s*(?:دقیق|واضح|هوشمند)|smart\s*goal|goal\s*setting/i,tD=/چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|سه\s?ماهه|۹۰\s?روز|90\s?روز|دو\s?هفته|۱۴\s?روز|14\s?روز|هفت\s?روز|۷\s?روز|7\s?روز/,tQ=new Set(["هدف","هدفم","هدفی","برای","درباره","دربارهٔ","اینکه","که","می‌خواهم","می‌خوام","خواهم","خوام","قصد","دارم","بساز","بنویس","کن","کنم","بده","یک","را"]),tJ=/(?:کارت|برگه)\s*(?:مطالعه|واژه|کلمه|لغت)|کارت\s*واژه|study\s*card|word\s*card|flash\s*card/i,tR=/چطور بگم|چی بگم|چی می.?شه|ترجمه کن|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)/,tK=Object.fromEntries(e_.f.map(e=>[e.id,e.label])),tV=/دایرهٔ?\s*(?:واژگان|واژه|لغات|کلمات)|اندازهٔ?\s*(?:واژگان|دایرهٔ?\s*واژه)|چند\s*(?:تا\s*)?(?:کلمه|واژه|لغت)\s*(?:می.?دان|می.?دون|بلدم|می.?شناسم)|vocabulary\s*size|برآورد\s*(?:واژگان|دایره)/i,tG=/چطور بگم|چی بگم|ترجمه|معنی (?:کلمه|واژه)|کارت\s*(?:واژه|مطالعه)/i,tX=["۱","۲","۳","۴","۵","۶"],tY={1:"پایه",2:"زندگی روزمره",3:"گسترش",4:"قدرت (C1/C2)",5:"روانی و تعامل",6:"خانه، خرید و مدرسه"},t0=[{min:0,max:2,cefr:"A1",size:"~۵۰۰ واژه"},{min:3,max:5,cefr:"A2",size:"~۱٬۰۰۰ واژه"},{min:6,max:8,cefr:"B1",size:"~۲٬۰۰۰ واژه"},{min:9,max:10,cefr:"B2",size:"~۴٬۰۰۰ واژه"},{min:11,max:11,cefr:"C1",size:"~۸٬۰۰۰ واژه"},{min:12,max:12,cefr:"C2",size:"~۱۶٬۰۰۰ واژه"}],t1=/واژه.?های?\s*(?:کلیدی|ضروری|مهم)|کلمات?\s*(?:کلیدی|ضروری|مهم)|۵\s*(?:واژه|کلمه|تا)|5\s*words?|key\s*words?|starter\s*words?/i,t2=/چطور بگم|چی بگم|ترجمه کن|معنی (?:کلمه|واژه)|کارت\s*(?:واژه|مطالعه)|دایرهٔ?\s*واژگان/i,t5=new Set(["واژه","واژه‌های","واژههای","کلمات","کلمه","کلیدی","ضروری","مهم","برای","درباره","دربارهٔ","موضوع","موقعیت","لطفا","لطفاً","بگو","بده","نشان","چی","چیه","چیست","۵","5","تا","واژه‌ی"]),t3=/آزمون\s*(?:سریع\s*)?(?:واژگان|واژه|لغت|کلمه)|امتحان\s*(?:واژگان|واژه|لغت)|کوییز\s*(?:واژگان|واژه|لغت)|quiz\s*(?:me\s*)?(?:on\s*)?(?:vocab|words?)|vocab\s*quiz|test\s*my\s*vocab/i,t4=/دایرهٔ?\s*واژگان|اندازهٔ?\s*واژگان|چند\s*(?:تا\s*)?(?:کلمه|واژه|لغت)\s*(?:می.?دان|می.?دون|بلدم)|کارت\s*(?:واژه|مطالعه)|۵\s*واژهٔ?\s*کلیدی|واژه.?های?\s*(?:کلیدی|ضروری|مهم)/i;function t6(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var t9=e.i(18893);let t7=/آزمون\s*(?:هم.?آوا|هم.?صدا|هم.?خوان)|امتحان\s*(?:هم.?آوا|هم.?صدا|هم.?خوان)|کوییز\s*(?:هم.?آوا|هم.?صدا)|(?:هم.?آوا|هم.?صدا|هم.?خوان).{0,15}(?:آزمون|امتحان|کوییز)|(?:آزمون|امتحان)\s*(?:واژه.?های?|کلمه.?های?)\s*هم.?صدا/i,t8=/معنی|ترجمه|چی بگم|چطور بگم|دایرهٔ?\s*واژگان/i;function ne(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let nt=/آزمون\s*(?:متضاد|مخالف)|امتحان\s*(?:متضاد|مخالف)|کوییز\s*(?:متضاد|مخالف)|(?:متضاد|مخالف).{0,12}(?:آزمون|امتحان|کوییز)|antonym\s*quiz/i,nn=/مترادف|جمله|ترجمه|چی بگم|چطور بگم/;function nl(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let na=/آزمون\s*(?:مترادف|هم.?معنی)|امتحان\s*(?:مترادف|هم.?معنی)|کوییز\s*(?:مترادف|هم.?معنی)|(?:مترادف|هم.?معنی).{0,12}(?:آزمون|امتحان|کوییز)|synonym\s*quiz/i,ni=/متضاد|مخالف|جمله|ترجمه|چی بگم|چطور بگم/;function nr(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let ns=/آزمون\s*(?:جمع|مفرد)|امتحان\s*(?:جمع|مفرد)|کوییز\s*(?:جمع|مفرد)|(?:جمع|مفرد).{0,10}(?:آزمون|امتحان|کوییز)|plural\s*quiz/i,no=/مترادف|متضاد|مخالف|هم.?آوا|جمله|ترجمه|چی بگم|چطور بگم|جمعیت|جمع.?بندی|جمع.?آوری/,nf=[{s:"book",p:"books",rule:"قاعدهٔ اصلی: +s"},{s:"cat",p:"cats",rule:"قاعدهٔ اصلی: +s"},{s:"car",p:"cars",rule:"قاعدهٔ اصلی: +s"},{s:"house",p:"houses",rule:"قاعدهٔ اصلی: +s"},{s:"table",p:"tables",rule:"قاعدهٔ اصلی: +s"},{s:"dog",p:"dogs",rule:"قاعدهٔ اصلی: +s"},{s:"pen",p:"pens",rule:"قاعدهٔ اصلی: +s"},{s:"school",p:"schools",rule:"قاعدهٔ اصلی: +s"},{s:"box",p:"boxes",rule:"پایان s/x/z/ch/sh: +es"},{s:"watch",p:"watches",rule:"پایان s/x/z/ch/sh: +es"},{s:"bus",p:"buses",rule:"پایان s/x/z/ch/sh: +es"},{s:"dish",p:"dishes",rule:"پایان s/x/z/ch/sh: +es"},{s:"class",p:"classes",rule:"پایان s/x/z/ch/sh: +es"},{s:"brush",p:"brushes",rule:"پایان s/x/z/ch/sh: +es"},{s:"baby",p:"babies",rule:"بی‌صدا + y: y→ies"},{s:"city",p:"cities",rule:"بی‌صدا + y: y→ies"},{s:"family",p:"families",rule:"بی‌صدا + y: y→ies"},{s:"story",p:"stories",rule:"بی‌صدا + y: y→ies"},{s:"country",p:"countries",rule:"بی‌صدا + y: y→ies"},{s:"leaf",p:"leaves",rule:"f/fe → ves"},{s:"knife",p:"knives",rule:"f/fe → ves"},{s:"wife",p:"wives",rule:"f/fe → ves"},{s:"shelf",p:"shelves",rule:"f/fe → ves"},{s:"wolf",p:"wolves",rule:"f/fe → ves"},{s:"potato",p:"potatoes",rule:"این واژه‌های o-دار: +es"},{s:"tomato",p:"tomatoes",rule:"این واژه‌های o-دار: +es"},{s:"hero",p:"heroes",rule:"این واژه‌های o-دار: +es"},{s:"man",p:"men",rule:"بی‌قاعده — حفظی"},{s:"woman",p:"women",rule:"بی‌قاعده — حفظی"},{s:"child",p:"children",rule:"بی‌قاعده — حفظی"},{s:"foot",p:"feet",rule:"بی‌قاعده — حفظی"},{s:"tooth",p:"teeth",rule:"بی‌قاعده — حفظی"},{s:"mouse",p:"mice",rule:"بی‌قاعده — حفظی"},{s:"person",p:"people",rule:"بی‌قاعده — حفظی"},{s:"goose",p:"geese",rule:"بی‌قاعده — حفظی"},{s:"sheep",p:"sheep",rule:"بی‌تغییر (مفرد = جمع)"},{s:"fish",p:"fish",rule:"بی‌تغییر (مفرد = جمع)"},{s:"deer",p:"deer",rule:"بی‌تغییر (مفرد = جمع)"}];function nh(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let nu=/آزمون\s*(?:حرف\s*تعریف|a\s*\/?\s*an|articles?)|امتحان\s*(?:حرف\s*تعریف|articles?)|کوییز\s*(?:حرف\s*تعریف|articles?)|(?:حرف\s*تعریف|articles?).{0,12}(?:آزمون|امتحان|کوییز)|article\s*quiz/i,nb=/جمله بساز|ترجمه|چی بگم|چطور بگم/,nc=[{s:"I have ___ cat.",a:"a",why:"اسمِ قابل‌شمارش و نامعیّن: a"},{s:"She ate ___ apple.",a:"an",why:"صدای آغازین مصوت: an"},{s:"___ moon is bright tonight.",a:"the",why:"چیزِ یگانه: the"},{s:"I like ___ music.",a:"—",why:"اسمِ غیرقابل‌شمارشِ کلی: بدونِ حرف تعریف"},{s:"He is ___ doctor.",a:"a",why:"شغل به‌صورت نامعیّن: a"},{s:"It took ___ hour.",a:"an",why:"h در hour تلفظ نمی‌شود؛ صدای مصوت: an"},{s:"___ sun rises in the east.",a:"the",why:"چیزِ یگانه: the"},{s:"We go to ___ school every day.",a:"—",why:"مکان‌های عام (school) بدونِ the: بدونِ حرف تعریف"},{s:"There is ___ old man.",a:"an",why:"صدای آغازین مصوت (old): an"},{s:"She bought ___ umbrella.",a:"an",why:"صدای آغازین مصوت (umbrella): an"},{s:"I saw ___ elephant at the zoo.",a:"an",why:"صدای آغازین مصوت (elephant): an"},{s:"He plays ___ guitar.",a:"the",why:"سازها با the: the"},{s:"___ Amazon is a long river.",a:"the",why:"نامِ رودخانه با the: the"},{s:"I need ___ information.",a:"—",why:"information غیرقابل‌شمارش و کلی: بدونِ حرف تعریف"},{s:"Can you give me ___ pen?",a:"a",why:"یک چیزِ نامعیّن: a"},{s:"This is ___ best day.",a:"the",why:"صفتِ برتر (best) با the: the"},{s:"___ Japan is in Asia.",a:"—",why:"نامِ کشور (مفرد) بدونِ the: بدونِ حرف تعریف"},{s:"I have ___ idea.",a:"an",why:"صدای آغازین مصوت (idea): an"},{s:"She is ___ honest woman.",a:"an",why:"h در honest تلفظ نمی‌شود: an"},{s:"He goes to ___ bed at ten.",a:"—",why:"عبارتِ go to bed بدونِ حرف تعریف"},{s:"___ Pacific is huge.",a:"the",why:"نامِ اقیانوس با the: the"},{s:"I want ___ water.",a:"—",why:"water غیرقابل‌شمارش و کلی: بدونِ حرف تعریف"},{s:"We saw ___ beautiful sunset.",a:"a",why:"یک چیزِ نامعیّن (sunset): a"},{s:"He is ___ engineer.",a:"an",why:"صدای آغازین مصوت (engineer): an"},{s:"___ Nile flows through Egypt.",a:"the",why:"نامِ رودخانه با the: the"},{s:"She wants to be ___ teacher.",a:"a",why:"شغل به‌صورت نامعیّن: a"},{s:"___ Earth goes around the sun.",a:"the",why:"سیّارهٔ ما با the: the"},{s:"I bought ___ new phone.",a:"a",why:"یک چیزِ نامعیّن (phone): a"},{s:"He is ___ university student.",a:"a",why:"واژهٔ university صدای «یو» دارد، پس a"},{s:"We had ___ amazing time.",a:"an",why:"صدای آغازین مصوت (amazing): an"}],np=["a","an","the","—"];function n$(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let nx=/آزمون\s*(?:مقایسه|تفاوت)|امتحان\s*(?:مقایسه|تفاوت)|کوییز\s*(?:مقایسه|تفاوت)|(?:مقایسه|تفاوت).{0,15}(?:آزمون|امتحان|کوییز)|compare\s*quiz|comparison\s*quiz/i,nd=/ترجمه|چی بگم|چطور بگم|جمله بساز|صفت|comparative|superlative/i;function nm(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let ng=/شبکهٔ?\s*واژه|خانوادهٔ?\s*واژه|همه\s*چیز\s*(?:درباره|از|راجع به)\s*(?:کلمه|واژه)|word\s*(?:network|web|family)/i,nk=/چطور بگم|چی بگم|ترجمه|آزمون|امتحان|کوییز|quiz|تست/i,nw=[{adj:"big",comp:"bigger",sup:"biggest",fa:"بزرگ",rule:"یک‌بخشی + پایان صامت-مصوت-صامت: حرف آخر دوبل می‌شود."},{adj:"tall",comp:"taller",sup:"tallest",fa:"بلند",rule:"صفت کوتاه: فقط er / est."},{adj:"fast",comp:"faster",sup:"fastest",fa:"سریع",rule:"صفت کوتاه: فقط er / est."},{adj:"small",comp:"smaller",sup:"smallest",fa:"کوچک",rule:"صفت کوتاه: فقط er / est."},{adj:"hot",comp:"hotter",sup:"hottest",fa:"داغ",rule:"صامت-مصوت-صامت: حرف آخر دوبل می‌شود (hotter)."},{adj:"thin",comp:"thinner",sup:"thinnest",fa:"لاغر",rule:"صامت-مصوت-صامت: حرف آخر دوبل می‌شود."},{adj:"wet",comp:"wetter",sup:"wettest",fa:"خیس",rule:"صامت-مصوت-صامت: حرف آخر دوبل می‌شود."},{adj:"sad",comp:"sadder",sup:"saddest",fa:"غمگین",rule:"صامت-مصوت-صامت: حرف آخر دوبل می‌شود."},{adj:"happy",comp:"happier",sup:"happiest",fa:"خوشحال",rule:"بی‌صدا + y: y به i تبدیل و er / est می‌گیرد."},{adj:"easy",comp:"easier",sup:"easiest",fa:"آسان",rule:"بی‌صدا + y: y به i تبدیل و er / est می‌گیرد."},{adj:"heavy",comp:"heavier",sup:"heaviest",fa:"سنگین",rule:"بی‌صدا + y: y به i تبدیل و er / est می‌گیرد."},{adj:"busy",comp:"busier",sup:"busiest",fa:"مشغول",rule:"بی‌صدا + y: y به i تبدیل و er / est می‌گیرد."},{adj:"dry",comp:"drier",sup:"driest",fa:"خشک",rule:"بی‌صدا + y: y به i تبدیل و er / est می‌گیرد."},{adj:"funny",comp:"funnier",sup:"funniest",fa:"بامزه",rule:"بی‌صدا + y: y به i تبدیل و er / est می‌گیرد."},{adj:"old",comp:"older",sup:"oldest",fa:"پیر",rule:"صفت کوتاه: فقط er / est."},{adj:"young",comp:"younger",sup:"youngest",fa:"جوان",rule:"صفت کوتاه: فقط er / est."},{adj:"new",comp:"newer",sup:"newest",fa:"نو",rule:"صفت کوتاه: فقط er / est."},{adj:"slow",comp:"slower",sup:"slowest",fa:"آهسته",rule:"صفت کوتاه: فقط er / est."},{adj:"strong",comp:"stronger",sup:"strongest",fa:"قوی",rule:"صفت کوتاه: فقط er / est."},{adj:"cold",comp:"colder",sup:"coldest",fa:"سرد",rule:"صفت کوتاه: فقط er / est."},{adj:"warm",comp:"warmer",sup:"warmest",fa:"گرم",rule:"صفت کوتاه: فقط er / est."},{adj:"clean",comp:"cleaner",sup:"cleanest",fa:"تمیز",rule:"صفت کوتاه: فقط er / est."},{adj:"late",comp:"later",sup:"latest",fa:"دیر",rule:"ختم‌شده به e: فقط r / st."},{adj:"nice",comp:"nicer",sup:"nicest",fa:"خوشایند",rule:"ختم‌شده به e: فقط r / st."},{adj:"large",comp:"larger",sup:"largest",fa:"بزرگ (وسعت)",rule:"ختم‌شده به e: فقط r / st."},{adj:"simple",comp:"simpler",sup:"simplest",fa:"ساده",rule:"دو بخشیِ ختم‌شده به e: er / est."},{adj:"good",comp:"better",sup:"best",fa:"خوب",rule:"بی‌قاعده: good → better → best."},{adj:"bad",comp:"worse",sup:"worst",fa:"بد",rule:"بی‌قاعده: bad → worse → worst."},{adj:"far",comp:"farther",sup:"farthest",fa:"دور",rule:"بی‌قاعده: far → farther → farthest (یا further)."},{adj:"little",comp:"less",sup:"least",fa:"کم",rule:"بی‌قاعده: little → less → least."},{adj:"famous",comp:"more famous",sup:"most famous",fa:"مشهور",rule:"صفت بلند: more / most + صفت."},{adj:"expensive",comp:"more expensive",sup:"most expensive",fa:"گران",rule:"صفت بلند: more / most + صفت."},{adj:"beautiful",comp:"more beautiful",sup:"most beautiful",fa:"زیبا",rule:"صفت بلند: more / most + صفت."},{adj:"interesting",comp:"more interesting",sup:"most interesting",fa:"جالب",rule:"صفت بلند: more / most + صفت."},{adj:"careful",comp:"more careful",sup:"most careful",fa:"مراقب",rule:"صفت بلند: more / most + صفت."},{adj:"difficult",comp:"more difficult",sup:"most difficult",fa:"دشوار",rule:"صفت بلند: more / most + صفت."},{adj:"modern",comp:"more modern",sup:"most modern",fa:"مدرن",rule:"صفت بلند: more / most + صفت."}];function ny(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}let nv=["on","in","at","to","for","with","of","about","from","by","into","after","over","under","between","during","since","until","against","through","toward","off","up","out"],nE=function(){let e=[],t=new Set;for(let n of w.W){if("زمان"===n.cat||"مکان"===n.cat)continue;let l=n.head.trim();if(!l||l.includes("+"))continue;let a=l.split("/")[0].trim().split(/\s+/);if(a.length<2)continue;let i=a[a.length-1].toLowerCase();if(!nv.includes(i))continue;let r=a.slice(0,-1).join(" ").toLowerCase();if(!r||!/[a-z]/.test(r))continue;let s=`${r}|${i}`;t.has(s)||(t.add(s),e.push({stem:r,answer:i,item:n,variants:l.split("/").map(e=>e.trim().split(/\s+/).pop()||"").map(e=>e.toLowerCase()).filter(Boolean)}))}return e}();function nj(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var nF=e.i(29481);function nI(e){return e.replace(/[\u200c\u200e\u200f]/g," ").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))).replace(/[٠-٩]/g,e=>String("٠١٢٣٤٥٦٧٨٩".indexOf(e))).replace(/\s+/g," ").trim()}let nC={اول:1,یک:1,دوم:2,دو:2,سوم:3,سه:3,چهارم:4,چهار:4,پنجم:5,پنج:5,ششم:6,شش:6,هفتم:7,هفت:7,هشتم:8,هشت:8,نهم:9,نه:9,دهم:10,ده:10,یازدهم:11,یازده:11,دوازدهم:12,دوازده:12},nz=ee.U.length,nM=/صفر تا صد|نقشهٔ کامل|نقشه کامل|نقشهٔ کل|120 گام|مسیر ۱۲۰|دورهٔ ۱۲۰|دوره ۱۲۰|از کدام گام|چند گام|صفر تا صد.*(?:چیه|چیست|چند)|مسیر.*چند گام/,nS=/گام\s*(?:بعد|بعدی|تازه)|مرحله\s*(?:بعد|بعدی)|گام بعدش/;function n_(e){let t,n,l,a,i,r=Math.min(nz,Math.max(1,e)),s=ee.U[r-1],o=ee.U[r]??null;return{text:`قدم بعدی تو: مرحلهٔ ${(0,m.f)(s.n)} — ${s.title} (${s.cefr})

`+(t=ee.U[r-1],n=ee.k.filter(e=>e.stage===r),l=`📍 مرحلهٔ ${(0,m.f)(t.n)} — ${t.cefr}: ${t.title}
🎯 ${t.summary}`,a=n.slice(0,4).map((e,t)=>`${(0,m.f)(t+1)}) ${e.fa} — ${e.goal}`).join("\n"),i=n.length>4?`
… و ${(0,m.f)(n.length-4)} گام دیگر در همین مرحله.`:"",`${l}

${a}${i}

✅ معیار موفقیت (اولین گام): ${n[0]?.test??""}
🔗 ابزار: ${n[0]?.learn.label??"دوره"}

تیک هر گام را در صفحهٔ /course بزن تا پیشرفتت ذخیره شود.`)+(o?`

بعد از این: مرحلهٔ ${(0,m.f)(o.n)} — ${o.title}`:"\n\n🎉 این آخرین مرحله است؛ حالا از خودت امتحان بگیر!"),link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:o?["گام بعدی",`مرحلهٔ ${(0,m.f)(o.n)}`,"آزمون بگیر 📝"]:["آزمون بگیر 📝","صفر تا صد را نشانم بده"],ctx:null}}function nA(){try{return(0,nF.j)()}catch{return 1}}var nq=e.i(21232),nL=e.i(38694),nN=e.i(42985),nW=e.i(8798),nT=e.i(26662),nB=e.i(82375);function nO(e,t){try{return e?JSON.parse(e):t}catch{return t}}function nH(){let e=nO("u"<typeof localStorage?null:localStorage.getItem("lf_core_known"),[]),t=nO("u"<typeof localStorage?null:localStorage.getItem("lf_done"),{}),n=nO("u"<typeof localStorage?null:localStorage.getItem("lf_profile"),{}),l=nO("u"<typeof localStorage?null:localStorage.getItem("lf_leitner"),{}),a=nO("u"<typeof localStorage?null:localStorage.getItem("lf_daily_done"),{}),i=nO("u"<typeof localStorage?null:localStorage.getItem("lf_learner_profile"),{});return{known:new Set(Array.isArray(e)?e:[]),done:Object.keys(t||{}).length,xp:n.xp??0,streak:n.streak??0,cefr:n.cefr??"تعیین‌نشده",leitner:Object.keys(l||{}).length,daily:Object.keys(a||{}).filter(e=>a[e]).length,skills:i.skills??{}}}let nZ={vocab:"واژگان",grammar:"گرامر",spelling:"املای دشوار",pronunciation:"تلفظ",listening:"شنیداری",reading:"درک مطلب",writing:"نوشتار",usUk:"تفاوت US/UK",academic:"واژگان آکادمیک",connected:"گفتار پیوسته"},nP=/(?:گزارش\s*پیشرفت|آمار\s*(?:من|یادگیری)|پیشرفت\s*(?:من|م چطوره|م چقدره|چقدر کردم)|چقدر\s*(?:پیشرفت|یاد گرفتم)|عملکرد\s*من)/i,nU=/(?:چرا\s*(?:اشتباه|غلط)|علت\s*(?:اشتباه|غلط)|اشتباه(?:م|م رو|م را)\s*چیه|کجای\s*(?:این\s*)?جمله\s*غلطه|تحلیل\s*غلط|توضیح\s*بده\s*چرا|why\s*(?:is|was)\s*(?:this|it)\s*wrong)/i;function nD(e){return(e.match(/[A-Za-z][A-Za-z'’\-0-9]*(?:[ \t,;:]+[A-Za-z0-9][A-Za-z'’\-0-9]*)*[.!?]?/g)??[]).map(e=>e.trim()).sort((e,t)=>t.split(/\s+/).length-e.split(/\s+/).length)[0]??""}let nQ=/(?:برنامه\s*(?:ی|ٔ)?\s*(?:هفتگی|۷\s*روزه|هفت\s*روز)|برنامه\s*ساز|هفته\s*(?:ی|ٔ)?\s*(?:خودم|من)|plan\s*for\s*(?:a|the)\s*week)/i,nJ=/(?:طبیعی.?تر|روان.?تر|حرفه.?ای.?تر|رسمی.?تر|بهتر\s*بنویس|بهبود\s*دادن\s*(?:این\s*)?جمله|improve\s*(?:this|my)\s*(?:sentence|writing)|make\s*(?:this|it)\s*more\s*(?:natural|formal|professional))/i,nR=/(?:واژه|کلمه)\s*(?:ی|ٔ)?\s*(?:پیشرفته|سطح\s*بالا|آکادمیک|حرفه.?ای|جدید|سخت|C1|C2)|یک\s*واژه\s*(?:ی|ٔ)?\s*(?:جدید|سخت|پیشرفته)|advanced\s*word|teach\s*me\s*a\s*(?:new|advanced)\s*word/i;function nK(e){return e.replace(/[\u200c\u200e\u200f]/g," ").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ه").replace(/[أإآ]/g,"ا").replace(/بلیت/g,"بلیط").replace(/[\u064B-\u0652\u0670]/g,"").replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))).replace(/[^آ-یa-zA-Z0-9\s]/g," ").replace(/\s+/g," ").trim()}let nV=new Set(["از","به","با","که","را","رو","در","برای","این","آن","یه","یک","و","یا","من","تو","او","ما","شما","اون","است","هست","بود","شد","میشه","می","خوام","کن","کنم","کنی","کنه","کنید","بگم","بگو","بگویم","بگیم","بگید","چطور","چجوری","چگونه","چطوری","چی","چیه","چیست","انگلیسی","انگلیسیش","انگلیسی‌اش","ترجمه","معنی","یعنی","لطفا","لطفاً","دارم","داره","میخوام","می‌خوام","خواهم","می‌شه","می‌شود","بشه","شود","کرد","کردن","چکار","چیکار","حالا","دیگه"]);function nG(e){return nK(e).split(" ").filter(e=>e.length>=2&&!nV.has(e))}let nX=new Set(["a","an","the","is","am","are","was","were","be","to","of","in","on","at","and","or","but","i","you","he","she","it","we","they","this","that","there","my","your","his","her","its","our","their","do","does","did","have","has","had","will","would","can","could","should","not"]),nY=null;function n0(){if(nY)return nY;let e=[],t=new Set,n=(n,l,a,i)=>{let r=n.trim(),s=l.trim();if(!r||!s)return;let o=r.toLowerCase().replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();if(!o||t.has(o))return;t.add(o);let f=new Set(r.toLowerCase().match(/[a-z]+/g)?.filter(e=>e.length>1&&!nX.has(e))??[]);e.push({en:r,fa:s,href:a,label:i,toks:new Set(nG(s)),norm:nK(s),enToks:f})};return eK.m.forEach(e=>n(e.en,e.fa,"/translate","تمرین ترجمه")),h.j.forEach(e=>e.lines.forEach(t=>n(t.en,t.fa,"/situations",`موقعیت \xab${e.titleFa}\xbb`))),s.H.forEach(e=>n(e.en,e.fa,"/phrases","جمله‌های کاربردی")),ei.K.forEach(e=>n(e.en,e.fa,"/phrases","جمله‌های کاربردی")),er.W.forEach(e=>n(e.en,e.fa,"/phrases","جمله‌های کاربردی")),o.J.forEach(e=>n(e.en,e.fa,"/idioms","اصطلاح‌ها")),nY=e,e}let n1=null;function n2(){if(n1)return n1;let e=new Map,t=t=>{let n=t.en.toLowerCase();n&&!e.has(n)&&e.set(n,t)};return a.f.forEach(e=>e.units.forEach(e=>e.vocab.forEach(e=>t({en:e.en,fa:e.fa})))),f.r.forEach(e=>t({en:e.en,fa:e.fa})),n1=[...e.values()]}let n5=/(?:چطور|چجوری|چگونه|چطوری)\s*(?:بگم|بگویم|بنویسم|بگیم|بگید)|به\s*انگلیسی|انگلیسی(?:ش|اش|\s*ش)?\s*(?:چی(?:ه|ست|میشه|می‌شه))|how\s+(?:do|can|should|would)\s+(?:i|you|we)\s+say|(?:ترجمه|معنی)\s*(?:کن|کنید|کنم)/i,n3=new Set(["am","is","are","was","were","be","been","being"]),n4=new Set(["do","does","did"]),n6=new Set(["will","would","can","could","should","must","may","might","shall"]),n9=new Set(["what","who","where","when","why","how","which","whose","whom"]),n7=new Set(["i","you","he","she","it","we","they","this","that","these","those","there"]),n8={is:"بودن (فعل to be)",am:"بودن (فعل to be)",are:"بودن (فعل to be)",was:"بود (گذشتهٔ to be)",were:"بودند (گذشتهٔ to be)",be:"بودن",been:"قسمت سوم be",has:"داشتن (سوم شخص)",have:"داشتن",had:"داشت (گذشته/قسمت سوم)",does:"انجام دادن (کمکی/سوم شخص)",do:"انجام دادن (کمکی)",did:"انجام داد (گذشته/کمکی)",done:"قسمت سوم do",not:"نه (منفی‌ساز)","n't":"نه (منفی‌ساز)",a:"یک (حرف تعریف نامعین)",an:"یک (حرف تعریف نامعین)",the:"حرف تعریف معرفه",i:"من",you:"تو / شما",he:"او (مرد)",she:"او (زن)",it:"آن",we:"ما",they:"آن‌ها",my:"مال من",your:"مال تو",his:"مال او",her:"مال او / او را",its:"مال آن",our:"مال ما",their:"مال آن‌ها",this:"این",that:"آن",these:"این‌ها",those:"آن‌ها",in:"در",on:"روی",at:"در/به (نقطهٔ دقیق)",to:"به / به سوی",for:"برای",with:"با",from:"از",of:"از / مالِ",and:"و",but:"اما",or:"یا",very:"خیلی",really:"واقعاً",please:"لطفاً",yes:"بله",no:"نه"},le={"don't":"do + not (منفی حال ساده)","doesn't":"does + not (منفی حال ساده)","didn't":"did + not (منفی گذشته)","isn't":"is + not","aren't":"are + not","wasn't":"was + not","weren't":"were + not","can't":"can + not (نمی‌تواند)","couldn't":"could + not","won't":"will + not","wouldn't":"would + not","shouldn't":"should + not","haven't":"have + not","hasn't":"has + not","hadn't":"had + not","i'm":"I am","i've":"I have","i'll":"I will","i'd":"I would / I had","you're":"you are","you've":"you have","you'll":"you will","he's":"he is / he has","she's":"she is / she has","it's":"it is / it has","we're":"we are","they're":"they are","that's":"that is","there's":"there is","let's":"let us"},lt=/(?:تحلیل|کالبدشکافی|آنالیز)(?:\s*کن)?|(?:این|یه)\s*جمله\s*(?:را|رو)?\s*(?:تحلیل|بررسی)|ساختار\s*(?:این\s*)?جمله|جمله\s*رو\s*بررسی|(?:بررسی|بازبینی)\s*(?:این\s*)?(?:جمله|متن)/i,ln=/(?:کجای|کجا(?:م| هستم)|چقدر (?:راه|مانده|پیش)|چی(?:کار| کار) کنم|چه کاری کنم|از کجا (?:شروع|آغاز)|قدم بعدی|بعد از این|حالا چی(?:کار)?|باید چی(?:کار)? کنم|چطور شروع کنم)/,ll=/(?:تصحیح|ویرایش|غلط.?یابی|غلط.?گیری)\s*(?:کن|کنید|کنم)?|چک\s*(?:کن|کنید)|متنم\s*را|نوشته.?ام\s*را|متن زیر|grammar check|check (?:my|this) (?:text|writing|english)/i,la={vocab:"واژگان و فعل‌های عبارتی",grammar:"گرامر و ساختار جمله",spelling:"املای دشوار",pronunciation:"تلفظ و جفت صداها",listening:"شنیداری و هم‌نشینی",reading:"درک مطلب",writing:"نوشتار و الگوها",usUk:"تفاوت آمریکایی/بریتانیایی",academic:"واژگان آکادمیک",connected:"گفتار پیوسته و آهنگ"},li=/(?:مرور|فلش.?کارت|کارت.?ها|لایتنر).{0,20}(?:امروز|سررسید|چی|کنم)|چی(?: رو| را)? مرور کنم|برنامهٔ? مرور|مرور هوشمند|due cards?/i,lr=/(?:از صفر|صفر تا صد|صفرتاصد|چطور (?:انگلیسی|زبان) یاد بگیرم|چگونه (?:انگلیسی|زبان) یاد بگیرم|روش (?:یادگیری|آموزش) انگلیسی|برنامهٔ? (?:یادگیری|مطالعه|آموزش))/,ls=/(?:برنامه|پلن|مسیر|نقشه)[^0-9۰-۹]{0,8}۷\s*(?:روزه|روز)|هفت\s*روزه|یک\s*هفته\s*(?:از|تمرین)/,lo=/(?:آزمون|کوییز|کوئیز|تست|امتحان)\s*(?:سریع|کوتاه|۵|پنج)|۵\s*سؤال|پنج\s*سؤال|سؤال(?:های)?\s*سریع/,lf=/(?:جواب|پاسخ|کلید)\s*(?:های)?\s*(?:آزمون|کوییز|کوئیز|تست)|جواب(?:ها|های)ی?\s*(?:آزمون|کوییز)|کلید\s*آزمون/,lh=[["شنبه","صداها و الفبا","۲۰ دقیقه فونیکس + ۱۰ واژهٔ بستهٔ «حیوانات وحش»","/phonics"],["یکشنبه","جمله‌های سلام و معرفی","موقعیت «سلام و معرفی خود» را ۳ بار نقش‌آفرینی کن","/situations"],["دوشنبه","واژه‌های طلایی — باند ۱","۲۰ واژه را با لایتنر مرور کن","/core-words"],["سه‌شنبه","گذشتهٔ ساده","برگهٔ گرامر + ۱۰ جملهٔ گذشته بساز","/grammar"],["چهارشنبه","شنیدن و دیکته","یک داستان کوتاه گوش بده و ۵ جمله دیکته کن","/dictation"],["پنجشنبه","خواندن","یک متن A1 بخوان و ۳ سؤالش را جواب بده","/reading"],["جمعه","آزمون و مرور","آزمون ۵ سؤالی سریع + مرور دفتر اشتباهات","/mock-exam"]];function lu(e){let t=[];for(let n of(0,i.T)(f.r,2,`${e}-quiz-words`)){let l=(0,i.T)(f.r.filter(e=>e.en!==n.en&&e.fa!==n.fa),3,`${e}-q-${n.en}`),a=[n.fa,...l.map(e=>e.fa)],r=(0,i.T)([0,1,2,3],4,`${e}-ord-${n.en}`).map(e=>a[e]);t.push({q:`معنی \xab${n.en}\xbb چیست؟`,options:r,answer:r.indexOf(n.fa),hint:`${n.en} — ${n.exEn}`})}let n=(0,i.T)(o.J,1,`${e}-quiz-idiom`)[0];if(n){let l=(0,i.T)(o.J.filter(e=>e.en!==n.en&&e.fa!==n.fa),3,`${e}-idiom-other`),a=[n.fa,...l.map(e=>e.fa)],r=(0,i.T)([0,1,2,3],4,`${e}-idiom-ord`).map(e=>a[e]);t.push({q:`اصطلاح \xab${n.en}\xbb یعنی چه؟`,options:r,answer:r.indexOf(n.fa),hint:n.exEn})}let l=(0,i.T)(x.N,1,`${e}-quiz-pair`)[0];if(l){let n=[l.a.w,l.b.w],a=(0,i.T)([0,1],2,`${e}-pair-ord`);t.push({q:`کدام کلمه درست است؟ \xab${l.a.exEn.replace(RegExp(l.a.w,"i"),"____")}\xbb`,options:a.map(e=>n[e]),answer:a.indexOf(0),hint:l.tip})}let a=(0,i.T)(w.W.filter(e=>"فعل + حرف اضافه"===e.cat||"صفت + حرف اضافه"===e.cat),1,`${e}-quiz-prep`)[0];if(a){let n=(a.head.match(/\b(of|on|to|for|in|at|with|from|about|into)\b/)??[a.head.split(" ").pop()??""])[0],l=["of","on","to","for","in","at","with","about"].filter(e=>e!==n),r=[n,...(0,i.T)(l,3,`${e}-prep-wrong`)],s=(0,i.T)([0,1,2,3],4,`${e}-prep-ord`).map(e=>r[e]);t.push({q:`کدام حرف اضافه با \xab${a.head.replace(/\s*\+\s*(?:حرف اضافه|مدت).*$/,"").trim()}\xbb می‌آید؟`,options:s,answer:s.indexOf(n),hint:a.exEn})}let r=(0,i.T)(v.B,1,`${e}-quiz-verb`)[0];if(r){let n=(0,i.T)(v.B.filter(e=>e.p!==r.p),3,`${e}-verb-other`),l=[r.p,...n.map(e=>e.p)],a=(0,i.T)([0,1,2,3],4,`${e}-verb-ord`).map(e=>l[e]);t.push({q:`گذشتهٔ \xab${r.b}\xbb چیست؟`,options:a,answer:a.indexOf(r.p),hint:`${r.b} – ${r.p} – ${r.pp}`})}return t.slice(0,5)}var lb=e.i(25764),lc=e.i(35123),lp=e.i(2011);let l$=(e,t)=>({...e,text:e.text?e.text.replace(/\d/g,e=>"۰۱۲۳۴۵۶۷۸۹"[Number(e)]):e.text,ctx:t??null}),lx=[{re:/نکتهٔ تلفظ|نکته‌های تلفظ|نکات تلفظ/i,items:nL.L,emoji:"🗣️",title:"نکتهٔ تلفظ",numbered:!0,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["حداقل جفت‌های صدا 🎧","از من آزمون بگیر 📝","🃏 تمرین واژه"],speakEn:"Practice a little every day."},{re:/نکتهٔ (?:واژه|واژگان)|نکته‌های (?:واژه|واژگان)|نکات (?:واژه|واژگان)/i,items:nL.z,emoji:"🃏",title:"راهبرد یادگیری واژه",numbered:!0,link:{href:"/flashcards",label:"فلش‌کارت‌ها 🃏"},chips:["یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🧱 ترکیب‌های کاربردی"]},{re:/نکتهٔ گرامر|نکته‌های گرامر|نکات گرامر/i,items:nL.J,emoji:"🧠",title:"راهبرد یادگیری گرامر",numbered:!0,link:{href:"/grammar",label:"گرامر 🧠"},chips:["🕰️ زمان‌ها","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},{re:/نکتهٔ نوشتن|نکته‌های نوشتن|نکات نوشتن/i,items:nL.V,emoji:"✍️",title:"نکتهٔ نوشتن",numbered:!0,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["قالب ایمیل رسمی ✉️","✍️ تصحیح جمله","از من آزمون بگیر 📝"]},{re:/نکتهٔ آزمون|نکته‌های آزمون|نکات آزمون/i,items:nL._,emoji:"📝",title:"نکتهٔ آزمون",numbered:!0,link:{href:"/mock-exam",label:"آزمون آزمایشی 📋"},chips:["آزمون آزمایشی","از من آزمون بگیر 📝","راهنمای کامل یادگیری 📘"]},{re:/برنامه.{0,2}روزانه.{0,5}کامل/i,items:nL.b,emoji:"📅",title:"برنامهٔ کامل روزانه (روزی ۲۴ دقیقه)",numbered:!1,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["برنامهٔ هفتگی کامل","📅 برنامه امروز","از من آزمون بگیر 📝"]},{re:/برنامه.{0,2}هفتگی.{0,5}کامل/i,items:nL.K,emoji:"📅",title:"برنامهٔ کامل هفتگی (روزی ۱۵ تا ۳۰ دقیقه)",numbered:!1,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["برنامهٔ روزانه کامل","📅 برنامه امروز","راهنمای کامل یادگیری 📘"]},{re:/اشتباهات یادگیری|اشتباهات رایج یادگیری|پیت.?فول/i,items:nL.N,emoji:"🚫",title:"اشتباهات رایج یادگیری",numbered:!0,link:{href:"/mistakes",label:"اشتباهات رایج 🚫"},chips:["نکتهٔ تلفظ","برنامهٔ روزانه کامل","راهنمای کامل یادگیری 📘"]},{re:/نکته.?های? یادگیری|نکات یادگیری|راهبردهای? یادگیری/i,items:nL.v,emoji:"💡",title:"نکته‌های یادگیری",numbered:!0,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["اشتباهات رایج یادگیری","برنامهٔ روزانه کامل","راهنمای کامل یادگیری 📘"]}],ld=[{re:/رنگ.?آمیزی|نقاشی بکشم|رنگ کنم/i,text:"🎨 رنگ‌آمیزی جادویی اینجاست! ۸ تصویر تعاملی (خانه، گربه، ماهی، پروانه، ماشین، گل، ربات، بستنی) — رنگ انتخاب کن، روی هر قسمت بزن، واژه‌های انگلیسی‌اش را بشنو و نقاشی‌ات را دانلود کن. پیشرفتت ذخیره می‌شود!",link:{href:"/coloring",label:"شروع رنگ‌آمیزی 🎨"},chips:["🎬 ویدیوی آموزشی","👶 پایهٔ کودکان","یه کلمه یادم بده 🎲"]},{re:/ویدیو|فیلم آموزشی|کارتون|انیمیشن/i,text:"🎬 ویدیوهای آموزشی متحرک: ۸ قسمت (الفبا، رنگ‌ها، اعداد، خانواده، سلام، حیوانات، بدن، میوه‌ها) با گویندگی انگلیسی، زیرنویس فارسی، کنترل سرعت و صدا — مثل کارتون‌های کتاب ولی تعاملی و آفلاین!",link:{href:"/video-lessons",label:"تماشای ویدیوها 🎬"},chips:["🎨 رنگ‌آمیزی","🔤 فونیکس","از من آزمون بگیر 📝"]},{re:/نکتهٔ شنیداری|نکته‌های شنیداری|نکات شنیداری/i,text:"🎧 نکته‌های شنیداری در دستهٔ «شنیداری» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["از من آزمون بگیر 📝","🎧 حداقل جفت","راهنمای کامل یادگیری 📘"]},{re:/نکتهٔ گفتاری|نکته‌های گفتاری|نکات گفتاری/i,text:"🗣️ نکته‌های گفتاری در دستهٔ «مکالمه» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",link:{href:"/speaking",label:"تمرین گفتاری 🗣️"},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","از من آزمون بگیر 📝"]},{re:/نکتهٔ خواندن|نکته‌های خواندن|نکات خواندن/i,text:"📖 نکته‌های خواندن در دستهٔ «خواندن» صفحهٔ نکته‌ها آمده‌اند. یک متن کوتاه از همین‌جا شروع کن.",link:{href:"/reading",label:"متن‌های خواندنی 📖"},chips:["متن A2 بخوان 📖","از من آزمون بگیر 📝","راهنمای کامل یادگیری 📘"]}],lm=e=>e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`},lg=(e,t)=>({...e,ctx:t});function lk(){let e=0;return a.f.forEach(t=>{e+=t.units.length}),e}function lw(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,t)}function ly(e,t){return l$({text:`🧩 ${e.en} = ${e.fa}${e.meaning?`
${e.meaning}`:""}

مثال: ${e.exEn}
${e.exFa}${e.level?`

سطح: ${e.level}`:""}`,speakEn:e.en,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},t)}function lv(e,t={}){var n,l,r,c;let p=e.trim(),d=t.ctx??null;if(!p)return l$({text:"",chips:[],noMatch:!0},d);if(d?.kind==="leitner-review"||d?.kind==="free-talk"||d?.kind==="spelling-bee"){let e=function(e,t={}){let n=t.ctx??null,l=e.trim();if(!n||!l)return null;if("leitner-review"===n.kind){if(eH.test(l))return{text:`✋ مرور متوقف شد. ${(0,m.f)(n.reviewed)} کارت مرور کردی — بقیه برای بعد سررسید می‌مانند.`,chips:["مرور لایتنر 🃏","گزارش پیشرفتم 📊"],ctx:null};if("grade"===n.stage)return/بلدم|بلد بودم|درست|✅|یادم بود/.test(l)?((0,i.j)(n.key,!0),eU(n.reviewed+1,n.key,"✅ یک جعبه بالاتر! ")):/نبودم|نیستم|نمی|غلط|🔁|دوباره|فراموش/.test(l)?((0,i.j)(n.key,!1),eU(n.reviewed+1,n.key,"🔁 به جعبهٔ ۰ برگشت — زودتر مرورش می‌کنیم. ")):{text:`جواب: ${n.en} = ${n.fa}
${n.exEn}

خودت را صادقانه بسنج: بلد بودی یا نه؟`,chips:["بلدم ✅","بلد نبودم 🔁","تمام ✋"],ctx:n};if(/نمایش|جواب|بلد نیستم|نمی.?دونم|نمی.?دانم|نشون/.test(l))return{text:`👀 ${n.en} = ${n.fa}
📚 ${n.exEn}

صادقانه بگو: قبل از دیدن جواب بلد بودی؟`,speakEn:n.en,chips:["بلدم ✅","بلد نبودم 🔁","تمام ✋"],ctx:{...n,stage:"grade"}};let e=eO(l);return eO(n.fa).split(/[،,/ ]+/).filter(e=>e.length>=2).some(t=>e.includes(t))?((0,i.j)(n.key,!0),eU(n.reviewed+1,n.key,`✅ درست! ${n.en} = ${n.fa} — یک جعبه بالاتر. `)):{text:`🤔 جواب دقیق: ${n.en} = ${n.fa}
📚 ${n.exEn}

اگر منظورت همان بود و فقط جور دیگری گفتی، \xabبلدم\xbb بزن؛ وگرنه \xabبلد نبودم\xbb.`,speakEn:n.en,chips:["بلدم ✅","بلد نبودم 🔁","تمام ✋"],ctx:{...n,stage:"grade"}}}if("free-talk"===n.kind){if(eH.test(l))return{text:`👋 مکالمه تمام شد — ${(0,m.f)(n.turn)} نوبت انگلیسی حرف زدی! عالی بود.
پیشنهاد: همین موضوع را فردا یک بار دیگر بگو؛ تکرار موضوع، روانی می‌سازد.`,link:{href:"/speaking",label:"تمرین گفتار 🎙️"},chips:["مکالمه آزاد 🗣️","دفتر اشتباهاتم را مرور کن 📓","💡 یه نکته بگو"],ctx:null};if(!/[A-Za-z]{2,}/.test(l)){if(/معنی|چطور|چرا|چیست|گرامر|مثال|ترجمه|فرق|تلفظ/.test(l))return null;let e=b.H.find(e=>e.qEn===n.lastQ);return{text:`💬 اشکالی ندارد! جواب را انگلیسی بنویس — حتی کوتاه.
${e?`الگو: ${e.aEn}
(${e.aFa})`:""}

❓ ${n.lastQ}`,speakEn:n.lastQ,chips:["پایان مکالمه ✋"],ctx:n}}let e=el(l),t=e?e.text:"✅ جمله‌ات درست و قابل‌فهم بود — آفرین!",a=eD(n.turn+1);return{text:`${t}

❓ ${a.qEn}
(${a.qFa})`,speakEn:a.qEn,chips:["پایان مکالمه ✋"],ctx:{kind:"free-talk",turn:n.turn+1,lastQ:a.qEn}}}if("spelling-bee"===n.kind){if(eH.test(l))return{text:`🏁 مسابقه تمام شد! امتیاز نهایی: ${(0,m.f)(n.score)}
هر واژه‌ای که غلط هجی کردی، در صفحهٔ املا قواعدش هست.`,link:{href:"/spelling",label:"قواعد املا ✍️"},chips:["هجی بگیر 🎧","دیکته بگیر 🎧","💡 یه نکته بگو"],ctx:null};if(/دوباره|تکرار|again/i.test(l))return{...eJ({en:n.en,fa:n.fa},n.score),ctx:n};if(/جواب|نمایش|بلد نیستم/.test(l))return eJ(eQ(),n.score,`👀 املا: ${n.en} — حالا واژهٔ بعدی! `);if((0,i.E)(l.replace(/[^A-Za-z' -]/g," "))===(0,i.E)(n.en))return eJ(eQ(),n.score+1,`✅ درست! ${n.en} = ${n.fa} — امتیاز +۱. `);let e=n.tries+1;if(e>=2)return eJ(eQ(),n.score,`👀 املای درست: ${n.en} — دفعهٔ بعد حتماً! واژهٔ بعدی: `);let t=`${n.en[0]}${" _".repeat(n.en.length-1)} (${(0,m.f)(n.en.length)} حرف)`;return{text:`🤔 هنوز درست نیست. سرنخ: ${t}
یک بار دیگر گوش بده و هجی کن 🔊`,speakEn:n.en,chips:["دوباره بگو 🔊","جواب را ببین 👀","تمام ✋"],ctx:{...n,tries:e}}}return null}(p,t);if(e)return e}if(d?.kind==="gap-drill"||d?.kind==="translate-drill"){let e=function(e,t={}){let n=t.ctx??null,l=e.trim();if(!n||!l)return null;if("gap-drill"===n.kind){if(eG.test(l))return{text:`✋ تمرین متوقف شد — امتیاز: ${(0,m.f)(n.score)} از ${(0,m.f)(n.answered)}.`,chips:["تمرین جای خالی ✍️","تمرین ترجمه 🔁","💡 یه نکته بگو"],ctx:null};if(/سرنخ|راهنما|hint/i.test(l))return{text:`💡 سرنخ: ${n.hint}

${n.before}___${n.after}`,chips:["جواب را ببین 👀","تمام ✋"],ctx:n};if(/جواب|نمایش|بلد نیستم/.test(l))return e0(n.score,n.answered+1,n.id,`👀 جواب: \xab${n.answer}\xbb — جملهٔ بعدی! `);if(((0,i.E)(l.replace(/[^A-Za-z' -]/g," ")).split(/\s+/)[0]??"")===(0,i.E)(n.answer))return e0(n.score+1,n.answered+1,n.id,`✅ درست! \xab${n.answer}\xbb — امتیاز +۱. `);let e=n.tries+1;return e>=2?e0(n.score,n.answered+1,n.id,`👀 جواب درست: \xab${n.answer}\xbb — جملهٔ بعدی! `):{text:`🤔 هنوز درست نیست. سرنخ: ${n.hint}
یک بار دیگر امتحان کن!`,chips:["جواب را ببین 👀","تمام ✋"],ctx:{...n,tries:e}}}if("translate-drill"===n.kind){if(eG.test(l))return{text:`✋ تمرین متوقف شد — امتیاز: ${(0,m.f)(n.score)} از ${(0,m.f)(n.answered)}.`,chips:["تمرین ترجمه 🔁","تمرین جای خالی ✍️","💡 یه نکته بگو"],ctx:null};if(/راهنما|سرنخ|hint/i.test(l))return{text:`💡 شکل جمله: ${(0,eV.t)(n.en)}

🇮🇷 ${n.fa}`,chips:["جواب را ببین 👀","تمام ✋"],ctx:n};if(/جواب|نمایش|بلد نیستم/.test(l))return e5(n.score,n.answered+1,n.en,`👀 پاسخ: ${n.en}

جملهٔ بعدی! `);if(!/[A-Za-z]{2,}/.test(l))return{text:`💬 جواب را انگلیسی بنویس:
🇮🇷 ${n.fa}

\xabراهنما\xbb هم می‌توانی بگویی.`,chips:["راهنما 💡","جواب را ببین 👀","تمام ✋"],ctx:n};let e=(0,eV.P)(n.en,l);if(e.ok)return e5(n.score+1,n.answered+1,n.en,`${e.feedback} (${(0,m.f)(e.pct)}٪)
✅ ${n.en}

`);let t=n.tries+1;return t>=2?e5(n.score,n.answered+1,n.en,`👀 پاسخ درست: ${n.en}

جملهٔ بعدی! `):{text:`${e.feedback} (${(0,m.f)(e.pct)}٪)
🇮🇷 ${n.fa}

یک بار دیگر بنویس یا \xabراهنما\xbb بگو.`,chips:["راهنما 💡","جواب را ببین 👀","تمام ✋"],ctx:{...n,tries:t}}}return null}(p,t);if(e)return e}let _=function(e){let t=e.trim();if(/تمرین جای خالی|جای خالی (?:تمرین|بگیر)|جای خالی تایپی/i.test(t)){let e=eX();return e?eY(e,0,0):null}if(/تمرین ترجمه|ترجمه (?:تمرین|بگیر)|از من ترجمه بخواه/i.test(t)){let e=e1();return e?e2(e,0,0):null}return null}(p);if(_)return _;let A=function(e){let t=e.trim();if(!t)return null;if(/متضاد|مخالف|opposite/i.test(t)&&!/آزمون|کوییز|quiz|تست|امتحان/i.test(t)){let e=e7(t,/متضاد|مخالف|opposite|ِ|را|چیست|چیه|یعنی|کلمهٔ?|واژهٔ?|the|of|what|is/gi),n=e?ez(e):null;return n?{text:`↔️ متضاد:
${n[0]} (${n[1]}) ↔ ${n[2]} (${n[3]})

مثال:
• The box is big, but the bag is small.
  جعبه بزرگ است، ولی کیف کوچک است.

💡 متضادها را جفت‌جفت یاد بگیر — حافظهٔ مقایسه‌ای قوی‌تر است!`,speakEn:`${n[0]} and ${n[2]}`,link:{href:"/learn/13",label:"درس متضادها 📖"},chips:["آزمون متضاد 📝","مترادف‌ها 🔁","یه کلمه دیگه 🎲"],ctx:null}:{text:`🤔 متضاد \xab${e||"…"}\xbb را در فهرست جفت‌هایم ندارم. چند متضاد پرکاربرد:
${[["big","small","بزرگ/کوچک"],["hot","cold","داغ/سرد"],["happy","sad","خوشحال/ناراحت"],["fast","slow","سریع/آهسته"],["open","closed","باز/بسته"]].map(e=>`• ${e[0]} ↔ ${e[1]} (${e[2]})`).join("\n")}

واژهٔ دیگری بپرس یا \xabآزمون متضاد\xbb بگو!`,chips:["آزمون متضاد 📝","یه کلمه دیگه 🎲"],ctx:null}}if(/مترادف|هم.?معنی|synonym/i.test(t)&&!/آزمون|کوییز|quiz|تست|امتحان/i.test(t)){let e=e7(t,/مترادف|هم.?معنی|synonym|ِ|را|چیست|چیه|یعنی|کلمهٔ?|واژهٔ?|the|of|what|is/gi).toLowerCase(),n=e3.find(t=>t[0]===e||t[1]===e);return n?{text:`🔁 مترادف:
${n[0]} ≈ ${n[1]} (هر دو: ${n[2]})

مثال:
• It's a big house. = It's a large house.
  خانهٔ بزرگی است.

💡 مترادف‌ها متن را متنوع می‌کنند؛ در نوشتن به‌جای تکرار، مترادف به کار ببر.`,speakEn:`${n[0]}, ${n[1]}`,chips:["متضادها ↔️","واژهٔ پیشرفته یادم بده 🎓","یه کلمه دیگه 🎲"],ctx:null}:{text:`🤔 مترادف \xab${e||"…"}\xbb را در فهرستم ندارم. چند مترادف پرکاربرد:
${e3.slice(0,6).map(e=>`• ${e[0]} ≈ ${e[1]} (${e[2]})`).join("\n")}

واژهٔ دیگری بپرس!`,chips:["متضادها ↔️","یه کلمه دیگه 🎲"],ctx:null}}if(/جمع|plural/i.test(t)&&!/آزمون|کوییز|quiz|تست|جمعیت|امتحان/i.test(t)){let e=e7(t,/جمع|plural|ِ|را|چیست|چیه|یعنی|کلمهٔ?|واژهٔ?|بستن|بند|the|of|what|is|how|do|you|say/gi).toLowerCase();if(e&&/^[a-z'-]{2,}$/.test(e)){let t,{plural:n,rule:l}=e4[t=e.toLowerCase()]?{plural:e4[t],rule:"این واژه جمعِ بی‌قاعده دارد — باید حفظش کنی!"}:/(s|x|z|ch|sh)$/.test(t)?{plural:t+"es",rule:"واژه‌هایی که به s/x/z/ch/sh ختم می‌شوند، es می‌گیرند."}:/[^aeiou]y$/.test(t)?{plural:t.slice(0,-1)+"ies",rule:"حرف بی‌صدا + y: y حذف و ies اضافه می‌شود (baby → babies)."}:e6.has(t)?{plural:t.replace(/f$/,"")+"ves",rule:"این واژه‌های f-دار، f را به ves تبدیل می‌کنند (leaf → leaves)."}:/fe$/.test(t)?{plural:t.slice(0,-2)+"ves",rule:"پایانهٔ fe به ves تبدیل می‌شود (knife → knives)."}:e9.has(t)?{plural:t+"es",rule:"این واژه‌های o-دار es می‌گیرند (potato → potatoes)؛ ولی photo → photos."}:{plural:t+"s",rule:"قاعدهٔ اصلی: فقط یک s به آخر واژه اضافه کن."};return{text:`📚 جمعِ ${e} → ${n}

📏 قاعده: ${l}

مثال:
• I have two ${n}.
  من دو ${e} دارم.

💡 جمع‌های بی‌قاعدهٔ مهم: man→men، child→children، foot→feet، tooth→teeth، mouse→mice، person→people.`,speakEn:`one ${e}, two ${n}`,link:{href:"/grammar",label:"مرجع گرامر 🧠"},chips:["مفرد و جمع 📚","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"],ctx:null}}return{text:"📚 برای جمع بستن، واژهٔ انگلیسی را بگو؛ مثلاً «جمع book» یا «plural of child».\nقاعده‌های اصلی:\n• بیشتر واژه‌ها: +s (book → books)\n• پایان s/x/ch/sh: +es (box → boxes)\n• بی‌صدا + y: ies (baby → babies)\n• بی‌قاعده: child → children، foot → feet",chips:["از من آزمون بگیر 📝","🧠 مرجع گرامر"],ctx:null}}return null}(p);if(A)return A;let q=function(e,t={}){let n=nI(e);if(!n)return null;if(nM.test(n))return{text:`🚀 مسیر \xabصفر تا C1\xbb در ${(0,m.f)(ee.U.length)} مرحله (${(0,m.f)(ee.k.length)} گام):
`+ee.U.map(e=>`• مرحلهٔ ${(0,m.f)(e.n)} (${e.cefr}) — ${e.title}`).join("\n")+`

🍁 پیشنهاد: روزی ۱۵ تا ۳۰ دقیقه، گام به گام. بگو \xabگام ۱\xbb یا \xabگام بعدی\xbb.`+`

📚 همهٔ گام‌های ریز در صفحهٔ /course`,link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:["گام ۱","گام ۲","گام بعدی","برنامه هفتگی بده"],ctx:null};let l=function(e){let t=nI(e);if(!/(?:گام|مرحله|پله|قدم|step)/i.test(t))return null;let n=t.match(/(?:گام|مرحله|پله|قدم|step)\s*(?:ی|یِ)?\s*(\d{1,2}|[آ-ی]+)/i);return n?/^\d+$/.test(n[1])?Math.min(nz,Math.max(1,Number(n[1]))):nC[n[1]]??null:null}(n);return null===l||nS.test(n)?nS.test(n)?n_(t.step??nA()):null:n_(l)}(p,{...t,step:nA()});if(q)return q;if(/راهنمای کامل یادگیری|راهنمای یادگیری|نکات یادگیری|نکته.?های? یادگیری|اصول یادگیری/i.test(p))return l$({text:(0,nL.M)(),link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["اشتباهات رایج","نکته‌های تلفظ","برنامهٔ روزانه کامل","برنامهٔ هفتگی کامل"]},d);for(let e of lx){if(!e.re.test(p))continue;let t=e.numbered?`${e.emoji} ${e.items.length} ${e.title}:`:`${e.emoji} ${e.title}:`,n=e.numbered?e.items.map((e,t)=>`${(0,m.f)(t+1)}. ${e}`).join("\n"):e.items.join("\n");return l$({text:`${t}

${n}`,...e.speakEn?{speakEn:e.speakEn}:{},link:e.link,chips:e.chips},d)}for(let e of ld)if(e.re.test(p))return l$({text:e.text,link:e.link,chips:e.chips},d);if(/صفر تا صد|صفر تا صد کامل|نقشهٔ کامل|برنامهٔ کامل|از صفر|یادگیری کامل|مسیر کامل|فازهای یادگیری|برنامهٔ روزانه/i.test(p)){let e=nq.a[Math.min(Math.max(nA()-1,0),nq.a.length-1)];return l$({text:`${(0,nq.i)()}

🎯 مرحلهٔ پیشنهادی برای تو: مرحلهٔ ${(0,m.f)(e.n)} — ${e.title} (${e.cefr})
${e.goal}
• ${e.dailyTasks.slice(0,3).join("\n• ")}

📅 برنامهٔ روزانه:
${nL.b.join("\n")}

⚠️ اشتباه‌های رایج:
${nq.H.slice(0,3).join("\n")}

💡 نکته‌ها:
${nq.N.slice(0,3).join("\n")}

بگو \xabگام ${(0,m.f)(e.n)}\xbb یا \xabگام بعدی\xbb برای جزئیات.`,speakEn:e.goal,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["گام بعدی ▶️","📅 برنامهٔ امروز","💡 یه نکته بگو"]},d)}let L=function(e){let t=e.trim();if(!t||!tw.test(t)||ty.test(t))return null;let n=t.replace(tv," ").replace(/\s+/g," ").trim(),l=n?tn(n):null,a=l&&es.t.includes(l.label)?l.label:null,i=a?es.u.filter(e=>e.cat===a):l?.tips??[];if(!i.length)return{text:"📝 برای مینی‌آزمونِ موضوعی، موضوع را نام ببر — مثلاً «گرامر»، «تلفظ»، «واژگان سفر» یا «تاریخ». پنج پرسشِ کوتاه از نکته‌های همان موضوع می‌سازم.",chips:["📝 آزمون موضوعی گرامر","📝 آزمون موضوعی تلفظ","💡 چه موضوعاتی داری؟"]};let r=a??n??"موضوع",s=Math.min(i.length,5);return{text:`📝 مینی‌آزمون موضوعیِ \xab${r}\xbb — ${(0,m.f)(s)} پرسشِ کوتاه:

${i.slice(0,5).map((e,t)=>`${(0,m.f)(t+1)}) دربارهٔ \xab${e.t}\xbb یک جملهٔ انگلیسی بگو یا توضیح بده.
   🔎 راهنما: ${e.d}`).join("\n\n")}

به هر پرسش بلند پاسخ بده، بعد راهنما را ببین. می‌خواهی نکته‌های بیشتری بدهی؟ بگو \xabنکته‌های ${r}\xbb.`,link:{href:"/tips",label:`نکته‌های ${r} 💡`},chips:[`💡 نکته‌های ${r}`,`🔥 چالش ${r}`,"از من آزمون بگیر 📝"]}}(p);if(L)return l$(L,d);let N=function(e){let t=e.trim();if(!t||!tE.test(t)||tj.test(t))return null;let n=function(e){let t=e.split(/\s+و\s+|\s+با\s+|\s+یا\s+|vs\.?|versus/i).map(tI).filter(Boolean),n=[],l=new Set;for(let e of t){let t=tn(e),a=t?.tips[0];t&&a&&!l.has(t.label)&&(l.add(t.label),n.push({label:t.label,t:a.t,d:a.d}))}return n}(t);if(n.length<2)return{text:"⚖️ برای مقایسه دو موضوع را نام ببر — مثلاً «گرامر و تلفظ را مقایسه کن» یا «واژگان با شنیداری». یک نکتهٔ کلیدی از هرکدام کنار هم می‌گذارم و تفاوتشان را می‌گویم.",chips:["🔀 مقایسه گرامر و تلفظ","🔀 مقایسه واژگان و خواندن","💡 چه موضوعاتی داری؟"]};let[l,a]=n;return{text:`⚖️ مقایسهٔ \xab${l.label}\xbb و \xab${a.label}\xbb:

🔹 ${l.label}
${l.t}
${l.d}

🔹 ${a.label}
${a.t}
${a.d}

✨ جمع‌بندی: هر دو موضوع را در یک هفته یکی‌درمیان تمرین کن تا یادگیری متعادل بماند. می‌خواهی برای هرکدام چالش یا آزمون بگیریم؟`,link:{href:"/tips",label:"همهٔ نکته‌ها 💡"},chips:[`🔥 چالش ${l.label}`,`📝 آزمون موضوعی ${a.label}`,"💡 چه موضوعاتی داری؟"]}}(p);if(N)return l$(N,d);let W=function(e){let t=e.trim();if(!t||!tC.test(t)||tz.test(t))return null;let n=[];for(let e=0;e<14;e++){let t=tM[e%tM.length];n.push(`روز ${e+1} — ${t}`)}return{text:`🗓️ برنامهٔ دو هفته‌ایِ متعادل (۱۴ روز):

${n.join("\n")}

هر روز حدود ۲۰ دقیقه وقت بگذار. هفتهٔ دوم همان چرخه را با محتوایِ تازه تکرار کن. می‌خواهی برنامهٔ هفتگیِ خلاصه یا تمرینِ موضوعی هم بسازم؟`,link:{href:"/journey",label:"مسیر یادگیری 🚀"},chips:["برنامهٔ هفتگی بساز","💡 چه موضوعاتی داری؟","از من آزمون بگیر 📝"]}}(p);if(W)return l$(W,d);let Y=function(e,t){let n=e.replace(/\u200c/g," ").trim();if(!n||!tq.test(n)||tL.test(n))return null;let l=function(e){let t,n=[],l=/\b(A1|A2|B1|B2|C1|C2)\b/gi;for(;t=l.exec(e);)n.push({idx:t.index,lv:t[1].toUpperCase()});for(let[t,l]of Object.entries(tT)){let a=e.indexOf(t);a>=0&&n.push({idx:a,lv:l})}n.sort((e,t)=>e.idx-t.idx);let a=[];for(let e of n)a.includes(e.lv)||a.push(e.lv);return a}(n);if(!l.length)return null;let a=l.length>=2?l[1]:l[0],i=l.length>=2?l[0]:function(e){if(!e)return null;let t=e.trim().toUpperCase();return tN.includes(t)?t:null}(t?.cefr),r=tW[a]-(i?tW[i]:0);if(r<=0)return{text:`🎉 به نظر می‌رسد همین حالا در سطح ${a} یا بالاتری. هدف بالاتری بگذار (مثلاً بالاترین سطح) و برای تثبیت، تمرینِ فعال (گفتن و نوشتن) را ادامه بده.`,link:{href:"/journey",label:"مسیر سطح‌بندی 🚀"},chips:["💡 چه موضوعاتی داری؟","برنامهٔ دو هفته‌ای بده","از من آزمون بگیر 📝"]};let s=i?`سطح ${i}`:"شروع",o=tB(r,.25),f=tB(r,.5),h=tB(r,1);return{text:`⏳ برآورد زمان: از ${s} تا سطح ${a} حدود ${(0,m.f)(r)} ساعت مطالعهٔ هدایت‌شده لازم است.
• روزی ۱۵ دقیقه ≈ ${(0,m.f)(o)} ماه
• روزی ۳۰ دقیقه ≈ ${(0,m.f)(f)} ماه
• روزی ۱ ساعت ≈ ${(0,m.f)(h)} ماه

💡 این عددها میانگین‌اند؛ تمرینِ فعال و روزانه (گفتن، نوشتن، شنیدن) و تکرارِ فاصله‌دار مسیر را کوتاه‌تر می‌کند. اگر از سطح ${a} می‌گویی، روی همان مهارت‌های کلیدیِ آن سطح تمرکز کن.`,link:{href:"/journey",label:"مسیر سطح‌بندی 🚀"},chips:["برنامهٔ دو هفته‌ای بده","💡 چه موضوعاتی داری؟","از من آزمون بگیر 📝"]}}(p,t);if(Y)return l$(Y,d);let et=function(e){let t,n=e.trim();if(!n||!tS.test(n)||t_.test(n))return null;let l=(t=n.toUpperCase().match(/\b(A1|A2|B1|B2|C1|C2)\b/))?t[1]:/سطح\s*پایه/.test(n)?"A1":/سطح\s*مقدماتی/.test(n)?"A2":/سطح\s*متوسط/.test(n)?"B1":/سطح\s*(?:بالا|بالاتر)/.test(n)?"B2":/سطح\s*پیشرفته/.test(n)?"C1":null;if(!l)return null;let a=n.replace(/\b(?:A1|A2|B1|B2|C1|C2)\b/gi," ").replace(/سطح\s*(?:پایه|مقدماتی|متوسط|بالا|بالاتر|پیشرفته)/," ").replace(/روی|برای|در|من|چه|کدام|شروع|کنم|کار کنم|موضوع|موضوعی|واژگان|گرامر|تلفظ|یادگیری/g," ").replace(/\s+/g," ").trim(),i=a?tn(a):null,r=i?.tips[0],s=`🎚️ مسیر یادگیری در سطح ${l}:`,o=tA[l]??"با تمرینِ روزانه و تکرارِ فاصله‌دار پیش برو.";return{text:r?`${s}
${o}

💡 نکتهٔ کلیدیِ موضوعِ \xab${i.label}\xbb:
${r.t}
${r.d}

می‌خواهی برای همین موضوع چالش، آزمون یا نکته‌های بیشتری بگیریم؟`:`${s}
${o}

موضوعی را هم نام ببر (مثلاً \xabواژگان در سطح ${l}\xbb) تا یک نکتهٔ کلیدی از آن موضوع اضافه کنم.`,link:{href:"/journey",label:"مسیر سطح‌بندی 🚀"},chips:["برنامهٔ دو هفته‌ای بده","💡 چه موضوعاتی داری؟","از من آزمون بگیر 📝"]}}(p);if(et)return l$(et,d);let en=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!tO.test(t)||!tH.test(t)||tZ.test(t))return null;let n=tP.map(e=>`📌 ${e.title}
🎯 هدف: ${e.goal}
${e.weeks.map(e=>`• ${e}`).join("\n")}`).join("\n\n");return{text:`🗺️ نقشهٔ راه سه‌ماهه (۹۰ روزه) — سه فازِ ماهانه:

${n}

💡 روزی ۳۰ تا ۶۰ دقیقه کافی است؛ کلید کار \xabتداوم\xbb است نه طول جلسه. پایان هر ماه یک صفحه گزارش بنویس: از کجا شروع کردم، چه می‌توانم بگویم، قدم بعدی چیست.`,link:{href:"/journey",label:"مسیر سطح‌بندی 🚀"},chips:["برنامهٔ دو هفته‌ای بده","چند ساعت تا سطح B2؟","از من آزمون بگیر 📝"]}}(p);if(en)return l$(en,d);let ef=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!tU.test(t)||tD.test(t))return null;let n=t.replace(/هدف\s*(?:هوشمند|اسمارت|دقیق|واضح|قابل\s*اندازه)/gi," ").replace(/هدفی\s*(?:هوشمند|دقیق|واضح)/gi," ").replace(/هدفم\s*را?\s*(?:دقیق|واضح|هوشمند)/gi," ").replace(/smart\s*goal|goal\s*setting/gi," ").replace(/[؟?!.،:؛]/g," ").split(/\s+/).filter(e=>e&&!tQ.has(e)).join(" ").trim(),l=n?`\xab${n}\xbb`:"هدف تو";return{text:`🎯 هدف هوشمند (SMART) برای ${l}:
• دقیق (Specific): هدف را روشن و مشخص بنویس، نه کلی.
• قابل‌اندازه‌گیری (Measurable): معیار عددی بگذار (مثلاً ۳۰۰ واژه، هفته‌ای دو مکالمهٔ ۵ دقیقه‌ای).
• دست‌یافتنی (Achievable): هفته‌ای یک قدمِ کوچک و واقع‌بینانه بردار.
• مرتبط (Relevant): به کاربرد واقعی گره بزن (سفر، کار، آزمون، علاقه).
• زمان‌دار (Time-bound): مهلت روشن بگذار (مثلاً ۹۰ روز).

🗓️ سه کارِ همین هفته:
1) روزی ۱۵ دقیقه تمرینِ هدفمندِ مرتبط با ${l}.
2) هر روز یک مکالمهٔ کوتاه یا نوشتن ۳ جمله.
3) پایان هفته: مرور فاصله‌دار + ثبت پیشرفت و اصلاح هدف.`+(n?"":"\n\nهدفت را هم واضح‌تر بنویس (مثلاً «هدف هوشمند برای مکالمه در سفر») تا دقیق‌ترش کنیم."),link:{href:"/plan",label:"برنامهٔ شخصی 📅"},chips:["برنامهٔ دو هفته‌ای بده","برنامه سه ماهه بده","چند ساعت تا سطح B2؟"]}}(p);if(ef)return l$(ef,d);let eh=function(e){let t,n=e.replace(/\u200c/g," ").trim();if(!n||!tJ.test(n)||tR.test(n))return null;let l=(t=n.replace(/study\s*card|word\s*card|flash\s*card/gi," ").match(/[a-zA-Z][a-zA-Z'-]*(?:\s+[a-zA-Z][a-zA-Z'-]*){0,2}/))?t[0].trim():null;if(!l)return{text:"📇 کارت مطالعهٔ واژه\nنام واژهٔ انگلیسی را همراه درخواستت بنویس؛ مثلاً «کارت واژه بساز برای book».\nمن معنی، تلفظ، سطح، مثال، متضاد و سه تمرین را در یک کارت برایت می‌چینم.",link:{href:"/core-words",label:"۵۰۰ واژهٔ طلایی ✨"},chips:["کارت واژه time بساز","یک واژه پیشرفته یادم بده","چطور بگم کتاب؟"]};let a=l.toLowerCase(),i=a.split(/\s+/)[0],r=e_.I.find(e=>e.en.toLowerCase()===a)??e_.I.find(e=>e.en.toLowerCase()===i);if(!r)return{text:`📇 کارت مطالعهٔ واژه: \xab${l}\xbb
این واژه در فهرست ۵۰۰ واژهٔ طلایی نبود، ولی همین روش را برایش اجرا کن:
• معنی فارسی را از دیکشنری بگیر و کنار واژه بنویس.
• تلفظ را با دیکشنری آنلاین گوش کن و سه بار بلند تکرار کن.
• یک مثالِ ساده بساز: \xabI use ${i} every day.\xbb
• متضاد و هم‌خانواده‌اش را در دو ستون یادداشت کن.

🎯 تمرین: با این واژه یک جملهٔ مثبت، یک منفی و یک سؤال بساز.`,link:{href:"/core-words",label:"فهرست واژه‌های طلایی ✨"},chips:["کارت واژه time بساز","یک واژه پیشرفته یادم بده","چطور بگم کتاب؟"]};let s=tK[r.band]??`باند ${r.band}`,o=ez(r.en),f="";return o&&(o[0].toLowerCase()===r.en.toLowerCase()?f=`
• متضاد: ${o[2]} (${o[3]})`:o[2].toLowerCase()===r.en.toLowerCase()&&(f=`
• متضاد: ${o[0]} (${o[1]})`)),{text:`📇 کارت مطالعهٔ واژه: \xab${r.en}\xbb
• معنی: ${r.fa}
• تلفظ: ${r.ph}
• سطح: ${s}
• مثال: ${r.exEn}${f}

🎯 سه تمرین سریع:
1) واژه را سه بار بلند بگو و بلافاصله در یک جملهٔ خودت به کار ببر.
2) یک جملهٔ منفی و یک سؤال با \xab${r.en}\xbb بساز.
3) یک هم‌خانواده یا واژهٔ مرتبطش را پیدا کن و در دفتر واژه بنویس.`,link:{href:"/core-words",label:"واژه‌های طلایی ✨"},chips:["کارت واژه house بساز","یک واژه پیشرفته یادم بده","چطور بگم کتاب؟"]}}(p);if(eh)return l$(eh,d);let eu=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!tV.test(t)||tG.test(t))return null;let n=[1,2,3,4,5,6].map(e=>{let t=function(e){let t=e_.I.filter(t=>t.band===e);if(0===t.length)return[];let n=t[Math.floor(.2*t.length)],l=t[Math.floor(.6*t.length)];return n===l?[n.en]:[n.en,l.en]}(e);return`• باند ${tX[e-1]} (${tY[e]}): ${t.join(" ، ")}`}),l=t0.map(e=>{let t=e.min===e.max?`${e.min}`:`${e.min}–${e.max}`;return`• ${t} تیک → ${e.cefr} (${e.size})`});return{text:"📊 تخمین دایرهٔ واژگان تو\nاین ۱۲ واژه از ۶ باند سطحی‌اند. هر واژه‌ای را که «بی‌کمک دیکشنری و بی‌معطلی» بلدی، تیک بزن:\n"+n.join("\n")+"\n\n🔢 برآورد از روی تعداد تیک‌ها:\n"+l.join("\n")+"\n\n💡 این یک تخمین سریع است؛ هرچه تیک‌های باندهای بالا بیشتر باشد سطح واژگانت بالاتر است. باندِ ضعیفت را هدفمند تمرین کن.",link:{href:"/core-words",label:"۵۰۰ واژهٔ طلایی ✨"},chips:["یک واژه پیشرفته یادم بده","برنامه هفتگی بساز","من کجای مسیرم؟"]}}(p);if(eu)return l$(eu,d);let eb=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!t1.test(t)||t2.test(t))return null;let n=t.replace(/[؟?!.،:؛]/g," ").split(/\s+/).map(e=>e.trim()).filter(e=>e&&!t5.has(e)&&e.length>1),l=n.length?function(e){let t=null,n=0;for(let l of f.D){let a=0;for(let t of e)for(let e of(l.titleFa.includes(t)&&(a+=3),l.words))(e.fa.includes(t)||e.en.toLowerCase()===t.toLowerCase())&&(a+=1);a>n&&(n=a,t=l)}return n>0?t:null}(n):null;if(!l)return{text:"🔑 پنج واژهٔ کلیدی برای موقعیت\nموضوع یا موقعیت را بگو تا نزدیک‌ترین بستهٔ واژه را پیدا کنم؛ مثلاً «۵ واژهٔ کلیدی برای رستوران» یا «کلمات مهم برای فرودگاه».\nبرای هر واژه، ترجمه و تلفظ را هم می‌آورم.",link:{href:"/flashcards",label:"فلش‌کارت موضوعی 🃏"},chips:["۵ واژهٔ کلیدی برای فرودگاه","کلمات مهم برای رستوران","دایرهٔ واژگانم چقدره؟"]};let a=l.words.slice(0,5).map(e=>`• ${e.en} — ${e.fa} (${e.ph})`).join("\n");return{text:`${l.emoji} پنج واژهٔ کلیدی \xab${l.titleFa}\xbb (سطح ${l.level}):
`+a+"\n\n🎯 تمرین: هر واژه را سه بار بلند بگو و یک جملهٔ کوتاه با آن بساز.",link:{href:"/flashcards",label:"فلش‌کارت این موضوع 🃏"},chips:["۵ واژهٔ کلیدی برای فرودگاه","کارت واژه بساز برای airport","چطور بگم چقدر است؟"]}}(p);if(eb)return l$(eb,d);let ec=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!t3.test(t)||t4.test(t))return null;let n=function(){let e=new Map(e_.f.map(e=>[e.id,e.label])),t=new Set,n=new Set,l=[];for(let e of t6(e_.I)){let a=e.en.toLowerCase();if(!(t.has(e.fa)||n.has(a))&&(t.add(e.fa),n.add(a),l.push(e),l.length>=5))break}return l.map(t=>{let n=t6(e_.I.filter(e=>e.fa!==t.fa&&e.en.toLowerCase()!==t.en.toLowerCase())).slice(0,3).map(e=>e.en),l=t6([t.en,...n]);return{qEn:`Which word means "${t.fa}"?`,qFa:`کدام واژه به معنی \xab${t.fa}\xbb است؟`,options:l,answer:l.indexOf(t.en),explainFa:`${t.en} یعنی \xab${t.fa}\xbb (${t.ph}). مثال: ${t.exEn}`,bookFa:"واژه‌های طلایی 💎",unitFa:e.get(t.band)??"واژهٔ طلایی",level:t.band,pos:0}})}();return n.length?{text:"🎯 آزمون سریع واژگان\nپنج پرسش چهارگزینه‌ای از واژه‌های طلایی می‌پرسم. معنی فارسی را ببین و واژهٔ انگلیسی درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:n,link:{href:"/core-words",label:"واژه‌های طلایی 💎"},chips:["دایرهٔ واژگانم چقدره؟","۵ واژهٔ کلیدی برای فرودگاه","کارت واژه بساز برای airport"]}:null}(p);if(ec)return l$(ec,d);let ep=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!t7.test(t)||t8.test(t))return null;let n=function(){let e=[];for(let t of ne(t9.u.filter(e=>e.words.length>=2))){let n=t.words.map(e=>e.en);if(new Set(n.map(e=>e.toLowerCase())).size!==n.length)continue;let l=ne(t.words).find(e=>1===t.words.filter(t=>t.fa===e.fa).length);if(!l)continue;let a=ne(n);if(e.push({qEn:`Which word matches the meaning "${l.fa}"?`,qFa:`کدام واژه به معنی \xab${l.fa}\xbb است؟`,options:a,answer:a.indexOf(l.en),explainFa:`${n.join(" / ")} تلفظ یکسانی دارند ولی معنی و املا متفاوت است. ${t.note} مثال: ${t.sentence} — ${t.sentenceFa}`,bookFa:"هم‌آواها 🔤",unitFa:t.level,level:0,pos:0}),e.length>=5)break}return e}();return n.length?{text:"🔤 آزمون هم‌آواها\nپنج پرسش چهارگزینه‌ای از کلمه‌هایی می‌پرسم که تلفظ یکسان و املای متفاوت دارند. معنی فارسی را ببین و واژهٔ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:n,link:{href:"/homophones",label:"همهٔ هم‌آواها 🎵"},chips:["هم‌آواها را نشانم بده","آزمون واژگان بگیر","💡 یه نکته بگو"]}:null}(p);if(ep)return l$(ep,d);let e$=function(e){let t,n=e.replace(/\u200c/g," ").trim();if(!n||!nt.test(n)||nn.test(n))return null;let l=(t=function(){let e=new Set;for(let t of eC)e.add(t[0]),e.add(t[2]);return[...e]}(),nl([...eC]).slice(0,5).map(e=>{let[n,l,a,i]=e,r=.5>Math.random(),s=r?a:n,o=r?i:l,f=r?n:a,h=nl(t.filter(e=>e!==s&&e!==f)).slice(0,3),u=nl([f,...h]);return{qEn:`What is the opposite of "${s}"?`,qFa:`متضاد \xab${s}\xbb (${o}) کدام است؟`,options:u,answer:u.indexOf(f),explainFa:`${s} (${o}) ↔ ${f} (${r?l:i})`,bookFa:"متضادها 🔁",unitFa:"جفت‌های متضاد",level:0,pos:0}}));return l.length?{text:"🔁 آزمون متضادها\nپنج پرسش چهارگزینه‌ای از جفت‌های متضاد می‌پرسم. واژه و معنی‌اش را ببین و متضادِ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:l,link:{href:"/tips",label:"نکته‌های واژه و معنی 💡"},chips:["متضاد happy چیست؟","آزمون واژگان بگیر","💡 یه نکته بگو"]}:null}(p);if(e$)return l$(e$,d);let ex=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!na.test(t)||ni.test(t))return null;let n=nr([...e3]).slice(0,5).map(e=>{let t=new Set([e[0],e[1]]),n=(function(){let e=new Set;for(let t of e3)e.add(t[0]),e.add(t[1]);return[...e]})().filter(e=>!t.has(e)),l=.5>Math.random(),a=l?e[1]:e[0],i=l?e[0]:e[1],r=nr(n).slice(0,3),s=nr([i,...r]);return{qEn:`Which word is a synonym of "${a}"?`,qFa:`مترادف \xab${a}\xbb کدام است؟ (هر دو یعنی: ${e[2]})`,options:s,answer:s.indexOf(i),explainFa:`${a} ≈ ${i} (هر دو: ${e[2]})`,bookFa:"مترادف‌ها 🔁",unitFa:"جفت‌های مترادف",level:0,pos:0}});return n.length?{text:"🔁 آزمون مترادف‌ها\nپنج پرسش چهارگزینه‌ای از جفت‌های مترادف می‌پرسم. واژه را ببین و هم‌معنیِ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:n,link:{href:"/tips",label:"نکته‌های واژه و معنی 💡"},chips:["آزمون متضاد بگیر 📝","مترادف happy چیست؟","💡 یه نکته بگو"]}:null}(p);if(ex)return l$(ex,d);let em=function(e){let t,n=e.replace(/\u200c/g," ").trim();if(!n||!ns.test(n)||no.test(n))return null;let l=(t=[...new Set(nf.map(e=>e.p))],nh([...nf]).slice(0,5).map(e=>{let n=nh(t.filter(t=>t!==e.p)).slice(0,3),l=nh([e.p,...n]);return{qEn:`What is the plural of "${e.s}"?`,qFa:`جمعِ \xab${e.s}\xbb کدام است؟`,options:l,answer:l.indexOf(e.p),explainFa:`${e.s} → ${e.p} • ${e.rule}`,bookFa:"مفرد و جمع 📚",unitFa:"جمع‌ها",level:0,pos:0}}));return l.length?{text:"📚 آزمون جمع‌ها\nپنج پرسش چهارگزینه‌ای از مفرد و جمع می‌پرسم. مفرد را ببین و جمعِ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:l,link:{href:"/grammar",label:"مرجع گرامر 🧠"},chips:["آزمون مترادف بگیر 📝","جمع child چیست؟","💡 یه نکته بگو"]}:null}(p);if(em)return l$(em,d);let eg=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!nu.test(t)||nb.test(t))return null;let n=n$([...nc]).slice(0,5).map(e=>{let t=n$([...np]);return{qEn:`Choose the correct article: "${e.s}"`,qFa:`جای خالی را پر کن: \xab${e.s}\xbb`,options:[...t],answer:t.indexOf(e.a),explainFa:`${e.s.replace("___","—"===e.a?"—":e.a)} • ${e.why}`,bookFa:"حروف تعریف 🔤",unitFa:"a / an / the",level:0,pos:0}});return n.length?{text:"🔤 آزمون حروف تعریف (a / an / the)\nپنج جمله با جای خالی می‌آورم. حرف تعریفِ درست را انتخاب کن؛ گزینهٔ «—» یعنی بدونِ حرف تعریف. با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:n,link:{href:"/grammar",label:"مرجع گرامر 🧠"},chips:["آزمون جمع بگیر 📝","حرف تعریف the کجا میاد؟","💡 یه نکته بگو"]}:null}(p);if(eg)return l$(eg,d);let ek=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t||!nx.test(t)||nd.test(t))return null;let n=function(){let e=es.t.filter(e=>es.u.filter(t=>t.cat===e).length>=6);if(e.length<4)return[];let t=[],n=new Set;for(let l of nm(e)){if(t.length>=5)break;if(n.has(l))continue;let a=nm(es.u.filter(e=>e.cat===l))[0];if(!a)continue;let i=nm(e.filter(e=>e!==l)).slice(0,3);if(i.length<3)continue;let r=nm([l,...i]);n.add(l),t.push({qEn:`Which topic does this tip belong to? "${a.t}"`,qFa:`این نکته به کدام موضوع مربوط است؟
\xab${a.t}\xbb
${a.d}`,options:[...r],answer:r.indexOf(l),explainFa:`✅ موضوع درست: ${l}
نکته: ${a.t} — ${a.d}`,bookFa:"مقایسهٔ موضوع‌ها ⚖️",unitFa:"دسته‌بندی نکته‌ها",level:0,pos:0})}return t}();return n.length?{text:"⚖️ آزمون مقایسهٔ موضوع‌ها\nپنج نکته از موضوع‌های گوناگون می‌آورم. برای هر نکته بگو به کدام موضوع مربوط است. با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:n,link:{href:"/tips",label:"همهٔ نکته‌ها 💡"},chips:["آزمون حرف تعریف بگیر 🔤","آزمون جمع بگیر 📝","💡 یه نکته بگو"]}:null}(p);if(ek)return l$(ek,d);let ew=function(e){let t,n=e.replace(/\u200c/g," ").trim();if(!n||!ng.test(n)||nk.test(n))return null;let l=(t=n.toLowerCase().match(/[a-z][a-z'-]{1,}/g),t?.length?t[t.length-1]:"");if(!l)return{text:"🕸️ برای ساختن شبکهٔ واژه، خودِ واژهٔ انگلیسی را بگو — مثلاً «شبکهٔ واژه big» یا «همه چیز دربارهٔ کلمه happy». مترادف‌ها، متضادها و هم‌نشینی‌هایش را یک‌جا می‌آورم.",chips:["🕸️ شبکهٔ واژه big","🕸️ شبکهٔ واژه happy","💡 یه نکته بگو"]};let a=function(e){let t=[];for(let[n,l]of e3)n===e?t.push(l):l===e&&t.push(n);return t}(l),i=function(e){let t=[];for(let[n,l,a,i]of eC)n===e?t.push({en:a,fa:i}):a===e&&t.push({en:n,fa:l});return t}(l),r=function(e){let t=[];for(let n of k.T){let l=n.en.toLowerCase();if((n.verb.toLowerCase()===e||l===e||l.startsWith(e+" "))&&t.push(`${n.en} (${n.fa})`),t.length>=5)break}return t}(l);if(!a.length&&!i.length&&!r.length)return{text:`🕸️ برای \xab${l}\xbb رابطه‌ای در بانک واژه‌ها پیدا نکردم. واژه‌ای پرکاربرد مثل big، happy، make، fast یا clean را امتحان کن.`,chips:["🕸️ شبکهٔ واژه make","🕸️ شبکهٔ واژه clean","💡 یه نکته بگو"]};let s=[`🕸️ شبکهٔ واژهٔ \xab${l}\xbb`];return a.length&&s.push(`🔁 مترادف‌ها: ${a.join("، ")}`),i.length&&s.push(`🔀 متضادها: ${i.map(e=>`${e.en} (${e.fa})`).join("، ")}`),r.length&&s.push(`🧱 هم‌نشینی‌ها:
${r.map(e=>`• ${e}`).join("\n")}`),s.push(`
✍️ تمرین: با \xab${l}\xbb و یکی از مترادف‌ها/متضادها دو جملهٔ متفاوت بساز.`),{text:s.join("\n"),speakEn:l,link:{href:"/collocations",label:"هم‌نشینی‌ها 🧱"},chips:[`🔀 متضاد ${l}`,`🔁 مترادف ${l}`,"💡 یه نکته بگو"]}}(p);if(ew)return l$(ew,d);let ey=function(e){let t,n,l=e.replace(/\u200c/g," ").trim();if(!l)return null;let a=/آزمون|امتحان|کوییز|quiz/i.test(l),i=/صفت|comparative|superlative/i.test(l);if(!a||!i||/ترجمه|چی بگم|چطور بگم|جمله بساز|حرف تعریف|مترادف|متضاد|هم.?آوا|موضوعی|واژگان/i.test(l))return null;let r=(t=ny([...nw]).slice(0,5),n=nw.flatMap(e=>[e.comp,e.sup]),t.map(e=>{let t=.5>Math.random(),l=t?e.comp:e.sup,a=t?e.sup:e.comp,i=t?e.comp.startsWith("more ")?e.adj+"er":"more "+e.adj:e.sup.startsWith("most ")?e.adj+"est":"most "+e.adj,r=new Set;for(let e of(a!==l&&r.add(a),i===l||r.has(i)||r.add(i),ny(n))){if(r.size>=3)break;e!==l&&r.add(e)}let s=ny([l,...Array.from(r).slice(0,3)]);return{qEn:t?`What is the comparative form of "${e.adj}"?`:`What is the superlative form of "${e.adj}"?`,qFa:`${t?"شکل مقایسه‌ای":"شکل عالی"}ِ \xab${e.adj}\xbb (${e.fa}) چیست؟`,options:[...s],answer:s.indexOf(l),explainFa:`✅ ${e.adj} → ${e.comp} → ${e.sup}
📌 ${e.rule}`,bookFa:"صفت‌های مقایسه‌ای ⚖️",unitFa:"comparative / superlative",level:0,pos:0}}));return r.length?{text:"⚖️ آزمون صفت‌های مقایسه‌ای و عالی\nپنج صفت می‌آورم. شکل درست مقایسه‌ای (er / more) یا عالی (est / most) را انتخاب کن. با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:r,link:{href:"/grammar",label:"مرجع گرامر 🧠"},chips:["آزمون حرف تعریف بگیر 🔤","آزمون جمع بگیر 📝","💡 یه نکته بگو"]}:null}(p);if(ey)return l$(ey,d);let ev=function(e){let t=e.replace(/\u200c/g," ").trim();if(!t)return null;let n=/آزمون|امتحان|کوییز|quiz|تست/i.test(t),l=/حر(?:ف|وف)\s*اضافه|preposition/i.test(t);if(!n||!l||/ترجمه|چی بگم|چطور بگم|جمله بساز|مترادف|متضاد|هم.?آوا|موضوعی/i.test(t))return null;let a=nj(nE).slice(0,5).map(e=>{let t=nj(nv.filter(t=>t!==e.answer&&!e.variants.includes(t))).slice(0,3),n=nj([e.answer,...t]),l=e.item.tip?`
📌 ${e.item.tip}`:"";return{qEn:`${e.stem} ___`,qFa:`حرف اضافهٔ درست با \xab${e.stem}\xbb کدام است؟ (${e.item.fa})`,options:[...n],answer:n.indexOf(e.answer),explainFa:`✅ ${e.stem} ${e.answer} — ${e.item.fa}
📝 ${e.item.exEn}
🇮🇷 ${e.item.exFa}${l}`,bookFa:"حروف اضافه 📍",unitFa:e.item.cat,level:3,pos:1}});return a.length?{text:"📍 آزمون حروف اضافه\nپنج ترکیب می‌آورم (فعل/صفت/اسم + حرف اضافه). حرف اضافهٔ درست را انتخاب کن. با دکمه یا کلید ۱ تا ۴ جواب بده!",startQuiz:a,link:{href:"/prepositions",label:"همهٔ حروف اضافه 📍"},chips:["آزمون صفت بگیر ⚖️","آزمون حرف تعریف بگیر 🔤","💡 یه نکته بگو"]}:null}(p);if(ev)return l$(ev,d);let ej=ea(p);if(ej)return l$(ej,d);let eF=function(e,t={}){let n=e.trim().replace(/[\u200c\u200e\u200f]/g,"").replace(/\u064a/g,"ی").replace(/\u0643/g,"ک").replace(/\s+/g," ");if(!n)return null;if(lf.test(n)){let e,t,n;return e=lu((0,i.N)()),t=["الف","ب","پ","ت"],n=e.map((e,n)=>`${(0,m.f)(n+1)}) ${t[e.answer]??e.answer+1} — ${e.options[e.answer]}  💡 ${e.hint}`).join("\n"),{text:`🔑 کلید آزمون امروز:

${n}

اگر دو مورد یا بیشتر غلط داشتی، همان موضوع را همین حالا در \xabدفتر اشتباهات\xbb ثبت کن.`,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["آزمون ۵ سؤالی سریع","📊 گزارش پیشرفتم","🗓️ برنامهٔ ۷ روزه"],ctx:null}}if(ls.test(n)){let e;return e=lh.map(([e,t,n,l],a)=>`${(0,m.f)(a+1)}) ${e} — ${t}
   ${n}
   ${l}`).join("\n"),{text:`🗓️ برنامهٔ ۷ روزهٔ تو (روزی ۱۵ دقیقه، بدون فشار):

${e}

🎯 قانون: هر روز فقط همان یک کار. اگر یک روز جا افتاد، از همان روز ادامه بده، از اول شروع نکن.`,link:{href:"/plan",label:"برنامهٔ کامل یادگیری 🗓️"},chips:["آزمون ۵ سؤالی سریع","از کجا شروع کنم؟","📊 گزارش پیشرفتم"],ctx:null}}if(lo.test(n)){let e;return e=lu((0,i.N)()).map((e,t)=>`${(0,m.f)(t+1)}) ${e.q}
${e.options.map((e,t)=>`   ${["الف","ب","پ","ت"][t]??t+1}) ${e}`).join("\n")}`).join("\n\n"),{text:`⚡ آزمون سریع ۵ سؤالی امروز:

${e}

✍️ جواب‌ها را به شکل \xab۱ ب، ۲ الف…\xbb بنویس یا بگو \xabجواب‌های آزمون\xbb تا کلید را ببینی.`,link:{href:"/games",label:"بازی و آزمون بیشتر 🎮"},chips:["جواب‌های آزمون","آزمون ۵ سؤالی سریع","🗓️ برنامهٔ ۷ روزه"],ctx:null}}return null}(p,t);if(eF)return eF;if(d?.kind==="transform"||d?.kind==="error-review"||d?.kind==="word-drill"){let e=function(e,t={}){let n=t.ctx;if(n?.kind==="transform"){if(/سرنخ/.test(e))return{text:`💡 سرنخ برای \xab${n.sourceEn}\xbb:
${n.promptFa}. پیش از نوشتن، زمانِ جملهٔ اصلی را حفظ کن و فاعل/مفعول را مشخص کن.`,link:{href:"/transform",label:"آزمایشگاه تبدیل جمله 🔄"},chips:["👁️ پاسخ را ببین","تمرین تبدیل جملهٔ بعدی 🔄"],ctx:n};if(/پاسخ را ببین|پاسخ چیه|نمونه/.test(e))return{text:`👁️ پاسخ نمونه:
${n.answerEn}${n.alternatives?.length?`

شکل‌های جایگزینِ درست: ${n.alternatives.join(" | ")}`:""}

حالا آن را بلند بخوان و یک بار بدون نگاه کردن بنویس.`,speakEn:n.answerEn,link:{href:"/transform",label:"تمرین‌های بیشتر 🔄"},chips:["تمرین تبدیل جملهٔ بعدی 🔄","🪄 تصحیح نوشته"],ctx:null};if(/[A-Za-z]{3,}/.test(e)){if((0,eA.H)(e,n))return{text:`🎉 عالی! تبدیل دقیق بود:
${n.answerEn}

همین الگو را در آزمایشگاه تبدیل جمله با سطح بالاتر تمرین کن.`,speakEn:n.answerEn,link:{href:"/transform",label:"تمرین بعدی 🔄"},chips:["تمرین تبدیل جملهٔ بعدی 🔄","📊 گزارش پیشرفتم"],ctx:null};let t=(0,eL.E)(e);return{text:`✏️ نزدیک بود! پاسخِ نمونه:
${n.answerEn}
${t.issues.length?`
🔧 نکته‌های نوشتهٔ تو:
${t.issues.slice(0,3).map(e=>`• ${e.wrong?`${e.wrong} → ${e.right??"بهبود"}`:e.wrong} — ${e.note}`).join("\n")}`:""}

🧪 دوباره بنویس یا بگو \xab👁️ پاسخ را ببین\xbb.`,speakEn:n.answerEn,link:{href:"/transform",label:"آزمایشگاه تبدیل جمله 🔄"},chips:["💡 سرنخ بده","👁️ پاسخ را ببین","تمرین تبدیل جملهٔ بعدی 🔄"],ctx:n}}}if(n?.kind==="error-review"){if(/پاسخ را ببین|پاسخ چیه|نمونه/.test(e))return{text:`👁️ شکل درست:
${n.right}${n.note?`
💡 ${n.note}`:""}

همین مورد را فردا در دفتر اشتباهات مرور می‌کنی تا قفل شود.`,speakEn:n.right,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["دفتر اشتباهاتم را مرور کن 📓","🔄 تمرین تبدیل جمله"],ctx:null};if(/[A-Za-z]{3,}/.test(e))return(0,eq.l)(e,n)?{text:`🎉 آفرین! درست نوشتی:
${n.right}
یک بار بلندش هم بخوان تا در حافظهٔ گفتاریت قفل شود.`,speakEn:n.right,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["دفتر اشتباهاتم را مرور کن 📓","💎 چالش واژهٔ امروز"],ctx:null}:{text:`✏️ هنوز کمی فاصله دارد. پاسخِ درست:
${n.right}${n.note?`
💡 ${n.note}`:""}

دفتر اشتباهات، همین مورد را فردا دوباره پیشت می‌آورد.`,speakEn:n.right,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["👁️ پاسخ را ببین","دفتر اشتباهاتم را مرور کن 📓"],ctx:null}}if(n?.kind==="word-drill"){if(/پاسخ را ببین|مثال|سرنخ/.test(e))return{text:`💡 مثالِ \xab${n.en}\xbb (${n.fa}):
${n.exEn}

حالا الگو را با فاعل خودت (I / My friend / We) بازنویسی کن.`,speakEn:n.exEn,link:{href:"/core-words",label:"واژه‌های طلایی 💎"},chips:["🪄 تصحیح نوشته","واژهٔ دیگری بده 💎"],ctx:null};if(/[A-Za-z]{3,}/.test(e)){let t=RegExp(`\\b${n.en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i").test(e),l=(0,eL.E)(e);return{text:t?`✅ از \xab${n.en}\xbb درست استفاده کردی! ${l.issues.length?`
🔧 یک نکتهٔ کوچک:
${l.issues.slice(0,2).map(e=>`• ${e.wrong?`${e.wrong} → ${e.right??"بهبود"}`:e.wrong}`).join("\n")}`:"و غلط گرامری واضحی هم نداشت.\n\n💾 جمله‌ات را در تصحیح‌گر هم چک کن تا قفل شود."}`:`💎 جمله‌ات را خواندم، ولی واژهٔ \xab${n.en}\xbb در آن نیامد. دوباره سعی کن و حتماً این کلمه را در جمله به کار ببر:
مثال: ${n.exEn}`,speakEn:t?e:n.exEn,link:{href:"/writing-check",label:"تصحیح‌گر نوشته 🪄"},chips:["💡 مثال بده","واژهٔ دیگری بده 💎"],ctx:null}}}return null}(p,t);if(e)return e}if(d?.kind==="topic"){if(/مثال (?:بیشتر|دیگه|دیگری|بده)|نمونه بده|چند مثال/.test(p))return lg({text:`📚 مثال‌های \xab${d.label}\xbb:
${d.examples.map(e=>`• ${e}`).join("\n")}${d.tip?`

💡 ${d.tip}`:""}`,speakEn:d.examples[0]??d.speakEn,link:d.link,chips:["ساده‌تر بگو ✨","آزمونش بگیر 📝","دوباره بگو 🔁"]},d);if(/ساده.?تر|خلاصه|کوتاه.?تر|مثل بچه|توضیح ساده/.test(p)){let e=d.examples[0]??"";return lg({text:`✨ خیلی ساده دربارهٔ \xab${d.label}\xbb:
${d.summary}${e?`

مثال: ${e}`:""}${d.tip?`
💡 ${d.tip}`:""}

همین یک مثال را ۵ بار بلند بگو، کافی است! 💪`,speakEn:e||d.speakEn,link:d.link,chips:["مثال بده 📚","آزمونش بگیر 📝","دوباره بگو 🔁"]},d)}if(/آزمونش بگیر|آزمون (?:همین|این) موضوع|تستش بگیر|آزمون همین/.test(p)){let e=d.quiz??(n=d.label,/هم.?نشینی/.test(n)?P(5):/حرف اضافه/.test(n)?U(5):/کلمه.? ربط/.test(n)?D(5):/الگوی فعل/.test(n)?Q(5):/ساختار جمله/.test(n)?J(5):/ساخت واژه/.test(n)?R(5):/امل|هجی/.test(n)?K(5):/تلفظ|صدای/.test(n)?V(5):/نوشتاری/.test(n)?G(5):/درک مطلب|متن/.test(n)?X(5):/فعل عبارتی/.test(n)?T(5):/زمان/.test(n)?O(5):/بی.?قاعده/.test(n)?H(5):/اشتباه/.test(n)?Z(5):B(5));return lg({text:`🎯 باشه! ۵ سوال دقیقاً دربارهٔ \xab${d.label}\xbb می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,startQuiz:e,chips:["مثال بده 📚","ساده‌تر بگو ✨","دوباره بگو 🔁"]},d)}if(/سطحش|چه سطح|سطح.*(?:چیه|چیست|کدام)|سختی اش/i.test(p))return lg({text:`📊 سطح \xab${d.label}\xbb:
${d.summary}

اگر تمرینش سخت بود، بگو \xabساده‌تر بگو ✨\xbb؛ اگر راحت بود، بگو \xabآزمونش بگیر 📝\xbb.`,link:d.link,chips:["ساده‌تر بگو ✨","آزمونش بگیر 📝","مثال بده 📚"]},d);if(/جمله بساز|جمله‌ای بساز|با.*جمله/i.test(p)){let e=d.examples[0]??d.speakEn??"";return lg({text:`✍️ با \xab${d.label}\xbb چنین جمله‌ای بساز:
${e}

الان همان ساختار را با فاعل خودت (I / My friend / She) دوباره بنویس! 💪`,speakEn:e||d.speakEn,link:d.link,chips:["مثال بده 📚","آزمونش بگیر 📝","ساده‌تر بگو ✨"]},d)}if(/کاربردش|چه وقتی|کی (?:از|استفاده)|کجا (?:از|استفاده)/i.test(p))return lg({text:`🧭 کاربرد \xab${d.label}\xbb:
${d.summary}${d.tip?`

💡 ${d.tip}`:""}

${d.examples[0]??""}`,speakEn:d.examples[0]??d.speakEn,link:d.link,chips:["مثال بده 📚","آزمونش بگیر 📝","ساده‌تر بگو ✨"]},d);if(/دوباره|تکرار کن|بازگو|از اول/.test(p))return lg({text:`${d.summary}${d.examples.length?`

${d.examples.join("\n")}`:""}${d.tip?`

💡 ${d.tip}`:""}`,speakEn:d.speakEn??d.examples[0],link:d.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},d)}let eI=function(e){let t=e.trim();if(!t||!to.test(t)||tf.test(t))return null;let n=es.t;return{text:`📚 الان ${(0,m.f)(n.length)} دستهٔ نکته داریم. این‌ها موضوع‌ها هستند:

${n.join("، ")}

هر موضوعی را نام ببر تا نکته‌هایش را برایت بیاورم؛ مثلاً \xabنکته‌های مکالمه\xbb یا \xabنکته‌های تلفظ\xbb.`,link:{href:"/tips",label:"صفحهٔ همهٔ نکته‌ها 💡"},chips:["💡 نکته‌های مکالمه","💡 نکته‌های گرامر","از من آزمون بگیر 📝"]}}(p);if(eI)return l$(eI,d);let eM=function(e){let t=e.trim();if(!t||!th.test(t)||!tu.test(t)||tb.test(t))return null;let n=t.replace(tc," ").replace(/\s+/g," ").trim(),l=n?tn(n):null;if(!l||!l.tips.length)return{text:"🔥 چه موضوعی را می‌خواهی در قالب یک چالش ۷ روزه تمرین کنی؟ یک موضوع را نام ببر — مثلاً «مکالمه»، «تلفظ»، «گرامر» یا «محیط زیست» — تا برنامهٔ هفت‌روزه‌اش را بسازم.",chips:["🔥 چالش مکالمه","🔥 چالش تلفظ","💡 چه موضوعاتی داری؟"]};let a=[];for(let e=0;e<tp.length;e++){let t=l.tips[e];t?a.push(`${tp[e]}: ${t.e} ${t.t}
${t.d}`):5===e?a.push(`${tp[e]}: نکته‌های روزهای گذشته را دوباره بخوان و واژه‌های تازه را در یک دفتر بنویس.`):a.push(`${tp[e]}: ده دقیقه دربارهٔ \xab${l.label}\xbb انگلیسی صحبت کن یا چند جمله بنویس.`)}return{text:`🔥 چالش ۷ روزهٔ \xab${l.label}\xbb

هر روز فقط ۱۰ دقیقه:

${a.join("\n\n")}

بگو \xabنکته\xbb تا نکته‌های بیشتری از این موضوع بگیری، یا \xabمسیر تمرین\xbb تا مسیر سه‌گامی همین موضوع را ببینی.`,link:{href:"/tips",label:`نکته‌های ${l.label} 💡`},chips:[`💡 نکته‌های ${l.label}`,"🗺️ مسیر تمرین","از من آزمون بگیر 📝"]}}(p);if(eM)return l$(eM,d);let eR=function(e){let t=e.trim();if(!t||!t$.test(t)||tx.test(t))return null;let n=es.t;if(!n.length)return null;let l=n[Math.floor(Math.random()*n.length)],a=es.u.filter(e=>e.cat===l),i=a[Math.floor(Math.random()*a.length)];return i?{text:`🎲 امروز پیشنهاد من موضوعِ \xab${l}\xbb است.

یک نکتهٔ عملی از آن: ${i.e} ${i.t}
${i.d}

تمرینِ ۱۵ دقیقه‌ای: ۵ دقیقه این نکته را بخوان و بلند تکرار کن، ۵ دقیقه دربارهٔ همین موضوع سه جملهٔ انگلیسی بساز، ۵ دقیقه آن‌ها را بنویس. ما بین ${(0,m.f)(n.length)} دستهٔ نکته، هر بار یک موضوعِ تازه پیشنهاد می‌کنم.`,link:{href:"/tips",label:"صفحهٔ همهٔ نکته‌ها 💡"},chips:[`🔥 چالش ${l}`,"🎲 یک موضوع دیگر","💡 چه موضوعاتی داری؟"]}:null}(p);if(eR)return l$(eR,d);let eK=function(e){let t=e.trim();if(!t||tt.test(t)||!te.test(t))return null;let n=tn(t);if(!n)return null;let l=n.tips.map((e,t)=>`${(0,m.f)(t+1)}. ${e.e} ${e.t}
${e.d}`).join("\n\n");return{text:`💡 ${(0,m.f)(n.tips.length)} نکته دربارهٔ \xab${n.label}\xbb:

${l}

برای نکته‌های بیشتر بگو \xabنکته\xbb یا موضوع دیگری را نام ببر.`,link:{href:"/tips",label:"همهٔ نکته‌ها 💡"},chips:["💡 یه نکته بگو","📅 برنامه امروز","از من آزمون بگیر 📝"]}}(p);if(eK)return l$(eK,d);let e8=function(e){let t=e.trim();if(!t||!td.test(t)||tm.test(t))return null;let n=t.replace(tg," ").replace(/\s+/g," ").trim(),l=n?tn(n):null;if(!l||!l.tips.length)return{text:"⏰ برای برنامهٔ مرورِ فاصله‌دار، موضوع را نام ببر — مثلاً «گرامر»، «تلفظ»، «واژگان سفر» یا «محیط زیست». یک زمان‌بندیِ ۱-۳-۷ همراه با نکته‌های همان موضوع می‌سازم.",chips:["⏰ مرور فاصله‌دار گرامر","⏰ مرور فاصله‌دار تلفظ","💡 چه موضوعاتی داری؟"]};let a=l.tips[0],i=tk.map(([e,t])=>`🗓️ ${e}: ${t}`).join("\n");return{text:`⏰ برنامهٔ مرورِ فاصله‌دار برای \xab${l.label}\xbb:

${i}

نکتهٔ کلیدی: ${a.e} ${a.t}
${a.d}

هر جلسه فقط چند دقیقه است؛ کلیدِ کار، تکرارِ به‌موقع است، نه تکرارِ طولانی.`,link:{href:"/tips",label:`نکته‌های ${l.label} 💡`},chips:[`💡 نکته‌های ${l.label}`,`🔥 چالش ${l.label}`,"از من آزمون بگیر 📝"]}}(p);if(e8)return l$(e8,d);let tF=function(e){let t=e.trim();if(!t||tt.test(t)||!tl.test(t)||ta.test(t))return null;let n=tn(t);if(!n)return null;let l=n.tips[0];if(!l)return null;let a=[`1️⃣ بشناس: ${l.e} ${l.t} — ${l.d}`],i=function(e){let t=null,n=0;for(let l of ti){let a=`${l.en} ${l.fa} ${l.cat}`,i=e.reduce((e,t)=>e+ +!!a.includes(t),0);i>n&&(n=i,t=l)}return n>0?t:null}(n.tokens),r=i?null:function(e){let t=null,n=0;for(let l of o.J){let a=`${l.en} ${l.fa} ${l.literal}`,i=e.reduce((e,t)=>e+ +!!a.includes(t),0);i>n&&(n=i,t=l)}return n>0?t:null}(n.tokens);return i?a.push(`2️⃣ تمرین کن: جملهٔ \xab${i.en}\xbb (${i.fa}) را بلند بگو و امروز در یک مکالمه یا نوشته به کار ببر.`):r?a.push(`2️⃣ تمرین کن: عبارت \xab${r.en}\xbb یعنی \xab${r.fa}\xbb؛ یک جملهٔ تازهٔ خودت با آن بساز و بلند بگو.`):n.tips[1]?a.push(`2️⃣ تمرین کن: ${n.tips[1].e} ${n.tips[1].t} — ${n.tips[1].d}`):a.push("2️⃣ تمرین کن: ده دقیقه بلند دربارهٔ همین موضوع حرف بزن یا چند جمله انگلیسی بنویس."),a.push("3️⃣ تثبیت کن: فردا و سه روز بعد همین موضوع را کوتاه مرور کن (مرور فاصله‌دار)."),{text:`🗺️ مسیر تمرین برای \xab${n.label}\xbb:

${a.join("\n\n")}

بگو \xabنکته\xbb تا نکته‌های بیشتری از این موضوع بگیری، یا موضوع دیگری را نام ببر.`,link:{href:"/tips",label:"همهٔ نکته‌ها 💡"},chips:[`💡 نکته‌های ${n.label}`,"📅 برنامه امروز","از من آزمون بگیر 📝"]}}(p);if(tF)return l$(tF,d);let nF=function(e){let t=e.trim();if(!t||!tr.test(t)||ts.test(t))return null;let n=tn(t);if(!n)return null;let l=n.tips[0];if(!l)return null;let a=n.tips[1],i=[`🎯 نزدیک‌ترین موضوع برای هدفت: \xab${n.label}\xbb`];return i.push(`1️⃣ ${l.e} ${l.t} — ${l.d}`),a&&i.push(`2️⃣ ${a.e} ${a.t} — ${a.d}`),i.push("سه گام این هفته (هر روز ۱۵ دقیقه): ۵ دقیقه گوش بده، ۵ دقیقه بلند بگو، ۵ دقیقه دربارهٔ همین موضوع بنویس."),{text:`${i.join("\n\n")}

بگو \xabمسیر تمرین\xbb تا برنامهٔ قدم‌به‌قدم همین موضوع را بگیری، یا \xabنکته\xbb تا نکته‌های بیشتری از این دسته ببینی.`,link:{href:"/tips",label:`نکته‌های ${n.label} 💡`},chips:["🗺️ مسیر تمرین",`💡 نکته‌های ${n.label}`,"از من آزمون بگیر 📝"]}}(p);if(nF)return l$(nF,d);if(/(?:چطور|چگونه|چجوری|چه جوری|چطوری).{0,15}(?:ساعت|عدد|اعداد|تاریخ|شماره|سال|درصد|تلفن|ترتیبی).{0,15}(?:بگم|بگویم|بخوانم|بنویسم|بگویی|بگیم)|(?:ساعت|عدد|اعداد|تاریخ|شماره تلفن|درصد|سال|شماره|تلفن).{0,25}(?:چطور|چگونه|چجوری|چطوری).{0,20}(?:بگم|بگویم|بخوانم|بنویسم|بگویی|بگیم)/.test(p)){let e=lC(p);if(e)return l$(e,d)}let nO=function(e,t={}){return function(e,t={}){let n=eO(e);if(/مرور لایتنر|لایتنر.{0,12}(?:تمرین|مرور|بگیر)|با من لایتنر|کارت‌های (?:امروز|سررسید).{0,12}(?:مرور|تمرین)|کارت تمرین/i.test(n)){let e;return(e=eZ()).length?eP(e[Math.floor(Math.random()*e.length)],0,e.length):{text:"✨ هیچ کارت سررسیده‌ای نداری — همهٔ مرورها به‌روزند! کارت تازه در صفحهٔ فلش‌کارت‌ها اضافه کن یا فردا برگرد.",link:{href:"/flashcards",label:"فلش‌کارت‌ها 🃏"},chips:["چالش واژهٔ امروز 🎯","گزارش پیشرفتم 📊"],ctx:null}}if(/مکالمهٔ? آزاد|چت انگلیسی|free.?talk|بیا انگلیسی (?:حرف بزنیم|چت کنیم)/i.test(n)){let e;return e=eD(1),{text:`🗣️ مکالمه آزاد شروع شد! من می‌پرسم، تو انگلیسی جواب بده — هر جمله‌ات را همان لحظه تصحیح می‌کنم.
کمک لازم شد؟ به فارسی بپرس. برای پایان: \xabپایان مکالمه\xbb.

❓ ${e.qEn}
(${e.qFa})`,speakEn:e.qEn,link:{href:"/small-talk",label:"مکالمه‌های روزمره 💬"},chips:["پایان مکالمه ✋"],ctx:{kind:"free-talk",turn:1,lastQ:e.qEn}}}return/هجی بگیر|مسابقهٔ? هجی|spelling bee|هجی تمرین/i.test(n)?eJ(eQ(),0):null}(e,t)??function(e,t={}){return function(e,t){if(!eW.test(e))return null;let n=eN(t),l=(0,eq.x)(n);if(!n.length)return{text:"📓 دفتر اشتباهات تو هنوز خالی است.\nوقتی در «تصحیح‌گر نوشته» متنی را بررسی می‌کنی، روی «📓 ذخیره در دفتر اشتباهات» کلیک کن تا غلط‌هایت اینجا بیایند و با مرور فاصله‌دار ریشه‌کن شوند.",link:{href:"/writing-check",label:"تصحیح‌گر نوشته 🪄"},chips:["🪄 این متن را تصحیح کن: I am agree with you.","📊 گزارش پیشرفتم"],ctx:null};let a=l.slice(0,4).map((e,t)=>`${(0,m.f)(t+1)}) ❌ ${e.wrong}
   ✅ ${e.right}${e.note?`
   💡 ${e.note}`:""}`).join("\n"),i=l[0];return{text:[`📓 دفتر اشتباهات تو: ${(0,m.f)(n.length)} مورد ثبت شده، ${(0,m.f)(l.length)} مورد امروز آمادهٔ مرور است.`,a?`
${a}`:"\n🎉 امروز موردی برای مرور نداری؛ فردا برگرد یا یک اشتباه تازه ثبت کن.",i?`
🧪 حالا اولین مورد را خودت درست بنویس:
\xab${i.wrong}\xbb
(پاسخ را مستقیم همینجا بفرست)`:""].filter(Boolean).join("\n"),link:{href:"/error-log",label:"باز کردن دفتر اشتباهات 📓"},chips:i?["👁️ پاسخ را ببین","🔄 تمرین تبدیل جمله","📊 گزارش پیشرفتم"]:["🔄 تمرین تبدیل جمله","🪄 تصحیح نوشته"],ctx:i?{kind:"error-review",id:i.id,wrong:i.wrong,right:i.right,note:i.note}:null}}(e,t)??function(e,t){if(!eT.test(e))return null;let n=/مجهول|passive/i.test(e)?"passive":/نقل\s*قول|reported/i.test(e)?"reported":/شرطی|وارونگی|conditional/i.test(e)?"conditional":/بازنویسی|مقایسه|rewrite/i.test(e)?"rewrite":/ترکیب|combine/i.test(e)?"combine":null,l=eA.b.filter(e=>!n||e.type===n);if(!l.length)return null;let a=t.ctx?.kind==="transform"?t.ctx.id:null,i=l[(a?eA.b.findIndex(e=>e.id===a)+1:0)%l.length],r=eA.x.find(e=>e.id===i.type)?.label??"";return{text:`🔄 تمرین تبدیل جمله (${r} • ${i.level}):
\xab${i.sourceEn}\xbb

🎯 ${i.promptFa}.
جملهٔ تبدیل‌شده را همینجا بنویس تا کلمه‌به‌کلمه بررسی‌اش کنم.`,speakEn:i.sourceEn,link:{href:"/transform",label:`آزمایشگاه تبدیل جمله (${(0,m.f)(eS.f.transformItems)} تمرین) 🔄`},chips:["💡 سرنخ بده","👁️ پاسخ را ببین","تمرین تبدیل جملهٔ بعدی 🔄"],ctx:{kind:"transform",id:i.id,sourceEn:i.sourceEn,promptFa:i.promptFa,answerEn:i.answerEn,alternatives:i.alternatives}}}(e,t)??function(e){if(!eB.test(e))return null;let t=new Set;try{let e="u"<typeof localStorage?null:JSON.parse(localStorage.getItem("lf_core_known")||"[]");Array.isArray(e)&&e.forEach(e=>{"string"==typeof e&&t.add(e)})}catch{}let n=e_.I.filter(e=>!t.has(e.en)),l=n.length?n:e_.I,a=l[(11*Math.floor(Date.now()/864e5)+e.length)%l.length];return{text:`💎 چالش واژهٔ امروز (باند ${(0,m.f)(a.band)}):
${a.en}  ${a.ph}
معنی: ${a.fa}
مثال: ${a.exEn}

✍️ حالا یک جملهٔ تازه دربارهٔ زندگیِ خودت با \xab${a.en}\xbb بنویس و همینجا بفرست تا بررسی‌اش کنم.`,speakEn:a.exEn,link:{href:"/core-words",label:`واژه‌های طلایی (${(0,m.f)(eS.f.coreWords)}) 💎`},chips:["💡 سرنخ بده","👁️ پاسخ را ببین","واژهٔ دیگری بده 💎"],ctx:{kind:"word-drill",en:a.en,fa:a.fa,exEn:a.exEn}}}(e)}(e,t)??function(e,t={}){return function(e,t){if(!nP.test(e))return null;let n=nH(),l=Math.max(n.done,Object.keys(t.done??{}).length),a=eS.f.lessons?Math.round(l/eS.f.lessons*100):0,i=Math.round(n.known.size/e_.I.length*100),r=Object.entries(n.skills).filter(([,e])=>(e.total??0)>=3).map(([e,t])=>({k:e,pct:Math.round((t.correct??0)/(t.total??0)*100),total:t.total??0})).sort((e,t)=>e.pct-t.pct),s=r[r.length-1],o=r[0],f=[`📊 گزارش پیشرفت تو تا همین لحظه:`,`🎯 سطح ثبت‌شده: ${t.cefr||n.cefr}`,`⭐ ${(0,m.f)(n.xp)} XP • 🔥 استریک ${(0,m.f)(n.streak)} روز • 🗓️ ${(0,m.f)(n.daily)} مأموریت روزانه`,`📚 ${(0,m.f)(l)} از ${(0,m.f)(eS.f.lessons)} درس (${(0,m.f)(a)}٪)`,`💎 ${(0,m.f)(n.known.size)} از ${(0,m.f)(e_.I.length)} واژهٔ طلایی (${(0,m.f)(i)}٪)`,`🃏 ${(0,m.f)(n.leitner)} کارت وارد چرخهٔ لایتنر شده است`,`📓 ${(0,m.f)(function(e={}){return(0,eq.x)(eN(e)).length}(t))} اشتباه در دفتر تو امروز آمادهٔ مرور است`];return o&&s?(f.push(`📈 قوی‌ترین مهارت: ${nZ[s.k]??s.k} (${(0,m.f)(s.pct)}٪)`),f.push(`🎯 نقطهٔ تمرکز بعدی: ${nZ[o.k]??o.k} (${(0,m.f)(o.pct)}٪ در ${(0,m.f)(o.total)} سؤال)`),f.push(`
قدم بعدی: ۵ سؤال از \xab${nZ[o.k]??o.k}\xbb بده و یک دیکتهٔ کوتاه بنویس تا این شکاف بسته شود.`)):f.push(`
💡 هنوز آزمون کافی ثبت نشده تا قوی‌ترین و ضعیف‌ترین مهارتت را دقیق بسنجم؛ امروز ۵ سؤال تطبیقی بده.`),{text:f.join("\n"),link:{href:"/progress",label:"داشبورد کامل پیشرفت 📊"},chips:["📅 مرور امروز","📓 دفتر اشتباهاتم را مرور کن","🧭 برنامه هفتگی بساز"],ctx:null}}(e,t)??function(e){if(!nU.test(e))return null;let t=nD(e);if(t.split(/\s+/).filter(Boolean).length<2){let e=E.g.slice(0,3).map(e=>`• ${e.wrong} → ${e.right} — ${e.tip}`).join("\n");return{text:`🔍 برای پیدا کردن \xabعلت\xbb اشتباه، جملهٔ انگلیسی را هم بفرست؛ مثلاً:
\xabچرا اشتباه کردم: I am agree with you.\xbb

سه اشتباهی که فارسی‌زبانان خیلی مرتکب می‌شوند:
${e}`,link:{href:"/mistakes",label:`همهٔ ${(0,m.f)(E.g.length)} اشتباه رایج 🚫`},chips:["🪄 تصحیح نوشته","🧠 مرجع گرامر","🔬 کالبدشکافی جمله"],ctx:null}}let n=(0,eL.E)(t),l=(0,eo.T)(t)??(0,eo.T)(n.issues[0]?.note??""),a=n.issues.slice(0,3).map((e,t)=>`${(0,m.f)(t+1)}) ${e.wrong?`\xab${e.wrong}\xbb`:"ساختار جمله"} → ${e.right?`\xab${e.right}\xbb`:"بهبود"}
   💡 ${e.note}`),i=[`🔍 چرای اشتباه در \xab${t}\xbb:`,a.length?a.join("\n"):"هیچ غلط واضحی در این جمله پیدا نکردم؛ اگر ساختار خاصی مدنظرت بود، آن را مشخص‌تر بپرس."];return l&&i.push(`
📘 قاعدهٔ مربوط: ${l.titleFa} (${l.level})
فرمول: ${l.formula}
مثال: ${l.examples[0]?.en??""}`),i.push(`
✅ نسخهٔ درست: ${n.corrected}`),i.push(`
🧪 حالا ۵ سؤال دربارهٔ همین نکته تمرین کن تا دفعهٔ بعد خودت متوجه شوی.`),{text:i.join("\n"),speakEn:n.corrected,link:{href:"/writing-check",label:"تصحیح‌گر هوشمند نوشته 🪄"},chips:["🪄 تصحیح نوشته","🧠 مرجع گرامر","🕳️ تمرین جای خالی"],ctx:null}}(e)??function(e,t){if(!nQ.test(e))return null;let n=e.replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))),l=n.match(/\d+/g)?.map(Number)??[],a=l.find(e=>[10,20,30,45].includes(e))??l.find(e=>e>=10&&e<=60)??20,i=a<=10?10:a<=20?20:a<=30?30:45,r=/آزمون|ایلتس|آیلتس|ielts|تافل/i.test(e)?"exam":/صحبت|مکالمه|اسپیکینگ|روان/i.test(e)?"speaking":/کار|شغلی|ایمیل|بیزینس/i.test(e)?"work":"zero",s=nH(),o=(0,nB.Z)({goal:r,minutes:i,level:t.cefr||s.cefr,knownCore:s.known.size,doneLessons:Math.max(s.done,Object.keys(t.done??{}).length)}),f=o.days.slice(0,3).map(e=>`• ${e.titleFa} (${(0,m.f)(e.tasks.reduce((e,t)=>e+t.minutes,0))} د): ${e.tasks.map(e=>`${e.icon} ${e.title}`).join(" + ")}`).join("\n");return{text:`🧭 برنامهٔ هفتگی مخصوص تو:
🎯 ${nB.l[r]} • ⏱️ ${nB.n[i]} • سطح ${o.level}
📊 بر اساس ${(0,m.f)(s.known.size)} واژهٔ بلد و ${(0,m.f)(s.done)} درس خوانده تنظیم شد.

${f}
… و چهار روز دیگر (جمعه فقط مرور و جمع‌بندی است).
💾 در صفحهٔ برنامه‌ساز می‌توانی هر تکلیف را تیک بزنی و پیشرفتت ذخیره شود.`,link:{href:"/study-planner",label:"باز کردن برنامهٔ ۷ روزه 🧭"},chips:["🗓️ مأموریت روزانه","📅 مرور امروز","📊 گزارش پیشرفتم"],ctx:null}}(e,t)??function(e){if(!nJ.test(e))return null;let t=nD(e);if(t.split(/\s+/).filter(Boolean).length<3)return{text:"✍️ جملهٔ انگلیسی را بعد از عبارت «طبیعی‌تر کن» بفرست؛ مثلاً:\n«این جمله را حرفه‌ای‌تر کن: I want to talk to you about the problem.»\nمن هم غلط‌ها را می‌گیرم و هم پیشنهادِ لحنِ رسمی‌تر می‌دهم.",link:{href:"/writing-templates",label:"الگوهای نوشتاری رسمی ✉️"},chips:["🪄 تصحیح نوشته","✉️ الگوهای نوشتاری","🧱 هم‌نشینی‌ها"],ctx:null};let n=(0,eL.E)(t),l=/رسمی|حرفه|professional|formal/i.test(e),a=t.toLowerCase(),i=[];l&&(/\bi want\b/i.test(a)&&i.push("I want → I would like / I am writing to"),/\bcan you\b/i.test(a)&&i.push("Can you → Could you please"),/\bthanks\b/i.test(a)&&i.push("Thanks → Thank you / Kind regards"),/\bget\b/i.test(a)&&i.push("get → receive / obtain (در نوشتار رسمی)"),/\bi think\b/i.test(a)&&i.push("I think → In my view / It seems to me")),/\bvery (good|important|big|bad)\b/i.test(a)&&i.push("very + صفت عمومی → صفت دقیق‌تر: excellent / essential / significant / severe"),/\b(but|because|so)\b/i.test(a)&&t.split(/\s+/).length>12&&i.push("برای پیوند بهتر در متن بلند: however / therefore / as a result");let r=[`✍️ نسخهٔ پاک‌سازی‌شده (${(0,m.f)(n.score)} از ۱۰۰):`,n.corrected,n.issues.length?`
🔧 نکته‌های تصحیح‌شده:
${n.issues.slice(0,3).map((e,t)=>`${(0,m.f)(t+1)}) ${e.wrong?`❌ ${e.wrong} → ✅ ${e.right}`:`⚠️ ${e.wrong}`} — ${e.note}`).join("\n")}`:"\n✅ غلط گرامری واضحی نداشت."];return i.length&&r.push(`
💎 پیشنهادِ لحن${l?"ٔ رسمی":""}:
${i.map(e=>`• ${e}`).join("\n")}`),r.push(`
💡 نکته: همیشه برای تنوع، هم‌نشینی مناسب و کلمات دقیق‌تر را از صفحهٔ هم‌نشینی‌ها انتخاب کن.`),{text:r.join("\n"),speakEn:n.corrected,link:{href:"/collocations",label:"هم‌نشینی‌های طبیعی 🧱"},chips:["🪄 تصحیح نوشته","✉️ الگوهای نوشتاری","📖 متن‌های خواندنی"],ctx:null}}(e)??function(e){if(!nR.test(e))return null;let t=e_.I.filter(e=>4===e.band);if(!t.length)return null;let n=t[(7*Math.floor(Date.now()/864e5)+e.length)%t.length];return{text:`🎓 واژهٔ پیشرفتهٔ امروز (باند ۴ • C1/C2):
${n.en}  ${n.ph}
معنی: ${n.fa}
مثال: ${n.exEn}

💡 این کلمه را در یک جمله دربارهٔ زندگی خودت به کار ببر و در تصحیح‌گر بنویس تا قفل شود.`,speakEn:n.exEn,link:{href:"/core-words",label:"باند ۴: ۱۰۰ واژهٔ قدرت 💎"},chips:["🪄 تصحیح نوشته","🎓 واژگان آکادمیک","🕳️ تمرین جای خالی"],ctx:null}}(e)}(e,t)??function(e){if(!n5.test(e))return null;let t=function(e){let t=` ${e.replace(/[\u200c\u200e\u200f]/g," ")} `;for(let e of[/(?:چطور|چجوری|چگونه|چطوری)\s*(?:بگم|بگویم|بنویسم|بگیم|بگید)/g,/(?:به|در)\s*انگلیسی/g,/انگلیسی(?:ش|اش)?/g,/\bhow\s+(?:do|can|should|would)\s+(?:i|you|we)\s+say\b/gi,/\bin\s+english\b/gi,/چی\s*(?:ه|ست|میشه|می‌شه)|چطوره?/g,/(?:ترجمه(?:ٔ|ه)?|معنی|یعنی)\s*(?:کن|کنید|کنم)?/g,/\b(?:please|لطفا|لطفاً)\b/g,/(?:^|\s)(?:که|را|رو)(?=\s|$)/g])t=t.replace(e," ");return t.replace(/[؟?!.,،;:«»"']/g," ").replace(/\s+/g," ").trim().replace(/^(?:که|از|در)\s+/,"")}(e);if(!t)return null;let n=/[آ-ی]/.test(t),l=n?nG(t):[];if(n&&!l.length)return null;let a=n?nK(t):"",i=n0().map(e=>({e,s:function(e,t,n){let l=0,a=0;for(let t of e){if(l+=t.length,n.toks.has(t)){a+=t.length;continue}if(t.length>=4){let e=0;for(let l of n.toks)l.length>=3&&(l.startsWith(t)||t.startsWith(l)||l.includes(t))&&(e=Math.max(e,.75));a+=t.length*e}}let i=l?a/l:0;return t.length>=4&&n.norm.includes(t)&&(i+=.3),i}(l,a,e)})).filter(e=>e.s>=.5).sort((e,t)=>t.s-e.s||e.e.en.length-t.e.en.length).slice(0,3);if(i.length){let e=i[0].e,n=i.map((e,t)=>`${(0,m.f)(t+1)}) ${e.e.en}
   ${e.e.fa}`).join("\n"),l={href:e.href,label:`${e.label} 🔗`};return{text:`🗣️ برای \xab${t}\xbb این جمله‌ها را پیدا کردم:
${n}

💡 ${i.length>1?"نزدیک‌ترین را انتخاب کن؛ ":""}جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.`,speakEn:e.en,link:l,chips:["مثال بده 📚","🗣️ جمله بساز","🔁 تمرین ترجمه"],ctx:{kind:"topic",label:`${t} به انگلیسی`,summary:`🗣️ برای \xab${t}\xbb:
${n}`,examples:i.map(e=>e.e.en),tip:"نزدیک‌ترین جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.",speakEn:e.en,link:l}}}let r=t.toLowerCase().match(/[a-z]+/g)??[],s=r.filter(e=>e.length>1&&!nX.has(e));if(r.length>=2&&s.length>=1&&/(?:ترجمه|معنی)\s*(?:کن|کنید|کنم)|how\s+(?:do|can|should)\s+(?:i|you)\s+say/i.test(e)){let e=n0().map(e=>{let t=0;for(let n of s)e.enToks.has(n)&&t++;return{e,s:t/s.length}}).filter(e=>e.s>=.5).sort((e,t)=>t.s-e.s||e.e.en.length-t.e.en.length).slice(0,3);if(e.length){let n=e[0].e;return{text:`🌐 ترجمهٔ \xab${t}\xbb:
${e.map((e,t)=>`${(0,m.f)(t+1)}) ${e.e.en}
   ${e.e.fa}`).join("\n")}

💡 نزدیک‌ترین جمله را بخوان و کلمه‌های تازه‌اش را در دیکشنری ببین.`,speakEn:n.en,link:{href:n.href,label:`${n.label} 🔗`},chips:["🔁 تمرین ترجمه","📖 دیکشنری تصویری","🗣️ «ممنون» به انگلیسی چی میشه؟"],ctx:null}}}let o=[];for(let e of l){let t=null;for(let n of n2()){let l=nK(n.fa);l&&(l===e||l.split(" ").includes(e))&&(!t||l.length<t.n)&&(t={en:n.en,fa:n.fa,n:l.length})}t&&!o.some(e=>e.en===t.en)&&o.push({en:t.en,fa:t.fa})}return o.length?{text:`🗣️ جملهٔ دقیق \xab${t}\xbb را در مجموعه پیدا نکردم، اما این کلمه‌ها را دارم:
${o.map(e=>`• ${e.fa} → ${e.en}`).join("\n")}

با همین کلمه‌ها جمله بساز؛ اگر جملهٔ کامل‌تری خواستی، در صفحهٔ تمرین ترجمه جست‌وجو کن.`,speakEn:o.map(e=>e.en).join(", "),link:{href:"/translate",label:"تمرین ترجمه 🔁"},chips:["📖 دیکشنری تصویری","🔁 تمرین ترجمه","🗣️ «ممنون» به انگلیسی چی میشه؟"],ctx:null}:null}(e)??function(e){let t,n;if(!ll.test(e))return null;let l=(n=(t=e.search(/[:：]/))>=0?e.slice(t+1):e,t<0&&(n=n.replace(/(?:لطفا|لطفاً)?\s*(?:تصحیح|ویرایش|غلط.?یابی|غلط.?گیری)\s*(?:کن|کنید|کنم)?/g," ").replace(/چک\s*(?:کن|کنید)/g," ").replace(/(?:این|یه)\s*(?:متن|نوشته|پاراگراف)\s*(?:را|رو)?/g," ").replace(/متنم\s*را|نوشته.?ام\s*را/g," ").replace(/متن زیر|grammar check|check (?:my|this) (?:text|writing|english)/gi," ")),n.replace(/[«»"]/g," ").replace(/^(?:که|را|رو)\s+/,"").trim());if((l.match(/[A-Za-z][A-Za-z'-]*/g)??[]).length<3)return{text:"🪄 آماده‌ام نوشته‌ات را تصحیح کنم! متن انگلیسی را بعد از دونقطه بنویس؛ مثلاً:\n«این متن را تصحیح کن: I am agree with you and I have 20 years old.»\nیا در صفحهٔ تصحیح‌گر، متن بلندت را پیست کن تا امتیاز، همهٔ نکته‌ها و نسخهٔ اصلاح‌شده را ببینی.",link:{href:"/writing-check",label:"تصحیح‌گر هوشمند نوشته 🪄"},chips:["✍️ تمرین نوشتن","🚫 اشتباه‌های رایج","🧠 مرجع گرامر"],ctx:null};let a=(0,eL.E)(l),i=a.issues.slice(0,4),r=i.map((e,t)=>`${(0,m.f)(t+1)}) ${e.right?`❌ ${e.wrong} → ✅ ${e.right}`:`⚠️ ${e.wrong}`}
   ${e.note}`),s=a.issues.length>i.length?`
… و ${(0,m.f)(a.issues.length-i.length)} نکتهٔ دیگر در صفحهٔ تصحیح‌گر.`:"",o=a.corrected.length>320?a.corrected.slice(0,320)+"…":a.corrected,f=a.issues.length?`🪄 نوشته‌ات را بررسی کردم: امتیاز ${(0,m.f)(a.score)} از ۱۰۰ • ${(0,m.f)(a.issues.length)} نکته`:`🪄 نوشته‌ات را بررسی کردم: امتیاز ${(0,m.f)(a.score)} از ۱۰۰ • غلط واضحی پیدا نکردم! آفرین ✨`;return{text:`${f}

${r.join("\n")}${s}

✅ نسخهٔ اصلاح‌شده:
${o}

💡 برای دیدن همهٔ نکته‌ها، کپی و شنیدن نسخهٔ درست، صفحهٔ تصحیح‌گر را باز کن.`,speakEn:a.corrected.slice(0,400),link:{href:"/writing-check",label:"تصحیح‌گر هوشمند نوشته 🪄"},chips:["✍️ تمرین نوشتن","🚫 اشتباه‌های رایج","🔁 تمرین ترجمه"],ctx:null}}(e)??function(e){if(!li.test(e))return null;let t=0,n=0,l=0,i=0,r=0,s=0;try{let e=JSON.parse(localStorage.getItem("lf_leitner")||"{}");s=Object.keys(e).length;let o=Date.now();a.f.forEach(n=>n.units.forEach(a=>a.vocab.forEach(a=>{l++;let i=e[`${n.slug}:${a.en}`];(!i||o>=(i.next??0))&&t++,i&&0===i.box&&r++}))),f.D.forEach(t=>t.words.forEach(l=>{i++;let a=e[`pack:${t.id}:${l.en}`];(!a||o>=(a.next??0))&&n++,a&&0===a.box&&r++}))}catch{}let o=null;try{let e=JSON.parse(localStorage.getItem("lf_learner_profile")||"{}");for(let[t,n]of Object.entries(e.skills??{})){let e=n.total??0;if(e<3)continue;let l=Math.round((n.correct??0)/e*100);(!o||l<o.pct)&&(o={key:t,pct:l,total:e})}}catch{}let h=l+i,u=[`📅 برنامهٔ مرور امروز (۱۰ دقیقه):`,`🃏 کارت‌های آمادهٔ مرور: ${(0,m.f)(t)} از کتاب‌ها + ${(0,m.f)(n)} از بسته‌های موضوعی (از مجموع ${(0,m.f)(h)} کارت)`,0===s?"✨ هنوز هیچ کارتی مرور نکرده‌ای؛ امروز با ۱۰ کارت اول شروع کن تا موتور لایتنر راه بیفتد.":`📦 ${(0,m.f)(r)} کارت در جعبهٔ ۰ = یادت رفته؛ آن‌ها را اول مرور کن.`];if(o){let e=la[o.key]??o.key;u.push(`🎯 ضعیف‌ترین مهارت ثبت‌شده: ${e} (${(0,m.f)(o.pct)}٪ در ${(0,m.f)(o.total)} سؤال)`),u.push(`
قدم‌ها:`),u.push("۱) ۳ دقیقه فلش‌کارت: دکمهٔ «فقط سررسیده‌ها» را بزن؛ هر کارت درست = یک جعبه بالاتر."),u.push(`۲) ۴ دقیقه: ۵ سؤال از \xab${e}\xbb بزن تا همان ضعف کوچک‌تر شود.`),u.push("۳) ۳ دقیقه: یک دیکته یا ترجمهٔ کوتاه + یک نکتهٔ تازه.")}else u.push(`🎯 هنوز آزمونی ثبت نشده تا ضعیف‌ترین مهارتت را بشناسم.`),u.push(`
قدم‌ها:`),u.push("۱) ۳ دقیقه فلش‌کارت: دکمهٔ «فقط سررسیده‌ها» را بزن."),u.push("۲) ۴ دقیقه: «آزمون تطبیقی» ۵ سؤالی بده تا پروفایلت ساخته شود."),u.push("۳) ۳ دقیقه: یک دیکتهٔ کوتاه از صفحهٔ دیکته.");return{text:u.join("\n"),link:{href:"/flashcards",label:"شروع مرور کارت‌ها 🃏"},chips:["آزمون تطبیقی 🎯","📅 برنامه امروز","💡 یه نکته بگو"],ctx:null}}(e)??function(e){let t,n,l;if(!lt.test(e))return null;let a=(t=e.match(/[A-Za-z][A-Za-z'’-]*(?:[ \t,;:]+[A-Za-z][A-Za-z'’-]*)*[.!?]?/g))?t.map(e=>e.trim()).sort((e,t)=>t.split(/\s+/).length-e.split(/\s+/).length)[0]??"":"";if(!a||a.split(/\s+/).length<2)return null;let i=a.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)??[];if(!i.length)return null;let r=[],s=[];for(let e of i){let t=function(e){if(n8[e])return n8[e];if(le[e])return le[e];let t=v.B.find(t=>t.b===e);if(t)return t.fa;let n=n2(),l=n.find(t=>t.en.toLowerCase()===e);if(l)return l.fa;let a=v.B.find(t=>t.p.split("/").includes(e)||t.pp===e);if(a)return`${e===a.pp?"قسمت سوم":"گذشته"}ٔ ${a.b} = ${a.fa}`;for(let t of[e.replace(/ies$/,"y"),e.replace(/es$/,""),e.replace(/s$/,""),e.replace(/ed$/,""),e.replace(/ed$/,"e"),e.replace(/ing$/,""),e.replace(/ing$/,"e"),e.replace(/ing$/,"e").replace(/(.)\1$/,"$1")]){if(t.length<2||t===e)continue;let l=n.find(e=>e.en.toLowerCase()===t);if(l)return`${l.fa} (شکل تغییریافتهٔ ${t})`}return null}(e);t?r.push(`• ${e} → ${t}`):s.push(e)}let o=[];i.some(e=>n3.has(e))&&o.push("فعل to be (am/is/are/was/were) → برای توصیف، هویت، سن و مکان."),i.some(e=>n4.has(e))&&o.push("فعل کمکی do/does/did → برای سوال، منفی یا تأکید؛ بعد از آن فعل ساده می‌آید."),i.some(e=>n6.has(e))&&o.push("فعل وجهی (will/can/should/must...) → بعد از آن فعل ساده می‌آید، نه to."),i.some(e=>/ing$/.test(e)&&e.length>4)&&o.push("شکل ing → حال استمراری (بعد از am/is/are) یا اسم/صفت."),i.some(e=>/ed$/.test(e)&&e.length>3)&&o.push("شکل ed → گذشتهٔ ساده یا قسمت سوم فعل."),i.some(e=>e.endsWith("n't")||"not"===e)&&o.push("نشانهٔ منفی‌سازی: not / n't."),n9.has(i[0]??"")&&o.push(`کلمهٔ پرسشی ${i[0]} در ابتدای جمله → سوال Wh؛ بعد از آن فعل کمکی + فاعل + فعل اصلی.`);let f=(n=a.trim().endsWith("?"),l=i.some(e=>"not"===e||e.endsWith("n't")),n?n9.has(i[0]??"")?"سوال با کلمهٔ پرسشی (Wh-question)":"سوال بله/خیر":l?"جملهٔ منفی":i[0]&&!n7.has(i[0])&&["open","close","sit","stand","go","come","take","give","put","listen","read","write","turn","stop","wait","look","help","call","tell","show","bring"].includes(i[0])?"امر (Imperative)":"جملهٔ خبری"),h=function(e){let t=e.some(e=>/ing$/.test(e)&&e.length>4),n=e.some(e=>/ed$/.test(e)&&e.length>3),l=e.some(e=>v.B.some(t=>t.pp===e));return e.includes("will")||e.includes("'ll")?"آیندهٔ ساده (will + فعل ساده)":e.includes("would")?"شرطی / آینده در گذشته (would + فعل ساده)":e.includes("had")&&(l||n)?"گذشتهٔ کامل (had + قسمت سوم)":(e.includes("have")||e.includes("has"))&&(l||n)?"حال کامل (have/has + قسمت سوم)":(e.includes("was")||e.includes("were"))&&t?"گذشتهٔ استمراری (was/were + ing)":(e.includes("am")||e.includes("is")||e.includes("are"))&&t?"حال استمراری (am/is/are + ing)":e.includes("did")?"گذشتهٔ ساده با did (سوال یا منفی)":e.includes("was")||e.includes("were")?"گذشتهٔ ساده (فعل to be)":e.includes("am")||e.includes("is")||e.includes("are")?"حال ساده (فعل to be)":e.includes("do")||e.includes("does")?"حال ساده با do/does (سوال یا منفی)":n?"گذشتهٔ ساده (فعل + ed)":e.some(e=>/s$/.test(e)&&e.length>3&&"is"!==e&&"was"!==e)?"حال ساده (سوم شخص مفرد با s)":"حال ساده یا امر"}(i),u=a.split(/\s+/).filter(Boolean).length,b=`🔬 \xab${a}\xbb
📏 ${(0,m.f)(u)} کلمه • نوع: ${f} • زمان حدسی: ${h}

🧩 کلمه‌به‌کلمه:
${r.join("\n")||"—"}${s.length?`
❓ ناشناس: ${s.join("، ")}`:""}${o.length?`

🔎 نشانه‌های گرامری:
${o.map(e=>`• ${e}`).join("\n")}`:""}`,c={href:"/sentence-builders",label:"الگوهای جمله‌سازی 🏗️"};return{text:`${b}

💡 حالا همین جمله را با فاعل خودت بازنویسی کن (مثلاً I / My friend) و بلند بگو.`,speakEn:a,link:c,chips:["مثال بده 📚","🗣️ جمله بساز","🏗️ ساختار جمله"],ctx:{kind:"topic",label:`ساختار ${a}`,summary:b,examples:[a],tip:"همان الگو را با فاعل خودت (I / My friend) بازنویسی کن.",speakEn:a,link:c}}}(e)??function(e,t){if(/آزمون آزمایشی|آزمون سطح.?بندی|mock exam/i.test(e)){let e=t.cefr??"A1",n=nT.j.some(t=>t.id===e)?e:"A1";return{text:`📋 آزمون آزمایشی ۲۰ سوالی (واژگان، گرامر، درک مطلب) در شش سطح A1–C2 آمده است.
🎯 با سطح ثبت‌شدهٔ تو (${n}) شروع کن؛ نمرهٔ بالای ۶۰٪ یعنی آمادهٔ گام بعدی هستی.
💡 پیشنهاد: هر دو هفته یک بار امتحان بده تا پیشرفتت را ببینی.`,link:{href:"/mock-exam",label:"شروع آزمون آزمایشی 📋"},chips:["🎯 تعیین سطح","🧭 من کجای مسیرم؟","📅 مرور امروز"],ctx:null}}if(/(?:تمرین|آموزش) صحبت|تشخیص گفتار|بلند بگم|تلفظم را بسنج/i.test(e))return{text:`🎤 در صفحهٔ صحبت، ${(0,m.f)(eS.f.speakingSentences)} جمله از کتاب‌ها و واژه‌نامه آماده است:
۱) جمله را گوش بده و بلند تکرار کن.
۲) میکروفون را روشن کن و همان جمله را بگو.
۳) کلمه‌به‌کلمه می‌بینی کجا درست، کجا اشتباه یا جاافتاده است.
💡 اگر میکروفون در دسترس نباشد، همان جمله‌ها را در صفحهٔ دیکته تمرین کن.`,link:{href:"/speaking",label:"رفتن به تمرین صحبت 🎤"},chips:["🎧 دیکته","🔊 تلفظ","📅 مرور امروز"],ctx:null};if(!lr.test(e))return null;let n=0;try{let e=JSON.parse(localStorage.getItem("lf_core_known")||"[]");Array.isArray(e)&&(n=e.length)}catch{}let l=Object.keys(t.done??{}).length,a=Math.floor(Date.now()/864e5),i=es.u.length?es.u[a%es.u.length]:null,r=[`🚀 نقشهٔ \xabاز صفر تا صد\xbb مخصوص تو:`,`📊 وضعیت فعلی: ${(0,m.f)(n)} از ${(0,m.f)(e_.I.length)} واژهٔ طلایی بلدی • ${(0,m.f)(l)} از ${(0,m.f)(eS.f.lessons)} درس خوانده‌ای• سطح: ${t.cefr||"تعیین‌نشده"}`,"",`🟢 ایستگاه ۱ (هفتهٔ ۱–۲) • الفبا، صداها و ۱۰۰ واژهٔ پایه`,"• روزانه ۱۰ واژه از باند ۱ «واژه‌های طلایی» + فونیکس و تلفظ.","• هدف: بتوانی خودت را معرفی کنی، بپرسی و جواب ساده بدهی.","",`🔵 ایستگاه ۲ (هفتهٔ ۳–۸) • زندگی روزمره و جمله‌سازی`,"• باند ۲ و ۳ واژه‌ها + درس‌های A1/A2 + دیکته و ترجمه.","• هدف: برنامهٔ روز، خرید، رستوران و مکالمهٔ کوتاه بدون ترجمهٔ ذهنی.","",`🟣 ایستگاه ۳ (ماه ۳–۶) • گرامر، شنیدن و صحبت`,"• ۱۲ زمان، الگوی جمله، درک مطلب شنیداری و تمرین صحبت با میکروفون.","• هدف: روایت گذشته، توضیح نظر و شرکت در جلسهٔ ساده.","",`🟠 ایستگاه ۴ (ماه ۷ به بعد) • روانی و حرفه‌ای شدن`,"• آزمون آزمایشی CEFR تا C2، باند ۴ واژه‌های قدرت، تصحیح‌گر نوشته و متن‌های B2–C2.","• هدف: نوشتن ایمیل، بحث دربارهٔ موضوعات روز و آمادگی آزمون.","","⏱️ فرمول روزانهٔ ۱۵ دقیقه: ۵ واژهٔ تازه + ۵ دقیقه گوش دادن + ۱ جملهٔ نوشته‌شده + تیک مأموریت روزانه."];return i&&r.push(`
💡 نکتهٔ امروز (${i.cat}): ${i.t} — ${i.d}`),{text:r.join("\n"),link:{href:"/core-words",label:"شروع با واژه‌های طلایی 💎"},chips:["🎯 تعیین سطح","🗓️ مأموریت روزانه","📋 آزمون آزمایشی"],ctx:null}}(e,t)??function(e,t){if(!ln.test(e))return null;let n=Object.keys(t.done??{}).length,l=eS.f.lessons?Math.round(n/eS.f.lessons*100):0,a=ed(t.done??{},t.cefr),i=t.cefr||"هنوز تعیین نشده",r=[`۱) همین حالا درس \xab${a.titleFa}\xbb از \xab${a.bookFa}\xbb را باز کن و ۱۰ دقیقه تدریس قدم‌به‌قدم را ببین.`,n<5?"۲) پنج واژهٔ درس را با فلش‌کارت حفظ کن و هر کدام را سه بار بلند بگو.":"۲) واژه‌های درس امروز را با فلش‌کارت مرور کن و جمله‌ای با هر کدام بساز.","۳) آخر شب پنج سوال از همان درس بده تا در حافظه‌ات قفل شود."];return{text:`🧭 موقعیت تو در مسیر:
🎯 سطح: ${i} • ✅ ${(0,m.f)(n)} درس از ${(0,m.f)(eS.f.lessons)} (${(0,m.f)(l)}٪)
📚 قدم بعدی: \xab${a.titleFa}\xbb — ${a.bookFa}${a.review?" (مرور)":""}
${r.join("\n")}${!t.cefr&&0===n?"\n\n💡 اگر سطحت را نمی‌دانی، اول ۳ دقیقه تعیین سطح بده تا مسیر دقیقاً از ایستگاه خودت شروع شود.":""}`,link:{href:`/learn/${100*a.level+a.pos}`,label:`رفتن به درس \xab${a.titleFa}\xbb 📖`},chips:["🎯 تعیین سطح","📅 برنامه امروز","از من آزمون بگیر 📝"],ctx:null}}(e,t)}(p,t);if(nO&&!(/پیدا نکردم/.test(nO.text)&&/بگم|بگویم|چی.?می.?شه|چی بگم/.test(p)))return nO;if((!nO||/پیدا نکردم/.test(nO.text))&&/بگم|بگویم|بگیم|بگه|چی.?می.?شه|چی بگم|انگلیسی/.test(p)){let e=function(e){let t=[...s.H,...ei.K,...er.W],n=e.replace(/[\u0600-\u06FF\u200c]+/g,e=>e).replace(/(?:چطور|چگونه|چجوری|چه جوری|چطوری)\s*(?:بگم|بگویم|بگیم|بگه|می.?شه|بگو)?/g," ").replace(/به\s*انگلیسی/g," ").replace(/[؟?]/g," ").trim();for(let[t,n]of lF)if(t.test(e)){let t=e.replace(/(?:چطور|چگونه|چجوری|چه جوری|چطوری)\s*(?:بگم|بگویم|بگیم|بگه|بگو|بنویسم)?/g," ").replace(/(?:به|در)\s*انگلیسی(?:ش|اش)?/g," ").replace(/چی\s*(?:می.?شه|می‌شه|ه|ست)|چطوره?/g," ").replace(/(?:ترجمه|معنی|یعنی)\s*(?:کن|کنید|کنم)?/g," ").replace(/[؟?!.,،;:«»"']/g," ").replace(/\s+/g," ").trim()||e.trim();return{text:`🗣️ برای \xab${t}\xbb این جمله‌ها را بگو:
${n}

💡 لحن مؤدبانه: با Could you… / Would you mind… درخواستت نرم‌تر می‌شود.`,speakEn:n.split("/")[0].trim(),link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]}}let l=n.split(/\s+/).filter(e=>e.length>1),a=null,i=0;for(let e of t){let t=0;for(let n of l)e.fa.includes(n)&&(t+=n.length);t>i&&(i=t,a=e)}if(a&&i>=3)return{text:`🗣️ برای این معنی این جمله را به کار ببر:
${a.emoji} ${a.en}
${a.fa}

📂 دسته: ${a.cat}`,speakEn:a.en,link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]};let r=eE(e);return r?{text:`🗣️ کلمهٔ \xab${r.fa}\xbb = ${r.en} ${r.emoji??""}
مثال: ${r.exEn}
${r.exFa}

برای جملهٔ کامل‌تر، صفحهٔ جمله‌های کاربردی را ببین یا بگو \xabچطور بگم …\xbb.`,speakEn:r.en,link:{href:lm(r).href,label:lm(r).label},chips:["🗣️ جمله‌های کاربردی","📖 دیکشنری تصویری","از من آزمون بگیر 📝"]}:null}(p);if(e)return l$(e,d)}if(nO)return nO;if(/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(p))return l$({text:`👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,link:{href:"/parents",label:"راهنمای کامل والدین 👪"},chips:["👶 نکته‌های کودکان","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},d);if(/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(p))return l$({text:`🗣️ کتابچهٔ جمله‌های کاربردی: ${s.H.length+ei.K.length+er.W.length} جملهٔ ضروری در ${s.Y.length+ei.e.length+er.I.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},d);if(/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(p)&&!/والدین|والد|کودک|بچه|فرزند/.test(p)){let e,t=h.j.reduce((e,t)=>e+t.lines.length,0),n=0;return a.f.forEach(e=>e.units.forEach(e=>{n+=e.questions.length})),l$({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${(e=f.r.length,a.f.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length})),e)} واژه)
📚 ${lk()} درس و داستان • ${n} تست
🧠 گرامر: ${lk()} درس کتاب + ${eo.q.length} برگهٔ تکمیلی + ${y.V.length} زمان با فرمول و مثال
🧩 ${g.x.length} فعل عبارتی + ${o.J.length} اصطلاح • 🔀 ${eS.f.confusingPairs} جفت کلمهٔ گیج‌کننده
🚫 ${E.g.length} اشتباه رایج • 📕 ${v.B.length} فعل بی‌قاعده
🧱 ${k.T.length} هم‌نشینی • 📍 ${w.W.length} حرف اضافه • 🔗 ${$.o.length} کلمهٔ ربط • 🧩 ${j.v.length} الگوی فعل
🏗️ ${F.z.length} الگوی جمله • 🧬 ${I.D.length} پیشوند/پسوند/ریشه
🔤 ${C.y.length} قاعدهٔ املا • 🎧 ${z.m.length} جفت صدا • ✉️ ${M.q.length} قالب نوشتاری • 📖 ${S.I.length} متن خواندنی (${eS.f.readingQuestions} سؤال)
🗣️ ${s.H.length+ei.K.length+er.W.length} جملهٔ کاربردی • ${t} جملهٔ موقعیتی در ${h.j.length} موقعیت
✍️ ${u.i.length} موضوع نوشتن • 💡 ${es.u.length} نکتهٔ یکتای یادگیری در ${es.t.length} دسته
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه
🗣️ \xabچطور بگم …؟\xbb: ترجمهٔ فارسی ← انگلیسی با جست‌وجو در ${eS.f.translateSentences} جملهٔ آماده
🔬 کالبدشکافی جمله: معنی کلمه‌به‌کلمه + نوع جمله + زمان حدسی
🧭 \xabمن کجای مسیرم؟\xbb: موقعیت دقیق تو + قدم بعدی + سه کار مشخص
🪄 \xabاین متن را تصحیح کن: …\xbb: ${(0,m.f)(eL.f)} قاعده برای گرامر، حرف اضافه، املا و نقطه‌گذاری + نسخهٔ درست
📅 \xabمرور امروز\xbb: کارت‌های سررسیده + ضعیف‌ترین مهارت + برنامهٔ ۱۰ دقیقه‌ای
🚀 \xabاز صفر شروع کن\xbb: نقشهٔ ۴ ایستگاهه از الفبا تا روانی + وضعیت فعلی تو
💎 ${(0,m.f)(eS.f.coreWords)} واژهٔ طلایی در ۶ باند • 🎤 صحبت با تشخیص گفتار (${(0,m.f)(eS.f.speakingSentences)} جمله) • 🎧 درک مطلب شنیداری • 📋 آزمون آزمایشی ${(0,m.f)(eS.f.examLevels)} سطحی CEFR

📱 راهنمای سریع اپ: \xabاز صفر شروع کن\xbb → beginner • \xabمسیر صفر تا صد\xbb → journey • \xabبرنامه امروز\xbb → برنامهٔ روز • \xabاز من آزمون بگیر\xbb → آزمون • \xabتدریس قدم‌به‌قدم\xbb → درس تعاملی • \xabنقش‌بازی\xbb → تمرین مکالمه • \xabرنگ‌آمیزی\xbb → تصاویر تعاملی • \xabویدیوی آموزشی\xbb → کارتون‌های درسی

فقط بپرس! مثلاً: \xabمعنی get over\xbb، \xabفرق affect و effect\xbb، \xabحال کامل استمراری\xbb، \xabگذشتهٔ go\xbb، \xabترکیب‌های make\xbb، \xabحرف اضافهٔ depend\xbb، \xabفرق however و but\xbb، \xabبعد از enjoy چی میاد؟\xbb، \xabشرطی نوع سوم\xbb، \xabپسوند -ness\xbb، \xabاملای because\xbb، \xabفرق v و w\xbb، \xabقالب ایمیل رسمی\xbb، \xabمتن A2 بخوان\xbb، \xabبرنامه ۲۰ دقیقه برای مکالمه\xbb، \xabقبض آب را چطور بگم؟\xbb، \xabاین جمله را تحلیل کن: I have a red car.\xbb، \xabمن کجای مسیرم؟\xbb، \xabاین متن را تصحیح کن: I am agree with you.\xbb، \xabمرور امروز\xbb، \xabاز صفر شروع کن\xbb، \xabآزمون آزمایشی\xbb، \xabگزارش پیشرفتم\xbb، \xabچرا اشتباه کردم: I have 20 years old.\xbb، \xabبرنامه هفتگی ۳۰ دقیقه بساز\xbb، \xabاین جمله را حرفه‌ای‌تر کن: I want to talk to you.\xbb، \xabیک واژه پیشرفته یادم بده\xbb، \xabدفتر اشتباهاتم را مرور کن\xbb، \xabمجهول‌سازی تمرین کن\xbb، \xabچالش واژهٔ امروز\xbb، \xabتکیهٔ education\xbb، \xabعذرخواهی مؤدبانه\xbb، \xabsmall talk\xbb، \xabفرق however و but\xbb، \xabمرور لایتنر\xbb، \xabمکالمه آزاد\xbb، \xabهجی بگیر\xbb، \xabتمرین جای خالی\xbb، \xabتمرین ترجمه\xbb`,link:{href:"/journey",label:"مسیر کامل صفر تا صد 🧭"},chips:["🧩 فعل عبارتی","🔀 فرق کلمات","🕰️ ۱۲ زمان","💡 یه نکته بگو"]},d)}if(/\b(?:in|on|at)\b.*\b(?:in|on|at)\b/i.test(p)&&/فرق|تفاوت|زمان|مکان|difference/i.test(p)||/^in[\s,،/]+on[\s,،/]+at/i.test(p.trim()))return l$({text:`📍 قاعدهٔ سریع in / on / at:

🕰️ زمان:
• in — ماه، فصل، سال، بخش بزرگِ روز (in July, in 2024, in the morning)
• on — روز، تاریخ، مناسبتِ دارای day (on Monday, on June 5, on my birthday)
• at — ساعت دقیق، شب، تعطیلات بدون day (at 7:30, at night, at Christmas)

📍 مکان:
• in — داخل فضای بسته، شهر و کشور (in the room, in Tehran)
• on — روی سطح یا خیابان (on the table, on Main Street)
• at — نقطهٔ دقیق (at the door, at the bus stop)

💡 \xabصبحِ دوشنبه\xbb می‌شود on Monday morning، چون day مشخص است.`,speakEn:"in July, on Monday, at 7:30",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},d);let nV=(0,F.o)(p);if(nV){let e;return e={kind:"topic",label:`ساختار جمله: ${nV.fa}`,summary:`🏗️ ${nV.fa}
فرمول: ${nV.formula}`,examples:[`${nV.exEn}
${nV.exFa}`],tip:nV.tip,speakEn:nV.exEn,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}},lg({text:`🏗️ ${nV.fa} (${nV.level}) — ${nV.cat}
فرمول: ${nV.formula}

✅ ${nV.exEn}
${nV.exFa}${nV.wrongEn?`
❌ ${nV.wrongEn}`:""}

💡 ${nV.tip}`,speakEn:nV.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/ساختار جمله|ترتیب کلمات|الگوی جمله|جمله.?سازی|sentence (?:structure|pattern)|word order/i.test(p)){let e=F.b.map(e=>`${e} (${F.z.filter(t=>t.cat===e).length})`).join(" • "),t=lw(F.z,5);return l$({text:`🏗️ ${F.z.length} الگوی جمله از A1 تا C1:
${e}

چند نمونه:
${t.map(e=>`• ${e.fa}: ${e.exEn}`).join("\n")}

بپرس: \xabشرطی نوع سوم\xbb، \xabمجهول حال ساده\xbb، \xabترتیب چند صفت\xbb یا \xabسؤال غیرمستقیم\xbb.`,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"},chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},{kind:"topic",label:"ساختار جمله",summary:`🏗️ ${F.z.length} الگوی جمله از A1 تا C1`,examples:F.z.slice(0,3).map(e=>`${e.exEn}
${e.exFa}`),link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}})}let nY=(0,I.c)(p);if(nY){let e;return e={kind:"topic",label:`${nY.kind} ${nY.en}`,summary:`🧬 ${nY.en} (${nY.kind}) = ${nY.fa}
${nY.base} + ${nY.en} → ${nY.derived} = ${nY.derivedFa}`,examples:[`${nY.exEn}
${nY.exFa}`],tip:nY.note,speakEn:nY.derived,link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"}},lg({text:`🧬 ${nY.en} (${nY.kind}) = ${nY.fa}
${nY.base} + ${nY.en} → ${nY.derived} = ${nY.derivedFa}

${nY.exEn}
${nY.exFa}${nY.note?`

💡 ${nY.note}`:""}`,speakEn:nY.derived,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/پیشوند|پسوند|ریشه.?شناسی|ساخت واژه|word formation|prefix|suffix|affix/i.test(p)){let e=I.x.filter(e=>"همه"!==e).map(e=>`${e} (${I.D.filter(t=>t.kind===e).length})`).join(" • "),t=lw(I.D,6);return l$({text:`🧬 ${I.D.length} پیشوند، پسوند و ریشه:
${e}

چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa} (${e.base} → ${e.derived})`).join("\n")}

بپرس: \xabمعنی un-\xbb، \xabپسوند -ness\xbb یا \xabریشهٔ port\xbb.`,link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"},chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},{kind:"topic",label:"ساخت واژه",summary:`🧬 ${I.D.length} پیشوند، پسوند و ریشه`,examples:I.D.slice(0,3).map(e=>`${e.en} = ${e.fa} (${e.base} → ${e.derived})`),link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"}})}let n1=/(?:^|[\s،«»])امل(?:ای|ا|ی|\s|$)|هجی|چگونه نوشته|چطوری نوشته|نوشته می.?شود|غلط املای|اشتباه املای|درست نوشتن|جمع اسم|انگلیسی.*آمریکایی|بریتانیایی.*آمریکایی|spelling|correct spelling/i.test(p),lI=C.y.find(e=>e.wrong&&e.wrong.length>=6&&RegExp(`(^|[^a-z])${e.wrong.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}([^a-z]|$)`,"i").test(p)),lM=/^(?:جمع|plural)\s+[a-z]+/i.test(p.trim())?C.y.find(e=>e.head===(/y\b/i.test(p)?"y → ies":/[xschz]\b/i.test(p)?"plural +es":/f\b/i.test(p)?"f / fe → ves":"plural +s")):void 0,lS=C.y.find(e=>"انگلیسی / آمریکایی"===e.kind&&(p.toLowerCase().includes(e.head.toLowerCase())||p.toLowerCase().includes(e.right.toLowerCase())&&p.toLowerCase().includes(e.wrong.toLowerCase()))),l_=lM??lS??(n1?(0,C.o)(p):lI);if(l_){let e;return e={kind:"topic",label:`املای ${l_.right}`,summary:`🔤 ${l_.right} (درست) ❌ ${l_.wrong}
${l_.fa}: ${l_.rule}`,examples:[l_.exEn],tip:l_.tip,speakEn:l_.exEn,link:{href:"/spelling",label:"همهٔ قواعد املا 🔤"}},lg({text:`🔤 ${l_.head} — ${l_.fa}
✅ درست: ${l_.right}
❌ غلط رایج: ${l_.wrong}

${l_.rule}

${l_.exEn}
${l_.exFa}${l_.tip?`

💡 ${l_.tip}`:""}`,speakEn:l_.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(n1){let e=lw(C.y,6);return l$({text:`🔤 ${C.y.length} قاعده و واژهٔ املایی در ${C.d.length} دسته (${C.d.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.right} ❌ ${e.wrong} — ${e.fa}`).join("\n")}

بپرس: \xabاملای because\xbb، \xabجمع city\xbb، \xabپسوند -able\xbb یا \xabcolour یا color\xbb.`,link:{href:"/spelling",label:"همهٔ قواعد املا 🔤"},chips:["🔤 املا","آزمون املا 📝","🎧 تلفظ مشابه"]},d)}let lA=/تلفظ|فرق|تفاوت|چطوری.*(?:بگم|تلفظ)|چگونه.*(?:بگم|تلفظ)|جفت صدا|minimal pair|pronounce/i.test(p)?(0,z.s)(p):void 0;if(lA){let e;return e={kind:"topic",label:`تلفظ ${lA.a} در برابر ${lA.b}`,summary:`🎧 ${lA.a} در برابر ${lA.b} — ${lA.title}
👄 ${lA.mouth}`,examples:lA.pairs.map(e=>`${e.a} = ${e.aFa}  ↔  ${e.b} = ${e.bFa}`),tip:lA.l1Tip,speakEn:lA.pairs[0]?.a,link:{href:"/minimal-pairs",label:"همهٔ حداقل جفت‌ها 🎧"}},lg({text:`🎧 ${lA.a} در برابر ${lA.b} — ${lA.title}
👄 ${lA.mouth}

${lA.pairs.map(e=>`• ${e.a} (${e.aFa})  ↔  ${e.b} (${e.bFa})`).join("\n")}

⚠️ ${lA.l1Tip}

${lA.sentence}
${lA.sentenceFa}`,speakEn:`${lA.pairs[0]?.a}, ${lA.pairs[0]?.b}`,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/حداقل جفت|جفت.?های? صدا|صداهای? مشابه|تلفظ فارسی.?زبان/i.test(p)){let e=lw(z.m,4);return l$({text:`🎧 ${z.m.length} جفت صدای پراشتباه برای فارسی‌زبانان:
${e.map(e=>`• ${e.a} / ${e.b} — ${e.title}`).join("\n")}

بپرس: \xabفرق v و w\xbb، \xabتلفظ th\xbb، \xabفرق ship و sheep\xbb یا \xabتلفظ p و b\xbb.`,link:{href:"/minimal-pairs",label:"همهٔ حداقل جفت‌ها 🎧"},chips:["🎧 تلفظ مشابه","آزمون تلفظ 📝","🔤 املا"]},d)}let lq=/قالب|الگوی نوشت|الگوی ایمیل|چطور.*(?:ایمیل|نامه|انشا|پاراگراف|رزومه).*نویس|چگونه.*(?:ایمیل|نامه|انشا|رزومه).*نویس|نوشتن (?:ایمیل|نامه|انشا|رزومه|خلاصه)|آیلتس.*(?:انشا|task|نوشت)|انشا.*آیلتس|cover letter|writing template|\bcv\b|رزومه/i.test(p),lL=lq?(0,M.t)(p):void 0;if(lL){let e;return e={kind:"topic",label:`الگوی نوشتاری ${lL.fa}`,summary:`✉️ ${lL.fa} (${lL.title}) — ${lL.when}`,examples:lL.phrases.slice(0,4),tip:lL.checklist[0],speakEn:lL.phrases[0],link:{href:"/writing-templates",label:"همهٔ الگوهای نوشتاری ✉️"}},lg({text:`✉️ ${lL.fa} — ${lL.title} (${lL.level})
🕰️ ${lL.when}

🧱 مراحل:
${lL.structure.map((e,t)=>`${t+1}) ${e}`).join("\n")}

📝 قالب:
${lL.template}

🔑 عبارت‌های کلیدی:
${lL.phrases.slice(0,5).map(e=>`• ${e}`).join("\n")}

✅ ${lL.checklist.join(" | ")}`,speakEn:lL.phrases[0],link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(lq){let e=lw(M.q,6);return l$({text:`✉️ ${M.q.length} قالب آماده در ${M.W.length} دسته (${M.W.join("، ")}):
${e.map(e=>`• ${e.fa} (${e.level}) — ${e.title}`).join("\n")}

بپرس: \xabقالب ایمیل رسمی\xbb، \xabانشای آیلتس opinion\xbb، \xabقالب رزومه\xbb یا \xabچطور نامهٔ شکایت بنویسم؟\xbb.`,link:{href:"/writing-templates",label:"همهٔ الگوهای نوشتاری ✉️"},chips:["✉️ الگوی نوشتاری","آزمون نوشتار 📝","✍️ تصحیح جمله"]},d)}if(/متن|خواندن.*متن|درک مطلب|یک داستان.*سطح|reading passage/i.test(p)){let e=S.c.find(e=>RegExp(`\\b${e}\\b`,"i").test(p)),t=(0,S.J)(p),n=t??lw(S.I.filter(t=>!e||t.level===e),1)[0];if(n&&(t||/بخوان|بده|درجه|سطح|درک مطلب|خواندن|reading/i.test(p)))return function(e,t=!1){let n={kind:"topic",label:`متن ${e.titleFa}`,summary:`📖 ${e.titleFa} (${e.level}): ${e.text.slice(0,220)}…`,examples:e.gloss.map(e=>`${e.en} = ${e.fa}`),tip:e.titleFa,speakEn:e.text,link:{href:"/reading",label:"همهٔ متن‌های خواندنی 📖"}};return lg({text:`📖 ${e.titleFa} (${e.level} • ${e.topic})
${e.title}

${e.text}

🇮🇷 ترجمه:
${e.textFa}

📕 واژه‌های کلیدی:
${e.gloss.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}`,speakEn:e.text,link:n.link,startQuiz:t?e.questions.map(t=>({...t,bookFa:"درک مطلب 📖",unitFa:`${e.level} • ${e.titleFa}`,level:0,pos:0})):void 0,chips:["آزمون درک مطلب 📝","ساده‌تر بگو ✨","مثال بده 📚"]},n)}(n,/سؤال|آزمون|تست/.test(p))}if(/جمله.{0,4}ساز.*(?:با|برای|درباره)|با.*(?:کلمه|واژه|ترکیب|فعل).*جمله/i.test(p)){let e=function(e){let t=e.toLowerCase().replace(/.*(?:با|برای|درباره)\s+/,"").replace(/[؟?!.]/g,"").trim();if(t.length<2)return null;let n=k.T.filter(e=>e.en.toLowerCase().includes(t)||e.fa.includes(t)),l=g.x.filter(e=>e.en.toLowerCase().includes(t)||e.fa.includes(t)),a=$.o.filter(e=>e.word.toLowerCase()===t||e.fa.includes(t)),i=[...n.slice(0,2).map(e=>`🧱 ${e.en} = ${e.fa}
${e.exEn}
${e.exFa}`),...l.slice(0,2).map(e=>`🧩 ${e.en} = ${e.fa}
${e.exEn}`),...a.slice(0,1).map(e=>`🔗 ${e.word} = ${e.fa}
${e.exEn}
${e.exFa}`)];return i.length?l$({text:`✍️ جمله‌هایی با \xab${t}\xbb:

${i.join("\n\n")}

یکی را انتخاب کن، با فاعلِ خودت دوباره بساز! 💪`,speakEn:i[0].split("\n")[1]??t,link:{href:"/sentence-builders",label:"الگوهای جمله 🏗️"},chips:["تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"]},null):null}(p);if(e)return e}if(/^(?:ادامه بده|درس بعدی|بعدی|مرور کن|یه درس بده)$/i.test(p)){let e=ed(t.done??{},t.cefr);return l$({text:`📚 ${/مرور/.test(p)?"مرورِ امروز":"قدم بعدی تو"}: درس \xab${e.titleFa}\xbb از ${e.bookFa}${e.review?" (مرور)":""}.

پس از خواندن، بگو \xabتدریس قدم‌به‌قدم\xbb تا با هم تمرین کنیم یا \xabاز من آزمون بگیر 📝\xbb تا بسنجیم.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.titleFa}\xbb 📖`},chips:["تدریس قدم‌به‌قدم","از من آزمون بگیر 📝","💡 یه نکته بگو"]},d)}let lN=/فرق|تفاوت|difference/i.test(p),lW=(0,x.K)(p);if(lW)return l$({text:`🔀 ${lW.a.w} یا ${lW.b.w}؟

• ${lW.a.w} = ${lW.a.fa}
  ${lW.a.exEn}
  ${lW.a.exFa}
• ${lW.b.w} = ${lW.b.fa}
  ${lW.b.exEn}
  ${lW.b.exFa}

💡 ${lW.tip}`,speakEn:lW.a.exEn,link:{href:"/confusing-words",label:"همهٔ کلمات گیج‌کننده 🔀"},chips:["🔀 فرق کلمات","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},d);if(lN){let e=(0,y.Q)(p);if(e.length>=2){let t=e.map(e=>`${e.emoji} ${e.fa} (${e.en}):
  فرمول: ${e.formula.pos}
  کاربرد: ${e.use[0]}
  کلیدواژه: ${e.keys.slice(0,3).join(" • ")}
  مثال: ${e.examples[0].en}`).join("\n");return l$({text:`⚖️ فرق این دو زمان:
${t}

💡 ساده‌ترین راه تشخیص: به کلیدواژه‌ها و \xabنتیجه یا مدت\xbb نگاه کن.`,speakEn:e[0].examples[0].en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},d)}let t=(0,v.I)(p);if(t){let e=[...new Set([t.b,...t.p.split("/"),...t.pp.split("/")])],n=p.toLowerCase();if(e.filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(n)).length>=2)return l$({text:`📕 ${t.b} – ${t.p} – ${t.pp} (${t.fa})

• شکل اول (${t.b}) برای حال ساده: I ${t.b}…
• شکل دوم (${t.p}) برای گذشتهٔ ساده: I ${t.p}…
• شکل سوم (${t.pp}) برای حال کامل و مجهول: I have ${t.pp}…`,speakEn:`${t.b}. ${t.p}. ${t.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},d)}let n=(p.toLowerCase().match(/[a-z]+/g)??[]).filter(e=>e.length>1);if(n.length>=2){let e=E.g.filter(e=>{let t=`${e.wrong} ${e.right} ${e.fa} ${e.tip}`;return n.every(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(t.toLowerCase()))}).slice(0,2);if(e.length)return l$({text:`⚖️ ${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}
💡 ${e.tip}`).join("\n\n")}`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["🚫 اشتباه رایج","🔀 فرق کلمات","از من آزمون بگیر 📝"]},d)}let l=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return[];let n=[];for(let e of g.x)RegExp(`(^| )${e.en}( |$)`).test(t)&&n.push(e);for(let e of o.J)"فعل عبارتی"===e.kind&&RegExp(`(^| )${e.en.toLowerCase()}( |$)`).test(t)&&n.push({en:e.en,fa:e.fa,exEn:e.exEn,exFa:e.exFa,level:e.level});return n}(p);if(l.length>=2){let e=l.slice(0,3).map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n");return l$({text:`⚖️ فرق این فعل‌های عبارتی:
${e}`,speakEn:l[0].exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},d)}if(1===l.length)return ly(l[0],d)}else{let e=(0,g.m)(p);if(e)return ly(e,d);if(/فعل.?های? عبارتی|افعال عبارتی|phrasal|فعل عبارتی/i.test(p)){let e=(0,g.H)(p);if(e){let t=g.x.filter(t=>t.base===e.base),n=t.slice(0,8);return l$({text:`🧩 فعل‌های عبارتی با \xab${e.base}\xbb (${t.length} مورد):
${n.map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}

در کل ${eS.f.phrasalVerbs} فعل عبارتی داری (شامل ${eS.f.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها).`,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","🔀 فرق کلمات"]},d)}let t=lw(g.x,5);return l$({text:`🧩 ${g.x.length} فعل عبارتی پرکاربرد (به‌علاوهٔ ${eS.f.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

مثلاً بپرس: \xabمعنی get over چیه؟\xbb یا \xabفعل‌های عبارتی با take\xbb.`,link:{href:"/phrasal-verbs",label:"باز کردن فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},d)}if(/معنی|یعنی|چیه|چیست|ترجمه|what does|mean/i.test(p)){let e=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return;let n=o.J.find(e=>"فعل عبارتی"===e.kind&&t.includes(e.en.toLowerCase()));return n?{en:n.en,fa:n.fa,literal:n.literal,exEn:n.exEn,exFa:n.exFa,level:n.level}:void 0}(p);if(e)return l$({text:`🧩 ${e.en} = ${e.fa}${e.literal?`
${e.literal}`:""}

مثال: ${e.exEn}
${e.exFa}`,speakEn:e.en,link:{href:"/idioms",label:"اصطلاح‌ها و فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},d)}if(/۱۲ زمان|12 زمان|زمان.?های? انگلیسی|چند زمان|tenses|زمان.?ها را/.test(p)){let e=y.V.map(e=>`${e.emoji} ${e.fa} (${e.level}) — ${e.formula.pos}`).join("\n");return l$({text:`🕰️ ${y.V.length} زمان انگلیسی با فرمول، مثال و اشتباه رایج:
${e}

با ۴ زمان اول ۸۰٪ مکالمهٔ روزمره را می‌زنی؛ بقیه را کم‌کم اضافه کن.`,link:{href:"/tenses",label:"دیدن ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","📕 افعال بی‌قاعده"]},d)}let t=(0,y.Y)(p);if(t){let e;return e=t.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n"),l$({text:`${t.emoji} ${t.fa} (${t.en}) — سطح ${t.level}
✅ مثبت: ${t.formula.pos}
❌ منفی: ${t.formula.neg}
❓ سؤال: ${t.formula.q}

🎯 کاربرد:
${t.use.map(e=>`• ${e}`).join("\n")}

🔑 کلیدواژه‌ها: ${t.keys.join(" • ")}

مثال‌ها:
${e}

🚫 اشتباه رایج: ${t.mistake}
💡 ${t.tip}`,speakEn:t.examples[0]?.en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},d)}if(/(?:گذشتهٔ?|شکل (?:دوم|سوم)|قسمت (?:دوم|سوم)|صرف|past|v2|v3|بی.?قاعده|irregular)/i.test(p)){let e=(0,v.I)(p);if(e)return l$({text:`📕 ${e.b} – ${e.p} – ${e.pp}
معنی: ${e.fa}
الگو: ${e.pattern}

شکل دوم برای گذشتهٔ ساده (I ${e.p}…) و شکل سوم برای حال کامل و مجهول (I have ${e.pp}…) به کار می‌رود.`,speakEn:`${e.b}. ${e.p}. ${e.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},d);if(/بی.?قاعده|irregular/i.test(p)){let e=lw(v.B,4).map(e=>`• ${e.b} – ${e.p} – ${e.pp} (${e.fa})`).join("\n");return l$({text:`📕 ${v.B.length} فعل بی‌قاعده در ۴ الگو: AAA (هر سه یکی)، ABB (دوم و سوم یکی)، ABC (هر سه متفاوت) و ABA (اول و سوم یکی).
${e}

بپرس: \xabگذشتهٔ go چیه؟\xbb یا \xabشکل سوم eat\xbb.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},d)}}}let lT=(0,k.c)(p);if(lT){let e;return e={kind:"topic",label:`هم‌نشینی ${lT.en}`,summary:`🧱 ${lT.en} = ${lT.fa}`,examples:[`${lT.exEn}
${lT.exFa}`],tip:lT.note,speakEn:lT.en,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"}},lg({text:`🧱 ${lT.en} = ${lT.fa}
${lT.exEn}
${lT.exFa}${lT.note?`

💡 ${lT.note}`:""}`,speakEn:lT.en,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/هم.?نشین|ترکیب.?های?|ترکیب (?:کلمه|واژه)|collocation|کالوکیشن/i.test(p)){let e=(0,k._)(p);if(e){let t=k.T.filter(t=>t.verb===e.verb),n=k.C.find(t=>t.verb===e.verb);return l$({text:`🧱 هم‌نشینی‌های \xab${e.verb}\xbb (${t.length} مورد)${n?` — ${n.fa}`:""}:
${t.slice(0,8).map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}${t.length>8?"\n… و بقیه در صفحهٔ کامل":""}

💡 ${n?.tip??""}`,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},d)}let t=lw(k.T,6);return l$({text:`🧱 ${k.T.length} هم‌نشینی پرکاربرد در ${k.C.length} فعل (make, do, take, have, get…) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

بپرس: \xabترکیب‌های make\xbb یا \xabمعنی make a mistake\xbb.`,link:{href:"/collocations",label:"باز کردن هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},d)}if(/\b(?:since|for)\b.*\b(?:for|since)\b/i.test(p)&&/فرق|تفاوت|difference/i.test(p))return l$({text:`📍 فرق since و for:
• since = \xabازِ فلان وقت\xbb (نقطهٔ شروع): since 2020, since Monday, since I was a child
• for = \xabبه مدتِ…\xbb (طول مدت): for three years, for two hours, for a long time

✅ I have lived here for five years. / I have lived here since 2021.
❌ I have lived here since five years.

💡 امتحان سریع: اگر بتوانی بگویی \xabچقدر طول کشید؟\xbb → for؛ اگر \xabاز کی؟\xbb → since.`,speakEn:"for five years, since 2021",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},d);let lB=(0,w.f)(p);if(lB){let e;return e={kind:"topic",label:`حرف اضافه ${lB.head}`,summary:`📍 ${lB.head} = ${lB.fa}`,examples:[lB.exEn],tip:lB.tip,speakEn:lB.exEn,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"}},lg({text:`📍 ${lB.head} = ${lB.fa}
${lB.exEn}
${lB.exFa}${lB.wrong?`

❌ ${lB.wrong}`:""}${lB.tip?`
💡 ${lB.tip}`:""}`,speakEn:lB.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/حرف اضافه|حروف اضافه|preposition|(?:فرق|تفاوت).*\b(?:in|on|at|since|for|by|until|during|while|ago)\b|\bin\b.*\bon\b.*\bat\b/i.test(p)){let e=/زمان|time/i.test(p)?"زمان":/مکان|place/i.test(p)?"مکان":null,t=["in","on","at","since","for","by","until","during","while","ago"].filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`,"i").test(p.toLowerCase())),n=w.W;if(t.length){let e=w.W.filter(e=>t.some(t=>e.head.toLowerCase().startsWith(`${t} `)||e.head.toLowerCase()===t));e.length&&(n=e)}else e&&(n=w.W.filter(t=>t.cat===e));let l=lw(n,6);return l$({text:`📍 ${w.W.length} حرف اضافه در ${w.G.length} دسته (${w.G.join("، ")}).

چند نمونه:
${l.map(e=>`• ${e.head} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabحرف اضافهٔ depend\xbb یا \xabgood at\xbb یا \xabin on at\xbb.`,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🧱 هم‌نشینی"]},d)}/[\u0600-\u06FF]/.test(p);let lO=/بعد از|الگوی فعل|gerund|مصدر|to do|doing|ing\b|پس از/i.test(p),lH=lO?(0,j.s)(p):void 0;if(lH){let e,t;return e=j.M.find(e=>e.kind===lH.kind),t={kind:"topic",label:`الگوی فعل ${lH.verb}`,summary:`🧩 ${lH.verb} — ${lH.form} (${e?.label??""}) = ${lH.fa}`,examples:[`${lH.exEn}
${lH.exFa}`],tip:lH.note,speakEn:lH.exEn,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"}},lg({text:`🧩 ${lH.verb} — ${lH.form} (${e?.label??""})
${lH.fa}

✅ ${lH.exEn}
${lH.exFa}${lH.wrongEn?`
❌ ${lH.wrongEn}`:""}${lH.note?`

${"both-different"===lH.kind?"⚠️":"💡"} ${lH.note}`:""}`,speakEn:lH.exEn,link:t.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},t)}if(/الگوی فعل|verb pattern|gerund|افعال (?:با|بعد از) ing|فعل.?هایی که.*ing/i.test(p)){let e=j.M.map(e=>`${e.emoji} ${e.label} (${j.v.filter(t=>t.kind===e.kind).length}): ${e.desc}`).join("\n"),t=lw(j.v,5);return l$({text:`🧩 ${j.v.length} الگوی فعل:
${e}

چند نمونه:
${t.map(e=>`• ${e.verb} — ${e.form} (${e.fa})`).join("\n")}

بپرس: \xabبعد از enjoy چی میاد؟\xbb یا \xabفرق stop doing و stop to do\xbb.`,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"},chips:["🧩 الگوی فعل","از من آزمون بگیر 📝","🔗 کلمهٔ ربط"]},d)}let lZ=lO?[]:(0,$.Q)(p);if(lZ.length>=2){let e=lZ.slice(0,3).map(e=>`• ${e.word} = ${e.fa} (${e.register})
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n");return l$({text:`🔗 فرق این کلمه‌های ربط:
${e}`,speakEn:lZ[0].exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},d)}if(1===lZ.length){let e;return l=lZ[0],e={kind:"topic",label:`کلمهٔ ربط ${l.word}`,summary:`🔗 ${l.word} = ${l.fa} (${l.cat}، ${l.register})`,examples:[`${l.exEn}
${l.exFa}`],tip:l.tip,speakEn:l.exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"}},lg({text:`🔗 ${l.word} = ${l.fa}
دسته: ${l.cat} • کاربرد: ${l.register}

${l.exEn}
${l.exFa}${l.tip?`

💡 ${l.tip}`:""}`,speakEn:l.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/کلمه.?های? ربط|کلمات ربط|linking|connector|پیوند دهنده|حرف ربط|کلمهٔ ربط/i.test(p)){let e=lw($.o,6);return l$({text:`🔗 ${$.o.length} کلمهٔ ربط در ${$.X.length} دسته (${$.X.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.word} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabفرق however و but\xbb یا \xabمعنی although\xbb.`,link:{href:"/linking-words",label:"باز کردن کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},d)}if(/اشتباه|غلط/.test(p)&&/رایج|ایرانی|شایع|متداول|ما/.test(p)){let e=lw(E.g,3);return l$({text:`🚫 ${E.g.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:
${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}`).join("\n\n")}`,link:{href:"/mistakes",label:`همهٔ ${E.g.length} اشتباه 🚫`},chips:["🚫 اشتباه رایج","از من آزمون بگیر 📝","🔀 فرق کلمات"]},d)}if(/نقش.?بازی|role.?play|مکالمه کن|با من مکالمه|تمرین مکالمه|مکالمهٔ? واقعی/i.test(p)){let e=lw(h.j,1)[0];if(e){let t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return l$({text:`🎭 نقش‌بازی — موقعیت \xab${e.titleFa}\xbb
فرض کن من طرف مقابل هستم و تو باید انگلیسی جواب بدهی. با یکی از این جمله‌ها شروع کن:
${t}

جمله‌ات را انگلیسی بنویس تا تصحیح کنم ✍️`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`همهٔ جمله‌های \xab${e.titleFa}\xbb 🗣️`},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","🗣️ جمله‌های کاربردی"]},d)}}if(/وضعیت من|کارنامه|چقدر یاد گرفتم|پیشرفتم چطور|خلاصهٔ پیشرفت/.test(p)){let e=t.stats?.done??0,n=t.stats?.streak??0,l=t.name&&"زبان‌آموز"!==t.name?t.name:"دوست من",a=eS.f.lessons?Math.round(e/eS.f.lessons*100):0;return l$({text:`📊 کارنامهٔ ${l}:
✅ درس‌های تمام‌شده: ${e} از ${eS.f.lessons} (${a}٪)
🔥 استریک: ${n} روز
🎯 سطح: ${t.cefr||"هنوز تعیین سطح نکرده‌ای"}
💡 پیشنهاد بعدی: ${e<eS.f.lessons?"یک درس تازه را با «تدریس قدم‌به‌قدم» شروع کن.":"وقتش است یک آزمون جامع بدهی و مرور کنی."}`,link:{href:"/progress",label:"داشبورد پیشرفت 📊"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},d)}if(/نکته/.test(p)&&/(?:A1|A2|B1|B2|C1|C2|فونیکس|املا|سطح)/i.test(p)&&!/آزمون|تلفظ/.test(p)){let e=(p.match(/\b(A1|A2|B1|B2|C1|C2)\b/i)?.[1]??"").toUpperCase(),t="A1"===e?lb.S:"A2"===e?lb.g:"B1"===e?lb.Z:"B2"===e?lb.A:"C1"===e||"C2"===e?lb.W:lb.E,n=lc.f.filter(e=>e.cat===t);if(n.length){let e=n[Math.floor(Math.random()*n.length)];return l$({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${n.length} نکته در این سطح`,link:{href:"/tips",label:`همهٔ ${es.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 من کجای مسیرم؟","📅 برنامه امروز"]},d)}}if(/نکته/.test(p)&&!/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(p)&&!/نکته.*آزمون|نکته.*گرامر/.test(p)){let e=(0,es.c)();return l$({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${es.u.length} نکتهٔ یکتا در ${es.t.length} دسته`,link:{href:"/tips",label:`همهٔ ${es.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 مسیر صفر تا صد","یه کلمه یادم بده 🎲"]},d)}if(/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(p)){let e=nN.V.map(e=>`${e.emoji} ${e.cefr} (${e.titleFa}): ${e.hours} • ${e.words}`).join("\n");return l$({text:`🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${e}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,link:{href:"/journey",label:"دیدن مسیر کامل A1 تا C2 🧭"},chips:["📅 چالش ۳۰ روزه","📅 برنامه امروز","🎯 تعیین سطح"]},d)}if(/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(p)){let e=nN.O.slice(0,3).map(e=>`• روز ${e.day}: ${e.title} — ${e.task}`).join("\n");return l$({text:`📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${e}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,link:{href:"/journey",label:"شروع چالش ۳۰ روزه 📅"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","یه کلمه یادم بده 🎲"]},d)}if(/(?:برنامه|پلن).*(?:دقیقه|ساعت|آیلتس|ایلتس|تافل|مکالمه|کاری|صفر|مبتدی|کودک|شخصی|هدف)|^(?:پلن|برنامه شخصی)/i.test(p)){let e,t,n,l,a,i,r,s,o,f;return e=p.replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))),t=(e.match(/\d+/g)?.map(Number)??[]).find(e=>e>=5&&e<=240)??15,n=/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین.?المللی/i.test(p)?"exam":/مکالمه|صحبت|اسپیکینگ|روان/i.test(p)?"speaking":/کار|شغلی|ایمیل|بیزینس/i.test(p)?"work":/کودک|بچه|فرزند/i.test(p)?"kid":/صفر|مبتدی|از اول|A1/i.test(p)?"zero":"general",a=(l=e=>Math.max(2,Math.round(t*e/100)))(25),i=l(25),r=l(25),s=l(25),f=(o={zero:["🔤 الفبا و صداها + ۵ واژهٔ ساده","🃏 فلش‌کارت و تلفظ","📖 یک داستان ۴ جمله‌ای","🗣️ معرفی خودت بلند"],speaking:["🗣️ ۳ جمله دربارهٔ امروزت بلند","🎧 یک دیالوگ کوتاه و تکرار","💬 نقش‌بازی در یک موقعیت","🎙️ ضبط صدای خودت و گوش دادن"],exam:["📖 یک متن کوتاه با تایمر","📝 یک پاراگراف ۵ جمله‌ای","🎧 یک بخش شنیداری + مرور","📊 آزمون کوتاه و تحلیل غلط‌ها"],work:["✉️ یک ایمیل کوتاه","🧱 ۵ هم‌نشینی کاری","🗣️ تمرین معرفی در جلسه","📍 حرف اضافه‌های رایج ایمیل"],kid:["🎮 یک بازی واژه","🎵 یک آهنگ کوتاه","📖 یک داستان مصور","🗣️ تکرار ۳ جمله با عروسک"],general:["🃏 واژه و فلش‌کارت","🧠 یک الگوی گرامر","📖 داستان یا خواندن","🗣️ جمله‌سازی و آزمون"]})[n]??o.general,l$({text:`📅 پلن شخصی تو — هدف: ${{zero:"شروع از صفر",speaking:"روانی مکالمه",exam:"آمادگی آزمون بین‌المللی",work:"انگلیسی کاری",kid:"یادگیری کودک",general:"پیشرفت عمومی"}[n]} • ${t} دقیقه در روز
هر روز چهار تکهٔ ${a}، ${i}، ${r}، ${s} دقیقه‌ای:

۱) ${f[0]} (${a} د)
۲) ${f[1]} (${i} د)
۳) ${f[2]} (${r} د)
۴) ${f[3]} (${s} د)

🔁 شنبه تا پنجشنبه همین چرخه، جمعه فقط مرور و بازی. یک هفته دوام بیاور، بعد سطح را بالا ببر! 💪`,link:"exam"===n?{href:"/tips",label:"نکته‌های آزمون 🎓"}:{href:"/journey",label:"مسیر صفر تا صد 🧭"},chips:["📅 برنامه امروز","💡 یه نکته بگو","از من آزمون بگیر 📝"]},d)}let lP=(0,eo.T)(p);if(lP){let e=lP.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return l$({text:`🧠 ${lP.titleFa} (${lP.titleEn}) — سطح ${lP.level}
فرمول: ${lP.formula}
${lP.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${lP.mistake}`,speakEn:lP.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]},d)}if(/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(p))return l$({text:`🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,link:{href:"/journey",label:"دیدن مسیر A1 تا C2 🧭"},chips:["🎯 تعیین سطح","💡 نکتهٔ آزمون","📖 تدریس قدم‌به‌قدم"]},d);if(/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(p))return l$({text:`💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,link:{href:"/situations",label:"جمله‌های موقعیتی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💡 نکتهٔ کاری","از من آزمون بگیر 📝"]},d);if(/لهجه|آمریکایی|بریتانیایی|american|british/.test(p))return l$({text:`🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","💡 یه نکته بگو"]},d);if(/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(p))return l$({text:`🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,link:{href:"/placement",label:"شروع تعیین سطح 🎯"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","از من آزمون بگیر 📝"]},d);if(/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(p)){let e=ed(t.done??{},t.cefr);return l$({text:`📚 برای تو کتاب \xab${e.bookFa}\xbb و درس \xab${e.titleFa}\xbb را پیشنهاد می‌کنم${e.review?" (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)":""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["🎯 تعیین سطح","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},d)}if(/معنی|ترجمه|یعنی/.test(p)){let e=p.replace(/[\u0600-\u06FF]/g," ").trim();if((e.match(/[A-Za-z][A-Za-z'’-]*/g)??[]).length>=2){let t=function(e){let t=e.match(/[A-Za-z][A-Za-z'’-]*/g)??[],n=[],l=0;for(let e of t){let t=eE(e);t?(l+=1,n.push(`• ${e} = ${t.fa} ${t.emoji}`)):n.push(`• ${e} = ❓ (در واژه‌نامه نبود)`)}return{lines:n,known:l,total:t.length}}(e);if(t.known>0)return l$({text:`🌐 ترجمهٔ کلمه‌به‌کلمهٔ \xab${e}\xbb:
${t.lines.join("\n")}

${t.known===t.total?"همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩":`از ${t.total} کلمه، ${t.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,speakEn:e,link:{href:"/dictionary",label:"دیکشنری تصویری 📖"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},d)}}if(/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(p))return l$({text:`❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},d);let lU=(r=p,/راهبرد.{0,12}(?:شنید|گوش|listening)|چطور (?:بهتر )?(?:گوش|بشنو)|تمرین شنیداری چطور|گوش دادن بهتر|مهارت شنیداری/.test(r)?"listen":/راهبرد.{0,12}(?:گفتار|صحبت|مکالمه|speaking)|چطور (?:بهتر )?(?:حرف بزنم|صحبت کنم|مکالمه کنم)|روان(?:ی|انه|ا)? (?:در صحبت|حرف زدن|صحبت|مکالمه|حرف بزنم)|(?:بهتر|روان(?:تر)?) صحبت کنم|تمرین گفتاری چطور|چطور (?:بهتر )?صحبت/.test(r)?"speak":/راهبرد.{0,12}(?:آزمون|تست|امتحان|exam)|چطور (?:برای )?(?:آزمون|امتحان|تست) (?:آماده|بخونم)|آماده شدن برای آزمون|تکنیک آزمون|مهارت آزمون/.test(r)?"exam":/راهبرد.{0,12}(?:واژگان|واژه|کلمه|لغت|vocab)|(?:کلمه|واژه|لغت)(?:ها|هاي|های|ی)?.{0,20}(?:چطور|چگونه).{0,12}(?:حفظ|یاد|به ?خاطر)|حفظ (?:واژگان|کلمه|واژه|لغت)|واژه.?سازی ذهنی|(?:یادگیری|حفظ) (?:کلمه|واژه)/.test(r)?"vocab":/راهبرد.{0,12}(?:گرامر|دستور|grammar)|منطق گرامر|چطور گرامر بخونم|گرامر را چطور (?:بفهمم|یاد بگیرم)|فهم گرامر/.test(r)?"grammar":/راهبرد(?:های)? (?:یادگیری|مطالعه)|روش (?:یادگیری|مطالعه) بهتر|چطور بهتر یاد بگیرم|بهترین روش یادگیری/.test(r)?"listen":null);if(lU){let e=lj[lU],t=e[Math.floor(Math.random()*e.length)]??e[0],n=lE[lU];return l$({text:`${t.e} ${t.t}
${t.d}

📂 دسته: ${n} • ${e.length} راهبرد در این دسته • در کل ${lp.I.length} راهبرد تازه`,link:{href:"/strategies",label:`همهٔ راهبردهای یادگیری ${e.length} نکته ${t.e}`},chips:["یه راهبرد دیگه 🎯","راهبرد شنیداری 🎧","راهبرد گفتاری 🗣️","از من آزمون بگیر 📝"]},d)}if(/(?:ساعت|عدد|اعداد|تاریخ|تلفن|شماره|سال|درصد|ترتیبی|املا کردن عدد|عدد به انگلیسی|ساعت چند).{0,25}(?:چطور|چگونه|بگم|بخوانم|بنویسم|انگلیسی|بگویی|می.?شه)|(?:چطور|چگونه).{0,15}(?:ساعت|عدد|تاریخ|سال|شماره).{0,12}(?:بگم|بخوانم|بنویسم)|how to (?:say|read) (?:the )?(?:time|date|number)/.test(p)){let e=lC(p);if(e)return l$(e,d)}if(/(?:تلفظ|چطور تلفظ|نحوهٔ تلفظ|نحوه تلفظ|چگونه تلفظ|phonetic|phonetics|فونتیک)/.test(p)){let e=p.replace(/[\u0600-\u06FF]/g," ").match(/[A-Za-z][A-Za-z'’-]{1,}/);if(e){let t=eE(e[0]);if(t)return l$({text:`🔊 تلفظ \xab${t.en}\xbb: ${t.ph||"(بدون فونتیک)"}
معنی: ${t.fa}${t.emoji?" "+t.emoji:""}
مثال: ${t.exEn}
${t.exFa}

🎧 دکمهٔ پخش را بزن و سه بار تکرار کن؛ بار اول آهسته، بار دوم معمولی، بار سوم سریع.`,speakEn:t.en,link:{href:lm(t).href,label:lm(t).label},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","از من آزمون بگیر 📝"]},d);let n=function(e){let t=e.toLowerCase(),n=eE(e);if(n)return{ph:n.ph,fa:n.fa,en:n.en};let l=lz[t]??lz[e];return l&&l.ph?{ph:l.ph,fa:l.fa,en:e}:null}(e[0]);return n?l$({text:`🔊 تلفظ \xab${n.en}\xbb: ${n.ph}
معنی: ${n.fa}

🎧 سه بار تکرار کن: آهسته، معمولی، سریع. بعد در یک جملهٔ واقعی به کارش ببر.`,speakEn:n.en,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎯 جفت‌های کمینه","از من آزمون بگیر 📝"]},d):l$({text:`🔊 کلمهٔ \xab${e[0]}\xbb را در واژه‌نامهٔ درس‌ها پیدا نکردم. اسمش را در دیکشنری تصویری جست‌وجو کن یا در صفحهٔ تلفظ، جفت‌های کمینه را تمرین کن تا صداها را دقیق‌تر بشنوی.`,speakEn:e[0],link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎯 جفت‌های کمینه","از من آزمون بگیر 📝"]},d)}}if(/(?:گرامر|دستور زبان|قاعدهٔ|قاعده|ساختار)\s+[A-Za-z][A-Za-z' -]{1,}|[A-Za-z][A-Za-z' ]{2,}\s+(?:grammar|tense|rule)/i.test(p)){let e=function(e){let t=e.toLowerCase().match(/[a-z][a-z' -]{2,}/g)??[],n=t.sort((e,t)=>t.length-e.length)[0]?.trim();if(!n)return null;let l=(0,eo.T)(n);if(l){let e=l.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return{text:`🧠 ${l.titleFa} (${l.titleEn}) — سطح ${l.level}
فرمول: ${l.formula}
${l.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${l.mistake}`,speakEn:l.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]}}let a=(0,y.Y)(n);if(a)return{text:`🧠 ${a.fa} (${a.en})
فرمول: ${a.formula.pos}
${a.use.join(" ")}

مثال: ${a.examples[0]?.en??""} — ${a.examples[0]?.fa??""}`,speakEn:a.examples[0]?.en,link:{href:"/tenses",label:"دوازده زمان 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]};let i=(0,j.s)(n);if(i)return{text:`🧠 الگوی فعل \xab${i.verb}\xbb: ${i.form}
${i.fa}
مثال: ${i.exEn}
${i.exFa}`,link:{href:"/verb-patterns",label:"الگوهای فعل 🧱"},chips:["از من آزمون بگیر 📝","🧱 الگوی فعل","📖 تدریس قدم‌به‌قدم"]};let r=n.toLowerCase(),s=eo.q.find(e=>e.titleEn.toLowerCase().includes(r)||e.titleEn.toLowerCase().split(/[\s/&]+/).some(e=>e.length>2&&r.includes(e))||e.titleFa.includes(n));if(s){let e=s.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return{text:`🧠 ${s.titleFa} (${s.titleEn}) — سطح ${s.level}
فرمول: ${s.formula}
${s.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${s.mistake}`,speakEn:s.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]}}return null}(p);if(e)return l$(e,d)}if(/(?:تمرین|پیشنهاد|چی کار کنم|چیکار کنم|از کجا شروع|چی بخونم|چی گوش بدم).{0,20}(?:سطح|برای من|مناسب|خودم)|(?:سطح من|سطحم|بر اساس سطح|متناسب با سطح)/.test(p)){let e,n,l,a;return l$((n=(e=(c=t).cefr??"").startsWith("C1")||e.startsWith("C2")?3:e.startsWith("B2")?2:e.startsWith("B1")?1:+!!e.startsWith("A2"),l=ed(c.done??{},c.cefr),a=[{title:"🌱 صفر تا صد",items:"۱) 🔤 صفحهٔ فونیکس: صداها را از صفر بشناس\n۲) 📖 دیکشنری تصویری: روزی ۵ کلمه با تصویر\n۳) 🗣️ جمله‌های کاربردی: ۱۰ جملهٔ سلام و آشنایی",link:"/phonics",label:"شروع از فونیکس 🔤"},{title:"🌿 پایه‌ای",items:"۱) 🧠 دوازده زمان: گذشتهٔ ساده و حال ساده را قفل کن\n۲) 🧩 جفت‌های اشتباه: هر روز یک جفت\n۳) ✍️ موضوع نوشتاری کوتاه: پنج جمله در روز",link:"/tenses",label:"تمرین زمان‌ها 🧠"},{title:"🚀 متوسط",items:"۱) 🎭 موقعیت‌ها: روزی یک موقعیت واقعی\n۲) 📚 متن خواندنی: یک متن و سؤال‌هایش\n۳) 🎙️ تلفظ پیوسته: سه قاعده در هفته",link:"/situations",label:"موقعیت‌های واقعی 🎭"},{title:"🏆 پیشرفته",items:"۱) ✍️ نوشتار تحلیلی: ۳۰۰ کلمه با منابع\n۲) 🎧 پادکست بدون زیرنویس: ده دقیقه در روز\n۳) 🧠 منطق گرامر: وارونگی، اسم‌سازی و التزامی",link:"/writing",label:"تمرین نوشتار ✍️"}][n],{text:`🎯 پیشنهاد تمرین برای سطح تو${e?` (${e})`:""}:

${a.title}
${a.items}

📌 درس بعدی که برایت پیشنهاد می‌کنم: \xab${l.titleFa}\xbb از کتاب \xab${l.bookFa}\xbb${l.review?" (برای مرور 💪)":""}.`,link:{href:`/learn/${100*l.level+l.pos}`,label:`شروع \xab${l.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🧭 مسیر صفر تا صد","از من آزمون بگیر 📝"]}),d)}if(/هم.?آوا|هم ?صد|هم.?خوان|یکسان خوانده|تلفظ یکسان|homophone|کلمات هم صدا/.test(p))return l$(function(e){let t=(e.toLowerCase().match(/[a-z][a-z'’-]{1,}/g)??[]).filter(e=>!["homophone","homophones","the","and"].includes(e)),n=t.length?t9.u.find(e=>e.words.some(e=>e.en.toLowerCase()===t[0])):void 0;if(!n&&t.length&&(n=t9.u.find(e=>e.words.some(e=>e.en.toLowerCase().includes(t[0])))),!n){let t=e.replace(/[^\u0600-\u06FF\s]/g," ").replace(/هم.?آوا|هم ?صدا|هم.?خوان|کلمه|واژه|تلفظ|یکسان|چیست|چیه|چند|مثال/g," ").trim().split(/\s+/).filter(e=>e.length>=3);t.length&&(n=t9.u.find(e=>e.words.some(e=>e.fa.includes(t[0]))))}if(!n){let e=[...t9.u].sort(()=>Math.random()-.5).slice(0,6);return{text:`🎵 ${t9.u.length} دستهٔ هم‌آوا داریم؛ کلمه‌هایی با تلفظ یکسان و املای متفاوت. چند نمونه:
${e.map(e=>`• ${e.words.map(e=>e.en).join(" / ")}`).join("\n")}

بگو \xabهم‌آوای two\xbb یا \xabکلمه‌هایی مثل see\xbb تا دستهٔ کامل را با معنی و مثال ببینی.`,link:{href:"/homophones",label:"همهٔ هم‌آواها 🎵"},chips:["🎧 جفت‌های کمینه","🔤 تلفظ کامل","از من آزمون بگیر 📝"]}}let l=n.words.map(e=>`${e.emoji} ${e.en} — ${e.fa}`).join("\n");return{text:`🎵 ${n.id.split("-").map(e=>e[0].toUpperCase()+e.slice(1)).join(" / ")} — هم‌آواها:
${l}

${n.note}

مثال: ${n.sentence}
${n.sentenceFa}`,speakEn:n.sentence,link:{href:"/homophones",label:"همهٔ هم‌آواها 🎵"},chips:["🎧 جفت‌های کمینه","🔤 تلفظ کامل","از من آزمون بگیر 📝"]}}(p),d);if(/(?:صرف|سه شکل|گذشتهٔ|گذشته|قسمت سوم|بی.?قاعده).{0,25}[a-z]|(?:گذشته|قسمت سوم|صرف)\s+(?:فعل\s+)?[a-z]/i.test(p)){let e=function(e){for(let t of(e.toLowerCase().match(/[a-z][a-z'’-]{1,}/g)??[]).filter(e=>!["the","verb","past","tense","form","participle"].includes(e))){let e=v.B.find(e=>e.b===t)??v.B.find(e=>e.b.startsWith(t)&&t.length>=3);if(!e)continue;let n=e.pattern,l="AAA"===n?"هر سه شکل یکسان":"ABB"===n?"گذشته و قسمت سوم یکسان":"ABA"===n?"قسمت سوم با شکل پایه یکی است":"هر سه شکل متفاوت";return{text:`🧠 فعل بی‌قاعدهٔ \xab${e.b}\xbb (${e.fa}):
• شکل پایه: ${e.b}
• گذشتهٔ ساده: ${e.p}
• قسمت سوم (past participle): ${e.pp}

📐 الگو: ${n} — ${l}
مثال: I ${e.p} yesterday. / I have ${e.pp} it.`,speakEn:`${e.b}, ${e.p}, ${e.pp}`,link:{href:"/irregular",label:`همهٔ افعال بی‌قاعده 🧠`},chips:["از من آزمون بگیر 📝","🧠 زمان‌ها","یه کلمه یادم بده 🎲"]}}let t=e.replace(/[\u200c\u200e\u200f]/g," ").trim();if(/(کودک|پایه|الفبا|رنگ|روز|ماه|شکل|خانواده)/i.test(t)){let e=nW.S[Math.floor(Math.random()*nW.S.length)],t=nW.Q[Math.floor(Math.random()*nW.Q.length)];return l$({text:`👶 پایهٔ کودکان: الفبا با تلفظ، ${(0,m.f)(nW.v.length)} عدد، ${(0,m.f)(nW.n.length)} عدد ترتیبی، ${(0,m.f)(nW.Q.length)} رنگ، ${(0,m.f)(nW.R.length)} روز، ${(0,m.f)(nW.H.length)} ماه، ${(0,m.f)(nW.p.length)} شکل و ${(0,m.f)(nW.c.length)} واژهٔ خانواده — همه در یک‌جا.

نمونه: ${e.letter} = ${e.word} (${e.fa}) — تلفظ ${e.sound}.
رنگ: ${t.en} (${t.fa}) — ${t.exFa}.

روی 🔊 بزن و تکرار کن؛ هر روز ۵ دقیقه کافی است.`,speakEn:`${e.word}. ${t.en}.`,link:{href:"/kids",label:"پایهٔ کودکان 👶"},chips:["الفبا 🔤","اعداد 🔢","رنگ‌ها 🎨","روزها 📅"]},null)}return null}(p);if(e)return l$(e,d)}return l$({text:"",chips:[],noMatch:!0},d)}let lE={listen:lp.G,speak:lp.e,exam:lp.s,vocab:lp.p,grammar:lp.J},lj={listen:lp.I.filter(e=>e.cat===lp.G),speak:lp.I.filter(e=>e.cat===lp.e),exam:lp.I.filter(e=>e.cat===lp.s),vocab:lp.I.filter(e=>e.cat===lp.p),grammar:lp.I.filter(e=>e.cat===lp.J)},lF=[[/آب می.?خوام|آب میخوام|نوشیدنی|یک آب/,"I'd like a glass of water, please. / Can I have some water?"],[/ببخشید|معذرت|شرمنده|عذر/,"Excuse me. / I'm sorry. / Sorry about that."],[/تشکر|ممنون|مرسی|سپاس/,"Thank you so much. / Thanks a lot. / I really appreciate it."],[/سلام|درود|وقت بخیر/,"Hello! / Hi! / Good morning!"],[/خداحافظ|بای|خداحافظی/,"Goodbye. / See you later. / Take care!"],[/حال شما|چطوری|چطورید|خوبی/,"How are you? / How's it going? / How have you been?"],[/اسمت چیه|اسم شما|نام شما/,"What's your name? / May I ask your name?"],[/اسم من|من .* هستم/,"My name is … / I'm …"],[/حساب|صورتحساب|صورت حساب/,"Could we have the bill, please? / Could we have the check?"],[/قیمت|چقدره|چند|هزینه/,"How much is this? / How much does it cost?"],[/کارت|پرداخت|پول/,"Can I pay by card? / Do you take cards? / I'll pay in cash."],[/تخفیف|ارزون‌تر|ارزان‌تر/,"Is there any discount? / Could you do a better price?"],[/آدرس|کجاست|مسیر/,"Excuse me, how do I get to …? / Where is …?"],[/تاکسی|ماشین/,"Could you call a taxi for me? / Is this taxi free?"],[/فرودگاه|پرواز|بلیط/,"Where is the check-in desk? / I'd like a ticket to …"],[/هتل|رزرو|اتاق/,"I'd like to book a room. / Is breakfast included?"],[/دکتر|بیمارستان|دارو|داروخانه|درد/,"I have a headache. / I need a doctor. / Where's the nearest pharmacy?"],[/دیر|عذرخواهی برای دیر/,"Sorry I'm late. / I got stuck in traffic."],[/قرار|ملاقات|دیدار/,"Are you free on …? / Let's meet at … / Does that work for you?"],[/تلفن|زنگ|تماس/,"Hello, this is … speaking. / Could I speak to …?"],[/پیام|پیامک|ایمیل/,"Could you send me an email? / I'll text you."],[/خوشحال|پیشنهاد|می‌خوام بگم/,"I'd like to suggest… / What do you think about…?"],[/نمی‌فهمم|نفهمیدم|متوجه نشدم/,"Sorry, I didn't catch that. / Could you say that again?"],[/آروم‌تر|کندتر|تکرار/,"Could you speak more slowly? / Could you repeat that, please?"],[/شروع|آشنا/,"Nice to meet you. / It's a pleasure to meet you."],[/سن|چند سال/,"I'm … years old. / How old are you?"],[/شغل|کارت چیه|چه کاره/,"I'm a teacher. / I work as an engineer."],[/خانواده|پدر|مادر|برادر|خواهر/,"This is my family. / I have one brother and two sisters."],[/غذا|سفارش|رستوران|منو/,"I'd like to order… / Could we have the menu, please?"],[/قهوه|چای/,"I'd like a coffee, please. / Can I have a tea with milk?"],[/کمک|یاری/,"Could you help me, please? / I need some help."],[/پیدا|گم/,"I'm lost. / Could you show me the way?"],[/ببخشید دیر|معطل/,"Sorry to keep you waiting. / I won't be long."],[/خداحافظی|بدرود/,"Goodbye. / Have a nice day!"],[/اجازه/,"Excuse me, may I…? / Would you mind if I…?"],[/موافق|نظر|عقیده/,"I think… / In my opinion… / I'm not sure about that."],[/نه|رد|نمی‌خوام/,"Not right now, thanks. / Maybe later. / I'll let you know."],[/امتحان|آزمون|نمره/,"I have an exam tomorrow. / I got a good mark."],[/تعطیل|مرخصی|ویکند/,"I'm on holiday. / I have a day off."],[/باران|هوا|آفتاب|سرد|گرم/,"It's raining. / It's sunny today. / It's really cold."],[/ممنون از وقتی که گذاشتید|لطف/,"Thank you for your time. / That's very kind of you."]],lI=[{re:/ساعت|وقت|زمان/,emoji:"🕒",text:`🕒 گفتن ساعت در انگلیسی:
• ۷:۱۰ → ten past seven
• ۷:۵۰ → ten to eight
• ۷:۱۵ → a quarter past seven
• ۷:۳۰ → half past seven (یا seven thirty)
• ۷:۴۵ → a quarter to eight

📌 a.m. از نیمه‌شب تا ظهر و p.m. از ظهر تا نیمه‌شب است. برای جلوگیری از اشتباه بگو seven in the evening.`,link:"/numbers",label:"عدد و ساعت 🔢"},{re:/تاریخ|ماه|روز|سال/,emoji:"🗓️",text:`🗓️ تاریخ در انگلیسی:
• آمریکا: March 5, 2025 (ماه/روز/سال)
• بریتانیا: 5 March 2025 (روز/ماه/سال)
• سال: 1998 → nineteen ninety-eight / 2025 → twenty twenty-five
• ترتیبی: 1st first، 2nd second، 3rd third، 4th fourth

📌 در مکاتبهٔ رسمی ماه را با حروف بنویس تا ابهام نماند: Monday, 5 May 2025.`,link:"/numbers",label:"روز و ماه 🗓️"},{re:/تلفن|شماره|موبایل/,emoji:"📞",text:`📞 شمارهٔ تلفن را رقم‌به‌رقم و گروه‌گروه بخوان:
۰۹۱۲ ۳۴۵ ۶۷۸۹ → oh nine one two, three four five, six seven eight nine.
صفر را \xaboh\xbb (یا \xabzero\xbb در آمریکا) می‌گوییم. هرگز شماره را به‌صورت عدد بزرگ نخوان.`,link:"/numbers",label:"عدد و شماره 🔢"},{re:/درصد|اعشار|نقطه|کسر/,emoji:"💯",text:`💯 درصد و اعشار:
• 45% → forty-five percent
• 3.5% → three point five percent
• $12.50 → twelve dollars fifty
نقطهٔ اعشار را \xabpoint\xbb می‌خوانیم، نه \xabdot\xbb.`,link:"/numbers",label:"عدد و درصد 🔢"},{re:/عدد|اعداد|ترتیبی|بشمار|شمارش/,emoji:"🔢",text:`🔢 عددهای بزرگ را سه‌رقمی بخوان:
• 1,250 → one thousand two hundred and fifty
• 2,000,000 → two million
• ترتیبی: first, second, third, fourth, fifth…
• 21st, 22nd, 23rd فقط همان پایانهٔ کوچک را می‌گیرند.`,link:"/numbers",label:"همهٔ عددها 🔢"}];function lC(e){for(let t of lI)if(t.re.test(e))return{text:t.text,link:{href:t.link,label:t.label},chips:["🔢 عدد و ساعت","🗓️ تاریخ","از من آزمون بگیر 📝"]};return null}let lz={schedule:{ph:"/ˈskedʒuːl/ (آمریکا) — /ˈʃedjuːl/ (بریتانیا)",fa:"برنامه"},thorough:{ph:"/ˈθʌrə/",fa:"کامل، دقیق"},busy:{ph:"/ˈbɪzi/",fa:"مشغول"},comfortable:{ph:"/ˈkʌmftəbəl/",fa:"راحت"},vegetable:{ph:"/ˈvedʒtəbəl/",fa:"سبزی"},chocolate:{ph:"/ˈtʃɒklət/",fa:"شکلات"},interesting:{ph:"/ˈɪntrəstɪŋ/",fa:"جالب"},clothes:{ph:"/kləʊðz/",fa:"لباس‌ها"},island:{ph:"/ˈaɪlənd/ (s خوانده نمی‌شود)",fa:"جزیره"},receipt:{ph:"/rɪˈsiːt/ (p خوانده نمی‌شود)",fa:"رسید"},debt:{ph:"/det/ (b خوانده نمی‌شود)",fa:"بدهی"},doubt:{ph:"/daʊt/ (b خوانده نمی‌شود)",fa:"شک"},knee:{ph:"/niː/ (k خوانده نمی‌شود)",fa:"زانو"},knife:{ph:"/naɪf/ (k خوانده نمی‌شود)",fa:"چاقو"},hour:{ph:"/ˈaʊə(r)/ (h خوانده نمی‌شود)",fa:"ساعت"},honest:{ph:"/ˈɒnɪst/ (h خوانده نمی‌شود)",fa:"صادق"},Wednesday:{ph:"/ˈwenzdeɪ/ (d خوانده نمی‌شود)",fa:"چهارشنبه"},February:{ph:"/ˈfebruəri/ (r اول خوانده می‌شود)",fa:"فوریه"},queue:{ph:"/kjuː/",fa:"صف"},through:{ph:"/θruː/",fa:"از میان"},thought:{ph:"/θɔːt/",fa:"فکر"},though:{ph:"/ðəʊ/",fa:"اگرچه"},tough:{ph:"/tʌf/",fa:"سخت"},enough:{ph:"/ɪˈnʌf/",fa:"کافی"},laugh:{ph:"/lɑːf/",fa:"خندیدن"},cough:{ph:"/kɒf/",fa:"سرفه"},women:{ph:"/ˈwɪmɪn/",fa:"زنان"},woman:{ph:"/ˈwʊmən/",fa:"زن"},answer:{ph:"/ˈɑːnsə(r)/ (w خوانده نمی‌شود)",fa:"پاسخ"},listen:{ph:"/ˈlɪsən/ (t خوانده نمی‌شود)",fa:"گوش دادن"},often:{ph:"/ˈɒfən/ (t اختیاری)",fa:"غالباً"},science:{ph:"/ˈsaɪəns/",fa:"علم"},recipe:{ph:"/ˈresəpi/",fa:"دستور پخت"},determine:{ph:"/dɪˈtɜːmɪn/",fa:"تعیین کردن"},favorite:{ph:"/ˈfeɪvərɪt/",fa:"محبوب"},address:{ph:"/əˈdres/ (تکیه روی دره)",fa:"آدرس"},photograph:{ph:"/ˈfəʊtəɡrɑːf/",fa:"عکس"},photographer:{ph:"/fəˈtɒɡrəfə(r)/",fa:"عکاس"},economic:{ph:"/ˌiːkəˈnɒmɪk/",fa:"اقتصادی"},economy:{ph:"/ɪˈkɒnəmi/",fa:"اقتصاد"},develop:{ph:"/dɪˈveləp/",fa:"توسعه دادن"},government:{ph:"/ˈɡʌvənmənt/ (n خوانده نمی‌شود)",fa:"دولت"},environment:{ph:"/ɪnˈvaɪrənmənt/",fa:"محیط زیست"},phenomenon:{ph:"/fəˈnɒmɪnən/",fa:"پدیده"},entrepreneur:{ph:"/ˌɒntrəprəˈnɜː(r)/",fa:"کارآفرین"},specifically:{ph:"/spəˈsɪfɪkli/",fa:"به‌طور خاص"},probably:{ph:"/ˈprɒbəbli/",fa:"احتمالاً"},definitely:{ph:"/ˈdefɪnətli/",fa:"قطعاً"},literally:{ph:"/ˈlɪtərəli/",fa:"تحت‌اللفظی"},usually:{ph:"/ˈjuːʒuəli/",fa:"معمولاً"},actually:{ph:"/ˈæktʃuəli/",fa:"در واقع"},especially:{ph:"/ɪˈspeʃəli/",fa:"به‌ویژه"},foreign:{ph:"/ˈfɒrən/ (g خوانده نمی‌شود)",fa:"خارجی"},business:{ph:"/ˈbɪznəs/ (i خوانده نمی‌شود)",fa:"کسب‌وکار"}},lM="lf_ai_fallback_enabled";function lS(){try{if("1"===localStorage.getItem(lM))return!1;return!0}catch{return!0}}let l_=["https://api.apiaifree.com/v1/chat/completions"];async function lA(e,t,n){let l=new AbortController,a=setTimeout(()=>l.abort(),n);try{return await fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:l.signal})}finally{clearTimeout(a)}}async function lq(e,t=[],n){if(lS()||!navigator.onLine)return null;let l=[{role:"system",content:"You are 'استاد هوهو', a warm, expert English tutor for Persian speakers (children and adults). Always answer in Persian (فارسی), concise (max 6 sentences), friendly and encouraging. Include English examples with Persian translation when useful; mark English with plain text. For word questions give: meaning, pronunciation (IPA if known), one example sentence. For grammar questions give: a simple rule, one formula, two examples. Never invent facts; if unsure, say so honestly and suggest a relevant app section (like /grammar, /tenses, /phrasal-verbs, /dictionary, /tips)."+(n?` The learner's CEFR level is ${n}; match vocabulary and grammar to that level.`:"")}];for(let e of t.slice(-6)){let t=e.text.slice(0,400);t.trim()&&l.push({role:"user"===e.role?"user":"assistant",content:t})}l.push({role:"user",content:e});let a=JSON.stringify({model:"free",messages:l,temperature:.5,max_tokens:400}),i=[0,500,1500];for(let e=0;e<i.length;e++)for(let t of(i[e]>0&&await new Promise(t=>setTimeout(t,i[e])),l_))try{let e=await lA(t,a,1e4);if(!e.ok)continue;let n=await e.json(),l=n?.choices?.[0]?.message?.content;if("string"==typeof l&&l.trim())return l.trim()}catch{}return null}var lL=e.i(75644);let lN={vocab:{label:"واژگان و فعل‌های عبارتی",link:"/phrasal-verbs",gen:T},grammar:{label:"گرامر و ساختار جمله",link:"/sentence-builders",gen:J},spelling:{label:"املای دشوار",link:"/spelling",gen:K},pronunciation:{label:"تلفظ و جفت صداها",link:"/minimal-pairs",gen:V},listening:{label:"شنیداری و هم‌نشینی",link:"/listening",gen:P},reading:{label:"درک مطلب",link:"/reading",gen:X},writing:{label:"نوشتار و الگوها",link:"/writing-templates",gen:G},usUk:{label:"تفاوت آمریکایی/بریتانیایی",link:"/us-vs-uk",gen:_.K},academic:{label:"واژگان آکادمیک",link:"/academic-words",gen:A.T},connected:{label:"گفتار پیوسته و آهنگ",link:"/connected-speech",gen:q.U}},lW=Object.keys(lN),lT="lf_learner_profile";function lB(){try{let e=localStorage.getItem(lT);if(e){let t=JSON.parse(e);if(t&&"object"==typeof t)return{skills:t.skills||{},quizzes:t.quizzes||0,translations:t.translations||0,dictations:t.dictations||0,recent:t.recent||[]}}}catch{}return{skills:{},quizzes:0,translations:0,dictations:0,recent:[]}}function lO(e){try{localStorage.setItem(lT,JSON.stringify(e))}catch{}}function lH(e){let t=lB();return t.translations+=1,t.skills.grammar=t.skills.grammar??{total:0,correct:0,lastAt:""},t.skills.grammar.total+=1,t.skills.grammar.correct+=+!!e,t.skills.grammar.lastAt=new Date().toISOString(),lO(t),t}function lZ(e=lB()){let t=[],n=[],l=0,a=0;for(let i of lW){let r=e.skills[i];if(!r||0===r.total){n.push(i);continue}l+=r.total,a+=r.correct,t.push({key:i,label:lN[i].label,pct:Math.round(r.correct/r.total*100),total:r.total,correct:r.correct,link:lN[i].link})}return t.sort((e,t)=>e.pct-t.pct),{tested:t,untested:n,overall:l?Math.round(a/l*100):0}}let lP={"ترتیب کلمات":"ترتیبِ برخی واژه‌ها با جملهٔ الگو فرق دارد؛ در انگلیسی جای فعل و قید و حرف اضافه ثابت‌تر است.","زمان و فعل":"شکلِ فعل یا زمانِ جمله درست نیست؛ پیش از نوشتن مشخص کن منظور امروز، دیروز یا تجربه است.","حرف اضافه":"حرف اضافه را با فعل یا اسمش قفل کن و یکجا حفظ کن (مثل depend on، interested in).","حرف تعریف":"به a/an/the یا نبودِ آن دقت کن؛ «a/an» برای مفردِ شمارش‌پذیر و «the» برای منظورِ مشخص است.",امل:"یک یا چند واژه نزدیک به شکل درست نوشته شده ولی املایش کامل نیست؛ حروف میانجی را چک کن.",جمع:"پسوندِ جمع (-s/-es) را فراموش نکن، مخصوصاً بعد از عدد یا «many/some».","واژهٔ گمشده":"یک یا چند واژهٔ کلیدیِ معنا در جمله‌ات نیامده است.","واژهٔ اضافی":"واژه‌ای اضافه آمده که معنا یا ساختار را سنگین می‌کند."},lU=new Set(["a","an","the","i","you","he","she","it","we","they","to","of","in","on","at","for","with","and","but","is","are","am","was","were","do","does","did"]),lD=["in","on","at","for","to","with","of","by","from","about","into","after","before","during"],lQ=new Set(["went","had","did","saw","took","made","got","gave","came","wrote","bought","said","ate","drank","felt","found","knew","left","met","put","ran","sent","sat","spoke","told","thought","understood","wore","won"]),lJ={go:"went",have:"had",do:"did",see:"saw",take:"took",make:"made",get:"got",give:"gave",come:"came",write:"wrote",buy:"bought",say:"said",eat:"ate",drink:"drank",feel:"felt",find:"found",know:"knew",leave:"left",meet:"met",run:"ran",send:"sent",sit:"sat",speak:"spoke",tell:"told",think:"thought",understand:"understood",wear:"wore",win:"won"},lR=e=>e.toLowerCase().replace(/[^a-z' -]/g," ").replace(/\s+/g," ").trim(),lK=e=>lR(e).split(" ").filter(Boolean);var lV=e.i(39499),lG=e.i(93209),lX=e.i(92620);let lY=["۱","۲","۳","۴"],l0=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),l1=e=>e[Math.floor(Math.random()*e.length)];function l2({lesson:e,onPick:n,onNext:l}){let a=e.steps[e.i],i=e.steps.length,r=Math.round((e.i+1)/i*100),s="sq"===a.t||"gq"===a.t?a.q:"wq"===a.t?{qEn:`What does "${a.en}" mean?`,qFa:`\xab${a.en}\xbb یعنی چی؟`,options:a.options,answer:a.answer,explainFa:`${a.en} یعنی ${a.fa}.`,bookFa:"",unitFa:""}:null;return(0,t.jsxs)("div",{className:"bg-white border-2 border-amber-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["📖 تدریس: ",e.pick.titleFa," • قدم ",e.i+1," از ",i]}),(0,t.jsxs)("span",{children:["⭐ ",e.score]})]}),(0,t.jsx)("div",{className:"mt-1.5 h-2 bg-amber-50 rounded-full overflow-hidden",children:(0,t.jsx)("div",{className:"h-full bg-gradient-to-l from-amber-400 to-orange-500",style:{width:`${r}%`}})}),"word"===a.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:a.emoji}),(0,t.jsx)("div",{className:"font-en font-black text-2xl mt-1",children:a.en}),(0,t.jsx)("div",{className:"font-en text-[11px] text-slate-400",children:a.ph}),(0,t.jsx)("div",{className:"font-black text-lg mt-1",children:a.fa}),(0,t.jsxs)("div",{className:"font-en text-xs text-slate-500 mt-1",dir:"ltr",children:["“",a.exEn,"”"]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)(lX.SpeakButtons,{text:a.en,usLabel:"🇺🇸 بشنو و تکرار کن",gbLabel:"🇬🇧 بشنو و تکرار کن"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"story"===a.t&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsx)("div",{className:"font-black text-sm",children:"📖 گوش بده استاد می‌خواند:"}),(0,t.jsx)("div",{className:"font-en text-sm leading-7 mt-1 bg-slate-50 rounded-xl p-2",dir:"ltr",style:{textAlign:"left"},children:a.text}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)(lX.SpeakButtons,{text:a.text,usLabel:"🇺🇸 پخش",gbLabel:"🇬🇧 پخش"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"gram"===a.t&&(0,t.jsx)(l5,{pick:e.pick,onNext:l}),s&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["❓ ","wq"===a.t?"یعنی چی؟":"sq"===a.t?"سوال داستان:":"سوال گرامر:"]}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:s.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:s.options.map((l,a)=>{let i=null!==e.picked,r=i&&a===s.answer,o=e.picked===a&&a!==s.answer;return(0,t.jsxs)("button",{onClick:()=>n(a),disabled:i,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${r?"border-emerald-400 bg-emerald-50":o?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[lY[a],"."]})," ",l]},a)})}),null!==e.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",s.explainFa]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"بعدی ←"})]})]}),"done"===a.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:"🎉"}),(0,t.jsxs)("div",{className:"font-black mt-1",children:["تدریس تمام شد! نمره تمرین‌ها: ",e.score]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"🏁 پایان + ۴۰ XP"})]})]})}function l5({pick:e,onNext:n}){let l=em(e.level,e.pos);if(!l)return null;let a=l.u;return(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["🧠 گرامر: ",a.gFa," ",(0,t.jsx)("span",{className:"font-en text-[11px] text-slate-400",children:a.gEn})]}),(0,t.jsx)("p",{className:"text-[13px] text-slate-600 leading-7 mt-1",children:a.gExplain}),(0,t.jsx)("div",{className:"mt-1 space-y-1",children:a.gEx.slice(0,2).map((e,n)=>(0,t.jsxs)("div",{className:"w-full text-right bg-violet-50 border border-violet-100 rounded-xl px-3 py-1.5 text-[12px] flex items-center justify-between gap-2",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"font-en font-bold",dir:"ltr",children:e.en})," ",(0,t.jsxs)("span",{className:"text-slate-500",children:["• ",e.fa]})]}),(0,t.jsx)(lX.SpeakButtons,{text:e.en})]},n))}),(0,t.jsx)("button",{onClick:n,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"فهمیدم ←"})]})}e.s(["default",0,function(){let[e,p]=(0,n.useState)(()=>{let e,t="";try{let e=(0,nF.F)();e.name&&"زبان‌آموز"!==e.name&&(t=` ${e.name}`)}catch{}let n=[{role:"tutor",text:`${(e=new Date().getHours())>=5&&e<12?"صبح بخیر":e>=12&&e<17?"ظهر بخیر":e>=17&&e<20?"عصر بخیر":"شب بخیر"}${t}! 🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو که ${(0,m.f)(eS.f.lessons)} درس، ${(0,m.f)(eS.f.words)} واژه، ${(0,m.f)(eS.f.tenses)} زمان، ${(0,m.f)(eS.f.phrasalVerbs)} فعل عبارتی، ${(0,m.f)(eS.f.confusingPairs)} جفت کلمهٔ گیج‌کننده، ${(0,m.f)(eS.f.mistakes)} اشتباه رایج، ${(0,m.f)(eS.f.collocations)} هم‌نشینی، ${(0,m.f)(eS.f.prepositions)} حرف اضافه، ${(0,m.f)(eS.f.linkingWords)} کلمهٔ ربط، ${(0,m.f)(eS.f.verbPatterns)} الگوی فعل، ${(0,m.f)(eS.f.sentenceBuilders)} الگوی جمله، ${(0,m.f)(eS.f.wordForms)} پیشوند/پسوند/ریشه، ${(0,m.f)(eS.f.spelling)} قاعدهٔ املا، ${(0,m.f)(eS.f.minimalPairs)} جفت صدا، ${(0,m.f)(eS.f.writingTemplates)} قالب نوشتاری، ${(0,m.f)(eS.f.readingPassages)} متن خواندنی و ${(0,m.f)(es.u.length)} نکتهٔ یکتا، ${(0,m.f)(eS.f.usUk)} تفاوت آمریکایی/بریتانیایی، ${(0,m.f)(eS.f.academicWords)} واژهٔ آکادمیک، ${(0,m.f)(eS.f.connectedSpeech)} قاعدهٔ گفتار پیوسته و ${(0,m.f)(eS.f.missions)} مأموریت A1–C2 را بلدم!
می‌توانم از صفر شروع کنم، تلفظ را یاد بدهم، معنی هر فعل عبارتی را بگویم، خودت را معرفی کنی، یا آزمون بگیرم. بپرس، می‌خواهی چه چیزی یاد بگیری؟`}];try{let e=localStorage.getItem("lf_tutor_chat");if(e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t.slice(-30)}}catch{}return n}),[w,j]=(0,n.useState)(""),[I,C]=(0,n.useState)(["🗣️ «ممنون» به انگلیسی چی میشه؟","📊 گزارش پیشرفتم","🪄 این متن را تصحیح کن: I am agree with you and I have 20 years old.","🚀 از صفر شروع کن","📅 مرور امروز","🧭 من کجای مسیرم؟","🔍 چرا اشتباه کردم: I have 20 years old.","🧭 برنامه هفتگی بساز","✍️ این جمله را حرفه‌ای‌تر کن: I want to talk to you.","🎓 یک واژه پیشرفته یادم بده","📓 دفتر اشتباهاتم را مرور کن","🔄 تمرین تبدیل جمله","💎 چالش واژهٔ امروز",...ep,"🧭 مسیر صفر تا صد","📅 چالش ۳۰ روزه","🧩 فعل عبارتی","🔀 فرق کلمات","🚫 اشتباه رایج","🧱 هم‌نشینی","📍 حرف اضافه","🏗️ ساختار جمله","🧬 ساخت واژه","✍️ تمرین جمله‌سازی","🔤 املا","🎧 تلفظ مشابه","✉️ الگوی نوشتاری","📖 متن بخوان","🎭 نقش‌آفرینی","📊 پروفایلم رو تحلیل کن","🎯 آزمون تطبیقی","🇺🇸🇬🇧 آزمون US/UK","🎓 آزمون آکادمیک","🎙️ آزمون گفتار پیوسته"]),[z,M]=(0,n.useState)(null),[S,L]=(0,n.useState)(null),[N,W]=(0,n.useState)(null),[ee,et]=(0,n.useState)(""),[en,el]=(0,n.useState)([]),[eh,eg]=(0,n.useState)(null),[e_,eA]=(0,n.useState)(""),[eq,eL]=(0,n.useState)(null),[eN,eW]=(0,n.useState)(null),[eT,eB]=(0,n.useState)(null),[eO,eH]=(0,n.useState)(""),[eZ,eP]=(0,n.useState)(()=>lS()),eU=(0,n.useRef)(null);(0,n.useEffect)(()=>{lG.S||fetch("/api/achievements").then(e=>e.json()).then(e=>{e?.placed?.cefr&&eH(e.placed.cefr)}).catch(()=>{})},[]),(0,n.useEffect)(()=>{eU.current?.scrollIntoView({behavior:"smooth"})},[e,z,S]),(0,n.useEffect)(()=>{try{e.length>0&&localStorage.setItem("lf_tutor_chat",JSON.stringify(e.slice(-30)))}catch{}},[e]);let eD=e=>p(t=>[...t,e]),eQ=(e,t)=>{let n=e??function(e=5){let t=[];a.f.forEach(e=>e.units.forEach(n=>n.questions.forEach(l=>t.push({...l,bookFa:e.titleFa,unitFa:n.titleFa,level:e.level,pos:n.position}))));let n=[...t];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,e)}(5);et(n[0]?.bookFa??""),el([]),M({list:n,i:0,picked:null,score:0,fin:!1}),eD({role:"tutor",text:t??"باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!"})},eJ=e=>{if(!S||null!==S.picked)return;let t=S.steps[S.i],n="wq"===t.t?t.answer:"sq"===t.t||"gq"===t.t?t.q.answer:-1;n<0||(e===n?((0,nF.P)(5,"tutor"),L({...S,picked:e,score:S.score+1,checks:S.checks+1})):L({...S,picked:e}))},eR=()=>{let e=l1(a.f),t=l1(e.units),n=t.storyEn.split(/(?<=[.!?])\s+/).map(e=>e.trim()).filter(e=>e.length>=12&&e.length<=110)[0]??t.storyEn.split(".")[0]+".";eg({en:n,src:`${e.titleFa} • ${t.titleFa}`}),eA(""),eL(null),eD({role:"tutor",text:`🎧 دیکته! خوب گوش بده و جمله را بنویس:`,speakEn:n}),(0,nF.k)(n)},eK=()=>{let e;if(!eh||!e_.trim())return;let t=l0(e_)===l0(eh.en);eL(t),e=lB(),e.dictations+=1,e.skills.listening=e.skills.listening??{total:0,correct:0,lastAt:""},e.skills.listening.total+=1,e.skills.listening.correct+=+!!t,e.skills.listening.lastAt=new Date().toISOString(),lO(e),t&&(0,nF.P)(20,"tutor")},[eV,eG]=(0,n.useState)(null),eX=e=>{eD({role:"tutor",text:`${e.say}
(${e.fa})`,speakEn:e.say}),(0,nF.k)(e.say)},eY=t=>{let n=t.trim();if(!n)return;if(eD({role:"user",text:n}),j(""),/رها کن|انصراف/.test(n)&&(N||eT)){N&&W(null),eT&&eB(null),eD({role:"tutor",text:"باشه، تمرین را رها کردیم. هر وقت خواستی دوباره بگیر! 😊"}),C(["🎭 نقش‌آفرینی","✍️ تمرین جمله‌سازی","آزمون تطبیقی 🎯"]);return}if(eT&&!eT.done){let{rp:e,i:t,score:l}=eT,a=e.turns[t],i=(0,lV.B)(a,n),r=l+i.score;i.ok&&(0,nF.P)(10,"tutor"),eD({role:"tutor",text:i.feedback,speakEn:i.model,link:{href:e.link,label:"مرور مربوطه 📚"}}),t+1>=e.turns.length?(eB(null),(0,nF.P)(25,"tutor"),eD({role:"tutor",text:`🏁 نقش‌آفرینی \xab${e.titleFa}\xbb تمام شد! میانگین: ${(0,m.f)(Math.round(r/e.turns.length))} از ۱۰۰
💡 ${e.tip}
حالا یک بار دیگر همان نقش را امتحان کن تا روان‌تر شود! 🎭`,link:{href:e.link,label:`تمرین بیشتر: ${e.titleFa} 📚`}}),C(["🎭 نقش‌آفرینی دوباره","آزمون تطبیقی 🎯","📊 پروفایلم رو تحلیل کن"])):eB({...eT,i:t+1,score:r});return}if(/نقش.?آفرینی|شبیه.?سازی مکالمه|تمرین مکالمه|مکالمه.*تمرین|رول.?پلی/.test(n)){let e=(0,lV.u)(n),t=e.turns[0];eB({rp:e,i:0,score:0,done:!1}),eD({role:"tutor",text:`🎭 نقش‌آفرینی: \xab${e.titleFa}\xbb (${e.level})
📍 ${e.setting}
🧑 نقش تو: ${e.role} • 🎯 هدف: ${e.goal}

من شروع می‌کنم؛ پاسخ تو را بررسی و تصحیح می‌کنم. برای خروج بگو \xabرها کن\xbb.

🦉 ${t.tutor}
(${t.tutorFa})
💡 ${t.hint}`,speakEn:t.tutor});return}let l=function(e){let t=e.trim();if(/آزمون تطبیقی|تست تطبیقی|آزمون ضعف|ضعیف.*آزمون|بر اساس ضعف/.test(t))return{text:"🎯 آزمون تطبیقی آماده است! سؤال‌ها را از مهارت‌هایی انتخاب می‌کنم که در پروفایلت ضعیف‌تر بوده‌اند (و اگر هنوز آزمونی نداشته باشی، از موضوعات گوناگون می‌آورم). بزن بریم!",chips:["پروفایلم رو تحلیل کن 📊","مرور غلط‌ها 📌","دوباره آزمون بگیر 📝"],startQuiz:function(e=5,t=lB()){let{tested:n,untested:l}=lZ(t),a=n.length?n.slice(0,2).map(e=>e.key):l.slice(0,2),i=[...a,...lW.filter(e=>!a.includes(e))].slice(0,Math.min(3,lW.length)),r=[],s=new Set,o=Math.max(1,Math.ceil(e/i.length));for(let t of i)for(let n of lN[t].gen(o)){if(r.length>=e)break;s.has(n.qFa)||(s.add(n.qFa),r.push(n))}for(let t of Y(e)){if(r.length>=e)break;s.has(t.qFa)||(s.add(t.qFa),r.push(t))}return r.slice(0,e)}(5),adaptive:!0,ctx:null};if(/پروفایلم|پروفایل من|تحلیل.*یادگیری|ضعفم|نقطه.*ضعیف|پیشرفتم چطور|سطحم چیه|سطح من/.test(t)){let e=function(){let e=lB(),{tested:t,untested:n,overall:l}=lZ(e),a=e.recent.reduce((e,t)=>e+t.total,0);if(!t.length)return{text:"📊 هنوز آزمونی ثبت نشده تا پروفایلت را تحلیل کنم.\nیک آزمون کوتاه بده (مثلاً «آزمون ترکیبی» یا «آزمون تطبیقی») تا از آن پس ضعیف‌ترین و قوی‌ترین مهارت‌هایت را بشناسم و برنامهٔ شخصی بسازم! 🎯",chips:["آزمون تطبیقی 🎯","آزمون ترکیبی 🎯","برنامهٔ هفتگی"],link:{href:"/review",label:"آزمون جامع 📝"}};let i=t.slice(0,3),r=t[t.length-1];return{text:[`📊 پروفایل یادگیری تو (${(0,m.f)(a)} سؤال در ${(0,m.f)(e.quizzes)} آزمون، ${(0,m.f)(e.translations)} تمرین جمله و ${(0,m.f)(e.dictations)} دیکته):`,`• میانگین دقت: ${(0,m.f)(l)}٪ • سطح برآوردی: ${e.quizzes<2?"هنوز دادهٔ کافی برای برآورد سطح نیست":l>=88?"B2–C1":l>=75?"B1–B2":l>=60?"A2–B1":"A1–A2"}`,`🎯 سه نقطهٔ تمرکز بعدی:`,...i.map((e,t)=>`  ${t+1}) ${e.label}: ${(0,m.f)(e.pct)}٪ (${(0,m.f)(e.correct)}/${(0,m.f)(e.total)})`),`💪 قوی‌ترین مهارت ثبت‌شده: ${r.label} (${(0,m.f)(r.pct)}٪)`,...n.length?[`🧭 هنوز آزمون نشده: ${n.slice(0,3).map(e=>lN[e].label).join("، ")}`]:[],`
پیشنهاد من: \xabآزمون تطبیقی بگیر\xbb تا سؤال‌ها دقیقاً از همان ${i[0].label} بیایند، و \xabبرنامهٔ هفتگی\xbb را بپرس تا زمانت را بر اساس همین عددها بچینم.`].join("\n"),chips:["آزمون تطبیقی 🎯","برنامهٔ هفتگی","ضعفم چیه؟","آزمونش بگیر 📝"],link:{href:i[0].link,label:`مرور ${i[0].label} 📚`}}}();return{text:e.text,chips:e.chips,link:e.link,ctx:null}}if(/برنامهٔ هفتگی من|برنامه شخصی من|برنامهٔ من|چی بخوانم|قدم بعدی چیه/.test(t)){let e=lB(),{tested:t,untested:n,overall:l}=lZ(e),a=t.slice(0,2).map(e=>e.key),i=a.length?a:n.slice(0,2),r=i.map(e=>lN[e].label);return{text:`🗓️ برنامهٔ هفتگیِ شخصی تو (بر اساس ${(0,m.f)(e.quizzes)} آزمون و دقت ${(0,m.f)(l)}٪):
• شنبه و دوشنبه: ۱۰ دقیقه تمرین \xab${r[0]||"واژگان"}\xbb + ۵ جملهٔ تازه
• یکشنبه و چهارشنبه: ۱۰ دقیقه \xab${r[1]||"تلفظ"}\xbb + یک آزمون ۵ سؤالی
• سه‌شنبه: ۱ داستان کوتاه بلند بخوان و ۳ جملهاش را تکرار کن
• پنجشنبه: \xabآزمون تطبیقی 🎯\xbb تا ببینم ضعف‌ها کم شده یا نه
• جمعه: مرور غلط‌ها + جشنِ یک هفته استمرار 🌟
هر بار که آزمون بدهی، این برنامه خودکار با پروفایلت به‌روز می‌شود.`,chips:["آزمون تطبیقی 🎯","پروفایلم رو تحلیل کن 📊","از من آزمون بگیر 📝"],link:i[0]?{href:lN[i[0]].link,label:`شروع با ${lN[i[0]].label} 🚀`}:void 0,ctx:null}}return null}(n);if(l){l.startQuiz?.length?(eQ(l.startQuiz,l.text),l.adaptive&&et("آزمون تطبیقی 🎯")):eD({role:"tutor",text:l.text,link:l.link}),C(l.chips);return}if(/مرور غلط‌ها|غلط‌های آزمون/.test(n)&&en.length)return void eD({role:"tutor",text:`📌 نکته‌هایی که در آزمون آخر لغزید:
${en.slice(0,5).map((e,t)=>`${t+1}) ${e}`).join("\n")}

هر یک را یک بار بلند بخوان، بعد دوباره آزمون بده! 💪`});if(N){let e=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),t=e(N.en).split(" ").filter(Boolean),l=e(n).split(" ").filter(Boolean),a=t.filter(e=>l.includes(e)).length,r=t.length?a/t.length:0,s=l.filter(e=>!t.includes(e)).length;if(r>=.75&&l.length>=t.length-2&&s<=Math.max(2,t.length/2)){(0,nF.P)(20,"tutor"),lH(!0),(0,nF.k)(N.en),eD({role:"tutor",text:`🎉 آفرین! جملهٔ درست:
✅ ${N.en}
(${N.fa})
💡 ${N.tip}`,speakEn:N.en,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}}),W(null),C(["✍️ تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"]);return}let o=N.tries+1,f=function(e,t,n,l){let a,r=lK(e),s=lK(t),o=new Set(s),f=new Set(r),h=s.filter(e=>f.has(e)).length,u=r.length?h/r.length:0,b=s.length?h/s.length:0,c=Math.round(100*Math.max(u+b?2*u*b/(u+b):0,.95*(1-(0,i.W)(lR(e),lR(t))/Math.max(lR(e).length,lR(t).length,1)))),p=c>=78,$=[],x=[],d=(e,t)=>{$.includes(e)||($.push(e),x.push(t?`${lP[e]} ${t}`:lP[e]))},m=s.filter(e=>!f.has(e)),g=r.filter(e=>!o.has(e));for(let[e,t]of Object.entries(lJ)){if(o.has(t)&&f.has(e)&&!f.has(t)){a=`فعل \xab${e}\xbb در گذشته \xab${t}\xbb می‌شود.`;break}if(o.has(e)&&f.has(t)&&!f.has(e)){a=`اینجا شکل \xab${e}\xbb لازم است، نه \xab${t}\xbb.`;break}}if(m.length>0){let e=m.filter(e=>!lU.has(e));e.length&&d("واژهٔ گمشده",`واژه‌های \xab${e.slice(0,3).join("، ")}\xbb در جملهٔ الگو هست.`),m.some(e=>["a","an","the"].includes(e))&&d("حرف تعریف");let t=m.filter(e=>lD.includes(e));t.length&&d("حرف اضافه",`اینجا \xab${t[0]}\xbb لازم است.`);let n=m.filter(e=>/[a-z]+s$/.test(e)&&!["is","was","does","has","this","hus"].includes(e));n.length&&d("جمع",`شکل جمع \xab${n[0]}\xbb را بیاور.`),!s.some(e=>/ed$/.test(e)||lQ.has(e))||a||r.some(e=>/ed$/.test(e)||lQ.has(e))||d("زمان و فعل","جمله درگذشته است، فعل راگذشته کن.")}if(g.length>0){let e=g.filter(e=>!lU.has(e));e.length&&d("واژهٔ اضافی",`\xab${e.slice(0,2).join("، ")}\xbb در الگو نیست.`);let t=g.filter(e=>lD.includes(e)),n=s.filter(e=>lD.includes(e));t.length&&n.length&&t.some(e=>!n.includes(e))&&d("حرف اضافه")}for(let e of(a&&d("زمان و فعل",a),g.filter(e=>e.length>2))){let t=m.find(t=>t.length>2&&2>=(0,i.W)(e,t));if(t){d("امل",`\xab${e}\xbb نزدیک به \xab${t}\xbb است.`);break}}let k=s.filter(e=>f.has(e)&&!lU.has(e)).map(e=>({w:e,i:s.indexOf(e),j:r.indexOf(e)})),w=0;for(let e=0;e<k.length;e++)for(let t=e+1;t<k.length;t++)k[e].i>k[t].i&&k[e].j<k[t].j&&w++;k.length>=3&&w>=2&&d("ترتیب کلمات"),$.length||p||d("واژهٔ گمشده","یک بار جملهٔ درست را بلند بخوان و دوباره بنویس.");let y=p?"✅ عالی! حالا همین جمله را با لحجهٔ 🇺🇸 و 🇬🇧 بلند بگو تا دهانت به آن عادت کند.":`💡 الگو: ${n||t}
${l||"قبل از نوشتن، ترتیبِ فکر را درست بچین."}`;return{score:c,tags:$,notes:x,target:t,got:e.trim(),natural:t,passed:p,nextHint:y}}(n,N.en,N.formula,N.tip);lH(!1),o>=2?((0,nF.k)(N.en),eD({role:"tutor",text:`💪 نزدیک بود! تشخیص من (${(0,m.f)(f.score)}٪):
${f.tags.length?f.notes.map(e=>`• ${e}`).join("\n")+"\n":""}✅ الگوی درست: ${N.en}
(${N.fa})
💡 ${N.tip}

همین جمله را ۳ بار بلند بگو، بعد تمرین بعدی!`,speakEn:N.en}),W(null),C(["✍️ تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"])):(eD({role:"tutor",text:`🤔 هنوز یک چیز کم است! تشخیص من (${(0,m.f)(f.score)}٪):
${f.tags.length?f.notes.map(e=>`• ${e}`).join("\n")+"\n":""}یادآوری: ${N.formula}
معنی: \xab${N.fa}\xbb
یک بار دیگر امتحان کن 💡`}),W({...N,tries:o}));return}if(/تمرین ترجمه|تمرین جمله|جمله.?سازی|ترجمه بده|ساخت جمله تمرین/i.test(n)){let e=l1(F.z);W({id:e.id,fa:e.exFa,en:e.exEn,formula:e.formula,tip:e.tip,tries:0}),eD({role:"tutor",text:`✍️ تمرین جمله‌سازی (${e.level}):
این فکر را به انگلیسی بساز:
\xab${e.exFa}\xbb

یادآوری: ${e.formula}
فقط جملهٔ انگلیسی را بنویس، من تصحیح می‌کنم! 🎯`});return}if(/دیکته|املا بگیر|گوش بده و بنویس/.test(n))return void eR();if(eV)return void(e=>{if(!eV)return;if(/تمام|توقف|بسه|پایان/.test(e)){eG(null),eD({role:"tutor",text:"آفرین بازیگر! 🎭 کارت عالی بود. فردا یک نقش تازه؟"}),C(["بازی نقش 🎭","از من آزمون بگیر 📝","یه داستان بگو 📖"]);return}let t=eM[eV.key],n=eV.step+1;if(n>=t.turns.length){eG(null),(0,nF.P)(15,"tutor"),eD({role:"tutor",text:"👏 bravo! نمایش تمام شد! +۱۵ XP گرفتی. حالا همین مکالمه را با یک دوست واقعی اجرا کن!",link:{href:"/dialogues",label:"مکالمه‌های بیشتر 💬"}}),C(["بازی نقش 🎭","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]);return}eG({...eV,step:n}),eX(t.turns[n]),C(n+1>=t.turns.length?["پایان 🎬"]:["بعدی ▶","تمام ⏹"])})(n);{var w;let e=(w=n,/بازی نقش|نقش.*بازی|roleplay/i.test(w)?/مدرسه|school|کلاس/.test(w)?"school":/رستوران|غذا|restaurant|pizza/.test(w)?"restaurant":(/فروشگاه|خرید|مغازه|shop|store/.test(w),"shop"):null);if(e){let t;return void(t=eM[e],eG({key:e,step:0}),eD({role:"tutor",text:`${t.title}
من \xab${t.role}\xbb هستم، تو خودت باش! بعد از هر جمله من، تو هم بلند تکرار کن بعد بنویس \xabبعدی\xbb 🗣️`}),eX(t.turns[0]),C(["بعدی ▶","تمام ⏹"]))}}if(/تدریس|قدم.?به.?قدم|درس بده/.test(n))return void(()=>{let e=ed((0,nF.D)(),eO),t=em(e.level,e.pos);if(!t)return;let{b:n,u:l}=t,a=l.vocab.slice(0,4),i=[];a.forEach(e=>i.push({t:"word",en:e.en,fa:e.fa,ph:e.ph,exEn:e.exEn,emoji:e.emoji})),(0,nF.Z)([...a]).slice(0,2).forEach(e=>{let t=(0,nF.Z)([e.fa,...(0,nF.Z)(l.vocab.filter(t=>t.en!==e.en)).slice(0,3).map(e=>e.fa)]);i.push({t:"wq",en:e.en,fa:e.fa,options:t,answer:t.indexOf(e.fa)})}),i.push({t:"story",text:l.storyEn.split(".").slice(0,2).join(". ").trim()+"."});let r=l.questions.find(e=>"reading"===e.kind)??l.questions[0];i.push({t:"sq",q:{...r,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),i.push({t:"gram"});let s=l.questions.find(e=>"grammar"===e.kind)??l.questions[1]??l.questions[0];i.push({t:"gq",q:{...s,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),i.push({t:"done"}),L({pick:e,steps:i,i:0,picked:null,score:0,checks:0}),eD({role:"tutor",text:`📖 باشه! قدم‌به‌قدم درس \xab${e.titleFa}\xbb (${e.bookFa}) را با هم می‌خوانیم:${e.review?"\n(مرور دوباره برای قوی‌تر شدن! 💪)":""}
قدم ۱ از ${i.length}: واژه‌ها! خوب گوش بده و تکرار کن 🗣️`,speakEn:a[0]?.en}),a[0]&&(0,nF.k)(a[0].en)})();if(/آزمون متضاد|تست متضاد|کوییز متضاد|متضاد.*آزمون/.test(n))return void eQ(function(e=5){let t=[...eC];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t.slice(0,e).map(e=>{let t=eC.filter(t=>t[3]!==e[3]).map(e=>e[3]);for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}let n=[e[3],...t.slice(0,3)];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return{qEn:`What is the opposite of "${e[0]}"?`,qFa:`متضاد \xab${e[0]}\xbb چیست؟`,options:n,answer:n.indexOf(e[3]),explainFa:`${e[0]} یعنی ${e[1]} و متضادش ${e[2]} یعنی ${e[3]}.`,bookFa:"معلم هوشمند",unitFa:"متضادها",level:0,pos:0}})}(5),"باشه! 🎯 ۵ سوال متضاد می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!");if(/آزمون (?:فعل|افعال) عبارتی|تست (?:فعل|افعال) عبارتی|کوییز (?:فعل|افعال) عبارتی/.test(n))return void eQ(T(5),"باشه! 🧩 ۵ سوال فعل عبارتی می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!");if(/آزمون (?:کلمات|واژه.?های) (?:اشتباه|گیج.?کننده)|آزمون فرق|تست فرق کلمات|کوییز کلمات/.test(n))return void eQ(B(5),"باشه! 🔀 ۵ سوال کلمات گیج‌کننده می‌پرسم. کلمهٔ درست را انتخاب کن!");if(/آزمون زمان|تست زمان|کوییز زمان|آزمون ۱۲ زمان|آزمون 12 زمان/.test(n))return void eQ(O(5),"باشه! 🕰️ ۵ سوال زمان‌ها می‌پرسم. زمان درست را انتخاب کن!");if(/آزمون (?:افعال )?بی.?قاعده|تست (?:افعال )?بی.?قاعده|کوییز افعال/.test(n))return void eQ(H(5),"باشه! 📕 ۵ سوال فعل بی‌قاعده می‌پرسم. شکل درست را انتخاب کن!");if(/آزمون اشتباه|تست اشتباه|آزمون غلط|کوییز اشتباه/.test(n))return void eQ(Z(5),"باشه! 🚫 ۵ سوال از اشتباه‌های رایج می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:هم.?نشینی|ترکیب)|تست (?:هم.?نشینی|ترکیب)|کوییز (?:هم.?نشینی|ترکیب)/.test(n))return void eQ(P(5),"باشه! 🧱 ۵ سوال هم‌نشینی می‌پرسم. ترکیب درست را انتخاب کن!");if(/آزمون (?:حرف اضافه|حروف اضافه)|تست (?:حرف اضافه|حروف اضافه)|کوییز (?:حرف اضافه|حروف اضافه)/.test(n))return void eQ(U(5),"باشه! 📍 ۵ سوال حرف اضافه می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:کلمه.?های? ربط|کلمات ربط|پیوند)|تست (?:کلمه.?های? ربط|کلمات ربط|پیوند)|کوییز (?:کلمه.?های? ربط|کلمات ربط|پیوند)/.test(n))return void eQ(D(5),"باشه! 🔗 ۵ سوال کلمه‌های ربط می‌پرسم. جای خالی را پر کن!");if(/آزمون (?:الگوی فعل|مصدر|gerund)|تست (?:الگوی فعل|مصدر)|کوییز (?:الگوی فعل|ing)/.test(n))return void eQ(Q(5),"باشه! 🧩 ۵ سوال الگوی فعل می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:ساختار جمله|ترتیب کلمات|جمله.?سازی)|تست (?:ساختار جمله|جمله.?سازی)|کوییز (?:ساختار جمله|جمله.?سازی)/.test(n))return void eQ(J(5),"باشه! 🏗️ ۵ سوال ساختار جمله می‌پرسم. جملهٔ درست را انتخاب کن!");if(/آزمون (?:ساخت واژه|پیشوند|پسوند|ریشه)|تست (?:ساخت واژه|پیشوند|پسوند|ریشه)|کوییز (?:ساخت واژه|پیشوند|پسوند|ریشه)/.test(n))return void eQ(R(5),"باشه! 🧬 ۵ سوال ساخت واژه می‌پرسم. معنی درست را انتخاب کن!");if(/آزمون (?:امل|هجی)|تست (?:امل|هجی)|کوییز (?:امل|هجی)/.test(n))return void eQ(K(5),"باشه! 🔤 ۵ سوال املا می‌پرسم. شکل درست را انتخاب کن!");if(/آزمون (?:تلفظ|جفت صدا)|تست (?:تلفظ|جفت صدا)|کوییز (?:تلفظ|جفت صدا)/.test(n))return void eQ(V(5),"باشه! 🎧 ۵ سوال تلفظ مقایسه‌ای می‌پرسم. معنی درست را انتخاب کن!");if(/آزمون (?:نوشتار|کلمات کلیدی)|تست نوشتار|کوییز نوشتار/.test(n))return void eQ(G(5),"باشه! ✉️ ۵ سوال عبارت‌های نوشتاری می‌پرسم. عبارت مناسب را انتخاب کن!");if(/آزمون (?:درک مطلب|خواندن|متن)|تست (?:درک مطلب|خواندن)|کوییز (?:درک مطلب|خواندن)/.test(n))return void eQ(X(5),"باشه! 📖 ۵ سوال درک مطلب از متن‌های درجه‌بندی‌شده می‌پرسم!");if(/آزمون (?:آمریکایی|بریتانیایی|US|UK|تفاوت لهجه)/i.test(n))return void eQ((0,_.K)(5),"باشه! 🇺🇸🇬🇧 ۵ سوال دربارهٔ تفاوت آمریکایی و بریتانیایی می‌پرسم!");if(/آزمون (?:آکادمیک|حرفه‌ای|تخصصی|آیلتس)/.test(n))return void eQ((0,A.T)(5),"باشه! 🎓 ۵ سوال از واژگان آکادمیک و حرفه‌ای می‌پرسم!");if(/آزمون (?:گفتار پیوسته|آهنگ|تکیه|صداهای پیوسته)/.test(n))return void eQ((0,q.U)(5),"باشه! 🎙️ ۵ سوال از قواعد گفتار پیوسته و آهنگ صدا می‌پرسم!");if(/آزمون ترکیبی|آزمون جامع|تست ترکیبی/.test(n))return void eQ(Y(5),"باشه! 🎯 ۵ سوال ترکیبی از موضوعات گوناگون می‌پرسم!");if(/آزمون آزمایشی|آزمون سطح.?بندی|mock exam/i.test(n)){let e=lv(n,{done:(0,nF.D)(),cefr:eO,ctx:eN});if(e&&e.link?.href==="/mock-exam"){eW(e.ctx),eD({role:"tutor",text:e.text,link:e.link}),C(e.chips);return}}if(/آزمون|تست|کوییز|امتحان|از من (?:یک )?سوال بپرس/.test(n)){let e=function(e,t=5){let n=[{re:/سخت|پیشرفته|سطح (۴|4|۵|5|۶|6)|B1|A2\+/,levels:[4,5,6],label:"سخت (سطح ۴ تا ۶)"},{re:/متوسط|سطح (۲|2|۳|3)|A1|A2/,levels:[2,3],label:"متوسط (سطح ۲ و ۳)"},{re:/آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/,levels:[0,1],label:"آسان (استارتر و سطح ۱)"}].find(t=>t.re.test(e));if(!n)return null;let l=[];a.f.forEach(e=>{n.levels.includes(e.level)&&e.units.forEach(t=>t.questions.forEach(n=>l.push({...n,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})))});let i=[...l];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return{list:i.slice(0,t),label:n.label}}(n);return e?void eQ(e.list,`باشه! 🎯 ۵ سوال ${e.label} می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!`):void eQ()}let I=(0,nF.D)(),z=(0,nF.F)(),M={done:I,cefr:eO,ctx:eN,name:z.name,stats:{done:Object.keys(I).length,streak:z.streak||0}},S=lv(n,M);if((!S||S.noMatch)&&(S=function(e,t={}){let n=e.trim(),l=t.ctx??null,p=(e,t)=>({...e,ctx:t});if(!n)return p({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:ep},l);let m=ea(n);if(m)return p(m,l);if(l?.kind==="word"){let e=eE(l.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(n)){let t=ex(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return p({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:ew(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(n))return p({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},l);if(e&&/املا|هجی|اسپل/.test(n))return p({text:`✍️ املای \xab${e.en}\xbb:
${e$(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:e$(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(n)){let t=ex(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return p({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:ew(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},l)}}if(l?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(n)){let e=em(l.level,l.pos);if(e){let{b:t,u:n}=e,a=n.gExplain.split(".")[0]+".";return p({text:`🧠 خیلی ساده: ${a}
مثال: ${n.gEx[0]?.en} یعنی \xab${n.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},l)}}if(l?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(n)){let e=em(l.level,l.pos);if(e){let{b:t,u:n}=e,a=n.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return p({text:`🧠 ${n.gFa} — توضیح کامل:
${n.gExplain}

همه مثال‌ها:
${a}`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},l)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(n))return p({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(n)&&!(eE(n)??ec(n))){let e=(0,r.Q)();return p({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(n))return p({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(n))return p({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(n))return p({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(n))return p({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(n))return p({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(n)){let e=ed(t.done??{},t.cefr);return p({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},l)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(n))return p({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},l);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(n)){let e=r.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,r.Q)();return p({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(n))return p({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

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

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:ep},l);if(/^(سلام|hi|hello|درود|hey)/i.test(n))return p({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:ep},l);let w=n.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(w){let e=w[1].replace(/[؟?!.]+$/,"").trim(),t=eE(e);if(t)return p({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${ey(t)}`,speakEn:t.exEn,link:ew(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let n=(0,h.n)(e);if(n){let t=n.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return p({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${n.titleFa}\xbb 👇`,speakEn:n.lines[0]?.en,link:{href:`/situations#${n.id}`,label:`دیدن \xab${n.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}return p({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},l)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(n)){let e=f.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return p({text:`🗂️ واژه‌نامهٔ موضوعی: ${f.r.length} واژهٔ تازه در ${f.D.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},l)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(n)){let e=(0,h.n)(n)??(0,h.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return p({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(n))return p({text:`✍️ تمرین نوشتن: ${u.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${u.i[0].titleFa}\xbb و \xab${u.i[u.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(n))return p({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(n))return p({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},l);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(n)){let e=0,t=0,n=0;a.f.forEach(l=>l.units.forEach(l=>{e+=l.vocab.length,t+=1,n+=l.questions.length}));let i=h.j.reduce((e,t)=>e+t.lines.length,0);return p({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+f.r.length} واژه (${e} کتاب + ${f.r.length} موضوعی)
• 📖 ${t} درس و داستان
• 📝 ${n} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${s.H.length} جملهٔ کاربردی + ${i} جملهٔ موقعیتی در ${h.j.length} موقعیت
• 🧩 ${o.J.length} اصطلاح • 💡 ${r.v.length} نکته • ✍️ ${u.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},l)}if(n.includes("کلمه روز")||n.includes("کلمه امروز")){let e=eF();return p({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:ew(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(n)||n.includes("یادم بده")){let e,t=(e=ek())[Math.floor(Math.random()*e.length)];return p({text:`🎲 کلمه شانسی: ${t.en} یعنی \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})`,speakEn:t.en,link:ew(t),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:t.en})}if(n.includes("مرسی")||n.includes("ممنون")||n.includes("تشکر"))return p({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:ep},l);if(n.includes("تلفظ مثال")||"🔊"===n)return p({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:ep},l);let j=function(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let n=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),l=n(t[1]),a=n(t[2]);return l&&a?[l,a]:null}(n);if(j){let e=eE(j[0]),t=eE(j[1]);if(e&&t)return p({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let n=e??t,l=e?j[1]:j[0];if(n)return p({text:`⚖️ \xab${l}\xbb هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی \xab${n.en}\xbb را خوب بلدم:
• ${n.en} یعنی \xab${n.fa}\xbb ${n.emoji}
  مثال: ${n.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:n.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(n)){let e=n.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),l=t?eE(t):null;if(l)return p({text:`✍️ با \xab${l.en}\xbb جمله بساز:
الگو: ${l.exEn}
(${l.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:l.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:l.en})}{let e=n.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!l&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(n)){let t=eE(e[1]);if(t)return p({text:`✍️ املای \xab${t.en}\xbb:
${e$(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:e$(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(n)){let e=ed(t.done??{},t.cefr);return p({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},l)}if(/سطح من|سطحم/.test(n)){let e=t.cefr;return p({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},l)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(n))return p({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},l);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(n)){let e=(0,r.Q)();return p({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${r.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},l)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(n)){let e=ed(t.done??{},t.cefr),n=eF();return p({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${n.en} یعنی \xab${n.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(n)){let e=(0,r.Q)(),n=t.name&&"زبان‌آموز"!==t.name?t.name:"عزیزم";return p({text:`🤗 اشکالی ندارد ${n}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},l)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(n))return p({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l);{let e=n.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=eE(e[1]);if(t)return p({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(n))return p({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(n)&&/\s/.test(n.trim())&&n.trim().length>=6){var F;let e,t,a,i,r=(F=n.trim(),e=[],a=t=F.replace(/\s+/g," ").trim(),/\bi\b/.test(a)&&(a=a.replace(/\bi\b/g,"I"),e.push("«i» تنها همیشه بزرگ نوشته می‌شود: I")),i=a,(a=a.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==i&&e.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(a)&&(a=a[0].toUpperCase()+a.slice(1),e.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(a)||(a+=".",e.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:a,notes:e,changed:a!==t});return r.changed?p({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${r.text}
${r.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:r.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l):p({text:`🌟 جمله‌ات عالی است: \xab${n.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:n.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(n))return p({text:`🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},l);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(n))return p({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},l);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(n))return p({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/صفت‌ها|adjectives|دنیای صفت/.test(n)||/صفت/.test(n)&&!/تفضیلی|عالی|مقایسه|برترین/.test(n))return p({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},l);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=ej(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return p({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(n)){let e=function(){let e=0,t=0;try{let n=(0,i.U)();a.f.forEach(l=>l.units.forEach(a=>a.vocab.forEach(a=>{t++;let i=n[`${l.slug}:${a.en}`];(!i||Date.now()>=i.next)&&e++})))}catch{t=720,e=720}return{due:e,total:t}}(),n=ed(t.done??{},t.cefr);return p({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${n.titleFa}\xbb (${n.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},l)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(n)){let e=t.stats??{done:Object.keys(t.done??{}).length,streak:0},n=ed(t.done??{},t.cefr);return p({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${n.titleFa}\xbb از ${n.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*n.level+n.pos}`,label:`ادامه \xab${n.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},l)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(n)){let e=a.f[Math.floor(2*Math.random())],t=e.units[Math.floor(Math.random()*e.units.length)],n=t.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),l=t.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return p({text:`🌙 قصه شب: \xab${t.sFaTitle}\xbb
${n}
${l}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:n,link:{href:`/learn/${100*e.level+t.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:t.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(n))return p({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(n))return p({text:`📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},l);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(n)){let e=function(e=5){let t=[];try{let n=(0,i.U)();a.f.forEach(l=>l.units.forEach(a=>a.vocab.forEach(a=>{if(t.length>=e)return;let i=n[`${l.slug}:${a.en}`];i&&(i.box??0)===0&&t.push({en:a.en,fa:a.fa})}))),a.f.forEach(l=>l.units.forEach(a=>a.vocab.forEach(a=>{t.length>=e||n[`${l.slug}:${a.en}`]||t.some(e=>e.en===a.en)||t.push({en:a.en,fa:a.fa})})))}catch{}return t.slice(0,e)}(5);return 0===e.length?p({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},l):p({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(n)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return p({text:`📅 امروز ${t} است!
به انگلیسی: ${n}
حالا بلند بگو: Today is ${n}! 🗣️`,speakEn:`Today is ${n}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},l)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(n)){let e=eI[Math.floor(Math.random()*eI.length)];return p({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},l)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(n))return p({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(n))return p({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},l);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(n))return p({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},l);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(n))return p({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},l);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(n))return p({text:`📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},l);{let e=n.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),n=ez(t);if(n)return p({text:`🔗 \xab${t}\xbb:
• ${n[0]} یعنی \xab${n[1]}\xbb 🤝
• ${n[2]} یعنی \xab${n[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${n[0]}. ${n[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l);let a=eC[Math.floor(Math.random()*eC.length)];return p({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${a[0]} یعنی \xab${a[1]}\xbb 🤝
• ${a[2]} یعنی \xab${a[3]}\xbb ⚡`,speakEn:`${a[0]}. ${a[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(n))return p({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},l);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(n))return p({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},l);{let e=n.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,n=e[1].trim(),a=(t=n.toLowerCase().trim(),ek().find(e=>e.en.toLowerCase()===t)??null);if(a)return p({text:`✅ آفرین! املای \xab${a.en}\xbb کاملاً درست است!
یعنی \xab${a.fa}\xbb ${a.emoji}
مثال: ${a.exEn}`,speakEn:a.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:a.en});let r=function(e,t=2){let n=e.toLowerCase().trim(),l=null,a=99;for(let e of ek()){let t=(0,i.W)(n,e.en.toLowerCase());t<a&&(a=t,l=e)}return a<=t?l:null}(n);return r?p({text:`🔍 نزدیک بود! \xab${n}\xbb غلط است.
✅ درستش: ${r.en} یعنی \xab${r.fa}\xbb
مثال: ${r.exEn}`,speakEn:r.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:r.en}):p({text:`🤔 \xab${n}\xbb را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(n)){let e=eE(n)??ec(n);if(e)return p({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:ew(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(n))return p({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(n))return p({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(n))return p({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},l);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(n))return p({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(n))return p({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(n))return p({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},l);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(n))return p({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},l);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(n))return p({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(n))return p({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/شرطی|conditional|if .* would/.test(n))return p({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مجهول|passive|معلوم/.test(n))return p({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(n))return p({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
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
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},l);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(n))return p({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(n))return p({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},l);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(n))return p({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},l);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(n))return p({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(n))return p({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کی), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},l);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(n))return p({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},l);if(/خواب|sleep|استراحت|مغز/.test(n))return p({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(n))return p({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},l);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(n))return p({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(n))return p({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);let I=eE(n);if(I)return p({text:`📖 ${I.en}
معنی: \xab${I.fa}\xbb
تلفظ: ${I.ph}
مثال: ${I.exEn}
(${I.exFa})
${ey(I)}`,speakEn:I.en,link:ew(I),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:I.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=ej(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return p({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(n.includes("داستان")||n.includes("قصه")){let e,t,l,i,r=(e=ev(n),t=-1,l=0,i=0,(a.f.forEach((n,a)=>n.units.forEach((n,r)=>{let s=`${n.sFaTitle} ${n.sEnTitle} ${n.titleFa} ${n.themeFa}`,o=0;for(let t of e)t.length>1&&s.includes(t)&&(o+=2*t.length);o>t&&(t=o,l=a,i=r)})),t<2)?null:{b:a.f[l],u:a.f[l].units[i]});if(r){let e=r.u.storyEn.split(".")[0]+".";return p({text:`📖 \xab${r.u.sFaTitle}\xbb (${r.u.sEnTitle})
${e}
${r.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:e,link:{href:`/learn/${100*r.b.level+r.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:r.b.level,pos:r.u.position})}let s=a.f[Math.floor(Math.random()*a.f.length)],o=s.units[Math.floor(Math.random()*s.units.length)],f=o.storyEn.split(".")[0]+".";return p({text:`📖 بذار یه داستان برات بگویم: \xab${o.sFaTitle}\xbb
${f}
${o.storyFa.split(".")[0]}.`,speakEn:f,link:{href:`/learn/${100*s.level+o.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:s.level,pos:o.position})}let C=function(e){let t=e.replace(/[۰-۹]/g,e=>eb[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)),n=null,l=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(l?n=Math.min(5,Math.max(0,parseInt(l[1],10))):/استارتر|starter/i.test(t)&&(n=0),null===n)return null;let a=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return a?{level:n,pos:Math.min(15,Math.max(1,parseInt(a[1],10)))}:null}(n);if(C){let e=em(C.level,C.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(n)){let t=function(e,t,n=5){let l=em(e,t);if(!l)return[];let a=[...l.u.questions.map(e=>({...e,bookFa:l.b.titleFa,unitFa:l.u.titleFa,level:l.b.level,pos:l.u.position}))];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return a.slice(0,n)}(e.b.level,e.u.position,5);if(t.length)return{...p({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:t}}return p({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},l)}}if(/اشتباه|غلط/.test(n)&&!/املا|هجی|اسپل/.test(n)){let e=function(e=5){try{if(!window.localStorage)return[];let t=new Set;for(let e=0;e<window.localStorage.length;e++){let n=window.localStorage.key(e)||"";if(n.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(n)||"[]").forEach(e=>{e&&e.qEn&&t.add(e.qEn)})}catch{}}if(!t.size)return[];let n=[];a.f.forEach(e=>e.units.forEach(l=>l.questions.forEach(a=>{t.has(a.qEn)&&n.push({...a,bookFa:e.titleFa,unitFa:l.titleFa,level:e.level,pos:l.position})})));let l=[...n];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,e)}catch{return[]}}(5);return e.length?{...p({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:e}:p({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},l)}let z=ec(n);if(z)return p({text:`🔍 منظورت \xab${z.en}\xbb بود؟
معنی: \xab${z.fa}\xbb
تلفظ: ${z.ph}
مثال: ${z.exEn}
(${z.exFa})
${ey(z)}`,speakEn:z.en,link:ew(z),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:z.en});let M="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";l?.kind==="word"?M=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:l?.kind==="grammar"?M=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:l?.kind==="story"&&(M=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`);let S=function(e){let t=e.trim();if(!t)return null;let n=(t.toLowerCase().match(/[a-z][a-z'-]{2,}/g)??[]).slice(0,4),l=(t.match(/[\u0600-\u06FF]{2,}/g)??[]).filter(e=>!["چیست","یعنی","معنی","چطور","بگو","لطفا","می","شود","کن","چه","چیه","را","به","از","که","با","برای","یک","من","تو","او","ما","شما","این","آن","ها","های","است","نیست","دارم","داری","دارد","می‌خواهم","میخواهم"].includes(e)).slice(0,3);if(!n.length&&!l.length)return null;let a=e=>n.some(t=>e.toLowerCase().includes(t)),r=e=>l.some(t=>e.includes(t)),u=(e,t)=>a(e)||r(t),p=eu().filter(e=>u(e.en,e.fa)).slice(0,2),m=p.length?[]:f.r.filter(e=>u(e.en,e.fa)).slice(0,2),w=o.J.filter(e=>u(e.en,e.fa)).slice(0,3),j=g.x.filter(e=>u(e.en,e.fa)).slice(0,3),F=k.T.filter(e=>u(e.en,e.fa)).slice(0,3),I=$.o.filter(e=>u(e.word,e.fa)).slice(0,3),C=E.g.filter(e=>a(e.wrong)||a(e.right)).slice(0,2),z=d.C.filter(e=>u(e.title,e.fa)||r(e.why)).slice(0,2),M=b.H.filter(e=>a(e.qEn)||a(e.aEn)||r(e.qFa)).slice(0,2),S=c.e.filter(e=>a(e.neutral)||r(e.fa)||a(e.formal)).slice(0,2),_=x.N.filter(e=>a(e.a.w)||a(e.b.w)).slice(0,2),A=[...s.H,...ei.K,...er.W].filter(e=>u(e.en,e.fa)).slice(0,3),q=h.j.flatMap(e=>e.lines.filter(e=>u(e.en,e.fa)).map(t=>({...t,titleFa:e.titleFa,id:e.id}))).slice(0,3),L=es.u.filter(e=>r(e.t)||r(e.d)).slice(0,2),N=y.V.filter(e=>a(e.en)||r(e.fa)).slice(0,1),W=v.B.filter(e=>n.some(t=>[e.b,e.p,e.pp].includes(t))).slice(0,2),T=eo.q.filter(e=>a(e.titleEn)||r(e.titleFa)).slice(0,1);if(0===p.length+m.length+w.length+j.length+F.length+I.length+C.length+z.length+M.length+S.length+_.length+A.length+q.length+L.length+N.length+W.length+T.length){for(let e of n){if(e.length<4)continue;let t=null,n=3;for(let l of eu()){let a=(0,i.W)(e,l.en.toLowerCase());a<n&&(n=a,t=l)}if(t&&n<=2)return{text:`🔍 منظورت \xab${t.en}\xbb بود؟
معنی: ${t.fa}
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
📚 از ${t.bookFa}`,speakEn:t.en,link:{href:`/learn/${(0,ef.G)(t.level,t.pos)}`,label:"درس مربوطه 📖"},chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]}}return null}let B=[];p.length&&B.push(`📖 واژهٔ کتاب
${p.map(e=>`• ${e.emoji} ${e.en} = ${e.fa} (${e.ph})
  ${e.exEn}
  ${e.exFa}
  📚 ${e.bookFa}`).join("\n")}`),m.length&&B.push(`📦 واژهٔ موضوعی
${m.map(e=>`• ${e.emoji} ${e.en} = ${e.fa} (${e.ph})
  ${e.exEn}`).join("\n")}`),T.length&&B.push(`🧠 گرامر
${T.map(e=>`• ${e.titleFa} (${e.titleEn})
  ${e.formula}
  ${e.examples[0]?.en??""}`).join("\n")}`),N.length&&B.push(`🕰️ زمان
${N.map(e=>`• ${e.emoji} ${e.fa} (${e.en})
  ${e.formula.pos}
  ${e.examples[0]?.en??""}`).join("\n")}`),W.length&&B.push(`📕 فعل بی‌قاعده
${W.map(e=>`• ${e.b} → ${e.p} → ${e.pp} = ${e.fa}`).join("\n")}`),w.length&&B.push(`🧩 اصطلاح
${w.map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n")}`),j.length&&B.push(`🔗 فعل عبارتی
${j.map(e=>`• ${e.en} = ${e.fa} (${e.meaning})
  ${e.exEn}`).join("\n")}`),F.length&&B.push(`🧱 هم‌نشینی
${F.map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}`).join("\n")}`),_.length&&B.push(`🔀 تفاوت دو کلمه
${_.map(e=>`• ${e.a.w} = ${e.a.fa} / ${e.b.w} = ${e.b.fa}
  ${e.tip}`).join("\n")}`),I.length&&B.push(`🔗 کلمهٔ ربط
${I.map(e=>`• ${e.word} = ${e.fa}
  ${e.exEn}`).join("\n")}`),A.length&&B.push(`🗣️ جملهٔ کاربردی
${A.map(e=>`• ${e.en}
  ${e.fa}`).join("\n")}`),q.length&&B.push(`🎭 موقعیت \xab${q[0].titleFa}\xbb
${q.map(e=>`• ${e.en}
  ${e.fa}`).join("\n")}`),C.length&&B.push(`🚫 اشتباه رایج
${C.map(e=>`❌ ${e.wrong}
✅ ${e.right}
  ${e.fa}`).join("\n")}`),S.length&&B.push(`🎭 جملهٔ آماده
${S.map(e=>`• ${e.fa}: ${e.neutral}`).join("\n")}`),M.length&&B.push(`💬 گفت‌وگوی روزمره
${M.map(e=>`❓ ${e.qEn}
✅ ${e.aEn}`).join("\n")}`),L.length&&B.push(`💡 نکتهٔ یادگیری
${L.map(e=>`• ${e.t}: ${e.d}`).join("\n")}`),z.length&&B.push(`🧠 روش یادگیری
${z.map(e=>`• ${e.fa}: ${e.steps[0]} (${e.time})`).join("\n")}`);let O=p[0]?.exEn??m[0]?.exEn??w[0]?.exEn??j[0]?.exEn??F[0]?.exEn??A[0]?.en??M[0]?.qEn,H=p.length?{href:`/learn/${(0,ef.G)(p[0].level,p[0].pos)}`,label:"درس مربوطه 📖"}:w.length?{href:"/idioms",label:"همهٔ اصطلاح‌ها"}:j.length?{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"}:F.length?{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"}:A.length?{href:"/phrases",label:"همهٔ جمله‌ها"}:q.length?{href:`/situations#${q[0].id}`,label:"همهٔ جمله‌های موقعیت"}:z.length?{href:"/methods",label:"همهٔ روش‌های یادگیری"}:{href:"/search",label:"جست‌وجوی کامل"};return{text:`🔎 از همهٔ بخش‌ها گشتم؛ این‌ها را پیدا کردم:

${B.slice(0,6).join("\n\n")}`,speakEn:O,link:H,chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]}}(n);return p(S?S:{text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${M}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...ep,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"],noMatch:!0},l)}(n,M)),eW(S.ctx),S.noMatch){eD({role:"tutor",text:"🤔 دارم فکر می‌کنم..."}),(async()=>{let t=await lq(n,e.filter(e=>"user"===e.role||"tutor"===e.role).map(e=>({role:e.role,text:e.text})),eO);t?p(e=>{let n=[...e];for(let e=n.length-1;e>=0;e--)if("tutor"===n[e].role&&"🤔 دارم فکر می‌کنم..."===n[e].text){n[e]={role:"tutor",text:`${t}

(پاسخ هوش مصنوعی از سرویس خارجی — ممکن است نیاز به بررسی داشته باشد)`};break}return n}):p(e=>{let t=[...e];for(let e=t.length-1;e>=0;e--)if("tutor"===t[e].role&&"🤔 دارم فکر می‌کنم..."===t[e].text){t[e]={role:"tutor",text:S.text,speakEn:S.speakEn,link:S.link};break}return t}),C(S.chips)})();return}eD({role:"tutor",text:S.text,speakEn:S.speakEn,link:S.link}),C(S.chips),S.speakEn&&(0,nF.k)(S.speakEn),S.startQuiz&&S.startQuiz.length&&eQ(S.startQuiz)},e0=e=>{if(!z||null!==z.picked||z.fin)return;let t=z.list[z.i],n=e===t.answer;n?(0,nF.P)(10,"tutor"):el(e=>[...e,`${t.qFa} → ${t.explainFa.split("\n")[0]}`]),M({...z,picked:e,score:n?z.score+1:z.score})};(0,n.useEffect)(()=>{let e=e=>{let t=e.target;if(t&&("INPUT"===t.tagName||"TEXTAREA"===t.tagName))return;let n=["1","2","3","4"].indexOf(e.key);if(!(n<0)){if(z&&!z.fin&&null===z.picked&&n<z.list[z.i].options.length)return void e0(n);if(S&&null===S.picked){let e=S.steps[S.i];n<("wq"===e.t?e.options.length:"sq"===e.t||"gq"===e.t?e.q.options.length:0)&&eJ(n)}}};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)});let e1=z&&!z.fin?z.list[z.i]:null;return(0,t.jsxs)("div",{className:"max-w-3xl mx-auto px-4 py-6",children:[(0,t.jsxs)("div",{className:"rounded-[2rem] overflow-hidden border shadow-xl bg-white",children:[(0,t.jsxs)("div",{className:"btn-magic text-white px-6 py-4 flex items-center gap-3",children:[(0,t.jsx)("span",{className:"text-4xl anim-wiggle inline-block",children:"🦉"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h1",{className:"font-black text-lg",children:"استاد هوهو — معلم هوشمند تو"}),(0,t.jsxs)("div",{className:"text-[11px] text-white/75 font-bold",children:[(0,m.f)(eS.f.words)," واژه • ",(0,m.f)(eS.f.lessons)," درس • ",(0,m.f)(eS.f.tenses)," زمان • ",(0,m.f)(eS.f.phrasalVerbs)," فعل عبارتی • ",(0,m.f)(eS.f.collocations)," هم‌نشینی • ",(0,m.f)(eS.f.sentenceBuilders)," الگوی جمله • ",(0,m.f)(eS.f.spelling)," املا • ",(0,m.f)(eS.f.readingPassages)," متن • تصحیح جمله ✍️"]})]}),(0,t.jsxs)("span",{className:"mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full",children:["📊 دقت ",(0,m.f)(lZ().overall),"٪"]}),(0,t.jsx)("button",{onClick:()=>{let e=!eZ;eP(e);try{e?localStorage.removeItem(lM):localStorage.setItem(lM,"1")}catch{}},className:"text-[11px] font-black bg-white/20 px-3 py-1 rounded-full hover:bg-white/30",title:"پاسخ هوش مصنوعی از یک سرویس خارجی است و ممکن است نادرست باشد. به‌صورت پیش‌فرض خاموش است.",children:eZ?"🤖 هوش مصنوعی: خاموش (پیش‌فرض)":"🤖 هوش مصنوعی: روشن (خارجی)"})]}),(0,t.jsxs)("div",{className:"h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute",children:[e.map((e,n)=>(0,t.jsxs)("div",{className:`flex ${"user"===e.role?"justify-start flex-row-reverse":"justify-start"}`,children:[(0,t.jsx)("span",{className:"text-2xl ml-2 shrink-0",children:"user"===e.role?"🧒":"🦉"}),(0,t.jsxs)("div",{className:`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${"user"===e.role?"btn-magic text-white":"bg-white border"}`,children:[(0,t.jsx)("div",{className:"font-bold",children:e.text}),(0,t.jsxs)("div",{className:"mt-1.5 flex gap-1.5 flex-wrap",children:[e.speakEn&&(0,t.jsx)(lX.SpeakButtons,{text:e.speakEn,usLabel:"🇺🇸 تلفظ",gbLabel:"🇬🇧 تلفظ"}),e.link&&(0,t.jsx)(l.default,{href:e.link.href,className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-amber-100 text-amber-800"}`,children:e.link.label})]})]})]},n)),e1&&(0,t.jsxs)("div",{className:"bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["سوال ",z.i+1," از ",z.list.length," • ",e1.bookFa]}),(0,t.jsxs)("span",{children:["⭐ ",z.score]})]}),(0,t.jsx)("div",{className:"mt-1 font-black text-sm",children:e1.qFa}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:e1.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:e1.options.map((e,n)=>{let l=null!==z.picked,a=l&&n===e1.answer,i=z.picked===n&&n!==e1.answer;return(0,t.jsxs)("button",{onClick:()=>e0(n),disabled:l,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${a?"border-emerald-400 bg-emerald-50":i?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[lY[n],"."]})," ",e]},n)})}),null!==z.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",e1.explainFa," ",(0,t.jsxs)("span",{className:"text-slate-400",children:["(",e1.unitFa,")"]})]}),(0,t.jsx)("button",{onClick:()=>{if(z)if(z.i+1>=z.list.length){var e,t,n;let l,a;M({...z,fin:!0}),e=/امل|هجی/.test(ee)?"spelling":/تلفظ|جفت صدا/.test(ee)?"pronunciation":/درک مطلب|خواندن/.test(ee)?"reading":/نوشتار|الگوی نوشتاری/.test(ee)?"writing":/US|UK|آمریکایی|بریتانیایی/.test(ee)?"usUk":/آکادمیک/.test(ee)?"academic":/گفتار پیوسته/.test(ee)?"connected":/هم‌نشینی|شنیداری/.test(ee)?"listening":/زمان|ساختار جمله|کلمات ربط|الگوی فعل|ساخت واژه|اشتباه/.test(ee)?"grammar":"vocab",t=z.score,n=z.list.length,a=(l=lB()).skills[e]??{total:0,correct:0,lastAt:""},l.skills[e]={total:a.total+n,correct:a.correct+t,lastAt:new Date().toISOString()},l.quizzes+=1,l.recent=[...l.recent,{date:new Date().toISOString().slice(0,10),skill:e,correct:t,total:n}].slice(-20),lO(l),(0,nF.P)(30,"tutor");let i=z.score>=4?"فوق‌العاده‌ای ستاره من! 🌟":z.score>=2?"خوب بود! یه کم مرور و دوباره! 💪":"اشکالی ندارد! با هم مرور می‌کنیم 📚",r=en.length?`

📌 ${en.length} نکته برای مرور: بگو \xabمرور غلط‌ها\xbb تا تک‌تکشان را ببینی.`:"";eD({role:"tutor",text:`🏁 آزمون${ee?` \xab${ee}\xbb`:""} تمام شد! نمره‌ات: ${z.score} از ${z.list.length}
${i}${r}${z.score<4?"\n\nقدم بعدی: یک بار مرور، سپس آزمون دوباره.":""}`,link:{"املای دشوار 🔤":{href:"/spelling",label:"مرور قواعد املا 🔤"},"تلفظ مقایسه‌ای 🎧":{href:"/minimal-pairs",label:"مرور حداقل جفت‌ها 🎧"},"الگوی نوشتاری ✉️":{href:"/writing-templates",label:"مرور الگوهای نوشتاری ✉️"},"درک مطلب 📖":{href:"/reading",label:"مرور متن‌های خواندنی 📖"},"تفاوت US / UK 🇺🇸🇬🇧":{href:"/us-vs-uk",label:"مرور تفاوت‌های US/UK 🇺🇸🇬🇧"},"واژگان آکادمیک 🎓":{href:"/academic-words",label:"مرور واژگان آکادمیک 🎓"},"گفتار پیوسته 🎙️":{href:"/connected-speech",label:"مرور گفتار پیوسته 🎙️"},"آزمون تطبیقی 🎯":{href:"/progress",label:"دیدن پروفایل یادگیری 📊"},"هم‌نشینی‌ها 🧱":{href:"/collocations",label:"مرور هم‌نشینی‌ها 🧱"},"حرف اضافه 📍":{href:"/prepositions",label:"مرور حرف اضافه‌ها 📍"}}[ee]}),C(en.length?["مرور غلط‌ها 📌","دوباره آزمون بگیر 📝","آزمون ترکیبی 🎯"]:["دوباره آزمون بگیر 📝","آزمون ترکیبی 🎯","یه داستان بگو 📖"])}else M({...z,i:z.i+1,picked:null})},className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:z.i+1>=z.list.length?"🏁 پایان":"بعدی ←"})]})]}),z?.fin&&(0,t.jsx)("div",{className:"flex justify-center",children:(0,t.jsx)(lL.f,{text:`🦉 استاد هوهو از من آزمون گرفت: ${z.score} از ${z.list.length} 🏆`})}),S&&(0,t.jsx)(l2,{lesson:S,onPick:eJ,onNext:()=>{if(!S)return;let e=S.steps[S.i];if(("wq"===e.t||"sq"===e.t||"gq"===e.t)&&null===S.picked)return;if(S.i+1>=S.steps.length){(0,nF.P)(40,"tutor");let e=em(S.pick.level,S.pick.pos);eD({role:"tutor",text:`🎉 آفرین! تدریس \xab${S.pick.titleFa}\xbb تمام شد!
نمره تمرین‌ها: ${S.score} ✅
حالا برو درس کامل را بخوان و آزمون بده تا تثبیت شود!`,link:e?{href:`/learn/${100*S.pick.level+S.pick.pos}`,label:"رفتن به درس کامل 📖"}:void 0}),C(["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه داستان بگو 📖"]),L(null);return}let t=S.i+1;L({...S,i:t,picked:null});let n=S.steps[t];"word"===n.t&&(0,nF.k)(n.en),"story"===n.t&&(0,nF.k)(n.text)}}),eh&&(0,t.jsxs)("div",{className:"bg-white border-2 border-teal-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"text-[11px] font-black text-slate-500",children:["🎧 دیکته • ",eh.src]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)(lX.SpeakButtons,{text:eh.en,className:"flex-1",btnClass:"flex-1 py-2.5 rounded-2xl text-sm font-black",usLabel:"🇺🇸 گوش بده",gbLabel:"🇬🇧 گوش بده"}),(0,t.jsx)("button",{onClick:eR,className:"px-4 py-2.5 rounded-2xl bg-slate-100 font-black text-sm",children:"🔀 جمله جدید"})]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("input",{value:e_,onChange:e=>eA(e.target.value),onKeyDown:e=>"Enter"===e.key&&eK(),placeholder:"...هرچه شنیدی بنویس",dir:"ltr",style:{textAlign:"left"},className:"flex-1 min-w-0 px-4 py-2.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm font-en"}),(0,t.jsx)("button",{onClick:eK,className:"px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"✓"})]}),null!==eq&&(0,t.jsx)("div",{className:`mt-2 text-[13px] rounded-xl p-2.5 font-bold ${eq?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-600"}`,children:eq?"🌟 دقیق بود! +۲۰ XP":(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"💪 درستش: "}),(0,t.jsx)("span",{className:"font-en",dir:"ltr",children:eh.en})]})})]}),(0,t.jsx)("div",{ref:eU})]}),(0,t.jsxs)("div",{className:"p-3 border-t bg-white",children:[(0,t.jsx)("div",{className:"flex gap-1.5 overflow-x-auto scrollbar-cute pb-2",children:[...new Set(I)].map(e=>(0,t.jsx)("button",{onClick:()=>eY(e),className:"whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100",children:e},e))}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("input",{value:w,onChange:e=>j(e.target.value),onKeyDown:e=>"Enter"===e.key&&eY(w),placeholder:"...از استاد بپرس (مثل: apple یعنی چی؟ / قبض آب را چطور بگم؟)",className:"flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm"}),(0,t.jsx)("button",{onClick:()=>eY(w),className:"px-5 py-3 rounded-2xl btn-magic text-white font-black",children:"➤"})]})]})]}),(0,t.jsx)("p",{className:"text-center text-[11px] text-slate-400 font-bold mt-3",children:"استاد هوهو همه مطالب ۷ کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨"})]})}],85301)}]);