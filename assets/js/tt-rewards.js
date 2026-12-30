/* tt-rewards.js — Reward Yourself engine v1.3 (2026-12-28, i18n en/id/es/pt/vi)
   Andy's concept: the mascot unlock engine is OUR rewards for the user;
   this is users rewarding THEMSELVES. User defines treats ("Cup of tea",
   "One episode", "30 min of gaming") and a goal built from the same
   variables the mascot engine exposes (focus minutes, sessions, tasks,
   breaks, focus days, streak points) or "complete a specific task".
   ZERO-START RULE (same lesson as mascot unlocks, Andy 2026-12-15): a goal
   snapshots the metric's CURRENT value at creation — progress accrues from
   NOW, never from lifetime stats.
   TWO CLAIM MODES: pick = goal is tied to ONE chosen treat; draw = on claim,
   a random treat from the user's pool (choice paralysis cure).
   RENEWABLE: after claiming, a metric goal re-arms with a fresh base
   snapshot — treats are consumable, the loop repeats (mascots are
   permanent collectibles; rewards are recurring).
   MASTER SWITCH (2026-12-27, Andy): rewards are OPT-IN — `enabled` starts
   FALSE for everyone (new + existing goals). Off = paused: metric progress
   freezes via pausedProgress (re-enable re-bases so nothing earned while
   paused is gained and nothing earned before is lost), pin chip hidden,
   no notifications. On = the goal runs even unpinned; a met goal surfaces a
   persistent dismissible popup card on the EN timer pages (this module's
   notifier — TT_TECHNIQUE guard), once per goal cycle (key = goalId:claims).
   TREAT CARDS (2026-12-27): pool items carry {color, icon} — days-until-style
   playful cards. icon = emoji char or 'img:<mascot-id>'.
   Persisted in tt_rewards_v1 (tt_ prefix → auto-synced by tt-sync):
     { v:1, pool:[{id,name,color,icon}], claims:0, history:[{name,goal,at}],
       enabled:false, pausedProgress:0, dismissedFor:null, notifiedFor:null,
       goal: null | { id, label, kind:'metric'|'task', metric, target, base,
                      taskId, mode:'pick'|'draw', rewardId } }
   GA4: reward_goal_set / reward_claimed — registered params only
   (tool, source, mode).
   Exposes window.TTRewards + a self-contained editor/claim modal
   (openEditor) used by the timer pin chip, the workbench widgets and the
   /reward/ page. */
