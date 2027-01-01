(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,73645,e=>{"use strict";let t;var n=e.i(6757),l=e.i(70070),a=e.i(13830),i=e.i(19042),r=e.i(35339),s=e.i(98229);function o(e){let t="u"<typeof localStorage?null:localStorage.getItem(r.s);return(0,r.e)(t)}let h=/(?:دفتر\s*اشتباهات|اشتباه(?:های|ها|م|م رو|م را)\s*(?:من|م؟)?\s*(?:را\s*)?(?:مرور|ببین|نشان|چیه|چیست|چقدر)|چه\s*اشتباه(?:هایی|ی)\s*(?:کردم|داشتم)|مرور\s*اشتباه(?:های|م))/i,f=/(?:تبدیل\s*جمله|مجهول.?سازی|نقل\s*قول|شرطی\s*(?:سازی|تمرین)|بازنویسی|ترکیب\s*جمله|تمرین\s*ساختار|send\s*me\s*a\s*transformation)/i,b=/(?:واژهٔ\s*(?:امروز|طلایی|ناآشنا|بلد\s*نیستم)|چالش\s*واژه|با\s*یک\s*واژه\s*جمله\s*بساز|از\s*واژه‌های\s*طلایی\s*(?:آزمون|تمرین)|تازه\s*ترین\s*واژه)/i;var $=e.i(64952),p=e.i(29481);function u(e){return e.replace(/[\u200c\u200e\u200f]/g," ").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))).replace(/[٠-٩]/g,e=>String("٠١٢٣٤٥٦٧٨٩".indexOf(e))).replace(/\s+/g," ").trim()}let c={اول:1,یک:1,دوم:2,دو:2,سوم:3,سه:3,چهارم:4,چهار:4,پنجم:5,پنج:5,ششم:6,شش:6,هفتم:7,هفت:7,هشتم:8,هشت:8,نهم:9,نه:9,دهم:10,ده:10,یازدهم:11,یازده:11,دوازدهم:12,دوازده:12},x=$.U.length,g=/صفر تا صد|نقشهٔ کامل|نقشه کامل|نقشهٔ کل|120 گام|مسیر ۱۲۰|دورهٔ ۱۲۰|دوره ۱۲۰|از کدام گام|چند گام|صفر تا صد.*(?:چیه|چیست|چند)|مسیر.*چند گام/,d=/گام\s*(?:بعد|بعدی|تازه)|مرحله\s*(?:بعد|بعدی)|گام بعدش/;function m(e){let t,n,a,i,r,s=Math.min(x,Math.max(1,e)),o=$.U[s-1],h=$.U[s]??null;return{text:`قدم بعدی تو: مرحلهٔ ${(0,l.f)(o.n)} — ${o.title} (${o.cefr})

`+(t=$.U[s-1],n=$.k.filter(e=>e.stage===s),a=`📍 مرحلهٔ ${(0,l.f)(t.n)} — ${t.cefr}: ${t.title}
🎯 ${t.summary}`,i=n.slice(0,4).map((e,t)=>`${(0,l.f)(t+1)}) ${e.fa} — ${e.goal}`).join("\n"),r=n.length>4?`
… و ${(0,l.f)(n.length-4)} گام دیگر در همین مرحله.`:"",`${a}

${i}${r}

✅ معیار موفقیت (اولین گام): ${n[0]?.test??""}
🔗 ابزار: ${n[0]?.learn.label??"دوره"}

تیک هر گام را در صفحهٔ /course بزن تا پیشرفتت ذخیره شود.`)+(h?`

بعد از این: مرحلهٔ ${(0,l.f)(h.n)} — ${h.title}`:"\n\n🎉 این آخرین مرحله است؛ حالا از خودت امتحان بگیر!"),link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:h?["گام بعدی",`مرحلهٔ ${(0,l.f)(h.n)}`,"آزمون بگیر 📝"]:["آزمون بگیر 📝","صفر تا صد را نشانم بده"],ctx:null}}function k(){try{return(0,p.j)()}catch{return 1}}var w=e.i(21232),y=e.i(38694),E=e.i(73513),v=e.i(94117),j=e.i(55736),I=e.i(78783),F=e.i(52019),C=e.i(42985),S=e.i(50322),z=e.i(48195),A=e.i(44169),M=e.i(42589),W=e.i(962),O=e.i(69104),B=e.i(46330),L=e.i(1824),T=e.i(65161),q=e.i(73256),_=e.i(73197),Z=e.i(93739),H=e.i(8798),D=e.i(85541),K=e.i(45987),N=e.i(10092),J=e.i(59227),R=e.i(77314),U=e.i(54792),Q=e.i(36045),G=e.i(32257),P=e.i(67576),V=e.i(98984),Y=e.i(23197),X=e.i(65888);let ee={پایه:0,متوسط:3,پیشرفته:5},et={پایه:0,متوسط:2,پیشرفته:4};function en(e){return(e||"").replace(/\s+/g," ").trim()}let el=function(){let e=[];S.SEED_BOOKS.forEach(t=>t.units.forEach(n=>{let l=`${t.titleFa} • درس ${n.position}: ${n.titleFa}`;n.vocab.forEach(n=>e.push({en:en(n.exEn),fa:n.exFa,source:l,level:t.level})),n.phrases.forEach(n=>e.push({en:en(n.en),fa:n.fa,source:l,level:t.level}))})),z.r.forEach(t=>e.push({en:en(t.exEn),fa:t.exFa,source:`واژه‌نامه • ${t.packFa}`,level:ee[t.level]??2})),A.j.forEach(t=>t.lines.forEach(n=>e.push({en:en(n.en),fa:n.fa,source:`موقعیت • ${t.titleFa}`,level:et[t.level]??2}))),M.H.forEach(t=>e.push({en:en(t.en),fa:t.fa,source:"جمله‌های کاربردی",level:1})),W.K.forEach(t=>e.push({en:en(t.en),fa:t.fa,source:"جمله‌های کاربردی",level:2})),Y.W.forEach(t=>e.push({en:en(t.en),fa:t.fa,source:"جمله‌های کاربردی",level:2}));let t=new Set,n=[];for(let a of e){var l;let e=(0,X.Q)(a.en);if(!e||t.has(e)||a.en.length<8||a.en.length>90||!a.fa||a.fa.length<2||(l=a.en,!/^[A-Za-z][A-Za-z0-9 ,.'"!?;:\-–—()/&%$]*$/.test(l)))continue;let i=(0,X.K)(a.en);i<2||i>12||(t.add(e),n.push({...a,en:a.en.replace(/\s+/g," ")}))}return n}();el.filter(e=>{let t=(0,X.K)(e.en);return t>=3&&t<=12&&e.en.length<=85});let ea=el.filter(e=>{let t=(0,X.K)(e.en);return t>=2&&t<=10&&e.en.length<=70}),ei=e=>({en:e.en,fa:e.fa,emoji:e.emoji,ph:e.ph,exEn:e.exEn,exFa:e.exFa}),er=(t=[],S.SEED_BOOKS.forEach(e=>e.units.forEach(n=>t.push({id:`book-${e.slug}-${n.position}`,label:`${e.titleFa} — درس ${n.position}: ${n.titleFa}`,short:`${e.titleFa} • درس ${n.position}: ${n.titleFa}`,emoji:"📘",words:n.vocab.map(ei)}))),z.D.forEach(e=>t.push({id:`pack-${e.id}`,label:`واژه‌نامهٔ موضوعی — ${e.titleFa}`,short:`واژه‌نامه • ${e.titleFa}`,emoji:e.emoji,words:e.words.map(ei)})),t);er.filter(e=>e.id.startsWith("book-")),er.filter(e=>e.id.startsWith("pack-"));var es=e.i(26662),eo=e.i(82375);function eh(e,t){try{return e?JSON.parse(e):t}catch{return t}}function ef(){let e=eh("u"<typeof localStorage?null:localStorage.getItem("lf_core_known"),[]),t=eh("u"<typeof localStorage?null:localStorage.getItem("lf_done"),{}),n=eh("u"<typeof localStorage?null:localStorage.getItem("lf_profile"),{}),l=eh("u"<typeof localStorage?null:localStorage.getItem("lf_leitner"),{}),a=eh("u"<typeof localStorage?null:localStorage.getItem("lf_daily_done"),{}),i=eh("u"<typeof localStorage?null:localStorage.getItem("lf_learner_profile"),{});return{known:new Set(Array.isArray(e)?e:[]),done:Object.keys(t||{}).length,xp:n.xp??0,streak:n.streak??0,cefr:n.cefr??"تعیین‌نشده",leitner:Object.keys(l||{}).length,daily:Object.keys(a||{}).filter(e=>a[e]).length,skills:i.skills??{}}}let eb={vocab:"واژگان",grammar:"گرامر",spelling:"املای دشوار",pronunciation:"تلفظ",listening:"شنیداری",reading:"درک مطلب",writing:"نوشتار",usUk:"تفاوت US/UK",academic:"واژگان آکادمیک",connected:"گفتار پیوسته"},e$=/(?:گزارش\s*پیشرفت|آمار\s*(?:من|یادگیری)|پیشرفت\s*(?:من|م چطوره|م چقدره|چقدر کردم)|چقدر\s*(?:پیشرفت|یاد گرفتم)|عملکرد\s*من)/i,ep=/(?:چرا\s*(?:اشتباه|غلط)|علت\s*(?:اشتباه|غلط)|اشتباه(?:م|م رو|م را)\s*چیه|کجای\s*(?:این\s*)?جمله\s*غلطه|تحلیل\s*غلط|توضیح\s*بده\s*چرا|why\s*(?:is|was)\s*(?:this|it)\s*wrong)/i;function eu(e){return(e.match(/[A-Za-z][A-Za-z'’\-0-9]*(?:[ \t,;:]+[A-Za-z0-9][A-Za-z'’\-0-9]*)*[.!?]?/g)??[]).map(e=>e.trim()).sort((e,t)=>t.split(/\s+/).length-e.split(/\s+/).length)[0]??""}let ec=/(?:برنامه\s*(?:ی|ٔ)?\s*(?:هفتگی|۷\s*روزه|هفت\s*روز)|برنامه\s*ساز|هفته\s*(?:ی|ٔ)?\s*(?:خودم|من)|plan\s*for\s*(?:a|the)\s*week)/i,ex=/(?:طبیعی.?تر|روان.?تر|حرفه.?ای.?تر|رسمی.?تر|بهتر\s*بنویس|بهبود\s*دادن\s*(?:این\s*)?جمله|improve\s*(?:this|my)\s*(?:sentence|writing)|make\s*(?:this|it)\s*more\s*(?:natural|formal|professional))/i,eg=/(?:واژه|کلمه)\s*(?:ی|ٔ)?\s*(?:پیشرفته|سطح\s*بالا|آکادمیک|حرفه.?ای|جدید|سخت|C1|C2)|یک\s*واژه\s*(?:ی|ٔ)?\s*(?:جدید|سخت|پیشرفته)|advanced\s*word|teach\s*me\s*a\s*(?:new|advanced)\s*word/i;var ed=e.i(30422),em=e.i(33319);function ek(e){return e.replace(/[\u200c\u200e\u200f]/g," ").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ه").replace(/[أإآ]/g,"ا").replace(/بلیت/g,"بلیط").replace(/[\u064B-\u0652\u0670]/g,"").replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))).replace(/[^آ-یa-zA-Z0-9\s]/g," ").replace(/\s+/g," ").trim()}e.i(26934);let ew=new Set(["از","به","با","که","را","رو","در","برای","این","آن","یه","یک","و","یا","من","تو","او","ما","شما","اون","است","هست","بود","شد","میشه","می","خوام","کن","کنم","کنی","کنه","کنید","بگم","بگو","بگویم","بگیم","بگید","چطور","چجوری","چگونه","چطوری","چی","چیه","چیست","انگلیسی","انگلیسیش","انگلیسی‌اش","ترجمه","معنی","یعنی","لطفا","لطفاً","دارم","داره","میخوام","می‌خوام","خواهم","می‌شه","می‌شود","بشه","شود","کرد","کردن","چکار","چیکار","حالا","دیگه"]);function ey(e){return ek(e).split(" ").filter(e=>e.length>=2&&!ew.has(e))}let eE=new Set(["a","an","the","is","am","are","was","were","be","to","of","in","on","at","and","or","but","i","you","he","she","it","we","they","this","that","there","my","your","his","her","its","our","their","do","does","did","have","has","had","will","would","can","could","should","not"]),ev=null;function ej(){if(ev)return ev;let e=[],t=new Set,n=(n,l,a,i)=>{let r=n.trim(),s=l.trim();if(!r||!s)return;let o=r.toLowerCase().replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();if(!o||t.has(o))return;t.add(o);let h=new Set(r.toLowerCase().match(/[a-z]+/g)?.filter(e=>e.length>1&&!eE.has(e))??[]);e.push({en:r,fa:s,href:a,label:i,toks:new Set(ey(s)),norm:ek(s),enToks:h})};return ea.forEach(e=>n(e.en,e.fa,"/translate","تمرین ترجمه")),A.j.forEach(e=>e.lines.forEach(t=>n(t.en,t.fa,"/situations",`موقعیت \xab${e.titleFa}\xbb`))),M.H.forEach(e=>n(e.en,e.fa,"/phrases","جمله‌های کاربردی")),W.K.forEach(e=>n(e.en,e.fa,"/phrases","جمله‌های کاربردی")),Y.W.forEach(e=>n(e.en,e.fa,"/phrases","جمله‌های کاربردی")),O.J.forEach(e=>n(e.en,e.fa,"/idioms","اصطلاح‌ها")),ev=e,e}let eI=null;function eF(){if(eI)return eI;let e=new Map,t=t=>{let n=t.en.toLowerCase();n&&!e.has(n)&&e.set(n,t)};return S.SEED_BOOKS.forEach(e=>e.units.forEach(e=>e.vocab.forEach(e=>t({en:e.en,fa:e.fa})))),z.r.forEach(e=>t({en:e.en,fa:e.fa})),eI=[...e.values()]}let eC=/(?:چطور|چجوری|چگونه|چطوری)\s*(?:بگم|بگویم|بنویسم|بگیم|بگید)|به\s*انگلیسی|انگلیسی(?:ش|اش|\s*ش)?\s*(?:چی(?:ه|ست|میشه|می‌شه))|how\s+(?:do|can|should|would)\s+(?:i|you|we)\s+say|(?:ترجمه|معنی)\s*(?:کن|کنید|کنم)/i,eS=new Set(["am","is","are","was","were","be","been","being"]),ez=new Set(["do","does","did"]),eA=new Set(["will","would","can","could","should","must","may","might","shall"]),eM=new Set(["what","who","where","when","why","how","which","whose","whom"]),eW=new Set(["i","you","he","she","it","we","they","this","that","these","those","there"]),eO={is:"بودن (فعل to be)",am:"بودن (فعل to be)",are:"بودن (فعل to be)",was:"بود (گذشتهٔ to be)",were:"بودند (گذشتهٔ to be)",be:"بودن",been:"قسمت سوم be",has:"داشتن (سوم شخص)",have:"داشتن",had:"داشت (گذشته/قسمت سوم)",does:"انجام دادن (کمکی/سوم شخص)",do:"انجام دادن (کمکی)",did:"انجام داد (گذشته/کمکی)",done:"قسمت سوم do",not:"نه (منفی‌ساز)","n't":"نه (منفی‌ساز)",a:"یک (حرف تعریف نامعین)",an:"یک (حرف تعریف نامعین)",the:"حرف تعریف معرفه",i:"من",you:"تو / شما",he:"او (مرد)",she:"او (زن)",it:"آن",we:"ما",they:"آن‌ها",my:"مال من",your:"مال تو",his:"مال او",her:"مال او / او را",its:"مال آن",our:"مال ما",their:"مال آن‌ها",this:"این",that:"آن",these:"این‌ها",those:"آن‌ها",in:"در",on:"روی",at:"در/به (نقطهٔ دقیق)",to:"به / به سوی",for:"برای",with:"با",from:"از",of:"از / مالِ",and:"و",but:"اما",or:"یا",very:"خیلی",really:"واقعاً",please:"لطفاً",yes:"بله",no:"نه"},eB={"don't":"do + not (منفی حال ساده)","doesn't":"does + not (منفی حال ساده)","didn't":"did + not (منفی گذشته)","isn't":"is + not","aren't":"are + not","wasn't":"was + not","weren't":"were + not","can't":"can + not (نمی‌تواند)","couldn't":"could + not","won't":"will + not","wouldn't":"would + not","shouldn't":"should + not","haven't":"have + not","hasn't":"has + not","hadn't":"had + not","i'm":"I am","i've":"I have","i'll":"I will","i'd":"I would / I had","you're":"you are","you've":"you have","you'll":"you will","he's":"he is / he has","she's":"she is / she has","it's":"it is / it has","we're":"we are","they're":"they are","that's":"that is","there's":"there is","let's":"let us"},eL=/(?:تحلیل|کالبدشکافی|آنالیز)(?:\s*کن)?|(?:این|یه)\s*جمله\s*(?:را|رو)?\s*(?:تحلیل|بررسی)|ساختار\s*(?:این\s*)?جمله|جمله\s*رو\s*بررسی|(?:بررسی|بازبینی)\s*(?:این\s*)?(?:جمله|متن)/i,eT=/(?:کجای|کجا(?:م| هستم)|چقدر (?:راه|مانده|پیش)|چی(?:کار| کار) کنم|چه کاری کنم|از کجا (?:شروع|آغاز)|قدم بعدی|بعد از این|حالا چی(?:کار)?|باید چی(?:کار)? کنم|چطور شروع کنم)/,eq=/(?:تصحیح|ویرایش|غلط.?یابی|غلط.?گیری)\s*(?:کن|کنید|کنم)?|چک\s*(?:کن|کنید)|متنم\s*را|نوشته.?ام\s*را|متن زیر|grammar check|check (?:my|this) (?:text|writing|english)/i,e_={vocab:"واژگان و فعل‌های عبارتی",grammar:"گرامر و ساختار جمله",spelling:"املای دشوار",pronunciation:"تلفظ و جفت صداها",listening:"شنیداری و هم‌نشینی",reading:"درک مطلب",writing:"نوشتار و الگوها",usUk:"تفاوت آمریکایی/بریتانیایی",academic:"واژگان آکادمیک",connected:"گفتار پیوسته و آهنگ"},eZ=/(?:مرور|فلش.?کارت|کارت.?ها|لایتنر).{0,20}(?:امروز|سررسید|چی|کنم)|چی(?: رو| را)? مرور کنم|برنامهٔ? مرور|مرور هوشمند|due cards?/i,eH=/(?:از صفر|صفر تا صد|صفرتاصد|چطور (?:انگلیسی|زبان) یاد بگیرم|چگونه (?:انگلیسی|زبان) یاد بگیرم|روش (?:یادگیری|آموزش) انگلیسی|برنامهٔ? (?:یادگیری|مطالعه|آموزش))/,eD=/(?:برنامه|پلن|مسیر|نقشه)[^0-9۰-۹]{0,8}۷\s*(?:روزه|روز)|هفت\s*روزه|یک\s*هفته\s*(?:از|تمرین)/,eK=/(?:آزمون|کوییز|کوئیز|تست|امتحان)\s*(?:سریع|کوتاه|۵|پنج)|۵\s*سؤال|پنج\s*سؤال|سؤال(?:های)?\s*سریع/,eN=/(?:جواب|پاسخ|کلید)\s*(?:های)?\s*(?:آزمون|کوییز|کوئیز|تست)|جواب(?:ها|های)ی?\s*(?:آزمون|کوییز)|کلید\s*آزمون/,eJ=[["شنبه","صداها و الفبا","۲۰ دقیقه فونیکس + ۱۰ واژهٔ بستهٔ «حیوانات وحش»","/phonics"],["یکشنبه","جمله‌های سلام و معرفی","موقعیت «سلام و معرفی خود» را ۳ بار نقش‌آفرینی کن","/situations"],["دوشنبه","واژه‌های طلایی — باند ۱","۲۰ واژه را با لایتنر مرور کن","/core-words"],["سه‌شنبه","گذشتهٔ ساده","برگهٔ گرامر + ۱۰ جملهٔ گذشته بساز","/grammar"],["چهارشنبه","شنیدن و دیکته","یک داستان کوتاه گوش بده و ۵ جمله دیکته کن","/dictation"],["پنجشنبه","خواندن","یک متن A1 بخوان و ۳ سؤالش را جواب بده","/reading"],["جمعه","آزمون و مرور","آزمون ۵ سؤالی سریع + مرور دفتر اشتباهات","/mock-exam"]];function eR(e){let t=[];for(let n of(0,ed.T)(z.r,2,`${e}-quiz-words`)){let l=Array.from(new Set((0,ed.T)(z.r.filter(e=>e.en!==n.en&&e.fa!==n.fa),3,`${e}-q-${n.en}`).map(e=>e.fa).filter(e=>e!==n.fa))),a=[n.fa,...l.slice(0,3)],i=(0,ed.T)([0,1,2,3].slice(0,a.length),a.length,`${e}-ord-${n.en}`).map(e=>a[e]);t.push({q:`معنی \xab${n.en}\xbb چیست؟`,options:i,answer:i.indexOf(n.fa),hint:`${n.en} — ${n.exEn}`})}let n=(0,ed.T)(O.J,1,`${e}-quiz-idiom`)[0];if(n){let l=Array.from(new Set((0,ed.T)(O.J.filter(e=>e.en!==n.en&&e.fa!==n.fa),3,`${e}-idiom-other`).map(e=>e.fa).filter(e=>e!==n.fa))),a=[n.fa,...l.slice(0,3)],i=(0,ed.T)([0,1,2,3].slice(0,a.length),a.length,`${e}-idiom-ord`).map(e=>a[e]);t.push({q:`اصطلاح \xab${n.en}\xbb یعنی چه؟`,options:i,answer:i.indexOf(n.fa),hint:n.exEn})}let l=(0,ed.T)(T.N,1,`${e}-quiz-pair`)[0];if(l){let n=[l.a.w,l.b.w],a=(0,ed.T)([0,1],2,`${e}-pair-ord`);t.push({q:`کدام کلمه درست است؟ \xab${l.a.exEn.replace(RegExp(l.a.w,"i"),"____")}\xbb`,options:a.map(e=>n[e]),answer:a.indexOf(0),hint:l.tip})}let a=(0,ed.T)(K.W.filter(e=>"فعل + حرف اضافه"===e.cat||"صفت + حرف اضافه"===e.cat),1,`${e}-quiz-prep`)[0];if(a){let n=(a.head.match(/\b(of|on|to|for|in|at|with|from|about|into)\b/)??[a.head.split(" ").pop()??""])[0],l=["of","on","to","for","in","at","with","about"].filter(e=>e!==n),i=[n,...(0,ed.T)(l,3,`${e}-prep-wrong`)],r=(0,ed.T)([0,1,2,3],4,`${e}-prep-ord`).map(e=>i[e]);t.push({q:`کدام حرف اضافه با \xab${a.head.replace(/\s*\+\s*(?:حرف اضافه|مدت).*$/,"").trim()}\xbb می‌آید؟`,options:r,answer:r.indexOf(n),hint:a.exEn})}let i=(0,ed.T)(_.B,1,`${e}-quiz-verb`)[0];if(i){let n=Array.from(new Set((0,ed.T)(_.B.filter(e=>e.p!==i.p),3,`${e}-verb-other`).map(e=>e.p).filter(e=>e!==i.p))),l=[i.p,...n.slice(0,3)],a=(0,ed.T)([0,1,2,3].slice(0,l.length),l.length,`${e}-verb-ord`).map(e=>l[e]);t.push({q:`گذشتهٔ \xab${i.b}\xbb چیست؟`,options:a,answer:a.indexOf(i.p),hint:`${i.b} – ${i.p} – ${i.pp}`})}return t.slice(0,5)}var eU=e.i(25764),eQ=e.i(35123),eG=e.i(2011),eP=e.i(18893),eV=e.i(91817);let eY=(e,t)=>({...e,text:e.text?e.text.replace(/\d/g,e=>"۰۱۲۳۴۵۶۷۸۹"[Number(e)]):e.text,ctx:t??null}),eX=[{re:/نکتهٔ تلفظ|نکته‌های تلفظ|نکات تلفظ/i,items:y.L,emoji:"🗣️",title:"نکتهٔ تلفظ",numbered:!0,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["حداقل جفت‌های صدا 🎧","از من آزمون بگیر 📝","🃏 تمرین واژه"],speakEn:"Practice a little every day."},{re:/نکتهٔ (?:واژه|واژگان)|نکته‌های (?:واژه|واژگان)|نکات (?:واژه|واژگان)/i,items:y.z,emoji:"🃏",title:"راهبرد یادگیری واژه",numbered:!0,link:{href:"/flashcards",label:"فلش‌کارت‌ها 🃏"},chips:["یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🧱 ترکیب‌های کاربردی"]},{re:/نکتهٔ گرامر|نکته‌های گرامر|نکات گرامر/i,items:y.J,emoji:"🧠",title:"راهبرد یادگیری گرامر",numbered:!0,link:{href:"/grammar",label:"گرامر 🧠"},chips:["🕰️ زمان‌ها","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},{re:/نکتهٔ نوشتن|نکته‌های نوشتن|نکات نوشتن/i,items:y.V,emoji:"✍️",title:"نکتهٔ نوشتن",numbered:!0,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["قالب ایمیل رسمی ✉️","✍️ تصحیح جمله","از من آزمون بگیر 📝"]},{re:/نکتهٔ آزمون|نکته‌های آزمون|نکات آزمون/i,items:y._,emoji:"📝",title:"نکتهٔ آزمون",numbered:!0,link:{href:"/mock-exam",label:"آزمون آزمایشی 📋"},chips:["آزمون آزمایشی","از من آزمون بگیر 📝","راهنمای کامل یادگیری 📘"]},{re:/برنامه.{0,2}روزانه.{0,5}کامل/i,items:y.b,emoji:"📅",title:"برنامهٔ کامل روزانه (روزی ۲۴ دقیقه)",numbered:!1,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["برنامهٔ هفتگی کامل","📅 برنامه امروز","از من آزمون بگیر 📝"]},{re:/برنامه.{0,2}هفتگی.{0,5}کامل/i,items:y.K,emoji:"📅",title:"برنامهٔ کامل هفتگی (روزی ۱۵ تا ۳۰ دقیقه)",numbered:!1,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["برنامهٔ روزانه کامل","📅 برنامه امروز","راهنمای کامل یادگیری 📘"]},{re:/اشتباهات یادگیری|اشتباهات رایج یادگیری|پیت.?فول/i,items:y.N,emoji:"🚫",title:"اشتباهات رایج یادگیری",numbered:!0,link:{href:"/mistakes",label:"اشتباهات رایج 🚫"},chips:["نکتهٔ تلفظ","برنامهٔ روزانه کامل","راهنمای کامل یادگیری 📘"]},{re:/نکته.?های? یادگیری|نکات یادگیری|راهبردهای? یادگیری/i,items:y.v,emoji:"💡",title:"نکته‌های یادگیری",numbered:!0,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["اشتباهات رایج یادگیری","برنامهٔ روزانه کامل","راهنمای کامل یادگیری 📘"]}],e0=[{re:/نکتهٔ شنیداری|نکته‌های شنیداری|نکات شنیداری/i,text:"🎧 نکته‌های شنیداری در دستهٔ «شنیداری» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["از من آزمون بگیر 📝","🎧 حداقل جفت","راهنمای کامل یادگیری 📘"]},{re:/نکتهٔ گفتاری|نکته‌های گفتاری|نکات گفتاری/i,text:"🗣️ نکته‌های گفتاری در دستهٔ «مکالمه» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",link:{href:"/speaking",label:"تمرین گفتاری 🗣️"},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","از من آزمون بگیر 📝"]},{re:/نکتهٔ خواندن|نکته‌های خواندن|نکات خواندن/i,text:"📖 نکته‌های خواندن در دستهٔ «خواندن» صفحهٔ نکته‌ها آمده‌اند. یک متن کوتاه از همین‌جا شروع کن.",link:{href:"/reading",label:"متن‌های خواندنی 📖"},chips:["متن A2 بخوان 📖","از من آزمون بگیر 📝","راهنمای کامل یادگیری 📘"]}],e1=e=>e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`},e2=(e,t)=>({...e,ctx:t});function e3(){let e=0;return S.SEED_BOOKS.forEach(t=>{e+=t.units.length}),e}function e5(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,t)}function e4(e,t){return eY({text:`🧩 ${e.en} = ${e.fa}${e.meaning?`
${e.meaning}`:""}

مثال: ${e.exEn}
${e.exFa}${e.level?`

سطح: ${e.level}`:""}`,speakEn:e.en,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},t)}let e6={listen:eG.G,speak:eG.e,exam:eG.s,vocab:eG.p,grammar:eG.J},e9={listen:eG.I.filter(e=>e.cat===eG.G),speak:eG.I.filter(e=>e.cat===eG.e),exam:eG.I.filter(e=>e.cat===eG.s),vocab:eG.I.filter(e=>e.cat===eG.p),grammar:eG.I.filter(e=>e.cat===eG.J)},e7=[[/آب می.?خوام|آب میخوام|نوشیدنی|یک آب/,"I'd like a glass of water, please. / Can I have some water?"],[/ببخشید|معذرت|شرمنده|عذر/,"Excuse me. / I'm sorry. / Sorry about that."],[/تشکر|ممنون|مرسی|سپاس/,"Thank you so much. / Thanks a lot. / I really appreciate it."],[/سلام|درود|وقت بخیر/,"Hello! / Hi! / Good morning!"],[/خداحافظ|بای|خداحافظی/,"Goodbye. / See you later. / Take care!"],[/حال شما|چطوری|چطورید|خوبی/,"How are you? / How's it going? / How have you been?"],[/اسمت چیه|اسم شما|نام شما/,"What's your name? / May I ask your name?"],[/اسم من|من .* هستم/,"My name is … / I'm …"],[/حساب|صورتحساب|صورت حساب/,"Could we have the bill, please? / Could we have the check?"],[/قیمت|چقدره|چند|هزینه/,"How much is this? / How much does it cost?"],[/کارت|پرداخت|پول/,"Can I pay by card? / Do you take cards? / I'll pay in cash."],[/تخفیف|ارزون‌تر|ارزان‌تر/,"Is there any discount? / Could you do a better price?"],[/آدرس|کجاست|مسیر/,"Excuse me, how do I get to …? / Where is …?"],[/تاکسی|ماشین/,"Could you call a taxi for me? / Is this taxi free?"],[/فرودگاه|پرواز|بلیط/,"Where is the check-in desk? / I'd like a ticket to …"],[/هتل|رزرو|اتاق/,"I'd like to book a room. / Is breakfast included?"],[/دکتر|بیمارستان|دارو|داروخانه|درد/,"I have a headache. / I need a doctor. / Where's the nearest pharmacy?"],[/دیر|عذرخواهی برای دیر/,"Sorry I'm late. / I got stuck in traffic."],[/قرار|ملاقات|دیدار/,"Are you free on …? / Let's meet at … / Does that work for you?"],[/تلفن|زنگ|تماس/,"Hello, this is … speaking. / Could I speak to …?"],[/پیام|پیامک|ایمیل/,"Could you send me an email? / I'll text you."],[/خوشحال|پیشنهاد|می‌خوام بگم/,"I'd like to suggest… / What do you think about…?"],[/نمی‌فهمم|نفهمیدم|متوجه نشدم/,"Sorry, I didn't catch that. / Could you say that again?"],[/آروم‌تر|کندتر|تکرار/,"Could you speak more slowly? / Could you repeat that, please?"],[/شروع|آشنا/,"Nice to meet you. / It's a pleasure to meet you."],[/سن|چند سال/,"I'm … years old. / How old are you?"],[/شغل|کارت چیه|چه کاره/,"I'm a teacher. / I work as an engineer."],[/خانواده|پدر|مادر|برادر|خواهر/,"This is my family. / I have one brother and two sisters."],[/غذا|سفارش|رستوران|منو/,"I'd like to order… / Could we have the menu, please?"],[/قهوه|چای/,"I'd like a coffee, please. / Can I have a tea with milk?"],[/کمک|یاری/,"Could you help me, please? / I need some help."],[/پیدا|گم/,"I'm lost. / Could you show me the way?"],[/ببخشید دیر|معطل/,"Sorry to keep you waiting. / I won't be long."],[/خداحافظی|بدرود/,"Goodbye. / Have a nice day!"],[/اجازه/,"Excuse me, may I…? / Would you mind if I…?"],[/موافق|نظر|عقیده/,"I think… / In my opinion… / I'm not sure about that."],[/نه|رد|نمی‌خوام/,"Not right now, thanks. / Maybe later. / I'll let you know."],[/امتحان|آزمون|نمره/,"I have an exam tomorrow. / I got a good mark."],[/تعطیل|مرخصی|ویکند/,"I'm on holiday. / I have a day off."],[/باران|هوا|آفتاب|سرد|گرم/,"It's raining. / It's sunny today. / It's really cold."],[/ممنون از وقتی که گذاشتید|لطف/,"Thank you for your time. / That's very kind of you."]],e8=[{re:/ساعت|وقت|زمان/,emoji:"🕒",text:`🕒 گفتن ساعت در انگلیسی:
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
• 21st, 22nd, 23rd فقط همان پایانهٔ کوچک را می‌گیرند.`,link:"/numbers",label:"همهٔ عددها 🔢"}];function te(e){for(let t of e8)if(t.re.test(e))return{text:t.text,link:{href:t.link,label:t.label},chips:["🔢 عدد و ساعت","🗓️ تاریخ","از من آزمون بگیر 📝"]};return null}let tt={schedule:{ph:"/ˈskedʒuːl/ (آمریکا) — /ˈʃedjuːl/ (بریتانیا)",fa:"برنامه"},thorough:{ph:"/ˈθʌrə/",fa:"کامل، دقیق"},busy:{ph:"/ˈbɪzi/",fa:"مشغول"},comfortable:{ph:"/ˈkʌmftəbəl/",fa:"راحت"},vegetable:{ph:"/ˈvedʒtəbəl/",fa:"سبزی"},chocolate:{ph:"/ˈtʃɒklət/",fa:"شکلات"},interesting:{ph:"/ˈɪntrəstɪŋ/",fa:"جالب"},clothes:{ph:"/kləʊðz/",fa:"لباس‌ها"},island:{ph:"/ˈaɪlənd/ (s خوانده نمی‌شود)",fa:"جزیره"},receipt:{ph:"/rɪˈsiːt/ (p خوانده نمی‌شود)",fa:"رسید"},debt:{ph:"/det/ (b خوانده نمی‌شود)",fa:"بدهی"},doubt:{ph:"/daʊt/ (b خوانده نمی‌شود)",fa:"شک"},knee:{ph:"/niː/ (k خوانده نمی‌شود)",fa:"زانو"},knife:{ph:"/naɪf/ (k خوانده نمی‌شود)",fa:"چاقو"},hour:{ph:"/ˈaʊə(r)/ (h خوانده نمی‌شود)",fa:"ساعت"},honest:{ph:"/ˈɒnɪst/ (h خوانده نمی‌شود)",fa:"صادق"},Wednesday:{ph:"/ˈwenzdeɪ/ (d خوانده نمی‌شود)",fa:"چهارشنبه"},February:{ph:"/ˈfebruəri/ (r اول خوانده می‌شود)",fa:"فوریه"},queue:{ph:"/kjuː/",fa:"صف"},through:{ph:"/θruː/",fa:"از میان"},thought:{ph:"/θɔːt/",fa:"فکر"},though:{ph:"/ðəʊ/",fa:"اگرچه"},tough:{ph:"/tʌf/",fa:"سخت"},enough:{ph:"/ɪˈnʌf/",fa:"کافی"},laugh:{ph:"/lɑːf/",fa:"خندیدن"},cough:{ph:"/kɒf/",fa:"سرفه"},women:{ph:"/ˈwɪmɪn/",fa:"زنان"},woman:{ph:"/ˈwʊmən/",fa:"زن"},answer:{ph:"/ˈɑːnsə(r)/ (w خوانده نمی‌شود)",fa:"پاسخ"},listen:{ph:"/ˈlɪsən/ (t خوانده نمی‌شود)",fa:"گوش دادن"},often:{ph:"/ˈɒfən/ (t اختیاری)",fa:"غالباً"},science:{ph:"/ˈsaɪəns/",fa:"علم"},recipe:{ph:"/ˈresəpi/",fa:"دستور پخت"},determine:{ph:"/dɪˈtɜːmɪn/",fa:"تعیین کردن"},favorite:{ph:"/ˈfeɪvərɪt/",fa:"محبوب"},address:{ph:"/əˈdres/ (تکیه روی دره)",fa:"آدرس"},photograph:{ph:"/ˈfəʊtəɡrɑːf/",fa:"عکس"},photographer:{ph:"/fəˈtɒɡrəfə(r)/",fa:"عکاس"},economic:{ph:"/ˌiːkəˈnɒmɪk/",fa:"اقتصادی"},economy:{ph:"/ɪˈkɒnəmi/",fa:"اقتصاد"},develop:{ph:"/dɪˈveləp/",fa:"توسعه دادن"},government:{ph:"/ˈɡʌvənmənt/ (n خوانده نمی‌شود)",fa:"دولت"},environment:{ph:"/ɪnˈvaɪrənmənt/",fa:"محیط زیست"},phenomenon:{ph:"/fəˈnɒmɪnən/",fa:"پدیده"},entrepreneur:{ph:"/ˌɒntrəprəˈnɜː(r)/",fa:"کارآفرین"},specifically:{ph:"/spəˈsɪfɪkli/",fa:"به‌طور خاص"},probably:{ph:"/ˈprɒbəbli/",fa:"احتمالاً"},definitely:{ph:"/ˈdefɪnətli/",fa:"قطعاً"},literally:{ph:"/ˈlɪtərəli/",fa:"تحت‌اللفظی"},usually:{ph:"/ˈjuːʒuəli/",fa:"معمولاً"},actually:{ph:"/ˈæktʃuəli/",fa:"در واقع"},especially:{ph:"/ɪˈspeʃəli/",fa:"به‌ویژه"},foreign:{ph:"/ˈfɒrən/ (g خوانده نمی‌شود)",fa:"خارجی"},business:{ph:"/ˈbɪznəs/ (i خوانده نمی‌شود)",fa:"کسب‌وکار"}};e.s(["smartAnswer",0,function(e,t={}){var p,Y,X,ee;let et=e.trim(),en=t.ctx??null;if(!et)return eY({text:"",chips:[],noMatch:!0},en);let el=function(e,t={}){let n=u(e);if(!n)return null;if(g.test(n))return{text:`🚀 مسیر \xabصفر تا C1\xbb در ${(0,l.f)($.U.length)} مرحله (${(0,l.f)($.k.length)} گام):
`+$.U.map(e=>`• مرحلهٔ ${(0,l.f)(e.n)} (${e.cefr}) — ${e.title}`).join("\n")+`

🍁 پیشنهاد: روزی ۱۵ تا ۳۰ دقیقه، گام به گام. بگو \xabگام ۱\xbb یا \xabگام بعدی\xbb.`+`

📚 همهٔ گام‌های ریز در صفحهٔ /course`,link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:["گام ۱","گام ۲","گام بعدی","برنامه هفتگی بده"],ctx:null};let a=function(e){let t=u(e);if(!/(?:گام|مرحله|پله|قدم|step)/i.test(t))return null;let n=t.match(/(?:گام|مرحله|پله|قدم|step)\s*(?:ی|یِ)?\s*(\d{1,2}|[آ-ی]+)/i);return n?/^\d+$/.test(n[1])?Math.min(x,Math.max(1,Number(n[1]))):c[n[1]]??null:null}(n);return null===a||d.test(n)?d.test(n)?m(t.step??k()):null:m(a)}(et,{...t,step:k()});if(el)return el;let ea=function(e,t={}){let n=e.replace(/[\u200c\u200e\u200f]/g," ").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/\s+/g," ").trim();return n?/از\s*صفر\s*(?:شروع|یاد|کنم|بگیر)|چطور\s*(?:از\s*صفر|شروع\s*کنم)|تازه\s*کارم|مبتدی\s*کامل/i.test(n)&&!/صفر تا صد|نقشهٔ کامل|120 گام/.test(n)?{text:`🚀 شروع از صفر — برنامهٔ ۴ هفتهٔ اول:

هفتهٔ ۱: الفبا + ۲۰ واژهٔ پایه + ۵ جملهٔ سلام/معرفی
هفتهٔ ۲: اعداد + رنگ‌ها + خانواده + ۱۰ جملهٔ روزمره
هفتهٔ ۳: زمان‌های حال ساده و گذشتهٔ ساده + ۵ داستان کوتاه
هفتهٔ ۴: اولین مکالمهٔ ۲ دقیقه‌ای با خودت + یک آزمون کوتاه

⏰ روزی ۱۵ دقیقه، ۵ روز در هفته کافی است.
💡 بگو \xabگام ۱\xbb برای شروع دورهٔ ۱۲۰ گامی یا \xabبرنامهٔ امروز\xbb برای برنامهٔ روزانه.`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["گام ۱","📅 برنامه امروز","🧭 مسیر صفر تا صد"],ctx:null}:/اولین\s*مکالمه|چطور\s*سلام\s*(?:بگم|بدهم)|معرفی\s*خودم|خودم\s*را\s*معرفی/i.test(n)?{text:`👋 اولین مکالمهٔ کامل (۶ جمله):
1. Hello! My name is …
2. Nice to meet you!
3. I'm from Iran.
4. I'm … years old.
5. I'm a student / I work as …
6. Nice talking to you. Goodbye!

🎯 هر جمله را ۵ بار بلند بگو، بعد به آینه بگو. همین ۶ جملهٔ اول، ۸۰٪ مکالمهٔ آغازین را پوشش می‌دهد.`,speakEn:"Hello! My name is Sara. Nice to meet you!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["📅 برنامه امروز","گام ۱","💡 یه نکته بگو"],ctx:null}:/چه\s*چیزی?\s*(?:را\s*)?اول|از\s*کجا\s*شروع|اولویت\s*یادگیری|اول\s*چه/i.test(n)?{text:`📌 اولویت یادگیری (از مهم به کم‌اهمیت):
1. الفبا + تلفظ (A–Z)
2. ۱۰۰ واژهٔ پایه (اسم، فعل، صفت)
3. ۱۰ جملهٔ سلام/معرفی/تشکر
4. زمان حال ساده (I go, I like)
5. اعداد + روزها + ماه‌ها
6. گذشتهٔ ساده (I went, I liked)
7. پرسش‌ها (What/Where/How)
8. خواندن داستان کوتاه

💡 فقط یک مرحله را کامل کن، بعد برو مرحلهٔ بعد. پراکندگی = فراموشی.`,link:{href:"/core-words",label:"واژه‌های طلایی ✨"},chips:["گام ۱","✨ واژه‌های طلایی","🧭 مسیر صفر تا صد"],ctx:null}:/هر\s*روز\s*چقدر|چند\s*دقیقه\s*(?:تمرین|در\s*روز)|زمان\s*تمرین|برنامهٔ?\s*روزانهٔ?\s*زمان/i.test(n)?{text:`⏰ زمان تمرین روزانه:
• مبتدی: ۱۵ دقیقه (۵ واژه + ۵ جمله + ۵ دقیقه گوش)
• متوسط: ۳۰ دقیقه (۱۰ واژه + گرامر + ۱۰ دقیقه خواندن)
• پیشرفته: ۴۵–۶۰ دقیقه (مکالمه + نوشتن + مرور)

🔑 قاعدهٔ طلایی: ثبات > مقدار. روزی ۱۵ دقیقهٔ ثابت بهتر از هفته‌ای یک بار ۲ ساعت است.
📅 بگو \xabبرنامهٔ امروز\xbb برای برنامهٔ ریز‌شدهٔ امروز.`,link:{href:"/study-planner",label:"برنامهٔ هفتگی 📅"},chips:["📅 برنامه امروز","📅 برنامه هفتگی","💡 یه نکته بگو"],ctx:null}:/گوش\s*دادن\s*(?:را\s*)?(?:تقویت|یاد|چطور|چگونه)|listening\s*(?:چطور|تقویت)/i.test(n)?{text:`🎧 تقویت گوش دادن (از ساده به سخت):
۱. کودکانه: alphabet song, nursery rhymes
۲. آهسته: ESL podcasts (6 Minute English)
۳. طبیعی: کارتون با زیرنویس انگلیسی
۴. واقعی: فیلم/سریال با زیرنویس انگلیسی
۵. چالش: بدون زیرنویس

🎯 روش: ۳ بار گوش بده (بار اول کلی، بار دوم جزئیات، بار سوم تکرار). بعد متن را بخوان و تفاوت‌ها را یادداشت کن.`,link:{href:"/listening-comprehension",label:"تمرین شنیداری 🎧"},chips:["🎧 دیکته","🎧 درک مطلب","💡 یه نکته بگو"],ctx:null}:/خواندن\s*(?:را\s*)?(?:تقویت|یاد|چطور|چگونه)|reading\s*(?:چطور|تقویت)/i.test(n)?{text:`📖 تقویت خواندن:
۱. روزی ۱ پاراگراف کوتاه (۳–۵ جمله)
۲. واژهٔ ناآشنا را حدس بزن، بعد دیکشنری
۳. جملهٔ کلیدی را بلند بخوان (تلفظ)
۴. خلاصهٔ یک جمله‌ای بنویس
۵. هفته‌ای یک داستان کوتاه کامل

💡 خواندن بلند روزی ۲ دقیقه تلفظ و روانی را هم تقویت می‌کند. بگو \xabتمرین خواندن\xbb برای متن‌های آماده.`,link:{href:"/reading",label:"تمرین خواندن 📖"},chips:["📖 متن‌های آماده","📅 برنامه امروز","💡 یه نکته بگو"],ctx:null}:/نوشتن\s*(?:را\s*)?(?:تقویت|یاد|چطور|چگونه)|writing\s*(?:چطور|تقویت)/i.test(n)?{text:`✍️ تقویت نوشتن:
۱. روزی ۳ جمله (دفترچهٔ روزانه)
۲. هفته‌ای ۱ پاراگراف (۵–۷ جمله)
۳. از الگوی \xabجملهٔ موضوع + ۲ جزئیات + نتیجه\xbb استفاده کن
۴. نوشته را با تصحیح‌گر بررسی کن
۵. اشتباه‌های تکراری را در دفتر اشتباهات ثبت کن

💡 بگو \xabتصحیح کن: [جملهٔ تو]\xbb برای تصحیح فوری.`,link:{href:"/writing-check",label:"تصحیح‌گر نوشته ✍️"},chips:["✍️ تصحیح نوشته","📓 دفتر اشتباهات","💡 یه نکته بگو"],ctx:null}:/چطور\s*(?:صحبت|حرف)\s*(?:کنم|بزنم)|بدون\s*هم.?صحبت|با\s*خودم\s*حرف/i.test(n)?{text:`🗣️ تمرین صحبت بدون هم‌صحبت:
۱. Shadowing: همراه با صدا جمله را تکرار کن (۵ دقیقه)
۲. با خودت دربارهٔ روزت به انگلیسی حرف بزن (۲ دقیقه)
۳. یک موضوع انتخاب کن و ۵ جمله بساز
۴. ضبط صدا کن و گوش بده (تفاوت‌ها را یادداشت کن)
۵. از معلم بخواه \xabمکالمه آزاد\xbb برای تمرین تعاملی

💡 بگو \xabمکالمه آزاد\xbb برای تمرین تعاملی با تصحیح فوری.`,link:{href:"/speaking",label:"تمرین گفتار 🎙️"},chips:["🗣️ مکالمه آزاد","🎙️ تشخیص گفتار","💡 یه نکته بگو"],ctx:null}:/مرحلهٔ?\s*(?:بعدی|بعد)\s*(?:من|ام)|قدم\s*بعدی|گام\s*بعدی\s*(?:من)?/i.test(n)&&!/گام \d/.test(n)?{text:`🧭 قدم بعدی تو:
اگر تازه شروع کرده‌ای: الفبا + ۲۰ واژه + ۵ جملهٔ سلام
اگر مبتدی هستی: زمان حال ساده + ۵۰ واژه + یک داستان کوتاه
اگر متوسط هستی: گذشته + آینده + مکالمهٔ ۳ دقیقه‌ای
اگر پیشرفته هستی: نوشتن پاراگراف + آزمون mock

💡 بگو \xabگام بعدی\xbb برای گام بعدی دورهٔ ۱۲۰ گامی یا \xabپیشرفت من\xbb برای وضعیت خودت.`,link:{href:"/course",label:"دورهٔ ۱۲۰ گامی 🗺️"},chips:["گام بعدی","پیشرفت من","📅 برنامه امروز"],ctx:null}:/چطور\s*(?:اشتباه\s*نکنم|غلط\s*ننویسم|درست\s*بنویسم)|اشتباه\s*نکردن/i.test(n)?{text:`✅ برای اشتباه نکردن:
۱. قبل از نوشتن، ساختار جمله را مشخص کن (فاعل + فعل + مفعول)
۲. زمان فعل را بررسی کن (حال/گذشته/آینده)
۳. جمع/مفرد و حرف تعریف (a/an/the) را چک کن
۴. نوشته را با تصحیح‌گر بررسی کن
۵. اشتباه‌های تکراری را در دفتر اشتباهات ثبت کن

💡 بگو \xabتصحیح کن: [جملهٔ تو]\xbb برای تصحیح فوری.`,link:{href:"/writing-check",label:"تصحیح‌گر نوشته ✍️"},chips:["✍️ تصحیح نوشته","📓 دفتر اشتباهات","💡 یه نکته بگو"],ctx:null}:null:null}(et,t);if(ea)return eY(ea,en);if(/راهنمای کامل یادگیری|راهنمای یادگیری|نکات یادگیری|نکته.?های? یادگیری|اصول یادگیری/i.test(et))return eY({text:(0,y.M)(),link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["اشتباهات رایج","نکته‌های تلفظ","برنامهٔ روزانه کامل","برنامهٔ هفتگی کامل"]},en);for(let e of eX){if(!e.re.test(et))continue;let t=e.numbered?`${e.emoji} ${e.items.length} ${e.title}:`:`${e.emoji} ${e.title}:`,n=e.numbered?e.items.map((e,t)=>`${(0,l.f)(t+1)}. ${e}`).join("\n"):e.items.join("\n");return eY({text:`${t}

${n}`,...e.speakEn?{speakEn:e.speakEn}:{},link:e.link,chips:e.chips},en)}for(let e of e0)if(e.re.test(et))return eY({text:e.text,link:e.link,chips:e.chips},en);if(/پیشرفت (?:من|دوره)|درس.?های ضعیف|کجا ضعیف|ضعیف.?ترین (?:درس|مهارت)|از دوره چ|درس بعدی دوره|تمرین بعدی دوره|مرور دوره|واژه.?های دوره|\(?:درس|تمرین\) بعدی (?:دوره|صفر)/.test(et)){let e={},t={};try{e=JSON.parse(window.localStorage.getItem("lf-hero-stats-v1")||"{}"),t=JSON.parse(window.localStorage.getItem("lf-hero-course-v1")||"{}")}catch{}let n=Object.keys(t).length,a=Object.entries(e).filter(([,e])=>e.correct<e.total).sort((e,t)=>e[1].correct/e[1].total-t[1].correct/t[1].total).slice(0,3),i=a.map(([e,t])=>{let n=eV.k.find(t=>t.id===e);return`• ${n?`${n.titleFa} (${n.level})`:e} — ${(0,l.f)(t.correct)} از ${(0,l.f)(t.total)} درست`}),r=a.length?eV.k.find(e=>e.id===a[0][0]):void 0,s=r??eV.k.find(e=>!t[e.id]),o=s?`

${r?"🔁 پیشنهاد تمرین: اول این درس ضعیف را دوباره کار کن":"📚 درس بعدی پیشنهادی"}: \xab${s.titleFa}\xbb (${s.level})
🎯 هدف: ${s.goal}
✍️ تمرین: ${s.practice[0]?.prompt??"نکته‌ها را بخوان و یک جمله بساز."}
📝 بعد از خواندن درس، آزمون کوتاه آن را بده.`:"\n\n🎉 همهٔ درس‌ها را تمام کرده‌ای! حالا درس‌های ضعیف را مرور کن یا یک آزمون پایان سطح بده.";return eY({text:a.length?`🏆 در دورهٔ صفر تا صد ${(0,l.f)(n)} از ${(0,l.f)(eV.k.length)} درس را کامل کرده‌ای.

🔁 درس‌هایی که باید مرور کنی:
${i.join("\n")}${o}

برای باز کردن درس بگو \xabدرس بعدی دوره\xbb یا روی لینک زیر بزن. 💪`:`🏆 در دورهٔ صفر تا صد ${(0,l.f)(n)} از ${(0,l.f)(eV.k.length)} درس را کامل کرده‌ای. آزمون ضعیفی ثبت نشده است.${o}`,link:{href:"/zero-to-hero",label:"باز کردن دورهٔ صفر تا صد 🏆"},chips:["تمرین بعدی دوره","کجا ضعیفم؟","📅 برنامه امروز"]},en)}if(/صفر تا صد|صفر تا صد کامل|نقشهٔ کامل|برنامهٔ کامل|از صفر|یادگیری کامل|مسیر کامل|فازهای یادگیری|برنامهٔ روزانه/i.test(et)){let e=w.a[Math.min(Math.max(k()-1,0),w.a.length-1)];return eY({text:`${(0,w.i)()}

🎯 مرحلهٔ پیشنهادی برای تو: مرحلهٔ ${(0,l.f)(e.n)} — ${e.title} (${e.cefr})
${e.goal}
• ${e.dailyTasks.slice(0,3).join("\n• ")}

📅 برنامهٔ روزانه:
${y.b.join("\n")}

⚠️ اشتباه‌های رایج:
${w.H.slice(0,3).join("\n")}

💡 نکته‌ها:
${w.N.slice(0,3).join("\n")}

بگو \xabگام ${(0,l.f)(e.n)}\xbb یا \xabگام بعدی\xbb برای جزئیات.`,speakEn:e.goal,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["گام بعدی ▶️","📅 برنامهٔ امروز","💡 یه نکته بگو"]},en)}let ei=(0,E.f)(et);if(ei)return eY(ei,en);let er=function(e,t={}){let n=e.trim().replace(/[\u200c\u200e\u200f]/g,"").replace(/\u064a/g,"ی").replace(/\u0643/g,"ک").replace(/\s+/g," ");if(!n)return null;if(eN.test(n)){let e,t,n;return e=eR((0,ed.N)()),t=["الف","ب","پ","ت"],n=e.map((e,n)=>`${(0,l.f)(n+1)}) ${t[e.answer]??e.answer+1} — ${e.options[e.answer]}  💡 ${e.hint}`).join("\n"),{text:`🔑 کلید آزمون امروز:

${n}

اگر دو مورد یا بیشتر غلط داشتی، همان موضوع را همین حالا در \xabدفتر اشتباهات\xbb ثبت کن.`,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["آزمون ۵ سؤالی سریع","📊 گزارش پیشرفتم","🗓️ برنامهٔ ۷ روزه"],ctx:null}}if(eD.test(n)){let e;return e=eJ.map(([e,t,n,a],i)=>`${(0,l.f)(i+1)}) ${e} — ${t}
   ${n}
   ${a}`).join("\n"),{text:`🗓️ برنامهٔ ۷ روزهٔ تو (روزی ۱۵ دقیقه، بدون فشار):

${e}

🎯 قانون: هر روز فقط همان یک کار. اگر یک روز جا افتاد، از همان روز ادامه بده، از اول شروع نکن.`,link:{href:"/plan",label:"برنامهٔ کامل یادگیری 🗓️"},chips:["آزمون ۵ سؤالی سریع","از کجا شروع کنم؟","📊 گزارش پیشرفتم"],ctx:null}}if(eK.test(n)){let e;return e=eR((0,ed.N)()).map((e,t)=>`${(0,l.f)(t+1)}) ${e.q}
${e.options.map((e,t)=>`   ${["الف","ب","پ","ت"][t]??t+1}) ${e}`).join("\n")}`).join("\n\n"),{text:`⚡ آزمون سریع ۵ سؤالی امروز:

