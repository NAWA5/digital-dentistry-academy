window.directory=(()=>{
 const host='https://digital-dentistry-academy.candyyak10.chatgpt.site';
 const endpoint=(location.origin===host?'':host)+'/api/academy';
 const modal=document.querySelector('#manage');
 let token='',catalog=null,draft,refreshing=false,group='azizi',busy=false;
 const q=s=>modal.querySelector(s);
 const get=id=>catalog?.rules[id]||'open';
 const state=(k,id)=>!catalog?'closed':get(k)!=='open'?get(k):id==null?'open':get(k+'/'+id);
 const show=k=>state(k)!=='hidden';
 const can=(k,id)=>state(k,id)==='open';
 const lock=(state,home)=>'<section class="ac-block"><h1>'+(state==='closed'?'المحتوى مغلق حاليًا':'المحتوى غير متاح')+'</h1><a href="'+home+'">العودة إلى '+(home==='#programs'?'الكورسات':'قائمة الدروس')+'</a></section>';
 async function request(body){
  const r=await fetch(endpoint,{cache:'no-store',signal:AbortSignal.timeout(14000),...(body?{method:'POST',headers:{'Content-Type':'application/json',...(token?{'x-academy-token':token}:{})},body:JSON.stringify(body)}:{})});
  if(!r.ok)throw Error(({401:token?'انتهت الجلسة. أغلق اللوحة ثم سجّل الدخول من جديد.':'كلمة المرور غير صحيحة.',413:'حجم ملفات الترجمة كبير جدًا.',429:'محاولات كثيرة. أعد المحاولة بعد خمس دقائق.',409:'تغيّرت الإعدادات على جهاز آخر. افتح اللوحة من جديد قبل التعديل.'})[r.status]||'تعذّر الاتصال بلوحة الإدارة. حاول مجددًا.');
  const data=await r.json();
  if(!body&&!data.rules)throw Error();
  return data
 }
 function apply(data){
  const changed=data.version!==catalog?.version;
  catalog=data;save('dda-directory',catalog);
  if(changed)route()
 }
 async function refresh(){
  if(refreshing||modal.open||document.hidden&&catalog)return;
  refreshing=true;
  try{const data=await request();if(!modal.open)apply(data)}
  catch{
   if(!catalog){
    const cached=load('dda-directory',null);
    if(cached?.rules){catalog=cached;route();showToast('تُعرض آخر نسخة محفوظة على جهازك')}
    else{main.innerHTML='<section class="ac-block"><h1>تعذّر تحميل الكورسات</h1><button class="primary">إعادة المحاولة</button></section>';main.querySelector('button').onclick=refresh}
   }
  }finally{refreshing=false}
 }
 const title=id=>id==='azizi'?'برنامج عملاء العزيزي':label(id);
 const choices=[['open','مفتوح'],['closed','مغلق'],['hidden','مخفي']];
 function select(id,name,planned=false){
  return '<select aria-label="'+esc(name)+'" data-rule="'+id+'">'+choices.filter(([v])=>!planned||v!=='closed').map(([v,t])=>'<option value="'+v+'" '+((draft.rules[id]||'open')===v?'selected':'')+'>'+(planned&&v==='open'?'ظاهر':t)+'</option>').join('')+'</select>'
 }
 function parse(text){
  const seconds=t=>t.replace(',','.').split(':').reduce((n,x)=>n*60+Number(x),0);
  const rows=[];
  for(const block of text.replace(/\r/g,'').split(/\n[ \t]*\n/)){
   const m=block.match(/^(\d{1,3}:\d\d(?::\d\d)?[.,]\d+)\s*-->\s*(\d{1,3}:\d\d(?::\d\d)?[.,]\d+)[^\n]*\n([\s\S]+)/m);
   if(!m)continue;
   const from=seconds(m[1]),end=seconds(m[2]),line=m[3].replace(/<[^>]*>/g,'').trim();
   if(!line||line.length>600||end<=from||from<rows.at(-1)?.[0])throw Error('راجع ترتيب التوقيت وطول السطور.');
   rows.push([from,line,end])
  }
  if(!rows.length||rows.length>3000||!rows.some(r=>/[ء-ي]/.test(r[1])))throw Error('اختر ملف ترجمة عربيًا صحيحًا بصيغة SRT أو VTT.');
  return rows
 }
 function draw(){
  const az=group==='azizi';
  const lessons=az?azizi.lessons.map(l=>[l.id,l.name,l.videos]):courses[group].lessons.map((l,i)=>[stableIndex(group,i)+1,l.title,clinics[group]?.hasTracks?[...new Set([l.video,l.alternative?.video].filter(Boolean))]:undefined]);
  q('.ac-editor').innerHTML='<div class="ac-line ac-parent"><strong>'+esc(title(group))+'</strong>'+select(group,title(group))+'</div><p>الإغلاق يُبقي العنوان ظاهرًا ويمنع فتحه. الإخفاء يزيله من القوائم. حالة الكورس تسري على كل دروسه.</p><div class="ac-tools"><input type="search" placeholder="ابحث في الدروس" aria-label="البحث في الدروس"><button data-bulk="closed">إغلاق الكل</button><button data-bulk="open">فتح الكل</button></div><div class="ac-list">'+lessons.map(([id,name,videos])=>{
   const slots=videos?.filter(v=>!azArabic.native(v));
   const uploads=slots?.map((vid,j)=>{
    const caption=slots.length>1?'ترجمة الفيديو '+(j+1):'ملف الترجمة';
    return '<div class="ac-file"><label>'+caption+' '+(draft.captions[vid]?'✓':'SRT / VTT')+'<input type="file" accept=".srt,.vtt" data-vid="'+vid+'"></label>'+(draft.captions[vid]?'<button data-remove="'+vid+'">إزالة</button>':'')+'</div>'
   }).join('');
   return '<div class="ac-line"><div><span>'+pad(id)+'</span> '+esc(name)+(uploads||(videos?' <small>· '+(videos.length?'صوت عربي':'موضوع مقترح')+'</small>':''))+'</div>'+select(group+'/'+id,name,videos?.length===0)+'</div>'
  }).join('')+'</div>';
  q('.ac-tools input').oninput=e=>{for(const el of modal.querySelectorAll('.ac-list .ac-line'))el.hidden=!normalize(el.firstChild.textContent).includes(normalize(e.target.value))};
  for(const btn of modal.querySelectorAll('[data-bulk]'))btn.onclick=()=>{
   const fields=[...modal.querySelectorAll('.ac-list .ac-line:not([hidden]) select')].filter(el=>el.options.length===3);
   if(fields.length&&confirm('تغيير حالة '+fields.length+' من الدروس المعروضة؟'))for(const el of fields){el.value=btn.dataset.bulk;el.dispatchEvent(new Event('change',{bubbles:true}))}
  };
  for(const btn of modal.querySelectorAll('[data-remove]'))btn.onclick=()=>{delete draft.captions[btn.dataset.remove];redraw('أزيلت الترجمة من المسودة')};
 }
 function redraw(msg){
  const top=q('.ac-list').scrollTop;draw();q('.ac-list').scrollTop=top;q('[role=status]').textContent=msg
 }
 function editor(){
  modal.classList.add('editing');
  modal.innerHTML='<header><h2 id="ac-title">إدارة الأكاديمية</h2><button class="ac-exit">خروج</button></header><select class="ac-menu" aria-label="اختر الكورس أو البرنامج">'+['azizi',...keys].map(k=>'<option value="'+k+'" '+(k===group?'selected':'')+'>'+esc(title(k))+'</option>').join('')+'</select><div class="ac-editor"></div><div class="ac-bar"><div role="status">التعديلات تسري على جميع الزوّار بعد الحفظ</div><button class="primary">حفظ التغييرات</button></div>';
  q('.ac-exit').onclick=()=>modal.close();
  modal.onchange=async({target:t})=>{
   if(t.matches('.ac-menu')){group=t.value;draw();return}
   if(t.dataset.rule){if(t.value==='open')delete draft.rules[t.dataset.rule];else draft.rules[t.dataset.rule]=t.value;q('[role=status]').textContent='تغييرات بانتظار الحفظ'}
   if(t.dataset.vid&&t.files.length){
    try{if(t.files[0].size>700000)throw Error('الملف كبير جدًا');const rows=parse(await t.files[0].text());draft.captions[t.dataset.vid]=rows;redraw('تمت إضافة '+rows.length+' سطرًا لكل الدروس التي تستخدم الفيديو نفسه. احفظ للتطبيق.')}
    catch(e){q('[role=status]').textContent=e.message}
   }
  };
  draw();
  q('.primary').onclick=async()=>{
   busy=true;modal.inert=true;q('[role=status]').textContent='جارٍ الحفظ…';
   try{const saved=await request({action:'save',...draft});draft=structuredClone(saved);apply(saved);q('[role=status]').textContent='تم الحفظ لجميع الزوّار'}
   catch(e){q('[role=status]').textContent=e.message}
   finally{modal.inert=busy=false}
  }
 }
 function start(){
  document.querySelector('#entry').onclick=()=>{
   modal.classList.remove('editing');
   modal.innerHTML='<header><h2 id="ac-title">دخول الإدارة</h2><button class="ac-exit" aria-label="إغلاق">×</button></header><form><label>كلمة المرور<input type="password" autocomplete="current-password" inputmode="numeric" required autofocus></label><div role="status"></div><button class="primary">دخول</button></form>';
   q('.ac-exit').onclick=()=>modal.close();
   q('form').onsubmit=async e=>{
    e.preventDefault();if(busy)return;
    busy=true;q('.primary').disabled=true;q('[role=status]').textContent='جارٍ التحقق…';
    try{
     const r=await request({action:'login',password:q('input').value});token=r.token;draft=structuredClone(r.catalog);apply(r.catalog);editor()
    }catch(e){q('[role=status]').textContent=e.message;q('input').select()}
    finally{busy=false;q('.primary').disabled=false}
   };
   modal.showModal()
  };
  modal.oncancel=e=>{if(busy)e.preventDefault()};
  modal.addEventListener('click',e=>{if(busy)e.stopImmediatePropagation()},true);
  modal.onclose=()=>{if(token)request({action:'logout'}).catch(()=>{});token='';draft=null;modal.onchange=null;modal.replaceChildren();if(!catalog)refresh()};
  setInterval(refresh,45000);document.addEventListener('visibilitychange',refresh);window.addEventListener('online',refresh);
  refresh()
 }
 return {start,can,show,state,lock,ready:()=>!!catalog,subtitles:id=>catalog?.captions[id]}
})();
