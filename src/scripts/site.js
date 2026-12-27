const root = document.documentElement;

function currentTheme() {
  return root.dataset.theme === 'light' ? 'light' : 'dark';
}

function syncToggle() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-label', `Switch to ${next} theme`);
    btn.textContent = currentTheme() === 'dark' ? 'Light' : 'Dark';
  });
}

function initTheme() {
  try {
    const stored = localStorage.getItem('aa-theme');
    if (stored === 'light' || stored === 'dark') root.dataset.theme = stored;
  } catch {}
  syncToggle();
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('aa-theme', next);
      } catch {}
      syncToggle();
    });
  });
}

function initReveals() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (reduce) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

function formatCount(value) {
  return value.toLocaleString('en-US');
}

function initCounts() {
  const nodes = document.querySelectorAll('[data-count]');
  if (!nodes.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  nodes.forEach((node) => {
    const target = Number(node.getAttribute('data-count'));
    if (!Number.isFinite(target)) return;
    if (reduce) {
      node.textContent = formatCount(target);
      return;
    }
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      node.textContent = formatCount(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    node.textContent = '0';
    requestAnimationFrame(tick);
  });
}

function initPipeline() {
  const steps = [...document.querySelectorAll('[data-pipeline-step]')];
  if (!steps.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    steps.forEach((step) => step.classList.add('is-active'));
    return;
  }
  let index = 0;
  const paint = () => {
    steps.forEach((step, i) => {
      step.classList.toggle('is-active', i === index);
      step.classList.toggle('is-done', i < index);
    });
    index = (index + 1) % steps.length;
  };
  paint();
  window.setInterval(paint, 1500);
}

function initCopy() {
  document.querySelector('[data-copy-email]')?.addEventListener('click', async (event) => {
    const btn = event.currentTarget;
    const email = btn.getAttribute('data-copy-email');
    const status = document.querySelector('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(email);
      if (status) status.textContent = 'Email copied.';
    } catch {
      if (status) status.textContent = email;
    }
  });
}

function initMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('#site-nav');
  const scrim = document.querySelector('[data-nav-scrim]');
  if (!toggle || !nav) return;
  const desktop = window.matchMedia('(min-width: 900px)');

  const setOpen = (open) => {
    const mobileOpen = open && !desktop.matches;
    document.body.classList.toggle('nav-open', mobileOpen);
    toggle.setAttribute('aria-expanded', mobileOpen ? 'true' : 'false');
    toggle.textContent = mobileOpen ? 'Close' : 'Menu';
  };

  toggle.addEventListener('click', () => {
    setOpen(!document.body.classList.contains('nav-open'));
  });
  scrim?.addEventListener('click', () => setOpen(false));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  desktop.addEventListener('change', () => setOpen(false));
}

initTheme();
initReveals();
initCounts();
initPipeline();
initCopy();
initMenu();