${e}

✍️ جواب‌ها را به شکل \xab۱ ب، ۲ الف…\xbb بنویس یا بگو \xabجواب‌های آزمون\xbb تا کلید را ببینی.`,link:{href:"/games",label:"بازی و آزمون بیشتر 🎮"},chips:["جواب‌های آزمون","آزمون ۵ سؤالی سریع","🗓️ برنامهٔ ۷ روزه"],ctx:null}}return null}(et,t);if(er)return er;if(en?.kind==="transform"||en?.kind==="error-review"||en?.kind==="word-drill"){let e=function(e,t={}){let n=t.ctx;if(n?.kind==="transform"){if(/سرنخ/.test(e))return{text:`💡 سرنخ برای \xab${n.sourceEn}\xbb:
${n.promptFa}. پیش از نوشتن، زمانِ جملهٔ اصلی را حفظ کن و فاعل/مفعول را مشخص کن.`,link:{href:"/transform",label:"آزمایشگاه تبدیل جمله 🔄"},chips:["👁️ پاسخ را ببین","تمرین تبدیل جملهٔ بعدی 🔄"],ctx:n};if(/پاسخ را ببین|پاسخ چیه|نمونه/.test(e))return{text:`👁️ پاسخ نمونه:
${n.answerEn}${n.alternatives?.length?`

شکل‌های جایگزینِ درست: ${n.alternatives.join(" | ")}`:""}

