/* ─────────────────────────────────────────────────────────────────────────
   tt-supporter.js — Supporter checkout for TomatoTimers (2026-12-16, v1.3)

   BRANDED-BUTTON FLOW (Andy 2026-12-16: "hide the paypal/credit card button,
   it just looks ugly"): NO PayPal widgets on our page. Each plan card gets one
   native-looking button → createCheckout Cloud Function builds the PayPal
   subscription/order server-side → we redirect to PayPal's hosted checkout →
   PayPal bounces the buyer back to /support/?checkout=return (or ?checkout=
   cancel) → we call verifySupporter and flip Supporter instantly.

   - Sign-in gate first (supporter follows the ACCOUNT, not the device).
   - Monthly  $3 : PayPal subscription (return URL carries ?subscription_id).
   - Yearly  $18 / Lifetime $54 : one-time orders (return URL carries ?token=
     orderId); the SERVER captures on verify — money only moves on capture, so
     an abandoned checkout never charges.
   - The pending tier survives the PayPal round-trip in localStorage
     (tt_supporter_pending_v1) so the return handler knows what was bought.
   - On success __ttSync.setPremium(true) applies instantly (ads off, wide
     workbench grid, supporter mascots) — no reload needed.
   - GA4: supporter_click, supporter_error use registered params ONLY
     (tool/source/mode). supporter_activated carries GA4-reserved value +
     currency for ONE-TIME orders (yearly/lifetime) — monthly revenue is
     reported server-side via Measurement Protocol on every subscription
     sale (first + renewals), so the client deliberately omits monthly value
     to avoid double counting.
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* ── LIVE CONFIG (2026-12-16, inkleystudio@gmail.com PayPal Business app) ── */
  if (!window.TT_SUPPORTER_CFG) {
    window.TT_SUPPORTER_CFG = {
      verifyUrl: 'https://us-central1-tomato-timers-70d74.cloudfunctions.net/verifySupporter',
      createUrl: 'https://us-central1-tomato-timers-70d74.cloudfunctions.net/createCheckout'
    };
  }

  var CFG = window.TT_SUPPORTER_CFG || {};
  var MOCK = window.__TT_SUPPORTER_MOCK || null; /* probe seam */
  if (!MOCK && (!CFG.verifyUrl || !CFG.createUrl)) return; /* dormant */
  if (window !== window.top || /[?&]embed=1/.test(location.search)) return;
  if (window.__ttSupporterBooted) return;
  window.__ttSupporterBooted = true;

  var PENDING_KEY = 'tt_supporter_pending_v1';

  var TIERS = {
    monthly:  { price: '3.00',  label: '$3 / month', cta: 'Subscribe',
                tag: 'Keep us fed',
                blurb: 'The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.' },
    yearly:   { price: '18.00', label: '$18 / year', cta: 'Get a year',
                tag: 'Two months on the house',
                blurb: 'One payment, a full year of Supporter. Card works — no PayPal account needed.' },
    lifetime: { price: '54.00', label: '$54 once',   cta: 'Go lifetime',
                tag: 'One duck, forever',
                blurb: 'Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.' }
  };

  /* translated copy, picked from the page path; English strings are the keys */
  var I18N = {
    id: {
      "Monthly": "Bulanan",
      "Yearly": "Tahunan",
      "Lifetime": "Seumur Hidup",
      "$3 / month": "$3 / bulan",
      "$18 / year": "$18 / tahun",
      "$54 once": "$54 sekali bayar",
      "Subscribe": "Langganan",
      "Get a year": "Ambil setahun",
      "Go lifetime": "Ambil seumur hidup",
      "Keep us fed": "Biar kami kenyang",
      "Two months on the house": "Gratis dua bulan",
      "One duck, forever": "Satu bebek, selamanya",
      "The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.": "Paket klasik. Iya, langganan — maaf — tapi ini yang memberi makan bebek tiap bulan, dan kamu bisa berhenti kapan saja dari menu akun. Benar-benar ada tombolnya.",
      "One payment, a full year of Supporter. Card works — no PayPal account needed.": "Sekali bayar, Supporter setahun penuh. Bisa pakai kartu — tanpa akun PayPal.",
      "Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.": "Bayar sekali, Supporter selamanya. Tanpa perpanjangan, tanpa pengingat, tanpa sesal. Bisa pakai kartu — tanpa akun PayPal.",
      "best value": "paling hemat",
      "One sec — walking you over to PayPal…": "Sebentar — kami antar kamu ke PayPal…",
      "Sign in with Google to subscribe": "Masuk dengan Google untuk berlangganan",
      "Sign-in uses your Google account — same as the sync button, top right.": "Masuk memakai akun Google-mu — sama seperti tombol sinkron di kanan atas.",
      "Welcome, Supporter 💛": "Selamat datang, Supporter 💛",
      "Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!": "Pembayaran terverifikasi — iklan mati, workbench makin lebar, dan maskot supporter jadi milikmu. Terima kasih banyak!",
      "Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.": "Langsung berlaku di perangkat ini dan mengikuti akunmu ke mana pun. Muat ulang halaman timer untuk melihatnya.",
      "No worries 💛": "Tidak apa-apa 💛",
      "Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.": "Pembayaran dibatalkan — tidak ada yang ditagih, dan bebek tidak dendam. Semua timer tetap gratis, selalu.",
      "Almost there…": "Sebentar lagi…",
      "Verifying your payment with PayPal — one moment.": "Memverifikasi pembayaranmu dengan PayPal — tunggu sebentar.",
      "You are a Supporter 💛": "Kamu seorang Supporter 💛",
      "Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.": "Iklan mati, workbench lebih lebar, maskot supporter — semuanya aktif di akunmu. Terima kasih sudah memberi makan bebek.",
      "Pick your flavor": "Pilih sesukamu",
      "Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.": "Bulanan, tahunan, atau seumur hidup — yang mana saja cocok. Masuk dulu agar status Supporter ikut akunmu di semua perangkat, bukan hanya browser ini.",
      "fail": "Ada gangguan — tidak ada yang ditagih. Muat ulang lalu coba lagi, atau kirim email agar kami bereskan:"
    },
    ar: {
      "Monthly": "شهري",
      "Yearly": "سنوي",
      "Lifetime": "مدى الحياة",
      "$3 / month": "$3 / شهريًا",
      "$18 / year": "$18 / سنويًا",
      "$54 once": "$54 مرة واحدة",
      "Subscribe": "اشترك",
      "Get a year": "احصل على سنة",
      "Go lifetime": "مدى الحياة",
      "Keep us fed": "أطعم الفريق",
      "Two months on the house": "شهران هدية منا",
      "One duck, forever": "بطة واحدة، للأبد",
      "The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.": "الخيار الكلاسيكي. نعم، إنه اشتراك، ونعتذر عن ذلك، لكنه يطعم البطة كل شهر، ويمكنك الإلغاء في أي وقت من قائمة حسابك. يوجد زر لذلك فعلًا.",
      "One payment, a full year of Supporter. Card works — no PayPal account needed.": "دفعة واحدة وسنة كاملة كداعم. تعمل البطاقة بلا حساب PayPal.",
      "Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.": "ادفع مرة واحدة وكن داعمًا للأبد. بلا تجديد وبلا تذكير وبلا ندم. تعمل البطاقة بلا حساب PayPal.",
      "best value": "أفضل قيمة",
      "One sec — walking you over to PayPal…": "لحظة، ننقلك إلى PayPal…",
      "Sign in with Google to subscribe": "سجّل الدخول بحساب Google للاشتراك",
      "Sign-in uses your Google account — same as the sync button, top right.": "تسجيل الدخول يستخدم حسابك في Google، مثل زر المزامنة في أعلى الصفحة.",
      "Welcome, Supporter 💛": "أهلًا بك أيها الداعم 💛",
      "Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!": "تم التحقق من الدفع. اختفت الإعلانات، وأصبحت مساحة Workbench أوسع، وشخصيات الداعمين صارت لك. شكرًا جزيلًا!",
      "Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.": "يعمل على هذا الجهاز فورًا ويرافق حسابك في كل مكان. حدّث أي صفحة مؤقت لتراه.",
      "No worries 💛": "لا مشكلة 💛",
      "Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.": "تم إلغاء الدفع. لم يُخصم أي مبلغ، والبطة ليست غاضبة. كل المؤقتات ما زالت مجانية، دائمًا.",
      "Almost there…": "اقتربنا…",
      "Verifying your payment with PayPal — one moment.": "نتحقق من دفعتك مع PayPal، لحظة من فضلك.",
      "You are a Supporter 💛": "أنت داعم 💛",
      "Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.": "بلا إعلانات، ومساحة Workbench أوسع، وشخصيات الداعمين، كلها مفعّلة في حسابك. شكرًا لأنك تطعم البطة.",
      "Pick your flavor": "اختر ما يناسبك",
      "Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.": "شهري أو سنوي أو مدى الحياة، كما يناسبك. سجّل الدخول أولًا ليرافقك وضع الداعم على كل أجهزتك، لا في هذا المتصفح فقط.",
      "fail": "حدث خطأ، ولم يُخصم أي مبلغ. حدّث الصفحة وحاول مرة أخرى، أو راسلنا بالبريد لنصلح الأمر:"
    },
    es: {
      "Monthly": "Mensual",
      "Yearly": "Anual",
      "Lifetime": "De por vida",
      "$3 / month": "$3 / mes",
      "$18 / year": "$18 / año",
      "$54 once": "$54 una vez",
      "Subscribe": "Suscribirme",
      "Get a year": "Quiero un año",
      "Go lifetime": "De por vida",
      "Keep us fed": "Danos de comer",
      "Two months on the house": "Dos meses de regalo",
      "One duck, forever": "Un pato, para siempre",
      "The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.": "El clásico. Sí, es una suscripción — perdón — pero alimenta al pato cada mes y puedes cancelar cuando quieras desde el menú de tu cuenta. Hay un botón, literalmente.",
      "One payment, a full year of Supporter. Card works — no PayPal account needed.": "Un solo pago, un año entero de Supporter. Sirve con tarjeta — sin cuenta PayPal.",
      "Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.": "Paga una vez, Supporter para siempre. Sin renovaciones, sin recordatorios, sin arrepentimientos. Sirve con tarjeta — sin cuenta PayPal.",
      "best value": "mejor precio",
      "One sec — walking you over to PayPal…": "Un segundo — te llevamos a PayPal…",
      "Sign in with Google to subscribe": "Inicia sesión con Google para suscribirte",
      "Sign-in uses your Google account — same as the sync button, top right.": "El inicio de sesión usa tu cuenta de Google — igual que el botón de sincronizar, arriba a la derecha.",
      "Welcome, Supporter 💛": "¡Bienvenido, Supporter! 💛",
      "Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!": "Pago verificado — sin anuncios, el workbench se ensanchó y las mascotas supporter son tuyas. ¡Muchísimas gracias!",
      "Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.": "Se aplica al instante en este dispositivo y sigue a tu cuenta en todas partes. Recarga cualquier temporizador para verlo.",
      "No worries 💛": "Sin problema 💛",
      "Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.": "Pago cancelado — no se cobró nada y el pato no guarda rencor. Los temporizadores siguen gratis, siempre.",
      "Almost there…": "Ya casi…",
      "Verifying your payment with PayPal — one moment.": "Verificando tu pago con PayPal — un momento.",
      "You are a Supporter 💛": "Eres Supporter 💛",
      "Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.": "Sin anuncios, workbench más ancho y mascotas supporter — todo activo en tu cuenta. Gracias por alimentar al pato.",
      "Pick your flavor": "Elige tu opción",
      "Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.": "Mensual, anual o de por vida — la que te vaya. Inicia sesión primero para que Supporter siga a tu cuenta en todos tus dispositivos, no solo en este navegador.",
      "fail": "Algo falló — no se cobró nada. Recarga e inténtalo de nuevo, o escríbenos y lo arreglamos:"
    },
    pt: {
      "Monthly": "Mensal",
      "Yearly": "Anual",
      "Lifetime": "Vitalício",
      "$3 / month": "$3 / mês",
      "$18 / year": "$18 / ano",
      "$54 once": "$54 uma vez",
      "Subscribe": "Assinar",
      "Get a year": "Quero um ano",
      "Go lifetime": "Quero vitalício",
      "Keep us fed": "Alimente a equipe",
      "Two months on the house": "Dois meses por nossa conta",
      "One duck, forever": "Um pato, para sempre",
      "The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.": "O clássico. Sim, é uma assinatura — foi mal — mas alimenta o pato todo mês, e você cancela quando quiser no menu da conta. Tem um botão, literalmente.",
      "One payment, a full year of Supporter. Card works — no PayPal account needed.": "Um pagamento, um ano inteiro de Supporter. Aceita cartão — sem conta PayPal.",
      "Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.": "Pague uma vez, Supporter para sempre. Sem renovação, sem lembrete, sem arrependimento. Aceita cartão — sem conta PayPal.",
      "best value": "melhor preço",
      "One sec — walking you over to PayPal…": "Um instante — estamos te levando ao PayPal…",
      "Sign in with Google to subscribe": "Entrar com o Google para assinar",
      "Sign-in uses your Google account — same as the sync button, top right.": "O login usa sua conta do Google — o mesmo do botão de sincronizar, no canto superior direito.",
      "Welcome, Supporter 💛": "Boas-vindas, Supporter 💛",
      "Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!": "Pagamento confirmado — sem anúncios, o workbench ficou mais largo e os mascotes supporter são seus. Muito obrigado!",
      "Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.": "Vale na hora neste aparelho e acompanha sua conta em qualquer lugar. Atualize qualquer timer para ver.",
      "No worries 💛": "Sem problema 💛",
      "Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.": "Pagamento cancelado — nada foi cobrado, e o pato não guarda mágoa. Os timers continuam grátis, sempre.",
      "Almost there…": "Quase lá…",
      "Verifying your payment with PayPal — one moment.": "Confirmando seu pagamento com o PayPal — um momento.",
      "You are a Supporter 💛": "Você é Supporter 💛",
      "Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.": "Sem anúncios, workbench mais largo, mascotes supporter — tudo ativo na sua conta. Obrigado por alimentar o pato.",
      "Pick your flavor": "Escolha a sua",
      "Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.": "Mensal, anual ou vitalício — o que couber. Entre primeiro para o Supporter acompanhar sua conta em todos os aparelhos, não só neste navegador.",
      "fail": "Algo deu errado — nada foi cobrado. Atualize e tente de novo, ou mande um e-mail que a gente resolve:"
    },
    vi: {
      "Monthly": "Hàng tháng",
      "Yearly": "Hàng năm",
      "Lifetime": "Trọn đời",
      "$3 / month": "$3 / tháng",
      "$18 / year": "$18 / năm",
      "$54 once": "$54 một lần",
      "Subscribe": "Đăng ký",
      "Get a year": "Mua một năm",
      "Go lifetime": "Mua trọn đời",
      "Keep us fed": "Nuôi chúng mình",
      "Two months on the house": "Tặng hai tháng",
      "One duck, forever": "Một chú vịt, mãi mãi",
      "The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.": "Gói quen thuộc. Ừ, là gói định kỳ — xin lỗi — nhưng nó nuôi chú vịt mỗi tháng, và bạn hủy lúc nào cũng được ngay trong menu tài khoản. Có hẳn một cái nút.",
      "One payment, a full year of Supporter. Card works — no PayPal account needed.": "Trả một lần, làm Supporter cả năm. Dùng thẻ được — không cần tài khoản PayPal.",
      "Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.": "Trả một lần, làm Supporter mãi mãi. Không gia hạn, không nhắc nhở, không hối tiếc. Dùng thẻ được — không cần tài khoản PayPal.",
      "best value": "đáng tiền nhất",
      "One sec — walking you over to PayPal…": "Chờ chút — đang đưa bạn sang PayPal…",
      "Sign in with Google to subscribe": "Đăng nhập bằng Google để đăng ký",
      "Sign-in uses your Google account — same as the sync button, top right.": "Đăng nhập bằng tài khoản Google — giống nút đồng bộ ở góc trên bên phải.",
      "Welcome, Supporter 💛": "Chào mừng, Supporter 💛",
      "Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!": "Đã xác minh thanh toán — tắt quảng cáo, workbench rộng hơn, và linh vật supporter là của bạn. Cảm ơn bạn rất nhiều!",
      "Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.": "Áp dụng ngay trên thiết bị này và theo tài khoản của bạn ở mọi nơi. Tải lại trang đồng hồ để thấy.",
      "No worries 💛": "Không sao 💛",
      "Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.": "Đã hủy thanh toán — không bị trừ tiền, và chú vịt không giận đâu. Các đồng hồ vẫn luôn miễn phí.",
      "Almost there…": "Sắp xong…",
      "Verifying your payment with PayPal — one moment.": "Đang xác minh thanh toán với PayPal — chờ một chút.",
      "You are a Supporter 💛": "Bạn là Supporter 💛",
      "Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.": "Tắt quảng cáo, workbench rộng hơn, linh vật supporter — đã bật trên tài khoản của bạn. Cảm ơn bạn đã nuôi chú vịt.",
      "Pick your flavor": "Chọn gói",
      "Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.": "Hàng tháng, hàng năm hay trọn đời — tùy bạn. Hãy đăng nhập trước để quyền Supporter theo tài khoản trên mọi thiết bị, không chỉ trình duyệt này.",
      "fail": "Có trục trặc — bạn chưa bị trừ tiền. Tải lại rồi thử lại, hoặc gửi email để chúng mình xử lý:"
    }
  };
  var L = I18N[(location.pathname.match(/^\/(id|es|pt|vi|ar)(\/|$)/) || [])[1]] || {};
  function tr(s) { return L[s] || s; }

  var SDK_VERSION = '13.4.0'; /* matches tt-sync's firebase SDK */

  function ga(ev, params) {
    try { if (typeof window.TTEvent === 'function') window.TTEvent(ev, params); } catch (e) {}
  }

  /* ── mount point (resolved at RENDER time — this script loads in <head>,
     before .soon-grid exists in the body) ── */
  function getGrid() { return document.querySelector('.soon-grid'); }

  var state = { uid: null, premium: false, rendered: false, returning: false };

  function css() {
    var el = document.createElement('style');
    el.textContent =
      '.tt-plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:8px}' +
      '.tt-plan{background:var(--panel);border:1px solid var(--border);border-radius:16px;' +
      'padding:18px 18px 16px;display:flex;flex-direction:column;gap:6px;position:relative}' +
      '.tt-plan h3{font-size:17px;margin:0;line-height:1.25}' +
      '.tt-plan .tt-plan-price{font-size:24px;color:var(--accent);margin:0}' +
      '.tt-plan .tt-plan-tag{font-size:12px;color:var(--accent);font-weight:600;letter-spacing:.02em;margin:0}' +
      '.tt-plan .tt-plan-blurb{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 6px;flex:1 0 auto}' +
      '.tt-plan .tt-plan-note{font-size:11.5px;color:var(--muted);margin:4px 0 0;line-height:1.4}' +
      '.tt-plan-hot{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent) inset}' +
      '.tt-plan-hot::after{content:"' + tr('best value') + '";position:absolute;top:-10px;right:14px;' +
      'background:var(--accent);color:#fff;font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;' +
      'border-radius:8px;padding:3px 8px 1px}' +
      '.tt-plan-btn{display:inline-block;background:var(--accent);color:#fff;border:0;' +
      'border-radius:999px;padding:10px 22px 8px;font-family:inherit;font-size:14px;' +
      'font-weight:600;cursor:pointer;align-self:flex-start}' +
      '.tt-plan-btn:hover{filter:brightness(1.07)}' +
      '.tt-plan-btn:disabled{opacity:.6;cursor:wait}' +
      '.tt-signin-pill{display:inline-flex;align-items:center;gap:7px;background:var(--accent);color:#fff;' +
      'border:0;border-radius:999px;padding:9px 20px 7px;font-family:inherit;font-size:14px;' +
      'font-weight:600;cursor:pointer;align-self:flex-start}' +
      '.tt-signin-pill:hover{filter:brightness(1.07)}' +
      '.tt-supporter-msg{font-size:13px;line-height:1.5;margin:6px 0 0}' +
      '.tt-supporter-msg.good{color:var(--accent);font-weight:600}' +
      '.tt-supporter-msg.bad{color:#b3261e}';
    document.head.appendChild(el);
  }

  /* ── firebase ID token (reuses tt-sync's app when present) ── */
  async function idToken() {
    if (MOCK && MOCK.idToken) return MOCK.idToken();
    var base = 'https://www.gstatic.com/firebasejs/' + SDK_VERSION + '/';
    var appM = await import(base + 'firebase-app.js');
    var authM = await import(base + 'firebase-auth.js');
    var app;
    try { app = appM.getApp(); } catch (e) { app = appM.initializeApp(window.TT_FIREBASE_CONFIG); }
    var auth = authM.getAuth(app);
    var user = auth.currentUser || await new Promise(function (res) {
      var un = authM.onAuthStateChanged(auth, function (u) { un(); res(u); });
      setTimeout(function () { un(); res(null); }, 8000);
    });
    if (!user) throw new Error('not signed in');
    return user.getIdToken();
  }

  /* ── server calls ── */
  async function post(url, body, mockFn) {
    if (MOCK && mockFn) return mockFn(body);
    return (await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })).json();
  }
  async function verify(tier, ids) {
    var body = { idToken: await idToken(), tier: tier };
    if (ids.subscriptionId) body.subscriptionId = ids.subscriptionId;
    if (ids.orderId) body.orderId = ids.orderId;
    var res = await post(CFG.verifyUrl, body, MOCK && MOCK.verify);
    if (!res || !res.ok) throw new Error((res && res.error) || 'verify failed');
    return res;
  }

  /* ── success / error surfaces ── */
  function success(card, tier, orderId) {
    try { window.__ttSync && window.__ttSync.setPremium(true); } catch (e) {}
    /* Revenue attribution split: MONTHLY revenue is reported server-side via
       the GA4 Measurement Protocol (covers the first payment AND renewals) —
       sending value here too would double-count. One-time orders (yearly/
       lifetime) always pass through this browser return, so they report here. */
    var gaParams = { tool: 'supporter', mode: tier };
    if (tier !== 'monthly') {
      gaParams.value = parseFloat(TIERS[tier] && TIERS[tier].price) || 0;
      gaParams.currency = 'USD';
    }
    ga('supporter_activated', gaParams);
    /* one-time plans also count as GA4 revenue. Monthly is not sent here:
       the server already reports it. */
    if (tier !== 'monthly' && orderId) {
      ga('purchase', {
        transaction_id: orderId, value: gaParams.value, currency: 'USD',
        items: [{ item_id: 'supporter-' + tier, item_name: 'TomatoTimers Supporter (' + tier + ')', price: gaParams.value, quantity: 1 }]
      });
    }
    card.innerHTML =
      '<h3 class="baloo">' + tr('Welcome, Supporter 💛') + '</h3>' +
      '<p class="tt-supporter-msg good">' + tr('Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!') + '</p>' +
      '<p class="tt-plan-note">' + tr('Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.') + '</p>';
  }
  function fail(card, msgEl) {
    ga('supporter_error', { tool: 'supporter' });
    msgEl.textContent = 'Something hiccuped — nothing was charged. Please refresh and try again, or email andygiovannyfebrianto@gmail.com and we will sort it out.';
    if (L.fail) msgEl.textContent = L.fail + ' ' + msgEl.textContent.match(/\S+@\S+/)[0];
    msgEl.className = 'tt-supporter-msg bad';
  }

  /* ── one plan card (branded button → createCheckout → redirect to PayPal) ── */
  function renderCard(tier) {
    var t = TIERS[tier];
    var card = document.createElement('div');
    card.className = 'tt-plan' + (tier === 'yearly' ? ' tt-plan-hot' : '');
    card.innerHTML =
      '<h3 class="baloo">' + tr(tier.charAt(0).toUpperCase() + tier.slice(1)) + '</h3>' +
      '<p class="tt-plan-price">' + tr(t.label) + '</p>' +
      '<p class="tt-plan-tag">' + tr(t.tag) + '</p>' +
      '<p class="tt-plan-blurb">' + tr(t.blurb) + '</p>' +
      '<button type="button" class="tt-plan-btn">' + tr(t.cta) + '</button>' +
      '<p class="tt-supporter-msg" aria-live="polite"></p>';
    var msgEl = card.querySelector('.tt-supporter-msg');
    var btn = card.querySelector('.tt-plan-btn');
    btn.addEventListener('click', async function () {
      ga('supporter_click', { tool: 'supporter', source: tier });
      btn.disabled = true;
      msgEl.textContent = tr('One sec — walking you over to PayPal…');
      msgEl.className = 'tt-supporter-msg';
      try {
        var res = await post(CFG.createUrl, { idToken: await idToken(), tier: tier }, MOCK && MOCK.createCheckout);
        if (!res || !res.ok || !res.approveUrl) throw new Error((res && res.error) || 'create failed');
        try { localStorage.setItem(PENDING_KEY, tier); } catch (e) {}
        window.location.assign(res.approveUrl);
      } catch (e) {
        btn.disabled = false;
        msgEl.textContent = '';
        fail(card, msgEl);
      }
    });
    return card;
  }

  /* ── return from PayPal: ?checkout=return (verify now) / ?checkout=cancel ── */
  function cleanUrl() {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  function handleReturn() {
    var q;
    try { q = new URLSearchParams(location.search); } catch (e) { return false; }
    var mode = q.get('checkout');
    if (mode !== 'return' && mode !== 'cancel') return false;

    state.returning = true;
    var grid = getGrid();
    if (!grid) { state.returning = false; return false; }
    var card = document.createElement('div');
    card.className = 'tt-plan';
    grid.innerHTML = '';
    grid.appendChild(card);

    if (mode === 'cancel') {
      try { localStorage.removeItem(PENDING_KEY); } catch (e) {}
      card.innerHTML =
        '<h3 class="baloo">' + tr('No worries 💛') + '</h3>' +
        '<p class="tt-supporter-msg">' + tr('Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.') + '</p>';
      cleanUrl();
      state.returning = false;
      /* keep the cancel card on screen: mark the current auth/premium as
         rendered so the boot sync() sees no diff and doesn't repaint over it.
         A real state change later (sign-in) still repaints normally. */
      state.rendered = true;
      return true;
    }

    var subId = q.get('subscription_id');
    var orderId = q.get('token');
    if (!subId && !orderId) { state.returning = false; return false; }
    var tier = null;
    try { tier = localStorage.getItem(PENDING_KEY); } catch (e) {}
    if (!tier) tier = subId ? 'monthly' : 'yearly'; /* pending key lost — best guess, server validates anyway */

    card.innerHTML =
      '<h3 class="baloo">' + tr('Almost there…') + '</h3>' +
      '<p class="tt-supporter-msg">' + tr('Verifying your payment with PayPal — one moment.') + '</p>';
    var msgEl = card.querySelector('.tt-supporter-msg');

    verify(tier, { subscriptionId: subId || undefined, orderId: subId ? undefined : orderId })
      .then(function () {
        try { localStorage.removeItem(PENDING_KEY); } catch (e) {}
        cleanUrl();
        state.returning = false;
        state.premium = true;
        state.rendered = true;
        success(card, tier, subId ? null : orderId);
      })
      .catch(function () {
        cleanUrl();
        state.returning = false;
        fail(card, msgEl);
      });
    return true;
  }

  /* ── render states ── */
  function render() {
    css();
    var grid = getGrid();
    if (!grid) return;
    if (state.returning) return; /* return-from-PayPal flow owns the grid */
    grid.innerHTML = '';
    if (state.premium) {
      var done = document.createElement('div');
      done.className = 'tt-plan';
      done.innerHTML =
        '<h3 class="baloo">' + tr('You are a Supporter 💛') + '</h3>' +
        '<p class="tt-supporter-msg good">' + tr('Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.') + '</p>';
      grid.appendChild(done);
      return;
    }
    if (!state.uid) {
      var gate = document.createElement('div');
      gate.className = 'tt-plan';
      gate.innerHTML =
        '<h3 class="baloo">' + tr('Pick your flavor') + '</h3>' +
        '<p class="tt-plan-blurb">' + tr('Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.') + '</p>';
      var btn = document.createElement('button');
      btn.className = 'tt-signin-pill';
      btn.type = 'button';
      /* English pages offer Google or Apple; translations are still Google only */
      var en = !/^\/(id|es|pt|vi|ar)(\/|$)/.test(location.pathname);
      btn.textContent = en ? 'Sign in to subscribe' : tr('Sign in with Google to subscribe');
      btn.addEventListener('click', function () {
        ga('supporter_click', { tool: 'supporter', source: 'signin_gate' });
        var chip = document.querySelector('.tt-sync-chip');
        if (chip) chip.click();
      });
      gate.appendChild(btn);
      var note = document.createElement('p');
      note.className = 'tt-plan-note';
      note.textContent = en ? 'Sign in with Google or Apple — same as the Sign in button, top right.' : tr('Sign-in uses your Google account — same as the sync button, top right.');
      gate.appendChild(note);
      grid.appendChild(gate);
      return;
    }
    /* signed in → real checkout cards */
    ['monthly', 'yearly', 'lifetime'].forEach(function (tier) {
      grid.appendChild(renderCard(tier));
    });
  }

  /* ── auth/premium tracking ── */
  function sync() {
    var uid = window.__ttSync && window.__ttSync.uid ? window.__ttSync.uid() : null;
    var prem = false;
    try { prem = localStorage.getItem('tt_premium_v1') === '1'; } catch (e) {}
    /* first boot paints too — state starts null/false and a signed-out user
       IS null/false, so diffing alone would skip the gate card forever */
    if (!state.rendered || uid !== state.uid || prem !== state.premium) {
      state.uid = uid;
      state.premium = prem;
      state.rendered = true;
      render();
    }
  }

  window.addEventListener('tt-premium-change', sync);
  /* tt-sync fires tt-premium-change on every sign-in (applyPremium is not
     silent there) — cover the signed-in-on-boot case too */
  window.addEventListener('load', function () { setTimeout(sync, 600); setTimeout(sync, 2500); });

  css();
  var returning = false;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      returning = handleReturn();
      sync();
    });
  } else {
    returning = handleReturn();
    sync();
  }

  /* probe seam */
  window.__ttSupporter = { render: render, sync: sync, state: state, TIERS: TIERS,
    handleReturn: handleReturn, PENDING_KEY: PENDING_KEY };
})();
