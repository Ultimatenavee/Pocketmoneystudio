/* Pocket Money Studio website — no build step, no tracking, no network calls
 * except loading the page's own files. */
(() => {
  'use strict';

  /* ---------- Greeting that matches the chosen town scene ---------- */
  const greet = { morning: 'สวัสดีตอนเช้า · เมืองของ Pocket', midday: 'สวัสดีตอนกลางวัน · เมืองของ Pocket', evening: 'สวัสดีตอนเย็น · เมืองของ Pocket', night: 'สวัสดียามค่ำคืน · เมืองของ Pocket' };
  const g = document.getElementById('greet');
  if (g) g.textContent = greet[document.documentElement.dataset.scene] || g.textContent;

  /* ---------- 2. Chat demo ----------
   * A small local splitter for the sample only. It never stores or sends text.
   * Amounts are handled in integer satang to avoid float drift. */
  const CATEGORIES = [
    { id: 'food', label: 'อาหารและเครื่องดื่ม', icon: '🍜', words: ['กาแฟ', 'ชา', 'ข้าว', 'อาหาร', 'ขนม', 'น้ำ', 'นม', 'มื้อ', 'ก๋วยเตี๋ยว', 'โกโก้', 'ลาเต้', 'ชานม', 'ผลไม้', 'coffee', 'tea'] },
    { id: 'travel', label: 'เดินทาง', icon: '🚗', words: ['เดินทาง', 'รถ', 'แท็กซี่', 'วิน', 'bts', 'mrt', 'น้ำมัน', 'ทางด่วน', 'grab', 'bolt', 'taxi', 'เรือ', 'ตั๋ว'] },
    { id: 'shopping', label: 'ช้อปปิ้ง', icon: '🛍️', words: ['เสื้อ', 'รองเท้า', 'ช้อป', 'ของใช้', 'กระเป๋า'] },
    { id: 'home', label: 'บ้านและบิล', icon: '🏠', words: ['ค่าไฟ', 'ค่าน้ำ', 'เน็ต', 'อินเทอร์เน็ต', 'ค่าเช่า', 'บิล', 'โทรศัพท์'] },
    { id: 'health', label: 'สุขภาพ', icon: '💊', words: ['ยา', 'หมอ', 'คลินิก', 'ฟิตเนส'] },
  ];
  const OTHER = { id: 'other', label: 'อื่น ๆ', icon: '🏷️' };
  const categoryFor = name => {
    const n = name.toLowerCase();
    return CATEGORIES.find(c => c.words.some(w => n.includes(w))) || OTHER;
  };
  const toSatang = s => {
    const [b, f = ''] = s.replace(/,/g, '').split('.');
    return Number(b) * 100 + Number((f + '00').slice(0, 2));
  };
  const baht = satang => '฿' + (satang / 100).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function split(text) {
    const items = [];
    const re = /([^\d\s,.][^\d]*?)\s*(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)(?:\s*(?:บาท|บ\.|฿))?/g;
    let m;
    while ((m = re.exec(text)) && items.length < 8) {
      const name = m[1].replace(/^[\s,+\-–]+|[\s,+\-–:]+$/g, '').trim();
      const satang = toSatang(m[2]);
      if (!name || !satang) continue;
      items.push({ name, satang, cat: categoryFor(name) });
    }
    return items;
  }
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const form = document.getElementById('chat-form');
  const log = document.getElementById('chat-log');
  const input = document.getElementById('chat-text');
  if (form && log && input) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      // Keep the log short: greeting + the latest exchange.
      [...log.children].slice(1).forEach(n => n.remove());
      const u = el('div', 'msg user'); u.append(el('p', '', text)); log.append(u);
      const items = split(text);
      const bot = el('div', 'msg bot' + (items.length ? ' card' : ''));
      if (!items.length) {
        bot.append(el('p', '', 'ยังหายอดเงินไม่เจอ ลองพิมพ์ชื่อตามด้วยตัวเลข เช่น “กาแฟ50 เดินทาง 60”'));
      } else {
        bot.append(el('p', 'lead', 'แยกให้แล้วนะ ตรวจรายการด้านล่างได้เลย'));
        const list = el('div');
        let total = 0;
        for (const it of items) {
          total += it.satang;
          const row = el('div', 'item');
          row.append(el('span', 'name', it.name), el('span', 'amt', baht(it.satang)));
          const tags = el('div', 'tags');
          tags.append(el('span', 'chip kind', 'รายจ่าย'), el('span', 'chip', `${it.cat.icon} ${it.cat.label}`));
          row.append(tags);
          list.append(row);
        }
        bot.append(list);
        const t = el('div', 'total'); t.append(el('span', '', `รวม ${items.length} รายการ`), el('span', '', baht(total)));
        bot.append(t, el('p', 'note', 'ข้อมูลตัวอย่าง ยังไม่ได้บันทึกที่ใด · ในแอปจะให้ตรวจและแก้ก่อนกดยืนยันบันทึก'));
      }
      log.append(bot);
      // Little hop from Pocket when the split worked.
      const mascot = document.querySelector('.chat-head img');
      if (mascot && items.length) { mascot.classList.remove('hop'); void mascot.offsetWidth; mascot.classList.add('hop'); }
      bot.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 4. Videos ----------
   * Add a tutorial by dropping its files in /video and adding an entry here.
   * Subtitles are attached only when the .vtt file actually exists. */
  const VIDEOS = [
    {
      id: 'video-launch',
      title: 'รู้จัก Pocket ในคลิปเดียว',
      kind: 'คลิปแนะนำ',
      text: 'พาเดินรอบเมืองของ Pocket: จดแบบแชต สแกนสลิป ปฏิทิน บิล งบประมาณ และการวางแผนก่อนซื้อ',
      src: 'video/pocket-launch.mp4',
      poster: 'video/pocket-launch-poster.webp',
      captions: 'video/pocket-launch.th.vtt',
      seconds: 75,
      chapters: [['จดเหมือนแชต', 10], ['สแกนสลิป', 16], ['ปฏิทิน', 20], ['บิล', 30], ['งบประมาณ', 40], ['ลองก่อนตัดสินใจ', 50], ['ข้อมูลของคุณ', 65]],
    },
    // Tutorials waiting for files (see website/README.md). Kept out of the page until ready:
    // { id:'video-first-entry', title:'จดรายการแรก', src:'video/how-to-first-entry.mp4', poster:'video/how-to-first-entry-poster.webp', captions:'video/how-to-first-entry.th.vtt', seconds:0 },
  ];
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const list = document.getElementById('video-list');

  function goFullscreen(v) {
    if (v.requestFullscreen) return v.requestFullscreen().catch(() => {});
    if (v.webkitEnterFullscreen) return v.webkitEnterFullscreen(); // iPhone Safari
    if (v.webkitRequestFullscreen) return v.webkitRequestFullscreen();
  }

  function card(vd, featured) {
    const art = el('article', 'video-card sheet' + (featured ? ' featured' : ''));
    art.id = vd.id;
    const frame = el('div', 'video-frame');
    const poster = el('img', 'poster'); poster.src = vd.poster; poster.alt = ''; poster.loading = featured ? 'eager' : 'lazy'; poster.width = 1280; poster.height = 720;
    const play = el('button', 'play'); play.type = 'button'; play.setAttribute('aria-label', `เล่นวิดีโอ ${vd.title} ความยาว ${mmss(vd.seconds)} นาที`);
    play.innerHTML = '<span class="play-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".18"/><path d="M9.5 7.5v9l7.5-4.5z" fill="currentColor"/></svg>เล่นวิดีโอ</span>';
    const dur = el('span', 'duration', mmss(vd.seconds)); dur.setAttribute('aria-hidden', 'true');
    frame.append(poster, play, dur);

    const meta = el('div', 'video-meta');
    const kind = el('p', 'eyebrow', vd.kind || 'สอนใช้งาน');
    const h = el('h3', '', vd.title);
    const p = el('p', '', vd.text || '');
    const actions = el('div', 'video-actions');
    const full = el('button', 'btn btn-ghost', 'ดูเต็มจอ'); full.type = 'button';
    const capBadge = el('span', 'badge', 'กำลังตรวจคำบรรยาย…');
    actions.append(full, el('span', 'badge', `ความยาว ${mmss(vd.seconds)} นาที`), capBadge);
    meta.append(kind, h, p, actions);

    let chapterList;
    if (vd.chapters?.length) {
      chapterList = el('ul', 'chapters'); chapterList.setAttribute('aria-label', 'ข้ามไปช่วง');
      for (const [label, t] of vd.chapters) {
        const li = el('li'); const b = el('button', '', `${mmss(t)} ${label}`); b.type = 'button'; b.dataset.t = t; li.append(b); chapterList.append(li);
      }
      meta.append(chapterList);
    }
    art.append(frame, meta);

    // The video element is created on first use, so nothing heavy loads before the viewer asks.
    let video = null; let hasCaptions = false;
    const ensure = () => {
      if (video) return video;
      video = document.createElement('video');
      video.controls = true; video.playsInline = true; video.preload = 'metadata'; video.poster = vd.poster;
      video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', '');
      video.setAttribute('aria-label', vd.title);
      const source = document.createElement('source'); source.src = vd.src; source.type = 'video/mp4'; video.append(source);
      if (hasCaptions) {
        const tr = document.createElement('track'); tr.kind = 'subtitles'; tr.srclang = 'th'; tr.label = 'ไทย'; tr.src = vd.captions; tr.default = true; video.append(tr);
      }
      frame.replaceChildren(video, dur);
      dur.hidden = true;
      return video;
    };
    const start = (t) => {
      const v = ensure();
      if (typeof t === 'number') {
        const seek = () => { v.currentTime = t; };
        v.readyState >= 1 ? seek() : v.addEventListener('loadedmetadata', seek, { once: true });
      }
      const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
      return v;
    };
    play.addEventListener('click', () => { start(); video && video.focus(); });
    full.addEventListener('click', () => { const v = start(); goFullscreen(v); });
    chapterList?.addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (b) start(Number(b.dataset.t)); });

    // Captions: only advertise them when the file is really there.
    if (vd.captions && location.protocol !== 'file:') {
      fetch(vd.captions, { method: 'HEAD' }).then(r => {
        hasCaptions = r.ok && /text\/vtt|text\/plain|octet/.test(r.headers.get('content-type') || 'text/vtt');
        capBadge.textContent = hasCaptions ? 'มีคำบรรยายไทย' : 'ยังไม่มีคำบรรยายไทย';
      }).catch(() => { capBadge.textContent = 'ยังไม่มีคำบรรยายไทย'; });
    } else capBadge.textContent = 'ยังไม่มีคำบรรยายไทย';
    return art;
  }
  if (list) VIDEOS.forEach((v, i) => list.append(card(v, i === 0)));

  /* "ดูวิธีใช้" jumps to the videos and puts focus on the first play button. */
  document.querySelectorAll('[data-howto]').forEach(a => a.addEventListener('click', () => {
    setTimeout(() => document.querySelector('#how-to .play, #how-to video')?.focus({ preventScroll: true }), 450);
  }));
})();