حالا آن را بلند بخوان و یک بار بدون نگاه کردن بنویس.`,speakEn:n.answerEn,link:{href:"/transform",label:"تمرین‌های بیشتر 🔄"},chips:["تمرین تبدیل جملهٔ بعدی 🔄","🪄 تصحیح نوشته"],ctx:null};if(/[A-Za-z]{3,}/.test(e)){if((0,i.H)(e,n))return{text:`🎉 عالی! تبدیل دقیق بود:
${n.answerEn}

همین الگو را در آزمایشگاه تبدیل جمله با سطح بالاتر تمرین کن.`,speakEn:n.answerEn,link:{href:"/transform",label:"تمرین بعدی 🔄"},chips:["تمرین تبدیل جملهٔ بعدی 🔄","📊 گزارش پیشرفتم"],ctx:null};let t=(0,s.E)(e);return{text:`✏️ نزدیک بود! پاسخِ نمونه:
${n.answerEn}
${t.issues.length?`
🔧 نکته‌های نوشتهٔ تو:
${t.issues.slice(0,3).map(e=>`• ${e.wrong?`${e.wrong} → ${e.right??"بهبود"}`:e.wrong} — ${e.note}`).join("\n")}`:""}

🧪 دوباره بنویس یا بگو \xab👁️ پاسخ را ببین\xbb.`,speakEn:n.answerEn,link:{href:"/transform",label:"آزمایشگاه تبدیل جمله 🔄"},chips:["💡 سرنخ بده","👁️ پاسخ را ببین","تمرین تبدیل جملهٔ بعدی 🔄"],ctx:n}}}if(n?.kind==="error-review"){if(/پاسخ را ببین|پاسخ چیه|نمونه/.test(e))return{text:`👁️ شکل درست:
${n.right}${n.note?`
💡 ${n.note}`:""}

همین مورد را فردا در دفتر اشتباهات مرور می‌کنی تا قفل شود.`,speakEn:n.right,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["دفتر اشتباهاتم را مرور کن 📓","🔄 تمرین تبدیل جمله"],ctx:null};if(/[A-Za-z]{3,}/.test(e))return(0,r.l)(e,n)?{text:`🎉 آفرین! درست نوشتی:
${n.right}
یک بار بلندش هم بخوان تا در حافظهٔ گفتاریت قفل شود.`,speakEn:n.right,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["دفتر اشتباهاتم را مرور کن 📓","💎 چالش واژهٔ امروز"],ctx:null}:{text:`✏️ هنوز کمی فاصله دارد. پاسخِ درست:
${n.right}${n.note?`
💡 ${n.note}`:""}

دفتر اشتباهات، همین مورد را فردا دوباره پیشت می‌آورد.`,speakEn:n.right,link:{href:"/error-log",label:"دفتر اشتباهات 📓"},chips:["👁️ پاسخ را ببین","دفتر اشتباهاتم را مرور کن 📓"],ctx:null}}if(n?.kind==="word-drill"){if(/پاسخ را ببین|مثال|سرنخ/.test(e))return{text:`💡 مثالِ \xab${n.en}\xbb (${n.fa}):
${n.exEn}

