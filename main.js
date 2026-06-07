/* ═══════════════════════════════════════════════
   GRINDPOINT — SHARED JS
   All pages load this file
═══════════════════════════════════════════════ */

// ── PAGE LOAD ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
});

// ── NAVBAR ─────────────────────────────────────
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');
if (ham && mob) {
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mob.classList.toggle('open');
  });
  mob.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      ham.classList.remove('open');
      mob.classList.remove('open');
    })
  );
}

// Navbar scroll border
window.addEventListener('scroll', () => {
  document.querySelector('.navbar')?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Active nav link
document.querySelectorAll('.nav-links a, #mobileMenu a').forEach(a => {
  try {
    if (new URL(a.href).pathname === location.pathname) a.classList.add('active');
  } catch {}
});

// ── TOAST ──────────────────────────────────────
function showToast(msg, type = 'success') {
  let box = document.querySelector('.toast-container');
  if (!box) {
    box = document.createElement('div');
    box.className = 'toast-container';
    document.body.appendChild(box);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = (type === 'success' ? '✦ ' : '✕ ') + msg;
  box.appendChild(t);
  setTimeout(() => {
    t.style.animation = 'slideIn .28s ease reverse';
    setTimeout(() => t.remove(), 280);
  }, 3800);
}

// ── COPY ───────────────────────────────────────
function copyText(text, label = 'Copied!') {
  if (navigator.clipboard && location.protocol === 'https:') {
    navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}
function fallbackCopy(text, label) {
  const el = Object.assign(document.createElement('textarea'), {
    value: text,
    style: 'position:fixed;top:-9999px;opacity:0'
  });
  document.body.appendChild(el);
  el.focus(); el.select();
  try { document.execCommand('copy'); showToast(label); }
  catch { showToast('Copy failed — please copy manually.', 'error'); }
  document.body.removeChild(el);
}

// ── COUNTER ANIMATION ──────────────────────────
function animateCount(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (isNaN(target)) return;
  const dur = 2000, start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.floor(target * ease).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const cObs = new IntersectionObserver(entries =>
  entries.forEach(e => { if (e.isIntersecting) { e.target.querySelectorAll('[data-count]').forEach(animateCount); cObs.unobserve(e.target); } }),
  { threshold: 0.3 }
);
document.querySelectorAll('.stat-bar, .hero-trust, .lb-top3').forEach(el => cObs.observe(el));
// fire hero counters right away
setTimeout(() => document.querySelectorAll('.hero-trust [data-count]').forEach(animateCount), 700);

// ── SCROLL REVEAL ──────────────────────────────
const rObs = new IntersectionObserver(entries =>
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      rObs.unobserve(e.target);
    }
  }),
  { threshold: 0.07, rootMargin: '0px 0px -24px 0px' }
);
document.querySelectorAll('.step-card, .testi-card, .feature-card, .task-row, .task-card-full, .lb-card, .ref-step').forEach((el, i) => {
  el.style.cssText += `opacity:0;transform:translateY(18px);transition:opacity .45s ${i * 0.055}s ease,transform .45s ${i * 0.055}s ease`;
  rObs.observe(el);
});

// ── SMOOTH SCROLL ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  })
);

// ── FORM HELPERS ───────────────────────────────
function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
function validatePhone(v) { return /^(\+234|0)[789]\d{9}$/.test(v.trim().replace(/\s/g, '')); }

function showFieldError(fieldId, msg) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.add('error');
  let el = field.parentElement;
  while (el && !el.classList.contains('form-group')) el = el.parentElement;
  const err = el?.querySelector('.error-msg');
  if (err) { err.textContent = msg; err.classList.add('show'); }
}
function clearErrors() {
  document.querySelectorAll('.form-input.error').forEach(f => f.classList.remove('error'));
  document.querySelectorAll('.error-msg.show').forEach(e => { e.classList.remove('show'); e.textContent = ''; });
}
function setBtnLoading(btn, text) {
  btn.dataset.orig = btn.textContent;
  btn.textContent = text; btn.disabled = true;
}
function resetBtn(btn) {
  btn.textContent = btn.dataset.orig || 'Submit'; btn.disabled = false;
}

// ── MODAL ──────────────────────────────────────
function openModal(id)  { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});
document.querySelectorAll('.modal-close').forEach(btn =>
  btn.addEventListener('click', () => btn.closest('.modal-overlay')?.classList.remove('open'))
);

// ── FILTER BUTTONS ─────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn =>
  btn.addEventListener('click', () => {
    btn.closest('.filter-bar')?.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    if (!filter) return;
    let count = 0;
    document.querySelectorAll('[data-category]').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
      if (show) count++;
    });
    const empty = document.getElementById('noTasksMsg');
    if (empty) empty.style.display = count === 0 ? 'block' : 'none';
  })
);

// ── FAQ ACCORDION ──────────────────────────────
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q')?.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── SHARE HELPERS ──────────────────────────────
function shareWhatsApp(text) { window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank'); }
function shareTelegram(text, url) { window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank'); }
function shareNative(data) {
  if (navigator.share) { navigator.share(data).catch(() => {}); }
  else { copyText(data.url || data.text, 'Link copied!'); }
}

// ── ESCAPE ─────────────────────────────────────
function esc(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(String(str)));
  return d.innerHTML;
}

// ── TIME AGO ───────────────────────────────────
function timeAgo(dateStr) {
  const s = (Date.now() - new Date(dateStr)) / 1000;
  if (s < 60)   return 'just now';
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  if (s < 86400)return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}

// ── FORMAT NAIRA ───────────────────────────────
function naira(n) { return '₦' + Number(n).toLocaleString('en-NG'); }

// ── WITHDRAWAL TICKER (login page) ─────────────
function startTicker(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const data = [
    ['Adeola O.', '₦3,500', 'Lagos'],
    ['Emeka N.', '₦1,200', 'Enugu'],
    ['Fatima K.', '₦5,000', 'Kano'],
    ['Tunde A.', '₦2,750', 'Ibadan'],
    ['Grace I.', '₦800',   'Port Harcourt'],
    ['Chukwudi M.', '₦4,200', 'Abuja'],
    ['Amaka E.', '₦1,500', 'Owerri'],
    ['Bashir I.', '₦6,000', 'Kaduna'],
  ];
  let i = 0;
  const next = () => {
    const [name, amount, city] = data[i % data.length];
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = `✦ ${name} just withdrew ${amount} from ${city}`;
      el.style.opacity = '1';
      el.style.transition = 'opacity .4s ease';
    }, 300);
    i++;
  };
  next();
  setInterval(next, 3500);
}
