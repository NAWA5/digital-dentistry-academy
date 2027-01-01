// Optional on-device captions. Never request microphone input or send audio to an API.
window.tabArabic = box => {
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 const media=navigator.mediaDevices, T=window.Translator;
 const area=document.querySelector('#liveTools'),button=document.querySelector('#translateLive'),note=document.querySelector('#liveNote');
 const audioConfig={langs:['en-US'],processLocally:true},pair={sourceLanguage:'en',targetLanguage:'ar'};
 if(!Speech?.available||!Speech.install||!('processLocally' in Speech.prototype)||!T?.availability||!media?.getDisplayMedia||!media.setCaptureHandleConfig||!window.MediaStreamTrack?.prototype.getCaptureHandle)return;
 const handle=crypto.randomUUID(),initial='ترجمة الصوت الإنجليزي';
 const hint='اختر تبويب الدرس الحالي وفعّل مشاركة صوته. الترجمة الآلية على جهازك وقد تخطئ.';
 let dead=false,session,ready=false;
 function finish(message=hint){
  const s=session;
  session=null;
  if(s){
   clearTimeout(s.clear);clearTimeout(s.restart);
   s.stream?.getTracks().forEach(t=>t.stop());
   s.speech?.abort();s.translator?.destroy();
   try{media.setCaptureHandleConfig({handle:'',permittedOrigins:[]})}catch{}
  }
  box.hidden=true;box.textContent='';
  button.textContent=ready?initial:'تجهيز الترجمة المباشرة';
  button.disabled=false;note.textContent=message
 }
 const cancel=()=>finish();
 window.addEventListener('pagehide',cancel);
 Promise.all([Speech.available(audioConfig),T.availability(pair)]).then(([a,b])=>{
  if(dead||[a,b].includes('unavailable'))return;
  ready=a==='available'&&b==='available';
  finish(ready?hint:'يلزم تنزيل حزم اللغة في المتصفح مرة واحدة. ستتم معالجة الصوت على جهازك.');
  area.hidden=false
 }).catch(()=>{});
 button.onclick=async()=>{
  if(dead)return;
  if(session){finish();return}
  if(!ready){
   button.disabled=true;note.textContent='جارٍ تجهيز اللغات على جهازك…';
   try{
    const [installed,translator]=await Promise.all([Speech.install(audioConfig),T.create(pair)]);
    translator.destroy();if(dead)return;
    if(!installed)throw Error();
    ready=true;finish()
   }catch{if(!dead)finish('تعذّر تجهيز حزم اللغات على هذا الجهاز.')}
   return
  }
  const s=session={seq:0};
  const active=()=>session===s&&!dead;
  const failed=()=>{if(active())finish('توقفت الترجمة المباشرة. تأكد من اختيار تبويب الدرس مع الصوت.')};
  try{
   media.setCaptureHandleConfig({handle,permittedOrigins:[location.origin]});
   button.textContent='إيقاف الترجمة';
   const stream=await media.getDisplayMedia({video:true,audio:{suppressLocalAudioPlayback:false},preferCurrentTab:true,selfBrowserSurface:'include',surfaceSwitching:'exclude',systemAudio:'exclude'});
   if(!active()){stream.getTracks().forEach(t=>t.stop());return}
   s.stream=stream;
   const [view]=stream.getVideoTracks(),[audio]=stream.getAudioTracks();
   const same=()=>view.getSettings().displaySurface==='browser'&&view.getCaptureHandle()?.handle===handle;
   if(!same()||!audio||audio.readyState!=='live')throw Error();
   view.enabled=false;
   view.oncapturehandlechange=()=>{if(!same())failed()};
   view.onended=audio.onended=()=>{if(active())finish()};
   const translator=await T.create(pair);
   if(!active()){translator.destroy();return}
   s.translator=translator;
   const rec=s.speech=new Speech();
   rec.lang='en-US';rec.processLocally=true;rec.continuous=true;rec.interimResults=false;
   if(!rec.processLocally)throw Error();
   rec.onresult=async e=>{
    if(!active())return;
    const phrase=Array.from(e.results).slice(e.resultIndex).filter(r=>r.isFinal).map(r=>r[0].transcript).join(' ').trim();
    if(!phrase)return;
    const seq=++s.seq;
    try{
     const text=await translator.translate(phrase);
     if(!active()||seq!==s.seq)return;
     box.textContent=text;clearTimeout(s.clear);
     s.clear=setTimeout(()=>{if(active())box.textContent=''},9000)
    }catch{failed()}
   };
   rec.onerror=e=>{if(e.error!=='no-speech')failed()};
   const start=()=>{if(active())try{if(!same()||audio.readyState!=='live')throw Error();rec.start(audio)}catch{failed()}};
   rec.onend=()=>{if(active())s.restart=setTimeout(start,350)};
   box.hidden=false;box.textContent='شغّل الفيديو لبدء الترجمة';
   note.textContent='ترجمة آلية تجريبية بعد نطق الجملة. قد تتأخر أو تخطئ في المصطلحات.';
   start()
  }catch{failed()}
 };
 return {stop(){dead=true;finish();area.hidden=true;button.onclick=null;window.removeEventListener('pagehide',cancel)}}
}