حالا الگو را با فاعل خودت (I / My friend / We) بازنویسی کن.`,speakEn:n.exEn,link:{href:"/core-words",label:"واژه‌های طلایی 💎"},chips:["🪄 تصحیح نوشته","واژهٔ دیگری بده 💎"],ctx:null};if(/[A-Za-z]{3,}/.test(e)){let t=RegExp(`\\b${n.en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i").test(e),l=(0,s.E)(e);return{text:t?`✅ از \xab${n.en}\xbb درست استفاده کردی! ${l.issues.length?`
🔧 یک نکتهٔ کوچک:
${l.issues.slice(0,2).map(e=>`• ${e.wrong?`${e.wrong} → ${e.right??"بهبود"}`:e.wrong}`).join("\n")}`:"و غلط گرامری واضحی هم نداشت.\n\n💾 جمله‌ات را در تصحیح‌گر هم چک کن تا قفل شود."}`:`💎 جمله‌ات را خواندم، ولی واژهٔ \xab${n.en}\xbb در آن نیامد. دوباره سعی کن و حتماً این کلمه را در جمله به کار ببر:
مثال: ${n.exEn}`,speakEn:t?e:n.exEn,link:{href:"/writing-check",label:"تصحیح‌گر نوشته 🪄"},chips:["💡 مثال بده","واژهٔ دیگری بده 💎"],ctx:null}}}return null}(et,t);if(e)return e}if(en?.kind==="topic"){if(/مثال (?:بیشتر|دیگه|دیگری|بده)|نمونه بده|چند مثال/.test(et))return e2({text:`📚 مثال‌های \xab${en.label}\xbb:
${en.examples.map(e=>`• ${e}`).join("\n")}${en.tip?`

💡 ${en.tip}`:""}`,speakEn:en.examples[0]??en.speakEn,link:en.link,chips:["ساده‌تر بگو ✨","آزمونش بگیر 📝","دوباره بگو 🔁"]},en);if(/ساده.?تر|خلاصه|کوتاه.?تر|مثل بچه|توضیح ساده/.test(et)){let e=en.examples[0]??"";return e2({text:`✨ خیلی ساده دربارهٔ \xab${en.label}\xbb:
${en.summary}${e?`

مثال: ${e}`:""}${en.tip?`
💡 ${en.tip}`:""}

همین یک مثال را ۵ بار بلند بگو، کافی است! 💪`,speakEn:e||en.speakEn,link:en.link,chips:["مثال بده 📚","آزمونش بگیر 📝","دوباره بگو 🔁"]},en)}if(/آزمونش بگیر|آزمون (?:همین|این) موضوع|تستش بگیر|آزمون همین/.test(et)){let e=en.quiz??(p=en.label,/هم.?نشینی/.test(p)?(0,j.x)(5):/حرف اضافه/.test(p)?(0,j.O)(5):/کلمه.? ربط/.test(p)?(0,j.U)(5):/الگوی فعل/.test(p)?(0,j.R)(5):/ساختار جمله/.test(p)?(0,j.B)(5):/ساخت واژه/.test(p)?(0,j.W)(5):/امل|هجی/.test(p)?(0,j.o)(5):/تلفظ|صدای/.test(p)?(0,j.V)(5):/نوشتاری/.test(p)?(0,j.w)(5):/درک مطلب|متن/.test(p)?(0,j.m)(5):/فعل عبارتی/.test(p)?(0,j.N)(5):/زمان/.test(p)?(0,j.Q)(5):/بی.?قاعده/.test(p)?(0,j.J)(5):/اشتباه/.test(p)?(0,j.i)(5):(0,j.y)(5));return e2({text:`🎯 باشه! ۵ سوال دقیقاً دربارهٔ \xab${en.label}\xbb می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,startQuiz:e,chips:["مثال بده 📚","ساده‌تر بگو ✨","دوباره بگو 🔁"]},en)}if(/سطحش|چه سطح|سطح.*(?:چیه|چیست|کدام)|سختی اش/i.test(et))return e2({text:`📊 سطح \xab${en.label}\xbb:
${en.summary}

اگر تمرینش سخت بود، بگو \xabساده‌تر بگو ✨\xbb؛ اگر راحت بود، بگو \xabآزمونش بگیر 📝\xbb.`,link:en.link,chips:["ساده‌تر بگو ✨","آزمونش بگیر 📝","مثال بده 📚"]},en);if(/جمله بساز|جمله‌ای بساز|با.*جمله/i.test(et)){let e=en.examples[0]??en.speakEn??"";return e2({text:`✍️ با \xab${en.label}\xbb چنین جمله‌ای بساز:
${e}

الان همان ساختار را با فاعل خودت (I / My friend / She) دوباره بنویس! 💪`,speakEn:e||en.speakEn,link:en.link,chips:["مثال بده 📚","آزمونش بگیر 📝","ساده‌تر بگو ✨"]},en)}if(/کاربردش|چه وقتی|کی (?:از|استفاده)|کجا (?:از|استفاده)/i.test(et))return e2({text:`🧭 کاربرد \xab${en.label}\xbb:
${en.summary}${en.tip?`

💡 ${en.tip}`:""}

${en.examples[0]??""}`,speakEn:en.examples[0]??en.speakEn,link:en.link,chips:["مثال بده 📚","آزمونش بگیر 📝","ساده‌تر بگو ✨"]},en);if(/دوباره|تکرار کن|بازگو|از اول/.test(et))return e2({text:`${en.summary}${en.examples.length?`

${en.examples.join("\n")}`:""}${en.tip?`

💡 ${en.tip}`:""}`,speakEn:en.speakEn??en.examples[0],link:en.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},en)}if(/(?:چطور|چگونه|چجوری|چه جوری|چطوری).{0,15}(?:ساعت|عدد|اعداد|تاریخ|شماره|سال|درصد|تلفن|ترتیبی).{0,15}(?:بگم|بگویم|بخوانم|بنویسم|بگویی|بگیم)|(?:ساعت|عدد|اعداد|تاریخ|شماره تلفن|درصد|سال|شماره|تلفن).{0,25}(?:چطور|چگونه|چجوری|چطوری).{0,20}(?:بگم|بگویم|بخوانم|بنویسم|بگویی|بگیم)/.test(et)){let e=te(et);if(e)return eY(e,en)}let eh=function(e,t={}){return function(e,t={}){let n=e.replace(/[\u200c\u200e\u200f]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/\s+/g," ").trim();if(/مرور لایتنر|لایتنر.{0,12}(?:تمرین|مرور|بگیر)|با من لایتنر|کارت‌های (?:امروز|سررسید).{0,12}(?:مرور|تمرین)|کارت تمرین/i.test(n)){let e,t,n,a;return e=(0,ed.U)(),t=Date.now(),(a=(n=[],S.SEED_BOOKS.forEach(e=>e.units.forEach(t=>t.vocab.forEach(t=>{n.push({key:`${e.slug}:${t.en}`,en:t.en,fa:t.fa,exEn:t.exEn})}))),z.D.forEach(e=>e.words.forEach(t=>{n.push({key:`pack:${e.id}:${t.en}`,en:t.en,fa:t.fa,exEn:t.exEn})})),n).filter(n=>{if(void 0===n.key)return!1;let l=e[n.key];return!l||t>=(l.next??0)})).length?function(e,t,n=""){return{text:`${n}🃏 کارت ${(0,l.f)(1)} (سررسید: ${(0,l.f)(t)} کارت)

معنی \xab${e.en}\xbb چیست؟ اول از حافظه بگو 🔊
معنی را بنویس، یا بگو \xabنمایش\xbb تا جواب را ببینی. برای پایان: \xabتمام\xbb`,speakEn:e.en,link:{href:"/flashcards",label:"فلش‌کارت‌ها 🃏"},chips:["نمایش 👀","تمام ✋"],ctx:{kind:"leitner-review",key:e.key,en:e.en,fa:e.fa,exEn:e.exEn,stage:"ask",reviewed:0}}}(a[Math.floor(Math.random()*a.length)],a.length):{text:"✨ هیچ کارت سررسیده‌ای نداری — همهٔ مرورها به‌روزند! کارت تازه در صفحهٔ فلش‌کارت‌ها اضافه کن یا فردا برگرد.",link:{href:"/flashcards",label:"فلش‌کارت‌ها 🃏"},chips:["چالش واژهٔ امروز 🎯","گزارش پیشرفتم 📊"],ctx:null}}if(/مکالمهٔ? آزاد|چت انگلیسی|free.?talk|بیا انگلیسی (?:حرف بزنیم|چت کنیم)/i.test(n)){let e;return e=em.H[10%em.H.length],{text:`🗣️ مکالمه آزاد شروع شد! من می‌پرسم، تو انگلیسی جواب بده — هر جمله‌ات را همان لحظه تصحیح می‌کنم.
کمک لازم شد؟ به فارسی بپرس. برای پایان: \xabپایان مکالمه\xbb.

❓ ${e.qEn}
(${e.qFa})`,speakEn:e.qEn,link:{href:"/small-talk",label:"مکالمه‌های روزمره 💬"},chips:["پایان مکالمه ✋"],ctx:{kind:"free-talk",turn:1,lastQ:e.qEn}}}if(/هجی بگیر|مسابقهٔ? هجی|spelling bee|هجی تمرین/i.test(n)){let e,t;return function(e,t=""){return{text:`${t}🎧 واژه را گوش بده و املاش را بنویس!
معنی: \xab${e.fa}\xbb • امتیاز: ${(0,l.f)(0)}
🔊 اگر نشنیدی بگو \xabدوباره بگو\xbb. برای پایان: \xabتمام\xbb`,speakEn:e.en,link:{href:"/spelling",label:"قواعد املا ✍️"},chips:["دوباره بگو 🔊","جواب را ببین 👀","تمام ✋"],ctx:{kind:"spelling-bee",en:e.en,fa:e.fa,tries:0,score:0}}}({en:(t=(e=z.r.filter(e=>/^[a-z]{3,10}$/.test(e.en)))[Math.floor(Math.random()*e.length)]).en,fa:t.fa})}return null}(e,t)??function(e,t={}){return function(e,t){if(!h.test(e))return null;let n=o(t),a=(0,r.x)(n);if(!n.length)return{text:"📓 دفتر اشتباهات تو هنوز خالی است.\nوقتی در «تصحیح‌گر نوشته» متنی را بررسی می‌کنی، روی «📓 ذخیره در دفتر اشتباهات» کلیک کن تا غلط‌هایت اینجا بیایند و با مرور فاصله‌دار ریشه‌کن شوند.",link:{href:"/writing-check",label:"تصحیح‌گر نوشته 🪄"},chips:["🪄 این متن را تصحیح کن: I am agree with you.","📊 گزارش پیشرفتم"],ctx:null};let i=a.slice(0,4).map((e,t)=>`${(0,l.f)(t+1)}) ❌ ${e.wrong}
   ✅ ${e.right}${e.note?`
   💡 ${e.note}`:""}`).join("\n"),s=a[0];return{text:[`📓 دفتر اشتباهات تو: ${(0,l.f)(n.length)} مورد ثبت شده، ${(0,l.f)(a.length)} مورد امروز آمادهٔ مرور است.`,i?`
${i}`:"\n🎉 امروز موردی برای مرور نداری؛ فردا برگرد یا یک اشتباه تازه ثبت کن.",s?`
🧪 حالا اولین مورد را خودت درست بنویس:
\xab${s.wrong}\xbb
(پاسخ را مستقیم همینجا بفرست)`:""].filter(Boolean).join("\n"),link:{href:"/error-log",label:"باز کردن دفتر اشتباهات 📓"},chips:s?["👁️ پاسخ را ببین","🔄 تمرین تبدیل جمله","📊 گزارش پیشرفتم"]:["🔄 تمرین تبدیل جمله","🪄 تصحیح نوشته"],ctx:s?{kind:"error-review",id:s.id,wrong:s.wrong,right:s.right,note:s.note}:null}}(e,t)??function(e,t){if(!f.test(e))return null;let a=/مجهول|passive/i.test(e)?"passive":/نقل\s*قول|reported/i.test(e)?"reported":/شرطی|وارونگی|conditional/i.test(e)?"conditional":/بازنویسی|مقایسه|rewrite/i.test(e)?"rewrite":/ترکیب|combine/i.test(e)?"combine":null,r=i.b.filter(e=>!a||e.type===a);if(!r.length)return null;let s=t.ctx?.kind==="transform"?t.ctx.id:null,o=r[(s?i.b.findIndex(e=>e.id===s)+1:0)%r.length],h=i.x.find(e=>e.id===o.type)?.label??"";return{text:`🔄 تمرین تبدیل جمله (${h} • ${o.level}):
\xab${o.sourceEn}\xbb

🎯 ${o.promptFa}.
جملهٔ تبدیل‌شده را همینجا بنویس تا کلمه‌به‌کلمه بررسی‌اش کنم.`,speakEn:o.sourceEn,link:{href:"/transform",label:`آزمایشگاه تبدیل جمله (${(0,l.f)(n.f.transformItems)} تمرین) 🔄`},chips:["💡 سرنخ بده","👁️ پاسخ را ببین","تمرین تبدیل جملهٔ بعدی 🔄"],ctx:{kind:"transform",id:o.id,sourceEn:o.sourceEn,promptFa:o.promptFa,answerEn:o.answerEn,alternatives:o.alternatives}}}(e,t)??function(e){if(!b.test(e))return null;let t=new Set;try{let e="u"<typeof localStorage?null:JSON.parse(localStorage.getItem("lf_core_known")||"[]");Array.isArray(e)&&e.forEach(e=>{"string"==typeof e&&t.add(e)})}catch{}let i=a.I.filter(e=>!t.has(e.en)),r=i.length?i:a.I,s=r[(11*Math.floor(Date.now()/864e5)+e.length)%r.length];return{text:`💎 چالش واژهٔ امروز (باند ${(0,l.f)(s.band)}):
${s.en}  ${s.ph}
معنی: ${s.fa}
مثال: ${s.exEn}

✍️ حالا یک جملهٔ تازه دربارهٔ زندگیِ خودت با \xab${s.en}\xbb بنویس و همینجا بفرست تا بررسی‌اش کنم.`,speakEn:s.exEn,link:{href:"/core-words",label:`واژه‌های طلایی (${(0,l.f)(n.f.coreWords)}) 💎`},chips:["💡 سرنخ بده","👁️ پاسخ را ببین","واژهٔ دیگری بده 💎"],ctx:{kind:"word-drill",en:s.en,fa:s.fa,exEn:s.exEn}}}(e)}(e,t)??function(e,t={}){return function(e,t){if(!e$.test(e))return null;let i=ef(),s=Math.max(i.done,Object.keys(t.done??{}).length),h=n.f.lessons?Math.round(s/n.f.lessons*100):0,f=Math.round(i.known.size/a.I.length*100),b=Object.entries(i.skills).filter(([,e])=>(e.total??0)>=3).map(([e,t])=>({k:e,pct:Math.round((t.correct??0)/(t.total??0)*100),total:t.total??0})).sort((e,t)=>e.pct-t.pct),$=b[b.length-1],p=b[0],u=[`📊 گزارش پیشرفت تو تا همین لحظه:`,`🎯 سطح ثبت‌شده: ${t.cefr||i.cefr}`,`⭐ ${(0,l.f)(i.xp)} XP • 🔥 استریک ${(0,l.f)(i.streak)} روز • 🗓️ ${(0,l.f)(i.daily)} مأموریت روزانه`,`📚 ${(0,l.f)(s)} از ${(0,l.f)(n.f.lessons)} درس (${(0,l.f)(h)}٪)`,`💎 ${(0,l.f)(i.known.size)} از ${(0,l.f)(a.I.length)} واژهٔ طلایی (${(0,l.f)(f)}٪)`,`🃏 ${(0,l.f)(i.leitner)} کارت وارد چرخهٔ لایتنر شده است`,`📓 ${(0,l.f)(function(e={}){return(0,r.x)(o(e)).length}(t))} اشتباه در دفتر تو امروز آمادهٔ مرور است`];return p&&$?(u.push(`📈 قوی‌ترین مهارت: ${eb[$.k]??$.k} (${(0,l.f)($.pct)}٪)`),u.push(`🎯 نقطهٔ تمرکز بعدی: ${eb[p.k]??p.k} (${(0,l.f)(p.pct)}٪ در ${(0,l.f)(p.total)} سؤال)`),u.push(`
قدم بعدی: ۵ سؤال از \xab${eb[p.k]??p.k}\xbb بده و یک دیکتهٔ کوتاه بنویس تا این شکاف بسته شود.`)):u.push(`
💡 هنوز آزمون کافی ثبت نشده تا قوی‌ترین و ضعیف‌ترین مهارتت را دقیق بسنجم؛ امروز ۵ سؤال تطبیقی بده.`),{text:u.join("\n"),link:{href:"/progress",label:"داشبورد کامل پیشرفت 📊"},chips:["📅 مرور امروز","📓 دفتر اشتباهاتم را مرور کن","🧭 برنامه هفتگی بساز"],ctx:null}}(e,t)??function(e){if(!ep.test(e))return null;let t=eu(e);if(t.split(/\s+/).filter(Boolean).length<2){let e=Z.g.slice(0,3).map(e=>`• ${e.wrong} → ${e.right} — ${e.tip}`).join("\n");return{text:`🔍 برای پیدا کردن \xabعلت\xbb اشتباه، جملهٔ انگلیسی را هم بفرست؛ مثلاً:
\xabچرا اشتباه کردم: I am agree with you.\xbb

سه اشتباهی که فارسی‌زبانان خیلی مرتکب می‌شوند:
${e}`,link:{href:"/mistakes",label:`همهٔ ${(0,l.f)(Z.g.length)} اشتباه رایج 🚫`},chips:["🪄 تصحیح نوشته","🧠 مرجع گرامر","🔬 کالبدشکافی جمله"],ctx:null}}let n=(0,s.E)(t),a=(0,F.T)(t)??(0,F.T)(n.issues[0]?.note??""),i=n.issues.slice(0,3).map((e,t)=>`${(0,l.f)(t+1)}) ${e.wrong?`\xab${e.wrong}\xbb`:"ساختار جمله"} → ${e.right?`\xab${e.right}\xbb`:"بهبود"}
   💡 ${e.note}`),r=[`🔍 چرای اشتباه در \xab${t}\xbb:`,i.length?i.join("\n"):"هیچ غلط واضحی در این جمله پیدا نکردم؛ اگر ساختار خاصی مدنظرت بود، آن را مشخص‌تر بپرس."];return a&&r.push(`
📘 قاعدهٔ مربوط: ${a.titleFa} (${a.level})
فرمول: ${a.formula}
مثال: ${a.examples[0]?.en??""}`),r.push(`
✅ نسخهٔ درست: ${n.corrected}`),r.push(`
🧪 حالا ۵ سؤال دربارهٔ همین نکته تمرین کن تا دفعهٔ بعد خودت متوجه شوی.`),{text:r.join("\n"),speakEn:n.corrected,link:{href:"/writing-check",label:"تصحیح‌گر هوشمند نوشته 🪄"},chips:["🪄 تصحیح نوشته","🧠 مرجع گرامر","🕳️ تمرین جای خالی"],ctx:null}}(e)??function(e,t){if(!ec.test(e))return null;let n=e.replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))),a=n.match(/\d+/g)?.map(Number)??[],i=a.find(e=>[10,20,30,45].includes(e))??a.find(e=>e>=10&&e<=60)??20,r=i<=10?10:i<=20?20:i<=30?30:45,s=/آزمون|ایلتس|آیلتس|ielts|تافل/i.test(e)?"exam":/صحبت|مکالمه|اسپیکینگ|روان/i.test(e)?"speaking":/کار|شغلی|ایمیل|بیزینس/i.test(e)?"work":"zero",o=ef(),h=(0,eo.Z)({goal:s,minutes:r,level:t.cefr||o.cefr,knownCore:o.known.size,doneLessons:Math.max(o.done,Object.keys(t.done??{}).length)}),f=h.days.slice(0,3).map(e=>`• ${e.titleFa} (${(0,l.f)(e.tasks.reduce((e,t)=>e+t.minutes,0))} د): ${e.tasks.map(e=>`${e.icon} ${e.title}`).join(" + ")}`).join("\n");return{text:`🧭 برنامهٔ هفتگی مخصوص تو:
🎯 ${eo.l[s]} • ⏱️ ${eo.n[r]} • سطح ${h.level}
📊 بر اساس ${(0,l.f)(o.known.size)} واژهٔ بلد و ${(0,l.f)(o.done)} درس خوانده تنظیم شد.

${f}
… و چهار روز دیگر (جمعه فقط مرور و جمع‌بندی است).
💾 در صفحهٔ برنامه‌ساز می‌توانی هر تکلیف را تیک بزنی و پیشرفتت ذخیره شود.`,link:{href:"/study-planner",label:"باز کردن برنامهٔ ۷ روزه 🧭"},chips:["🗓️ مأموریت روزانه","📅 مرور امروز","📊 گزارش پیشرفتم"],ctx:null}}(e,t)??function(e){if(!ex.test(e))return null;let t=eu(e);if(t.split(/\s+/).filter(Boolean).length<3)return{text:"✍️ جملهٔ انگلیسی را بعد از عبارت «طبیعی‌تر کن» بفرست؛ مثلاً:\n«این جمله را حرفه‌ای‌تر کن: I want to talk to you about the problem.»\nمن هم غلط‌ها را می‌گیرم و هم پیشنهادِ لحنِ رسمی‌تر می‌دهم.",link:{href:"/writing-templates",label:"الگوهای نوشتاری رسمی ✉️"},chips:["🪄 تصحیح نوشته","✉️ الگوهای نوشتاری","🧱 هم‌نشینی‌ها"],ctx:null};let n=(0,s.E)(t),a=/رسمی|حرفه|professional|formal/i.test(e),i=t.toLowerCase(),r=[];a&&(/\bi want\b/i.test(i)&&r.push("I want → I would like / I am writing to"),/\bcan you\b/i.test(i)&&r.push("Can you → Could you please"),/\bthanks\b/i.test(i)&&r.push("Thanks → Thank you / Kind regards"),/\bget\b/i.test(i)&&r.push("get → receive / obtain (در نوشتار رسمی)"),/\bi think\b/i.test(i)&&r.push("I think → In my view / It seems to me")),/\bvery (good|important|big|bad)\b/i.test(i)&&r.push("very + صفت عمومی → صفت دقیق‌تر: excellent / essential / significant / severe"),/\b(but|because|so)\b/i.test(i)&&t.split(/\s+/).length>12&&r.push("برای پیوند بهتر در متن بلند: however / therefore / as a result");let o=[`✍️ نسخهٔ پاک‌سازی‌شده (${(0,l.f)(n.score)} از ۱۰۰):`,n.corrected,n.issues.length?`
🔧 نکته‌های تصحیح‌شده:
${n.issues.slice(0,3).map((e,t)=>`${(0,l.f)(t+1)}) ${e.wrong?`❌ ${e.wrong} → ✅ ${e.right}`:`⚠️ ${e.wrong}`} — ${e.note}`).join("\n")}`:"\n✅ غلط گرامری واضحی نداشت."];return r.length&&o.push(`
💎 پیشنهادِ لحن${a?"ٔ رسمی":""}:
${r.map(e=>`• ${e}`).join("\n")}`),o.push(`
💡 نکته: همیشه برای تنوع، هم‌نشینی مناسب و کلمات دقیق‌تر را از صفحهٔ هم‌نشینی‌ها انتخاب کن.`),{text:o.join("\n"),speakEn:n.corrected,link:{href:"/collocations",label:"هم‌نشینی‌های طبیعی 🧱"},chips:["🪄 تصحیح نوشته","✉️ الگوهای نوشتاری","📖 متن‌های خواندنی"],ctx:null}}(e)??function(e){if(!eg.test(e))return null;let t=a.I.filter(e=>4===e.band);if(!t.length)return null;let n=t[(7*Math.floor(Date.now()/864e5)+e.length)%t.length];return{text:`🎓 واژهٔ پیشرفتهٔ امروز (باند ۴ • C1/C2):
${n.en}  ${n.ph}
معنی: ${n.fa}
مثال: ${n.exEn}

💡 این کلمه را در یک جمله دربارهٔ زندگی خودت به کار ببر و در تصحیح‌گر بنویس تا قفل شود.`,speakEn:n.exEn,link:{href:"/core-words",label:"باند ۴: ۱۰۰ واژهٔ قدرت 💎"},chips:["🪄 تصحیح نوشته","🎓 واژگان آکادمیک","🕳️ تمرین جای خالی"],ctx:null}}(e)}(e,t)??function(e){if(!eC.test(e))return null;let t=function(e){let t=` ${e.replace(/[\u200c\u200e\u200f]/g," ")} `;for(let e of[/(?:چطور|چجوری|چگونه|چطوری)\s*(?:بگم|بگویم|بنویسم|بگیم|بگید)/g,/(?:به|در)\s*انگلیسی/g,/انگلیسی(?:ش|اش)?/g,/\bhow\s+(?:do|can|should|would)\s+(?:i|you|we)\s+say\b/gi,/\bin\s+english\b/gi,/چی\s*(?:ه|ست|میشه|می‌شه)|چطوره?/g,/(?:ترجمه(?:ٔ|ه)?|معنی|یعنی)\s*(?:کن|کنید|کنم)?/g,/\b(?:please|لطفا|لطفاً)\b/g,/(?:^|\s)(?:که|را|رو)(?=\s|$)/g])t=t.replace(e," ");return t.replace(/[؟?!.,،;:«»"']/g," ").replace(/\s+/g," ").trim().replace(/^(?:که|از|در)\s+/,"")}(e);if(!t)return null;let n=/[آ-ی]/.test(t),a=n?ey(t):[];if(n&&!a.length)return null;let i=n?ek(t):"",r=ej().map(e=>({e,s:function(e,t,n){let l=0,a=0;for(let t of e){if(l+=t.length,n.toks.has(t)){a+=t.length;continue}if(t.length>=4){let e=0;for(let l of n.toks)l.length>=3&&(l.startsWith(t)||t.startsWith(l)||l.includes(t))&&(e=Math.max(e,.75));a+=t.length*e}}let i=l?a/l:0;return t.length>=4&&n.norm.includes(t)&&(i+=.3),i}(a,i,e)})).filter(e=>e.s>=.5).sort((e,t)=>t.s-e.s||e.e.en.length-t.e.en.length).slice(0,3);if(r.length){let e=r[0].e,n=r.map((e,t)=>`${(0,l.f)(t+1)}) ${e.e.en}
   ${e.e.fa}`).join("\n"),a={href:e.href,label:`${e.label} 🔗`};return{text:`🗣️ برای \xab${t}\xbb این جمله‌ها را پیدا کردم:
${n}

💡 ${r.length>1?"نزدیک‌ترین را انتخاب کن؛ ":""}جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.`,speakEn:e.en,link:a,chips:["مثال بده 📚","🗣️ جمله بساز","🔁 تمرین ترجمه"],ctx:{kind:"topic",label:`${t} به انگلیسی`,summary:`🗣️ برای \xab${t}\xbb:
${n}`,examples:r.map(e=>e.e.en),tip:"نزدیک‌ترین جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.",speakEn:e.en,link:a}}}let s=t.toLowerCase().match(/[a-z]+/g)??[],o=s.filter(e=>e.length>1&&!eE.has(e));if(s.length>=2&&o.length>=1&&/(?:ترجمه|معنی)\s*(?:کن|کنید|کنم)|how\s+(?:do|can|should)\s+(?:i|you)\s+say/i.test(e)){let e=ej().map(e=>{let t=0;for(let n of o)e.enToks.has(n)&&t++;return{e,s:t/o.length}}).filter(e=>e.s>=.5).sort((e,t)=>t.s-e.s||e.e.en.length-t.e.en.length).slice(0,3);if(e.length){let n=e[0].e;return{text:`🌐 ترجمهٔ \xab${t}\xbb:
${e.map((e,t)=>`${(0,l.f)(t+1)}) ${e.e.en}
   ${e.e.fa}`).join("\n")}

💡 نزدیک‌ترین جمله را بخوان و کلمه‌های تازه‌اش را در دیکشنری ببین.`,speakEn:n.en,link:{href:n.href,label:`${n.label} 🔗`},chips:["🔁 تمرین ترجمه","📖 دیکشنری تصویری","🗣️ «ممنون» به انگلیسی چی میشه؟"],ctx:null}}}let h=[];for(let e of a){let t=null;for(let n of eF()){let l=ek(n.fa);l&&(l===e||l.split(" ").includes(e))&&(!t||l.length<t.n)&&(t={en:n.en,fa:n.fa,n:l.length})}t&&!h.some(e=>e.en===t.en)&&h.push({en:t.en,fa:t.fa})}return h.length?{text:`🗣️ جملهٔ دقیق \xab${t}\xbb را در مجموعه پیدا نکردم، اما این کلمه‌ها را دارم:
${h.map(e=>`• ${e.fa} → ${e.en}`).join("\n")}

با همین کلمه‌ها جمله بساز؛ اگر جملهٔ کامل‌تری خواستی، در صفحهٔ تمرین ترجمه جست‌وجو کن.`,speakEn:h.map(e=>e.en).join(", "),link:{href:"/translate",label:"تمرین ترجمه 🔁"},chips:["📖 دیکشنری تصویری","🔁 تمرین ترجمه","🗣️ «ممنون» به انگلیسی چی میشه؟"],ctx:null}:null}(e)??function(e){let t,n;if(!eq.test(e))return null;let a=(n=(t=e.search(/[:：]/))>=0?e.slice(t+1):e,t<0&&(n=n.replace(/(?:لطفا|لطفاً)?\s*(?:تصحیح|ویرایش|غلط.?یابی|غلط.?گیری)\s*(?:کن|کنید|کنم)?/g," ").replace(/چک\s*(?:کن|کنید)/g," ").replace(/(?:این|یه)\s*(?:متن|نوشته|پاراگراف)\s*(?:را|رو)?/g," ").replace(/متنم\s*را|نوشته.?ام\s*را/g," ").replace(/متن زیر|grammar check|check (?:my|this) (?:text|writing|english)/gi," ")),n.replace(/[«»"]/g," ").replace(/^(?:که|را|رو)\s+/,"").trim());if((a.match(/[A-Za-z][A-Za-z'-]*/g)??[]).length<3)return{text:"🪄 آماده‌ام نوشته‌ات را تصحیح کنم! متن انگلیسی را بعد از دونقطه بنویس؛ مثلاً:\n«این متن را تصحیح کن: I am agree with you and I have 20 years old.»\nیا در صفحهٔ تصحیح‌گر، متن بلندت را پیست کن تا امتیاز، همهٔ نکته‌ها و نسخهٔ اصلاح‌شده را ببینی.",link:{href:"/writing-check",label:"تصحیح‌گر هوشمند نوشته 🪄"},chips:["✍️ تمرین نوشتن","🚫 اشتباه‌های رایج","🧠 مرجع گرامر"],ctx:null};let i=(0,s.E)(a),r=i.issues.slice(0,4),o=r.map((e,t)=>`${(0,l.f)(t+1)}) ${e.right?`❌ ${e.wrong} → ✅ ${e.right}`:`⚠️ ${e.wrong}`}
   ${e.note}`),h=i.issues.length>r.length?`
