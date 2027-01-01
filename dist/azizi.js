/* Standalone preview. Product decisions are local to the reviewer. */
window.azizi=(()=>{
const equipment=[
 ['التصوير والعزل',{sensor:'i-Sensor H1',dam:'الحاجز المطاطي وملحقاته',build:'مواد بناء الجدار'}],
 ['القياس والمحركات',{wood:'Woodpex V',pex:'Ai-Pex',rad:'Endo Radar',pro:'Endo Radar Pro',gt:'Endo GT Pro',ai:'Ai-Motor / Yoshi',smart:'Endo Smart',pace:'Endo Pace',free:'Endo Free'}],
 ['المبارد ورؤوس التحضير',{manual:'مبارد يدوية',files:'مبارد NiTi الدوّارة',ac:'A-C Access Cavity Kit',d600:'D600',ed:'ED12D',p4:'P4D',tfrk:'TFRK'}],
 ['الإرواء والحشو',{solutions:'محاليل الإرواء',needle:'إبر الإرواء',one:'Endo 1',three:'Endo 3',cones:'أقماع الجوتا بيركا',sealer:'مواد الإغلاق (Sealer)',fp:'Fi-P',fg:'Fi-G'}]
];
const products=Object.assign({},...equipment.map(g=>g[1]));
const sources={
 "21vxqPxy9HA": "مؤسسة العزيزي · 2022",
 "Mayv3s0EuxE": "Woodpecker · 2020",
 "iHRxEmGxssU": "Woodpecker · 2026",
 "5O-7mvAJNa0": "Endodontie Pasiune · 2022",
 "auM1zvY45rE": "Woodpecker · 2024",
 "pTtA9sR0exA": "Woodpecker · 2024",
 "Jr81YA-p250": "Woodpecker · 2025",
 "jQ3NlfGmE74": "Woodpecker · 2024",
 "cSi3lH5rRw0": "JMU Dental · 2025",
 "RqGglVRf6Hs": "GoldenDent · 2026",
 "tQ3p46Fn6JI": "GoldenDent · 2026",
 "1a89lCE8cvo": "GoldenDent · 2026",
 "Vja_HitcWWs": "GoldenDent · 2026",
 "U9ETyS1thwA": "الكربولة · 2021",
 "ROfx3HAsxt8": "Woodpecker · 2023",
 "yvS2osy95nA": "د. مصطفى أنور · 2022",
 "6NVxVXjJSXs": "Woodpecker · 2021",
 "GrfY5NYtbaU": "Woodpecker · 2026",
 "C4Uz8rfArJU": "GoldenDent · 2026",
 "bwJjowQGydU": "Woodpecker · 2026",
 "fQ1nVsJoda0": "Woodpecker · 2022",
 "ucRYW8jgUMs": "VSDent · 2025",
 "DOG4CZjGPxw": "Woodpecker · 2022",
 "VLlQBIjaEWk": "Woodpecker · 2022",
 "_HHssuaPgjM": "SoniDent · 2025",
 "wAJtdw37Wlc": "GoldenDent · 2026",
 "mCoj4WE3Z5c": "Woodpecker · 2023",
 "29BPUPiRZ38": "Woodpecker · 2023",
 "NZSVIip-__o": "Woodpecker · 2022",
 "g6e1eIYspHw": "Woodpecker · 2025",
 "AOX6OCNphOA": "Woodpecker · 2023",
 "VyCiWc2Z-0Y": "Woodpecker · 2022",
 "UV5r__LPHdQ": "GoldenDent · 2026",
 "-F516kvzKm8": "Woodpecker · 2019",
 "66sgCyqeY-c": "Woodpecker · 2019",
 "hYj_9BMjHXU": "Woodpecker · 2021",
 "GwmoBBB3aUY": "Woodpecker · 2026"
};
const syllabus=`#مدخل إلى علاج الجذور بالروتاري
جولة مع د. إسلام السقاف في منظومة الروتاري|rad|21vxqPxy9HA Mayv3s0EuxE|شاهد الشرح الخاص بجهاز Endo Radar، ثم قارن واجهة المحرك بعرض التشغيل من الشركة المصنّعة.
من التحضير اليدوي إلى التحضير الدوّار|files||مقارنة دور الأدوات اليدوية والمبارد الآلية خلال مراحل التحضير.
تشريح الجذور وتغيّرات مسار القناة|||قراءة شكل الجذر وتوقّع مواضع التفرع والانحناء قبل اختيار الأدوات.
من قياس الطول إلى تشغيل المحرّك|gt|iHRxEmGxssU|تعرّف مع د. كارلوس راموس على سلسلة Endo GT وموقعها في سير العمل.
#التشخيص والتصوير واختيار الحالة
الصورة حول الذروية وتقدير صعوبة الحالة|||مراجعة صورة الحالة وربطها بالفحص وتحديد متى يحتاج الطبيب إلى رأي اختصاصي.
اختبار استجابة اللب وتحديد وظيفة كل ملحق|pex|5O-7mvAJNa0|ميّز بين ملحق اختبار استجابة اللب وملحق قياس طول القناة في جهاز واحد.
تجهيز المستشعر الرقمي وتوصيله|sensor|auM1zvY45rE|تابع مكوّنات المستشعر وطريقة توصيله والتعرّف عليه.
عرض صورة الحالة داخل برنامج التصوير|sensor|pTtA9sR0exA|تتبّع أدوات عرض الصور وإدارتها في برنامج AI Dental.
#العزل وفتحة الدخول والقنوات المخفية
تخطيط العزل بالحاجز المطاطي|dam||اختيار وسائل العزل تبعًا لحالة تاج السن.
بناء الجدار قبل المعالجة|build||مراجعة حالة سن متهدم وتخطيط إعادة بناء الجدار قبل العزل.
فتحة الدخول المحافظة والمسار المستقيم|ed||مقارنة حدود الفتحة في نماذج تشريحية مختلفة ومراجعة ملاءمة رأس ED12D المقترح.
رؤوس الموجات فوق الصوتية لتهيئة فتحة الدخول|ac d600|Jr81YA-p250|تعرّف مع د. كاستيلوتشي على أشكال الرؤوس ووظائفها عند استكشاف الحجرة اللبية.
البحث عن قناة MB2 في رحى علوية|d600 ac|Jr81YA-p250|يشرح د. كاستيلوتشي شكل مدخل القناة الثانية، ويبيّن بالرسم لماذا قد يتوقف المبرد بعد مسافة قصيرة.
#محددات الذروة والطول العامل
مبدأ القياس الإلكتروني ومقارنته بالأشعة|||فهم ما تمثله قراءة الجهاز وحدودها عند تحديد الطول العامل.
توصيل المشابك وفحص الملحقات|wood|jQ3NlfGmE74|تتبّع ترتيب توصيل ملحقات Woodpex V وتعرّف على عناصر واجهة القياس.
قراءة المؤشر ومتابعة حركة المبرد|wood|cSi3lH5rRw0|ركّز على التغير في شاشة القياس خلال العرض العملي.
مبدأ قياس الذروة والمؤشرات الصوتية|pex|5O-7mvAJNa0|تابع مبدأ القياس وتفسير مؤشر الصفر والتنبيه الصوتي في مراجعة الجهاز.
وضع محدد الذروة المستقل في المحرك|gt|RqGglVRf6Hs|شاهد وضع قياس الطول وحده على جهاز Endo GT Pro.
متابعة الطول العامل أثناء التحضير|pro|ucRYW8jgUMs|يشرح المحاضر وظائف التنبيه والتباطؤ وتغيير اتجاه الدوران عند الاقتراب من الذروة.
#إعداد محرك الروتاري والتحكم في الحركة
تركيب المحرّك وتوصيل مكوّناته|gt|tQ3p46Fn6JI|طابق أجزاء المحرك مع مواضعها في عرض التجميع والتوصيل.
التعرّف على لوحة التحكّم والإعدادات العامة|gt|1a89lCE8cvo|استعرض الإعدادات العامة وميّزها عن إعدادات كل نظام مبارد.
تشغيل المحرك في الوضع المستقل|gt|Vja_HitcWWs|شاهد كيف تبدو واجهة المحرّك عند استخدامه في وضع التحضير فقط.
جولة في وظائف المحرّك مع شرح عربي|ai|U9ETyS1thwA ROfx3HAsxt8|شاهد مراجعة الكربولة بالعربية، ثم افتح عرض الشركة لنسخة Yoshi وتحقّق من اختلاف الواجهة بين الإصدارين.
الدوران المستمر والحركة الترددية|ai|yvS2osy95nA|قارن أنماط حركة المبرد في عرض د. مصطفى أنور.
اختيار البرنامج ومراجعة السرعة والعزم|smart|6NVxVXjJSXs|تعرّف إلى واجهة Endo Smart واربط إعدادات البرنامج بتعليمات المبرد المستخدم.
كيف تعرض تقنية TorqueSense تغيّر المقاومة؟|gt|GrfY5NYtbaU|راقب استجابة المحرك في العرض التقني للشركة وميّز بين حدود العزم ونمط الحركة.
#مبارد النيكل تيتانيوم ومكتبة الأنظمة
السبائك والمعالجة الحرارية لمبارد NiTi|files||مقارنة المرونة وخصائص السبائك بين أنظمة المبارد المختارة.
المقطع العرضي وزاوية القطع|files||مشاهدة نماذج مكبّرة لفهم اختلاف التصميم.
قراءة المقاس والاستدقاق على عبوة المبرد|files||تفسير علامات المقاس والاستدقاق على النظام المتاح.
البحث عن النظام في مكتبة المبارد|gt|C4Uz8rfArJU|تتبّع مسار البحث داخل المكتبة وطابق اسم النظام مع العبوة.
مراجعة بيانات المبرد وتخصيص البرنامج|gt|bwJjowQGydU|شاهد وظيفة Build Your File ومكان مراجعة القيم مقابل تعليمات الشركة المنتجة للمبرد.
الإجهاد الالتوائي والتعب الدوري|files||مقارنة آليات انفصال المبرد والعوامل التي ترفع المخاطر.
#المسار الانزلاقي والتحضير الآلي
استكشاف القناة بالمبارد اليدوية|manual||تقييم مسار القناة قبل التحضير الآلي.
المسار الانزلاقي اليدوي والآلي|files manual||مقارنة الطريقتين على نموذج تعليمي.
تجهيز المحرك قبل بدء التحضير|pace|fQ1nVsJoda0|تابع عرض تشغيل Endo Pace وتعرّف إلى عناصر التحكّم قبل اختيار برنامج المبرد.
مقارنة نظام المبرد الواحد والأنظمة المتعددة|files||عرض تسلسل التحضير وفق النظام الذي يختاره الفريق.
تحضير القنوات المنحنية والحفاظ على المسار|files||مقارنة شكل القناة قبل التحضير وبعده ومناقشة أخطاء النقل.
تصميم القبضة وأثره على مجال الرؤية|pro|ucRYW8jgUMs|يشرح الطبيب أثر حجم رأس القبضة على الرؤية تحت المجهر والوصول إلى الأسنان الخلفية.
#الإرواء والتنشيط بالموجات فوق الصوتية
محاليل الإرواء ووظيفة كل محلول|solutions||تمييز أدوار المحاليل ومراجعة حدود التوافق بينها.
الأمان أثناء الإرواء واختيار الإبرة|needle||مناقشة عوامل الخطورة ووسائل الوقاية على نموذج محاكاة.
التعرّف على جهاز تنشيط الإرواء|one|DOG4CZjGPxw|استكشف تصميم Endo 1 وموضع رأس التنشيط في العرض التعريفي.
تركيب رأس التنشيط وتشغيل الجهاز|three|VLlQBIjaEWk|تعرّف إلى أجزاء Endo 3 وتسلسل تجهيزه كما تعرضه الشركة.
متابعة حركة رأس التنشيط على النموذج|three|_HHssuaPgjM|تابع عرض تشغيل الجهاز وركّز على وضع الرأس ومؤشرات التشغيل.
#الحشو الحراري ومراجعة النتيجة
مطابقة القمع الرئيسي واختيار السيلر|cones sealer||عرض مطابقة القمع وخيارات مواد الإغلاق قبل الحشو.
القلم الحراري ومسدس الحقن في الحشو الدافئ|fp fg|wAJtdw37Wlc|ميّز دور قلم Fi-P في التكثيف عن دور Fi-G في الحقن اللاحق.
الحشو الخلفي ومناقشة الفراغات|fp fg|mCoj4WE3Z5c|راقب عرض د. شهاب لتعبئة القناة وناقش مواضع احتمال تشكّل الفراغات.
مناقشة الحشو فوق السدادة الذروية|fp fg|29BPUPiRZ38|قارن مشهد الحشو الخلفي هنا بالمشهد في الحالة السابقة.
تقييم صورة الحشو ومراجعة الإغلاق التاجي|sensor||قراءة الصورة النهائية ومناقشة حدود التقييم الشعاعي.
#الأخطاء وإعادة المعالجة
تشخيص الدرجة داخل القناة ومشاهدة وضع T|ai|NZSVIip-__o|شاهد العرض المخصص للدرجة داخل القناة وتعرّف إلى وضع الحركة في نسخة Yoshi.
حالة تجاوز درجة داخل القناة|ai|g6e1eIYspHw|قارن عرض المحرك بحالة د. خاتافكار وركّز على تغيّر نمط الحركة.
قرار الإحالة عند النقل أو الانثقاب|||مراجعة مؤشرات التوقف وطلب تقييم اختصاصي.
مناقشة إزالة أداة منفصلة في قناة منحنية|tfrk|AOX6OCNphOA|شاهد عرض د. تيراوُتشي المتخصص وناقش حدود الإزالة ومخاطرها.
تشغيل محرّك Endo Free قبل دراسة الحالة|free|VyCiWc2Z-0Y|تعرّف إلى تشغيل Endo Free قبل مشاهدة حالة إعادة المعالجة في الوحدة الأخيرة.
#العناية بالأجهزة واستكشاف الأعطال
العناية بقبضة الزاوية|gt|UV5r__LPHdQ|شاهد خطوات العناية الخاصة بقبضة Endo GT Pro وراجع دليل الطراز المطابق.
معايرة قبضة المحرك|ai|-F516kvzKm8|تعرّف إلى خيار المعايرة في الإصدار المعروض وتحقّق من مطابقته لإصدار عيادتك.
فحص مسدس الحقن وصيانته|fg|66sgCyqeY-c|ميّز الفحص اليومي من الأعطال التي تستدعي الرجوع إلى الصيانة الفنية.
#أربع حالات سريرية للنقاش
قراءة حالة باستخدام المحرك المدمج|pro|ucRYW8jgUMs|تابع الجزء السريري من عرض إندو رادار برو، وقارن الرؤية تحت التكبير بحركة القبضة.
رحى سفلية ومبرد منفصل|ai|hYj_9BMjHXU|يستعرض د. سيباستيان لوبو حالة تجاوز مبرد منفصل في الرحى السفلية الأولى.
كيف يختفي قاع الحجرة تحت التكلّس؟|ac|Jr81YA-p250|تتبّع بالصور الفرق بين كتلة التكلّس وأرضية الحجرة الحقيقية في حالة سن متشقّق.
إعادة المعالجة وإزالة الحشو السابق|free fp p4|GwmoBBB3aUY|شاهد حالة د. محمود النجار تحت المجهر وميّز مراحل استخدام الرأس فوق الصوتي والقلم الحراري والمحرك.`;
const units=[],lessons=[];
const pad=n=>String(n).padStart(2,'0');
for(const line of syllabus.split('\n')){
 if(line.startsWith('#')){units.push({name:line.slice(1),num:units.length+1,items:[]});continue}
 const [name,tools,videos,goal]=line.split('|'),u=units.at(-1);
 const l={name,goal,u,id:pad(lessons.length+1),tools:tools.split(' ').filter(Boolean),videos:videos.split(' ').filter(Boolean)};
 lessons.push(l);u.items.push(l);
}
let live=lessons.filter(l=>l.videos.length),n=live.length,clips=live.reduce((sum,l)=>sum+l.videos.length,0);
const root='#azizi',url=l=>root+'/'+l.id;
const models=l=>l.tools.map(t=>products[t]).join(' · ');
const stateKey='dda-az-v1-';
function read(key,init){try{return JSON.parse(localStorage.getItem(stateKey+key))??init}catch{return init}}
function save(key,value){try{localStorage.setItem(stateKey+key,JSON.stringify(value));return true}catch{return false}}
const done=new Set(live.filter(l=>read('done',[]).includes(l.id)).map(l=>l.id));
const review=read('review',{}),choices=['لم يُحدّد','اعتماد','استبعاد','بديل'];
let last=live.find(l=>l.id===read('last','')),opened=new Set([1]),filter='',query='',lastTab=root;
const state=l=>directory.state('azizi',l.id);
const earned=()=>live.filter(l=>done.has(l.id)).length;
function sync(){
 live=lessons.filter(l=>l.videos.length&&state(l)!=='hidden');n=live.length;clips=live.reduce((sum,l)=>sum+l.videos.length,0);
 if(last&&state(last)!=='open')last=null;
}
const count=()=>earned()+' من '+n;
const label='برنامج العزيزي لتدريب أطباء الأسنان';
const img='<img src="./assets/az-gt.jpg" alt="مجموعة Woodpecker Endo GT Pro">';
const b=t=>`<bdi>${t}</bdi>`;
const badge='<span class="az-badge">نسخة عرض</span>';
function banner(){if(!directory.show('azizi'))return '';return `<a class="az-banner" ${directory.can('azizi')?'href="#azizi"':'aria-disabled="true"'}><div>${img}</div><div><small>تدريب عملاء العزيزي &nbsp; / &nbsp; نسخة عرض</small><strong>علاج الجذور بالروتاري مع ${b('Woodpecker')}</strong></div><span>${directory.can('azizi')?'استعراض البرنامج':'مغلق'}</span></a>`}
function row(l){
 if(state(l)!=='open')return '<div class="az-row" aria-disabled="true"><span class="az-num">'+l.id+'</span><strong>'+l.name+'</strong><small>مغلق</small></div>';
 return `<a class="az-row" href="${url(l)}"><span class="az-num ${done.has(l.id)?'az-done':''}">${done.has(l.id)?icon('tick'):l.id}</span><div><strong>${l.name}</strong><small>${b(models(l))} · ${azArabic.label(l)}</small></div><i>${icon('play')}</i></a>`
}
function search(q){
 if(!directory.can('azizi'))return [];
 const hits=live.filter(l=>normalize(label+' Woodpecker Rotary Endodontics '+l.name+' '+models(l)+' '+l.u.name).includes(q));
 return q?hits.map(row):[`<a class="pick" href="#azizi">${icon('book')}${label}</a>`]
}
const progress=()=>!directory.can('azizi')?'':`<a class="record" href="#azizi"><div>${label}<span>${count()}</span></div><progress max="${n}" value="${earned()}"></progress></a>`;
function hero(){
 const start=last||live.find(l=>state(l)==='open');
 return `<section class="az-hero"><div class="az-copy">
 <div class="az-eyebrow">${badge} برنامج تدريب عملاء العزيزي</div>
 <h1>علاج الجذور بالروتاري</h1>
 <div class="az-en"><bdi dir="ltr">Woodpecker Endodontics Masterclass</bdi></div>
 <p>من تشخيص الحالة إلى حشو القنوات. شاهد الأجهزة أثناء التشغيل وتابع قرارات الأطباء في حالات سريرية.</p>
 <div class="az-cta">${start?`<a href="${url(start)}" class="az-btn">${icon('play')}${last?'متابعة الدرس '+start.id:'ابدأ المشاهدة'}</a>`:''}<span>${units.filter(u=>u.items.some(l=>state(l)!=='hidden')).length} وحدة &nbsp;·&nbsp; ${n} درسًا مرئيًا</span></div>
 </div><div class="az-image"><div class="az-reel">${[['gt','Endo GT Pro'],['pex','Ai-Pex'],['3','Endo 3'],['fi','Fi-G']].map(([src,title])=>`<figure><img src="./assets/az-${src}.jpg" alt=""><figcaption dir="ltr">${title}</figcaption></figure>`).join('')}</div></div><button class="az-motion" aria-label="إيقاف عرض الأجهزة"></button></section>`
}
function lesson(main,l){
 last=l;save('last',l.id);
 const info=l.tools.map(t=>b(products[t])).join(' · ');
 main.innerHTML=`<div class="trail"><a class="az-back" href="${lastTab}">${icon('list')}العودة إلى قائمة الدروس</a><span>درس ${l.id}</span></div>
 <article class="az-lesson">
 <div class="az-film"><div id="az-player"></div><div id="az-ar"></div>
 <div class="az-meta"><span id="az-by"></span><a id="az-yt" target="_blank" rel="noopener">فتح الفيديو خارجيًا ↗</a></div></div>
 <div class="az-notes"><small>العزيزي &nbsp; / &nbsp; الوحدة ${pad(l.u.num)}</small>
 <h1>${l.name}</h1><div class="az-tools">${info}</div><p>${l.goal}</p>
 ${l.videos.length>1?`<div class="choose-source">اختر أحد فيديوهَي الدرس</div><div class="az-alt">${l.videos.map((id,i)=>`<button data-az-video="${i}"><span>${icon('play')} فيديو ${i?'٢':'١'}</span>${i?'عرض الشركة':'الشرح العربي'}</button>`).join('')}</div>`:''}
 <button class="az-btn" id="az-mark"></button><div id="az-total" role="status"></div></div></article>`;
 function choose(i){
 const id=l.videos[i];
 document.querySelectorAll('[data-az-video]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.azVideo)===i));
 $('#az-by').innerHTML=b(sources[id]);
 azArabic.connect(l,id);
 }
 main.querySelectorAll('[data-az-video]').forEach(btn=>btn.onclick=()=>choose(Number(btn.dataset.azVideo)));
 choose(0);
 const mark=$('#az-mark');
 function refresh(){
 mark.setAttribute('aria-pressed',done.has(l.id));
 mark.innerHTML=icon('tick')+(done.has(l.id)?'مكتمل · تراجع':'أكملت الدرس');
 $('#az-total').textContent='أنجزت '+count()+' درسًا مرئيًا';
 }
 mark.onclick=()=>{done.has(l.id)?done.delete(l.id):done.add(l.id);refresh();if(!save('done',[...done]))showToast('تعذّر حفظ تقدّمك على هذا الجهاز')};refresh()
}
let spokenOnly=false;
function list(main,videoOnly){
 const host=$('#az-content');
 host.innerHTML=`<div class="az-layout"><aside class="az-side"><h2>${videoOnly?'مكتبة الفيديو':'منهج البرنامج'}</h2>
 <p>${videoOnly?clips+' مقطعًا ضمن '+n+' درسًا. تفتح بعض الدروس على فصل محدّد من المحاضرة.':'الخطة تشمل '+lessons.filter(l=>state(l)!=='hidden').length+' موضوعًا، منها '+n+' درسًا بالفيديو والباقي مقترح للمراجعة.'}</p>
 <div class="az-stat"><strong>إنجازك</strong><b>${count()}</b></div><progress aria-label="تقدّم البرنامج" max="${n}" value="${earned()}"></progress>
 <label class="az-find">${icon('search')}<input type="search" aria-label="ابحث في البرنامج" id="az-q" placeholder="ابحث عن درس أو جهاز"></label>
 <select aria-label="تصفية حسب الجهاز أو المادة" id="az-filter"><option value="">كل الأجهزة والمواد</option>${equipment.map(([g,items])=>`<optgroup label="${g}">${Object.entries(items).filter(([key])=>!videoOnly||live.some(l=>l.tools.includes(key))).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</optgroup>`).join('')}</select>
 <label class="az-speech-filter"><input type="checkbox" id="az-spoken">صوت عربي أو ترجمة للكلام فقط</label>
 <button class="az-clear" hidden>إلغاء التصفية</button></aside><div id="az-list"></div></div>`;
 const field=$('#az-q'),select=$('#az-filter'),clear=host.querySelector('.az-clear');
 const spoken=$('#az-spoken');spoken.checked=spokenOnly;field.value=query;select.value=filter;filter=select.value||'';select.value=filter;
 function draw(){
 query=field.value;filter=select.value;
 const q=normalize(query),filtered=!!(q||filter||spoken.checked);
 clear.hidden=!filtered;
 const list=$('#az-list');
 list.innerHTML=units.map(u=>{
 const matches=u.items.filter(l=>state(l)!=='hidden'&&(!spoken.checked||l.videos.length&&['صوت عربي','ترجمة عربية متزامنة'].includes(azArabic.label(l)))&&(!filter||l.tools.includes(filter))&&normalize(l.name+' '+l.goal+' '+u.name+' '+models(l)+' Woodpecker').includes(q));
 const available=matches.filter(l=>l.videos.length),planned=matches.filter(l=>!l.videos.length);
 if(!matches.length||videoOnly&&!available.length)return '';
 const title=`<span class="az-index">${pad(u.num)}</span><h2>${u.name}</h2>`;
 const inside=`${available.map(row).join('')}${!videoOnly&&planned.length?`<div class="az-plan"><strong>موضوعات مقترحة · بانتظار تجهيز الفيديو</strong>${planned.map(l=>`<div>${l.id} &nbsp; ${l.name}<small>${l.goal}</small></div>`).join('')}</div>`:''}`;
 return videoOnly?`<section class="az-unit"><div class="az-heading">${title}</div>${inside}</section>`:`<details class="az-unit" data-unit="${u.num}" ${filtered||opened.has(u.num)?'open':''}><summary>${title}<span>${available.length?available.length+' بالفيديو':'مقترح'}</span>${icon('fold')}</summary>${inside}</details>`
 }).join('')||'<p class="az-empty">لم نجد نتائج. جرّب اسم الجهاز أو ألغِ التصفية.</p>';
 if(!filtered)list.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(d.isConnected)d.open?opened.add(+d.dataset.unit):opened.delete(+d.dataset.unit)})
 }
 spoken.onchange=()=>{spokenOnly=spoken.checked;if(videoOnly){lastTab=root+(spokenOnly?'/arabic':'/videos');history.replaceState(history.state,'',lastTab);current=lastTab}draw()};field.oninput=draw;select.onchange=draw;clear.onclick=()=>{spoken.checked=false;field.value=select.value='';spoken.onchange();field.focus()};draw()
}
function equipmentReview(){
 const host=$('#az-content');
 host.innerHTML=`<div class="az-layout"><aside class="az-side"><h2>مراجعة العزيزي</h2>
 <p>هذه قائمة مقترحة وليست بيان مخزون. حدّد قرارك لكل صنف وأضف اسم الموديل أو البديل المتاح.</p>
 <div class="az-stat"><strong>تمت مراجعته</strong><span id="az-count"></span></div>
 <progress id="az-progress" aria-label="الأصناف التي راجعتها" max="${Object.keys(products).length}"></progress>
 <p class="az-fine" id="az-store">تُحفظ اختياراتك في هذا المتصفح فقط. لن تتغيّر الدروس أو تُرسل الملاحظات تلقائيًا.</p>
 <div class="az-send"><button class="az-btn" id="az-copy">نسخ المراجعة</button><button id="az-save">${icon('install')}تنزيل</button></div>
 <textarea id="az-manual" hidden readonly aria-label="نص المراجعة"></textarea>
 </aside><div>${equipment.map(([g,items])=>`<section class="az-unit"><h2 class="az-heading">${g}</h2>
 ${Object.entries(items).map(([k,v])=>`<div class="az-item" data-az-product="${k}"><div><strong>${b(v)}</strong><a href="#azizi" data-related="${k}">عرض الموضوعات (${lessons.filter(l=>l.tools.includes(k)).length}) ←</a></div><select aria-label="قرار ${v}">${choices.map((c,i)=>`<option value="${i}">${c}</option>`).join('')}</select><input type="text" maxlength="180" aria-label="ملاحظة ${v}" placeholder="الموديل أو ملاحظة"></div>`).join('')}</section>`).join('')}
 <label class="az-extra">أصناف إضافية أو تعديلات على المنهج<textarea id="az-other" maxlength="1500" placeholder="أضف أسماء المنتجات غير المدرجة هنا"></textarea></label></div></div>`;
 function tally(){
 const c=Object.keys(products).filter(k=>review[k]?.decision>0).length;
 $('#az-progress').value=c;$('#az-count').textContent=c+' من '+Object.keys(products).length;
 }
 function store(){
 if(!save('review',review))$('#az-store').textContent='تعذّر الحفظ المحلي. نزّل المراجعة قبل مغادرة الصفحة.';
 $('#az-manual').hidden=true;tally()
 }
 host.querySelectorAll('.az-item').forEach(el=>{
 const k=el.dataset.azProduct,s=el.querySelector('select'),input=el.querySelector('input');
 s.value=review[k]?.decision||0;input.value=review[k]?.note||'';
 s.onchange=input.oninput=()=>{review[k]={decision:+s.value,note:input.value};store()};
 el.querySelector('a').onclick=()=>{query='';spokenOnly=false;filter=k}
 });
 $('#az-other').value=review.extra||'';$('#az-other').oninput=e=>{review.extra=e.target.value;store()};tally();
 const output=()=>['مراجعة العزيزي | Woodpecker Endodontics',...equipment.flatMap(([g,items])=>['',g,...Object.entries(items).map(([k,v])=>[v,choices[review[k]?.decision||0],review[k]?.note].filter(Boolean).join(' — '))]),'',review.extra||''].join('\n');
 $('#az-copy').onclick=async()=>{try{await navigator.clipboard.writeText(output());showToast('نُسخت المراجعة. يمكنك الآن مشاركتها مع الأكاديمية.')}catch{const t=$('#az-manual');t.hidden=false;t.value=output();t.focus();t.select();showToast('انسخ النص المحدد أو نزّل الملف')}};
 $('#az-save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',output()],{type:'text/plain;charset=utf-8'}));a.download='Alazizi-Woodpecker.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
}
function render(main,no,previous){
 const l=lessons.find(l=>l.id===no&&l.videos.length);
 const tab=no==='products'||no==='videos'||no==='arabic'?root+'/'+no:root;
 document.title=(l?.name||'علاج الجذور بالروتاري')+' | العزيزي · أكاديمية طب الأسنان الرقمي';
 if(l){if(!previous?.startsWith(root)){lastTab=root;opened.add(l.u.num);filter=query=''}lesson(main,l);return}
 const wasLesson=!!previous?.match(/^#azizi\/\d+$/);
 if(!previous?.startsWith(root)){filter=query='';spokenOnly=false;opened=new Set([1])}
 if(!wasLesson&&previous!==root+'/products')filter=query='';
 if(no==='arabic')spokenOnly=true;else if(previous===root+'/arabic')spokenOnly=false;
 lastTab=tab;
 main.innerHTML=`<div class="trail"><a href="#programs">${icon('grid')}جميع الكورسات</a><span dir="ltr">WOODPECKER</span></div>
 ${hero()}
 <div id="az-tabs">${[['','المنهج','list'],['/videos','الفيديوهات','video'],['/products','مراجعة المنتجات','grid']].map(([to,title,ic])=>`<a href="${root+to}" aria-current="${root+to===tab||to==='/videos'&&no==='arabic'?'page':'false'}">${icon(ic)}${title}</a>`).join('')}</div>
 <div id="az-content"></div>
 <div class="az-source">الأجهزة والمواد مقترحة وتخضع لمراجعة العزيزي. &nbsp; <a href="https://www.physicsforceps.com/woodpecker-endo-gt-pro-endo-motor-with-built-in-apex-locator" target="_blank" rel="noopener">GoldenDent</a> · <a target="_blank" rel="noopener" href="https://www.go-dentaire.com/3407-aipex-woodpecker-dte-localisteur-apex.html">Go Dentaire</a> · <a target="_blank" rel="noopener" href="https://pinkblue.in/woodpecker-endo-3-ultrasonic-endo-activator">PinkBlue</a> · <a target="_blank" rel="noopener" href="https://royaldentshop.com/products/woodpecker-gutta-percha-obturation-system-fi-g">Royal Dent</a></div>`;
 const motion=main.querySelector('.az-motion'),reel=main.querySelector('.az-reel');
 let pause=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function updateMotion(){reel.classList.toggle('paused',pause);motion.innerHTML=icon(pause?'play':'pause');motion.setAttribute('aria-label',pause?'تشغيل عرض الأجهزة':'إيقاف عرض الأجهزة')}
 motion.onclick=()=>{pause=!pause;updateMotion()};updateMotion();
 if(no==='products'){filter=query='';equipmentReview()}else list(main,no==='videos'||no==='arabic')
}
return {render,banner,progress,search,lessons,sync}
})();
