(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94117,26934,73513,e=>{"use strict";var t=e.i(50322),n=e.i(70070),i=e.i(30422),l=e.i(84398),a=e.i(42589),s=e.i(69104),r=e.i(48195),o=e.i(44169),h=e.i(46330),b=e.i(33319),f=e.i(33223),u=e.i(76859),$=e.i(10092),x=e.i(65161),p=e.i(35680),c=e.i(1824),g=e.i(85541),d=e.i(45987),k=e.i(55736),m=e.i(93739),w=e.i(64952);let E={went:"go",saw:"see",had:"have",did:"do",made:"make",took:"take",came:"come",got:"get",said:"say",told:"tell",ate:"eat",gave:"give",wrote:"write",spoke:"speak",knew:"know",thought:"think",bought:"buy"},y=[[/\bpeoples\b/gi,"people","people خودش جمع است."],[/\binformations\b/gi,"information","information غیرقابل شمارش است."],[/\badvices\b/gi,"advice","advice غیرقابل شمارش است."],[/\bhomeworks\b/gi,"homework","homework غیرقابل شمارش است."],[/\bfurnitures\b/gi,"furniture","furniture غیرقابل شمارش است."],[/\bequipments\b/gi,"equipment","equipment غیرقابل شمارش است."],[/\bmoneys\b/gi,"money","money غیرقابل شمارش است."],[/\bnews are\b/gi,"news is","news مفرد است."],[/\bevery peoples\b/gi,"every person","every + اسم مفرد."]];function F(e){let t=(e.match(/[A-Za-z][A-Za-z0-9' ,.;:!?-]{5,}/g)??[]).map(e=>e.trim()).sort((e,t)=>t.length-e.length)[0];if(!t||t.split(/\s+/).length<3)return null;let n=t.replace(/\s+/g," ").trim(),i=n,l=[],a=(e,t,n)=>{if(!e.test(i))return;let a=i;(i=i.replace(e,t))!==a&&l.push({wrong:a,right:i,why:n})};for(let e of m.g){let t=e.wrong.replace(/[.!?]$/,"").toLowerCase();!(t.length<6)&&i.toLowerCase().includes(t)&&a(RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i"),e.right.replace(/[.!?]$/,""),e.fa)}for(let[e,t,n]of y)a(e,t,n);a(/\b(he|she|it)\s+(don't|do not)\b/gi,"$1 doesn't","سوم‌شخص مفرد با doesn't می‌آید."),a(/\b(he|she|it)\s+(have)\b/gi,"$1 has","سوم‌شخص مفرد: has."),a(/\b(he|she|it)\s+(go|like|want|need|make|take|play|study|watch|work|live|eat|come|know|think)\b/gi,(e,t,n)=>{let i;return`${t} ${"have"===(i=n.toLowerCase())?"has":/(s|sh|ch|x|z|o)$/.test(i)?i+"es":/[^aeiou]y$/.test(i)?i.slice(0,-1)+"ies":i+"s"}`},"سوم‌شخص مفرد به فعل s می‌گیرد (go→goes، study→studies)."),a(/\b(I|you|we|they)\s+(goes|likes|wants|needs|makes|takes|plays|studies|watches|works|lives)\b/gi,(e,t,n)=>{let i;return`${t} ${i=n.toLowerCase(),/ies$/.test(i)?i.slice(0,-3)+"y":/(ches|shes|xes|sses|zes|oes)$/.test(i)?i.slice(0,-2):/s$/.test(i)?i.slice(0,-1):i}`},"با I/you/we/they فعل بدون s است."),a(/\b(they|we|you)\s+was\b/gi,(e,t)=>`${t} were`,"با they/we/you فعل were می‌آید."),a(/\b(he|she|it)\s+were\b/gi,(e,t)=>`${t} was`,"با he/she/it فعل was می‌آید."),a(/\bI\s+were\b/g,"I was","با I فعل was می‌آید."),a(/\bdidn't\s+(\w+ed|went|saw|had|did|made|took|came|got|said|told)\b/gi,(e,t)=>`didn't ${E[t.toLowerCase()]??t.replace(/ed$/,"")}`,"بعد از didn't فعل ساده می‌آید."),a(/\bmore\s+(better|worse|easier|bigger|faster|taller|older)\b/gi,"$1","خود صفت تفضیلی است؛ more لازم ندارد."),a(/\bthe\s+most\s+(easiest|best|worst|biggest|fastest)\b/gi,"the $1","صفت عالی است؛ most لازم ندارد."),a(/\ba\s+([aeiou]\w+)/g,"an $1","قبل از صدای واکه an می‌آید."),a(/\ban\s+([^aeiou\s]\w*)/g,"a $1","قبل از صدای همخوان a می‌آید."),a(/\b(don't|doesn't|didn't|can't|won't)\s+(\w+)\s+(no|nothing|nobody)\b/gi,"$1 $2 anything","در انگلیسی معیار دو منفی نمی‌آید."),a(/\bsince\s+(\d+|two|three|four|five|ten)\s+(years?|months?|weeks?|days?|hours?)\b/gi,"for $1 $2","برای مدت از for استفاده کن."),a(/\bI\s+am\s+(go|come|eat|study|work|play|read|write)\b/gi,"I am $1ing","حال استمراری: am + ing."),a(/\bI\s+have\s+(\d+)\s+years?\b/gi,"I am $1 years old","سن با am گفته می‌شود."),a(/\bhow much\s+(years|people|books|friends|days|hours)\b/gi,"how many $1","قابل شمارش با how many."),a(/\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g,"on $1","روزهای هفته با on می‌آیند."),a(/\bin the weekend\b/gi,"at the weekend","آخر هفته با at the weekend."),a(/\bmarried with\b/gi,"married to","married to درست است."),a(/\bdiscuss about\b/gi,"discuss","discuss مفعول مستقیم می‌گیرد."),a(/\bexplain me\b/gi,"explain to me","explain ... to somebody."),a(/\bmake a photo\b/gi,"take a photo","عکس گرفتن با take."),a(/\bopen the light\b/gi,"turn on the light","روشن کردن چراغ با turn on."),a(/\bclose the light\b/gi,"turn off the light","خاموش کردن چراغ با turn off."),a(/\b(very|too)\s+much\s+(like|love)\b/gi,"$2 very much","very much بعد از فعل می‌آید.");let s=[];0===l.length&&/^[a-z]/.test(i)&&(i=i.charAt(0).toUpperCase()+i.slice(1),l.push({wrong:n,right:i,why:"جمله با حرف بزرگ شروع می‌شود."})),l.some(e=>e.why.includes("برای مدت از for"))&&s.push("با for/since معمولاً حال کامل طبیعی‌تر است: I have lived here for two years."),l.length&&!/[.!?]$/.test(i)&&(i+=".",s.push("نقطهٔ پایان جمله را فراموش نکن."));let r=l.slice(0,4);if(0===r.length&&0===s.length)return{text:`✅ از نظر ساختارهای پرتکرار ایرادی ندیدم:
\xab${n}\xbb

برای بررسی کامل‌تر (امل، واژه، لحن) از صفحهٔ بررسی نوشته استفاده کن. اگر جمله را در موقعیت واقعی هم بگویی، سریع‌تر تثبیت می‌شود.`,speakEn:n,link:{href:"/writing-check",label:"بررسی کامل نوشته ✍️"},chips:["جملهٔ دیگری چک کن ✍️","فرق affect و effect","روش یادگیری 🧠"]};let o=r.map((e,t)=>`${t+1}) ❌ ${e.wrong}
   ✅ ${e.right}
   💡 ${e.why}`).join("\n\n"),h=s.length?`

📝 ${s.join("\n📝 ")}`:"";return{text:`✍️ چند نکته در جمله‌ات دیدم:

${o}${h}

📌 نسخهٔ اصلاح‌شده:
${i}`,speakEn:i,link:{href:"/writing-check",label:"بررسی کامل نوشته ✍️"},chips:["جملهٔ دیگری چک کن ✍️","اشتباه‌های رایج 🚫","از من آزمون بگیر 📝"]}}function v(e){if(!/قدم بعدی|از کجا شروع|چی بخونم|چی بخوانم|next step|برنامهٔ دوره|دورهٔ صفر|صفر تا/.test(e))return null;let t=w.k[0],i=w.U.slice(0,4).map(e=>`• ${e.emoji} مرحلهٔ ${(0,n.f)(e.n)} (${e.cefr}) — ${e.title}`).join("\n");return{text:`🗺️ دورهٔ ${(0,n.f)(w.k.length)} گامی، ${(0,n.f)(w.U.length)} مرحله از صفر تا C1:
${i}
…

قدم اول: \xab${t.fa}\xbb — ${t.goal}
معیار موفقیت: ${t.test}

اگر سطحت را نمی‌دانی، اول سطح‌سنجی بده تا از مرحلهٔ درست شروع کنی.`,link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:["سطح‌سنجی 📍","قدم بعدی 🚀","برنامهٔ امروز 📅"]}}function I(e){let t=e.trim();if(!t)return null;let i=!/[\u0600-\u06FF]/.test(t)&&/^(i|you|he|she|it|we|they|this|that|there|my|his|her|our|your|their)\b/i.test(t.trim())&&t.trim().split(/\s+/).length>=3;if(/درسته|صحیح|تصحیح|غلط|چک\s*[‌]?کن|correct|check\s+this/i.test(t)||i){let e=F(t);if(e)return e}let l=v(t);if(l)return l;let a=[...t].reduce((e,t)=>e+t.charCodeAt(0),0),r=e=>e[a%e.length];if(/اصطلاح|idiom/i.test(t)&&!/فرق|تفاوت/.test(t)){let e=r(s.J);return{text:`🧩 ${e.en} = ${e.fa}
ترجمهٔ تحت‌اللفظی: ${e.literal}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/idioms",label:"همهٔ اصطلاح‌ها"},chips:["یه اصطلاح دیگه 🧩","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/فعل\s*عبارتی|phrasal/i.test(t)){let e=r(c.x);return{text:`🔗 ${e.en} = ${e.fa}
معنی: ${e.meaning}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"},chips:["فعل عبارتی بعدی 🔗","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/هم\s*[‌]?نشینی|collocation/i.test(t)){let e=r(g.T);return{text:`🧱 ${e.en} = ${e.fa}

${e.exEn}
${e.exFa}${e.note?`

💡 ${e.note}`:""}`,speakEn:e.exEn,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"},chips:["هم‌نشینی بعدی 🧱","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]}}if(/حرف\s*اضافه|preposition/i.test(t)){let e=r(d.W);return{text:`📍 ${e.head} = ${e.fa}
${e.exEn}
${e.exFa}${e.wrong?`
❌ ${e.wrong}`:""}${e.tip?`
💡 ${e.tip}`:""}`,speakEn:e.exEn,link:{href:"/prepositions",label:"همهٔ حروف اضافه"},chips:["حرف اضافهٔ بعدی 📍","از من آزمون بگیر 📝","مثال بیشتر 📚"]}}if(/کلمات?\s*ربط|linking\s*words?/i.test(t)){let e=r($.o);return{text:`🔗 ${e.word} = ${e.fa}
${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/linking-words",label:"همهٔ کلمات ربط"},chips:["کلمهٔ ربط بعدی 🔗","از من آزمون بگیر 📝","فرق however و but"]}}if(/تلفظ|pronounce|phonetic/i.test(t)){let e=(t.replace(/[\u0600-\u06FF]/g," ").match(/[A-Za-z][A-Za-z'’-]{2,}/g)?.filter(e=>!/^(?:pronounce|pronunciation|phonetic|phonetics|word|english)$/i.test(e))??[])[0];if(e){let t=u.M.find(t=>t.examples.some(t=>t.en.toLowerCase()===e.toLowerCase())),n=t?.examples.find(t=>t.en.toLowerCase()===e.toLowerCase());return{text:t&&n?`🔊 ${n.stress}
(${n.en} = ${n.fa})

قاعده: ${t.title} — ${t.ruleFa}

${t.examples.slice(0,3).map(e=>`• ${e.stress} (${e.fa})`).join("\n")}`:`🔊 \xab${e}\xbb
تکیه را روی هجای اصلی بگذار و بقیه را کوتاه‌تر بخوان. دکمهٔ پخش را بزن، سه بار تکرار کن: آهسته، معمولی، سریع.`,speakEn:e,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🎯 جفت‌های کمینه","🎵 تکیه و آهنگ","از من آزمون بگیر 📝"]}}}if(/آزمون|کوییز|quiz|تست/i.test(t)&&!/دیکته|dictation/i.test(t)){let e=(0,k.i)(5);return{text:`📝 آزمون سریع: ${(0,n.f)(e.length)} سؤال. جملهٔ درست را انتخاب کن؛ بعد از هر جواب توضیح می‌بینی.`,startQuiz:e,link:{href:"/review",label:"آزمون‌های بیشتر 📝"},chips:["آزمون دیگه 📝","دیکته بگیر 🎧","روش یادگیری 🧠"]}}if(/دیکته|dictation|املا/i.test(t))return{text:"🎧 دیکته: یک جملهٔ کوتاه پخش می‌شود؛ هرچه شنیدی بنویس، بعد با متن اصلی مقایسه کن. ۵ جمله در هر دور کافی است — کیفیت مهم‌تر از تعداد است.",link:{href:"/dictation",label:"شروع دیکته 🎧"},chips:["دیکته بگیر 🎧","تمرین شنیداری 🎧","روش یادگیری 🧠"]};let o=(t.match(/[A-Za-z][A-Za-z' -]{3,}/g)??[]).map(e=>e.trim().toLowerCase()).sort((e,t)=>t.length-e.length)[0]??"";if(o&&o.split(/\s+/).length>=2&&(/معنی|یعنی|چی\s*[‌]?می\s*[‌]?شه|what does|meaning/i.test(t)||t.toLowerCase()===o)){let e=s.J.find(e=>e.en.toLowerCase()===o);if(e)return{text:`🧩 ${e.en} = ${e.fa}
ترجمهٔ تحت‌اللفظی: ${e.literal}

${e.exEn}
${e.exFa}`,speakEn:e.exEn,link:{href:"/idioms",label:"همهٔ اصطلاح‌ها"},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","یه اصطلاح دیگه 🧩"]};let t=c.x.find(e=>e.en.toLowerCase()===o);if(t)return{text:`🔗 ${t.en} = ${t.fa}
معنی: ${t.meaning}

${t.exEn}
${t.exFa}`,speakEn:t.exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"},chips:["مثال بیشتر 📚","با آن جمله بساز ✍️","از من آزمون بگیر 📝"]};let n=g.T.find(e=>e.en.toLowerCase()===o);if(n)return{text:`🧱 ${n.en} = ${n.fa}

${n.exEn}
${n.exFa}${n.note?`

💡 ${n.note}`:""}`,speakEn:n.exEn,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"},chips:["هم‌نشینی‌های این فعل 🧱","از من آزمون بگیر 📝","مثال بیشتر 📚"]}}if(/تکیه|استرس کلمه|استرس کلمات|آهنگ جمله|آهنگ سؤال|آهنگ سوال|intonation|word stress/i.test(t)){let e=t.replace(/[«»"'?؟!.,،:]/g," ").split(/\s+/).find(e=>/^[a-zA-Z-]{3,}$/.test(e)&&!/^(word|stress|intonation)$/i.test(e)),n=e?(0,u.f)(e):null;if(n){let e=n.examples.map(e=>`• ${e.stress} — ${e.fa}`).join("\n");return{text:`🎵 قاعدهٔ \xab${n.title}\xbb
${n.ruleFa}

${e}${n.tip?`

💡 ${n.tip}`:""}

با دکمهٔ صدا گوش بده و هجای بزرگ را بلندتر بگو.`,speakEn:n.examples[0]?.en,link:{href:"/stress",label:"همهٔ قواعد تکیه و آهنگ"},chips:["آهنگ سؤال چطور است؟ 🎵","مثال بیشتر 📚","از من آزمون بگیر 📝"]}}let i=/آهنگ|intonation/i.test(t)?u.M.filter(e=>"آهنگ"===e.kind):[];if(i.length){let e=i.map(e=>`• ${e.title}: ${e.examples[0]?.stress} — ${e.ruleFa}`).join("\n");return{text:`🎵 آهنگ جمله، معنا را عوض می‌کند:
${e}`,speakEn:i[0]?.examples[0]?.en,link:{href:"/stress",label:"همهٔ قواعد آهنگ"},chips:["تکیهٔ important","مثال بیشتر 📚","از من آزمون بگیر 📝"]}}let l=u.M.slice(0,6).map(e=>`• ${e.title}: ${e.examples[0]?.stress}`).join("\n");return{text:`🎵 تکیه، معنای کلمه را عوض می‌کند. شش قاعدهٔ پرکاربرد:
${l}

اسم کلمه‌ات را بنویس (مثلاً \xabتکیهٔ education\xbb) تا قاعدهٔ دقیقش را بگویم.`,link:{href:"/stress",label:`${u.M.length} قاعدهٔ تکیه و آهنگ`},chips:["تکیهٔ important","آهنگ سؤال چطور است؟ 🎵","تلفظش 🔊"]}}if(/روش\s*[‌]?\s*(?:یادگیری|مطالعه|حفظ)|چطور (?:حفظ|یاد بگیرم|درس بخونم)|چرا یادم می\s*[‌]?\s*(?:ره|رود)|فراموش می\s*[‌]?\s*کنم|تکنیک مطالعه|study (?:method|technique)|یادگیری مؤثر|یادگیری موثر/.test(t)){let e=e=>p.C.find(t=>e.test(t.id)||e.test(t.title)||e.test(t.fa));if(/^(?:روش\s*[‌]?\s*(?:یادگیری|مطالعه)|تکنیک مطالعه|study (?:method|technique))[؟?!. ]*$/.test(t)){let e=p.C.slice(0,8).map(e=>`• ${e.emoji} ${e.fa} — ${e.time}`).join("\n");return{text:`🧠 ${p.C.length} روش علمی یادگیری داریم. هشت روش پایه:
${e}

بگو مشکلت چیست (حفظ کردن، تلفظ، شنیدن، نوشتن، صحبت) تا روش دقیقش را با گام‌ها بدهم.`,link:{href:"/methods",label:`${p.C.length} روش یادگیری با گام‌ها`},chips:["چطور حفظ کنم؟ 🧠","تلفظ را چطور تمرین کنم؟ 🎧","روان صحبت کردن 🗣️"]}}let n=/حفظ|فراموش|یادم می/.test(t)&&e(/srs|bedsrs|recall/)||/تلفظ|لهجه/.test(t)&&e(/shadowing|record/)||/گوش|شنیدن/.test(t)&&e(/predict|narrow/)||/نوشت/.test(t)&&e(/journal|backtrans/)||/صحبت|روان|حرف بزن/.test(t)&&e(/oneminute|selftalk/)||/واژه|کلمه/.test(t)&&e(/chunks|vnotebook|collofirst/)||p.C[t.length%p.C.length],i=n.steps.map((e,t)=>`${t+1}) ${e}`).join("\n");return{text:`🧠 ${n.emoji} ${n.fa} (${n.title})
${n.why}

گام‌ها:
${i}

⏱️ ${n.time}
⚠️ اشتباه رایج: ${n.pitfall}`,link:{href:"/methods",label:`${p.C.length} روش یادگیری`},chips:["یک روش دیگر 🧠","برنامه امروز 📅","از من آزمون بگیر 📝"]}}let h=(0,x.K)(t);if(h)return{text:`🔀 ${h.a.w} یا ${h.b.w}؟

• ${h.a.w} = ${h.a.fa}
  ${h.a.exEn}
  ${h.a.exFa}
• ${h.b.w} = ${h.b.fa}
  ${h.b.exEn}
  ${h.b.exFa}

💡 ${h.tip}`,speakEn:h.a.exEn,link:{href:"/confusing-words",label:"همهٔ جفت‌های گیج‌کننده"},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","تفاوت however و but"]};if(/فرق|تفاوت|difference/i.test(t)){let e=t.toLowerCase().match(/[a-z][a-z-]{1,19}/g)??[],n=$.o.filter(t=>e.includes(t.word.toLowerCase()));if(n.length>=1){let e=n.slice(0,3).map(e=>`• ${e.word} (${e.cat} • ${e.register}) = ${e.fa}
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n\n");return{text:`🔗 ${e}

هر دو درست‌اند؛ تفاوتشان در \xabنقش\xbb و \xabلحن\xbb است: اما/ولی → but، با این حال → however.`,speakEn:n[0]?.exEn,link:{href:"/linking-words",label:`${$.o.length} کلمهٔ ربط`},chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","کلمات ربط 🔗"]}}}if(/مؤدب|مودب|رسمی|خودی|محاوره|لحن|how (?:can|do) i say/i.test(t)||/چی بگم وقتی|چی بگویم وقتی|چطور بگم وقتی/.test(t)){let e=(0,f.z)(t);if(e)return{text:`🎭 \xab${e.fa}\xbb در سه لحن:

🎩 رسمی: ${e.formal}
🙂 معمولی: ${e.neutral}
👕 خودی: ${e.casual}${e.tip?`

💡 ${e.tip}`:""}`,speakEn:e.neutral,link:{href:"/functions",label:"همهٔ کارکردها در سه لحن"},chips:["یک لحن دیگر 🎭","مثال در جمله 📚","با من نقش‌بازی کن 🎬"]};if(!/مؤدب|مودب|رسمی|خودی|محاوره|لحن/i.test(t))return null;let n=[...new Set(f.e.map(e=>e.cat))].slice(0,8).join(" • ");return{text:`🎭 برای هر کاری یک جملهٔ آماده هست: ${n}…
بگو چه کاری می‌خواهی (مثلاً \xabعذرخواهی مؤدبانه\xbb یا \xabرد کردن دعوت\xbb) تا سه لحنش را بدهم.`,link:{href:"/functions",label:`${f.e.length} کارکرد زبان`},chips:["عذرخواهی مؤدبانه","رد کردن دعوت","شکایت رسمی"]}}if(/small.?talk|گفت.?وگوی روزمره|مکالمهٔ روزمره|مکالمه روزمره|چی بگم وقتی|با من گفتگو|با من حرف بزن|تمرین مکالمهٔ کوتاه/i.test(t)){let e=(0,b.x)(t)??(0,b.I)(t);return{text:`💬 یک سؤال واقعی از مکالمهٔ روزمره (${e.cat} • ${e.level}):

❓ ${e.qEn}
(${e.qFa})

اول خودت بلند جواب بده؛ بعد پاسخ مدل:
✅ ${e.aEn}
(${e.aFa})${e.tip?`

💡 ${e.tip}`:""}`,speakEn:e.qEn,link:{href:"/small-talk",label:`${b.H.length} گفت‌وگوی روزمره`},chips:["یک سؤال دیگر 💬","موضوع خانواده 👨‍👩‍👧","با من نقش‌بازی کن 🎬"]}}return null}e.s(["r",0,F,"f",0,v],26934),e.s(["f",0,I],73513);var S=e.i(962),j=e.i(23197),C=e.i(78783),O=e.i(73256),M=e.i(73197),L=e.i(52019);let T=null;function D(){return T||(T=[],t.SEED_BOOKS.forEach(e=>e.units.forEach(t=>t.vocab.forEach(n=>{T.push({...n,bookFa:e.titleFa,slug:e.slug,level:e.level,pos:t.position})})))),T}var z=e.i(45145);let B=t.SEED_BOOKS.reduce((e,t)=>e+t.units.reduce((e,t)=>e+t.vocab.length,0),0),K=t.SEED_BOOKS.reduce((e,t)=>e+t.units.length,0);function q(e,n){return(0,z.C)(e,n,t.SEED_BOOKS)}function _(e,n){return(0,z.F)(e,n,t.SEED_BOOKS)}let A={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function W(e){return e.replace(/[۰-۹]/g,e=>A[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632))}function H(e){let t=W(e),n=null,i=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(i?n=Math.min(5,Math.max(0,parseInt(i[1],10))):/استارتر|starter/i.test(t)&&(n=0),null===n)return null;let l=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return l?{level:n,pos:Math.min(15,Math.max(1,parseInt(l[1],10)))}:null}function R(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let n=V(),l=null;for(let e of t)if(!(e.length<3))for(let t of n){let n=t.en.toLowerCase();if(Math.abs(n.length-e.length)>2)continue;let a=(0,i.W)(e,n),s=n.length>5?2:1;a>0&&a<=s&&(!l||a<l.d)&&(l={w:t,d:a})}return l?l.w:null}function J(e,t,n=5){let i=_(e,t);if(!i)return[];let l=[...i.u.questions.map(e=>({...e,bookFa:i.b.titleFa,unitFa:i.u.titleFa,level:i.b.level,pos:i.u.position}))];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,n)}function Q(e=5){try{if(!window.localStorage)return[];let n=new Set;for(let e=0;e<window.localStorage.length;e++){let t=window.localStorage.key(e)||"";if(t.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(t)||"[]").forEach(e=>{e&&e.qEn&&n.add(e.qEn)})}catch{}}if(!n.size)return[];let i=[];t.SEED_BOOKS.forEach(e=>e.units.forEach(t=>t.questions.forEach(l=>{n.has(l.qEn)&&i.push({...l,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})})));let l=[...i];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,e)}catch{return[]}}function U(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function Z(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let n=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),i=n(t[1]),l=n(t[2]);return i&&l?[i,l]:null}function P(e,n=4){for(let i of t.SEED_BOOKS)for(let t of i.units)if(t.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return t.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,n).map(e=>({en:e.en,fa:e.fa}));return[]}let N={پایه:0,متوسط:3,پیشرفته:5};function V(){let e=[];return t.SEED_BOOKS.forEach(t=>t.units.forEach(n=>n.vocab.forEach(i=>e.push({...i,bookFa:t.titleFa,unitFa:n.titleFa,slug:t.slug,level:t.level,pos:n.position})))),r.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:N[t.level]??2,pos:0})),e}function G(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function X(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function Y(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function ee(e){let t=V(),n=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(n.sort((e,t)=>t.length-e.length),n)){let n=t.find(t=>t.en.toLowerCase()===e);if(n)return n}for(let e of n){let n=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(n)return n}let i=Y(e),l=null,a=0;for(let e of t){let t=0;for(let n of i)e.fa.includes(n)&&n.length>1&&(t+=n.length);t>a&&(a=t,l=e)}return a>=2?l:null}function et(e){let n=[...Y(e),...e.toLowerCase().match(/[a-z']+/g)||[]],i=-1,l=0,a=0;if(t.SEED_BOOKS.forEach((e,t)=>e.units.forEach((e,s)=>{let r=0;for(let t of n){let n=t.toLowerCase();!(t.length<=2)&&(e.gFa.toLowerCase().includes(n)||e.gEn.toLowerCase().includes(n)?r+=4*t.length:e.titleFa.includes(t)?r+=2*t.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(n)&&(r+=t.length))}r>i&&(i=r,l=t,a=s)})),i<3)return null;let s=t.SEED_BOOKS[l],r=s.units[a];return{b:s,u:r}}function en(e){let n=Y(e),i=-1,l=0,a=0;return(t.SEED_BOOKS.forEach((e,t)=>e.units.forEach((e,s)=>{let r=`${e.sFaTitle} ${e.sEnTitle} ${e.titleFa} ${e.themeFa}`,o=0;for(let e of n)e.length>1&&r.includes(e)&&(o+=2*e.length);o>i&&(i=o,l=t,a=s)})),i<2)?null:{b:t.SEED_BOOKS[l],u:t.SEED_BOOKS[l].units[a]}}function ei(){return(0,i.T)(V(),1,(0,i.N)()+"-tutor")[0]}function el(){let e=V();return e[Math.floor(Math.random()*e.length)]}function ea(e){let t=[],n=e.replace(/\s+/g," ").trim(),i=n;/\bi\b/.test(i)&&(i=i.replace(/\bi\b/g,"I"),t.push("«i» تنها همیشه بزرگ نوشته می‌شود: I"));let l=i;return(i=i.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==l&&t.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(i)&&(i=i[0].toUpperCase()+i.slice(1),t.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(i)||(i+=".",t.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:i,notes:t,changed:i!==n}}let es=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}];function er(e=5){let n=[];try{let l=(0,i.U)();t.SEED_BOOKS.forEach(t=>t.units.forEach(i=>i.vocab.forEach(i=>{if(n.length>=e)return;let a=l[`${t.slug}:${i.en}`];a&&(a.box??0)===0&&n.push({en:i.en,fa:i.fa})}))),t.SEED_BOOKS.forEach(t=>t.units.forEach(i=>i.vocab.forEach(i=>{n.length>=e||l[`${t.slug}:${i.en}`]||n.some(e=>e.en===i.en)||n.push({en:i.en,fa:i.fa})})))}catch{}return n.slice(0,e)}e.s(["R",0,function(e,u={}){let d=e.trim(),k=u.ctx??null,w=(e,t)=>({...e,ctx:t});if(!d)return w({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:z.u},k);let E=I(d);if(E)return w(E,k);if(k?.kind==="word"){let e=ee(k.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(d)){let t=P(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return w({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:G(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},k)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(d))return w({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},k);if(e&&/املا|هجی|اسپل/.test(d))return w({text:`✍️ املای \xab${e.en}\xbb:
${U(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:U(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},k);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(d)){let t=P(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return w({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:G(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},k)}}if(k?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(d)){let e=_(k.level,k.pos);if(e){let{b:t,u:n}=e,i=n.gExplain.split(".")[0]+".";return w({text:`🧠 خیلی ساده: ${i}
مثال: ${n.gEx[0]?.en} یعنی \xab${n.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},k)}}if(k?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(d)){let e=_(k.level,k.pos);if(e){let{b:t,u:n}=e,i=n.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return w({text:`🧠 ${n.gFa} — توضیح کامل:
${n.gExplain}

همه مثال‌ها:
${i}`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},k)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(d))return w({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},k);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(d)&&!(ee(d)??R(d))){let e=(0,l.Q)();return w({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},k)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(d))return w({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},k);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(d))return w({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},k);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(d))return w({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},k);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(d))return w({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},k);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(d))return w({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},k);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(d)){let e=q(u.done??{},u.cefr);return w({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},k)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(d))return w({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},k);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(d)){let e=l.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,l.Q)();return w({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},k)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(d))return w({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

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

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:z.u},k);if(/^(سلام|hi|hello|درود|hey)/i.test(d))return w({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:z.u},k);let y=d.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(y){let e=y[1].replace(/[؟?!.]+$/,"").trim(),t=ee(e);if(t)return w({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${X(t)}`,speakEn:t.exEn,link:G(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let n=(0,o.n)(e);if(n){let t=n.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return w({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${n.titleFa}\xbb 👇`,speakEn:n.lines[0]?.en,link:{href:`/situations#${n.id}`,label:`دیدن \xab${n.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},k)}return w({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},k)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(d)){let e=r.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return w({text:`🗂️ واژه‌نامهٔ موضوعی: ${r.r.length} واژهٔ تازه در ${r.D.length} بستهٔ موضوعی — جدا از ${(0,n.f)(B)} واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},k)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(d)){let e=(0,o.n)(d)??(0,o.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return w({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},k)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(d))return w({text:`✍️ تمرین نوشتن: ${h.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${h.i[0].titleFa}\xbb و \xab${h.i[h.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},k);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(d))return w({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},k);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(d))return w({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},k);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(d)){let e=0,n=0,i=0;t.SEED_BOOKS.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length,n+=1,i+=t.questions.length}));let b=o.j.reduce((e,t)=>e+t.lines.length,0);return w({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+r.r.length} واژه (${e} کتاب + ${r.r.length} موضوعی)
• 📖 ${n} درس و داستان
• 📝 ${i} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${a.H.length} جملهٔ کاربردی + ${b} جملهٔ موقعیتی در ${o.j.length} موقعیت
• 🧩 ${s.J.length} اصطلاح • 💡 ${l.v.length} نکته • ✍️ ${h.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},k)}if(d.includes("کلمه روز")||d.includes("کلمه امروز")){let e=ei();return w({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:G(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(d)||d.includes("یادم بده")){let e=el();return w({text:`🎲 کلمه شانسی: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:G(e),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:e.en})}if(d.includes("مرسی")||d.includes("ممنون")||d.includes("تشکر"))return w({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:z.u},k);if(d.includes("تلفظ مثال")||"🔊"===d)return w({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:z.u},k);let F=Z(d);if(F){let e=ee(F[0]),t=ee(F[1]);if(e&&t)return w({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let i=e??t,l=e?F[1]:F[0];if(i)return w({text:`⚖️ \xab${l}\xbb هنوز توی ${(0,n.f)(B)} واژه کتاب‌های ما نیست، ولی \xab${i.en}\xbb را خوب بلدم:
• ${i.en} یعنی \xab${i.fa}\xbb ${i.emoji}
  مثال: ${i.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:i.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:i.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(d)){let e=d.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),n=t?ee(t):null;if(n)return w({text:`✍️ با \xab${n.en}\xbb جمله بساز:
الگو: ${n.exEn}
(${n.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:n.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}{let e=d.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!k&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(d)){let t=ee(e[1]);if(t)return w({text:`✍️ املای \xab${t.en}\xbb:
${U(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:U(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(d)){let e=q(u.done??{},u.cefr);return w({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},k)}if(/سطح من|سطحم/.test(d)){let e=u.cefr;return w({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},k)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(d))return w({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},k);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(d)){let e=(0,l.Q)();return w({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${l.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},k)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(d)){let e=q(u.done??{},u.cefr),t=ei();return w({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${t.en} یعنی \xab${t.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(d)){let e=(0,l.Q)(),t=u.name&&"زبان‌آموز"!==u.name?u.name:"عزیزم";return w({text:`🤗 اشکالی ندارد ${t}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},k)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(d))return w({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},k);{let e=d.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=ee(e[1]);if(t)return w({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(d))return w({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},k);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(d)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(d)&&/\s/.test(d.trim())&&d.trim().length>=6){let e=ea(d.trim());return e.changed?w({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${e.text}
${e.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:e.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k):w({text:`🌟 جمله‌ات عالی است: \xab${d.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:d.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(d))return w({text:`🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},k);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(d))return w({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},k);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(d))return w({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},k);if(/صفت‌ها|adjectives|دنیای صفت/.test(d)||/صفت/.test(d)&&!/تفضیلی|عالی|مقایسه|برترین/.test(d))return w({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},k);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(d)){let e=et(d);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return w({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(d)){let e=function(){let e=0,n=0;try{let l=(0,i.U)();t.SEED_BOOKS.forEach(t=>t.units.forEach(i=>i.vocab.forEach(i=>{n++;let a=l[`${t.slug}:${i.en}`];(!a||Date.now()>=a.next)&&e++})))}catch{n=720,e=720}return{due:e,total:n}}(),n=q(u.done??{},u.cefr);return w({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${n.titleFa}\xbb (${n.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},k)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(d)){let e=u.stats??{done:Object.keys(u.done??{}).length,streak:0},t=q(u.done??{},u.cefr);return w({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${t.titleFa}\xbb از ${t.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*t.level+t.pos}`,label:`ادامه \xab${t.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},k)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(d)){let e=t.SEED_BOOKS[Math.floor(2*Math.random())],n=e.units[Math.floor(Math.random()*e.units.length)],i=n.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),l=n.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return w({text:`🌙 قصه شب: \xab${n.sFaTitle}\xbb
${i}
${l}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:i,link:{href:`/learn/${100*e.level+n.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:n.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(d))return w({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(d))return w({text:`📚 فهرست هر ${(0,n.f)(K)} داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},k);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(d)){let e=er(5);return 0===e.length?w({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},k):w({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},k)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(d)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return w({text:`📅 امروز ${t} است!
به انگلیسی: ${n}
حالا بلند بگو: Today is ${n}! 🗣️`,speakEn:`Today is ${n}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},k)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(d)){let e=es[Math.floor(Math.random()*es.length)];return w({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},k)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(d))return w({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(d))return w({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},k);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(d))return w({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},k);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(d))return w({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},k);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(d))return w({text:`📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},k);{let e=d.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),n=(0,z.g)(t);if(n)return w({text:`🔗 \xab${t}\xbb:
• ${n[0]} یعنی \xab${n[1]}\xbb 🤝
• ${n[2]} یعنی \xab${n[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${n[0]}. ${n[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},k);let i=z.s[Math.floor(Math.random()*z.s.length)];return w({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${i[0]} یعنی \xab${i[1]}\xbb 🤝
• ${i[2]} یعنی \xab${i[3]}\xbb ⚡`,speakEn:`${i[0]}. ${i[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},k)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(d))return w({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},k);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(d))return w({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},k);{let e=d.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,l=e[1].trim(),a=(t=l.toLowerCase().trim(),V().find(e=>e.en.toLowerCase()===t)??null);if(a)return w({text:`✅ آفرین! املای \xab${a.en}\xbb کاملاً درست است!
یعنی \xab${a.fa}\xbb ${a.emoji}
مثال: ${a.exEn}`,speakEn:a.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:a.en});let s=function(e,t=2){let n=e.toLowerCase().trim(),l=null,a=99;for(let e of V()){let t=(0,i.W)(n,e.en.toLowerCase());t<a&&(a=t,l=e)}return a<=t?l:null}(l);return s?w({text:`🔍 نزدیک بود! \xab${l}\xbb غلط است.
✅ درستش: ${s.en} یعنی \xab${s.fa}\xbb
مثال: ${s.exEn}`,speakEn:s.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:s.en}):w({text:`🤔 \xab${l}\xbb را در ${(0,n.f)(B)} واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},k)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(d)){let e=ee(d)??R(d);if(e)return w({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:G(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(d))return w({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},k);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(d))return w({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},k);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(d))return w({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},k);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(d))return w({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},k);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(d))return w({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},k);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(d))return w({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},k);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(d))return w({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},k);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(d))return w({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},k);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(d))return w({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},k);if(/شرطی|conditional|if .* would/.test(d))return w({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},k);if(/مجهول|passive|معلوم/.test(d))return w({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},k);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(d))return w({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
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
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},k);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(d))return w({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},k);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(d))return w({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},k);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(d))return w({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},k);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(d))return w({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},k);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(d))return w({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کی), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},k);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(d))return w({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},k);if(/خواب|sleep|استراحت|مغز/.test(d))return w({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},k);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(d))return w({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},k);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(d))return w({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(d))return w({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},k);let v=ee(d);if(v)return w({text:`📖 ${v.en}
معنی: \xab${v.fa}\xbb
تلفظ: ${v.ph}
مثال: ${v.exEn}
(${v.exFa})
${X(v)}`,speakEn:v.en,link:G(v),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:v.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(d)){let e=et(d);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return w({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(d.includes("داستان")||d.includes("قصه")){let e=en(d);if(e){let t=e.u.storyEn.split(".")[0]+".";return w({text:`📖 \xab${e.u.sFaTitle}\xbb (${e.u.sEnTitle})
${t}
${e.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:t,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:e.b.level,pos:e.u.position})}let n=t.SEED_BOOKS[Math.floor(Math.random()*t.SEED_BOOKS.length)],i=n.units[Math.floor(Math.random()*n.units.length)],l=i.storyEn.split(".")[0]+".";return w({text:`📖 بذار یه داستان برات بگویم: \xab${i.sFaTitle}\xbb
${l}
${i.storyFa.split(".")[0]}.`,speakEn:l,link:{href:`/learn/${100*n.level+i.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:n.level,pos:i.position})}let T=H(d);if(T){let e=_(T.level,T.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(d)){let t=J(e.b.level,e.u.position,5);if(t.length)return{...w({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},k),startQuiz:t}}return w({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},k)}}if(/اشتباه|غلط/.test(d)&&!/املا|هجی|اسپل/.test(d)){let e=Q(5);return e.length?{...w({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},k),startQuiz:e}:w({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},k)}let A=R(d);if(A)return w({text:`🔍 منظورت \xab${A.en}\xbb بود؟
معنی: \xab${A.fa}\xbb
تلفظ: ${A.ph}
مثال: ${A.exEn}
(${A.exFa})
${X(A)}`,speakEn:A.en,link:G(A),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:A.en});let W="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";k?.kind==="word"?W=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:k?.kind==="grammar"?W=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:k?.kind==="story"&&(W=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`);let N=function(e){let t=e.trim();if(!t)return null;let n=(t.toLowerCase().match(/[a-z][a-z'-]{2,}/g)??[]).slice(0,4),l=(t.match(/[\u0600-\u06FF]{2,}/g)??[]).filter(e=>!["چیست","یعنی","معنی","چطور","بگو","لطفا","می","شود","کن","چه","چیه","را","به","از","که","با","برای","یک","من","تو","او","ما","شما","این","آن","ها","های","است","نیست","دارم","داری","دارد","می‌خواهم","میخواهم"].includes(e)).slice(0,3);if(!n.length&&!l.length)return null;let h=e=>n.some(t=>e.toLowerCase().includes(t)),u=e=>l.some(t=>e.includes(t)),d=(e,t)=>h(e)||u(t),k=D().filter(e=>d(e.en,e.fa)).slice(0,2),w=k.length?[]:r.r.filter(e=>d(e.en,e.fa)).slice(0,2),E=s.J.filter(e=>d(e.en,e.fa)).slice(0,3),y=c.x.filter(e=>d(e.en,e.fa)).slice(0,3),F=g.T.filter(e=>d(e.en,e.fa)).slice(0,3),v=$.o.filter(e=>d(e.word,e.fa)).slice(0,3),I=m.g.filter(e=>h(e.wrong)||h(e.right)).slice(0,2),T=p.C.filter(e=>d(e.title,e.fa)||u(e.why)).slice(0,2),z=b.H.filter(e=>h(e.qEn)||h(e.aEn)||u(e.qFa)).slice(0,2),B=f.e.filter(e=>h(e.neutral)||u(e.fa)||h(e.formal)).slice(0,2),K=x.N.filter(e=>h(e.a.w)||h(e.b.w)).slice(0,2),q=[...a.H,...S.K,...j.W].filter(e=>d(e.en,e.fa)).slice(0,3),_=o.j.flatMap(e=>e.lines.filter(e=>d(e.en,e.fa)).map(t=>({...t,titleFa:e.titleFa,id:e.id}))).slice(0,3),A=C.u.filter(e=>u(e.t)||u(e.d)).slice(0,2),W=O.V.filter(e=>h(e.en)||u(e.fa)).slice(0,1),H=M.B.filter(e=>n.some(t=>[e.b,e.p,e.pp].includes(t))).slice(0,2),R=L.q.filter(e=>h(e.titleEn)||u(e.titleFa)).slice(0,1);if(0===k.length+w.length+E.length+y.length+F.length+v.length+I.length+T.length+z.length+B.length+K.length+q.length+_.length+A.length+W.length+H.length+R.length){for(let e of n){if(e.length<4)continue;let t=null,n=3;for(let l of D()){let a=(0,i.W)(e,l.en.toLowerCase());a<n&&(n=a,t=l)}if(t&&n<=2)return{text:`🔍 منظورت \xab${t.en}\xbb بود؟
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
  ${e.exEn}`).join("\n")}`),K.length&&J.push(`🔀 تفاوت دو کلمه
${K.map(e=>`• ${e.a.w} = ${e.a.fa} / ${e.b.w} = ${e.b.fa}
  ${e.tip}`).join("\n")}`),v.length&&J.push(`🔗 کلمهٔ ربط
${v.map(e=>`• ${e.word} = ${e.fa}
  ${e.exEn}`).join("\n")}`),q.length&&J.push(`🗣️ جملهٔ کاربردی
${q.map(e=>`• ${e.en}
  ${e.fa}`).join("\n")}`),_.length&&J.push(`🎭 موقعیت \xab${_[0].titleFa}\xbb
${_.map(e=>`• ${e.en}
  ${e.fa}`).join("\n")}`),I.length&&J.push(`🚫 اشتباه رایج
${I.map(e=>`❌ ${e.wrong}
✅ ${e.right}
  ${e.fa}`).join("\n")}`),B.length&&J.push(`🎭 جملهٔ آماده
${B.map(e=>`• ${e.fa}: ${e.neutral}`).join("\n")}`),z.length&&J.push(`💬 گفت‌وگوی روزمره
${z.map(e=>`❓ ${e.qEn}
✅ ${e.aEn}`).join("\n")}`),A.length&&J.push(`💡 نکتهٔ یادگیری
${A.map(e=>`• ${e.t}: ${e.d}`).join("\n")}`),T.length&&J.push(`🧠 روش یادگیری
${T.map(e=>`• ${e.fa}: ${e.steps[0]} (${e.time})`).join("\n")}`);let Q=k[0]?.exEn??w[0]?.exEn??E[0]?.exEn??y[0]?.exEn??F[0]?.exEn??q[0]?.en??z[0]?.qEn,U=k.length?{href:`/learn/${100*k[0].level+k[0].pos}`,label:"درس مربوطه 📖"}:E.length?{href:"/idioms",label:"همهٔ اصطلاح‌ها"}:y.length?{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی"}:F.length?{href:"/collocations",label:"همهٔ هم‌نشینی‌ها"}:q.length?{href:"/phrases",label:"همهٔ جمله‌ها"}:_.length?{href:`/situations#${_[0].id}`,label:"همهٔ جمله‌های موقعیت"}:T.length?{href:"/methods",label:"همهٔ روش‌های یادگیری"}:{href:"/search",label:"جست‌وجوی کامل"};return{text:`🔎 از همهٔ بخش‌ها گشتم؛ این‌ها را پیدا کردم:

${J.slice(0,6).join("\n\n")}`,speakEn:Q,link:U,chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]}}(d);return w(N?N:{text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${W}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...z.u,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"],noMatch:!0},k)},"o",0,ea,"I",0,Z,"W",0,W,"h",0,R,"F",0,Q,"G",0,_,"l",0,er,"s",0,et,"N",0,en,"d",0,ee,"D",0,H,"J",0,function(e,n=5){return(0,z.I)(e,t.SEED_BOOKS,n)},"S",0,function(e=5){return(0,z.S)(t.SEED_BOOKS,e)},"w",0,el,"C",0,q,"p",0,P,"K",0,U,"H",0,J,"t",0,ei],94117)}]);