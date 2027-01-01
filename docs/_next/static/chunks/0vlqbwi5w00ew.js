(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94117,26934,73513,e=>{"use strict";var t=e.i(50322),n=e.i(30422),i=e.i(84398),a=e.i(42589),l=e.i(69104),s=e.i(48195),r=e.i(44169),o=e.i(46330),h=e.i(33319),b=e.i(33223),f=e.i(76859),u=e.i(10092),$=e.i(65161),x=e.i(35680),p=e.i(70070),c=e.i(1824),g=e.i(85541),d=e.i(45987),k=e.i(55736),m=e.i(93739),w=e.i(64952);let E={went:"go",saw:"see",had:"have",did:"do",made:"make",took:"take",came:"come",got:"get",said:"say",told:"tell",ate:"eat",gave:"give",wrote:"write",spoke:"speak",knew:"know",thought:"think",bought:"buy"},y=[[/\bpeoples\b/gi,"people","people خودش جمع است."],[/\binformations\b/gi,"information","information غیرقابل شمارش است."],[/\badvices\b/gi,"advice","advice غیرقابل شمارش است."],[/\bhomeworks\b/gi,"homework","homework غیرقابل شمارش است."],[/\bfurnitures\b/gi,"furniture","furniture غیرقابل شمارش است."],[/\bequipments\b/gi,"equipment","equipment غیرقابل شمارش است."],[/\bmoneys\b/gi,"money","money غیرقابل شمارش است."],[/\bnews are\b/gi,"news is","news مفرد است."],[/\bevery peoples\b/gi,"every person","every + اسم مفرد."]];function F(e){let t=(e.match(/[A-Za-z][A-Za-z0-9' ,.;:!?-]{5,}/g)??[]).map(e=>e.trim()).sort((e,t)=>t.length-e.length)[0];if(!t||t.split(/\s+/).length<3)return null;let n=t.replace(/\s+/g," ").trim(),i=n,a=[],l=(e,t,n)=>{if(!e.test(i))return;let l=i;(i=i.replace(e,t))!==l&&a.push({wrong:l,right:i,why:n})};for(let e of m.g){let t=e.wrong.replace(/[.!?]$/,"").toLowerCase();!(t.length<6)&&i.toLowerCase().includes(t)&&l(RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),e.right.replace(/[.!?]$/,""),e.fa)}for(let[e,t,n]of y)l(e,t,n);l(/\b(he|she|it)\s+(don't|do not)\b/gi,"$1 doesn't","سوم‌شخص مفرد با doesn't می‌آید."),l(/\b(he|she|it)\s+(have)\b/gi,"$1 has","سوم‌شخص مفرد: has."),l(/\b(he|she|it)\s+(go|like|want|need|make|take|play|study|watch|work|live|eat|come|know|think)\b/gi,(e,t,n)=>{let i;return`${t} ${"have"===(i=n.toLowerCase())?"has":/(s|sh|ch|x|z|o)$/.test(i)?i+"es":/[^aeiou]y$/.test(i)?i.slice(0,-1)+"ies":i+"s"}`},"سوم‌شخص مفرد به فعل s می‌گیرد (go→goes، study→studies)."),l(/\b(I|you|we|they)\s+(goes|likes|wants|needs|makes|takes|plays|studies|watches|works|lives)\b/gi,(e,t,n)=>{let i;return`${t} ${i=n.toLowerCase(),/ies$/.test(i)?i.slice(0,-3)+"y":/(ches|shes|xes|sses|zes|oes)$/.test(i)?i.slice(0,-2):/s$/.test(i)?i.slice(0,-1):i}`},"با I/you/we/they فعل بدون s است."),l(/\b(they|we|you)\s+was\b/gi,(e,t)=>`${t} were`,"با they/we/you فعل were می‌آید."),l(/\b(he|she|it)\s+were\b/gi,(e,t)=>`${t} was`,"با he/she/it فعل was می‌آید."),l(/\bI\s+were\b/g,"I was","با I فعل was می‌آید."),l(/\bdidn't\s+(\w+ed|went|saw|had|did|made|took|came|got|said|told)\b/gi,(e,t)=>`didn't ${E[t.toLowerCase()]??t.replace(/ed$/,"")}`,"بعد از didn't فعل ساده می‌آید."),l(/\bmore\s+(better|worse|easier|bigger|faster|taller|older)\b/gi,"$1","خود صفت تفضیلی است؛ more لازم ندارد."),l(/\bthe\s+most\s+(easiest|best|worst|biggest|fastest)\b/gi,"the $1","صفت عالی است؛ most لازم ندارد."),l(/\ba\s+([aeiou]\w+)/g,"an $1","قبل از صدای واکه an می‌آید."),l(/\ban\s+([^aeiou\s]\w*)/g,"a $1","قبل از صدای همخوان a می‌آید."),l(/\b(don't|doesn't|didn't|can't|won't)\s+(\w+)\s+(no|nothing|nobody)\b/gi,"$1 $2 anything","در انگلیسی معیار دو منفی نمی‌آید."),l(/\bsince\s+(\d+|two|three|four|five|ten)\s+(years?|months?|weeks?|days?|hours?)\b/gi,"for $1 $2","برای مدت از for استفاده کن."),l(/\bI\s+am\s+(go|come|eat|study|work|play|read|write)\b/gi,"I am $1ing","حال استمراری: am + ing."),l(/\bI\s+have\s+(\d+)\s+years?\b/gi,"I am $1 years old","سن با am گفته می‌شود."),l(/\bhow much\s+(years|people|books|friends|days|hours)\b/gi,"how many $1","قابل شمارش با how many."),l(/\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g,"on $1","روزهای هفته با on می‌آیند."),l(/\bin the weekend\b/gi,"at the weekend","آخر هفته با at the weekend."),l(/\bmarried with\b/gi,"married to","married to درست است."),l(/\bdiscuss about\b/gi,"discuss","discuss مفعول مستقیم می‌گیرد."),l(/\bexplain me\b/gi,"explain to me","explain ... to somebody."),l(/\bmake a photo\b/gi,"take a photo","عکس گرفتن با take."),l(/\bopen the light\b/gi,"turn on the light","روشن کردن چراغ با turn on."),l(/\bclose the light\b/gi,"turn off the light","خاموش کردن چراغ با turn off."),l(/\b(very|too)\s+much\s+(like|love)\b/gi,"$2 very much","very much بعد از فعل می‌آید.");let s=[];0===a.length&&/^[a-z]/.test(i)&&(i=i.charAt(0).toUpperCase()+i.slice(1),a.push({wrong:n,right:i,why:"جمله با حرف بزرگ شروع می‌شود."})),a.some(e=>e.why.includes("برای مدت از for"))&&s.push("با for/since معمولاً حال کامل طبیعی‌تر است: I have lived here for two years."),a.length&&!/[.!?]$/.test(i)&&(i+=".",s.push("نقطهٔ پایان جمله را فراموش نکن."));let r=a.slice(0,4);if(0===r.length&&0===s.length)return{text:`✅ از نظر ساختارهای پرتکرار ایرادی ندیدم:
\xab${n}\xbb

برای بررسی کامل‌تر (امل، واژه، لحن) از صفحهٔ بررسی نوشته استفاده کن. اگر جمله را در موقعیت واقعی هم بگویی، سریع‌تر تثبیت می‌شود.`,speakEn:n,link:{href:"/writing-check",label:"بررسی کامل نوشته ✍️"},chips:["جملهٔ دیگری چک کن ✍️","فرق affect و effect","روش یادگیری 🧠"]};let o=r.map((e,t)=>`${t+1}) ❌ ${e.wrong}
   ✅ ${e.right}
   💡 ${e.why}`).join("\n\n"),h=s.length?`

📝 ${s.join("\n📝 ")}`:"";return{text:`✍️ چند نکته در جمله‌ات دیدم:

${o}${h}

📌 نسخهٔ اصلاح‌شده:
${i}`,speakEn:i,link:{href:"/writing-check",label:"بررسی کامل نوشته ✍️"},chips:["جملهٔ دیگری چک کن ✍️","اشتباه‌های رایج 🚫","از من آزمون بگیر 📝"]}}function v(e){if(!/قدم بعدی|از کجا شروع|چی بخونم|چی بخوانم|next step|برنامهٔ دوره|دورهٔ صفر|صفر تا/.test(e))return null;let t=w.k[0],n=w.U.slice(0,4).map(e=>`• ${e.emoji} مرحلهٔ ${(0,p.f)(e.n)} (${e.cefr}) — ${e.title}`).join("\n");return{text:`🗺️ دورهٔ ${(0,p.f)(w.k.length)} گامی، ${(0,p.f)(w.U.length)} مرحله از صفر تا C1:
${n}
…

قدم اول: \xab${t.fa}\xbb — ${t.goal}
معیار موفقیت: ${t.test}

اگر سطحت را نمی‌دانی، اول سطح‌سنجی بده تا از مرحلهٔ درست شروع کنی.`,link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:["سطح‌سنجی 📍","قدم بعدی 🚀","برنامهٔ امروز 📅"]}}function I(e){let t=e.trim();if(!t)return null;let n=!/[\u0600-\u06FF]/.test(t)&&/^(i|you|he|she|it|we|they|this|that|there|my|his|her|our|your|their)\b/i.test(t.trim())&&t.trim().split(/\s+/).length>=3;if(/درسته|صحیح|تصحیح|غلط|چک\s*[‌]?کن|correct|check\s+this/i.test(t)||n){let e=F(t);if(e)return e}let i=v(t);if(i)return i;let a=[...t].reduce((e,t)=>e+t.charCodeAt(0),0),s=e=>e[a%e.length];if(/اصطلاح|idiom/i.test(t)&&!/فرق|تفاوت/.test(t)){let e=s(l.J);return{text:`🧩 ${e.en} = ${e.fa}
ترجمهٔ تحت‌اللفظی: ${e.literal}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/idioms",label:"همهٔ اصطلاح‌ها"},chips:["یه اصطلاح دیگه 🧩","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/فعل\s*عبارتی|phrasal/i.test(t)){let e=s(c.x);return{text:`🔗 ${e.en} = ${e.fa}
معنی: ${e.meaning}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"},chips:["فعل عبارتی بعدی 🔗","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/هم\s*[‌]?نشینی|collocation/i.test(t)){let e=s(g.T);return{text:`🧱 ${e.en} = ${e.fa}

${e.exEn}
${e.exFa}${e.note?`

💡 ${e.note}`:""}`,speakEn:e.exEn,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"},chips:["هم‌نشینی بعدی 🧱","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/حرف\s*اضافه|preposition/i.test(t)){let e=s(d.W);return{text:`📍 ${e.head} = ${e.fa}
${e.exEn}
${e.exFa}${e.wrong?`
❌ ${e.wrong}`:""}${e.tip?`
💡 ${e.tip}`:""}`,speakEn:e.exEn,link:{href:"/prepositions",label:"همهٔ حروف اضافه"},chips:["حرف اضافهٔ بعدی 📍","از من آزمون بگیر 📝","مثال بیشتر 📚"]}}if(/کلمات?\s*ربط|linking\s*words?/i.test(t)){let e=s(u.o);return{text:`🔗 ${e.word} = ${e.fa}
${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/linking-words",label:"همهٔ کلمات ربط"},chips:["کلمهٔ ربط بعدی 🔗","از من آزمون بگیر 📝","فرق however و but"]}}if(/تلفظ|pronounce|phonetic/i.test(t)){let e=(t.replace(/[\u0600-\u06FF]/g," ").match(/[A-Za-z][A-Za-z'’-]{2,}/g)?.filter(e=>!/^(?:pronounce|pronunciation|phonetic|phonetics|word|english)$/i.test(e))??[])[0];if(e){let t=f.M.find(t=>t.examples.some(t=>t.en.toLowerCase()===e.toLowerCase())),n=t?.examples.find(t=>t.en.toLowerCase()===e.toLowerCase());return{text:t&&n?`🔊 ${n.stress}
(${n.en} = ${n.fa})

قاعده: ${t.title} — ${t.ruleFa}

${t.examples.slice(0,3).map(e=>`• ${e.stress} (${e.fa})`).join("\n")}`:`🔊 \xab${e}\xbb
تکیه را روی هجای اصلی بگذار و بقیه را کوتاه‌تر بخوان. دکمهٔ پخش را بزن، سه بار تکرار کن: آهسته، معمولی، سریع.`,speakEn:e,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🎯 جفت‌های کمینه","🎵 تکیه و آهنگ","از من آزمون بگیر 📝"]}}}if(/آزمون|کوییز|quiz|تست/i.test(t)&&!/دیکته|dictation/i.test(t)){let e=(0,k.i)(5);return{text:`📝 آزمون سریع: ${(0,p.f)(e.length)} سؤال. جملهٔ درست را انتخاب کن؛ بعد از هر جواب توضیح می‌بینی.`,startQuiz:e,link:{href:"/review",label:"آزمون‌های بیشتر 📝"},chips:["آزمون دیگه 📝","دیکته بگیر 🎧","روش یادگیری 🧠"]}}if(/دیکته|dictation|املا/i.test(t))return{text:"🎧 دیکته: یک جملهٔ کوتاه پخش می‌شود؛ هرچه شنیدی بنویس، بعد با متن اصلی مقایسه کن. ۵ جمله در هر دور کافی است — کیفیت مهم‌تر از تعداد است.",link:{href:"/dictation",label:"شروع دیکته 🎧"},chips:["دیکته بگیر 🎧","تمرین شنیداری 🎧","روش یادگیری 🧠"]};let r=(t.match(/[A-Za-z][A-Za-z' -]{3,}/g)??[]).map(e=>e.trim().toLowerCase()).sort((e,t)=>t.length-e.length)[0]??"";if(r&&r.split(/\s+/).length>=2&&(/معنی|یعنی|چی\s*[‌]?می\s*[‌]?شه|what does|meaning/i.test(t)||t.toLowerCase()===r)){let e=l.J.find(e=>e.en.toLowerCase()===r);if(e)return{text:`🧩 ${e.en} = ${e.fa}
ترجمهٔ تحت‌اللفظی: ${e.literal}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/idioms",label:"همهٔ اصطلاح‌ها"},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","یه اصطلاح دیگه 🧩"]};let t=c.x.find(e=>e.en.toLowerCase()===r);if(t)return{text:`🔗 ${t.en} = ${t.fa}
معنی: ${t.meaning}

${t.exEn}
${t.exFa}`,speakEn:t.exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"},chips:["مثال بیشتر 📚","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]};let n=g.T.find(e=>e.en.toLowerCase()===r);if(n)return{text:`🧱 ${n.en} = ${n.fa}

${n.exEn}
${n.exFa}${n.note?`

💡 ${n.note}`:""}`,speakEn:n.exEn,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"},chips:["هم‌نشینی‌های این فعل 🧱","از من آزمون بگیر 📝","مثال بیشتر 📚"]}}if(/تکیه|استرس کلمه|استرس کلمات|آهنگ جمله|آهنگ سؤال|آهنگ سوال|intonation|word stress/i.test(t)){let e=t.replace(/[«»"'?؟!.,،:]/g," ").split(/\s+/).find(e=>/^[a-zA-Z-]{3,}$/.test(e)&&!/^(word|stress|intonation)$/i.test(e)),n=e?(0,f.f)(e):null;if(n){let e=n.examples.map(e=>`• ${e.stress} — ${e.fa}`).join("\n");return{text:`🎵 قاعدهٔ \xab${n.title}\xbb
${n.ruleFa}

${e}${n.tip?`

💡 ${n.tip}`:""}

با دکمهٔ صدا گوش بده و هجای بزرگ را بلندتر بگو.`,speakEn:n.examples[0]?.en,link:{href:"/stress",label:"همهٔ قواعد تکیه و آهنگ"},chips:["آهنگ سؤال چطور است؟ 🎵","مثال بیشتر 📚","از من آزمون بگیر 📝"]}}let i=/آهنگ|intonation/i.test(t)?f.M.filter(e=>"آهنگ"===e.kind):[];if(i.length){let e=i.map(e=>`• ${e.title}: ${e.examples[0]?.stress} — ${e.ruleFa}`).join("\n");return{text:`🎵 آهنگ جمله، معنا را عوض می‌کند:
${e}`,speakEn:i[0]?.examples[0]?.en,link:{href:"/stress",label:"همهٔ قواعد آهنگ"},chips:["تکیهٔ important","مثال بیشتر 📚","از من آزمون بگیر 📝"]}}let a=f.M.slice(0,6).map(e=>`• ${e.title}: ${e.examples[0]?.stress}`).join("\n");return{text:`🎵 تکیه، معنای کلمه را عوض می‌کند. شش قاعدهٔ پرکاربرد:
${a}

اسم کلمه‌ات را بنویس (مثلاً \xabتکیهٔ education\xbb) تا قاعدهٔ دقیقش را بگویم.`,link:{href:"/stress",label:`${f.M.length} قاعدهٔ تکیه و آهنگ`},chips:["تکیهٔ important","آهنگ سؤال چطور است؟ 🎵","تلفظش 🔊"]}}if(/روش\s*[‌]?\s*(?:یادگیری|مطالعه|حفظ)|چطور (?:حفظ|یاد بگیرم|درس بخونم)|چرا یادم می\s*[‌]?\s*(?:ره|رود)|فراموش می\s*[‌]?\s*کنم|تکنیک مطالعه|study (?:method|technique)|یادگیری مؤثر|یادگیری موثر/.test(t)){let e=e=>x.C.find(t=>e.test(t.id)||e.test(t.title)||e.test(t.fa));if(/^(?:روش\s*[‌]?\s*(?:یادگیری|مطالعه)|تکنیک مطالعه|study (?:method|technique))[؟?!. ]*$/.test(t)){let e=x.C.slice(0,8).map(e=>`• ${e.emoji} ${e.fa} — ${e.time}`).join("\n");return{text:`🧠 ${x.C.length} روش علمی یادگیری داریم. هشت روش پایه:
${e}

بگو مشکلت چیست (حفظ کردن، تلفظ، شنیدن، نوشتن، صحبت) تا روش دقیقش را با گام‌ها بدهم.`,link:{href:"/methods",label:`${x.C.length} روش یادگیری با گام‌ها`},chips:["چطور حفظ کنم؟ 🧠","تلفظ را چطور تمرین کنم؟ 🎧","روان صحبت کردن 🗣️"]}}let n=/حفظ|فراموش|یادم می/.test(t)&&e(/srs|bedsrs|recall/)||/تلفظ|لهجه/.test(t)&&e(/shadowing|record/)||/گوش|شنیدن/.test(t)&&e(/predict|narrow/)||/نوشت/.test(t)&&e(/journal|backtrans/)||/صحبت|روان|حرف بزن/.test(t)&&e(/oneminute|selftalk/)||/واژه|کلمه/.test(t)&&e(/chunks|vnotebook|collofirst/)||x.C[t.length%x.C.length],i=n.steps.map((e,t)=>`${t+1}) ${e}`).join("\n");return{text:`🧠 ${n.emoji} ${n.fa} (${n.title})
${n.why}

گام‌ها:
${i}

⏱️ ${n.time}
⚠️ اشتباه رایج: ${n.pitfall}`,link:{href:"/methods",label:`${x.C.length} روش یادگیری`},chips:["یک روش دیگر 🧠","برنامه امروز 📅","از من آزمون بگیر 📝"]}}let o=(0,$.K)(t);if(o)return{text:`🔀 ${o.a.w} یا ${o.b.w}؟

• ${o.a.w} = ${o.a.fa}
  ${o.a.exEn}
  ${o.a.exFa}
• ${o.b.w} = ${o.b.fa}
  ${o.b.exEn}
  ${o.b.exFa}

💡 ${o.tip}`,speakEn:o.a.exEn,link:{href:"/confusing-words",label:"همهٔ جفت‌های گیج‌کننده"},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","تفاوت however و but"]};if(/فرق|تفاوت|difference/i.test(t)){let e=t.toLowerCase().match(/[a-z][a-z-]{1,19}/g)??[],n=u.o.filter(t=>e.includes(t.word.toLowerCase()));if(n.length>=1){let e=n.slice(0,3).map(e=>`• ${e.word} (${e.cat} • ${e.register}) = ${e.fa}
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n\n");return{text:`🔗 ${e}

هر دو درست‌اند؛ تفاوتشان در \xabنقش\xbb و \xabلحن\xbb است: اما/ولی → but، با این حال → however.`,speakEn:n[0]?.exEn,link:{href:"/linking-words",label:`${u.o.length} کلمهٔ ربط`},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","کلمات ربط 🔗"]}}}if(/مؤدب|مودب|رسمی|خودی|محاوره|لحن|how (?:can|do) i say/i.test(t)||/چی بگم وقتی|چی بگویم وقتی|چطور بگم وقتی/.test(t)){let e=(0,b.z)(t);if(e)return{text:`🎭 \xab${e.fa}\xbb در سه لحن:

🎩 رسمی: ${e.formal}
🙂 معمولی: ${e.neutral}
👕 خودی: ${e.casual}${e.tip?`

💡 ${e.tip}`:""}`,speakEn:e.neutral,link:{href:"/functions",label:"همهٔ کارکردها در سه لحن"},chips:["یک لحن دیگر 🎭","مثال در جمله 📚","با من نقش‌بازی کن 🎬"]};if(!/مؤدب|مودب|رسمی|خودی|محاوره|لحن/i.test(t))return null;let n=[...new Set(b.e.map(e=>e.cat))].slice(0,8).join(" • ");return{text:`🎭 برای هر کاری یک جملهٔ آماده هست: ${n}…
بگو چه کاری می‌خواهی (مثلاً \xabعذرخواهی مؤدبانه\xbb یا \xabرد کردن دعوت\xbb) تا سه لحنش را بدهم.`,link:{href:"/functions",label:`${b.e.length} کارکرد زبان`},chips:["عذرخواهی مؤدبانه","رد کردن دعوت","شکایت رسمی"]}}if(/small.?talk|گفت.?وگوی روزمره|مکالمهٔ روزمره|مکالمه روزمره|چی بگم وقتی|با من گفتگو|با من حرف بزن|تمرین مکالمهٔ کوتاه/i.test(t)){let e=(0,h.x)(t)??(0,h.I)(t);return{text:`💬 یک سؤال واقعی از مکالمهٔ روزمره (${e.cat} • ${e.level}):

❓ ${e.qEn}
(${e.qFa})

اول خودت بلند جواب بده؛ بعد پاسخ مدل:
✅ ${e.aEn}
(${e.aFa})${e.tip?`

💡 ${e.tip}`:""}`,speakEn:e.qEn,link:{href:"/small-talk",label:`${h.H.length} گفت‌وگوی روزمره`},chips:["یک سؤال دیگر 💬","موضوع خانواده 👨‍👩‍👧","با من نقش‌بازی کن 🎬"]}}return null}e.s(["r",0,F,"f",0,v],26934),e.s(["f",0,I],73513);var S=e.i(962),j=e.i(23197),C=e.i(78783),O=e.i(73256),M=e.i(73197),L=e.i(52019);let T=null;function z(){return T||(T=[],t.SEED_BOOKS.forEach(e=>e.units.forEach(t=>t.vocab.forEach(n=>{T.push({...n,bookFa:e.titleFa,slug:e.slug,level:e.level,pos:t.position})})))),T}var D=e.i(45145);function B(e,n){return(0,D.C)(e,n,t.SEED_BOOKS)}function q(e,n){return(0,D.F)(e,n,t.SEED_BOOKS)}let K={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function _(e){return e.replace(/[۰-۹]/g,e=>K[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632))}function A(e){let t=_(e),n=null,i=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(i?n=Math.min(5,Math.max(0,parseInt(i[1],10))):/استارتر|starter/i.test(t)&&(n=0),null===n)return null;let a=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return a?{level:n,pos:Math.min(15,Math.max(1,parseInt(a[1],10)))}:null}function W(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let i=P(),a=null;for(let e of t)if(!(e.length<3))for(let t of i){let i=t.en.toLowerCase();if(Math.abs(i.length-e.length)>2)continue;let l=(0,n.W)(e,i),s=i.length>5?2:1;l>0&&l<=s&&(!a||l<a.d)&&(a={w:t,d:l})}return a?a.w:null}function H(e,t,n=5){let i=q(e,t);if(!i)return[];let a=[...i.u.questions.map(e=>({...e,bookFa:i.b.titleFa,unitFa:i.u.titleFa,level:i.b.level,pos:i.u.position}))];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return a.slice(0,n)}function R(e=5){try{if(!window.localStorage)return[];let n=new Set;for(let e=0;e<window.localStorage.length;e++){let t=window.localStorage.key(e)||"";if(t.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(t)||"[]").forEach(e=>{e&&e.qEn&&n.add(e.qEn)})}catch{}}if(!n.size)return[];let i=[];t.SEED_BOOKS.forEach(e=>e.units.forEach(t=>t.questions.forEach(a=>{n.has(a.qEn)&&i.push({...a,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})})));let a=[...i];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return a.slice(0,e)}catch{return[]}}function J(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function Q(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let n=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),i=n(t[1]),a=n(t[2]);return i&&a?[i,a]:null}function U(e,n=4){for(let i of t.SEED_BOOKS)for(let t of i.units)if(t.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return t.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,n).map(e=>({en:e.en,fa:e.fa}));return[]}let Z={پایه:0,متوسط:3,پیشرفته:5};function P(){let e=[];return t.SEED_BOOKS.forEach(t=>t.units.forEach(n=>n.vocab.forEach(i=>e.push({...i,bookFa:t.titleFa,unitFa:n.titleFa,slug:t.slug,level:t.level,pos:n.position})))),s.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:Z[t.level]??2,pos:0})),e}function N(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function V(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function G(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function X(e){let t=P(),n=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(n.sort((e,t)=>t.length-e.length),n)){let n=t.find(t=>t.en.toLowerCase()===e);if(n)return n}for(let e of n){let n=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(n)return n}let i=G(e),a=null,l=0;for(let e of t){let t=0;for(let n of i)e.fa.includes(n)&&n.length>1&&(t+=n.length);t>l&&(l=t,a=e)}return l>=2?a:null}function Y(e){let n=[...G(e),...e.toLowerCase().match(/[a-z']+/g)||[]],i=-1,a=0,l=0;if(t.SEED_BOOKS.forEach((e,t)=>e.units.forEach((e,s)=>{let r=0;for(let t of n){let n=t.toLowerCase();!(t.length<=2)&&(e.gFa.toLowerCase().includes(n)||e.gEn.toLowerCase().includes(n)?r+=4*t.length:e.titleFa.includes(t)?r+=2*t.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(n)&&(r+=t.length))}r>i&&(i=r,a=t,l=s)})),i<3)return null;let s=t.SEED_BOOKS[a],r=s.units[l];return{b:s,u:r}}function ee(e){let n=G(e),i=-1,a=0,l=0;return(t.SEED_BOOKS.forEach((e,t)=>e.units.forEach((e,s)=>{let r=`${e.sFaTitle} ${e.sEnTitle} ${e.titleFa} ${e.themeFa}`,o=0;for(let e of n)e.length>1&&r.includes(e)&&(o+=2*e.length);o>i&&(i=o,a=t,l=s)})),i<2)?null:{b:t.SEED_BOOKS[a],u:t.SEED_BOOKS[a].units[l]}}function et(){return(0,n.T)(P(),1,(0,n.N)()+"-tutor")[0]}function en(){let e=P();return e[Math.floor(Math.random()*e.length)]}function ei(e){let t=[],n=e.replace(/\s+/g," ").trim(),i=n;/\bi\b/.test(i)&&(i=i.replace(/\bi\b/g,"I"),t.push("«i» تنها همیشه بزرگ نوشته می‌شود: I"));let a=i;return(i=i.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==a&&t.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(i)&&(i=i[0].toUpperCase()+i.slice(1),t.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(i)||(i+=".",t.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:i,notes:t,changed:i!==n}}let ea=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}];function el(e=5){let i=[];try{let a=(0,n.U)();t.SEED_BOOKS.forEach(t=>t.units.forEach(n=>n.vocab.forEach(n=>{if(i.length>=e)return;let l=a[`${t.slug}:${n.en}`];l&&(l.box??0)===0&&i.push({en:n.en,fa:n.fa})}))),t.SEED_BOOKS.forEach(t=>t.units.forEach(n=>n.vocab.forEach(n=>{i.length>=e||a[`${t.slug}:${n.en}`]||i.some(e=>e.en===n.en)||i.push({en:n.en,fa:n.fa})})))}catch{}return i.slice(0,e)}e.s(["R",0,function(e,f={}){let p=e.trim(),d=f.ctx??null,k=(e,t)=>({...e,ctx:t});if(!p)return k({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:D.u},d);let w=I(p);if(w)return k(w,d);if(d?.kind==="word"){let e=X(d.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(p)){let t=U(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return k({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:N(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},d)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(p))return k({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},d);if(e&&/املا|هجی|اسپل/.test(p))return k({text:`✍️ املای \xab${e.en}\xbb:
${J(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:J(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},d);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(p)){let t=U(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return k({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:N(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},d)}}if(d?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(p)){let e=q(d.level,d.pos);if(e){let{b:t,u:n}=e,i=n.gExplain.split(".")[0]+".";return k({text:`🧠 خیلی ساده: ${i}
مثال: ${n.gEx[0]?.en} یعنی \xab${n.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},d)}}if(d?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(p)){let e=q(d.level,d.pos);if(e){let{b:t,u:n}=e,i=n.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🧠 ${n.gFa} — توضیح کامل:
${n.gExplain}

همه مثال‌ها:
${i}`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},d)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(p))return k({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},d);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(p)&&!(X(p)??W(p))){let e=(0,i.Q)();return k({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},d)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(p))return k({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},d);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(p))return k({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},d);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(p))return k({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},d);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(p))return k({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},d);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(p))return k({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},d);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(p)){let e=B(f.done??{},f.cefr);return k({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},d)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(p))return k({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},d);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(p)){let e=i.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,i.Q)();return k({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},d)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(p))return k({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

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

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:D.u},d);if(/^(سلام|hi|hello|درود|hey)/i.test(p))return k({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:D.u},d);let E=p.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(E){let e=E[1].replace(/[؟?!.]+$/,"").trim(),t=X(e);if(t)return k({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${V(t)}`,speakEn:t.exEn,link:N(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let n=(0,r.n)(e);if(n){let t=n.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${n.titleFa}\xbb 👇`,speakEn:n.lines[0]?.en,link:{href:`/situations#${n.id}`,label:`دیدن \xab${n.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},d)}return k({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},d)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(p)){let e=s.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return k({text:`🗂️ واژه‌نامهٔ موضوعی: ${s.r.length} واژهٔ تازه در ${s.D.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},d)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(p)){let e=(0,r.n)(p)??(0,r.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},d)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(p))return k({text:`✍️ تمرین نوشتن: ${o.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${o.i[0].titleFa}\xbb و \xab${o.i[o.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},d);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(p))return k({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},d);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(p))return k({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},d);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(p)){let e=0,n=0,h=0;t.SEED_BOOKS.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length,n+=1,h+=t.questions.length}));let b=r.j.reduce((e,t)=>e+t.lines.length,0);return k({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+s.r.length} واژه (${e} کتاب + ${s.r.length} موضوعی)
• 📖 ${n} درس و داستان
• 📝 ${h} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${a.H.length} جملهٔ کاربردی + ${b} جملهٔ موقعیتی در ${r.j.length} موقعیت
• 🧩 ${l.J.length} اصطلاح • 💡 ${i.v.length} نکته • ✍️ ${o.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},d)}if(p.includes("کلمه روز")||p.includes("کلمه امروز")){let e=et();return k({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:N(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(p)||p.includes("یادم بده")){let e=en();return k({text:`🎲 کلمه شانسی: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:N(e),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:e.en})}if(p.includes("مرسی")||p.includes("ممنون")||p.includes("تشکر"))return k({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:D.u},d);if(p.includes("تلفظ مثال")||"🔊"===p)return k({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:D.u},d);let y=Q(p);if(y){let e=X(y[0]),t=X(y[1]);if(e&&t)return k({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let n=e??t,i=e?y[1]:y[0];if(n)return k({text:`⚖️ \xab${i}\xbb هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی \xab${n.en}\xbb را خوب بلدم:
• ${n.en} یعنی \xab${n.fa}\xbb ${n.emoji}
  مثال: ${n.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:n.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(p)){let e=p.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),n=t?X(t):null;if(n)return k({text:`✍️ با \xab${n.en}\xbb جمله بساز:
الگو: ${n.exEn}
(${n.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:n.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}{let e=p.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!d&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(p)){let t=X(e[1]);if(t)return k({text:`✍️ املای \xab${t.en}\xbb:
${J(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:J(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(p)){let e=B(f.done??{},f.cefr);return k({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},d)}if(/سطح من|سطحم/.test(p)){let e=f.cefr;return k({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},d)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(p))return k({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},d);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(p)){let e=(0,i.Q)();return k({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${i.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},d)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(p)){let e=B(f.done??{},f.cefr),t=et();return k({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${t.en} یعنی \xab${t.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(p)){let e=(0,i.Q)(),t=f.name&&"زبان‌آموز"!==f.name?f.name:"عزیزم";return k({text:`🤗 اشکالی ندارد ${t}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},d)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(p))return k({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},d);{let e=p.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=X(e[1]);if(t)return k({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(p))return k({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},d);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(p)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(p)&&/\s/.test(p.trim())&&p.trim().length>=6){let e=ei(p.trim());return e.changed?k({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${e.text}
${e.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:e.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d):k({text:`🌟 جمله‌ات عالی است: \xab${p.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:p.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(p))return k({text:`🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},d);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(p))return k({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},d);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(p))return k({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},d);if(/صفت‌ها|adjectives|دنیای صفت/.test(p)||/صفت/.test(p)&&!/تفضیلی|عالی|مقایسه|برترین/.test(p))return k({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},d);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(p)){let e=Y(p);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(p)){let e=function(){let e=0,i=0;try{let a=(0,n.U)();t.SEED_BOOKS.forEach(t=>t.units.forEach(n=>n.vocab.forEach(n=>{i++;let l=a[`${t.slug}:${n.en}`];(!l||Date.now()>=l.next)&&e++})))}catch{i=720,e=720}return{due:e,total:i}}(),i=B(f.done??{},f.cefr);return k({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${i.titleFa}\xbb (${i.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},d)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(p)){let e=f.stats??{done:Object.keys(f.done??{}).length,streak:0},t=B(f.done??{},f.cefr);return k({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${t.titleFa}\xbb از ${t.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*t.level+t.pos}`,label:`ادامه \xab${t.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},d)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(p)){let e=t.SEED_BOOKS[Math.floor(2*Math.random())],n=e.units[Math.floor(Math.random()*e.units.length)],i=n.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),a=n.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return k({text:`🌙 قصه شب: \xab${n.sFaTitle}\xbb
${i}
${a}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:i,link:{href:`/learn/${100*e.level+n.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:n.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(p))return k({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(p))return k({text:`📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},d);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(p)){let e=el(5);return 0===e.length?k({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},d):k({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},d)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(p)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return k({text:`📅 امروز ${t} است!
به انگلیسی: ${n}
حالا بلند بگو: Today is ${n}! 🗣️`,speakEn:`Today is ${n}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},d)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(p)){let e=ea[Math.floor(Math.random()*ea.length)];return k({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},d)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(p))return k({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(p))return k({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},d);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(p))return k({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},d);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(p))return k({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},d);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(p))return k({text:`📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},d);{let e=p.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),n=(0,D.g)(t);if(n)return k({text:`🔗 \xab${t}\xbb:
• ${n[0]} یعنی \xab${n[1]}\xbb 🤝
• ${n[2]} یعنی \xab${n[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${n[0]}. ${n[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},d);let i=D.s[Math.floor(Math.random()*D.s.length)];return k({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${i[0]} یعنی \xab${i[1]}\xbb 🤝
• ${i[2]} یعنی \xab${i[3]}\xbb ⚡`,speakEn:`${i[0]}. ${i[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},d)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(p))return k({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},d);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(p))return k({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},d);{let e=p.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,i=e[1].trim(),a=(t=i.toLowerCase().trim(),P().find(e=>e.en.toLowerCase()===t)??null);if(a)return k({text:`✅ آفرین! املای \xab${a.en}\xbb کاملاً درست است!
یعنی \xab${a.fa}\xbb ${a.emoji}
مثال: ${a.exEn}`,speakEn:a.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:a.en});let l=function(e,t=2){let i=e.toLowerCase().trim(),a=null,l=99;for(let e of P()){let t=(0,n.W)(i,e.en.toLowerCase());t<l&&(l=t,a=e)}return l<=t?a:null}(i);return l?k({text:`🔍 نزدیک بود! \xab${i}\xbb غلط است.
✅ درستش: ${l.en} یعنی \xab${l.fa}\xbb
مثال: ${l.exEn}`,speakEn:l.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:l.en}):k({text:`🤔 \xab${i}\xbb را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},d)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(p)){let e=X(p)??W(p);if(e)return k({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:N(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(p))return k({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},d);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(p))return k({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},d);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(p))return k({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},d);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(p))return k({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},d);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(p))return k({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},d);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(p))return k({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},d);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(p))return k({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},d);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(p))return k({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},d);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(p))return k({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},d);if(/شرطی|conditional|if .* would/.test(p))return k({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},d);if(/مجهول|passive|معلوم/.test(p))return k({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},d);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(p))return k({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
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
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},d);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(p))return k({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},d);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(p))return k({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},d);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(p))return k({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},d);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(p))return k({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},d);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(p))return k({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کی), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},d);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(p))return k({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},d);if(/خواب|sleep|استراحت|مغز/.test(p))return k({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},d);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(p))return k({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},d);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(p))return k({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(p))return k({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},d);let F=X(p);if(F)return k({text:`📖 ${F.en}
معنی: \xab${F.fa}\xbb
تلفظ: ${F.ph}
مثال: ${F.exEn}
(${F.exFa})
${V(F)}`,speakEn:F.en,link:N(F),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:F.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(p)){let e=Y(p);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(p.includes("داستان")||p.includes("قصه")){let e=ee(p);if(e){let t=e.u.storyEn.split(".")[0]+".";return k({text:`📖 \xab${e.u.sFaTitle}\xbb (${e.u.sEnTitle})
${t}
${e.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:t,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:e.b.level,pos:e.u.position})}let n=t.SEED_BOOKS[Math.floor(Math.random()*t.SEED_BOOKS.length)],i=n.units[Math.floor(Math.random()*n.units.length)],a=i.storyEn.split(".")[0]+".";return k({text:`📖 بذار یه داستان برات بگویم: \xab${i.sFaTitle}\xbb
${a}
${i.storyFa.split(".")[0]}.`,speakEn:a,link:{href:`/learn/${100*n.level+i.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:n.level,pos:i.position})}let v=A(p);if(v){let e=q(v.level,v.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(p)){let t=H(e.b.level,e.u.position,5);if(t.length)return{...k({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},d),startQuiz:t}}return k({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},d)}}if(/اشتباه|غلط/.test(p)&&!/املا|هجی|اسپل/.test(p)){let e=R(5);return e.length?{...k({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},d),startQuiz:e}:k({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},d)}let T=W(p);if(T)return k({text:`🔍 منظورت \xab${T.en}\xbb بود؟
معنی: \xab${T.fa}\xbb
تلفظ: ${T.ph}
مثال: ${T.exEn}
(${T.exFa})
${V(T)}`,speakEn:T.en,link:N(T),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:T.en});let K="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";d?.kind==="word"?K=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:d?.kind==="grammar"?K=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:d?.kind==="story"&&(K=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`);let _=function(e){let t=e.trim();if(!t)return null;let i=(t.toLowerCase().match(/[a-z][a-z'-]{2,}/g)??[]).slice(0,4),o=(t.match(/[\u0600-\u06FF]{2,}/g)??[]).filter(e=>!["چیست","یعنی","معنی","چطور","بگو","لطفا","می","شود","کن","چه","چیه","را","به","از","که","با","برای","یک","من","تو","او","ما","شما","این","آن","ها","های","است","نیست","دارم","داری","دارد","می‌خواهم","میخواهم"].includes(e)).slice(0,3);if(!i.length&&!o.length)return null;let f=e=>i.some(t=>e.toLowerCase().includes(t)),p=e=>o.some(t=>e.includes(t)),d=(e,t)=>f(e)||p(t),k=z().filter(e=>d(e.en,e.fa)).slice(0,2),w=k.length?[]:s.r.filter(e=>d(e.en,e.fa)).slice(0,2),E=l.J.filter(e=>d(e.en,e.fa)).slice(0,3),y=c.x.filter(e=>d(e.en,e.fa)).slice(0,3),F=g.T.filter(e=>d(e.en,e.fa)).slice(0,3),v=u.o.filter(e=>d(e.word,e.fa)).slice(0,3),I=m.g.filter(e=>f(e.wrong)||f(e.right)).slice(0,2),T=x.C.filter(e=>d(e.title,e.fa)||p(e.why)).slice(0,2),D=h.H.filter(e=>f(e.qEn)||f(e.aEn)||p(e.qFa)).slice(0,2),B=b.e.filter(e=>f(e.neutral)||p(e.fa)||f(e.formal)).slice(0,2),q=$.N.filter(e=>f(e.a.w)||f(e.b.w)).slice(0,2),K=[...a.H,...S.K,...j.W].filter(e=>d(e.en,e.fa)).slice(0,3),_=r.j.flatMap(e=>e.lines.filter(e=>d(e.en,e.fa)).map(t=>({...t,titleFa:e.titleFa,id:e.id}))).slice(0,3),A=C.u.filter(e=>p(e.t)||p(e.d)).slice(0,2),W=O.V.filter(e=>f(e.en)||p(e.fa)).slice(0,1),H=M.B.filter(e=>i.some(t=>[e.b,e.p,e.pp].includes(t))).slice(0,2),R=L.q.filter(e=>f(e.titleEn)||p(e.titleFa)).slice(0,1);if(0===k.length+w.length+E.length+y.length+F.length+v.length+I.length+T.length+D.length+B.length+q.length+K.length+_.length+A.length+W.length+H.length+R.length){for(let e of i){if(e.length<4)continue;let t=null,i=3;for(let a of z()){let l=(0,n.W)(e,a.en.toLowerCase());l<i&&(i=l,t=a)}if(t&&i<=2)return{text:`🔍 منظورت \xab${t.en}\xbb بود؟
معنی: ${t.fa}
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
📚 از ${t.bookFa}`,speakEn:t.en,link:{href:`/learn/${100*t.level+t.pos}`,label:"درس مربوطه 📖"},chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]}}return null}let J=[];k.length&&J.push(`📖 واژهٔ کتاب
${k.map(e=>`• ${e.emoji} ${e.en} = ${e.fa} (${e.ph})
  ${e.exEn}
  ${e.exFa}
  📚 ${e.bookFa}`).join("\n")}`),w.length&&J.push(`📦 واژهٔ موضوعی
${w.map(e=>`• ${e.emoji} ${e.en} = ${e.fa} (${e.ph})
  ${e.exEn}`).join("\n")}`),R.length&&J.push(`🧠 گرامر
${R.map(e=>`• ${e.titleFa} (${e.titleEn})
  ${e.formula}
  ${e.examples[0]?.en??""}`).join("\n")}`),W.length&&J.push(`🕰️ زمان
${W.map(e=>`• ${e.emoji} ${e.fa} (${e.en})
  ${e.formula.pos}
  ${e.examples[0]?.en??""}`).join("\n")}`),H.length&&J.push(`📕 فعل بی‌قاعده
${H.map(e=>`• ${e.b} → ${e.p} → ${e.pp} = ${e.fa}`).join("\n")}`),E.length&&J.push(`🧩 اصطلاح
${E.map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n")}`),y.length&&J.push(`🔗 فعل عبارتی
${y.map(e=>`• ${e.en} = ${e.fa} (${e.meaning})
  ${e.exEn}`).join("\n")}`),F.length&&J.push(`🧱 هم‌نشینی
${F.map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}`).join("\n")}`),q.length&&J.push(`🔀 تفاوت دو کلمه
${q.map(e=>`• ${e.a.w} = ${e.a.fa} / ${e.b.w} = ${e.b.fa}
  ${e.tip}`).join("\n")}`),v.length&&J.push(`🔗 کلمهٔ ربط
${v.map(e=>`• ${e.word} = ${e.fa}
  ${e.exEn}`).join("\n")}`),K.length&&J.push(`🗣️ جملهٔ کاربردی
${K.map(e=>`• ${e.en}
  ${e.fa}`).join("\n")}`),_.length&&J.push(`🎭 موقعیت \xab${_[0].titleFa}\xbb
${_.map(e=>`• ${e.en}
  ${e.fa}`).join("\n")}`),I.length&&J.push(`🚫 اشتباه رایج
${I.map(e=>`❌ ${e.wrong}
✅ ${e.right}
  ${e.fa}`).join("\n")}`),B.length&&J.push(`🎭 جملهٔ آماده
${B.map(e=>`• ${e.fa}: ${e.neutral}`).join("\n")}`),D.length&&J.push(`💬 گفت‌وگوی روزمره
${D.map(e=>`❓ ${e.qEn}
✅ ${e.aEn}`).join("\n")}`),A.length&&J.push(`💡 نکتهٔ یادگیری
${A.map(e=>`• ${e.t}: ${e.d}`).join("\n")}`),T.length&&J.push(`🧠 روش یادگیری
${T.map(e=>`• ${e.fa}: ${e.steps[0]} (${e.time})`).join("\n")}`);let Q=k[0]?.exEn??w[0]?.exEn??E[0]?.exEn??y[0]?.exEn??F[0]?.exEn??K[0]?.en??D[0]?.qEn,U=k.length?{href:`/learn/${100*k[0].level+k[0].pos}`,label:"درس مربوطه 📖"}:E.length?{href:"/idioms",label:"همهٔ اصطلاح‌ها"}:y.length?{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"}:F.length?{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"}:K.length?{href:"/phrases",label:"همهٔ جمله‌ها"}:_.length?{href:`/situations#${_[0].id}`,label:"همهٔ جمله‌های موقعیت"}:T.length?{href:"/methods",label:"همهٔ روش‌های یادگیری"}:{href:"/search",label:"جست‌وجوی کامل"};return{text:`🔎 از همهٔ بخش‌ها گشتم؛ این‌ها را پیدا کردم:

${J.slice(0,6).join("\n\n")}`,speakEn:Q,link:U,chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]}}(p);return k(_?_:{text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${K}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...D.u,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"],noMatch:!0},d)},"o",0,ei,"I",0,Q,"W",0,_,"h",0,W,"F",0,R,"G",0,q,"l",0,el,"s",0,Y,"N",0,ee,"d",0,X,"D",0,A,"J",0,function(e,n=5){return(0,D.I)(e,t.SEED_BOOKS,n)},"S",0,function(e=5){return(0,D.S)(t.SEED_BOOKS,e)},"w",0,en,"C",0,B,"p",0,U,"K",0,J,"H",0,H,"t",0,et],94117)}]);