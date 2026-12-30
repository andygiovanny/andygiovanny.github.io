/* tt-share-card.js — the "trading cards" a visitor can share (2026-12-29):
   the duck unlock card and the Stats page card. Loaded only when someone
   presses a Share button, so it costs nothing on page load. Draws a still PNG in the browser; nothing is uploaded.
   GA4: duck_share {tool: duck id, source: 'unlock_card' | 'stats_card',
                    mode: open | share | copy | download}
   (registered params only). */
(function () {
  'use strict';

  /* translations (2026-12-29): the /xx/ path picks the language */
  var LANG = (/^\/(id|es|pt|vi|ar)(\/|$)/.exec(window.location.pathname) || [0, 'en'])[1];
  var STR = {
    en: { duckTitle: 'Share your duck', statsTitle: 'Share your stats', statsCardTitle: 'My focus stats', altDuck: 'Trading card for {name}', altStats: 'Trading card with your focus stats', shareDuckText: 'I unlocked {name} on tomatotimers.com', shareStatsText: 'My focus stats on tomatotimers.com', making: 'Making your card…', showTasks: 'Show my task names', share: 'Share', copy: 'Copy image', download: 'Download image', copied: 'Copied. Paste it into a chat.', shareFail: 'Sharing didn’t work. Try Download.', copyFail: 'Copying didn’t work. Try Download.', close: 'Close', timeFocused: 'Time focused', tasksFinished: 'Tasks finished', sessions: 'Sessions', dayStreak: 'Day streak', 'with': 'With {name}', unlockedBy: 'Unlocked by: {req}', moreTasks: '+ {n} more', min: 'min', h: 'h', hour: 'hour', hours: 'hours', focusMin: 'Focus {d}', breakMin: 'Take {d} of breaks', sessionsReq: 'Complete {n} focus sessions', breaks: 'Take {n} breaks', days: 'Focus on {n} different days', streak1: 'Build 1 streak (focus 2 days in a row)', streaks: 'Build {n} streaks (2 focus days in a row = 1)', streak: 'Reach a {n}-day focus streak', tasks: 'Complete {n} tasks',
      tiers: { base: 'BASE', common: 'COMMON', rare: 'RARE', epic: 'EPIC', legendary: 'LEGENDARY', supporter: 'SUPPORTER' } },
    id: { duckTitle: 'Bagikan bebekmu', statsTitle: 'Bagikan statistikmu', statsCardTitle: 'Statistik fokusku', altDuck: 'Kartu koleksi {name}', altStats: 'Kartu koleksi berisi statistik fokusmu', shareDuckText: 'Aku membuka {name} di tomatotimers.com', shareStatsText: 'Statistik fokusku di tomatotimers.com', making: 'Membuat kartumu…', showTasks: 'Tampilkan nama tugasku', share: 'Bagikan', copy: 'Salin gambar', download: 'Unduh gambar', copied: 'Tersalin. Tempel di obrolan.', shareFail: 'Gagal membagikan. Coba Unduh.', copyFail: 'Gagal menyalin. Coba Unduh.', close: 'Tutup', timeFocused: 'Waktu fokus', tasksFinished: 'Tugas selesai', sessions: 'Sesi', dayStreak: 'Rentetan hari', 'with': 'Bersama {name}', unlockedBy: 'Dibuka dengan: {req}', moreTasks: '+ {n} lagi', min: 'mnt', h: 'jam', hour: 'jam', hours: 'jam', focusMin: 'Fokus {d}', breakMin: 'Istirahat {d}', sessionsReq: 'Selesaikan {n} sesi fokus', breaks: 'Ambil {n} istirahat', days: 'Fokus di {n} hari berbeda', streak1: 'Buat 1 rentetan (fokus 2 hari berturut-turut)', streaks: 'Buat {n} rentetan (2 hari fokus berturut = 1)', streak: 'Capai rentetan fokus {n} hari', tasks: 'Selesaikan {n} tugas',
      tiers: { base: 'DASAR', common: 'UMUM', rare: 'LANGKA', epic: 'EPIK', legendary: 'LEGENDARIS', supporter: 'SUPPORTER' } },
    es: { duckTitle: 'Comparte tu pato', statsTitle: 'Comparte tus estadísticas', statsCardTitle: 'Mi enfoque', altDuck: 'Carta coleccionable de {name}', altStats: 'Carta coleccionable con tus estadísticas de enfoque', shareDuckText: 'Desbloqueé {name} en tomatotimers.com', shareStatsText: 'Mis estadísticas de enfoque en tomatotimers.com', making: 'Creando tu carta…', showTasks: 'Mostrar los nombres de mis tareas', share: 'Compartir', copy: 'Copiar imagen', download: 'Descargar imagen', copied: 'Copiada. Pégala en un chat.', shareFail: 'No se pudo compartir. Prueba Descargar.', copyFail: 'No se pudo copiar. Prueba Descargar.', close: 'Cerrar', timeFocused: 'Tiempo de enfoque', tasksFinished: 'Tareas terminadas', sessions: 'Sesiones', dayStreak: 'Racha de días', 'with': 'Con {name}', unlockedBy: 'Desbloqueado al: {req}', moreTasks: '+ {n} más', min: 'min', h: 'h', hour: 'hora', hours: 'horas', focusMin: 'Enfocarte {d}', breakMin: 'Descansar {d}', sessionsReq: 'Completar {n} sesiones de enfoque', breaks: 'Tomar {n} descansos', days: 'Enfocarte {n} días distintos', streak1: 'Lograr 1 racha (2 días seguidos)', streaks: 'Lograr {n} rachas (2 días seguidos = 1)', streak: 'Alcanzar una racha de {n} días', tasks: 'Completar {n} tareas',
      tiers: { base: 'BÁSICO', common: 'COMÚN', rare: 'RARO', epic: 'ÉPICO', legendary: 'LEGENDARIO', supporter: 'SUPPORTER' } },
    pt: { duckTitle: 'Compartilhe seu pato', statsTitle: 'Compartilhe suas estatísticas', statsCardTitle: 'Meu foco', altDuck: 'Carta colecionável de {name}', altStats: 'Carta colecionável com suas estatísticas de foco', shareDuckText: 'Desbloqueei {name} no tomatotimers.com', shareStatsText: 'Minhas estatísticas de foco no tomatotimers.com', making: 'Criando sua carta…', showTasks: 'Mostrar os nomes das minhas tarefas', share: 'Compartilhar', copy: 'Copiar imagem', download: 'Baixar imagem', copied: 'Copiada. Cole em um chat.', shareFail: 'Não foi possível compartilhar. Tente Baixar.', copyFail: 'Não foi possível copiar. Tente Baixar.', close: 'Fechar', timeFocused: 'Tempo de foco', tasksFinished: 'Tarefas concluídas', sessions: 'Sessões', dayStreak: 'Sequência de dias', 'with': 'Com {name}', unlockedBy: 'Desbloqueado ao: {req}', moreTasks: '+ {n} mais', min: 'min', h: 'h', hour: 'hora', hours: 'horas', focusMin: 'Focar {d}', breakMin: 'Fazer {d} de pausas', sessionsReq: 'Concluir {n} sessões de foco', breaks: 'Fazer {n} pausas', days: 'Focar em {n} dias diferentes', streak1: 'Fazer 1 sequência (2 dias seguidos)', streaks: 'Fazer {n} sequências (2 dias seguidos = 1)', streak: 'Alcançar uma sequência de {n} dias', tasks: 'Concluir {n} tarefas',
      tiers: { base: 'BÁSICO', common: 'COMUM', rare: 'RARO', epic: 'ÉPICO', legendary: 'LENDÁRIO', supporter: 'SUPPORTER' } },
    vi: { duckTitle: 'Chia sẻ vịt của bạn', statsTitle: 'Chia sẻ thống kê', statsCardTitle: 'Thống kê tập trung', altDuck: 'Thẻ sưu tầm {name}', altStats: 'Thẻ sưu tầm có thống kê tập trung của bạn', shareDuckText: 'Tôi đã mở khóa {name} trên tomatotimers.com', shareStatsText: 'Thống kê tập trung của tôi trên tomatotimers.com', making: 'Đang tạo thẻ…', showTasks: 'Hiện tên việc của tôi', share: 'Chia sẻ', copy: 'Sao chép ảnh', download: 'Tải ảnh xuống', copied: 'Đã sao chép. Dán vào khung chat.', shareFail: 'Không chia sẻ được. Hãy thử Tải xuống.', copyFail: 'Không sao chép được. Hãy thử Tải xuống.', close: 'Đóng', timeFocused: 'Thời gian tập trung', tasksFinished: 'Việc đã xong', sessions: 'Phiên', dayStreak: 'Chuỗi ngày', 'with': 'Cùng {name}', unlockedBy: 'Mở khóa nhờ: {req}', moreTasks: '+ {n} việc nữa', min: 'phút', h: 'giờ', hour: 'giờ', hours: 'giờ', focusMin: 'Tập trung {d}', breakMin: 'Nghỉ {d}', sessionsReq: 'Hoàn thành {n} phiên tập trung', breaks: 'Nghỉ {n} lần', days: 'Tập trung {n} ngày khác nhau', streak1: 'Tạo 1 chuỗi (2 ngày liên tiếp)', streaks: 'Tạo {n} chuỗi (2 ngày liên tiếp = 1)', streak: 'Đạt chuỗi tập trung {n} ngày', tasks: 'Hoàn thành {n} việc',
      tiers: { base: 'CƠ BẢN', common: 'THƯỜNG', rare: 'HIẾM', epic: 'SỬ THI', legendary: 'HUYỀN THOẠI', supporter: 'SUPPORTER' } },
    ar: { duckTitle: 'شارك بطتك', statsTitle: 'شارك إحصاءاتك', statsCardTitle: 'إحصاءات تركيزي', altDuck: 'بطاقة {name}', altStats: 'بطاقة بإحصاءات تركيزك', shareDuckText: 'فتحت {name} على tomatotimers.com', shareStatsText: 'إحصاءات تركيزي على tomatotimers.com', making: 'نجهّز بطاقتك…', showTasks: 'إظهار أسماء مهامي', share: 'مشاركة', copy: 'نسخ الصورة', download: 'تنزيل الصورة', copied: 'تم النسخ. الصقها في أي محادثة.', shareFail: 'تعذرت المشاركة. جرّب التنزيل.', copyFail: 'تعذر النسخ. جرّب التنزيل.', close: 'إغلاق', timeFocused: 'وقت التركيز', tasksFinished: 'المهام المكتملة', sessions: 'الجلسات', dayStreak: 'سلسلة الأيام', 'with': 'مع {name}', unlockedBy: 'فُتحت بعد: {req}', moreTasks: '+ {n} أخرى', min: 'دقيقة', h: 'س', hour: 'ساعة', hours: 'ساعات', focusMin: 'التركيز لمدة {d}', breakMin: 'الاستراحة لمدة {d}', sessionsReq: 'إكمال جلسات تركيز: {n}', breaks: 'أخذ استراحات: {n}', days: 'أيام تركيز مختلفة: {n}', streak1: 'سلسلة واحدة (تركيز يومين متتاليين)', streaks: 'عدد السلاسل: {n} (كل يومين متتاليين = 1)', streak: 'سلسلة تركيز بعدد أيام: {n}', tasks: 'إكمال مهام: {n}',
      tiers: { base: 'أساسية', common: 'شائعة', rare: 'نادرة', epic: 'ملحمية', legendary: 'أسطورية', supporter: 'SUPPORTER' } }
  };
  var L = STR[LANG];
  var RTL = LANG === 'ar';   /* labels start at the right */
  function fill(text, key, value) { return text.replace('{' + key + '}', function () { return value; }); }

  /* the unlock requirement in the page's language */
  function goalText(U, id) {
    var req = U && U.reqOf && U.reqOf(id);
    if (!req) return '';
    var d = req.t < 60 ? req.t + ' ' + L.min
      : (req.t % 60 ? (req.t / 60).toFixed(1) : req.t / 60) + ' ' + (req.t === 60 ? L.hour : L.hours);
    var key = { focusMin: 'focusMin', breakMin: 'breakMin', sessions: 'sessionsReq', breaks: 'breaks',
      days: 'days', streaks: req.t === 1 ? 'streak1' : 'streaks', streak: 'streak', tasks: 'tasks' }[req.m];
    return key ? fill(fill(L[key], 'd', d), 'n', req.t) : '';
  }

  var W = 1080, H = 1350;
  /* Baloo Tammudu has no Vietnamese letters, so Vietnamese uses the system font */
  var FONT = (/^\/vi(\/|$)/.test(window.location.pathname) ? '' : '"Baloo Tammudu",') + '"Segoe UI",system-ui,sans-serif';
  var TIER_COLOR = { common: '#5FA46A', rare: '#4A7FA5', epic: '#8E6BB8', legendary: '#D99A2B', supporter: '#F29CB9' };

  function track(id, source, mode) {
    try { if (window.TTEvent) window.TTEvent('duck_share', { tool: id, source: source, mode: mode }); } catch (e) {}
  }

  function loadImage(src) {
    return new Promise(function (ok, fail) {
      var im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = fail;
      im.src = src;
    });
  }

  function duration(sec) {
    var min = Math.max(1, Math.round(sec / 60));
    if (min < 60) return min + ' ' + L.min;
    var h = Math.floor(min / 60), m = min % 60;
    return h + ' ' + L.h + (m ? ' ' + m + ' ' + L.min : '');
  }

  /* only what was really recorded for this unlock */
  function facts(id, entry) {
    var U = window.TTMascotUnlocks;
    var out = { tier: (U && U.tierOf(id)) || 'common', goal: '', focus: null, tasks: [] };
    out.goal = goalText(U, id);
    if (entry && entry.focusSec >= 60) out.focus = duration(entry.focusSec);
    if (entry && entry.tasks) out.tasks = entry.tasks.filter(Boolean);
    return out;
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function fit(c, text, max) {
    if (c.measureText(text).width <= max) return text;
    var chars = Array.from(text);
    while (chars.length && c.measureText(chars.join('') + '…').width > max) chars.pop();
    return chars.join('') + '…';
  }

  /* frame + title on the left + pill on the right, shared by both cards */
  function drawTop(canvas, color, title, pillText) {
    var c = canvas.getContext('2d');
    canvas.width = W; canvas.height = H;
    c.direction = RTL ? 'rtl' : 'ltr';

    c.fillStyle = color; roundRect(c, 0, 0, W, H, 56); c.fill();
    c.fillStyle = '#FBF3E4'; roundRect(c, 30, 30, W - 60, H - 60, 36); c.fill();

    /* header: name + rarity */
    c.textBaseline = 'alphabetic';
    c.textAlign = 'right';
    c.font = '700 30px ' + FONT;
    var pill = c.measureText(pillText).width + 44;
    c.fillStyle = color; roundRect(c, W - 70 - pill, 74, pill, 52, 26); c.fill();
    c.fillStyle = color === TIER_COLOR.supporter ? '#58240E' : '#fff'; /* dark text on light pink */
    c.fillText(pillText, W - 92, 111);
    c.textAlign = 'left';
    c.fillStyle = '#58240E';
    var size = 68;
    do { c.font = '800 ' + size + 'px ' + FONT; size -= 2; }
    while (size > 40 && c.measureText(title).width > W - 160 - pill);
    c.fillText(fit(c, title, W - 160 - pill), 70, 124);
    return c;
  }

  function drawArt(c, color, art, artH) {
    c.fillStyle = '#fff'; roundRect(c, 70, 160, W - 140, artH, 28); c.fill();
    if (art) {
      var k = Math.min((W - 180) / art.naturalWidth, (artH - 40) / art.naturalHeight);
      var aw = art.naturalWidth * k, ah = art.naturalHeight * k;
      c.drawImage(art, (W - aw) / 2, 160 + (artH - ah) / 2, aw, ah);
    }
    c.lineWidth = 6; c.strokeStyle = color; roundRect(c, 70, 160, W - 140, artH, 28); c.stroke();
  }

  /* label ......... value lines; returns the next baseline */
  function rows(c, y, list) {
    list.forEach(function (r) {
      c.textAlign = RTL ? 'right' : 'left'; c.fillStyle = '#8C5A3E'; c.font = '600 38px ' + FONT;
      c.fillText(fit(c, r[0], W - 420), RTL ? W - 80 : 80, y);
      c.textAlign = RTL ? 'left' : 'right'; c.fillStyle = '#58240E'; c.font = '800 46px ' + FONT;
      c.fillText(r[1], RTL ? 80 : W - 80, y);
      c.fillStyle = 'rgba(140,90,62,.18)'; c.fillRect(70, y + 22, W - 140, 3);
      y += 84;
    });
    return y;
  }

  function drawFooter(c, line) {
    c.textAlign = 'center';
    if (line) {
      c.fillStyle = '#8C5A3E'; c.font = '600 32px ' + FONT;
      c.fillText(fit(c, line, W - 140), W / 2, H - 128);
    }
    c.fillStyle = '#DE4B3A'; c.font = '800 46px ' + FONT;
    c.fillText('tomatotimers.com', W / 2, H - 66);
  }

  function drawUnlock(canvas, item, f, art, showTasks) {
    var color = TIER_COLOR[f.tier] || TIER_COLOR.common;
    var c = drawTop(canvas, color, item.label, L.tiers[f.tier] || f.tier.toUpperCase());

    /* the duck: shrinks when there are task names to fit underneath */
    var names = showTasks ? f.tasks.slice(0, 3) : [];
    var artH = names.length ? 640 : (f.focus || f.tasks.length) ? 760 : 960;
    drawArt(c, color, art, artH);

    var list = [];
    if (f.focus) list.push([L.timeFocused, f.focus]);
    if (f.tasks.length) list.push([L.tasksFinished, String(f.tasks.length)]);
    var y = rows(c, 160 + artH + 74, list);
    if (names.length) {
      c.textAlign = RTL ? 'right' : 'left'; c.fillStyle = '#58240E'; c.font = '600 34px ' + FONT;
      names.forEach(function (n) {
        c.fillText('✓ ' + fit(c, n, W - 220), RTL ? W - 90 : 90, y - 14);
        y += 46;
      });
      if (f.tasks.length > names.length) {
        c.fillStyle = '#8C5A3E';
        c.fillText(fill(L.moreTasks, 'n', f.tasks.length - names.length), RTL ? W - 126 : 126, y - 14);
        y += 46;
      }
    }

    drawFooter(c, f.goal ? fill(L.unlockedBy, 'req', f.goal) : '');
  }

  function drawStats(canvas, item, st, art) {
    var color = TIER_COLOR[st.tier] || TIER_COLOR.common;
    var c = drawTop(canvas, color, L.statsCardTitle, st.period.toUpperCase());
    drawArt(c, color, art, 660);
    rows(c, 894, [
      [L.timeFocused, st.focus],
      [L.sessions, String(st.sessions)],
      [L.tasksFinished, String(st.tasks)],
      [L.dayStreak, String(st.streak)]
    ]);
    drawFooter(c, fill(L['with'], 'name', item.label));
  }

  var overlay = null, lastFocus = null;
  function close() {
    if (!overlay) return;
    overlay.remove(); overlay = null;
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  }
  function onKey(e) { if (e.key === 'Escape') close(); }

  function injectCss() {
    if (document.getElementById('tts-css')) return;
    var s = document.createElement('style');
    s.id = 'tts-css';
    s.textContent =
      '#tts-overlay{position:fixed;inset:0;z-index:4100;background:rgba(60,30,20,.55);display:flex;' +
        'align-items:center;justify-content:center;padding:14px;box-sizing:border-box;}' +
      '#tts-box{position:relative;background:#FBF3E4;color:#58240E;border:2px solid #E2D0AF;border-radius:16px;' +
        'width:min(390px,100%);max-height:100%;overflow-y:auto;padding:14px;box-sizing:border-box;text-align:center;' +
        'font-family:' + FONT + ';}' +
      'html.theme-dark #tts-box,body.theme-dark #tts-box{background:#1f1813;color:#E8D9B8;border-color:#3a2d20;}' +
      '#tts-box h3{margin:0 24px 10px;font-size:17px;}' +
      '#tts-box .tts-x{position:absolute;right:10px;top:8px;background:none;border:none;color:inherit;font-size:20px;cursor:pointer;}' +
      '#tts-box img{display:block;margin:0 auto;max-width:100%;max-height:56vh;border-radius:16px;}' +
      '#tts-box label{display:flex;gap:6px;justify-content:center;align-items:center;font-size:13px;margin:10px 0 0;}' +
      '#tts-box .tts-acts{display:flex;gap:8px;margin-top:12px;}' +
      '#tts-box .tts-btn{flex:1;height:38px;border-radius:50px;border:2px solid #DE4B3A;background:#DE4B3A;color:#fff;' +
        'font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;}' +
      '#tts-box .tts-btn.ghost{background:transparent;color:#DE4B3A;}' +
      '#tts-box .tts-btn:disabled{opacity:.5;cursor:default;}' +
      'html.theme-dark #tts-box .tts-btn,body.theme-dark #tts-box .tts-btn{border-color:#E0A458;background:#E0A458;color:#241b14;}' +
      'html.theme-dark #tts-box .tts-btn.ghost,body.theme-dark #tts-box .tts-btn.ghost{background:transparent;color:#E0A458;}' +
      '#tts-box .tts-note{font-size:12.5px;min-height:18px;margin:8px 0 0;}';
    document.head.appendChild(s);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* cfg: {id, item, source, title, alt, fileName, shareText, hasTasks,
           draw(canvas, art, showTasks)} */
  function show(cfg) {
    var id = cfg.id, item = cfg.item;
    function sent(mode) { track(id, cfg.source, mode); }
    close();
    injectCss();
    sent('open');
    lastFocus = document.activeElement;
    var showTasks = true, art = null, blob = null, turn = 0;

    overlay = el('div'); overlay.id = 'tts-overlay';
    var box = el('div'); box.id = 'tts-box';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', cfg.title);
    var x = el('button', 'tts-x', '×'); x.type = 'button'; x.setAttribute('aria-label', L.close);
    x.addEventListener('click', close);
    box.appendChild(x);
    box.appendChild(el('h3', null, cfg.title));
    var preview = el('img'); preview.alt = cfg.alt; preview.style.display = 'none';
    box.appendChild(preview);
    var note = el('p', 'tts-note', L.making);

    if (cfg.hasTasks) {
      var lab = el('label');
      var cb = el('input'); cb.type = 'checkbox'; cb.checked = true;
      cb.addEventListener('change', function () { showTasks = cb.checked; render(); });
      lab.appendChild(cb); lab.appendChild(el('span', null, L.showTasks));
      box.appendChild(lab);
    }

    var acts = el('div', 'tts-acts');
    var buttons = [];
    function button(text, ghost, fn) {
      var b = el('button', 'tts-btn' + (ghost ? ' ghost' : ''), text);
      b.type = 'button'; b.disabled = true;
      b.addEventListener('click', fn);
      acts.appendChild(b); buttons.push(b);
    }
    var fileName = cfg.fileName;
    function asFile() { return new File([blob], fileName, { type: 'image/png' }); }
    var canShare = false;
    try {
      canShare = !!(navigator.share && navigator.canShare &&
        navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }));
    } catch (e) {}

    if (canShare) {
      button(L.share, false, function () {
        navigator.share({ files: [asFile()], text: cfg.shareText })
          .then(function () { sent('share'); })
          .catch(function (e) { if (!e || e.name !== 'AbortError') note.textContent = L.shareFail; });
      });
    } else if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      button(L.copy, false, function () {
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
          .then(function () { note.textContent = L.copied; sent('copy'); })
          .catch(function () { note.textContent = L.copyFail; });
      });
    }
    button(L.download, buttons.length > 0, function () {
      var a = el('a');
      a.href = URL.createObjectURL(blob); a.download = fileName;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      sent('download');
    });
    box.appendChild(acts);
    box.appendChild(note);
    overlay.appendChild(box);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    x.focus();

    var canvas = document.createElement('canvas');
    function render() {
      var mine = ++turn;
      buttons.forEach(function (b) { b.disabled = true; });
      cfg.draw(canvas, art, showTasks);
      canvas.toBlob(function (b) {
        if (mine !== turn || !b) return;
        blob = b;
        var old = preview.src;
        preview.src = URL.createObjectURL(b);
        if (old.indexOf('blob:') === 0) URL.revokeObjectURL(old);
        preview.style.display = '';
        note.textContent = '';
        buttons.forEach(function (btn) { btn.disabled = false; });
      }, 'image/png');
    }
    var fonts = document.fonts && document.fonts.load
      ? document.fonts.load('800 68px "Baloo Tammudu"', RTL ? 'aا' : undefined).catch(function () {})
      : null;
    /* the full-size art (first frame); the small thumbnail if it can't load */
    Promise.all([loadImage(item.file).catch(function () { return loadImage(item.thumb); }), fonts])
      .then(function (r) { art = r[0]; render(); })
      .catch(function () { render(); });
  }

  function open(id, item, entry) {
    var f = facts(id, entry);
    show({ id: id, item: item, source: 'unlock_card', title: L.duckTitle,
      alt: fill(L.altDuck, 'name', item.label), fileName: 'tomato-timer-' + id + '.png',
      shareText: fill(L.shareDuckText, 'name', item.label), hasTasks: f.tasks.length > 0,
      draw: function (canvas, art, showTasks) { drawUnlock(canvas, item, f, art, showTasks); } });
  }

  /* st: {period, focus, sessions, tasks, streak}. The duck is picked at
     random from the ones earned, or from the free ones if none yet. */
  function openStats(st) {
    var U = window.TTMascotUnlocks, M = window.TTMascot;
    if (!U || !M) return;
    var items = M.REGISTRY.items;
    var have = U.unlockedIds().filter(function (i) { return items[i]; });
    var earned = have.filter(function (i) { return U.tierOf(i) !== 'base'; });
    var pool = earned.length ? earned : have;
    if (!pool.length) return;
    var id = pool[Math.floor(Math.random() * pool.length)], item = items[id];
    var data = { period: st.period, focus: st.focus, sessions: st.sessions, tasks: st.tasks,
      streak: st.streak, tier: U.tierOf(id) };
    show({ id: id, item: item, source: 'stats_card', title: L.statsTitle,
      alt: L.altStats, fileName: 'tomato-timer-stats.png',
      shareText: L.shareStatsText, hasTasks: false,
      draw: function (canvas, art) { drawStats(canvas, item, data, art); } });
  }

  window.TTShareCard = { open: open, openStats: openStats, close: close };
})();
