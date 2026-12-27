const root = document.documentElement;

const stored = (() => {
  try {
    return localStorage.getItem('aa-theme');
  } catch {
    return null;
  }
})();

if (stored === 'light' || stored === 'dark') {
  root.dataset.theme = stored;
} else {
  root.dataset.theme = 'dark';
}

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

syncToggle();

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('aa-theme', next);
  } catch {}
  syncToggle();
});

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
}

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
