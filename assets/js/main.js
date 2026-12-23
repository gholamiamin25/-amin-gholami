document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu with aria-expanded
  const menuBtn = document.getElementById('menuToggle');
  const navList = document.getElementById('navList');
  if (menuBtn && navList) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Live Ticker (with Pause button for accessibility)
  const liveTextEl = document.getElementById('liveTickerText');
  const tickerToggle = document.getElementById('tickerToggle');
  const livePhrases = [
    'amin-gholami.ir | آماده بررسی اولیه پیج، سایت یا ایده ربات شما',
    'نمونه‌کار مستند: رشد ارگانیک کلینیک ملت از ۷۲۹ به ۱۰,۰۰۰ فالوور در ۷۹ روز',
    'طراحی ربات‌های تلگرام و بله متصل به فرآیند فروش و نوبت‌دهی',
    'پاسخگویی سریع و مستقیم در تلگرام @asanrobo'
  ];
  let liveIdx = 0;
  let paused = false;
  if (liveTextEl) {
    setInterval(() => {
      if (paused) return;
      liveIdx = (liveIdx + 1) % livePhrases.length;
      liveTextEl.style.opacity = 0;
      setTimeout(() => {
        liveTextEl.textContent = livePhrases[liveIdx];
        liveTextEl.style.opacity = 1;
      }, 220);
    }, 4500);
  }
  if (tickerToggle) {
    tickerToggle.addEventListener('click', () => {
      paused = !paused;
      tickerToggle.textContent = paused ? 'ادامه' : 'توقف';
      tickerToggle.setAttribute('aria-pressed', String(paused));
    });
  }

  // 3. Live Tehran Clock & Active Status
  const tehranClock = document.getElementById('tehranClock');
  const supportStatus = document.getElementById('supportStatus');
  function updateClock() {
    if (!tehranClock) return;
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('fa-IR', {
        timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', second: '2-digit'
      }).format(now);
      tehranClock.textContent = timeStr;
      const hour = parseInt(new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Tehran', hour: '2-digit', hour12: false
      }).format(now), 10);
      if (supportStatus) {
        supportStatus.textContent = (hour >= 9 && hour < 22) ? 'آنلاین و آماده پاسخگویی' : 'خارج از ساعت پاسخگویی (پیام بگذارید)';
      }
    } catch (e) {}
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 4. Live Animated Counters
  document.querySelectorAll('[data-count]').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const suffix = counter.getAttribute('data-suffix') || '';
    const prefix = counter.getAttribute('data-prefix') || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      counter.textContent = `${prefix}${current.toLocaleString('fa-IR')}${suffix}`;
    }, 28);
  });

  // 5. Interactive Live Growth / Conversion Calculator
  const calcViews = document.getElementById('calcViews');
  const calcCtr = document.getElementById('calcCtr');
  const calcClose = document.getElementById('calcClose');
  const outLeads = document.getElementById('outLeads');
  const outSales = document.getElementById('outSales');
  function runCalc() {
    if (!calcViews || !outLeads || !outSales) return;
    const views = Number(calcViews.value) || 0;
    const ctr = (Number(calcCtr.value) || 0) / 100;
    const close = (Number(calcClose.value) || 0) / 100;
    const leads = Math.round(views * ctr);
    const sales = Math.round(leads * close);
    outLeads.textContent = leads.toLocaleString('fa-IR');
    outSales.textContent = sales.toLocaleString('fa-IR');
  }
  [calcViews, calcCtr, calcClose].forEach(el => { if (el) el.addEventListener('input', runCalc); });
  runCalc();

  // 6. Persian Normalization Helper for Blog Search
  function normalizeFa(str) {
    return (str || '')
      .toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/\u200c/g, ' ')
      .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
      .replace(/\s+/g, ' ')
      .trim();
  }

  const searchInput = document.getElementById('blogSearch');
  const filterBtns = document.querySelectorAll('.pill[data-filter]');
  const blogCards = document.querySelectorAll('.blog-card');
  const noResults = document.getElementById('blogNoResults');

  function filterPosts() {
    if (!blogCards.length) return;
    const q = normalizeFa(searchInput ? searchInput.value : '');
    const activeBtn = document.querySelector('.pill.active');
    const cat = activeBtn ? activeBtn.dataset.filter : 'all';
    let shown = 0;
    blogCards.forEach(card => {
      const hay = normalizeFa((card.dataset.title || '') + ' ' + card.innerText);
      const matchQ = !q || hay.includes(q);
      const matchC = cat === 'all' || card.dataset.category === cat;
      const ok = matchQ && matchC;
      card.style.display = ok ? 'block' : 'none';
      if (ok) shown++;
    });
    if (noResults) noResults.style.display = shown === 0 ? 'block' : 'none';
  }
  if (searchInput) searchInput.addEventListener('input', filterPosts);
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterPosts();
  }));

  // 7. Telegram Form with Feedback
  const contactForm = document.getElementById('telegramForm');
  const formNote = document.getElementById('formNote');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cfName').value.trim();
      const phone = document.getElementById('cfPhone').value.trim();
      const service = document.getElementById('cfService').value;
      const link = document.getElementById('cfLink').value.trim() || 'وارد نشده';
      const msg = document.getElementById('cfMsg').value.trim();
      const text =
        `سلام امین جان، درخواست همکاری از سایت amin-gholami.ir:\n` +
        `نام و کسب‌وکار: ${name}\nشماره تماس: ${phone}\nخدمت: ${service}\nلینک: ${link}\nتوضیحات: ${msg}`;
      window.open(`https://t.me/asanrobo?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      if (formNote) formNote.style.display = 'block';
    });
  }
});