… و ${(0,l.f)(i.issues.length-r.length)} نکتهٔ دیگر در صفحهٔ تصحیح‌گر.`:"",f=i.corrected.length>320?i.corrected.slice(0,320)+"…":i.corrected,b=i.issues.length?`🪄 نوشته‌ات را بررسی کردم: امتیاز ${(0,l.f)(i.score)} از ۱۰۰ • ${(0,l.f)(i.issues.length)} نکته`:`🪄 نوشته‌ات را بررسی کردم: امتیاز ${(0,l.f)(i.score)} از ۱۰۰ • غلط واضحی پیدا نکردم! آفرین ✨`;return{text:`${b}

${o.join("\n")}${h}

✅ نسخهٔ اصلاح‌شده:
${f}

💡 برای دیدن همهٔ نکته‌ها، کپی و شنیدن نسخهٔ درست، صفحهٔ تصحیح‌گر را باز کن.`,speakEn:i.corrected.slice(0,400),link:{href:"/writing-check",label:"تصحیح‌گر هوشمند نوشته 🪄"},chips:["✍️ تمرین نوشتن","🚫 اشتباه‌های رایج","🔁 تمرین ترجمه"],ctx:null}}(e)??function(e){if(!eZ.test(e))return null;let t=0,n=0,a=0,i=0,r=0,s=0;try{let e=JSON.parse(localStorage.getItem("lf_leitner")||"{}");s=Object.keys(e).length;let l=Date.now();S.SEED_BOOKS.forEach(n=>n.units.forEach(i=>i.vocab.forEach(i=>{a++;let s=e[`${n.slug}:${i.en}`];(!s||l>=(s.next??0))&&t++,s&&0===s.box&&r++}))),z.D.forEach(t=>t.words.forEach(a=>{i++;let s=e[`pack:${t.id}:${a.en}`];(!s||l>=(s.next??0))&&n++,s&&0===s.box&&r++}))}catch{}let o=null;try{let e=JSON.parse(localStorage.getItem("lf_learner_profile")||"{}");for(let[t,n]of Object.entries(e.skills??{})){let e=n.total??0;if(e<3)continue;let l=Math.round((n.correct??0)/e*100);(!o||l<o.pct)&&(o={key:t,pct:l,total:e})}}catch{}let h=a+i,f=[`📅 برنامهٔ مرور امروز (۱۰ دقیقه):`,`🃏 کارت‌های آمادهٔ مرور: ${(0,l.f)(t)} از کتاب‌ها + ${(0,l.f)(n)} از بسته‌های موضوعی (از مجموع ${(0,l.f)(h)} کارت)`,0===s?"✨ هنوز هیچ کارتی مرور نکرده‌ای؛ امروز با ۱۰ کارت اول شروع کن تا موتور لایتنر راه بیفتد.":`📦 ${(0,l.f)(r)} کارت در جعبهٔ ۰ = یادت رفته؛ آن‌ها را اول مرور کن.`];if(o){let e=e_[o.key]??o.key;f.push(`🎯 ضعیف‌ترین مهارت ثبت‌شده: ${e} (${(0,l.f)(o.pct)}٪ در ${(0,l.f)(o.total)} سؤال)`),f.push(`
قدم‌ها:`),f.push("۱) ۳ دقیقه فلش‌کارت: دکمهٔ «فقط سررسیده‌ها» را بزن؛ هر کارت درست = یک جعبه بالاتر."),f.push(`۲) ۴ دقیقه: ۵ سؤال از \xab${e}\xbb بزن تا همان ضعف کوچک‌تر شود.`),f.push("۳) ۳ دقیقه: یک دیکته یا ترجمهٔ کوتاه + یک نکتهٔ تازه.")}else f.push(`🎯 هنوز آزمونی ثبت نشده تا ضعیف‌ترین مهارتت را بشناسم.`),f.push(`
قدم‌ها:`),f.push("۱) ۳ دقیقه فلش‌کارت: دکمهٔ «فقط سررسیده‌ها» را بزن."),f.push("۲) ۴ دقیقه: «آزمون تطبیقی» ۵ سؤالی بده تا پروفایلت ساخته شود."),f.push("۳) ۳ دقیقه: یک دیکتهٔ کوتاه از صفحهٔ دیکته.");return{text:f.join("\n"),link:{href:"/flashcards",label:"شروع مرور کارت‌ها 🃏"},chips:["آزمون تطبیقی 🎯","📅 برنامه امروز","💡 یه نکته بگو"],ctx:null}}(e)??function(e){let t,n,a;if(!eL.test(e))return null;let i=(t=e.match(/[A-Za-z][A-Za-z'’-]*(?:[ \t,;:]+[A-Za-z][A-Za-z'’-]*)*[.!?]?/g))?t.map(e=>e.trim()).sort((e,t)=>t.split(/\s+/).length-e.split(/\s+/).length)[0]??"":"";if(!i||i.split(/\s+/).length<2)return null;let r=i.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)??[];if(!r.length)return null;let s=[],o=[];for(let e of r){let t=function(e){if(eO[e])return eO[e];if(eB[e])return eB[e];let t=_.B.find(t=>t.b===e);if(t)return t.fa;let n=eF(),l=n.find(t=>t.en.toLowerCase()===e);if(l)return l.fa;let a=_.B.find(t=>t.p.split("/").includes(e)||t.pp===e);if(a)return`${e===a.pp?"قسمت سوم":"گذشته"}ٔ ${a.b} = ${a.fa}`;for(let t of[e.replace(/ies$/,"y"),e.replace(/es$/,""),e.replace(/s$/,""),e.replace(/ed$/,""),e.replace(/ed$/,"e"),e.replace(/ing$/,""),e.replace(/ing$/,"e"),e.replace(/ing$/,"e").replace(/(.)\1$/,"$1")]){if(t.length<2||t===e)continue;let l=n.find(e=>e.en.toLowerCase()===t);if(l)return`${l.fa} (شکل تغییریافتهٔ ${t})`}return null}(e);t?s.push(`• ${e} → ${t}`):o.push(e)}let h=[];r.some(e=>eS.has(e))&&h.push("فعل to be (am/is/are/was/were) → برای توصیف، هویت، سن و مکان."),r.some(e=>ez.has(e))&&h.push("فعل کمکی do/does/did → برای سوال، منفی یا تأکید؛ بعد از آن فعل ساده می‌آید."),r.some(e=>eA.has(e))&&h.push("فعل وجهی (will/can/should/must...) → بعد از آن فعل ساده می‌آید، نه to."),r.some(e=>/ing$/.test(e)&&e.length>4)&&h.push("شکل ing → حال استمراری (بعد از am/is/are) یا اسم/صفت."),r.some(e=>/ed$/.test(e)&&e.length>3)&&h.push("شکل ed → گذشتهٔ ساده یا قسمت سوم فعل."),r.some(e=>e.endsWith("n't")||"not"===e)&&h.push("نشانهٔ منفی‌سازی: not / n't."),eM.has(r[0]??"")&&h.push(`کلمهٔ پرسشی ${r[0]} در ابتدای جمله → سوال Wh؛ بعد از آن فعل کمکی + فاعل + فعل اصلی.`);let f=(n=i.trim().endsWith("?"),a=r.some(e=>"not"===e||e.endsWith("n't")),n?eM.has(r[0]??"")?"سوال با کلمهٔ پرسشی (Wh-question)":"سوال بله/خیر":a?"جملهٔ منفی":r[0]&&!eW.has(r[0])&&["open","close","sit","stand","go","come","take","give","put","listen","read","write","turn","stop","wait","look","help","call","tell","show","bring"].includes(r[0])?"امر (Imperative)":"جملهٔ خبری"),b=function(e){let t=e.some(e=>/ing$/.test(e)&&e.length>4),n=e.some(e=>/ed$/.test(e)&&e.length>3),l=e.some(e=>_.B.some(t=>t.pp===e));return e.includes("will")||e.includes("'ll")?"آیندهٔ ساده (will + فعل ساده)":e.includes("would")?"شرطی / آینده در گذشته (would + فعل ساده)":e.includes("had")&&(l||n)?"گذشتهٔ کامل (had + قسمت سوم)":(e.includes("have")||e.includes("has"))&&(l||n)?"حال کامل (have/has + قسمت سوم)":(e.includes("was")||e.includes("were"))&&t?"گذشتهٔ استمراری (was/were + ing)":(e.includes("am")||e.includes("is")||e.includes("are"))&&t?"حال استمراری (am/is/are + ing)":e.includes("did")?"گذشتهٔ ساده با did (سوال یا منفی)":e.includes("was")||e.includes("were")?"گذشتهٔ ساده (فعل to be)":e.includes("am")||e.includes("is")||e.includes("are")?"حال ساده (فعل to be)":e.includes("do")||e.includes("does")?"حال ساده با do/does (سوال یا منفی)":n?"گذشتهٔ ساده (فعل + ed)":e.some(e=>/s$/.test(e)&&e.length>3&&"is"!==e&&"was"!==e)?"حال ساده (سوم شخص مفرد با s)":"حال ساده یا امر"}(r),$=i.split(/\s+/).filter(Boolean).length,p=`🔬 \xab${i}\xbb
📏 ${(0,l.f)($)} کلمه • نوع: ${f} • زمان حدسی: ${b}

🧩 کلمه‌به‌کلمه:
${s.join("\n")||"—"}${o.length?`
❓ ناشناس: ${o.join("، ")}`:""}${h.length?`

🔎 نشانه‌های گرامری:
${h.map(e=>`• ${e}`).join("\n")}`:""}`,u={href:"/sentence-builders",label:"الگوهای جمله‌سازی 🏗️"};return{text:`${p}

💡 حالا همین جمله را با فاعل خودت بازنویسی کن (مثلاً I / My friend) و بلند بگو.`,speakEn:i,link:u,chips:["مثال بده 📚","🗣️ جمله بساز","🏗️ ساختار جمله"],ctx:{kind:"topic",label:`ساختار ${i}`,summary:p,examples:[i],tip:"همان الگو را با فاعل خودت (I / My friend) بازنویسی کن.",speakEn:i,link:u}}}(e)??function(e,t){if(/آزمون آزمایشی|آزمون سطح.?بندی|mock exam/i.test(e)){let e=t.cefr??"A1",n=es.j.some(t=>t.id===e)?e:"A1";return{text:`📋 آزمون آزمایشی ۲۰ سوالی (واژگان، گرامر، درک مطلب) در شش سطح A1–C2 آمده است.
🎯 با سطح ثبت‌شدهٔ تو (${n}) شروع کن؛ نمرهٔ بالای ۶۰٪ یعنی آمادهٔ گام بعدی هستی.
💡 پیشنهاد: هر دو هفته یک بار امتحان بده تا پیشرفتت را ببینی.`,link:{href:"/mock-exam",label:"شروع آزمون آزمایشی 📋"},chips:["🎯 تعیین سطح","🧭 من کجای مسیرم؟","📅 مرور امروز"],ctx:null}}if(/(?:تمرین|آموزش) صحبت|تشخیص گفتار|بلند بگم|تلفظم را بسنج/i.test(e))return{text:`🎤 در صفحهٔ صحبت، ${(0,l.f)(n.f.speakingSentences)} جمله از کتاب‌ها و واژه‌نامه آماده است:
۱) جمله را گوش بده و بلند تکرار کن.
۲) میکروفون را روشن کن و همان جمله را بگو.
۳) کلمه‌به‌کلمه می‌بینی کجا درست، کجا اشتباه یا جاافتاده است.
💡 اگر میکروفون در دسترس نباشد، همان جمله‌ها را در صفحهٔ دیکته تمرین کن.`,link:{href:"/speaking",label:"رفتن به تمرین صحبت 🎤"},chips:["🎧 دیکته","🔊 تلفظ","📅 مرور امروز"],ctx:null};if(!eH.test(e))return null;let i=0;try{let e=JSON.parse(localStorage.getItem("lf_core_known")||"[]");Array.isArray(e)&&(i=e.length)}catch{}let r=Object.keys(t.done??{}).length,s=Math.floor(Date.now()/864e5),o=I.u.length?I.u[s%I.u.length]:null,h=[`🚀 نقشهٔ \xabاز صفر تا صد\xbb مخصوص تو:`,`📊 وضعیت فعلی: ${(0,l.f)(i)} از ${(0,l.f)(a.I.length)} واژهٔ طلایی بلدی • ${(0,l.f)(r)} از ${(0,l.f)(n.f.lessons)} درس خوانده‌ای• سطح: ${t.cefr||"تعیین‌نشده"}`,"",`🟢 ایستگاه ۱ (هفتهٔ ۱–۲) • الفبا، صداها و ۱۰۰ واژهٔ پایه`,"• روزانه ۱۰ واژه از باند ۱ «واژه‌های طلایی» + فونیکس و تلفظ.","• هدف: بتوانی خودت را معرفی کنی، بپرسی و جواب ساده بدهی.","",`🔵 ایستگاه ۲ (هفتهٔ ۳–۸) • زندگی روزمره و جمله‌سازی`,"• باند ۲ و ۳ واژه‌ها + درس‌های A1/A2 + دیکته و ترجمه.","• هدف: برنامهٔ روز، خرید، رستوران و مکالمهٔ کوتاه بدون ترجمهٔ ذهنی.","",`🟣 ایستگاه ۳ (ماه ۳–۶) • گرامر، شنیدن و صحبت`,"• ۱۲ زمان، الگوی جمله، درک مطلب شنیداری و تمرین صحبت با میکروفون.","• هدف: روایت گذشته، توضیح نظر و شرکت در جلسهٔ ساده.","",`🟠 ایستگاه ۴ (ماه ۷ به بعد) • روانی و حرفه‌ای شدن`,"• آزمون آزمایشی CEFR تا C2، باند ۴ واژه‌های قدرت، تصحیح‌گر نوشته و متن‌های B2–C2.","• هدف: نوشتن ایمیل، بحث دربارهٔ موضوعات روز و آمادگی آزمون.","","⏱️ فرمول روزانهٔ ۱۵ دقیقه: ۵ واژهٔ تازه + ۵ دقیقه گوش دادن + ۱ جملهٔ نوشته‌شده + تیک مأموریت روزانه."];return o&&h.push(`
💡 نکتهٔ امروز (${o.cat}): ${o.t} — ${o.d}`),{text:h.join("\n"),link:{href:"/core-words",label:"شروع با واژه‌های طلایی 💎"},chips:["🎯 تعیین سطح","🗓️ مأموریت روزانه","📋 آزمون آزمایشی"],ctx:null}}(e,t)??function(e,t){if(!eT.test(e))return null;let a=Object.keys(t.done??{}).length,i=n.f.lessons?Math.round(a/n.f.lessons*100):0,r=(0,v.C)(t.done??{},t.cefr),s=t.cefr||"هنوز تعیین نشده",o=[`۱) همین حالا درس \xab${r.titleFa}\xbb از \xab${r.bookFa}\xbb را باز کن و ۱۰ دقیقه تدریس قدم‌به‌قدم را ببین.`,a<5?"۲) پنج واژهٔ درس را با فلش‌کارت حفظ کن و هر کدام را سه بار بلند بگو.":"۲) واژه‌های درس امروز را با فلش‌کارت مرور کن و جمله‌ای با هر کدام بساز.","۳) آخر شب پنج سوال از همان درس بده تا در حافظه‌ات قفل شود."];return{text:`🧭 موقعیت تو در مسیر:
🎯 سطح: ${s} • ✅ ${(0,l.f)(a)} درس از ${(0,l.f)(n.f.lessons)} (${(0,l.f)(i)}٪)
📚 قدم بعدی: \xab${r.titleFa}\xbb — ${r.bookFa}${r.review?" (مرور)":""}
${o.join("\n")}${!t.cefr&&0===a?"\n\n💡 اگر سطحت را نمی‌دانی، اول ۳ دقیقه تعیین سطح بده تا مسیر دقیقاً از ایستگاه خودت شروع شود.":""}`,link:{href:`/learn/${100*r.level+r.pos}`,label:`رفتن به درس \xab${r.titleFa}\xbb 📖`},chips:["🎯 تعیین سطح","📅 برنامه امروز","از من آزمون بگیر 📝"],ctx:null}}(e,t)}(et,t);if(eh&&!(/پیدا نکردم/.test(eh.text)&&/بگم|بگویم|چی.?می.?شه|چی بگم/.test(et)))return eh;if((!eh||/پیدا نکردم/.test(eh.text))&&/بگم|بگویم|بگیم|بگه|چی.?می.?شه|چی بگم|انگلیسی/.test(et)){let e=function(e){let t=[...M.H,...W.K],n=e.replace(/[\u0600-\u06FF\u200c]+/g,e=>e).replace(/(?:چطور|چگونه|چجوری|چه جوری|چطوری)\s*(?:بگم|بگویم|بگیم|بگه|می.?شه|بگو)?/g," ").replace(/به\s*انگلیسی/g," ").replace(/[؟?]/g," ").trim();for(let[t,n]of e7)if(t.test(e)){let t=e.replace(/(?:چطور|چگونه|چجوری|چه جوری|چطوری)\s*(?:بگم|بگویم|بگیم|بگه|بگو|بنویسم)?/g," ").replace(/(?:به|در)\s*انگلیسی(?:ش|اش)?/g," ").replace(/چی\s*(?:می.?شه|می‌شه|ه|ست)|چطوره?/g," ").replace(/(?:ترجمه|معنی|یعنی)\s*(?:کن|کنید|کنم)?/g," ").replace(/[؟?!.,،;:«»"']/g," ").replace(/\s+/g," ").trim()||e.trim();return{text:`🗣️ برای \xab${t}\xbb این جمله‌ها را بگو:
${n}

