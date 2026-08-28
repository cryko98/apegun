/* ===========================================================
   APE WITH GUN — $APEGUN
   Edit CONFIG below when the real links / contract are ready.
   =========================================================== */

const CONFIG = {
  // Paste the real mint address here when the token is live.
  contract: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  // Paste the Telegram invite link here (e.g. 'https://t.me/apegun').
  telegram: '',
  // Paste the pump.fun coin page here (e.g. 'https://pump.fun/coin/<mint>').
  pumpfun: ''
};

/* ---------- apply config to the page ---------- */
document.querySelectorAll('[data-ca]').forEach(el => {
  el.textContent = CONFIG.contract;
});

function wireLink(selector, url, fallbackMsg) {
  document.querySelectorAll(selector).forEach(el => {
    if (url) {
      el.setAttribute('href', url);
    } else {
      el.setAttribute('href', '#');
      el.addEventListener('click', e => {
        e.preventDefault();
        toast(fallbackMsg);
      });
    }
  });
}

wireLink('[data-tg]', CONFIG.telegram, 'TELEGRAM LINK COMING SOON');
wireLink('[data-pump]', CONFIG.pumpfun, 'PUMP.FUN LINK COMING SOON');

/* ---------- toast ---------- */
let toastEl = null;
let toastTimer = null;

function toast(message) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  // force reflow so the transition replays on rapid clicks
  void toastEl.offsetWidth;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
}

/* ---------- copy contract address ---------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // fallback for non-secure contexts / older browsers
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
}

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const ok = await copyText(CONFIG.contract);
    if (!ok) { toast('COPY FAILED — SELECT MANUALLY'); return; }
    const original = btn.textContent;
    btn.textContent = 'COPIED';
    btn.classList.add('is-copied');
    toast('CONTRACT ADDRESS COPIED');
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('is-copied');
    }, 1600);
  });
});

/* ---------- sticky nav ---------- */
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle('is-stuck', y > 30);
  toTop.classList.toggle('is-visible', y > 700);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- mobile menu ---------- */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- scroll reveal ---------- */
const revealables = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealables.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });

  // failsafe: never leave content invisible if the observer never fires
  setTimeout(() => {
    revealables.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
  }, 2500);
} else {
  revealables.forEach(el => el.classList.add('is-in'));
}

/* ---------- footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
