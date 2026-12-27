const root = document.documentElement;

function currentTheme() {
  return root.dataset.theme === 'light' ? 'light' : 'dark';
}

function syncToggle() {
  const btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  btn.setAttribute('aria-label', `Switch to ${next} theme`);
  btn.textContent = currentTheme() === 'dark' ? 'Light' : 'Dark';
}

function initTheme() {
  try {
    const stored = localStorage.getItem('aa-theme');
    if (stored === 'light' || stored === 'dark') root.dataset.theme = stored;
  } catch {}
  syncToggle();
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('aa-theme', next);
    } catch {}
    syncToggle();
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
    { threshold: 0, rootMargin: '0px 0px -6% 0px' },
  );
  items.forEach((el, index) => {
    el.style.setProperty('--d', String(index % 6));
    io.observe(el);
  });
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
  const panel = document.querySelector('.nav-panel');
  if (!panel) return;
  const summary = panel.querySelector('summary');
  const scrim = document.querySelector('[data-nav-scrim]');
  const desktop = window.matchMedia('(min-width: 900px)');

  const setOpen = (open) => {
    if (open) panel.setAttribute('open', '');
    else panel.removeAttribute('open');
    const mobileOpen = open && !desktop.matches;
    document.body.classList.toggle('nav-open', mobileOpen);
    summary?.setAttribute('aria-label', mobileOpen ? 'Close menu' : 'Open menu');
    summary?.setAttribute('aria-expanded', mobileOpen ? 'true' : 'false');
  };

  const sync = () => {
    if (desktop.matches) {
      panel.setAttribute('open', '');
      document.body.classList.remove('nav-open');
      summary?.setAttribute('aria-expanded', 'true');
    } else {
      setOpen(false);
    }
  };

  sync();
  desktop.addEventListener('change', sync);
  panel.addEventListener('toggle', () => {
    if (!desktop.matches) setOpen(panel.hasAttribute('open'));
  });
  panel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (!desktop.matches) setOpen(false);
    });
  });
  scrim?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !desktop.matches) setOpen(false);
  });
}

initTheme();
initReveals();
initCopy();
initMenu();