💡 لحن مؤدبانه: با Could you… / Would you mind… درخواستت نرم‌تر می‌شود.`,speakEn:n.split("/")[0].trim(),link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]}}let l=n.split(/\s+/).filter(e=>e.length>1),a=null,i=0;for(let e of t){let t=0;for(let n of l)e.fa.includes(n)&&(t+=n.length);t>i&&(i=t,a=e)}if(a&&i>=3)return{text:`🗣️ برای این معنی این جمله را به کار ببر:
${a.emoji} ${a.en}
${a.fa}

📂 دسته: ${a.cat}`,speakEn:a.en,link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]};let r=(0,v.d)(e);return r?{text:`🗣️ کلمهٔ \xab${r.fa}\xbb = ${r.en} ${r.emoji??""}
مثال: ${r.exEn}
${r.exFa}

برای جملهٔ کامل‌تر، صفحهٔ جمله‌های کاربردی را ببین یا بگو \xabچطور بگم …\xbb.`,speakEn:r.en,link:{href:e1(r).href,label:e1(r).label},chips:["🗣️ جمله‌های کاربردی","📖 دیکشنری تصویری","از من آزمون بگیر 📝"]}:null}(et);if(e)return eY(e,en)}if(eh)return eh;if(/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(et))return eY({text:`👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,link:{href:"/parents",label:"راهنمای کامل والدین 👪"},chips:["👶 نکته‌های کودکان","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},en);if(/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(et))return eY({text:`🗣️ کتابچهٔ جمله‌های کاربردی: ${M.H.length+W.K.length} جملهٔ ضروری در ${M.Y.length+W.e.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},en);if(/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(et)&&!/والدین|والد|کودک|بچه|فرزند/.test(et)){let e,t=A.j.reduce((e,t)=>e+t.lines.length,0),a=0;return S.SEED_BOOKS.forEach(e=>e.units.forEach(e=>{a+=e.questions.length})),eY({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${(e=z.r.length,S.SEED_BOOKS.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length})),e)} واژه)
📚 ${e3()} درس و داستان • ${a} تست
🧠 گرامر: ${e3()} درس کتاب + ${F.q.length} برگهٔ تکمیلی + ${q.V.length} زمان با فرمول و مثال
🧩 ${L.x.length} فعل عبارتی + ${O.J.length} اصطلاح • 🔀 ${n.f.confusingPairs} جفت کلمهٔ گیج‌کننده
🚫 ${Z.g.length} اشتباه رایج • 📕 ${_.B.length} فعل بی‌قاعده
🧱 ${D.T.length} هم‌نشینی • 📍 ${K.W.length} حرف اضافه • 🔗 ${N.o.length} کلمهٔ ربط • 🧩 ${J.v.length} الگوی فعل
🏗️ ${R.z.length} الگوی جمله • 🧬 ${U.D.length} پیشوند/پسوند/ریشه
🔤 ${Q.y.length} قاعدهٔ املا • 🎧 ${G.m.length} جفت صدا • ✉️ ${P.q.length} قالب نوشتاری • 📖 ${V.I.length} متن خواندنی (${n.f.readingQuestions} سؤال)
🗣️ ${M.H.length+W.K.length} جملهٔ کاربردی • ${t} جملهٔ موقعیتی در ${A.j.length} موقعیت
✍️ ${B.i.length} موضوع نوشتن • 💡 ${I.u.length} نکتهٔ یکتای یادگیری در ${I.t.length} دسته
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه
🗣️ \xabچطور بگم …؟\xbb: ترجمهٔ فارسی ← انگلیسی با جست‌وجو در ${n.f.translateSentences} جملهٔ آماده
🔬 کالبدشکافی جمله: معنی کلمه‌به‌کلمه + نوع جمله + زمان حدسی
🧭 \xabمن کجای مسیرم؟\xbb: موقعیت دقیق تو + قدم بعدی + سه کار مشخص
🪄 \xabاین متن را تصحیح کن: …\xbb: ${(0,l.f)(s.f)} قاعده برای گرامر، حرف اضافه، املا و نقطه‌گذاری + نسخهٔ درست
📅 \xabمرور امروز\xbb: کارت‌های سررسیده + ضعیف‌ترین مهارت + برنامهٔ ۱۰ دقیقه‌ای
🚀 \xabاز صفر شروع کن\xbb: نقشهٔ ۴ ایستگاهه از الفبا تا روانی + وضعیت فعلی تو
💎 ${(0,l.f)(n.f.coreWords)} واژهٔ طلایی در ۶ باند • 🎤 صحبت با تشخیص گفتار (${(0,l.f)(n.f.speakingSentences)} جمله) • 🎧 درک مطلب شنیداری • 📋 آزمون آزمایشی ${(0,l.f)(n.f.examLevels)} سطحی CEFR

📱 راهنمای سریع اپ: \xabاز صفر شروع کن\xbb → beginner • \xabمسیر صفر تا صد\xbb → journey • \xabبرنامه امروز\xbb → برنامهٔ روز • \xabاز من آزمون بگیر\xbb → آزمون • \xabتدریس قدم‌به‌قدم\xbb → درس تعاملی • \xabنقش‌بازی\xbb → تمرین مکالمه

فقط بپرس! مثلاً: \xabمعنی get over\xbb، \xabفرق affect و effect\xbb، \xabحال کامل استمراری\xbb، \xabگذشتهٔ go\xbb، \xabترکیب‌های make\xbb، \xabحرف اضافهٔ depend\xbb، \xabفرق however و but\xbb، \xabبعد از enjoy چی میاد؟\xbb، \xabشرطی نوع سوم\xbb، \xabپسوند -ness\xbb، \xabاملای because\xbb، \xabفرق v و w\xbb، \xabقالب ایمیل رسمی\xbb، \xabمتن A2 بخوان\xbb، \xabبرنامه ۲۰ دقیقه برای مکالمه\xbb، \xabقبض آب را چطور بگم؟\xbb، \xabاین جمله را تحلیل کن: I have a red car.\xbb، \xabمن کجای مسیرم؟\xbb، \xabاین متن را تصحیح کن: I am agree with you.\xbb، \xabمرور امروز\xbb، \xabاز صفر شروع کن\xbb، \xabآزمون آزمایشی\xbb، \xabگزارش پیشرفتم\xbb، \xabچرا اشتباه کردم: I have 20 years old.\xbb، \xabبرنامه هفتگی ۳۰ دقیقه بساز\xbb، \xabاین جمله را حرفه‌ای‌تر کن: I want to talk to you.\xbb، \xabیک واژه پیشرفته یادم بده\xbb، \xabدفتر اشتباهاتم را مرور کن\xbb، \xabمجهول‌سازی تمرین کن\xbb، \xabچالش واژهٔ امروز\xbb، \xabتکیهٔ education\xbb، \xabعذرخواهی مؤدبانه\xbb، \xabsmall talk\xbb، \xabفرق however و but\xbb`,link:{href:"/journey",label:"مسیر کامل صفر تا صد 🧭"},chips:["🧩 فعل عبارتی","🔀 فرق کلمات","🕰️ ۱۲ زمان","💡 یه نکته بگو"]},en)}if(/\b(?:in|on|at)\b.*\b(?:in|on|at)\b/i.test(et)&&/فرق|تفاوت|زمان|مکان|difference/i.test(et)||/^in[\s,،/]+on[\s,،/]+at/i.test(et.trim()))return eY({text:`📍 قاعدهٔ سریع in / on / at:

🕰️ زمان:
• in — ماه، فصل، سال، بخش بزرگِ روز (in July, in 2024, in the morning)
• on — روز، تاریخ، مناسبتِ دارای day (on Monday, on June 5, on my birthday)
• at — ساعت دقیق، شب، تعطیلات بدون day (at 7:30, at night, at Christmas)

📍 مکان:
• in — داخل فضای بسته، شهر و کشور (in the room, in Tehran)
• on — روی سطح یا خیابان (on the table, on Main Street)
• at — نقطهٔ دقیق (at the door, at the bus stop)

💡 \xabصبحِ دوشنبه\xbb می‌شود on Monday morning، چون day مشخص است.`,speakEn:"in July, on Monday, at 7:30",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},en);let ew=(0,R.o)(et);if(ew){let e;return e={kind:"topic",label:`ساختار جمله: ${ew.fa}`,summary:`🏗️ ${ew.fa}
فرمول: ${ew.formula}`,examples:[`${ew.exEn}
${ew.exFa}`],tip:ew.tip,speakEn:ew.exEn,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}},e2({text:`🏗️ ${ew.fa} (${ew.level}) — ${ew.cat}
فرمول: ${ew.formula}

✅ ${ew.exEn}
${ew.exFa}${ew.wrongEn?`
❌ ${ew.wrongEn}`:""}

💡 ${ew.tip}`,speakEn:ew.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/ساختار جمله|ترتیب کلمات|الگوی جمله|جمله.?سازی|sentence (?:structure|pattern)|word order/i.test(et)){let e=R.b.map(e=>`${e} (${R.z.filter(t=>t.cat===e).length})`).join(" • "),t=e5(R.z,5);return eY({text:`🏗️ ${R.z.length} الگوی جمله از A1 تا C1:
${e}

چند نمونه:
${t.map(e=>`• ${e.fa}: ${e.exEn}`).join("\n")}

بپرس: \xabشرطی نوع سوم\xbb، \xabمجهول حال ساده\xbb، \xabترتیب چند صفت\xbb یا \xabسؤال غیرمستقیم\xbb.`,link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"},chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},{kind:"topic",label:"ساختار جمله",summary:`🏗️ ${R.z.length} الگوی جمله از A1 تا C1`,examples:R.z.slice(0,3).map(e=>`${e.exEn}
${e.exFa}`),link:{href:"/sentence-builders",label:"همهٔ الگوهای جمله 🏗️"}})}let ev=(0,U.c)(et);if(ev){let e;return e={kind:"topic",label:`${ev.kind} ${ev.en}`,summary:`🧬 ${ev.en} (${ev.kind}) = ${ev.fa}
${ev.base} + ${ev.en} → ${ev.derived} = ${ev.derivedFa}`,examples:[`${ev.exEn}
${ev.exFa}`],tip:ev.note,speakEn:ev.derived,link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"}},e2({text:`🧬 ${ev.en} (${ev.kind}) = ${ev.fa}
${ev.base} + ${ev.en} → ${ev.derived} = ${ev.derivedFa}

${ev.exEn}
${ev.exFa}${ev.note?`

💡 ${ev.note}`:""}`,speakEn:ev.derived,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/پیشوند|پسوند|ریشه.?شناسی|ساخت واژه|word formation|prefix|suffix|affix/i.test(et)){let e=U.x.filter(e=>"همه"!==e).map(e=>`${e} (${U.D.filter(t=>t.kind===e).length})`).join(" • "),t=e5(U.D,6);return eY({text:`🧬 ${U.D.length} پیشوند، پسوند و ریشه:
${e}

چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa} (${e.base} → ${e.derived})`).join("\n")}

بپرس: \xabمعنی un-\xbb، \xabپسوند -ness\xbb یا \xabریشهٔ port\xbb.`,link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"},chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},{kind:"topic",label:"ساخت واژه",summary:`🧬 ${U.D.length} پیشوند، پسوند و ریشه`,examples:U.D.slice(0,3).map(e=>`${e.en} = ${e.fa} (${e.base} → ${e.derived})`),link:{href:"/word-formation",label:"همهٔ پیشوندها و ریشه‌ها 🧬"}})}let eI=/(?:^|[\s،«»])امل(?:ای|ا|ی|\s|$)|هجی|چگونه نوشته|چطوری نوشته|نوشته می.?شود|غلط املای|اشتباه املای|درست نوشتن|جمع اسم|انگلیسی.*آمریکایی|بریتانیایی.*آمریکایی|spelling|correct spelling/i.test(et),e8=Q.y.find(e=>e.wrong&&e.wrong.length>=6&&RegExp(`(^|[^a-z])${e.wrong.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}([^a-z]|$)`,"i").test(et)),tn=/^(?:جمع|plural)\s+[a-z]+/i.test(et.trim())?Q.y.find(e=>e.head===(/y\b/i.test(et)?"y → ies":/[xschz]\b/i.test(et)?"plural +es":/f\b/i.test(et)?"f / fe → ves":"plural +s")):void 0,tl=Q.y.find(e=>"انگلیسی / آمریکایی"===e.kind&&(et.toLowerCase().includes(e.head.toLowerCase())||et.toLowerCase().includes(e.right.toLowerCase())&&et.toLowerCase().includes(e.wrong.toLowerCase()))),ta=tn??tl??(eI?(0,Q.o)(et):e8);if(ta){let e;return e={kind:"topic",label:`املای ${ta.right}`,summary:`🔤 ${ta.right} (درست) ❌ ${ta.wrong}
${ta.fa}: ${ta.rule}`,examples:[ta.exEn],tip:ta.tip,speakEn:ta.exEn,link:{href:"/spelling",label:"همهٔ قواعد املا 🔤"}},e2({text:`🔤 ${ta.head} — ${ta.fa}
✅ درست: ${ta.right}
❌ غلط رایج: ${ta.wrong}

${ta.rule}