(function () {
  'use strict';

  var KEY = 'tt_rewards_v1';

  /* treat-card palette + icon choices (2026-12-27 v3): icons are the
     days-until duck MASCOTS — no generic emoji (Andy's call: "no emoji like
     generic emoji, it looks bad, use the duck icon") */
  var COLORS = ['#DE4B3A', '#E0913A', '#5FA46A', '#4A7FA5', '#8E6BB8', '#C25E8E'];
  var MASCOTS = ['duck-plain', 'duck-tomato', 'duck-sunglasses', 'cat-maestro',
    'duck-explorer', 'duck-santa', 'duck-safari', 'duck-sport',
    'duck-strawhat', 'duck-sprout', 'duck-astronaut', 'duck-crying',
    'duck-monocle', 'duck-angry', 'duck-school', 'duck-headphones'];
  var DEFAULT_ICON = 'img:duck-plain';

  /* i18n (2026-12-28): window.TT_REWARDS_LANG set by the page wins, else the
     /xx/ path prefix is auto-detected; default English. Only fresh seeds,
     modals and the notifier use it — saved user data is NEVER rewritten. */
  var LANG = (function () {
    if (window.TT_REWARDS_LANG) return window.TT_REWARDS_LANG;
    try {
      var m = (window.location && window.location.pathname || '').match(/^\/(id|es|pt|vi|ar)(\/|$)/);
      if (m) return m[1];
    } catch (e) {}
    return 'en';
  })();
  var STR = {
      "en": {
          "metric_focusMin": "Focus minutes",
          "metric_breakMin": "Break minutes",
          "metric_sessions": "Focus sessions",
          "metric_breaks": "Breaks taken",
          "metric_tasks": "Tasks completed",
          "metric_days": "Focus days",
          "metric_streaks": "Streak points",
          "metric_task": "Complete a specific task",
          "unit_min": "min",
          "seed_treat1": "A proper cup of tea",
          "seed_treat2": "One episode of my show",
          "seed_treat3": "30 minutes of gaming",
          "seed_goal": "First reward",
          "title": "Reward Yourself",
          "sub": "Set a goal, earn a treat. Progress counts from now — never from old stats.",
          "cur_goal": "Current goal",
          "task_met": "Task complete — claim it!",
          "waiting": "Waiting on: ",
          "ready_tail": " — ready to claim!",
          "claim_now": "Claim my reward",
          "change_goal": "Change goal",
          "new_goal": "New goal",
          "name_ph": "Goal name (e.g. Morning focus week)",
          "target_ph": "Target",
          "no_tasks": "No open tasks — add one on a timer page",
          "the_treat": "The treat",
          "pick_treat": "Pick a treat",
          "draw_mode": "Lucky draw from pool",
          "pool_count": "My treat pool ({n})",
          "remove_treat": "Remove treat",
          "add_ph": "Add a treat (e.g. Fancy coffee out)",
          "add_btn": "Add",
          "save_goal": "Save goal",
          "start_goal": "Start this goal",
          "close": "Close",
          "clear": "Clear",
          "err_target": "Give the goal a target number.",
          "err_task": "Pick a task to complete.",
          "err_pool": "Add a treat to your pool first.",
          "finish_prefix": "Finish: ",
          "draw_title": "Lucky draw…",
          "draw_sub": "Shuffling your treat pool…",
          "claimed_title": "Reward claimed",
          "claimed_sub": "Goal complete — this one is on you.",
          "free_choice": "Free choice — pick any treat",
          "draw_mini": "Drawn at random from your pool ({n} claimed so far)",
          "pick_mini": "{n} claimed so far",
          "repeat_goal": "Repeat same goal",
          "set_new_goal": "Set a new goal",
          "set_goal": "Set a goal",
          "pop_ready": "Reward ready — ",
          "pop_draw": "Lucky draw from your treat pool. It will wait right here until you are ready.",
          "pop_pick": "Your treat: {name}. It will wait right here until you are ready.",
          "pop_pick_fallback": "from your pool",
          "pop_claim": "Claim my treat",
          "pop_later": "Later",
          "pop_dismiss_aria": "Dismiss reward notification"
      },
      "id": {
          "metric_focusMin": "Menit fokus",
          "metric_breakMin": "Menit istirahat",
          "metric_sessions": "Sesi fokus",
          "metric_breaks": "Istirahat diambil",
          "metric_tasks": "Tugas selesai",
          "metric_days": "Hari fokus",
          "metric_streaks": "Poin rentetan",
          "metric_task": "Selesaikan tugas tertentu",
          "unit_min": "mnt",
          "seed_treat1": "Secangkir teh hangat",
          "seed_treat2": "Satu episode acara favoritku",
          "seed_treat3": "Main game 30 menit",
          "seed_goal": "Hadiah pertama",
          "title": "Hadiah untuk Diri Sendiri",
          "sub": "Tetapkan tujuan, dapatkan hadiah. Kemajuan dihitung mulai sekarang — tidak pernah dari statistik lama.",
          "cur_goal": "Tujuan saat ini",
          "task_met": "Tugas selesai — ambil hadiahmu!",
          "waiting": "Menunggu: ",
          "ready_tail": " — siap diambil!",
          "claim_now": "Ambil hadiahku",
          "change_goal": "Ubah tujuan",
          "new_goal": "Tujuan baru",
          "name_ph": "Nama tujuan (mis. Pekan fokus pagi)",
          "target_ph": "Target",
          "no_tasks": "Tidak ada tugas terbuka — tambahkan di halaman timer",
          "the_treat": "Hadiahnya",
          "pick_treat": "Pilih hadiah",
          "draw_mode": "Undian acak dari koleksi",
          "pool_count": "Koleksi hadiahku ({n})",
          "remove_treat": "Hapus hadiah",
          "add_ph": "Tambah hadiah (mis. Ngopi di luar)",
          "add_btn": "Tambah",
          "save_goal": "Simpan tujuan",
          "start_goal": "Mulai tujuan ini",
          "close": "Tutup",
          "clear": "Hapus",
          "err_target": "Beri tujuanmu angka target.",
          "err_task": "Pilih tugas untuk diselesaikan.",
          "err_pool": "Tambahkan dulu hadiah ke koleksimu.",
          "finish_prefix": "Selesaikan: ",
          "draw_title": "Undian acak…",
          "draw_sub": "Mengocok koleksi hadiahmu…",
          "claimed_title": "Hadiah diambil",
          "claimed_sub": "Tujuan tercapai — yang ini untukmu.",
          "free_choice": "Pilihan bebas — pilih hadiah apa saja",
          "draw_mini": "Diundi acak dari koleksimu ({n} hadiah diambil sejauh ini)",
          "pick_mini": "{n} hadiah diambil sejauh ini",
          "repeat_goal": "Ulangi tujuan yang sama",
          "set_new_goal": "Pasang tujuan baru",
          "set_goal": "Pasang tujuan",
          "pop_ready": "Hadiah siap — ",
          "pop_draw": "Undian acak dari koleksi hadiahmu. Dia menunggu di sini sampai kamu siap.",
          "pop_pick": "Hadiahmu: {name}. Dia menunggu di sini sampai kamu siap.",
          "pop_pick_fallback": "dari koleksimu",
          "pop_claim": "Ambil hadiahku",
          "pop_later": "Nanti",
          "pop_dismiss_aria": "Tutup notifikasi hadiah"
      },
      "es": {
          "metric_focusMin": "Minutos de enfoque",
          "metric_breakMin": "Minutos de descanso",
          "metric_sessions": "Sesiones de enfoque",
          "metric_breaks": "Descansos tomados",
          "metric_tasks": "Tareas completadas",
          "metric_days": "Días de enfoque",
          "metric_streaks": "Puntos de racha",
          "metric_task": "Completar una tarea concreta",
          "unit_min": "min",
          "seed_treat1": "Una buena taza de té",
          "seed_treat2": "Un episodio de mi serie",
          "seed_treat3": "30 minutos de videojuegos",
          "seed_goal": "Primer premio",
          "title": "Prémiate",
          "sub": "Pon una meta, gana un premio. El progreso cuenta desde ahora, nunca desde estadísticas antiguas.",
          "cur_goal": "Meta actual",
          "task_met": "Tarea completada — ¡reclámala!",
          "waiting": "Esperando: ",
          "ready_tail": " — ¡lista para reclamar!",
          "claim_now": "Reclamar mi premio",
          "change_goal": "Cambiar meta",
          "new_goal": "Meta nueva",
          "name_ph": "Nombre de la meta (ej. Semana de enfoque matinal)",
          "target_ph": "Objetivo",
          "no_tasks": "No hay tareas abiertas — añade una en una página de temporizador",
          "the_treat": "El premio",
          "pick_treat": "Elegir un premio",
          "draw_mode": "Sorteo de la colección",
          "pool_count": "Mi colección de premios ({n})",
          "remove_treat": "Quitar premio",
          "add_ph": "Añade un premio (ej. Un café fuera)",
          "add_btn": "Añadir",
          "save_goal": "Guardar meta",
          "start_goal": "Empezar esta meta",
          "close": "Cerrar",
          "clear": "Borrar",
          "err_target": "Dale a tu meta un número objetivo.",
          "err_task": "Elige una tarea para completar.",
          "err_pool": "Añade primero un premio a tu colección.",
          "finish_prefix": "Terminar: ",
          "draw_title": "Sorteo…",
          "draw_sub": "Barajando tu colección de premios…",
          "claimed_title": "Premio reclamado",
          "claimed_sub": "Meta cumplida — este corre por tu cuenta.",
          "free_choice": "Elección libre — elige cualquier premio",
          "draw_mini": "Sorteado al azar de tu colección ({n} reclamados hasta ahora)",
          "pick_mini": "{n} reclamados hasta ahora",
          "repeat_goal": "Repetir la misma meta",
          "set_new_goal": "Nueva meta",
          "set_goal": "Poner una meta",
          "pop_ready": "Premio listo — ",
          "pop_draw": "Sorteo de tu colección de premios. Te esperará aquí hasta que estés listo.",
          "pop_pick": "Tu premio: {name}. Te esperará aquí hasta que estés listo.",
          "pop_pick_fallback": "de tu colección",
          "pop_claim": "Reclamar mi premio",
          "pop_later": "Luego",
          "pop_dismiss_aria": "Cerrar aviso de premio"
      },
      "pt": {
          "metric_focusMin": "Minutos de foco",
          "metric_breakMin": "Minutos de pausa",
          "metric_sessions": "Sessões de foco",
          "metric_breaks": "Pausas feitas",
          "metric_tasks": "Tarefas concluídas",
          "metric_days": "Dias de foco",
          "metric_streaks": "Pontos de sequência",
          "metric_task": "Concluir uma tarefa específica",
          "unit_min": "min",
          "seed_treat1": "Uma boa xícara de chá",
          "seed_treat2": "Um episódio da minha série",
          "seed_treat3": "30 minutos de jogo",
          "seed_goal": "Primeira recompensa",
          "title": "Recompense-se",
          "sub": "Defina uma meta, ganhe uma recompensa. O progresso conta a partir de agora — nunca das estatísticas antigas.",
          "cur_goal": "Meta atual",
          "task_met": "Tarefa concluída — resgate-a!",
          "waiting": "Aguardando: ",
          "ready_tail": " — pronta para resgatar!",
          "claim_now": "Resgatar minha recompensa",
          "change_goal": "Alterar meta",
          "new_goal": "Nova meta",
          "name_ph": "Nome da meta (ex.: Semana de foco pela manhã)",
          "target_ph": "Alvo",
          "no_tasks": "Sem tarefas abertas — adicione uma numa página de cronômetro",
          "the_treat": "A recompensa",
          "pick_treat": "Escolher uma recompensa",
          "draw_mode": "Sorteio da coleção",
          "pool_count": "Minha coleção de recompensas ({n})",
          "remove_treat": "Remover recompensa",
          "add_ph": "Adicionar recompensa (ex.: Café fora de casa)",
          "add_btn": "Adicionar",
          "save_goal": "Salvar meta",
          "start_goal": "Começar esta meta",
          "close": "Fechar",
          "clear": "Limpar",
          "err_target": "Dê um número de alvo à sua meta.",
          "err_task": "Escolha uma tarefa para concluir.",
          "err_pool": "Adicione primeiro uma recompensa à sua coleção.",
          "finish_prefix": "Concluir: ",
          "draw_title": "Sorteio…",
          "draw_sub": "Embaralhando sua coleção de recompensas…",
          "claimed_title": "Recompensa resgatada",
          "claimed_sub": "Meta cumprida — esta é por sua conta.",
          "free_choice": "Escolha livre — pegue qualquer recompensa",
          "draw_mini": "Sorteada ao acaso da sua coleção ({n} resgatadas até agora)",
          "pick_mini": "{n} resgatadas até agora",
          "repeat_goal": "Repetir a mesma meta",
          "set_new_goal": "Nova meta",
          "set_goal": "Definir uma meta",
          "pop_ready": "Recompensa pronta — ",
          "pop_draw": "Sorteio da sua coleção de recompensas. Ela espera aqui até você estar pronto.",
          "pop_pick": "Sua recompensa: {name}. Ela espera aqui até você estar pronto.",
          "pop_pick_fallback": "da sua coleção",
          "pop_claim": "Resgatar minha recompensa",
          "pop_later": "Depois",
          "pop_dismiss_aria": "Fechar aviso de recompensa"
      },
      "vi": {
          "metric_focusMin": "Phút tập trung",
          "metric_breakMin": "Phút nghỉ giải lao",
          "metric_sessions": "Phiên tập trung",
          "metric_breaks": "Số lần nghỉ giải lao",
          "metric_tasks": "Nhiệm vụ hoàn thành",
          "metric_days": "Ngày tập trung",
          "metric_streaks": "Điểm chuỗi",
          "metric_task": "Hoàn thành một nhiệm vụ cụ thể",
          "unit_min": "phút",
          "seed_treat1": "Một tách trà ấm",
          "seed_treat2": "Một tập phim yêu thích",
          "seed_treat3": "Chơi game 30 phút",
          "seed_goal": "Phần thưởng đầu tiên",
          "title": "Tự Thưởng Cho Mình",
          "sub": "Đặt mục tiêu, nhận phần thưởng. Tiến độ tính từ bây giờ — không bao giờ từ số liệu cũ.",
          "cur_goal": "Mục tiêu hiện tại",
          "task_met": "Nhiệm vụ hoàn thành — hãy nhận thưởng!",
          "waiting": "Đang chờ: ",
          "ready_tail": " — sẵn sàng nhận!",
          "claim_now": "Nhận phần thưởng của tôi",
          "change_goal": "Đổi mục tiêu",
          "new_goal": "Mục tiêu mới",
          "name_ph": "Tên mục tiêu (vd. Tuần tập trung buổi sáng)",
          "target_ph": "Chỉ tiêu",
          "no_tasks": "Chưa có nhiệm vụ nào — hãy thêm ở trang đồng hồ đếm",
          "the_treat": "Phần thưởng",
          "pick_treat": "Chọn một phần thưởng",
          "draw_mode": "Rút thăm từ bộ sưu tập",
          "pool_count": "Bộ sưu tập phần thưởng của tôi ({n})",
          "remove_treat": "Xóa phần thưởng",
          "add_ph": "Thêm phần thưởng (vd. Đi uống cà phê)",
          "add_btn": "Thêm",
          "save_goal": "Lưu mục tiêu",
          "start_goal": "Bắt đầu mục tiêu này",
          "close": "Đóng",
          "clear": "Xóa",
          "err_target": "Hãy cho mục tiêu một con số.",
          "err_task": "Chọn một nhiệm vụ để hoàn thành.",
          "err_pool": "Hãy thêm phần thưởng vào bộ sưu tập trước.",
          "finish_prefix": "Hoàn thành: ",
          "draw_title": "Rút thăm…",
          "draw_sub": "Đang xáo bộ sưu tập phần thưởng…",
          "claimed_title": "Đã nhận phần thưởng",
          "claimed_sub": "Mục tiêu hoàn thành — cái này là của bạn.",
          "free_choice": "Tự do chọn — nhận bất kỳ phần thưởng nào",
          "draw_mini": "Rút ngẫu nhiên từ bộ sưu tập của bạn (đã nhận {n} lần)",
          "pick_mini": "Đã nhận {n} lần",
          "repeat_goal": "Lặp lại mục tiêu này",
          "set_new_goal": "Đặt mục tiêu mới",
          "set_goal": "Đặt mục tiêu",
          "pop_ready": "Có phần thưởng — ",
          "pop_draw": "Rút thăm từ bộ sưu tập phần thưởng của bạn. Nó sẽ chờ ở đây cho đến khi bạn sẵn sàng.",
          "pop_pick": "Phần thưởng của bạn: {name}. Nó sẽ chờ ở đây cho đến khi bạn sẵn sàng.",
          "pop_pick_fallback": "từ bộ sưu tập của bạn",
          "pop_claim": "Nhận phần thưởng của tôi",
          "pop_later": "Để sau",
          "pop_dismiss_aria": "Đóng thông báo phần thưởng"
      },
      "ar": {
          "metric_focusMin": "دقائق التركيز",
          "metric_breakMin": "دقائق الاستراحة",
          "metric_sessions": "جلسات التركيز",
          "metric_breaks": "الاستراحات",
          "metric_tasks": "المهام المكتملة",
          "metric_days": "أيام التركيز",
          "metric_streaks": "نقاط السلاسل",
          "metric_task": "إكمال مهمة محددة",
          "unit_min": "دقيقة",
          "seed_treat1": "كوب شاي لذيذ",
          "seed_treat2": "حلقة من مسلسلي",
          "seed_treat3": "30 دقيقة من الألعاب",
          "seed_goal": "أول مكافأة",
          "title": "كافئ نفسك",
          "sub": "حدد هدفًا واحصل على مكافأة. يُحسب التقدم من الآن، وليس من الإحصاءات القديمة.",
          "cur_goal": "الهدف الحالي",
          "task_met": "اكتملت المهمة، احصل على مكافأتك!",
          "waiting": "بانتظار: \u2068",
          "ready_tail": " جاهزة لك!",
          "claim_now": "أريد مكافأتي",
          "change_goal": "تغيير الهدف",
          "new_goal": "هدف جديد",
          "name_ph": "اسم الهدف (مثلًا: أسبوع تركيز صباحي)",
          "target_ph": "الهدف",
          "no_tasks": "لا توجد مهام مفتوحة. أضف واحدة من صفحة المؤقت",
          "the_treat": "المكافأة",
          "pick_treat": "اختر مكافأة",
          "draw_mode": "سحب عشوائي من مكافآتي",
          "pool_count": "مكافآتي ({n})",
          "remove_treat": "حذف المكافأة",
          "add_ph": "أضف مكافأة (مثلًا: قهوة في الخارج)",
          "add_btn": "إضافة",
          "save_goal": "حفظ الهدف",
          "start_goal": "ابدأ هذا الهدف",
          "close": "إغلاق",
          "clear": "مسح",
          "err_target": "اكتب رقمًا للهدف.",
          "err_task": "اختر مهمة لإكمالها.",
          "err_pool": "أضف مكافأة أولًا.",
          "finish_prefix": "أكمل: \u2068",
          "draw_title": "سحب عشوائي…",
          "draw_sub": "نخلط مكافآتك…",
          "claimed_title": "حصلت على المكافأة",
          "claimed_sub": "اكتمل الهدف، وهذه المكافأة تستحقها.",
          "free_choice": "اختيار حر: أي مكافأة تريدها",
          "draw_mini": "اختيرت عشوائيًا من مكافآتك (حصلت على {n} حتى الآن)",
          "pick_mini": "حصلت على {n} حتى الآن",
          "repeat_goal": "كرر الهدف نفسه",
          "set_new_goal": "حدد هدفًا جديدًا",
          "set_goal": "حدد هدفًا",
          "pop_ready": "المكافأة جاهزة: \u2068",
          "pop_draw": "سحب عشوائي من مكافآتك. ستبقى هنا حتى تكون مستعدًا.",
          "pop_pick": "مكافأتك: \u2068{name}\u2069. ستبقى هنا حتى تكون مستعدًا.",
          "pop_pick_fallback": "من مكافآتك",
          "pop_claim": "أريد مكافأتي",
          "pop_later": "لاحقًا",
          "pop_dismiss_aria": "إغلاق إشعار المكافأة"
      }
  };
  function T(k) { return (STR[LANG] && STR[LANG][k]) || STR.en[k]; }

  /* Arabic page: a name in another language keeps its own direction in a
     dropdown. Display only (label), the option text is left alone. */
  function optLabel(op, name) { if (LANG === 'ar') op.label = '\u2068' + name + '\u2069'; }

  /* duck unlock cards (2026-12-29: all five languages) */
  var DUCK_STR = {
    en: { title: 'You unlocked {name}!', meet: 'Meet your duck', share: 'Share', close: 'Close', dismiss: 'Dismiss unlocked duck', more: '+{n} more' },
    id: { title: 'Kamu membuka {name}!', meet: 'Temui bebekmu', share: 'Bagikan', close: 'Tutup', dismiss: 'Tutup notifikasi bebek', more: '+{n} lagi' },
    es: { title: '¡Desbloqueaste {name}!', meet: 'Conoce a tu pato', share: 'Compartir', close: 'Cerrar', dismiss: 'Cerrar el aviso del pato', more: '+{n} más' },
    pt: { title: 'Você desbloqueou {name}!', meet: 'Conheça seu pato', share: 'Compartilhar', close: 'Fechar', dismiss: 'Fechar o aviso do pato', more: '+{n} mais' },
    vi: { title: 'Bạn đã mở khóa {name}!', meet: 'Gặp vịt của bạn', share: 'Chia sẻ', close: 'Đóng', dismiss: 'Đóng thông báo vịt', more: '+{n} nữa' },
    ar: { title: 'فتحت {name}!', meet: 'تعرّف على بطتك', share: 'مشاركة', close: 'إغلاق', dismiss: 'إغلاق إشعار البطة', more: '+{n} أخرى' }
  };
  function D(k) { return (DUCK_STR[LANG] || DUCK_STR.en)[k]; }

  /* migration: a pool item missing color/icon — or still carrying an old
     generic-emoji icon — gets palette slots + a duck by position. Additive
     only, never touches the user's name/id (rule 7a) */
  function migrateTreat(t, idx) {
    var duck = 'img:' + MASCOTS[idx % MASCOTS.length];
    if (typeof t !== 'object' || t === null) return { id: 'r' + idx, name: String(t), color: COLORS[idx % COLORS.length], icon: duck };
    if (!t.color) t.color = COLORS[idx % COLORS.length];
    if (!t.icon || t.icon.indexOf('img:') !== 0) t.icon = duck;
    return t;
  }

  var METRICS = {
    focusMin: { label: T('metric_focusMin'), unit: T('unit_min') },
    breakMin: { label: T('metric_breakMin'), unit: T('unit_min') },
    sessions: { label: T('metric_sessions'), unit: '' },
    breaks:   { label: T('metric_breaks'),   unit: '' },
    tasks:    { label: T('metric_tasks'),    unit: '' },
    days:     { label: T('metric_days'),     unit: '' },
    streaks:  { label: T('metric_streaks'),  unit: '' }
  };

  /* ── store ────────────────────────────────────────────────────── */
  function fresh() {
    /* WRITE-ONCE welcome seed (house rule 7b): runs only when the key is
       completely absent; deleting everything never brings it back. Three
       sample treats + one starter goal teach the feature. */
    return {
      v: 1,
      claims: 0,
      history: [],
      enabled: false,       /* master switch — OPT-IN, off by default */
      pausedProgress: 0,    /* metric progress frozen at pause time */
      dismissedFor: null,   /* goalId:claims cycle key the user dismissed */
      notifiedFor: null,    /* goalId:claims cycle key already notified */
      pool: [
        { id: 'r1', name: T('seed_treat1'), color: '#E0913A', icon: 'img:duck-strawhat' },
        { id: 'r2', name: T('seed_treat2'), color: '#4A7FA5', icon: 'img:duck-headphones' },
        { id: 'r3', name: T('seed_treat3'), color: '#5FA46A', icon: 'img:duck-sunglasses' }
      ],
      goal: {
        id: 'g1', label: T('seed_goal'), kind: 'metric', metric: 'sessions',
        target: 3, base: null, taskId: null, mode: 'draw', rewardId: null
      }
    };
  }
  var cache = null;
  function load() {
    if (cache) return cache;
    var o = null;
    try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!o || typeof o !== 'object' || o.v !== 1) {
      /* key absent → welcome seed; key present but wrong version → keep
         nothing guessable, start clean (same zero-start stance) */
      o = fresh();
      if (localStorage.getItem(KEY) == null) save(o); /* only seed when absent */
    }
    if (!Array.isArray(o.pool)) o.pool = [];
    o.pool = o.pool.map(migrateTreat);
    if (typeof o.claims !== 'number') o.claims = 0;
    if (!Array.isArray(o.history)) o.history = [];
    if (typeof o.enabled !== 'boolean') o.enabled = false; /* off by default, additive */
    if (typeof o.pausedProgress !== 'number') o.pausedProgress = 0;
    if (typeof o.dismissedFor !== 'string' && o.dismissedFor !== null) o.dismissedFor = null;
    if (typeof o.notifiedFor !== 'string' && o.notifiedFor !== null) o.notifiedFor = null;
    if (o.goal && typeof o.goal !== 'object') o.goal = null;
    cache = o;
    return o;
  }
  function save(o) {
    if (o) cache = o;
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('tt-rewards-change')); } catch (e) {}
  }

  /* ── metrics — same variables as the mascot engine (ttStats) ────── */
  function metrics() {
    var out = { focusMin: 0, breakMin: 0, sessions: 0, breaks: 0, tasks: 0, days: 0, streaks: 0 };
    try {
      if (!window.ttStats) return out;
      var rep = window.ttStats.report(0, Infinity) || {};
      out.focusMin = Math.floor((rep.focusSec || 0) / 60);
      out.breakMin = Math.floor((rep.breakSec || 0) / 60);
      out.sessions = rep.focusN || 0;
      out.breaks = rep.breakN || 0;
      out.tasks = rep.tasks || 0;
      var d = window.ttStats.data() || { s: [] };
      var set = {};
      for (var i = 0; i < d.s.length; i++) {
        if (d.s[i].k === 'focus') set[window.ttStats.dayKey(d.s[i].s)] = true;
      }
      var keys = Object.keys(set).sort();
      out.days = keys.length;
      var pts = 0, prev = null;
      for (var j = 0; j < keys.length; j++) {
        var ts = new Date(keys[j] + 'T00:00:00').getTime();
        if (prev !== null && ts - prev === 86400000) pts++;
        prev = ts;
      }
      out.streaks = pts;
    } catch (e) {}
    return out;
  }

  /* ── goal progress ────────────────────────────────────────────── */
  function taskDone(taskId) {
    try {
      var t = JSON.parse(localStorage.getItem('tt_tasks_v1') || 'null');
      var list = (t && Array.isArray(t.tasks)) ? t.tasks : [];
      for (var i = 0; i < list.length; i++) {
        if (String(list[i].id) === String(taskId)) return { found: true, done: !!list[i].done, title: list[i].title || '' };
      }
      return { found: false, done: false, title: '' };
    } catch (e) { return { found: false, done: false, title: '' }; }
  }
  function progress() {
    var o = load(), g = o.goal;
    if (!g) return null;
    if (g.kind === 'task') {
      var td = taskDone(g.taskId);
      return { kind: 'task', met: td.done, missing: !td.found, taskTitle: td.title,
               value: td.done ? 1 : 0, target: 1, pct: td.done ? 1 : 0 };
    }
    if (!METRICS[g.metric]) return null;
    /* ZERO-START: base is frozen at goal creation; null base (welcome seed)
       snapshots lazily on first read so the demo goal also starts from now */
    if (typeof g.base !== 'number') {
      g.base = metrics()[g.metric] || 0;
      save();
    }
    var cur = (metrics()[g.metric] || 0) - g.base;
    if (cur < 0) cur = 0; /* stat resets never drag progress negative */
    var pct = g.target > 0 ? Math.min(1, cur / g.target) : 0;
    return { kind: 'metric', metric: g.metric, value: cur, target: g.target,
             pct: pct, met: g.target > 0 && cur >= g.target };
  }
  function claimRewardName(o) {
    if (!o.goal) return null;
    if (o.goal.mode === 'draw') {
      if (!o.pool.length) return null;
      return o.pool[Math.floor(Math.random() * o.pool.length)].name;
    }
    for (var i = 0; i < o.pool.length; i++) {
      if (o.pool[i].id === o.goal.rewardId) return o.pool[i].name;
    }
    return null;
  }

  /* treat lookup for cards: full {id,name,color,icon} or null */
  function treatById(id) {
    var o = load();
    for (var i = 0; i < o.pool.length; i++) if (o.pool[i].id === id) return o.pool[i];
    return null;
  }

  /* ── master switch (2026-12-27, Andy: off by default, pause/resume) ──
     Pause freezes metric progress: we stash the current progress value;
     resume re-bases the goal so the delta accrued while off is discarded
     and the saved progress is kept. Task goals need no pause math — a task
     completed while off is simply met when re-enabled (user's own task). */
  function enabled() { return !!load().enabled; }
  function setEnabled(on) {
    var o = load();
    on = !!on;
    if (o.enabled === on) return;
    if (o.goal && o.goal.kind === 'metric' && typeof o.goal.base === 'number') {
      if (!on) {
        var p = progress();
        o.pausedProgress = p && p.kind === 'metric' ? p.value : 0;
      } else {
        o.goal.base = (metrics()[o.goal.metric] || 0) - o.pausedProgress;
        if (o.goal.base < 0) o.goal.base = 0;
        o.pausedProgress = 0;
      }
    }
    o.enabled = on;
    /* switching modes invalidates any pending notify/dismiss state */
    o.dismissedFor = null;
    o.notifiedFor = null;
    save();
    if (window.TTEvent) {
      try { window.TTEvent('reward_toggle', { tool: 'rewards', mode: on ? 'on' : 'off' }); } catch (e) {}
    }
  }

  /* ── completion notifier state (popup on the EN timer pages) ──
     One notification per goal cycle: key = goalId:claims. Claiming bumps
     claims → new key → the next cycle is eligible again. Dismissal is
     permanent for that cycle (user can still claim via chip/page). */
  function notifyState() {
    var o = load();
    if (!o.enabled || !o.goal) return { ready: false };
    var p = progress();
    if (!p || !p.met) return { ready: false };
    var key = o.goal.id + ':' + o.claims;
    return {
      ready: true,
      key: key,
      dismissed: o.dismissedFor === key,
      notified: o.notifiedFor === key,
      goalLabel: o.goal.label || 'Goal',
      mode: o.goal.mode,
      pickName: o.goal.mode === 'pick' ? claimRewardName(o) : null
    };
  }
  function markNotified(key) { var o = load(); o.notifiedFor = key; save(); }
  function dismissNotify(key) { var o = load(); o.dismissedFor = key; save(); }
  /* claim: goal met → hand the user their treat, count it, re-arm metric
     goals with a fresh base (renewable loop). Task goals clear instead —
     a completed task never un-completes. */
  function claim() {
    var o = load(), p = progress();
    if (!o.goal || !p || !p.met) return null;
    var name = claimRewardName(o);
    o.claims++;
    var mode = o.goal.mode;
    /* history log (2026-12-27, /reward/ page): every claim recorded with a
       timestamp, newest last, capped at 100 — "treats earned so far" */
    o.history.push({ name: name || 'Free choice', goal: o.goal.label || 'Goal', at: Date.now() });
    if (o.history.length > 100) o.history = o.history.slice(o.history.length - 100);
    /* cycle complete — clear notify state so the re-armed goal can notify
       again when it fills (claims++ already gives it a new cycle key) */
    o.dismissedFor = null;
    o.notifiedFor = null;
    if (o.goal.kind === 'metric') {
      o.goal.base = metrics()[o.goal.metric] || 0; /* re-arm from now */
    } else {
      o.goal = null;
    }
    save();
    if (window.TTEvent) {
      try { window.TTEvent('reward_claimed', { tool: 'rewards', source: claim._source || 'page', mode: mode }); } catch (e) {}
    }
    return { name: name, mode: mode, claims: o.claims };
  }

  /* ── editor + claim modal (self-contained, house style) ───────── */
  var cssDone = false;
  function injectCss() {
    if (cssDone) return; cssDone = true;
    var st = document.createElement('style');
    st.textContent =
      '#ttr-overlay{position:fixed;inset:0;z-index:4000;background:rgba(60,30,20,.45);' +
        'display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;}' +
      '#ttr-overlay[hidden]{display:none;}' +
      '#ttr-card{background:#FBF3E4;color:#58240E;border-radius:16px;border:2px solid #E2D0AF;' +
        'width:min(430px,100%);max-height:88vh;overflow-y:auto;padding:22px 22px 18px;' +
        'font-family:"Baloo Tammudu","Segoe UI",system-ui,sans-serif;box-shadow:0 18px 50px rgba(60,30,20,.35);}' +
      'html.theme-dark #ttr-card,body.theme-dark #ttr-card{background:#1f1813;color:#E8D9B8;border-color:#3a2d20;}' +
      '#ttr-card h3{margin:0 0 2px;font-size:20px;line-height:1.25;}' +
      '#ttr-card .ttr-sub{font-size:12.5px;opacity:.72;margin:0 0 14px;}' +
      '#ttr-card label.ttr-lab{display:block;font-size:12px;font-weight:700;margin:12px 0 4px;opacity:.85;}' +
      '#ttr-card input[type=text],#ttr-card input[type=number],#ttr-card select{' +
        'width:100%;box-sizing:border-box;padding:8px 12px;border-radius:50px;border:2px solid #E2D0AF;' +
        'background:#fff;color:#58240E;font-family:inherit;font-size:14px;outline:none;}' +
      'html.theme-dark #ttr-card input,html.theme-dark #ttr-card select,' +
      'body.theme-dark #ttr-card input,body.theme-dark #ttr-card select{background:#2a2018;color:#E8D9B8;border-color:#3a2d20;}' +
      '#ttr-card .ttr-row{display:flex;gap:8px;align-items:center;}' +
      '#ttr-card .ttr-row>*{flex:1 1 auto;min-width:0;}' +
      '#ttr-card .ttr-modes{display:flex;gap:8px;margin-top:4px;}' +
      '#ttr-card .ttr-mode{flex:1;padding:8px 6px;border-radius:12px;border:2px solid #E2D0AF;' +
        'background:transparent;color:inherit;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;text-align:center;}' +
      '#ttr-card .ttr-mode.on{border-color:#DE4B3A;color:#DE4B3A;}' +
      'html.theme-dark #ttr-card .ttr-mode.on,body.theme-dark #ttr-card .ttr-mode.on{border-color:#E0A458;color:#E0A458;}' +
      '#ttr-card .ttr-pool{margin:6px 0 0;padding:0;list-style:none;}' +
      '#ttr-card .ttr-pool li{display:flex;align-items:center;gap:8px;padding:6px 2px;' +
        'border-bottom:1px solid rgba(140,90,62,.15);font-size:14px;}' +
      '#ttr-card .ttr-pool li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
      '#ttr-card .ttr-del{background:none;border:none;color:rgba(140,90,62,.55);font-size:15px;cursor:pointer;padding:0 4px;line-height:1;}' +
      '#ttr-card .ttr-del:hover{color:#DE4B3A;}' +
      '#ttr-card .ttr-bar{display:block;width:100%;height:6px;border-radius:999px;' +
        'background:rgba(128,100,70,.18);overflow:hidden;margin:6px 0 2px;}' +
      '#ttr-card .ttr-bar i{display:block;height:100%;width:0;border-radius:999px;background:#DE4B3A;transition:width .3s ease;}' +
      'html.theme-dark #ttr-card .ttr-bar i,body.theme-dark #ttr-card .ttr-bar i{background:#E0A458;}' +
      '#ttr-card .ttr-actions{display:flex;gap:8px;margin-top:18px;}' +
      '#ttr-card .ttr-btn{flex:1;padding:10px 8px;border-radius:50px;border:2px solid #DE4B3A;' +
        'background:#DE4B3A;color:#fff;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;}' +
      '#ttr-card .ttr-btn.ttr-ghost{background:transparent;color:#DE4B3A;}' +
      'html.theme-dark #ttr-card .ttr-btn,body.theme-dark #ttr-card .ttr-btn{border-color:#E0A458;background:#E0A458;color:#241b14;}' +
      'html.theme-dark #ttr-card .ttr-btn.ttr-ghost,body.theme-dark #ttr-card .ttr-btn.ttr-ghost{background:transparent;color:#E0A458;}' +
      '#ttr-card .ttr-treat{font-size:24px;font-weight:700;text-align:center;margin:10px 0 4px;line-height:1.3;}' +
      '#ttr-card .ttr-mini{font-size:12px;text-align:center;opacity:.7;margin:0;}' +
      '#ttr-card .ttr-err{color:#C23A2B;font-size:12px;min-height:14px;margin:4px 0 0;}' +
      /* shuffle stage + treat card (2026-12-27 treat cards + draw shuffle) */
      '#ttr-card .ttr-shuffle{display:flex;justify-content:center;margin:12px 0 4px;min-height:96px;}' +
      '#ttr-card .ttr-tcard{display:inline-flex;align-items:center;gap:10px;max-width:100%;' +
        'padding:12px 18px;border-radius:14px;border:2px solid #DE4B3A;background:rgba(255,255,255,.55);' +
        'box-shadow:0 6px 18px rgba(60,30,20,.18);}' +
      'html.theme-dark #ttr-card .ttr-tcard,body.theme-dark #ttr-card .ttr-tcard{background:#2a2018;}' +
      '#ttr-card .ttr-tcard-icon{font-size:30px;line-height:1;display:flex;align-items:center;}' +
      '#ttr-card .ttr-tcard-icon img{width:34px;height:34px;object-fit:contain;display:block;}' +
      '#ttr-card .ttr-tcard-name{font-size:16px;font-weight:700;line-height:1.25;' +
        'overflow:hidden;text-overflow:ellipsis;max-width:230px;}' +
      '@keyframes ttrShake{0%{transform:translateX(-7px) rotate(-3deg);}50%{transform:translateX(7px) rotate(3deg);}100%{transform:translateX(-7px) rotate(-3deg);}}' +
      '#ttr-card .ttr-tcard.ttr-shake{animation:ttrShake .22s ease-in-out infinite;}' +
      '@keyframes ttrLand{0%{transform:scale(1.18) rotate(0deg);}60%{transform:scale(.96);}100%{transform:scale(1);}}' +
      '#ttr-card .ttr-tcard.ttr-land{animation:ttrLand .35s ease-out;}' +
      '@media (prefers-reduced-motion: reduce){#ttr-card .ttr-tcard.ttr-shake,#ttr-card .ttr-tcard.ttr-land{animation:none;}}' +
      /* notification stack on the timer pages: reward + duck unlock cards */
      '#ttr-pop{position:fixed;left:14px;bottom:14px;z-index:3900;width:min(300px,calc(100vw - 46px));' +
        'font-family:"Baloo Tammudu","Segoe UI",system-ui,sans-serif;}' +
      '#ttr-pop .tp-card{box-sizing:border-box;background:#FBF3E4;color:#58240E;border:2px solid #E2D0AF;border-radius:16px;' +
        'box-shadow:0 14px 40px rgba(60,30,20,.35);padding:12px 14px 10px;pointer-events:auto;}' +
      'html.theme-dark #ttr-pop .tp-card,body.theme-dark #ttr-pop .tp-card{background:#1f1813;color:#E8D9B8;border-color:#3a2d20;}' +
      '#ttr-pop .tp-front{position:relative;z-index:5;}' +
      '#ttr-pop .tp-back{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;' +
        'box-shadow:0 4px 14px rgba(60,30,20,.25);}' +
      '#ttr-pop .tp-more{position:absolute;right:-8px;bottom:100%;margin-bottom:28px;font-size:12px;font-weight:700;' +
        'background:#DE4B3A;color:#fff;border-radius:999px;padding:1px 9px;white-space:nowrap;}' +
      '@keyframes ttrForward{from{transform:translate(7px,-8px);}to{transform:none;}}' +
      '#ttr-pop .tp-forward{animation:ttrForward .3s ease-out;}' +
      '@media (prefers-reduced-motion: reduce){#ttr-pop .tp-forward{animation:none;}}' +
      '#ttr-pop .tp-head{display:flex;align-items:center;gap:8px;}' +
      '#ttr-pop .tp-title{flex:1;font-size:14px;font-weight:700;line-height:1.25;}' +
      '#ttr-pop .tp-x{flex:0 0 auto;background:none;border:none;color:rgba(140,90,62,.6);font-size:16px;' +
        'cursor:pointer;padding:0 4px;line-height:1;}' +
      '#ttr-pop .tp-x:hover{color:#DE4B3A;}' +
      '#ttr-pop .tp-sub{font-size:12px;opacity:.75;margin:2px 0 8px;line-height:1.3;}' +
      '#ttr-pop .tp-duck{cursor:pointer;}' +
      '#ttr-pop .tp-art{display:block;width:100%;height:140px;object-fit:contain;margin:6px 0 8px;}' +
      '#ttr-pop .tp-claim{width:100%;padding:8px;border-radius:50px;border:2px solid #DE4B3A;' +
        'background:#DE4B3A;color:#fff;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;}' +
      'html.theme-dark #ttr-pop .tp-claim,body.theme-dark #ttr-pop .tp-claim{border-color:#E0A458;background:#E0A458;color:#241b14;}' +
      '#ttr-pop .tp-acts{display:flex;gap:8px;}' +
      '#ttr-pop .tp-acts .tp-share{flex:0 0 84px;background:transparent;color:#DE4B3A;}' +
      'html.theme-dark #ttr-pop .tp-acts .tp-share,body.theme-dark #ttr-pop .tp-acts .tp-share{background:transparent;color:#E0A458;}';
    document.head.appendChild(st);
  }

  var overlay = null;
  function closeEditor() {
    if (overlay) { overlay.remove(); overlay = null; }
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* claim celebration: lucky draw SHUFFLES through the pool cards
     (fast → slow over ~1.8s) and lands on the winner with a pop;
     pick mode goes straight to the result (user already knows their
     treat). prefers-reduced-motion → instant result. */
  function treatByName(name) {
    var o = load();
    for (var i = 0; i < o.pool.length; i++) if (o.pool[i].name === name) return o.pool[i];
    return null;
  }
  function reducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function openClaim(result) {
    injectCss();
    closeEditor();
    overlay = el('div'); overlay.id = 'ttr-overlay';
    var card = el('div'); card.id = 'ttr-card';
    var isDraw = result.mode === 'draw';
    var doShuffle = isDraw && !reducedMotion() && load().pool.length > 1;

    card.appendChild(el('h3', null, doShuffle ? T('draw_title') : T('claimed_title')));
    card.appendChild(el('p', 'ttr-sub', doShuffle ? T('draw_sub') : T('claimed_sub')));

    var stage = el('div', 'ttr-shuffle');
    var face = el('div', 'ttr-tcard');
    var faceIcon = el('span', 'ttr-tcard-icon');
    var faceName = el('span', 'ttr-tcard-name');
    face.appendChild(faceIcon); face.appendChild(faceName);
    stage.appendChild(face);
    card.appendChild(stage);

    var treatText = el('div', 'ttr-treat', result.name || T('free_choice'));
    var mini = el('p', 'ttr-mini', result.mode === 'draw'
      ? T('draw_mini').replace('{n}', result.claims)
      : T('pick_mini').replace('{n}', result.claims));
    var acts = el('div', 'ttr-actions');
    var o = load();
    if (o.goal) {
      var again = el('button', 'ttr-btn', T('repeat_goal'));
      again.type = 'button';
      again.addEventListener('click', function () { closeEditor(); });
      acts.appendChild(again);
    }
    var nw = el('button', 'ttr-btn' + (o.goal ? ' ttr-ghost' : ''), o.goal ? T('set_new_goal') : T('set_goal'));
    nw.type = 'button';
    nw.addEventListener('click', function () { openEditor(); });
    acts.appendChild(nw);

    function paintFace(t) {
      faceIcon.textContent = '';
      if (t && t.icon && t.icon.indexOf('img:') === 0) {
        var im = document.createElement('img');
        im.src = '/assets/images/icons/' + t.icon.slice(4) + '.png';
        im.alt = '';
        faceIcon.appendChild(im);
      } else {
        /* v3: no generic emoji — fall back to the plain duck image */
        var im2 = document.createElement('img');
        im2.src = '/assets/images/icons/duck-plain.png';
        im2.alt = '';
        faceIcon.appendChild(im2);
      }
      faceName.textContent = t ? t.name : '';
      face.style.borderColor = (t && t.color) || '#DE4B3A';
    }
    function reveal() {
      card.querySelector('h3').textContent = T('claimed_title');
      card.querySelector('.ttr-sub').textContent = T('claimed_sub');
      var win = treatByName(result.name);
      if (win) paintFace(win); else stage.style.display = 'none';
      face.classList.add('ttr-land');
      card.appendChild(treatText);
      card.appendChild(mini);
      card.appendChild(acts);
    }
    if (doShuffle) {
      var pool = load().pool;
      var steps = 14, i = 0;
      var delays = [];
      /* decelerating delays: 60ms … 320ms, total ≈ 1.8s */
      for (var s = 0; s < steps; s++) delays.push(60 + (260 * s * s) / (steps * steps));
      (function step() {
        paintFace(pool[i % pool.length]);
        face.classList.remove('ttr-shake');
        void face.offsetWidth; /* restart the shake animation */
        face.classList.add('ttr-shake');
        i++;
        if (i < steps) setTimeout(step, delays[i - 1]);
        else setTimeout(reveal, delays[delays.length - 1]);
      })();
    } else {
      reveal();
    }

    overlay.appendChild(card);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeEditor(); });
    document.body.appendChild(overlay);
  }

  function openEditor() {
    injectCss();
    closeEditor();
    var o = load();
    var g = o.goal ? JSON.parse(JSON.stringify(o.goal)) : null;
    overlay = el('div'); overlay.id = 'ttr-overlay';
    var card = el('div'); card.id = 'ttr-card';
    card.appendChild(el('h3', null, T('title')));
    card.appendChild(el('p', 'ttr-sub', T('sub')));

    /* current goal summary */
    var p = progress();
    if (o.goal && p) {
      var cur = el('div');
      cur.appendChild(el('label', 'ttr-lab', T('cur_goal')));
      var line = el('div', null, o.goal.label || 'Goal');
      line.style.fontWeight = '700';
      cur.appendChild(line);
      var bar = el('span', 'ttr-bar'); var fill = el('i');
      fill.style.width = Math.round((p.pct || 0) * 100) + '%';
      bar.appendChild(fill); cur.appendChild(bar);
      var pv = el('p', 'ttr-mini');
      pv.style.textAlign = 'left';
      pv.textContent = p.kind === 'task'
        ? (p.met ? T('task_met') : T('waiting') + (p.taskTitle || 'task'))
        : Math.round(p.value) + ' / ' + p.target + (METRICS[p.metric] && METRICS[p.metric].unit ? ' ' + METRICS[p.metric].unit : '') + (p.met ? T('ready_tail') : '');
      cur.appendChild(pv);
      card.appendChild(cur);
      if (p.met) {
        var cl = el('button', 'ttr-btn', T('claim_now'));
        cl.type = 'button'; cl.style.marginTop = '8px'; cl.style.width = '100%';
        cl.addEventListener('click', function () {
          claim._source = 'editor';
          var r = claim();
          if (r) openClaim(r);
        });
        card.appendChild(cl);
      }
    }

    /* goal form */
    card.appendChild(el('label', 'ttr-lab', o.goal ? T('change_goal') : T('new_goal')));
    var nameIn = el('input'); nameIn.type = 'text'; nameIn.maxLength = 60;
    nameIn.placeholder = T('name_ph');
    if (g) nameIn.value = g.label || '';
    card.appendChild(nameIn);

    var row = el('div', 'ttr-row');
    var kindSel = el('select');
    var mk = [
      ['metric:focusMin', T('metric_focusMin')], ['metric:breakMin', T('metric_breakMin')],
      ['metric:sessions', T('metric_sessions')], ['metric:breaks', T('metric_breaks')],
      ['metric:tasks', T('metric_tasks')], ['metric:days', T('metric_days')],
      ['metric:streaks', T('metric_streaks')], ['task', T('metric_task')]
    ];
    mk.forEach(function (m) {
      var op = el('option', null, m[1]); op.value = m[0]; kindSel.appendChild(op);
    });
    if (g) kindSel.value = g.kind === 'task' ? 'task' : 'metric:' + g.metric;
    row.appendChild(kindSel);
    var tgtIn = el('input'); tgtIn.type = 'number'; tgtIn.min = '1'; tgtIn.max = '100000';
    tgtIn.placeholder = T('target_ph');
    tgtIn.style.flex = '0 0 92px';
    if (g && g.kind !== 'task') tgtIn.value = g.target || '';
    row.appendChild(tgtIn);
    card.appendChild(row);

    var taskSel = el('select');
    taskSel.style.marginTop = '8px';
    card.appendChild(taskSel);
    function fillTasks() {
      taskSel.innerHTML = '';
      var list = [];
      try {
        var t = JSON.parse(localStorage.getItem('tt_tasks_v1') || 'null');
        list = (t && Array.isArray(t.tasks)) ? t.tasks.filter(function (x) { return !x.done; }) : [];
      } catch (e) {}
      if (!list.length) {
        var op0 = el('option', null, T('no_tasks')); op0.value = '';
        taskSel.appendChild(op0); return;
      }
      list.forEach(function (x) {
        var op = el('option', null, x.title || '(untitled)'); op.value = x.id; optLabel(op, op.textContent);
        taskSel.appendChild(op);
      });
      if (g && g.kind === 'task' && g.taskId) taskSel.value = String(g.taskId);
    }
    fillTasks();
    function syncKind() {
      var isTask = kindSel.value === 'task';
      taskSel.style.display = isTask ? '' : 'none';
      tgtIn.style.display = isTask ? 'none' : '';
    }
    kindSel.addEventListener('change', syncKind);
    syncKind();

    /* reward mode */
    card.appendChild(el('label', 'ttr-lab', T('the_treat')));
    var modes = el('div', 'ttr-modes');
    var modePick = el('button', 'ttr-mode', T('pick_treat'));
    var modeDraw = el('button', 'ttr-mode', T('draw_mode'));
    modePick.type = 'button'; modeDraw.type = 'button';
    modes.appendChild(modePick); modes.appendChild(modeDraw);
    card.appendChild(modes);
    var pickSel = el('select'); pickSel.style.marginTop = '8px';
    card.appendChild(pickSel);
    var curMode = (g && g.mode) || 'draw';
    function fillPick() {
      pickSel.innerHTML = '';
      o.pool.forEach(function (r) {
        var op = el('option', null, r.name); op.value = r.id; optLabel(op, r.name); pickSel.appendChild(op);
      });
      if (g && g.rewardId) pickSel.value = g.rewardId;
    }
    function syncMode() {
      modePick.classList.toggle('on', curMode === 'pick');
      modeDraw.classList.toggle('on', curMode === 'draw');
      pickSel.style.display = curMode === 'pick' ? '' : 'none';
    }
    modePick.addEventListener('click', function () { curMode = 'pick'; syncMode(); });
    modeDraw.addEventListener('click', function () { curMode = 'draw'; syncMode(); });
    fillPick(); syncMode();

    /* pool manager */
    card.appendChild(el('label', 'ttr-lab', T('pool_count').replace('{n}', o.pool.length)));
    var poolUl = el('ul', 'ttr-pool');
    card.appendChild(poolUl);
    function renderPool() {
      poolUl.innerHTML = '';
      o.pool.forEach(function (r) {
        var li = el('li');
        var dot = el('span');
        dot.style.cssText = 'flex:0 0 auto;width:14px;height:14px;border-radius:50%;background:' + (r.color || '#DE4B3A') + ';';
        li.appendChild(dot);
        var ic = el('span');
        ic.style.cssText = 'flex:0 0 auto;font-size:16px;line-height:1;';
        if (r.icon && r.icon.indexOf('img:') === 0) {
          var im = document.createElement('img');
          im.src = '/assets/images/icons/' + r.icon.slice(4) + '.png';
          im.alt = ''; im.style.cssText = 'width:18px;height:18px;object-fit:contain;display:block;';
          ic.appendChild(im);
        } else { /* v3: duck fallback, no generic emoji */
          var im2 = document.createElement('img');
          im2.src = '/assets/images/icons/duck-plain.png';
          im2.alt = ''; im2.style.cssText = 'width:18px;height:18px;object-fit:contain;display:block;';
          ic.appendChild(im2);
        }
        li.appendChild(ic);
        li.appendChild(el('span', null, r.name));
        var del = el('button', 'ttr-del', '×');
        del.type = 'button'; del.title = T('remove_treat');
        del.addEventListener('click', function () {
          o.pool = o.pool.filter(function (x) { return x.id !== r.id; });
          save(); fillPick(); renderPool();
          poolLab.textContent = T('pool_count').replace('{n}', o.pool.length);
        });
        li.appendChild(del);
        poolUl.appendChild(li);
      });
    }
    var poolLab = card.querySelectorAll('.ttr-lab')[card.querySelectorAll('.ttr-lab').length - 1];
    renderPool();
    var addRow = el('div', 'ttr-row'); addRow.style.marginTop = '6px';
    var addIn = el('input'); addIn.type = 'text'; addIn.maxLength = 80;
    addIn.placeholder = T('add_ph');
    addRow.appendChild(addIn);
    var addBtn = el('button', 'ttr-btn ttr-ghost', T('add_btn'));
    addBtn.type = 'button'; addBtn.style.flex = '0 0 72px'; addBtn.style.padding = '8px 4px';
    addRow.appendChild(addBtn);
    card.appendChild(addRow);
    function addTreat() {
      var v = addIn.value.trim();
      if (!v) return;
      o.pool.push({
        id: 'r' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name: v,
        color: COLORS[o.pool.length % COLORS.length],
        icon: 'img:' + MASCOTS[o.pool.length % MASCOTS.length]
      });
      addIn.value = '';
      save(); fillPick(); renderPool();
      poolLab.textContent = T('pool_count').replace('{n}', o.pool.length);
    }
    addBtn.addEventListener('click', addTreat);
    addIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addTreat(); } });

    var err = el('p', 'ttr-err', '');
    card.appendChild(err);

    /* actions */
    var acts = el('div', 'ttr-actions');
    var saveB = el('button', 'ttr-btn', o.goal ? T('save_goal') : T('start_goal'));
    saveB.type = 'button';
    var cancelB = el('button', 'ttr-btn ttr-ghost', T('close'));
    cancelB.type = 'button';
    cancelB.addEventListener('click', closeEditor);
    acts.appendChild(saveB); acts.appendChild(cancelB);
    if (o.goal) {
      var clearB = el('button', 'ttr-btn ttr-ghost', T('clear'));
      clearB.type = 'button'; clearB.style.flex = '0 0 70px';
      clearB.addEventListener('click', function () {
        o.goal = null; save(); closeEditor();
      });
      acts.appendChild(clearB);
    }
    card.appendChild(acts);

    saveB.addEventListener('click', function () {
      var isTask = kindSel.value === 'task';
      var label = nameIn.value.trim();
      var target = parseInt(tgtIn.value, 10);
      if (!isTask && (!target || target < 1)) { err.textContent = T('err_target'); return; }
      if (isTask && !taskSel.value) { err.textContent = T('err_task'); return; }
      if (curMode === 'pick' && !o.pool.length) { err.textContent = T('err_pool'); return; }
      if (!label) {
        label = isTask ? T('finish_prefix') + (taskSel.options[taskSel.selectedIndex] || {}).textContent
                       : METRICS[kindSel.value.split(':')[1]].label;
      }
      /* ZERO-START: editing a goal re-snapshots the base — progress never
         inherits old stats, and switching goals never banks sideways */
      var m = metrics();
      o.goal = {
        id: (o.goal && o.goal.id) || 'g' + Date.now().toString(36),
        label: label.slice(0, 60),
        kind: isTask ? 'task' : 'metric',
        metric: isTask ? null : kindSel.value.split(':')[1],
        target: isTask ? 1 : target,
        base: isTask ? null : (m[kindSel.value.split(':')[1]] || 0),
        taskId: isTask ? taskSel.value : null,
        mode: curMode,
        rewardId: curMode === 'pick' ? pickSel.value : null
      };
      save();
      if (window.TTEvent) {
        try { window.TTEvent('reward_goal_set', { tool: 'rewards', source: 'editor', mode: isTask ? 'task' : o.goal.metric }); } catch (e) {}
      }
      closeEditor();
    });

    overlay.appendChild(card);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeEditor(); });
    document.body.appendChild(overlay);
  }

  /* storage sync across tabs */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { cache = null; load(); }
  });

  /* ── notification stack on the timer pages (reward popup 2026-12-27, duck
        unlock cards 2026-12-28). Floating cards, bottom-left, NO backdrop —
        never hijacks a running pomodoro. Each stays until used or closed (no
        auto-hide). One shared stack, newest card in front. Reward × is
        permanent for that goal cycle. On the 5 timer pages AND the workbench
        (TT_TECHNIQUE guard), never inside workbench embed iframes. */
  var POP_TECHNIQUES = { pomodoro: 1, '52-17': 1, '202020': 1, flowtime: 1, custom: 1, workbench: 1 };
  /* the eye-break page calls itself '20-20-20', not '202020' */
  POP_TECHNIQUES['20-20-20'] = 1;
  var popEl = null, popSig = '', popFront = '';
  function closePop() { if (popEl) { popEl.remove(); popEl = null; } popSig = ''; }

  /* duck cards still owed, oldest first. Also banks a finished chase (only
     when one exists — never starts one from here). */
  function duckCards() {
    var U = window.TTMascotUnlocks, M = window.TTMascot;
    if (!U || !U.loadCards || !M) return [];
    try {
      var st = JSON.parse(localStorage.getItem(U.KEY) || 'null');
      if (st && st.chase && st.chase.id) U.progress(st.chase.id);
      var items = M.availability().items;
      var picks = JSON.parse(localStorage.getItem('tt_mascots_v1') || '{}') || {};
      var used = Object.keys(picks).map(function (k) { return picks[k]; });
      /* a duck already put on a timer has been seen — its card goes */
      U.removeCards(U.loadCards().cards.map(function (c) { return c.id; })
        .filter(function (id) { return used.indexOf(id) !== -1; }));
      return U.loadCards().cards.filter(function (c) { return items[c.id]; }).map(function (c) {
        return { type: 'duck', key: 'duck:' + c.id, at: c.at || 0, id: c.id, item: items[c.id], entry: c };
      });
    } catch (e) { return []; }
  }
  /* when the reward card first showed, so it can be ordered against ducks */
  function rewardSince(key) {
    var U = window.TTMascotUnlocks;
    if (!U || !U.loadCards) return 0;
    var o = U.loadCards();
    if (!o.reward || o.reward.key !== key) {
      o.reward = { key: key, at: Date.now() };
      U.saveCards(o);
    }
    return o.reward.at;
  }
  function smallAnim(file) { return file.split('?')[0].replace('/assets/mascots/', '/assets/mascots/small/'); }
  function openDuck(c) {
    if (window.TTEvent) {
      try { window.TTEvent('mascot_claim', { tool: c.id, source: 'unlock_card' }); } catch (e) {}
    }
    var url = '/themes/?tab=mascot&to=' + encodeURIComponent(c.id);
    /* new tab, so a running timer is never interrupted */
    var w = window.open(url, '_blank');
    window.TTMascotUnlocks.removeCards([c.id]);
    if (!w) window.location.href = url;
  }

  /* the share card code is fetched only when someone presses Share */
  function shareDuck(c) {
    if (window.TTShareCard) { window.TTShareCard.open(c.id, c.item, c.entry); return; }
    if (document.getElementById('tt-share-js')) return;
    var s = document.createElement('script');
    s.id = 'tt-share-js';
    s.src = '/assets/js/tt-share-card.js?v=1.6';
    s.onload = function () { window.TTShareCard.open(c.id, c.item, c.entry); };
    s.onerror = function () { s.remove(); };
    document.head.appendChild(s);
  }

  function buildCard(c, front) {
    var card = el('div', 'tp-card ' + (front ? 'tp-front' : 'tp-back'));
    var head = el('div', 'tp-head');
    head.appendChild(el('div', 'tp-title', c.type === 'duck'
      ? D('title').replace('{name}', c.item.label)
      : '🎉 ' + T('pop_ready') + c.ns.goalLabel));
    var x = el('button', 'tp-x', '×');
    x.type = 'button';
    x.title = c.type === 'duck' ? D('close') : T('pop_later');
    x.setAttribute('aria-label', c.type === 'duck' ? D('dismiss') : T('pop_dismiss_aria'));
    head.appendChild(x);
    card.appendChild(head);
    var btn = el('button', 'tp-claim', c.type === 'duck' ? D('meet') : T('pop_claim'));
    btn.type = 'button';

    if (c.type === 'duck') {
      var art = el('img', 'tp-art');
      art.alt = c.item.label;
      art.src = c.item.thumb;     /* still picture first */
      card.appendChild(art);
      var acts = el('div', 'tp-acts');
      var share = el('button', 'tp-claim tp-share', D('share'));
      share.type = 'button';
      if (front) share.addEventListener('click', function (e) { e.stopPropagation(); shareDuck(c); });
      else share.tabIndex = -1;
      acts.appendChild(share);
      acts.appendChild(btn);
      card.appendChild(acts);
    } else {
      card.appendChild(el('div', 'tp-sub', c.ns.mode === 'draw'
        ? T('pop_draw')
        : T('pop_pick').replace('{name}', c.ns.pickName || T('pop_pick_fallback'))));
      card.appendChild(btn);
    }
    if (!front) { x.tabIndex = -1; btn.tabIndex = -1; card.setAttribute('aria-hidden', 'true'); return card; }

    if (c.type === 'duck') {
      card.className += ' tp-duck';
      card.addEventListener('click', function () { openDuck(c); });
      x.addEventListener('click', function (e) {
        e.stopPropagation();
        window.TTMascotUnlocks.removeCards([c.id]);
      });
    } else {
      x.addEventListener('click', function () { dismissNotify(c.ns.key); tickNotify(); });
      btn.addEventListener('click', function () {
        claim._source = 'timer_popup';
        var r = claim();
        tickNotify();
        if (r) openClaim(r);
      });
    }
    return card;
  }

  /* only the front duck moves: swap its still picture for the small
     animation once downloaded, then fetch the next card's in advance */
  function animate(card, c, next) {
    var preloadNext = function () {
      if (next && next.type === 'duck') new Image().src = smallAnim(next.item.file);
    };
    if (c.type !== 'duck') { preloadNext(); return; }
    var im = new Image();
    im.onload = function () {
      var art = card.querySelector('.tp-art');
      if (art) art.src = im.src;
      preloadNext();
    };
    im.src = smallAnim(c.item.file);
  }

  var ticking = false;
  function tickNotify() {
    /* saving inside a tick fires change events that call straight back in */
    if (ticking) return;
    ticking = true;
    try { renderStack(); } finally { ticking = false; }
  }
  function renderStack() {
    if (!POP_TECHNIQUES[window.TT_TECHNIQUE]) return;
    if (document.documentElement.classList.contains('tt-embed')) return;
    var cards = duckCards();
    var ns = notifyState();
    if (ns.ready && !ns.dismissed) {
      cards.push({ type: 'reward', key: 'reward:' + ns.key, at: rewardSince(ns.key), ns: ns });
    }
    cards.sort(function (a, b) { return b.at - a.at; });   /* newest first */
    if (!cards.length) { closePop(); popFront = ''; return; }
    var sig = cards.map(function (c) { return c.key; }).join('|');
    if (popSig === sig) return;
    /* the old front card left the stack → the next one slides forward */
    var slid = popFront && sig.split('|').indexOf(popFront) === -1;
    var sameFront = popFront === cards[0].key;
    var oldArt = sameFront && popEl ? popEl.querySelector('.tp-front .tp-art') : null;
    var oldSrc = oldArt ? oldArt.getAttribute('src') : null;
    closePop();
    popSig = sig;
    popFront = cards[0].key;
    injectCss();
    popEl = el('div'); popEl.id = 'ttr-pop';
    var behind = Math.min(3, cards.length - 1);
    for (var i = behind; i >= 1; i--) {
      var back = buildCard(cards[i], false);
      back.style.transform = 'translate(' + (i * 7) + 'px,' + (i * -8) + 'px)';
      back.style.zIndex = String(4 - i);
      popEl.appendChild(back);
    }
    var front = buildCard(cards[0], true);
    if (slid) front.className += ' tp-forward';
    popEl.appendChild(front);
    if (cards.length > 4) popEl.appendChild(el('div', 'tp-more', D('more').replace('{n}', cards.length - 4)));
    document.body.appendChild(popEl);
    if (oldSrc) front.querySelector('.tp-art').src = oldSrc;
    animate(front, cards[0], cards[1]);
    if (ns.ready && !ns.dismissed && !ns.notified) markNotified(ns.key);
  }
  if (POP_TECHNIQUES[window.TT_TECHNIQUE]) {
    /* light cadence + stats/reward storage sync — live across tabs without
       heavy polling */
    window.addEventListener('storage', function (e) {
      if (e.key === KEY || e.key === 'tt_stats_v1' || e.key === 'tt_stats_live_v1' ||
          e.key === 'tt_duck_cards_v1' || e.key === 'tt_mascots_v1' ||
          e.key === 'tt_mascot_unlocks_v1') tickNotify();
    });
    window.addEventListener('tt-rewards-change', tickNotify);
    window.addEventListener('tt-duck-cards-change', tickNotify);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tickNotify);
    else tickNotify();
    setInterval(tickNotify, 5000);
  }

  window.TTRewards = {
    KEY: KEY, METRICS: METRICS, COLORS: COLORS, MASCOTS: MASCOTS, DEFAULT_ICON: DEFAULT_ICON,
    load: load, save: function () { save(); },
    metrics: metrics, progress: progress, claim: claim,
    openEditor: openEditor, openClaim: openClaim,
    hasGoal: function () { return !!load().goal; },
    enabled: enabled, setEnabled: setEnabled,
    treatById: treatById, treatByName: treatByName,
    notifyState: notifyState, dismissNotify: dismissNotify
  };
})();
