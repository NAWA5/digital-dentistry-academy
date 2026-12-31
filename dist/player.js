/* Caption times are absolute seconds from the start of each video. */
(() => {
  const dialog = document.getElementById('videoDialog');
  const wrap = document.getElementById('frameWrap');
  const line = document.getElementById('captionLine');
  const toggle = document.getElementById('captionToggle');
  const expand = document.getElementById('expandVideo');
  const transcript = document.createElement('details');
  transcript.id = 'captionFallback';
  transcript.hidden = true;
  line.after(transcript);
  function offerTranscript(current) {
    if (transcript.hasChildNodes()) return;
    const label = document.createElement('summary');
    label.textContent = current.guide ? 'قراءة شرح الفصول مع التوقيت' : 'قراءة الترجمة العربية مع التوقيت';
    const list = document.createElement('div');
    for (const [start, end, text] of current.rows) {
      if (end <= current.offset) continue;
      const row = document.createElement('p');
      const time = document.createElement('bdi');
      time.dir = 'ltr';
      time.textContent = Math.floor(start / 60) + ':' + String(Math.floor(start % 60)).padStart(2,'0');
      row.append(time, document.createTextNode(text));
      list.append(row);
    }
    transcript.append(label, list);
  }
  const pref = 'academy.arabicCaptions';
  let enabled = true;
  try { enabled = localStorage.getItem(pref) !== 'off'; } catch {}
  let session, api;

  function youtube() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (!api) api = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      const timeout = setTimeout(fail, 18000);
      function fail() {
        clearTimeout(timeout);
        script.remove();
        api = null;
        reject(new Error('Player API unavailable'));
      }
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(timeout);
        resolve(window.YT);
      };
      script.onerror = fail;
      document.head.append(script);
    });
    return api;
  }

  window.academyYT = youtube;

  function render(time, rows) {
    let lo = 0, hi = rows.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (rows[mid][0] <= time) lo = mid + 1;
      else hi = mid;
    }
    const cue = rows[lo - 1];
    const text = !cue ? 'تبدأ الترجمة مع الكلام' :
      time < cue[1] ? cue[2] : '';
    if (line.textContent !== text) line.textContent = text;
  }

  function refresh() {
    const current = session;
    if (!current) return;
    toggle.hidden = !current.rows;
    toggle.setAttribute('aria-pressed', String(enabled));
    const mode = current.guide ? 'شرح الفصول' : 'الترجمة العربية';
    toggle.textContent = mode;
    toggle.title = (enabled ? 'إخفاء ' : 'إظهار ') + mode;
    expand.title = current.guide ? 'تكبير الفيديو مع الشرح' : 'تكبير الفيديو مع الترجمة';
    expand.setAttribute('aria-label',expand.title);
    line.hidden = !current.rows || !enabled;
    transcript.hidden = line.hidden || !current.error;
    if (line.hidden) return;
    if (current.error) offerTranscript(current);
    if (current.error) line.textContent = `تعذّرت مزامنة ${mode}. أعد فتح الفيديو للمحاولة مجددًا.`;
    else if (!current.clock) line.textContent = `جارٍ ربط ${mode} بالفيديو…`;
    else if (current.ended) line.textContent = '';
    else render(current.clock(), current.rows);
  }

  function cleanup() {
    const old = session;
    session = null;
    clearInterval(old?.timer);
    clearTimeout(old?.timeout);
    old?.player?.destroy?.();
    transcript.replaceChildren();
    transcript.hidden = true;
    transcript.open = false;
    wrap.replaceChildren();
    line.textContent = '';
    line.hidden = true;
    dialog.classList.remove('expanded');
    expand.setAttribute('aria-pressed', 'false');
  }
  toggle.onclick = () => {
    enabled = !enabled;
    try { localStorage.setItem(pref, enabled ? 'on' : 'off'); } catch {}
    refresh();
  };
  expand.onclick = () => {
    expand.setAttribute('aria-pressed', String(dialog.classList.toggle('expanded')));
  };
  document.getElementById('closeVideo').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (!dialog.open) cleanup(); });

  window.playVideo = (id, start, title, source = '') => {
    cleanup();
    const guide = window.barGuides?.[id];
    const rows = guide || window.arabicCaptions?.[id];
    const current = session = { rows, guide };
    document.getElementById('dialogTitle').textContent = title;
    const native = /^https?:/.test(source);
    const el = document.createElement(native ? 'video' : 'iframe');
    el.title = title;
    const offset = Math.max(0, Number(start) || 0);
    current.offset = offset;
    if (native) {
      el.controls = el.autoplay = el.playsInline = true;
      el.src = source;
      el.onloadedmetadata = () => { if (offset) el.currentTime = offset; };
      current.clock = () => el.currentTime;
      el.onended = () => { current.ended = true; };
      el.onplay = () => { current.ended = false; };
    } else {
      const params = new URLSearchParams({autoplay:1, start:offset, rel:0, playsinline:1, hl:'ar'});
      if (!rows) {
        params.set('cc_lang_pref','ar');
        params.set('cc_load_policy','1');
      } else {
        params.set('enablejsapi','1');
        params.set('origin',location.origin);
      }
      el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      el.allowFullscreen = true;
      el.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?' + params;
    }
    wrap.append(el);
    refresh();
    dialog.showModal();
    if (!rows) return;
    current.timer = setInterval(() => {
      if (current === session && enabled && current.clock && !document.hidden) refresh();
    }, 120);
    if (native) return;
    const failed = () => {
      if (session !== current) return;
      current.error = true;
      refresh();
    };
    current.timeout = setTimeout(failed, 22000);
    youtube().then(YT => {
      if (session !== current) return;
      current.player = new YT.Player(el, {events: {
        onReady({target}) {
          if (session !== current) return;
          clearTimeout(current.timeout);
          current.error = false;
          current.clock = () => target.getCurrentTime();
          refresh();
        },
        onStateChange({data}) {
          if (session !== current) return;
          current.ended = data === YT.PlayerState.ENDED;
          refresh();
        },
        onError: failed
      }});
    }).catch(failed);
  };
})();
