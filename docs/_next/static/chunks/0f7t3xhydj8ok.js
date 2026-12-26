(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,85301,e=>{"use strict";var t=e.i(43476),n=e.i(71645),l=e.i(22016),a=e.i(50322),i=e.i(30422),s=e.i(84398),r=e.i(42589),o=e.i(69104),h=e.i(48195),b=e.i(44169),u=e.i(46330);let c={"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function x(e){let t=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);if(!t.length)return null;let n=$(),l=null;for(let e of t)if(!(e.length<3))for(let t of n){let n=t.en.toLowerCase();if(Math.abs(n.length-e.length)>2)continue;let a=(0,i.W)(e,n),s=n.length>5?2:1;a>0&&a<=s&&(!l||a<l.d)&&(l={w:t,d:a})}return l?l.w:null}let f=["📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝","🗣️ تو رستوران چی بگم؟","🗂️ واژه‌های موضوعی","📅 برنامه امروز","📅 برنامه هفتگی","دیکته بگیر 🎧","🚀 از صفر شروع کن","🔤 تلفظ را یادم بده","📖 خواندن را تقویت کن","🧠 حافظه را تقویت کن","📱 راهنمای اپ","❓ سوال پرسیدن","🧠 کمک می‌توانی چه کاری؟"];function d(e){return e.toLowerCase().replace(/[^a-z]/g,"").split("").join("-")}function p(e,t=4){for(let n of a.f)for(let l of n.units)if(l.vocab.some(t=>t.en.toLowerCase()===e.toLowerCase()))return l.vocab.filter(t=>t.en.toLowerCase()!==e.toLowerCase()).slice(0,t).map(e=>({en:e.en,fa:e.fa}));return[]}function m(e,t){if(0===Object.keys(e).length&&t){let e="B1"===t?5:"A2+"===t?4:"A2"===t?3:"A1+"===t?2:+("A1"===t),n=a.f.find(t=>t.level===e)??a.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!1}}for(let t of a.f)for(let n of t.units)if(!e[String(100*t.level+n.position)])return{slug:t.slug,level:t.level,pos:n.position,titleFa:n.titleFa,titleEn:n.titleEn,bookFa:t.titleFa,review:!1};let n=a.f[0],l=n.units[0];return{slug:n.slug,level:n.level,pos:l.position,titleFa:l.titleFa,titleEn:l.titleEn,bookFa:n.titleFa,review:!0}}function g(e,t){for(let n of a.f){if(n.level!==e)continue;let l=n.units.find(e=>e.position===t);if(l)return{b:n,u:l}}return null}let k={پایه:0,متوسط:3,پیشرفته:5};function $(){let e=[];return a.f.forEach(t=>t.units.forEach(n=>n.vocab.forEach(l=>e.push({...l,bookFa:t.titleFa,unitFa:n.titleFa,slug:t.slug,level:t.level,pos:n.position})))),h.r.forEach(t=>e.push({en:t.en,fa:t.fa,ph:t.ph,exEn:t.exEn,exFa:t.exFa,emoji:t.emoji,bookFa:"واژه‌نامهٔ موضوعی",unitFa:t.packFa,slug:`pack-${t.pack}`,level:k[t.level]??2,pos:0})),e}function w(e){return e.slug.startsWith("pack-")?{href:"/vocabulary",label:`دیدن بستهٔ \xab${e.unitFa}\xbb 🗂️`}:{href:`/learn/${100*e.level+e.pos}`,label:`رفتن به درس \xab${e.unitFa}\xbb 📖`}}function v(e){return e.slug.startsWith("pack-")?`📚 از واژه‌نامهٔ موضوعی \xab${e.unitFa}\xbb`:`📚 از درس \xab${e.unitFa}\xbb کتاب ${e.bookFa}`}function y(e){return e.split(/[\s؟?!.,،:؛()«»"'-]+/).filter(e=>e.length>1)}function E(e){let t=$(),n=(e.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g)||[]).map(e=>e.trim()).filter(Boolean);for(let e of(n.sort((e,t)=>t.length-e.length),n)){let n=t.find(t=>t.en.toLowerCase()===e);if(n)return n}for(let e of n){let n=t.find(t=>t.en.toLowerCase().includes(e)&&e.length>=3);if(n)return n}let l=y(e),a=null,i=0;for(let e of t){let t=0;for(let n of l)e.fa.includes(n)&&n.length>1&&(t+=n.length);t>i&&(i=t,a=e)}return i>=2?a:null}function F(e){let t=[...y(e),...e.toLowerCase().match(/[a-z']+/g)||[]],n=-1,l=0,i=0;if(a.f.forEach((e,a)=>e.units.forEach((e,s)=>{let r=0;for(let n of t){let t=n.toLowerCase();!(n.length<=2)&&(e.gFa.toLowerCase().includes(t)||e.gEn.toLowerCase().includes(t)?r+=4*n.length:e.titleFa.includes(n)?r+=2*n.length:(e.themeFa+" "+e.gExplain).toLowerCase().includes(t)&&(r+=n.length))}r>n&&(n=r,l=a,i=s)})),n<3)return null;let s=a.f[l],r=s.units[i];return{b:s,u:r}}function j(){return(0,i.T)($(),1,(0,i.N)()+"-tutor")[0]}let I=[{t:"Alphabet Song",en:"A B C D E F G, H I J K L M N O P!",fa:"آهنگ الفبا"},{t:"One, Two",en:"One, two, buckle my shoe. Three, four, open the door!",fa:"شعر اعداد"},{t:"Rain, Rain",en:"Rain, rain, go away. Come again another day!",fa:"شعر باران"},{t:"Twinkle Star",en:"Twinkle, twinkle, little star. How I wonder what you are!",fa:"چشمک ستاره"}],N=[["big","بزرگ","small","کوچک"],["hot","داغ","cold","سرد"],["fast","سریع","slow","آهسته"],["happy","خوشحال","sad","ناراحت"],["up","بالا","down","پایین"],["open","باز","close","بسته"],["day","روز","night","شب"],["good","خوب","bad","بد"],["new","نو","old","قدیمی"],["tall","بلند","short","کوتاه"],["clean","تمیز","dirty","کثیف"],["loud","بلند","quiet","آرام"],["hungry","گرسنه","full","سیر"],["wet","خیس","dry","خشک"],["first","اول","last","آخر"],["light","روشن","dark","تاریک"]];var C=e.i(78783);let M=[{id:"articles",titleFa:"حرف تعریف a / an / the",titleEn:"Articles",formula:"a + consonant sound | an + vowel sound | the = چیز مشخص",explain:"a/an برای یک چیز نامشخص و بار اول است؛ the برای چیزی که هم طرف می‌داند و هم ما (بار دوم یا یکتا). قبل از صداهای a, e, i, o و «u کوتاه» از an استفاده کن: an apple, an hour.",examples:[{en:"I have a cat. The cat is black.",fa:"یک گربه دارم. آن گربه سیاه است."},{en:"She is an engineer.",fa:"او مهندس است."},{en:"The sun is hot.",fa:"خورشید داغ است."}],mistake:"❌ I am student → ✅ I am a student (قبل از شغل a/an لازم است).",level:"A1",pattern:/حرف تعریف|a\/an|\ba an the\b|فرق a و an|کاربرد a|کاربرد the|کی a بذارم|کی the/i},{id:"plural",titleFa:"جمع اسم‌ها",titleEn:"Plurals",formula:"اسم + s / es / ies (و جمع‌های بی‌قاعده)",explain:"معمولاً s اضافه می‌شود؛ بعد از s, sh, ch, x, o «es» می‌آید (bus → buses) و y بعد از صامت به «ies» تبدیل می‌شود (city → cities). چند جمع بی‌قاعده را حفظ کن: man → men, child → children, foot → feet.",examples:[{en:"Two apples and three boxes.",fa:"دو سیب و سه جعبه."},{en:"The children are happy.",fa:"بچه‌ها خوشحال‌اند."},{en:"I have two sisters.",fa:"من دو خواهر دارم."}],mistake:"❌ two childs → ✅ two children",level:"A1",pattern:/جمع اسم|جمع بستن|جمع کلمات|plural|s جمع|جمع مکسر/i},{id:"pronouns",titleFa:"ضمیرها (I / my / me / mine)",titleEn:"Personal & Possessive Pronouns",formula:"I → my → me → mine | he → his → him → his",explain:"ضمیر فاعلی (I, you, he…) قبل از فعل می‌آید؛ ضمیر مفعولی (me, him, her…) بعد از فعل یا حرف اضافه. مالکیت با my/your/his… و مالکیت مطلق با mine/yours/his… ساخته می‌شود.",examples:[{en:"This is my book. It is mine.",fa:"این کتاب من است. مال من است."},{en:"She called me yesterday.",fa:"او دیروز به من زنگ زد."},{en:"Give him the pen.",fa:"خودکار را به او بده."}],mistake:"❌ Me am a student → ✅ I am a student",level:"A1",pattern:/ضمیر|ضمایر|my mine|possessive|فرق i و me|فرق my و mine/i},{id:"much-many",titleFa:"much / many / a lot of",titleEn:"Quantifiers",formula:"many + countable | much + uncountable | a lot of + both",explain:"many برای اسم‌های قابل شمارش (books) و much برای غیرقابل شمارش (water, time) است. در جمله‌های مثبت معمولاً a lot of طبیعی‌تر است: a lot of books / a lot of water. در سوال و منفی much/many رایج‌اند.",examples:[{en:"How many books do you have?",fa:"چند کتاب داری؟"},{en:"How much water do you drink?",fa:"چقدر آب می‌نوشی؟"},{en:"I have a lot of friends.",fa:"دوستان زیادی دارم."}],mistake:"❌ How much books… → ✅ How many books…",level:"A2",pattern:/much|many|a lot of|قابل شمارش|غیرقابل شمارش|چقدر.*اسم/i},{id:"present-perfect-continuous",titleFa:"حال کامل استمراری",titleEn:"Present Perfect Continuous",formula:"have/has + been + verb-ing",explain:"کاری که از گذشته شروع شده و تا همین حالا ادامه دارد یا تازه تمام شده و اثرش مانده. با for و since زیاد می‌آید: I have been working here for two years.",examples:[{en:"I have been studying English for three years.",fa:"سه سال است انگلیسی می‌خوانم."},{en:"She has been waiting since 9 a.m.",fa:"او از ساعت ۹ منتظر است."},{en:"It has been raining all day.",fa:"تمام روز باران می‌بارد."}],mistake:"❌ I am living here since 2 years → ✅ I have been living here for 2 years",level:"B1",pattern:/حال کامل استمراری|present perfect continuous|have been.*ing|has been.*ing/i},{id:"past-perfect",titleFa:"گذشته کامل",titleEn:"Past Perfect",formula:"had + past participle (V3)",explain:"برای کاری که قبل از یک کار دیگر در گذشته تمام شده بود. مثل «گذشتهٔ قبل از گذشته»: وقتی به مهمانی رسیدیم، او رفته بود.",examples:[{en:"When I arrived, the bus had left.",fa:"وقتی رسیدم، اتوبوس رفته بود."},{en:"She had finished her homework before dinner.",fa:"او قبل از شام مشقش را تمام کرده بود."},{en:"I had never seen snow before that trip.",fa:"قبل از آن سفر هرگز برف ندیده بودم."}],mistake:"❌ When I arrived, the bus left → ✅ the bus had left (اول رفته بود، بعد من رسیدم)",level:"B1",pattern:/گذشته کامل|past perfect|had \+|had been/i},{id:"future-perfect",titleFa:"آینده کامل",titleEn:"Future Perfect",formula:"will have + past participle (V3)",explain:"کاری که تا یک زمان مشخص در آینده تمام شده است. با by استفاده می‌شود: by tomorrow, by 2030.",examples:[{en:"By 5 p.m., I will have finished my work.",fa:"تا ساعت ۵ کارم را تمام کرده‌ام."},{en:"She will have left before you arrive.",fa:"او قبل از رسیدن تو رفته است."},{en:"By next year, we will have moved to a new house.",fa:"تا سال بعد به خانهٔ جدید اسباب‌کشی کرده‌ایم."}],mistake:"❌ By tomorrow I finish → ✅ By tomorrow I will have finished",level:"B2",pattern:/آینده کامل|future perfect|will have/i},{id:"reported-speech",titleFa:"نقل قول (گزارش حرف دیگران)",titleEn:"Reported Speech",formula:"He said (that) + جمله با یک زمان عقب‌تر",explain:"وقتی حرف کسی را نقل می‌کنی، زمان فعل یک پله به عقب می‌رود: am/is → was، will → would، can → could، present simple → past simple. ضمیرها هم عوض می‌شوند: I → he/she.",examples:[{en:"He said that he was tired.",fa:"او گفت که خسته است."},{en:"She said she would call me.",fa:"او گفت به من زنگ می‌زند."},{en:"They told me they had finished.",fa:"آن‌ها به من گفتند تمام کرده‌اند."}],mistake:"❌ He said he is tired → ✅ He said he was tired",level:"B1",pattern:/نقل قول|reported speech|گزارش حرف|he said|she said|تقریر/i},{id:"relative-clauses",titleFa:"جمله‌های موصولی (who / which / that)",titleEn:"Relative Clauses",formula:"اسم + who/which/that + جملهٔ توضیحی",explain:"who برای انسان، which برای اشیا و that برای هر دو. این جمله‌ها اسم را توصیف می‌کنند: The man who lives next door is a doctor.",examples:[{en:"The girl who is wearing a red hat is my sister.",fa:"دختری که کلاه قرمز پوشیده خواهرم است."},{en:"This is the book which I told you about.",fa:"این همان کتابی است که درباره‌اش به تو گفتم."},{en:"I have a friend who speaks five languages.",fa:"دوستی دارم که پنج زبان حرف می‌زند."}],mistake:"❌ The man which lives here → ✅ The man who lives here",level:"B1",pattern:/موصولی|relative clause|who which|جمله.*توضیحی|که.*جمله/i},{id:"gerund-infinitive",titleFa:"مصدر و ing (to go / going)",titleEn:"Gerund & Infinitive",formula:"like/enjoy/finish + ing | want/decide/hope + to + verb",explain:"بعضی فعل‌ها بعدشان ing می‌گیرند (enjoy, finish, mind, keep) و بعضی to + فعل (want, decide, hope, plan, need). چند فعل هر دو را می‌پذیرند با معنی متفاوت (stop to smoke / stop smoking).",examples:[{en:"I enjoy playing football.",fa:"از فوتبال بازی کردن لذت می‌برم."},{en:"She wants to learn English.",fa:"او می‌خواهد انگلیسی یاد بگیرد."},{en:"He finished writing the letter.",fa:"او نامه نوشتن را تمام کرد."}],mistake:"❌ I enjoy to play → ✅ I enjoy playing",level:"A2",pattern:/gerund|مصدر|فعل.*ing|to \+ فعل|like.*ing|enjoy.*ing/i},{id:"modals",titleFa:"افعال modal (can / may / must / should / would)",titleEn:"Modal Verbs",formula:"subject + modal + base verb (بدون to و s)",explain:"بعد از افعال modal فعل ساده می‌آید و s سوم شخص نمی‌گیرد. can توانایی، must اجبار قوی، should توصیه، may/might احتمال و would ادب یا شرطی است.",examples:[{en:"You must wear a seatbelt.",fa:"باید کمربند ببندی."},{en:"It might rain tomorrow.",fa:"شاید فردا باران بیاید."},{en:"Would you like some tea?",fa:"چای میل دارید؟"}],mistake:"❌ She can sings → ✅ She can sing",level:"A2",pattern:/modal|افعال کمکی|may|might|would|could|must.*should|فرق can.*could/i},{id:"used-to",titleFa:"used to (عادت گذشته)",titleEn:"Used To",formula:"used to + base verb",explain:"برای عادت‌ها یا وضعیت‌هایی که در گذشته داشتیم و الان نداریم: I used to play football. سوال و منفی‌اش با did است: Did you use to…? / I didn't use to…",examples:[{en:"I used to live in Shiraz.",fa:"قبلاً در شیراز زندگی می‌کردم."},{en:"She used to have long hair.",fa:"او قبلاً موهای بلند داشت."},{en:"Did you use to play the piano?",fa:"قبلاً پیانو می‌نواختی؟"}],mistake:"❌ I used to playing → ✅ I used to play",level:"B1",pattern:/used to|عادات گذشته|قبلاً.*می‌کردم/i},{id:"question-tags",titleFa:"سوال کوتاه (question tags)",titleEn:"Question Tags",formula:"جملهٔ مثبت + منفی؟ | جملهٔ منفی + مثبت؟",explain:"برای گرفتن تأیید، آخر جمله یک سوال کوتاه می‌آید. اگر جمله مثبت است، tag منفی می‌شود و برعکس: You are a student, aren't you? / She doesn't like coffee, does she?",examples:[{en:"You are a teacher, aren't you?",fa:"تو معلمی، مگه نه؟"},{en:"He can swim, can't he?",fa:"او می‌تواند شنا کند، نه؟"},{en:"They didn't come, did they?",fa:"آن‌ها نیامدند، مگه آمدند؟"}],mistake:"❌ You are a student, are you? → ✅ aren't you?",level:"B1",pattern:/question tag|tag question|سوال کوتاه|مگه نه|آخر جمله.*نه/i},{id:"wish",titleFa:"wish (آرزو و پشیمانی)",titleEn:"Wish",formula:"wish + past simple | wish + past perfect",explain:"برای آرزوی وضعیت متفاوت در حال از گذشتهٔ ساده استفاده می‌شود (I wish I had a car) و برای پشیمانی از گذشته از گذشتهٔ کامل (I wish I had studied).",examples:[{en:"I wish I knew the answer.",fa:"ای کاش جواب را می‌دانستم."},{en:"I wish I had studied harder.",fa:"ای کاش بیشتر درس خوانده بودم."},{en:"She wishes she could travel more.",fa:"او آرزو دارد بیشتر سفر کند."}],mistake:"❌ I wish I know → ✅ I wish I knew",level:"B2",pattern:/wish|آرزو|ای کاش|پشیمان/i},{id:"prepositions-time",titleFa:"حروف اضافهٔ زمان (in / on / at)",titleEn:"Prepositions of Time",formula:"in + ماه/سال/فصل | on + روز/تاریخ | at + ساعت",explain:"in برای بازه‌های بزرگ (in May, in 2025, in summer)، on برای روزها (on Monday, on my birthday) و at برای ساعت و نقطهٔ دقیق (at 7, at noon, at night).",examples:[{en:"My birthday is in May.",fa:"تولدم در ماه مه است."},{en:"We have English on Monday.",fa:"دوشنبه انگلیسی داریم."},{en:"I get up at 7 o'clock.",fa:"ساعت ۷ بیدار می‌شوم."}],mistake:"❌ in Monday → ✅ on Monday",level:"A1",pattern:/حرف اضافه.*(زمان|in on at)|in on at|in.*on.*at/i},{id:"will-going-to",titleFa:"will یا going to؟",titleEn:"Will vs Going To",formula:"will = تصمیم لحظه‌ای/پیش‌بینی | going to = قصد قبلی/شاهد قطعی",explain:"وقتی همین حالا تصمیم می‌گیری از will استفاده کن (I'll help you)؛ وقتی از قبل تصمیم گرفته‌ای یا نشانه‌ای در صحنه می‌بینی از going to (I'm going to visit my aunt / Look at those clouds, it's going to rain).",examples:[{en:"The phone is ringing. I'll answer it.",fa:"تلفن زنگ می‌زند. جواب می‌دهم."},{en:"We are going to travel next week.",fa:"هفتهٔ بعد قصد سفر داریم."},{en:"She will probably be late.",fa:"احتمالاً او دیر می‌آید."}],mistake:"❌ I will visit my aunt tomorrow (وقتی از قبل برنامه‌ریزی کرده‌ای) → ✅ I'm going to visit…",level:"A2",pattern:/will.*going to|going to.*will|فرق will|will یا going/i}];var q=e.i(42985),S=e.i(962);let T=(e,t)=>({...e,ctx:t??null});var A=e.i(29481),W=e.i(75644);let L=["۱","۲","۳","۴"],P=e=>e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),B=e=>e[Math.floor(Math.random()*e.length)];function H({lesson:e,onPick:n,onNext:l,onSpeak:a}){let i=e.steps[e.i],s=e.steps.length,r=Math.round((e.i+1)/s*100),o="sq"===i.t||"gq"===i.t?i.q:"wq"===i.t?{qEn:`What does "${i.en}" mean?`,qFa:`\xab${i.en}\xbb یعنی چی؟`,options:i.options,answer:i.answer,explainFa:`${i.en} یعنی ${i.fa}.`,bookFa:"",unitFa:""}:null;return(0,t.jsxs)("div",{className:"bg-white border-2 border-amber-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["📖 تدریس: ",e.pick.titleFa," • قدم ",e.i+1," از ",s]}),(0,t.jsxs)("span",{children:["⭐ ",e.score]})]}),(0,t.jsx)("div",{className:"mt-1.5 h-2 bg-amber-50 rounded-full overflow-hidden",children:(0,t.jsx)("div",{className:"h-full bg-gradient-to-l from-amber-400 to-orange-500",style:{width:`${r}%`}})}),"word"===i.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:i.emoji}),(0,t.jsx)("div",{className:"font-en font-black text-2xl mt-1",children:i.en}),(0,t.jsx)("div",{className:"font-en text-[11px] text-slate-400",children:i.ph}),(0,t.jsx)("div",{className:"font-black text-lg mt-1",children:i.fa}),(0,t.jsxs)("div",{className:"font-en text-xs text-slate-500 mt-1",dir:"ltr",children:["“",i.exEn,"”"]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>a(i.en),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 بشنو و تکرار کن"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"story"===i.t&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsx)("div",{className:"font-black text-sm",children:"📖 گوش بده استاد می‌خواند:"}),(0,t.jsx)("div",{className:"font-en text-sm leading-7 mt-1 bg-slate-50 rounded-xl p-2",dir:"ltr",style:{textAlign:"left"},children:i.text}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2 justify-center",children:[(0,t.jsx)("button",{onClick:()=>a(i.text),className:"px-4 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black",children:"🔊 پخش"}),(0,t.jsx)("button",{onClick:l,className:"px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black",children:"فهمیدم ←"})]})]}),"gram"===i.t&&(0,t.jsx)(z,{pick:e.pick,onNext:l,onSpeak:a}),o&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["❓ ","wq"===i.t?"یعنی چی؟":"sq"===i.t?"سوال داستان:":"سوال گرامر:"]}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:o.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:o.options.map((l,a)=>{let i=null!==e.picked,s=i&&a===o.answer,r=e.picked===a&&a!==o.answer;return(0,t.jsxs)("button",{onClick:()=>n(a),disabled:i,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${s?"border-emerald-400 bg-emerald-50":r?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[L[a],"."]})," ",l]},a)})}),null!==e.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",o.explainFa]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"بعدی ←"})]})]}),"done"===i.t&&(0,t.jsxs)("div",{className:"mt-2 text-center",children:[(0,t.jsx)("div",{className:"text-5xl",children:"🎉"}),(0,t.jsxs)("div",{className:"font-black mt-1",children:["تدریس تمام شد! نمره تمرین‌ها: ",e.score]}),(0,t.jsx)("button",{onClick:l,className:"mt-2 px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"🏁 پایان + ۴۰ XP"})]})]})}function z({pick:e,onNext:n,onSpeak:l}){let a=g(e.level,e.pos);if(!a)return null;let i=a.u;return(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"font-black text-sm",children:["🧠 گرامر: ",i.gFa," ",(0,t.jsx)("span",{className:"font-en text-[11px] text-slate-400",children:i.gEn})]}),(0,t.jsx)("p",{className:"text-[13px] text-slate-600 leading-7 mt-1",children:i.gExplain}),(0,t.jsx)("div",{className:"mt-1 space-y-1",children:i.gEx.slice(0,2).map((e,n)=>(0,t.jsxs)("button",{onClick:()=>l(e.en),className:"w-full text-right bg-violet-50 border border-violet-100 rounded-xl px-3 py-1.5 text-[12px]",children:[(0,t.jsx)("span",{className:"font-en font-bold",dir:"ltr",children:e.en})," ",(0,t.jsxs)("span",{className:"text-slate-500",children:["• ",e.fa," 🔊"]})]},n))}),(0,t.jsx)("button",{onClick:n,className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"فهمیدم ←"})]})}e.s(["default",0,function(){let[e,k]=(0,n.useState)([]),[z,O]=(0,n.useState)(""),[R,D]=(0,n.useState)([...f,"🧭 مسیر صفر تا صد","📅 چالش ۳۰ روزه"]),[Q,V]=(0,n.useState)(null),[J,Z]=(0,n.useState)(null),[K,U]=(0,n.useState)(null),[Y,_]=(0,n.useState)(""),[G,X]=(0,n.useState)(null),[ee,et]=(0,n.useState)(null),[en,el]=(0,n.useState)(""),ea=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e,t="";try{let e=(0,A.F)();e.name&&"زبان‌آموز"!==e.name&&(t=` ${e.name}`)}catch{}k([{role:"tutor",text:`${(e=new Date().getHours())>=5&&e<12?"صبح بخیر":e>=12&&e<17?"ظهر بخیر":e>=17&&e<20?"عصر بخیر":"شب بخیر"}${t}! 🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو که ۹۰ درس، ۹۴۰ واژه، ${C.u.length} نکتهٔ یکتا، مسیر A1 تا C2، جمله‌های موقعیتی و گرامر را بلدم!
می‌توانم از صفر شروع کنم، تلفظ را یاد بدهم، خودت را معرفی کنی، یا آزمون بگیرم. بپرس، می‌خواهی چه چیزی یاد بگیری؟`}]),fetch("/api/achievements").then(e=>e.json()).then(e=>{e?.placed?.cefr&&el(e.placed.cefr)}).catch(()=>{});try{let e=localStorage.getItem("lf_tutor_chat");if(e){let t=JSON.parse(e);Array.isArray(t)&&t.length>0&&k(t.slice(-30))}}catch{}},[]),(0,n.useEffect)(()=>{ea.current?.scrollIntoView({behavior:"smooth"})},[e,Q,J]),(0,n.useEffect)(()=>{try{e.length>0&&localStorage.setItem("lf_tutor_chat",JSON.stringify(e.slice(-30)))}catch{}},[e]);let ei=e=>k(t=>[...t,e]),es=(e,t)=>{V({list:e??function(e=5){let t=[];a.f.forEach(e=>e.units.forEach(n=>n.questions.forEach(l=>t.push({...l,bookFa:e.titleFa,unitFa:n.titleFa,level:e.level,pos:n.position}))));let n=[...t];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,e)}(5),i:0,picked:null,score:0,fin:!1}),ei({role:"tutor",text:t??"باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!"})},er=e=>{if(!J||null!==J.picked)return;let t=J.steps[J.i],n="wq"===t.t?t.answer:"sq"===t.t||"gq"===t.t?t.q.answer:-1;n<0||(e===n?((0,A.P)(5,"tutor"),Z({...J,picked:e,score:J.score+1,checks:J.checks+1})):Z({...J,picked:e}))},eo=()=>{let e=B(a.f),t=B(e.units),n=t.storyEn.split(/(?<=[.!?])\s+/).map(e=>e.trim()).filter(e=>e.length>=12&&e.length<=110)[0]??t.storyEn.split(".")[0]+".";U({en:n,src:`${e.titleFa} • ${t.titleFa}`}),_(""),X(null),ei({role:"tutor",text:`🎧 دیکته! خوب گوش بده و جمله را بنویس:`,speakEn:n}),(0,A.j)(n)},eh=()=>{if(!K||!Y.trim())return;let e=P(Y)===P(K.en);X(e),e&&(0,A.P)(20,"tutor")},eb=e=>{let t=e.trim();if(!t)return;if(ei({role:"user",text:t}),O(""),/دیکته|املا بگیر|گوش بده و بنویس/.test(t))return void eo();if(/تدریس|قدم.?به.?قدم|درس بده/.test(t))return void(()=>{let e=m((0,A.D)(),en),t=g(e.level,e.pos);if(!t)return;let{b:n,u:l}=t,a=l.vocab.slice(0,4),i=[];a.forEach(e=>i.push({t:"word",en:e.en,fa:e.fa,ph:e.ph,exEn:e.exEn,emoji:e.emoji})),(0,A.Z)([...a]).slice(0,2).forEach(e=>{let t=(0,A.Z)([e.fa,...(0,A.Z)(l.vocab.filter(t=>t.en!==e.en)).slice(0,3).map(e=>e.fa)]);i.push({t:"wq",en:e.en,fa:e.fa,options:t,answer:t.indexOf(e.fa)})}),i.push({t:"story",text:l.storyEn.split(".").slice(0,2).join(". ").trim()+"."});let s=l.questions.find(e=>"reading"===e.kind)??l.questions[0];i.push({t:"sq",q:{...s,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),i.push({t:"gram"});let r=l.questions.find(e=>"grammar"===e.kind)??l.questions[1]??l.questions[0];i.push({t:"gq",q:{...r,bookFa:n.titleFa,unitFa:l.titleFa,level:n.level,pos:l.position}}),i.push({t:"done"}),Z({pick:e,steps:i,i:0,picked:null,score:0,checks:0}),ei({role:"tutor",text:`📖 باشه! قدم‌به‌قدم درس \xab${e.titleFa}\xbb (${e.bookFa}) را با هم می‌خوانیم:${e.review?"\n(مرور دوباره برای قوی‌تر شدن! 💪)":""}
قدم ۱ از ${i.length}: واژه‌ها! خوب گوش بده و تکرار کن 🗣️`,speakEn:a[0]?.en}),a[0]&&(0,A.j)(a[0].en)})();if(/آزمون متضاد|تست متضاد|کوییز متضاد|متضاد.*آزمون/.test(t))return void es(function(e=5){let t=[...N];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t.slice(0,e).map(e=>{let t=N.filter(t=>t[3]!==e[3]).map(e=>e[3]);for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}let n=[e[3],...t.slice(0,3)];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return{qEn:`What is the opposite of "${e[0]}"?`,qFa:`متضاد \xab${e[0]}\xbb چیست؟`,options:n,answer:n.indexOf(e[3]),explainFa:`${e[0]} یعنی ${e[1]} و متضادش ${e[2]} یعنی ${e[3]}.`,bookFa:"معلم هوشمند",unitFa:"متضادها",level:0,pos:0}})}(5),"باشه! 🎯 ۵ سوال متضاد می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!");if(/آزمون|تست|کوییز|امتحان|از من (?:یک )?سوال بپرس/.test(t)){let e=function(e,t=5){let n=[{re:/سخت|پیشرفته|سطح (۴|4|۵|5)|B1|A2\+/,levels:[4,5],label:"سخت (سطح ۴ و ۵)"},{re:/متوسط|سطح (۲|2|۳|3)|A1|A2/,levels:[2,3],label:"متوسط (سطح ۲ و ۳)"},{re:/آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/,levels:[0,1],label:"آسان (استارتر و سطح ۱)"}].find(t=>t.re.test(e));if(!n)return null;let l=[];a.f.forEach(e=>{n.levels.includes(e.level)&&e.units.forEach(t=>t.questions.forEach(n=>l.push({...n,bookFa:e.titleFa,unitFa:t.titleFa,level:e.level,pos:t.position})))});let i=[...l];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return{list:i.slice(0,t),label:n.label}}(t);return e?void es(e.list,`باشه! 🎯 ۵ سوال ${e.label} می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!`):void es()}let n=(0,A.D)(),l=(0,A.F)(),k={done:n,cefr:en,ctx:ee,name:l.name,stats:{done:Object.keys(n).length,streak:l.streak||0}},W=function(e,t={}){let n,l=e.trim(),i=t.ctx??null;if(!l)return null;if(/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(l))return T({text:`👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,link:{href:"/parents",label:"راهنمای کامل والدین 👪"},chips:["👶 نکته‌های کودکان","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},i);if(/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(l))return T({text:`🗣️ کتابچهٔ جمله‌های کاربردی: ${r.H.length+S.K.length} جملهٔ ضروری در ${r.Y.length+S.e.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝","🧭 مسیر صفر تا صد"]},i);if(/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(l)&&!/والدین|والد|کودک|بچه|فرزند/.test(l)){let e,t,n=b.j.reduce((e,t)=>e+t.lines.length,0),l=0;return a.f.forEach(e=>e.units.forEach(e=>{l+=e.questions.length})),T({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${(e=h.r.length,a.f.forEach(t=>t.units.forEach(t=>{e+=t.vocab.length})),e)} واژه)
📚 ${(t=0,a.f.forEach(e=>{t+=e.units.length}),t)} درس و داستان • ${l} تست
🧠 گرامر: ۹۰ درس کتاب + ${M.length} برگهٔ تکمیلی (a/an، much/many، نقل قول، موصولی…)
🗣️ ${r.H.length+S.K.length} جملهٔ کاربردی • ${n} جملهٔ موقعیتی در ${b.j.length} موقعیت
🧩 ${o.J.length} اصطلاح • ✍️ ${u.i.length} موضوع نوشتن • 💡 ${C.u.length} نکتهٔ یکتای یادگیری
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه

📱 راهنمای سریع اپ: \xabاز صفر شروع کن\xbb → beginner • \xabمسیر صفر تا صد\xbb → journey • \xabبرنامه امروز\xbb → برنامهٔ روز • \xabاز من آزمون بگیر\xbb → آزمون • \xabتدریس قدم‌به‌قدم\xbb → درس تعاملی

فقط بپرس! مثلاً: \xabمسیر صفر تا صد\xbb، \xabبرنامه ۳۰ روزه\xbb، \xabفرق a و an\xbb، \xabنقل قول چیه؟\xbb`,link:{href:"/journey",label:"مسیر کامل صفر تا صد 🧭"},chips:["🧭 مسیر صفر تا صد","📅 چالش ۳۰ روزه","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},i)}if(/نکته/.test(l)&&!/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(l)&&!/نکته.*آزمون|نکته.*گرامر/.test(l)){let e=(0,C.c)();return T({text:`${e.e} ${e.t}
${e.d}

📂 دسته: ${e.cat} • ${C.u.length} نکتهٔ یکتا در ۱۵ دسته`,link:{href:"/tips",label:`همهٔ ${C.u.length} نکته 💡`},chips:["یه نکته دیگه 💡","🧭 مسیر صفر تا صد","یه کلمه یادم بده 🎲"]},i)}if(/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(l)){let e=q.V.map(e=>`${e.emoji} ${e.cefr} (${e.titleFa}): ${e.hours} • ${e.words}`).join("\n");return T({text:`🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${e}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,link:{href:"/journey",label:"دیدن مسیر کامل A1 تا C2 🧭"},chips:["📅 چالش ۳۰ روزه","📅 برنامه امروز","🎯 تعیین سطح"]},i)}if(/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(l)){let e=q.O.slice(0,3).map(e=>`• روز ${e.day}: ${e.title} — ${e.task}`).join("\n");return T({text:`📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${e}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,link:{href:"/journey",label:"شروع چالش ۳۰ روزه 📅"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","یه کلمه یادم بده 🎲"]},i)}let s=!(n=l.trim())||/یعنی|معنی|ترجمه|املا|هجی/.test(n)?null:M.find(e=>e.pattern.test(n))??null;if(s){let e=s.examples.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return T({text:`🧠 ${s.titleFa} (${s.titleEn}) — سطح ${s.level}
فرمول: ${s.formula}
${s.explain}

مثال‌ها:
${e}

⚠️ اشتباه رایج: ${s.mistake}`,speakEn:s.examples[0]?.en,link:{href:"/grammar",label:"همهٔ گرامرها 🧠"},chips:["از من آزمون بگیر 📝","🧠 فهرست گرامر","📖 تدریس قدم‌به‌قدم"]},i)}if(/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(l))return T({text:`🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,link:{href:"/journey",label:"دیدن مسیر A1 تا C2 🧭"},chips:["🎯 تعیین سطح","💡 نکتهٔ آزمون","📖 تدریس قدم‌به‌قدم"]},i);if(/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(l))return T({text:`💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,link:{href:"/situations",label:"جمله‌های موقعیتی 🗣️"},chips:["🗣️ جمله‌های کاربردی","💡 نکتهٔ کاری","از من آزمون بگیر 📝"]},i);if(/لهجه|آمریکایی|بریتانیایی|american|british/.test(l))return T({text:`🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,link:{href:"/pronunciation",label:"تمرین تلفظ 🔊"},chips:["🔤 تلفظ کامل","🎵 یه شعر بخون","💡 یه نکته بگو"]},i);if(/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(l))return T({text:`🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,link:{href:"/placement",label:"شروع تعیین سطح 🎯"},chips:["🧭 مسیر صفر تا صد","📅 برنامه امروز","از من آزمون بگیر 📝"]},i);if(/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(l)){let e=m(t.done??{},t.cefr);return T({text:`📚 برای تو کتاب \xab${e.bookFa}\xbb و درس \xab${e.titleFa}\xbb را پیشنهاد می‌کنم${e.review?" (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)":""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["🎯 تعیین سطح","🧭 مسیر صفر تا صد","📅 برنامه امروز"]},i)}if(/معنی|ترجمه|یعنی/.test(l)){let e=l.replace(/[\u0600-\u06FF]/g," ").trim();if((e.match(/[A-Za-z][A-Za-z'’-]*/g)??[]).length>=2){let t=function(e){let t=e.match(/[A-Za-z][A-Za-z'’-]*/g)??[],n=[],l=0;for(let e of t){let t=E(e);t?(l+=1,n.push(`• ${e} = ${t.fa} ${t.emoji}`)):n.push(`• ${e} = ❓ (در واژه‌نامه نبود)`)}return{lines:n,known:l,total:t.length}}(e);if(t.known>0)return T({text:`🌐 ترجمهٔ کلمه‌به‌کلمهٔ \xab${e}\xbb:
${t.lines.join("\n")}

${t.known===t.total?"همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩":`از ${t.total} کلمه، ${t.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,speakEn:e,link:{href:"/dictionary",label:"دیکشنری تصویری 📖"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},i)}}return/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(l)?T({text:`❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},i):null}(t,k)??function(e,t={}){let n=e.trim(),l=t.ctx??null,k=(e,t)=>({...e,ctx:t});if(!n)return k({text:"یه چیزی بنویس تا کمکت کنم! 😊",chips:f},l);if(l?.kind==="word"){let e=E(l.en);if(e&&/مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(n)){let t=p(e.en,3).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return k({text:`📚 مثال اصلی: ${e.exEn}
(${e.exFa})

کلمات هم‌درس \xab${e.en}\xbb که با هم یادشان بگیری عالی می‌شود:
${t||"—"}`,speakEn:e.exEn,link:w(e),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l)}if(e&&/^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(n))return k({text:`🔊 بگو: ${e.en}
تلفظ: ${e.ph}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:e.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","یه کلمه دیگه 🎲"]},l);if(e&&/املا|هجی|اسپل/.test(n))return k({text:`✍️ املای \xab${e.en}\xbb:
${d(e.en)}

حرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,speakEn:d(e.en).replace(/-/g," "),chips:["تلفظش 🔊","کلمات مرتبط 🧩","از من آزمون بگیر 📝"]},l);if(e&&/(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(n)){let t=p(e.en,5).map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n");return k({text:`🧩 کلمات هم‌درس \xab${e.en}\xbb:
${t||"—"}

همه را با هم در درس \xab${e.unitFa}\xbb یاد بگیر 👇`,link:w(e),chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲","یه داستان بگو 📖"]},l)}}if(l?.kind==="grammar"&&/ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(n)){let e=g(l.level,l.pos);if(e){let{b:t,u:n}=e,a=n.gExplain.split(".")[0]+".";return k({text:`🧠 خیلی ساده: ${a}
مثال: ${n.gEx[0]?.en} یعنی \xab${n.gEx[0]?.fa}\xbb
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},l)}}if(l?.kind==="grammar"&&/توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(n)){let e=g(l.level,l.pos);if(e){let{b:t,u:n}=e,a=n.gEx.map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🧠 ${n.gFa} — توضیح کامل:
${n.gExplain}

همه مثال‌ها:
${a}`,speakEn:n.gEx[0]?.en,link:{href:`/learn/${100*t.level+n.position}`,label:`تمرین در درس \xab${n.titleFa}\xbb 📖`},chips:["از من آزمون بگیر 📝","یه داستان بگو 📖"]},l)}}if(/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(n))return k({text:`🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,link:{href:"/beginner",label:"راهنمای کامل صفر تا صد 🚀"},chips:["🔤 فونیکس","🗺️ نقشه راه","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(n)&&!(E(n)??x(n))){let e=(0,s.Q)();return k({text:`🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${e.t} — ${e.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(n))return k({text:`👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,speakEn:"Hi! My name is Ali. I am ten. I like football. I can swim!",link:{href:"/phrases",label:"جمله‌های کاربردی 🗣️"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(n))return k({text:`📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,speakEn:"I wake up at seven. I eat breakfast. I go to school.",link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(n))return k({text:`🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/tips",label:"همه نکته‌های طلایی 💡"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(n))return k({text:`🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(n))return k({text:`🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,link:{href:"/beginner",label:"از صفر شروع کن 🚀"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز","💡 یه نکته بگو"]},l);if(/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(n)){let e=m(t.done??{},t.cefr);return k({text:`📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: \xab${e.titleFa}\xbb از ${e.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,link:{href:`/learn/${100*e.level+e.pos}`,label:`ادامه \xab${e.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه","💡 یه نکته بگو"]},l)}if(/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(n))return k({text:`🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,link:{href:"/listening",label:"تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","✍️ تمرین نوشتن"]},l);if(/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(n)){let e=s.v.filter(e=>"🔤 تلفظ"===e.cat),t=e.length?e[Math.floor(Math.random()*e.length)]:(0,s.Q)();return k({text:`🔤 نکته تلفظ امروز:
${t.e} ${t.t}
${t.d}`,link:{href:"/phonics",label:"فونیکس کامل 🔤"},chips:["🔤 فونیکس","🎵 یه شعر بخون","یه کلمه یادم بده 🎲"]},l)}if(/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(n))return k({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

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

فقط بپرس! مثلاً: \xabبرنامه امروز\xbb، \xabاز صفر شروع کن\xbb، \xabتو رستوران چی بگم؟\xbb`,link:{href:"/tutor",label:"معلم هوشمند 🦉"},chips:f},l);if(/^(سلام|hi|hello|درود|hey)/i.test(n))return k({text:"سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",chips:f},l);let C=n.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);if(C){let e=C[1].replace(/[؟?!.]+$/,"").trim(),t=E(e);if(t)return k({text:`🌐 به انگلیسی: ${t.en}
معنی: \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})
${v(t)}`,speakEn:t.exEn,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","جمله بساز باهاش ✍️"]},{kind:"word",en:t.en});let n=(0,b.n)(e);if(n){let t=n.lines.slice(0,3).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🗣️ برای \xab${e}\xbb این جمله‌ها را استفاده کن:
${t}

همهٔ جمله‌های \xab${n.titleFa}\xbb 👇`,speakEn:n.lines[0]?.en,link:{href:`/situations#${n.id}`,label:`دیدن \xab${n.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}return k({text:`🤔 برای \xab${e}\xbb معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,link:{href:"/vocabulary",label:"جست‌وجو در واژه‌نامه 🗂️"},chips:["🗂️ واژه‌های موضوعی","یه کلمه یادم بده 🎲"]},l)}if(/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(n)){let e=h.D.slice(0,6).map(e=>`${e.emoji} ${e.titleFa}`).join(" • ");return k({text:`🗂️ واژه‌نامهٔ موضوعی: ${h.r.length} واژهٔ تازه در ${h.D.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!
مثل: ${e} …

همه با تلفظ، معنی و مثال. برو ببین!`,link:{href:"/vocabulary",label:"باز کردن واژه‌نامهٔ موضوعی 🗂️"},chips:["🗣️ جمله‌های موقعیتی","🎧 تمرین شنیداری","یه کلمه یادم بده 🎲"]},l)}if(/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(n)){let e=(0,b.n)(n)??(0,b.Q)(),t=e.lines.slice(0,4).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🗣️ موقعیت \xab${e.titleFa}\xbb — ۴ جملهٔ کلیدی:
${t}

${e.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,speakEn:e.lines[0]?.en,link:{href:`/situations#${e.id}`,label:`دیدن \xab${e.titleFa}\xbb 🗣️`},chips:["🗂️ واژه‌های موضوعی","✍️ تمرین نوشتن","از من آزمون بگیر 📝"]},l)}if(/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(n))return k({text:`✍️ تمرین نوشتن: ${u.i.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!
مثلاً: \xab${u.i[0].titleFa}\xbb و \xab${u.i[u.i.length-1].titleFa}\xbb`,link:{href:"/writing",label:"شروع تمرین نوشتن ✍️"},chips:["🎧 تمرین شنیداری","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(n))return k({text:`🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,link:{href:"/listening",label:"شروع تمرین شنیداری 🎧"},chips:["🗂️ واژه‌های موضوعی","🗣️ جمله‌های موقعیتی","از من آزمون بگیر 📝"]},l);if(/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(n))return k({text:`📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["📅 برنامه امروز","🗂️ واژه‌های موضوعی","🎧 تمرین شنیداری"]},l);if(/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(n)){let e=0,t=0,n=0;a.f.forEach(l=>l.units.forEach(l=>{e+=l.vocab.length,t+=1,n+=l.questions.length}));let i=b.j.reduce((e,t)=>e+t.lines.length,0);return k({text:`📊 محتوای لینگو فمیلی:
• 🗂️ ${e+h.r.length} واژه (${e} کتاب + ${h.r.length} موضوعی)
• 📖 ${t} درس و داستان
• 📝 ${n} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${r.H.length} جملهٔ کاربردی + ${i} جملهٔ موقعیتی در ${b.j.length} موقعیت
• 🧩 ${o.J.length} اصطلاح • 💡 ${s.v.length} نکته • ✍️ ${u.i.length} موضوع نوشتن`,link:{href:"/vocabulary",label:"دیدن واژه‌نامه 🗂️"},chips:["🗺️ نقشه راه","📅 برنامه هفتگی","از من آزمون بگیر 📝"]},l)}if(n.includes("کلمه روز")||n.includes("کلمه امروز")){let e=j();return k({text:`🌟 کلمه امروز: ${e.en} یعنی \xab${e.fa}\xbb
تلفظ: ${e.ph}
مثال: ${e.exEn}
(${e.exFa})`,speakEn:e.en,link:w(e),chips:["تلفظش 🔊","مثال بیشتر 📚","از من آزمون بگیر 📝"]},{kind:"word",en:e.en})}if(/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(n)||n.includes("یادم بده")){let e,t=(e=$())[Math.floor(Math.random()*e.length)];return k({text:`🎲 کلمه شانسی: ${t.en} یعنی \xab${t.fa}\xbb
تلفظ: ${t.ph}
مثال: ${t.exEn}
(${t.exFa})`,speakEn:t.en,link:w(t),chips:["تلفظش 🔊","مثال بیشتر 📚","یه داستان بگو 📖"]},{kind:"word",en:t.en})}if(n.includes("مرسی")||n.includes("ممنون")||n.includes("تشکر"))return k({text:"خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟",chips:f},l);if(n.includes("تلفظ مثال")||"🔊"===n)return k({text:"باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂",chips:f},l);let M=function(e){let t=e.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);if(!t)return null;let n=e=>e.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g,"").trim(),l=n(t[1]),a=n(t[2]);return l&&a?[l,a]:null}(n);if(M){let e=E(M[0]),t=E(M[1]);if(e&&t)return k({text:`⚖️ فرق \xab${e.en}\xbb و \xab${t.en}\xbb:
• ${e.en} یعنی \xab${e.fa}\xbb ${e.emoji}
  مثال: ${e.exEn}
• ${t.en} یعنی \xab${t.fa}\xbb ${t.emoji}
  مثال: ${t.exEn}

ترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,speakEn:`${e.en}. ${t.en}.`,chips:["جمله بساز باهاشون ✍️","از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:e.en});let n=e??t,l=e?M[1]:M[0];if(n)return k({text:`⚖️ \xab${l}\xbb هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی \xab${n.en}\xbb را خوب بلدم:
• ${n.en} یعنی \xab${n.fa}\xbb ${n.emoji}
  مثال: ${n.exEn}

اگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,speakEn:n.en,chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝"]},{kind:"word",en:n.en})}if(/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(n)){let e=n.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/),t=(e?.[1]||e?.[2]||"").replace(/[؟?!.]+$/,"").trim(),l=t?E(t):null;if(l)return k({text:`✍️ با \xab${l.en}\xbb جمله بساز:
الگو: ${l.exEn}
(${l.exFa})

حالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,speakEn:l.exEn,chips:["مثال بیشتر 📚","تلفظش 🔊","از من آزمون بگیر 📝"]},{kind:"word",en:l.en})}{let e=n.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);if(e&&!l&&!/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(n)){let t=E(e[1]);if(t)return k({text:`✍️ املای \xab${t.en}\xbb:
${d(t.en)}

حرف‌به‌حرف با من تکرار کن و بنویسش!`,speakEn:d(t.en).replace(/-/g," "),chips:["تلفظش 🔊","مثال بیشتر 📚"]},{kind:"word",en:t.en})}}if(/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(n)){let e=m(t.done??{},t.cefr);return k({text:`🗺️ قدم بعدی پیشنهادی من:
\xab${e.titleFa}\xbb از ${e.bookFa}${e.review?"\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)":""}

فرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗺️ نقشه راه","از من آزمون بگیر 📝"]},l)}if(/سطح من|سطحم/.test(n)){let e=t.cefr;return k({text:e?`🎯 آخرین سطح ثبت‌شده تو ${e} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.`:"🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",link:{href:"/placement",label:"تعیین سطح ۳ دقیقه‌ای 🎯"},chips:["🗺️ نقشه راه","از کجا شروع کنم؟ 🗺️"]},l)}if(/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(n))return k({text:"🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",link:{href:"/roadmap",label:"دیدن نقشه راه 🗺️"},chips:["از کجا شروع کنم؟ 🗺️","💡 یه نکته بگو","📖 تدریس قدم‌به‌قدم"]},l);if(/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(n)){let e=(0,s.Q)();return k({text:`${e.e} ${e.t}
${e.d}`,link:{href:"/tips",label:`همه ${s.v.length} نکته 💡`},chips:["یه نکته دیگه 💡","🗺️ نقشه راه","یه کلمه یادم بده 🎲"]},l)}if(/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(n)){let e=m(t.done??{},t.cefr),n=j();return k({text:`📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس \xab${e.titleFa}\xbb (${e.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${n.en} یعنی \xab${n.fa}\xbb
بزن بریم! 💪`,link:{href:`/learn/${100*e.level+e.pos}`,label:`شروع \xab${e.titleFa}\xbb 🚀`},chips:["📖 تدریس قدم‌به‌قدم","🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(n)){let e=(0,s.Q)(),n=t.name&&"زبان‌آموز"!==t.name?t.name:"عزیزم";return k({text:`🤗 اشکالی ندارد ${n}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${e.t}: ${e.d}
یک قدم کوچک بردار 👇`,link:{href:"/games",label:"یه بازی ۲ دقیقه‌ای 🎮"},chips:["📅 برنامه امروز","💡 یه نکته بگو","یه داستان بگو 📖"]},l)}if(/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(n))return k({text:`🦉 من \xabاستاد هوهو\xbb هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,chips:["📅 برنامه امروز","یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l);{let e=n.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);if(e){let t=E(e[1]);if(t)return k({text:`🔊 بگو: ${t.en}
تلفظ: ${t.ph}
مثال: ${t.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,speakEn:t.en,chips:["املاش چیه؟ ✍️","مثال بیشتر 📚","کلمات مرتبط 🧩"]},{kind:"word",en:t.en})}}if(/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(n))return k({text:`🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,link:{href:"/phrases",label:"باز کردن کتابچه 🗣️"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l);if(!/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)&&/^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(n)&&/\s/.test(n.trim())&&n.trim().length>=6){var q;let e,t,a,i,s=(q=n.trim(),e=[],a=t=q.replace(/\s+/g," ").trim(),/\bi\b/.test(a)&&(a=a.replace(/\bi\b/g,"I"),e.push("«i» تنها همیشه بزرگ نوشته می‌شود: I")),i=a,(a=a.replace(/\bdont\b/gi,"don't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\bim\b/gi,"I'm"))!==i&&e.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm"),/^[a-z]/.test(a)&&(a=a[0].toUpperCase()+a.slice(1),e.push("اول جمله با حرف بزرگ شروع می‌شود")),/[.?!]$/.test(a)||(a+=".",e.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم")),{text:a,notes:e,changed:a!==t});return s.changed?k({text:`✍️ جمله‌ات را تصحیح کردم:
✅ ${s.text}
${s.notes.map(e=>`• ${e}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,speakEn:s.text,chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l):k({text:`🌟 جمله‌ات عالی است: \xab${n.trim()}\xbb
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,speakEn:n.trim(),chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l)}if(/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(n))return k({text:`🚫 ۲۰ اشتباه رایج ما ایرانی‌ها اینجاست: از \xabI am agree\xbb تا \xabmore better\xbb — با شکل درست و توضیح فارسی!`,link:{href:"/mistakes",label:"دیدن اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی"]},l);if(/راهنمای والدین|برای والدین|پدر و مادر/.test(n))return k({text:`👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو"]},l);if(/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(n))return k({text:`🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/صفت‌ها|adjectives|دنیای صفت/.test(n)||/صفت/.test(n)&&!/تفضیلی|عالی|مقایسه|برترین/.test(n))return k({text:`🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,link:{href:"/adjectives",label:"یادگیری صفت‌ها 🌈"},chips:["از من آزمون بگیر 📝","🔗 متضادها"]},l);if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=F(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["ساده‌تر بگو 🧠","توضیح بیشتر 🧠","از من آزمون بگیر 📝"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(n)){let e=function(){let e=0,t=0;try{let n=(0,i.U)();a.f.forEach(l=>l.units.forEach(a=>a.vocab.forEach(a=>{t++;let i=n[`${l.slug}:${a.en}`];(!i||Date.now()>=i.next)&&e++})))}catch{t=720,e=720}return{due:e,total:t}}(),n=m(t.done??{},t.cefr);return k({text:`⏳ مرور امروزت: ${e.due} کارت از ${e.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس \xab${n.titleFa}\xbb (${n.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,link:{href:"/flashcards",label:"شروع مرور 🃏"},chips:["📅 برنامه امروز","🗣️ جمله‌های کاربردی"]},l)}if(/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(n)){let e=t.stats??{done:Object.keys(t.done??{}).length,streak:0},n=m(t.done??{},t.cefr);return k({text:`📊 وضعیت تو: ${e.done} از ۹۰ درس (${Math.round(e.done/90*100)}٪) • 🔥 استریک ${e.streak} روزه
قدم بعدی: \xab${n.titleFa}\xbb از ${n.bookFa} 👇
ادامه بده قهرمان! 💪`,link:{href:`/learn/${100*n.level+n.pos}`,label:`ادامه \xab${n.titleFa}\xbb 🚀`},chips:["📅 برنامه امروز","🗺️ نقشه راه"]},l)}if(/قصه شب|لالایی|قصه خواب|داستان شب/.test(n)){let e=a.f[Math.floor(2*Math.random())],t=e.units[Math.floor(Math.random()*e.units.length)],n=t.storyEn.split(/(?<=[.!?])\s+/).slice(0,3).join(" "),l=t.storyFa.split(/(?<=[.!?؟])\s+/).slice(0,2).join(" ");return k({text:`🌙 قصه شب: \xab${t.sFaTitle}\xbb
${n}
${l}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,speakEn:n,link:{href:`/learn/${100*e.level+t.position}`,label:"خواندن کامل فردا 📖"},chips:["یه داستان دیگه 📖","📅 برنامه امروز"]},{kind:"story",level:e.level,pos:t.position})}if(/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(n))return k({text:`🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,link:{href:"/numbers",label:"باز کردن اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(n))return k({text:`📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["یه داستان بگو 📖","📅 برنامه امروز"]},l);if(/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(n)){let e=function(e=5){let t=[];try{let n=(0,i.U)();a.f.forEach(l=>l.units.forEach(a=>a.vocab.forEach(a=>{if(t.length>=e)return;let i=n[`${l.slug}:${a.en}`];i&&(i.box??0)===0&&t.push({en:a.en,fa:a.fa})}))),a.f.forEach(l=>l.units.forEach(a=>a.vocab.forEach(a=>{t.length>=e||n[`${l.slug}:${a.en}`]||t.some(e=>e.en===a.en)||t.push({en:a.en,fa:a.fa})})))}catch{}return t.slice(0,e)}(5);return 0===e.length?k({text:`🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["📅 برنامه امروز"]},l):k({text:`🧠 این کلمات بیشتر اذیتت می‌کنند:
${e.map(e=>`• ${e.en} یعنی \xab${e.fa}\xbb`).join("\n")}

همین حالا مرورش کن! 👇`,link:{href:"/flashcards",label:"مرور فلش‌کارت 🃏"},chips:["📅 برنامه امروز","از من آزمون بگیر 📝"]},l)}if(/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(n)){let e=new Date,t=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"][e.getDay()],n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e.getDay()];return k({text:`📅 امروز ${t} است!
به انگلیسی: ${n}
حالا بلند بگو: Today is ${n}! 🗣️`,speakEn:`Today is ${n}!`,chips:["🔢 اعداد و رنگ‌ها","🗣️ جمله‌های کاربردی"]},l)}if(/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(n)){let e=I[Math.floor(Math.random()*I.length)];return k({text:`🎵 ${e.t}:
${e.en}
(${e.fa})

با من بلند بخوان! 🎤`,speakEn:e.en,chips:["یه شعر دیگه 🎵","🔤 فونیکس","یه داستان بگو 📖"]},l)}if(/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(n))return k({text:`🔢 بشماریم: One, Two, Three, Four, Five!
یک، دو، سه، چهار، پنج!
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,speakEn:"One, two, three, four, five!",link:{href:"/numbers",label:"دنیای اعداد 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|زمانهای انگلیسی|tenses/.test(n))return k({text:`🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,link:{href:"/tenses",label:"یادگیری زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝"]},l);if(/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(n))return k({text:`💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,link:{href:"/dialogues",label:"تمرین مکالمه 💬"},chips:["🗣️ جمله‌های کاربردی","📅 برنامه امروز"]},l);if(/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(n))return k({text:`🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,link:{href:"/phonics",label:"رفتن به فونیکس 🔤"},chips:["یه شعر بخون 🎵","یه کلمه یادم بده 🎲"]},l);if(/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(n))return k({text:`📕 ۴۰ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی و تلفظ — مهم‌ترین‌ها برای گذشته!`,link:{href:"/irregular",label:"جدول افعال 📕"},chips:["از من آزمون بگیر 📝","🕰️ زمان‌ها"]},l);{let e=n.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);if(e){let t=e[1].replace(/[؟?!.]+$/,"").trim(),n=function(e){let t=e.toLowerCase().trim();for(let n of N)if(n[0]===t||n[2]===t||n[1].includes(e.trim())||n[3].includes(e.trim()))return n;return null}(t);if(n)return k({text:`🔗 \xab${t}\xbb:
• ${n[0]} یعنی \xab${n[1]}\xbb 🤝
• ${n[2]} یعنی \xab${n[3]}\xbb ⚡

متضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,speakEn:`${n[0]}. ${n[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l);let a=N[Math.floor(Math.random()*N.length)];return k({text:`🤔 برای \xab${t}\xbb جفت آماده ندارم، ولی این جفت معروف را ببین:
• ${a[0]} یعنی \xab${a[1]}\xbb 🤝
• ${a[2]} یعنی \xab${a[3]}\xbb ⚡`,speakEn:`${a[0]}. ${a[2]}.`,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},l)}}if(/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(n))return k({text:"❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.",link:{href:"/wh-questions",label:"یادگیری کلمات پرسشی ❓"},chips:["از من آزمون بگیر 📝","💬 مکالمه کوتاه"]},l);if(/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(n))return k({text:`🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,link:{href:"/phonics",label:"حروف ساکت در فونیکس 🔤"},chips:["یه شعر بخون 🎵","از من آزمون بگیر 📝"]},l);{let e=n.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);if(e){let t,n=e[1].trim(),a=(t=n.toLowerCase().trim(),$().find(e=>e.en.toLowerCase()===t)??null);if(a)return k({text:`✅ آفرین! املای \xab${a.en}\xbb کاملاً درست است!
یعنی \xab${a.fa}\xbb ${a.emoji}
مثال: ${a.exEn}`,speakEn:a.en,chips:["از من آزمون بگیر 📝","یه کلمه دیگه 🎲"]},{kind:"word",en:a.en});let s=function(e,t=2){let n=e.toLowerCase().trim(),l=null,a=99;for(let e of $()){let t=(0,i.W)(n,e.en.toLowerCase());t<a&&(a=t,l=e)}return a<=t?l:null}(n);return s?k({text:`🔍 نزدیک بود! \xab${n}\xbb غلط است.
✅ درستش: ${s.en} یعنی \xab${s.fa}\xbb
مثال: ${s.exEn}`,speakEn:s.en,chips:["املاش چیه؟ ✍️","از من آزمون بگیر 📝"]},{kind:"word",en:s.en}):k({text:`🤔 \xab${n}\xbb را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,chips:["یه کلمه یادم بده 🎲","🗣️ جمله‌های کاربردی"]},l)}}if(/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(n)){let e=E(n)??x(n);if(e)return k({text:`🔊 ${e.en}
تلفظ: ${e.ph}
معنی: \xab${e.fa}\xbb
مثال: ${e.exEn}
(${e.exFa})

تلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,speakEn:e.en,link:w(e),chips:["مثال بیشتر 📚","از من آزمون بگیر 📝","🔤 تلفظ کامل"]},{kind:"word",en:e.en})}if(/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(n))return k({text:`💪 دربارهٔ انگیزه و ترس:
• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.
• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.
• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.
• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.

📚 از \xab🚀 از صفر شروع کن\xbb بپرس تا برنامه کامل را ببینی!`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["🚀 از صفر شروع کن","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(n))return k({text:`⚡ یادگیری سریع‌تر:
• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.
• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.
• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.
• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.

📅 \xabبرنامه هفتگی\xbb را بخواه تا برنامهٔ ۷ روزه بگیر!`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","یه کلمه یادم بده 🎲","از من آزمون بگیر 📝"]},l);if(/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(n))return k({text:`🃏 فلش‌کارت با تکرار هوشمند (لایتنر):
• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.
• روزی ۵ کارت جدید + مرور قبلی کافی است.
• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.

🃏 برو به \xabفلش‌کارت\xbb و شروع کن!`,link:{href:"/flashcards",label:"فلش‌کارت 🃏"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🗂️ واژه‌های موضوعی"]},l);if(/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(n))return k({text:`✍️ تمرین نوشتن:
• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).
• تصحیح فوری را در \xabتمرین نوشتن\xbb بگیر.
• اشتباهاتت را در \xabاشتباه‌ها\xbb ببین و دوباره تمرین کن.

✍️ برو به \xabتمرین نوشتن\xbb و یک پاراگراف کوتاه بنویس!`,link:{href:"/writing",label:"تمرین نوشتن ✍️"},chips:["🚫 اشتباه‌های رایج","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(n))return k({text:`💬 مکالمه و داستان:
• \xabتو رستوران چی بگم؟\xbb یا \xabتو هتل چی بگم؟\xbb بپرس تا جمله‌های موقعیتی بدهم.
• \xabیه داستان بگو\xbb بپرس تا داستان کوتاه با معنی بگیرم.
• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.

🗣️ بپرس: \xabتو رستوران چی بگم؟\xbb`,link:{href:"/dialogues",label:"مکالمه‌های کوتاه 💬"},chips:["🗣️ تو رستوران چی بگم؟","یه داستان بگو 📖","از من آزمون بگیر 📝"]},l);if(/زمان‌ها|tenses|گذشت|آینده|حال/.test(n))return k({text:`🕰️ زمان‌ها:
• حال ساده: I work. (روزمره)
• حال استمراری: I am working. (همین حالا)
• گذشته ساده: I worked. (تاریخ)
• آینده: I will work / I am going to work.

🕰️ فهرست کامل زمان‌ها را در \xabزمان‌ها\xbb ببین!`,link:{href:"/tenses",label:"زمان‌های انگلیسی 🕰️"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","🧠 گرامر"]},l);if(/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(n))return k({text:`📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,link:{href:"/stories",label:"فهرست داستان‌ها 📚"},chips:["📖 یه داستان بگو","🗂️ واژه‌های موضوعی","از من آزمون بگیر 📝"]},l);if(/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(n))return k({text:`🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,link:{href:"/flashcards",label:"شروع فلش‌کارت 🃏"},chips:["💡 یه نکته بگو","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/حال کامل|present perfect|خورده‌ام|تجربه/.test(n))return k({text:`🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/شرطی|conditional|if .* would/.test(n))return k({text:`🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/مجهول|passive|被動|معلوم/.test(n))return k({text:`🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,link:{href:"/grammar",label:"فهرست گرامر 🧠"},chips:["🧠 فهرست گرامر","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},l);if(/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(n))return k({text:`📱 راهنمای استفاده از اپ لینگو فمیلی:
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
از \xab📅 برنامه امروز\xbb شروع کن! 💪`,link:{href:"/roadmap",label:"نقشه راه 🗺️"},chips:["📅 برنامه امروز","🚀 از صفر شروع کن","🦉 معلم هوشمند"]},l);if(/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(n))return k({text:`👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,link:{href:"/beginner",label:"راهنمای صفر تا صد 🚀"},chips:["👨‍👩‍👧 راهنمای والدین","🗺️ نقشه راه","📅 برنامه امروز"]},l);if(/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(n))return k({text:`👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,link:{href:"/parents",label:"راهنمای والدین 👪"},chips:["🗺️ نقشه راه","💡 یه نکته بگو","📅 برنامه امروز"]},l);if(/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(n))return k({text:`⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه هفتگی","🚀 از صفر شروع کن","💡 یه نکته بگو"]},l);if(/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(n))return k({text:`📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,link:{href:"/tenses",label:"زمان‌ها 🕰️"},chips:["🗣️ جمله‌های کاربردی","🧠 فهرست گرامر","📅 برنامه امروز"]},l);if(/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(n))return k({text:`❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کогда), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,link:{href:"/wh-questions",label:"کلمات پرسشی ❓"},chips:["🗣️ جمله‌های کاربردی","💬 مکالمه کوتاه","از من آزمون بگیر 📝"]},l);if(/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(n))return k({text:`🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,link:{href:"/mistakes",label:"اشتباه‌های رایج 🚫"},chips:["از من آزمون بگیر 📝","🗣️ جمله‌های کاربردی","🧠 فهرست گرامر"]},l);if(/خواب|sleep|استراحت|مغز/.test(n))return k({text:`😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,link:{href:"/tips",label:"همهٔ نکته‌های طلایی 💡"},chips:["📅 برنامه امروز","💡 یه نکته بگو","🗺️ نقشه راه"]},l);if(/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(n))return k({text:`🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝","🔢 اعداد و رنگ‌ها"]},l);if(/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(n))return k({text:`📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);if(/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(n))return k({text:`⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,speakEn:"It's three o'clock!",link:{href:"/numbers",label:"اعداد و رنگ‌ها 🔢"},chips:["🗣️ جمله‌های کاربردی","از من آزمون بگیر 📝"]},l);let S=E(n);if(S)return k({text:`📖 ${S.en}
معنی: \xab${S.fa}\xbb
تلفظ: ${S.ph}
مثال: ${S.exEn}
(${S.exFa})
${v(S)}`,speakEn:S.en,link:w(S),chips:["تلفظش 🔊","مثال بیشتر 📚","املاش چیه؟ ✍️"]},{kind:"word",en:S.en});if(/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(n)){let e=F(n);if(e){let t=e.u.gEx.slice(0,2).map(e=>`• ${e.en}
  ${e.fa}`).join("\n");return k({text:`🧠 ${e.u.gFa} (${e.u.gEn})
${e.u.gExplain}

مثال‌ها:
${t}

📚 از درس \xab${e.u.titleFa}\xbb`,speakEn:e.u.gEx[0]?.en,link:{href:`/learn/${100*e.b.level+e.u.position}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["توضیح بیشتر 🧠","از من آزمون بگیر 📝","یه داستان بگو 📖"]},{kind:"grammar",level:e.b.level,pos:e.u.position})}}if(n.includes("داستان")||n.includes("قصه")){let e,t,l,i,s=(e=y(n),t=-1,l=0,i=0,(a.f.forEach((n,a)=>n.units.forEach((n,s)=>{let r=`${n.sFaTitle} ${n.sEnTitle} ${n.titleFa} ${n.themeFa}`,o=0;for(let t of e)t.length>1&&r.includes(t)&&(o+=2*t.length);o>t&&(t=o,l=a,i=s)})),t<2)?null:{b:a.f[l],u:a.f[l].units[i]});if(s){let e=s.u.storyEn.split(".")[0]+".";return k({text:`📖 \xab${s.u.sFaTitle}\xbb (${s.u.sEnTitle})
${e}
${s.u.storyFa.split(".")[0]}.

ادامه‌اش را در درس بخوان! 👇`,speakEn:e,link:{href:`/learn/${100*s.b.level+s.u.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝","یه کلمه یادم بده 🎲"]},{kind:"story",level:s.b.level,pos:s.u.position})}let r=a.f[Math.floor(Math.random()*a.f.length)],o=r.units[Math.floor(Math.random()*r.units.length)],h=o.storyEn.split(".")[0]+".";return k({text:`📖 بذار یه داستان برات بگویم: \xab${o.sFaTitle}\xbb
${h}
${o.storyFa.split(".")[0]}.`,speakEn:h,link:{href:`/learn/${100*r.level+o.position}`,label:`خواندن کامل داستان 📖`},chips:["یه داستان دیگه 📖","از من آزمون بگیر 📝"]},{kind:"story",level:r.level,pos:o.position})}let T=function(e){let t=e.replace(/[۰-۹]/g,e=>c[e]??e).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)),n=null,l=t.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);if(l?n=Math.min(5,Math.max(0,parseInt(l[1],10))):/استارتر|starter/i.test(t)&&(n=0),null===n)return null;let a=t.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);return a?{level:n,pos:Math.min(15,Math.max(1,parseInt(a[1],10)))}:null}(n);if(T){let e=g(T.level,T.pos);if(e){let t=100*e.b.level+e.u.position;if(/آزمون|تست|کوییز|امتحان|سوال/.test(n)){let t=function(e,t,n=5){let l=g(e,t);if(!l)return[];let a=[...l.u.questions.map(e=>({...e,bookFa:l.b.titleFa,unitFa:l.u.titleFa,level:l.b.level,pos:l.u.position}))];for(let e=a.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return a.slice(0,n)}(e.b.level,e.u.position,5);if(t.length)return{...k({text:`🎯 باشه! ۵ سوال از درس \xab${e.u.titleFa}\xbb (${e.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:t}}return k({text:`📖 درس \xab${e.u.titleFa}\xbb (${e.u.titleEn}) از کتاب ${e.b.titleFa}
🎯 موضوع: ${e.u.themeFa}
🔤 ${e.u.vocab.length} واژه • 📝 ${e.u.questions.length} تست
📚 داستان: \xab${e.u.sFaTitle}\xbb
🧠 گرامر: ${e.u.gFa}

می‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,link:{href:`/learn/${t}`,label:`رفتن به درس \xab${e.u.titleFa}\xbb 📖`},chips:["📖 تدریس قدم‌به‌قدم",`آزمون درس ${e.u.position} کتاب ${e.b.level} 📝`,"یه کلمه یادم بده 🎲"]},l)}}if(/اشتباه|غلط/.test(n)&&!/املا|هجی|اسپل/.test(n)){let e=function(e=5){try{if(!window.localStorage)return[];let t=new Set;for(let e=0;e<window.localStorage.length;e++){let n=window.localStorage.key(e)||"";if(n.startsWith("lf_miss_"))try{JSON.parse(window.localStorage.getItem(n)||"[]").forEach(e=>{e&&e.qEn&&t.add(e.qEn)})}catch{}}if(!t.size)return[];let n=[];a.f.forEach(e=>e.units.forEach(l=>l.questions.forEach(a=>{t.has(a.qEn)&&n.push({...a,bookFa:e.titleFa,unitFa:l.titleFa,level:e.level,pos:l.position})})));let l=[...n];for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}return l.slice(0,e)}catch{return[]}}(5);return e.length?{...k({text:`🎯 پیداشون کردم! ${e.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,chips:["📖 تدریس قدم‌به‌قدم","از من آزمون بگیر 📝"]},l),startQuiz:e}:k({text:"هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",link:{href:"/books",label:"رفتن به کتاب‌ها 📚"},chips:["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه کلمه یادم بده 🎲"]},l)}let A=x(n);if(A)return k({text:`🔍 منظورت \xab${A.en}\xbb بود؟
معنی: \xab${A.fa}\xbb
تلفظ: ${A.ph}
مثال: ${A.exEn}
(${A.exFa})
${v(A)}`,speakEn:A.en,link:w(A),chips:["یه کلمه دیگه 🎲","از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم"]},{kind:"word",en:A.en});let W="• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";return l?.kind==="word"?W=`• \xabتلفظش\xbb یا \xabاملاش چیه؟\xbb بپرس
• \xabمثال بیشتر\xbb یا \xabکلمات مرتبط\xbb بخواه
• \xabیه کلمه دیگه\xbb یا \xabاز من آزمون بگیر\xbb بگو`:l?.kind==="grammar"?W=`• \xabساده‌تر بگو\xbb یا \xabتوضیح بیشتر\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه داستان بگو\xbb بگو`:l?.kind==="story"&&(W=`• \xabادامه داستان\xbb یا \xabیه داستان دیگه\xbb بخواه
• \xabاز من آزمون بگیر\xbb یا \xabیه کلمه یادم بده\xbb بگو`),k({text:`هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:
${W}
یا \xab🚀 از صفر شروع کن\xbb را بگو تا راهنمای کامل را ببینی!`,chips:[...f,"🚀 از صفر شروع کن","🗺️ نقشه راه","✍️ تمرین نوشتن","🎧 تمرین شنیداری"]},l)}(t,k);et(W.ctx),ei({role:"tutor",text:W.text,speakEn:W.speakEn,link:W.link}),D(W.chips),W.speakEn&&(0,A.j)(W.speakEn),W.startQuiz&&W.startQuiz.length&&es(W.startQuiz)},eu=e=>{if(!Q||null!==Q.picked||Q.fin)return;let t=e===Q.list[Q.i].answer;t&&(0,A.P)(10,"tutor"),V({...Q,picked:e,score:t?Q.score+1:Q.score})};(0,n.useEffect)(()=>{let e=e=>{let t=e.target;if(t&&("INPUT"===t.tagName||"TEXTAREA"===t.tagName))return;let n=["1","2","3","4"].indexOf(e.key);if(!(n<0)){if(Q&&!Q.fin&&null===Q.picked&&n<Q.list[Q.i].options.length)return void eu(n);if(J&&null===J.picked){let e=J.steps[J.i];n<("wq"===e.t?e.options.length:"sq"===e.t||"gq"===e.t?e.q.options.length:0)&&er(n)}}};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)});let ec=Q&&!Q.fin?Q.list[Q.i]:null;return(0,t.jsxs)("div",{className:"max-w-3xl mx-auto px-4 py-6",children:[(0,t.jsxs)("div",{className:"rounded-[2rem] overflow-hidden border shadow-xl bg-white",children:[(0,t.jsxs)("div",{className:"btn-magic text-white px-6 py-4 flex items-center gap-3",children:[(0,t.jsx)("span",{className:"text-4xl anim-wiggle inline-block",children:"🦉"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"font-black text-lg",children:"استاد هوهو — معلم هوشمند تو"}),(0,t.jsx)("div",{className:"text-[11px] text-white/75 font-bold",children:"۹۴۰ واژه • ۹۰ درس • مسیر A1 تا C2 • موقعیت‌ها • نوشتن • شنیداری • تصحیح جمله ✍️"})]}),(0,t.jsx)("span",{className:"mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full",children:"● آنلاین"})]}),(0,t.jsxs)("div",{className:"h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute",children:[e.map((e,n)=>(0,t.jsxs)("div",{className:`flex ${"user"===e.role?"justify-start flex-row-reverse":"justify-start"}`,children:[(0,t.jsx)("span",{className:"text-2xl ml-2 shrink-0",children:"user"===e.role?"🧒":"🦉"}),(0,t.jsxs)("div",{className:`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${"user"===e.role?"btn-magic text-white":"bg-white border"}`,children:[(0,t.jsx)("div",{className:"font-bold",children:e.text}),(0,t.jsxs)("div",{className:"mt-1.5 flex gap-1.5 flex-wrap",children:[e.speakEn&&(0,t.jsx)("button",{onClick:()=>(0,A.j)(e.speakEn),className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-indigo-50 text-indigo-700"}`,children:"🔊 تلفظ"}),e.link&&(0,t.jsx)(l.default,{href:e.link.href,className:`text-[11px] font-black px-2.5 py-1 rounded-lg ${"user"===e.role?"bg-white/20":"bg-amber-100 text-amber-800"}`,children:e.link.label})]})]})]},n)),ec&&(0,t.jsxs)("div",{className:"bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"flex justify-between text-[11px] font-black text-slate-500",children:[(0,t.jsxs)("span",{children:["سوال ",Q.i+1," از ",Q.list.length," • ",ec.bookFa]}),(0,t.jsxs)("span",{children:["⭐ ",Q.score]})]}),(0,t.jsx)("div",{className:"mt-1 font-black text-sm",children:ec.qFa}),(0,t.jsx)("div",{className:"font-en font-bold text-sm mt-0.5",dir:"ltr",style:{textAlign:"left"},children:ec.qEn}),(0,t.jsx)("div",{className:"mt-2 grid gap-1.5",children:ec.options.map((e,n)=>{let l=null!==Q.picked,a=l&&n===ec.answer,i=Q.picked===n&&n!==ec.answer;return(0,t.jsxs)("button",{onClick:()=>eu(n),disabled:l,className:`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${a?"border-emerald-400 bg-emerald-50":i?"border-rose-400 bg-rose-50":"border-slate-100 bg-slate-50/60"}`,children:[(0,t.jsxs)("span",{className:"font-en font-black text-[11px] ml-1.5",children:[L[n],"."]})," ",e]},n)})}),null!==Q.picked&&(0,t.jsxs)("div",{className:"mt-2",children:[(0,t.jsxs)("div",{className:"text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2",children:["💡 ",ec.explainFa," ",(0,t.jsxs)("span",{className:"text-slate-400",children:["(",ec.unitFa,")"]})]}),(0,t.jsx)("button",{onClick:()=>{Q&&(Q.i+1>=Q.list.length?(V({...Q,fin:!0}),(0,A.P)(30,"tutor"),ei({role:"tutor",text:`🏁 آزمون تمام شد! نمره‌ات: ${Q.score} از ${Q.list.length}
${Q.score>=4?"فوق‌العاده‌ای ستاره من! 🌟":Q.score>=2?"خوب بود! یه کم مرور و دوباره! 💪":"اشکالی ندارد! با هم مرور می‌کنیم 📚"}`}),D(["دوباره آزمون بگیر 📝","یه کلمه یادم بده 🎲","یه داستان بگو 📖"])):V({...Q,i:Q.i+1,picked:null}))},className:"mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:Q.i+1>=Q.list.length?"🏁 پایان":"بعدی ←"})]})]}),Q?.fin&&(0,t.jsx)("div",{className:"flex justify-center",children:(0,t.jsx)(W.f,{text:`🦉 استاد هوهو از من آزمون گرفت: ${Q.score} از ${Q.list.length} 🏆`})}),J&&(0,t.jsx)(H,{lesson:J,onPick:er,onNext:()=>{if(!J)return;let e=J.steps[J.i];if(("wq"===e.t||"sq"===e.t||"gq"===e.t)&&null===J.picked)return;if(J.i+1>=J.steps.length){(0,A.P)(40,"tutor");let e=g(J.pick.level,J.pick.pos);ei({role:"tutor",text:`🎉 آفرین! تدریس \xab${J.pick.titleFa}\xbb تمام شد!
نمره تمرین‌ها: ${J.score} ✅
حالا برو درس کامل را بخوان و آزمون بده تا تثبیت شود!`,link:e?{href:`/learn/${100*J.pick.level+J.pick.pos}`,label:"رفتن به درس کامل 📖"}:void 0}),D(["از من آزمون بگیر 📝","📖 تدریس قدم‌به‌قدم","یه داستان بگو 📖"]),Z(null);return}let t=J.i+1;Z({...J,i:t,picked:null});let n=J.steps[t];"word"===n.t&&(0,A.j)(n.en),"story"===n.t&&(0,A.j)(n.text)},onSpeak:A.j}),K&&(0,t.jsxs)("div",{className:"bg-white border-2 border-teal-300 rounded-2xl p-4 shadow anim-pop",children:[(0,t.jsxs)("div",{className:"text-[11px] font-black text-slate-500",children:["🎧 دیکته • ",K.src]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("button",{onClick:()=>(0,A.j)(K.en),className:"flex-1 py-2.5 rounded-2xl bg-teal-500 text-white font-black text-sm",children:"🔊 گوش بده"}),(0,t.jsx)("button",{onClick:eo,className:"px-4 py-2.5 rounded-2xl bg-slate-100 font-black text-sm",children:"🔀 جمله جدید"})]}),(0,t.jsxs)("div",{className:"mt-2 flex gap-2",children:[(0,t.jsx)("input",{value:Y,onChange:e=>_(e.target.value),onKeyDown:e=>"Enter"===e.key&&eh(),placeholder:"...هرچه شنیدی بنویس",dir:"ltr",style:{textAlign:"left"},className:"flex-1 min-w-0 px-4 py-2.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm font-en"}),(0,t.jsx)("button",{onClick:eh,className:"px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm",children:"✓"})]}),null!==G&&(0,t.jsx)("div",{className:`mt-2 text-[13px] rounded-xl p-2.5 font-bold ${G?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-600"}`,children:G?"🌟 دقیق بود! +۲۰ XP":(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"💪 درستش: "}),(0,t.jsx)("span",{className:"font-en",dir:"ltr",children:K.en})]})})]}),(0,t.jsx)("div",{ref:ea})]}),(0,t.jsxs)("div",{className:"p-3 border-t bg-white",children:[(0,t.jsx)("div",{className:"flex gap-1.5 overflow-x-auto scrollbar-cute pb-2",children:R.map(e=>(0,t.jsx)("button",{onClick:()=>eb(e),className:"whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100",children:e},e))}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("input",{value:z,onChange:e=>O(e.target.value),onKeyDown:e=>"Enter"===e.key&&eb(z),placeholder:"...از استاد بپرس (مثل: apple یعنی چی؟)",className:"flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm"}),(0,t.jsx)("button",{onClick:()=>eb(z),className:"px-5 py-3 rounded-2xl btn-magic text-white font-black",children:"➤"})]})]})]}),(0,t.jsx)("p",{className:"text-center text-[11px] text-slate-400 font-bold mt-3",children:"استاد هوهو همه مطالب ۶ کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨"})]})}],85301)}]);