${ta.exEn}
${ta.exFa}${ta.tip?`

💡 ${ta.tip}`:""}`,speakEn:ta.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(eI){let e=e5(Q.y,6);return eY({text:`🔤 ${Q.y.length} قاعده و واژهٔ املایی در ${Q.d.length} دسته (${Q.d.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.right} ❌ ${e.wrong} — ${e.fa}`).join("\n")}

بپرس: \xabاملای because\xbb، \xabجمع city\xbb، \xabپسوند -able\xbb یا \xabcolour یا color\xbb.`,link:{href:"/spelling",label:"همهٔ قواعد املا 🔤"},chips:["🔤 املا","آزمون املا 📝","🎧 تلفظ مشابه"]},en)}let ti=/تلفظ|فرق|تفاوت|چطوری.*(?:بگم|تلفظ)|چگونه.*(?:بگم|تلفظ)|جفت صدا|minimal pair|pronounce/i.test(et)?(0,G.s)(et):void 0;if(ti){let e;return e={kind:"topic",label:`تلفظ ${ti.a} در برابر ${ti.b}`,summary:`🎧 ${ti.a} در برابر ${ti.b} — ${ti.title}
👄 ${ti.mouth}`,examples:ti.pairs.map(e=>`${e.a} = ${e.aFa}  ↔  ${e.b} = ${e.bFa}`),tip:ti.l1Tip,speakEn:ti.pairs[0]?.a,link:{href:"/minimal-pairs",label:"همهٔ حداقل جفت‌ها 🎧"}},e2({text:`🎧 ${ti.a} در برابر ${ti.b} — ${ti.title}
👄 ${ti.mouth}

${ti.pairs.map(e=>`• ${e.a} (${e.aFa})  ↔  ${e.b} (${e.bFa})`).join("\n")}

⚠️ ${ti.l1Tip}

${ti.sentence}
${ti.sentenceFa}`,speakEn:`${ti.pairs[0]?.a}, ${ti.pairs[0]?.b}`,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/حداقل جفت|جفت.?های? صدا|صداهای? مشابه|تلفظ فارسی.?زبان/i.test(et)){let e=e5(G.m,4);return eY({text:`🎧 ${G.m.length} جفت صدای پراشتباه برای فارسی‌زبانان:
${e.map(e=>`• ${e.a} / ${e.b} — ${e.title}`).join("\n")}

بپرس: \xabفرق v و w\xbb، \xabتلفظ th\xbb، \xabفرق ship و sheep\xbb یا \xabتلفظ p و b\xbb.`,link:{href:"/minimal-pairs",label:"همهٔ حداقل جفت‌ها 🎧"},chips:["🎧 تلفظ مشابه","آزمون تلفظ 📝","🔤 املا"]},en)}let tr=/قالب|الگوی نوشت|الگوی ایمیل|چطور.*(?:ایمیل|نامه|انشا|پاراگراف|رزومه).*نویس|چگونه.*(?:ایمیل|نامه|انشا|رزومه).*نویس|نوشتن (?:ایمیل|نامه|انشا|رزومه|خلاصه)|آیلتس.*(?:انشا|task|نوشت)|انشا.*آیلتس|cover letter|writing template|\bcv\b|رزومه/i.test(et),ts=tr?(0,P.t)(et):void 0;if(ts){let e;return e={kind:"topic",label:`الگوی نوشتاری ${ts.fa}`,summary:`✉️ ${ts.fa} (${ts.title}) — ${ts.when}`,examples:ts.phrases.slice(0,4),tip:ts.checklist[0],speakEn:ts.phrases[0],link:{href:"/writing-templates",label:"همهٔ الگوهای نوشتاری ✉️"}},e2({text:`✉️ ${ts.fa} — ${ts.title} (${ts.level})
🕰️ ${ts.when}

🧱 مراحل:
${ts.structure.map((e,t)=>`${t+1}) ${e}`).join("\n")}

📝 قالب:
${ts.template}

🔑 عبارت‌های کلیدی:
${ts.phrases.slice(0,5).map(e=>`• ${e}`).join("\n")}

✅ ${ts.checklist.join(" | ")}`,speakEn:ts.phrases[0],link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(tr){let e=e5(P.q,6);return eY({text:`✉️ ${P.q.length} قالب آماده در ${P.W.length} دسته (${P.W.join("، ")}):
${e.map(e=>`• ${e.fa} (${e.level}) — ${e.title}`).join("\n")}

بپرس: \xabقالب ایمیل رسمی\xbb، \xabانشای آیلتس opinion\xbb، \xabقالب رزومه\xbb یا \xabچطور نامهٔ شکایت بنویسم؟\xbb.`,link:{href:"/writing-templates",label:"همهٔ الگوهای نوشتاری ✉️"},chips:["✉️ الگوی نوشتاری","آزمون نوشتار 📝","✍️ تصحیح جمله"]},en)}if(/متن|خواندن.*متن|درک مطلب|یک داستان.*سطح|reading passage/i.test(et)){let e=V.c.find(e=>RegExp(`\\b${e}\\b`,"i").test(et)),t=(0,V.J)(et),n=t??e5(V.I.filter(t=>!e||t.level===e),1)[0];if(n&&(t||/بخوان|بده|درجه|سطح|درک مطلب|خواندن|reading/i.test(et)))return function(e,t=!1){let n={kind:"topic",label:`متن ${e.titleFa}`,summary:`📖 ${e.titleFa} (${e.level}): ${e.text.slice(0,220)}…`,examples:e.gloss.map(e=>`${e.en} = ${e.fa}`),tip:e.titleFa,speakEn:e.text,link:{href:"/reading",label:"همهٔ متن‌های خواندنی 📖"}};return e2({text:`📖 ${e.titleFa} (${e.level} • ${e.topic})
${e.title}

${e.text}

🇮🇷 ترجمه:
${e.textFa}

📕 واژه‌های کلیدی:
${e.gloss.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}`,speakEn:e.text,link:n.link,startQuiz:t?e.questions.map(t=>({...t,bookFa:"درک مطلب 📖",unitFa:`${e.level} • ${e.titleFa}`,level:0,pos:0})):void 0,chips:["آزمون درک مطلب 📝","ساده‌تر بگو ✨","مثال بده 📚"]},n)}(n,/سؤال|آزمون|تست/.test(et))}if(/جمله.{0,4}ساز.*(?:با|برای|درباره)|با.*(?:کلمه|واژه|ترکیب|فعل).*جمله/i.test(et)){let e=function(e){let t=e.toLowerCase().replace(/.*(?:با|برای|درباره)\s+/,"").replace(/[؟?!.]/g,"").trim();if(t.length<2)return null;let n=D.T.filter(e=>e.en.toLowerCase().includes(t)||e.fa.includes(t)),l=L.x.filter(e=>e.en.toLowerCase().includes(t)||e.fa.includes(t)),a=N.o.filter(e=>e.word.toLowerCase()===t||e.fa.includes(t)),i=[...n.slice(0,2).map(e=>`🧱 ${e.en} = ${e.fa}
${e.exEn}
${e.exFa}`),...l.slice(0,2).map(e=>`🧩 ${e.en} = ${e.fa}
${e.exEn}`),...a.slice(0,1).map(e=>`🔗 ${e.word} = ${e.fa}
${e.exEn}
${e.exFa}`)];return i.length?eY({text:`✍️ جمله‌هایی با \xab${t}\xbb:

${i.join("\n\n")}

یکی را انتخاب کن، با فاعلِ خودت دوباره بساز! 💪`,speakEn:i[0].split("\n")[1]??t,link:{href:"/sentence-builders",label:"الگوهای جمله 🏗️"},chips:["تمرین جمله‌سازی","🏗️ ساختار جمله","آزمونش بگیر 📝"]},null):null}(et);if(e)return e}if(/^(?:ادامه بده|درس بعدی|بعدی|مرور کن|یه درس بده)$/i.test(et)){let e=(0,v.C)(t.done??{},t.cefr);return eY({text:`📚 ${/مرور/.test(et)?"مرورِ امروز":"قدم بعدی تو"}: درس \xab${e.titleFa}\xbb از ${e.bookFa}${e.review?" (مرور)":""}.

پس از خواندن، بگو \xabتدریس قدم‌به‌قدم\xbb تا با هم تمرین کنیم یا \xabاز من آزمون بگیر 📝\xbb تا بسنجیم.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.titleFa}\xbb 📖`},chips:["تدریس قدم‌به‌قدم","از من آزمون بگیر 📝","💡 یه نکته بگو"]},en)}let to=/فرق|تفاوت|difference/i.test(et),th=(0,T.K)(et);if(th)return eY({text:`🔀 ${th.a.w} یا ${th.b.w}؟

• ${th.a.w} = ${th.a.fa}
  ${th.a.exEn}
  ${th.a.exFa}
• ${th.b.w} = ${th.b.fa}
  ${th.b.exEn}
  ${th.b.exFa}

💡 ${th.tip}`,speakEn:th.a.exEn,link:{href:"/confusing-words",label:"همهٔ کلمات گیج‌کننده 🔀"},chips:["🔀 فرق کلمات","از من آزمون بگیر 📝","🚫 اشتباه رایج"]},en);if(to){let e=(0,q.Q)(et);if(e.length>=2){let t=e.map(e=>`${e.emoji} ${e.fa} (${e.en}):
  فرمول: ${e.formula.pos}
  کاربرد: ${e.use[0]}
  کلیدواژه: ${e.keys.slice(0,3).join(" • ")}
  مثال: ${e.examples[0].en}`).join("\n");return eY({text:`⚖️ فرق این دو زمان:
${t}

💡 ساده‌ترین راه تشخیص: به کلیدواژه‌ها و \xabنتیجه یا مدت\xbb نگاه کن.`,speakEn:e[0].examples[0].en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},en)}let t=(0,_.I)(et);if(t){let e=[...new Set([t.b,...t.p.split("/"),...t.pp.split("/")])],n=et.toLowerCase();if(e.filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(n)).length>=2)return eY({text:`📕 ${t.b} – ${t.p} – ${t.pp} (${t.fa})

• شکل اول (${t.b}) برای حال ساده: I ${t.b}…
• شکل دوم (${t.p}) برای گذشتهٔ ساده: I ${t.p}…
• شکل سوم (${t.pp}) برای حال کامل و مجهول: I have ${t.pp}…`,speakEn:`${t.b}. ${t.p}. ${t.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},en)}let n=(et.toLowerCase().match(/[a-z]+/g)??[]).filter(e=>e.length>1);if(n.length>=2){let e=Z.g.filter(e=>{let t=`${e.wrong} ${e.right} ${e.fa} ${e.tip}`;return n.every(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`).test(t.toLowerCase()))}).slice(0,2);if(e.length)return eY({text:`⚖️ ${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}
💡 ${e.tip}`).join("\n\n")}`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["🚫 اشتباه رایج","🔀 فرق کلمات","از من آزمون بگیر 📝"]},en)}let l=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return[];let n=[];for(let e of L.x)RegExp(`(^| )${e.en}( |$)`).test(t)&&n.push(e);for(let e of O.J)"فعل عبارتی"===e.kind&&RegExp(`(^| )${e.en.toLowerCase()}( |$)`).test(t)&&n.push({en:e.en,fa:e.fa,exEn:e.exEn,exFa:e.exFa,level:e.level});return n}(et);if(l.length>=2){let e=l.slice(0,3).map(e=>`• ${e.en} = ${e.fa}
  ${e.exEn}
  ${e.exFa}`).join("\n");return eY({text:`⚖️ فرق این فعل‌های عبارتی:
${e}`,speakEn:l[0].exEn,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},en)}if(1===l.length)return e4(l[0],en)}else{let e=(0,L.m)(et);if(e)return e4(e,en);if(/فعل.?های? عبارتی|افعال عبارتی|phrasal|فعل عبارتی/i.test(et)){let e=(0,L.H)(et);if(e){let t=L.x.filter(t=>t.base===e.base),l=t.slice(0,8);return eY({text:`🧩 فعل‌های عبارتی با \xab${e.base}\xbb (${t.length} مورد):
${l.map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}

در کل ${n.f.phrasalVerbs} فعل عبارتی داری (شامل ${n.f.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها).`,link:{href:"/phrasal-verbs",label:"همهٔ فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","🔀 فرق کلمات"]},en)}let t=e5(L.x,5);return eY({text:`🧩 ${L.x.length} فعل عبارتی پرکاربرد (به‌علاوهٔ ${n.f.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

مثلاً بپرس: \xabمعنی get over چیه؟\xbb یا \xabفعل‌های عبارتی با take\xbb.`,link:{href:"/phrasal-verbs",label:"باز کردن فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},en)}if(/معنی|یعنی|چیه|چیست|ترجمه|what does|mean/i.test(et)){let e=function(e){let t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();if(!t)return;let n=O.J.find(e=>"فعل عبارتی"===e.kind&&t.includes(e.en.toLowerCase()));return n?{en:n.en,fa:n.fa,literal:n.literal,exEn:n.exEn,exFa:n.exFa,level:n.level}:void 0}(et);if(e)return eY({text:`🧩 ${e.en} = ${e.fa}${e.literal?`
${e.literal}`:""}

مثال: ${e.exEn}
${e.exFa}`,speakEn:e.en,link:{href:"/idioms",label:"اصطلاح‌ها و فعل‌های عبارتی 🧩"},chips:["🧩 فعل عبارتی","از من آزمون بگیر 📝","یه نکته بگو 💡"]},en)}if(/۱۲ زمان|12 زمان|زمان.?های? انگلیسی|چند زمان|tenses|زمان.?ها را/.test(et)){let e=q.V.map(e=>`${e.emoji} ${e.fa} (${e.level}) — ${e.formula.pos}`).join("\n");return eY({text:`🕰️ ${q.V.length} زمان انگلیسی با فرمول، مثال و اشتباه رایج:
${e}

با ۴ زمان اول ۸۰٪ مکالمهٔ روزمره را می‌زنی؛ بقیه را کم‌کم اضافه کن.`,link:{href:"/tenses",label:"دیدن ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","📕 افعال بی‌قاعده"]},en)}let t=(0,q.Y)(et);if(t){let e;return e=t.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n"),eY({text:`${t.emoji} ${t.fa} (${t.en}) — سطح ${t.level}
✅ مثبت: ${t.formula.pos}
❌ منفی: ${t.formula.neg}
❓ سؤال: ${t.formula.q}

🎯 کاربرد:
${t.use.map(e=>`• ${e}`).join("\n")}

🔑 کلیدواژه‌ها: ${t.keys.join(" • ")}

مثال‌ها:
${e}

🚫 اشتباه رایج: ${t.mistake}
💡 ${t.tip}`,speakEn:t.examples[0]?.en,link:{href:"/tenses",label:"همهٔ ۱۲ زمان 🕰️"},chips:["🕰️ ۱۲ زمان","از من آزمون بگیر 📝","یه نکته بگو 💡"]},en)}if(/(?:گذشتهٔ?|شکل (?:دوم|سوم)|قسمت (?:دوم|سوم)|صرف|past|v2|v3|بی.?قاعده|irregular)/i.test(et)){let e=(0,_.I)(et);if(e)return eY({text:`📕 ${e.b} – ${e.p} – ${e.pp}
معنی: ${e.fa}
الگو: ${e.pattern}

شکل دوم برای گذشتهٔ ساده (I ${e.p}…) و شکل سوم برای حال کامل و مجهول (I have ${e.pp}…) به کار می‌رود.`,speakEn:`${e.b}. ${e.p}. ${e.pp}.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},en);if(/بی.?قاعده|irregular/i.test(et)){let e=e5(_.B,4).map(e=>`• ${e.b} – ${e.p} – ${e.pp} (${e.fa})`).join("\n");return eY({text:`📕 ${_.B.length} فعل بی‌قاعده در ۴ الگو: AAA (هر سه یکی)، ABB (دوم و سوم یکی)، ABC (هر سه متفاوت) و ABA (اول و سوم یکی).
${e}

بپرس: \xabگذشتهٔ go چیه؟\xbb یا \xabشکل سوم eat\xbb.`,link:{href:"/irregular",label:"همهٔ افعال بی‌قاعده 📕"},chips:["📕 افعال بی‌قاعده","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},en)}}}let tf=(0,D.c)(et);if(tf){let e;return e={kind:"topic",label:`هم‌نشینی ${tf.en}`,summary:`🧱 ${tf.en} = ${tf.fa}`,examples:[`${tf.exEn}
${tf.exFa}`],tip:tf.note,speakEn:tf.en,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"}},e2({text:`🧱 ${tf.en} = ${tf.fa}
${tf.exEn}
${tf.exFa}${tf.note?`

💡 ${tf.note}`:""}`,speakEn:tf.en,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/هم.?نشین|ترکیب.?های?|ترکیب (?:کلمه|واژه)|collocation|کالوکیشن/i.test(et)){let e=(0,D._)(et);if(e){let t=D.T.filter(t=>t.verb===e.verb),n=D.C.find(t=>t.verb===e.verb);return eY({text:`🧱 هم‌نشینی‌های \xab${e.verb}\xbb (${t.length} مورد)${n?` — ${n.fa}`:""}:
${t.slice(0,8).map(e=>`• ${e.en} = ${e.fa} — ${e.exEn}`).join("\n")}${t.length>8?"\n… و بقیه در صفحهٔ کامل":""}

💡 ${n?.tip??""}`,link:{href:"/collocations",label:"همهٔ هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},en)}let t=e5(D.T,6);return eY({text:`🧱 ${D.T.length} هم‌نشینی پرکاربرد در ${D.C.length} فعل (make, do, take, have, get…) — چند نمونه:
${t.map(e=>`• ${e.en} = ${e.fa}`).join("\n")}

بپرس: \xabترکیب‌های make\xbb یا \xabمعنی make a mistake\xbb.`,link:{href:"/collocations",label:"باز کردن هم‌نشینی‌ها 🧱"},chips:["🧱 هم‌نشینی","از من آزمون بگیر 📝","📍 حرف اضافه"]},en)}if(/\b(?:since|for)\b.*\b(?:for|since)\b/i.test(et)&&/فرق|تفاوت|difference/i.test(et))return eY({text:`📍 فرق since و for:
• since = \xabازِ فلان وقت\xbb (نقطهٔ شروع): since 2020, since Monday, since I was a child
• for = \xabبه مدتِ…\xbb (طول مدت): for three years, for two hours, for a long time

✅ I have lived here for five years. / I have lived here since 2021.
❌ I have lived here since five years.

💡 امتحان سریع: اگر بتوانی بگویی \xabچقدر طول کشید؟\xbb → for؛ اگر \xabاز کی؟\xbb → since.`,speakEn:"for five years, since 2021",link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🕰️ ۱۲ زمان"]},en);let tb=(0,K.f)(et);if(tb){let e;return e={kind:"topic",label:`حرف اضافه ${tb.head}`,summary:`📍 ${tb.head} = ${tb.fa}`,examples:[tb.exEn],tip:tb.tip,speakEn:tb.exEn,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"}},e2({text:`📍 ${tb.head} = ${tb.fa}
${tb.exEn}
${tb.exFa}${tb.wrong?`

❌ ${tb.wrong}`:""}${tb.tip?`
💡 ${tb.tip}`:""}`,speakEn:tb.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/حرف اضافه|حروف اضافه|preposition|(?:فرق|تفاوت).*\b(?:in|on|at|since|for|by|until|during|while|ago)\b|\bin\b.*\bon\b.*\bat\b/i.test(et)){let e=/زمان|time/i.test(et)?"زمان":/مکان|place/i.test(et)?"مکان":null,t=["in","on","at","since","for","by","until","during","while","ago"].filter(e=>RegExp(`(^|[^a-z])${e}([^a-z]|$)`,"i").test(et.toLowerCase())),n=K.W;if(t.length){let e=K.W.filter(e=>t.some(t=>e.head.toLowerCase().startsWith(`${t} `)||e.head.toLowerCase()===t));e.length&&(n=e)}else e&&(n=K.W.filter(t=>t.cat===e));let l=e5(n,6);return eY({text:`📍 ${K.W.length} حرف اضافه در ${K.G.length} دسته (${K.G.join("، ")}).

چند نمونه:
${l.map(e=>`• ${e.head} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabحرف اضافهٔ depend\xbb یا \xabgood at\xbb یا \xabin on at\xbb.`,link:{href:"/prepositions",label:"همهٔ حرف اضافه‌ها 📍"},chips:["📍 حرف اضافه","از من آزمون بگیر 📝","🧱 هم‌نشینی"]},en)}/[\u0600-\u06FF]/.test(et);let t$=/بعد از|الگوی فعل|gerund|مصدر|to do|doing|ing\b|پس از/i.test(et),tp=t$?(0,J.s)(et):void 0;if(tp){let e,t;return e=J.M.find(e=>e.kind===tp.kind),t={kind:"topic",label:`الگوی فعل ${tp.verb}`,summary:`🧩 ${tp.verb} — ${tp.form} (${e?.label??""}) = ${tp.fa}`,examples:[`${tp.exEn}
${tp.exFa}`],tip:tp.note,speakEn:tp.exEn,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"}},e2({text:`🧩 ${tp.verb} — ${tp.form} (${e?.label??""})
${tp.fa}

✅ ${tp.exEn}
${tp.exFa}${tp.wrongEn?`
❌ ${tp.wrongEn}`:""}${tp.note?`

${"both-different"===tp.kind?"⚠️":"💡"} ${tp.note}`:""}`,speakEn:tp.exEn,link:t.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},t)}if(/الگوی فعل|verb pattern|gerund|افعال (?:با|بعد از) ing|فعل.?هایی که.*ing/i.test(et)){let e=J.M.map(e=>`${e.emoji} ${e.label} (${J.v.filter(t=>t.kind===e.kind).length}): ${e.desc}`).join("\n"),t=e5(J.v,5);return eY({text:`🧩 ${J.v.length} الگوی فعل:
${e}

چند نمونه:
${t.map(e=>`• ${e.verb} — ${e.form} (${e.fa})`).join("\n")}

بپرس: \xabبعد از enjoy چی میاد؟\xbb یا \xabفرق stop doing و stop to do\xbb.`,link:{href:"/verb-patterns",label:"همهٔ الگوهای فعل 🧩"},chips:["🧩 الگوی فعل","از من آزمون بگیر 📝","🔗 کلمهٔ ربط"]},en)}let tu=t$?[]:(0,N.Q)(et);if(tu.length>=2){let e=tu.slice(0,3).map(e=>`• ${e.word} = ${e.fa} (${e.register})
  ${e.exEn}
  ${e.exFa}${e.tip?`
  💡 ${e.tip}`:""}`).join("\n");return eY({text:`🔗 فرق این کلمه‌های ربط:
${e}`,speakEn:tu[0].exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},en)}if(1===tu.length){let e;return Y=tu[0],e={kind:"topic",label:`کلمهٔ ربط ${Y.word}`,summary:`🔗 ${Y.word} = ${Y.fa} (${Y.cat}، ${Y.register})`,examples:[`${Y.exEn}
${Y.exFa}`],tip:Y.tip,speakEn:Y.exEn,link:{href:"/linking-words",label:"همهٔ کلمه‌های ربط 🔗"}},e2({text:`🔗 ${Y.word} = ${Y.fa}
دسته: ${Y.cat} • کاربرد: ${Y.register}

${Y.exEn}
${Y.exFa}${Y.tip?`

💡 ${Y.tip}`:""}`,speakEn:Y.exEn,link:e.link,chips:["مثال بده 📚","ساده‌تر بگو ✨","آزمونش بگیر 📝"]},e)}if(/کلمه.?های? ربط|کلمات ربط|linking|connector|پیوند دهنده|حرف ربط|کلمهٔ ربط/i.test(et)){let e=e5(N.o,6);return eY({text:`🔗 ${N.o.length} کلمهٔ ربط در ${N.X.length} دسته (${N.X.join("، ")}).

چند نمونه:
${e.map(e=>`• ${e.word} = ${e.fa} — ${e.exEn}`).join("\n")}

بپرس: \xabفرق however و but\xbb یا \xabمعنی although\xbb.`,link:{href:"/linking-words",label:"باز کردن کلمه‌های ربط 🔗"},chips:["🔗 کلمهٔ ربط","از من آزمون بگیر 📝","✍️ تصحیح جمله"]},en)}if(/اشتباه|غلط/.test(et)&&/رایج|ایرانی|شایع|متداول|ما/.test(et)){let e=e5(Z.g,3);return eY({text:`🚫 ${Z.g.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:
${e.map(e=>`❌ ${e.wrong}
✅ ${e.right}
چرا؟ ${e.fa}`).join("\n\n")}`,link:{href:"/mistakes",label:`همهٔ ${Z.g.length} اشتباه 🚫`},chips:["🚫 اشتباه رایج","از من آزمون بگیر 📝","🔀 فرق کلمات"]},en)}if(/نقش.?بازی|role.?play|مکالمه کن|با من مکالمه|تمرین مکالمه|مکالمهٔ? واقعی/i.test(et)){let e=e5(A.j,1)[0];if(e){let t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return eY({text:`🎭 نقش‌بازی — موقعیت \xab${e.titleFa}\xbb
فرض کن من طرف مقابل هستم و تو باید انگلیسی جواب بدهی. با یکی از این جمله‌ها شروع کن:
${t}

جمله‌ات را انگلیسی بنویس تا تصحیح کنم ✍️`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`همهٔ جمله‌های \xab${e.titleFa}\xbb 🗣️`},chips:["🎭 نقش‌بازی","✍️ تصحیح جمله","🗣️ جمله‌های کاربردی"]},en)}}if(/وضعیت من|کارنامه|چقدر یاد گرفتم|پیشرفتم چطور|خلاصهٔ پیشرفت/.test(et)){let e=t.stats?.done??0,l=t.stats?.streak??0,a=t.name&&"زبان‌آموز"!==t.name?t.name:"دوست من",i=n.f.lessons?Math.round(e/n.f.lessons*100):0;return eY({text:`📊 کارنامهٔ ${a}:
✅ درس‌های تمام‌شده: ${e} از ${n.f.lessons} (${i}٪)
🔥 استریک: ${l} روز
🎯 سطح: ${t.cefr||"هنوز تعیین سطح نکرده‌ای"}
💡 پیشنهاد بعدی: ${e<n.f.lessons?"یک درس تازه را با «تدریس قدم‌به‌قدم» شروع کن.":"وقتش است یک آزمون جامع بدهی و مرور کنی."}`,link:{href:"/progress",label:"داشبورد پیشرفت 📊"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},en)}if(/نکته/.test(et)&&/(?:A1|A2|B1|B2|C1|C2|فونیکس|املا|سطح)/i.test(et)&&!/آزمون|تلفظ/.test(et)){let e=(et.match(/\b(A1|A2|B1|B2|C1|C2)\b/i)?.[1]??"").toUpperCase(),t="A1"===e?eU.S:"A2"===e?eU.g:"B1"===e?eU.Z:"B2"===e?eU.A:"C1"===e||"C2"===e?eU.W:eU.E,n=eQ.f.filter(e=>e.cat===t);if(n.length){let e=n[Math.floor(Math.random()*n.length)];return eY({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${n.length} نکته در این سطح`,link:{href:"/tips",label:`همهٔ ${I.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 من کجای مسیرم؟","📅 برنامه امروز"]},en)}}if(/نکته/.test(et)&&!/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(et)&&!/نکته.*آزمون|نکته.*گرامر/.test(et)){let e=(0,I.c)();return eY({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${I.u.length} نکتهٔ یکتا در ${I.t.length} دسته`,link:{href:"/tips",label:`همهٔ ${I.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 مسیر صفر تا صد","یه کلمه یادم بده 🎲"]},en)}if(/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(et)){let e=C.V.map(e=>`${e.emoji} ${e.cefr} (${e.titleFa}): ${e.hours} • ${e.words}`).join("\n");return eY({text:`🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${e}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,link:{href:"/journey",label:"دیدن مسیر کامل A1 تا C2 🧭"},chips:["📅 چالش ۳۰ روزه","📅 برنامه امروز","🎯 تعیین سطح"]},en)}if(/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(et)){let e=C.O.slice(0,3).map(e=>`• روز ${e.day}: ${e.title} — ${e.task}`).join("\n");return eY({text:`📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${e}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,link:{href:"/journey",label:"شروع چالش ۳۰ روزه 📅"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","یه کلمه یادم بده 🎲"]},en)}if(/(?:برنامه|پلن).*(?:دقیقه|ساعت|آیلتس|ایلتس|تافل|مکالمه|کاری|صفر|مبتدی|کودک|شخصی|هدف)|^(?:پلن|برنامه شخصی)/i.test(et)){let e,t,n,l,a,i,r,s,o,h;return e=et.replace(/[۰-۹]/g,e=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(e))),t=(e.match(/\d+/g)?.map(Number)??[]).find(e=>e>=5&&e<=240)??15,n=/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین.?المللی/i.test(et)?"exam":/مکالمه|صحبت|اسپیکینگ|روان/i.test(et)?"speaking":/کار|شغلی|ایمیل|بیزینس/i.test(et)?"work":/کودک|بچه|فرزند/i.test(et)?"kid":/صفر|مبتدی|از اول|A1/i.test(et)?"zero":"general",a=(l=e=>Math.max(2,Math.round(t*e/100)))(25),i=l(25),r=l(25),s=l(25),h=(o={zero:["🔤 الفبا و صداها + ۵ واژهٔ ساده","🃏 فلش‌کارت و تلفظ","📖 یک داستان ۴ جمله‌ای","🗣️ معرفی خودت بلند"],speaking:["🗣️ ۳ جمله دربارهٔ امروزت بلند","🎧 یک دیالوگ کوتاه و تکرار","💬 نقش‌بازی در یک موقعیت","🎙️ ضبط صدای خودت و گوش دادن"],exam:["📖 یک متن کوتاه با تایمر","📝 یک پاراگراف ۵ جمله‌ای","🎧 یک بخش شنیداری + مرور","📊 آزمون کوتاه و تحلیل غلط‌ها"],work:["✉️ یک ایمیل کوتاه","🧱 ۵ هم‌نشینی کاری","🗣️ تمرین معرفی در جلسه","📍 حرف اضافه‌های رایج ایمیل"],kid:["🎮 یک بازی واژه","🎵 یک آهنگ کوتاه","📖 یک داستان مصور","🗣️ تکرار ۳ جمله با عروسک"],general:["🃏 واژه و فلش‌کارت","🧠 یک الگوی گرامر","📖 داستان یا خواندن","🗣️ جمله‌سازی و آزمون"]})[n]??o.general,eY({text:`📅 پلن شخصی تو — هدف: ${{zero:"شروع از صفر",speaking:"روانی مکالمه",exam:"آمادگی آزمون بین‌المللی",work:"انگلیسی کاری",kid:"یادگیری کودک",general:"پیشرفت عمومی"}[n]} • ${t} دقیقه در روز
هر روز چهار تکهٔ ${a}، ${i}، ${r}، ${s} دقیقه‌ای:

۱) ${h[0]} (${a} د)
۲) ${h[1]} (${i} د)
۳) ${h[2]} (${r} د)
۴) ${h[3]} (${s} د)

🔁 شنبه تا پنجشنبه همین چرخه، جمعه فقط مرور و بازی. یک هفته دوام بیاور، بعد سطح را بالا ببر! 💪`,link:"exam"===n?{href:"/tips",label:"نکته‌های آزمون 🎓"}:{href:"/journey",label:"مسیر صفر تا صد 🧭"},chips:["📅 برنامه امروز","💡 یه نکته بگو","از من آزمون بگیر 📝"]},en)}let tc=(0,F.T)(et);if(tc){let e=tc.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return eY({text:`🧠 ${tc.titleFa} (${tc.titleEn}) — سطح ${tc.level}
فرمول: ${tc.formula}
${tc.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${tc.mistake}`,speakEn:tc.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]},en)}if(/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(et))return eY({text:`🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,link:{href:"/journey",label:"دیدن مسیر A1 تا C2 🧭"},chips:["🎯 تعیین سطح","💡 نکتهٔ آزمون","📖 تدریس قدم‌به‌قدم"]},en);if(/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(et))return eY({text:`💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,link:{href:"/situations",label:"جمله‌های موقعیتی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💡 نکتهٔ کاری","از من آزمون بگیر 📝"]},en);if(/لهجه|آمریکایی|بریتانیایی|american|british/.test(et))return eY({text:`🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","💡 یه نکته بگو"]},en);if(/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(et))return eY({text:`🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,link:{href:"/placement",label:"شروع تعیین سطح 🎯"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","از من آزمون بگیر 📝"]},en);if(/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(et)){let e=(0,v.C)(t.done??{},t.cefr);return eY({text:`📚 برای تو کتاب \xab${e.bookFa}\xbb و درس \xab${e.titleFa}\xbb را پیشنهاد می‌کنم${e.review?" (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)":""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["🎯 تعیین سطح","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},en)}if(/معنی|ترجمه|یعنی/.test(et)){let e=et.replace(/[\u0600-\u06FF]/g," ").trim();if((e.match(/[A-Za-z][A-Za-z'’-]*/g)??[]).length>=2){let t=function(e){let t=e.match(/[A-Za-z][A-Za-z'’-]*/g)??[],n=[],l=0;for(let e of t){let t=(0,v.d)(e);t?(l+=1,n.push(`• ${e} = ${t.fa} ${t.emoji}`)):n.push(`• ${e} = ❓ (در واژه‌نامه نبود)`)}return{lines:n,known:l,total:t.length}}(e);if(t.known>0)return eY({text:`🌐 ترجمهٔ کلمه‌به‌کلمهٔ \xab${e}\xbb:
${t.lines.join("\n")}

${t.known===t.total?"همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩":`از ${t.total} کلمه، ${t.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,speakEn:e,link:{href:"/dictionary",label:"دیکشنری تصویری 📖"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},en)}}if(/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(et))return eY({text:`❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},en);let tx=(X=et,/راهبرد.{0,12}(?:شنید|گوش|listening)|چطور (?:بهتر )?(?:گوش|بشنو)|تمرین شنیداری چطور|گوش دادن بهتر|مهارت شنیداری/.test(X)?"listen":/راهبرد.{0,12}(?:گفتار|صحبت|مکالمه|speaking)|چطور (?:بهتر )?(?:حرف بزنم|صحبت کنم|مکالمه کنم)|روان(?:ی|انه|ا)? (?:در صحبت|حرف زدن|صحبت|مکالمه|حرف بزنم)|(?:بهتر|روان(?:تر)?) صحبت کنم|تمرین گفتاری چطور|چطور (?:بهتر )?صحبت/.test(X)?"speak":/راهبرد.{0,12}(?:آزمون|تست|امتحان|exam)|چطور (?:برای )?(?:آزمون|امتحان|تست) (?:آماده|بخونم)|آماده شدن برای آزمون|تکنیک آزمون|مهارت آزمون/.test(X)?"exam":/راهبرد.{0,12}(?:واژگان|واژه|کلمه|لغت|vocab)|(?:کلمه|واژه|لغت)(?:ها|هاي|های|ی)?.{0,20}(?:چطور|چگونه).{0,12}(?:حفظ|یاد|به ?خاطر)|حفظ (?:واژگان|کلمه|واژه|لغت)|واژه.?سازی ذهنی|(?:یادگیری|حفظ) (?:کلمه|واژه)/.test(X)?"vocab":/راهبرد.{0,12}(?:گرامر|دستور|grammar)|منطق گرامر|چطور گرامر بخونم|گرامر را چطور (?:بفهمم|یاد بگیرم)|فهم گرامر/.test(X)?"grammar":/راهبرد(?:های)? (?:یادگیری|مطالعه)|روش (?:یادگیری|مطالعه) بهتر|چطور بهتر یاد بگیرم|بهترین روش یادگیری/.test(X)?"listen":null);if(tx){let e=e9[tx],t=e[Math.floor(Math.random()*e.length)]??e[0],n=e6[tx];return eY({text:`${t.e} ${t.t}
${t.d}

📂 دسته: ${n} • ${e.length} راهبرد در این دسته • در کل ${eG.I.length} راهبرد تازه`,link:{href:"/strategies",label:`همهٔ راهبردهای یادگیری ${e.length} نکته ${t.e}`},chips:["یه راهبرد دیگه 🎯","راهبرد شنیداری 🎧","راهبرد گفتاری 🗣️","از من آزمون بگیر 📝"]},en)}if(/(?:ساعت|عدد|اعداد|تاریخ|تلفن|شماره|سال|درصد|ترتیبی|املا کردن عدد|عدد به انگلیسی|ساعت چند).{0,25}(?:چطور|چگونه|بگم|بخوانم|بنویسم|انگلیسی|بگویی|می.?شه)|(?:چطور|چگونه).{0,15}(?:ساعت|عدد|تاریخ|سال|شماره).{0,12}(?:بگم|بخوانم|بنویسم)|how to (?:say|read) (?:the )?(?:time|date|number)/.test(et)){let e=te(et);if(e)return eY(e,en)}if(/(?:تلفظ|چطور تلفظ|نحوهٔ تلفظ|نحوه تلفظ|چگونه تلفظ|phonetic|phonetics|فونتیک)/.test(et)){let e=et.replace(/[\u0600-\u06FF]/g," ").match(/[A-Za-z][A-Za-z'’-]{1,}/);if(e){let t=(0,v.d)(e[0]);if(t)return eY({text:`🔊 تلفظ \xab${t.en}\xbb: ${t.ph||"(بدون فونتیک)"}
معنی: ${t.fa}${t.emoji?" "+t.emoji:""}
مثال: ${t.exEn}
${t.exFa}

🎧 دکمهٔ پخش را بزن و سه بار تکرار کن؛ بار اول آهسته، بار دوم معمولی، بار سوم سریع.`,speakEn:t.en,link:{href:e1(t).href,label:e1(t).label},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","از من آزمون بگیر 📝"]},en);let n=function(e){let t=e.toLowerCase(),n=(0,v.d)(e);if(n)return{ph:n.ph,fa:n.fa,en:n.en};let l=tt[t]??tt[e];return l&&l.ph?{ph:l.ph,fa:l.fa,en:e}:null}(e[0]);return n?eY({text:`🔊 تلفظ \xab${n.en}\xbb: ${n.ph}
معنی: ${n.fa}

🎧 سه بار تکرار کن: آهسته، معمولی، سریع. بعد در یک جملهٔ واقعی به کارش ببر.`,speakEn:n.en,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎯 جفت‌های کمینه","از من آزمون بگیر 📝"]},en):eY({text:`🔊 کلمهٔ \xab${e[0]}\xbb را در واژه‌نامهٔ درس‌ها پیدا نکردم. اسمش را در دیکشنری تصویری جست‌وجو کن یا در صفحهٔ تلفظ، جفت‌های کمینه را تمرین کن تا صداها را دقیق‌تر بشنوی.`,speakEn:e[0],link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎯 جفت‌های کمینه","از من آزمون بگیر 📝"]},en)}}if(/(?:گرامر|دستور زبان|قاعدهٔ|قاعده|ساختار)\s+[A-Za-z][A-Za-z' -]{1,}|[A-Za-z][A-Za-z' ]{2,}\s+(?:grammar|tense|rule)/i.test(et)){let e=function(e){let t=e.toLowerCase().match(/[a-z][a-z' -]{2,}/g)??[],n=t.sort((e,t)=>t.length-e.length)[0]?.trim();if(!n)return null;let l=(0,F.T)(n);if(l){let e=l.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return{text:`🧠 ${l.titleFa} (${l.titleEn}) — سطح ${l.level}
فرمول: ${l.formula}
${l.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${l.mistake}`,speakEn:l.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]}}let a=(0,q.Y)(n);if(a)return{text:`🧠 ${a.fa} (${a.en})
فرمول: ${a.formula.pos}
${a.use.join(" ")}

مثال: ${a.examples[0]?.en??""} — ${a.examples[0]?.fa??""}`,speakEn:a.examples[0]?.en,link:{href:"/tenses",label:"دوازده زمان 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]};let i=(0,J.s)(n);if(i)return{text:`🧠 الگوی فعل \xab${i.verb}\xbb: ${i.form}
${i.fa}
مثال: ${i.exEn}
${i.exFa}`,link:{href:"/verb-patterns",label:"الگوهای فعل 🧱"},chips:["از من آزمون بگیر 📝","🧱 الگوی فعل","📖 تدریس قدم‌به‌قدم"]};let r=n.toLowerCase(),s=F.q.find(e=>e.titleEn.toLowerCase().includes(r)||e.titleEn.toLowerCase().split(/[\s/&]+/).some(e=>e.length>2&&r.includes(e))||e.titleFa.includes(n));if(s){let e=s.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return{text:`🧠 ${s.titleFa} (${s.titleEn}) — سطح ${s.level}
فرمول: ${s.formula}
${s.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${s.mistake}`,speakEn:s.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]}}return null}(et);if(e)return eY(e,en)}if(/(?:تمرین|پیشنهاد|چی کار کنم|چیکار کنم|از کجا شروع|چی بخونم|چی گوش بدم).{0,20}(?:سطح|برای من|مناسب|خودم)|(?:سطح من|سطحم|بر اساس سطح|متناسب با سطح)/.test(et)){let e,n,l,a;return eY((n=(e=(ee=t).cefr??"").startsWith("C1")||e.startsWith("C2")?3:e.startsWith("B2")?2:e.startsWith("B1")?1:+!!e.startsWith("A2"),l=(0,v.C)(ee.done??{},ee.cefr),a=[{title:"🌱 صفر تا صد",items:"۱) 🔤 صفحهٔ فونیکس: صداها را از صفر بشناس\n۲) 📖 دیکشنری تصویری: روزی ۵ کلمه با تصویر\n۳) 🗣️ جمله‌های کاربردی: ۱۰ جملهٔ سلام و آشنایی",link:"/phonics",label:"شروع از فونیکس 🔤"},{title:"🌿 پایه‌ای",items:"۱) 🧠 دوازده زمان: گذشتهٔ ساده و حال ساده را قفل کن\n۲) 🧩 جفت‌های اشتباه: هر روز یک جفت\n۳) ✍️ موضوع نوشتاری کوتاه: پنج جمله در روز",link:"/tenses",label:"تمرین زمان‌ها 🧠"},{title:"🚀 متوسط",items:"۱) 🎭 موقعیت‌ها: روزی یک موقعیت واقعی\n۲) 📚 متن خواندنی: یک متن و سؤال‌هایش\n۳) 🎙️ تلفظ پیوسته: سه قاعده در هفته",link:"/situations",label:"موقعیت‌های واقعی 🎭"},{title:"🏆 پیشرفته",items:"۱) ✍️ نوشتار تحلیلی: ۳۰۰ کلمه با منابع\n۲) 🎧 پادکست بدون زیرنویس: ده دقیقه در روز\n۳) 🧠 منطق گرامر: وارونگی، اسم‌سازی و التزامی",link:"/writing",label:"تمرین نوشتار ✍️"}][n],{text:`🎯 پیشنهاد تمرین برای سطح تو${e?` (${e})`:""}:

${a.title}
${a.items}

📌 درس بعدی که برایت پیشنهاد می‌کنم: \xab${l.titleFa}\xbb از کتاب \xab${l.bookFa}\xbb${l.review?" (برای مرور 💪)":""}.`,link:{href:`/learn/${100*l.level+l.pos}`,label:`شروع \xab${l.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🧭 مسیر صفر تا صد","از من آزمون بگیر 📝"]}),en)}if(/هم.?آوا|هم ?صد|هم.?خوان|یکسان خوانده|تلفظ یکسان|homophone|کلمات هم صدا/.test(et))return eY(function(e){let t=(e.toLowerCase().match(/[a-z][a-z'’-]{1,}/g)??[]).filter(e=>!["homophone","homophones","the","and"].includes(e)),n=t.length?eP.u.find(e=>e.words.some(e=>e.en.toLowerCase()===t[0])):void 0;if(!n&&t.length&&(n=eP.u.find(e=>e.words.some(e=>e.en.toLowerCase().includes(t[0])))),!n){let t=e.replace(/[^\u0600-\u06FF\s]/g," ").replace(/هم.?آوا|هم ?صدا|هم.?خوان|کلمه|واژه|تلفظ|یکسان|چیست|چیه|چند|مثال/g," ").trim().split(/\s+/).filter(e=>e.length>=3);t.length&&(n=eP.u.find(e=>e.words.some(e=>e.fa.includes(t[0]))))}if(!n){let e=[...eP.u].sort(()=>Math.random()-.5).slice(0,6);return{text:`🎵 ${eP.u.length} دستهٔ هم‌آوا داریم؛ کلمه‌هایی با تلفظ یکسان و املای متفاوت. چند نمونه:
${e.map(e=>`• ${e.words.map(e=>e.en).join(" / ")}`).join("\n")}

بگو \xabهم‌آوای two\xbb یا \xabکلمه‌هایی مثل see\xbb تا دستهٔ کامل را با معنی و مثال ببینی.`,link:{href:"/homophones",label:"همهٔ هم‌آواها 🎵"},chips:["🎧 جفت‌های کمینه","🔤 تلفظ کامل","از من آزمون بگیر 📝"]}}let l=n.words.map(e=>`${e.emoji} ${e.en} — ${e.fa}`).join("\n");return{text:`🎵 ${n.id.split("-").map(e=>e[0].toUpperCase()+e.slice(1)).join(" / ")} — هم‌آواها:
${l}

${n.note}

مثال: ${n.sentence}
${n.sentenceFa}`,speakEn:n.sentence,link:{href:"/homophones",label:"همهٔ هم‌آواها 🎵"},chips:["🎧 جفت‌های کمینه","🔤 تلفظ کامل","از من آزمون بگیر 📝"]}}(et),en);if(/(?:صرف|سه شکل|گذشتهٔ|گذشته|قسمت سوم|بی.?قاعده).{0,25}[a-z]|(?:گذشته|قسمت سوم|صرف)\s+(?:فعل\s+)?[a-z]/i.test(et)){let e=function(e){for(let t of(e.toLowerCase().match(/[a-z][a-z'’-]{1,}/g)??[]).filter(e=>!["the","verb","past","tense","form","participle"].includes(e))){let e=_.B.find(e=>e.b===t)??_.B.find(e=>e.b.startsWith(t)&&t.length>=3);if(!e)continue;let n=e.pattern,l="AAA"===n?"هر سه شکل یکسان":"ABB"===n?"گذشته و قسمت سوم یکسان":"ABA"===n?"قسمت سوم با شکل پایه یکی است":"هر سه شکل متفاوت";return{text:`🧠 فعل بی‌قاعدهٔ \xab${e.b}\xbb (${e.fa}):
• شکل پایه: ${e.b}
• گذشتهٔ ساده: ${e.p}
• قسمت سوم (past participle): ${e.pp}

📐 الگو: ${n} — ${l}
مثال: I ${e.p} yesterday. / I have ${e.pp} it.`,speakEn:`${e.b}, ${e.p}, ${e.pp}`,link:{href:"/irregular",label:`همهٔ افعال بی‌قاعده 🧠`},chips:["از من آزمون بگیر 📝","🧠 زمان‌ها","یه کلمه یادم بده 🎲"]}}let t=e.replace(/[\u200c\u200e\u200f]/g," ").trim();if(/(کودک|پایه|الفبا|رنگ|روز|ماه|شکل|خانواده)/i.test(t)){let e=H.S[Math.floor(Math.random()*H.S.length)],t=H.Q[Math.floor(Math.random()*H.Q.length)];return eY({text:`👶 پایهٔ کودکان: الفبا با تلفظ، ${(0,l.f)(H.v.length)} عدد، ${(0,l.f)(H.n.length)} عدد ترتیبی، ${(0,l.f)(H.Q.length)} رنگ، ${(0,l.f)(H.R.length)} روز، ${(0,l.f)(H.H.length)} ماه، ${(0,l.f)(H.p.length)} شکل و ${(0,l.f)(H.c.length)} واژهٔ خانواده — همه در یک‌جا.

نمونه: ${e.letter} = ${e.word} (${e.fa}) — تلفظ ${e.sound}.
رنگ: ${t.en} (${t.fa}) — ${t.exFa}.

روی 🔊 بزن و تکرار کن؛ هر روز ۵ دقیقه کافی است.`,speakEn:`${e.word}. ${t.en}.`,link:{href:"/kids",label:"پایهٔ کودکان 👶"},chips:["الفبا 🔤","اعداد 🔢","رنگ‌ها 🎨","روزها 📅"]},null)}return null}(et);if(e)return eY(e,en)}return eY({text:"",chips:[],noMatch:!0},en)}],73645)}]);