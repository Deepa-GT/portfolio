// Smooth scroll offset fix for sticky nav
const enableSmoothScroll = () => {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        e.preventDefault();
        const el = document.querySelector(targetId);
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 64; // nav height
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });
};

// Theme toggle (persisted)
const enableThemeToggle = () => {
  const toggle = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const saved = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'dark'); // default dark theme
  document.documentElement.setAttribute('data-theme', saved);
  updateToggleIcon(saved);

  toggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateToggleIcon(next);
  });
};

const updateToggleIcon = (mode) => {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  toggle.textContent = mode === 'light' ? '🌙' : '☀️';
  if (mode === 'light') {
    document.documentElement.style.setProperty('--bg', '#f7f9fc');
    document.documentElement.style.setProperty('--panel', '#ffffff');
    document.documentElement.style.setProperty('--text', '#0b1020');
    document.documentElement.style.setProperty('--muted', '#556070');
    document.documentElement.style.setProperty('--brand', '#3b6cff');
    document.documentElement.style.setProperty('--brand-strong', '#2b57db');
    document.documentElement.style.setProperty('--chip-bg', 'rgba(59,108,255,0.10)');
  } else {
    document.documentElement.style.removeProperty('--bg');
    document.documentElement.style.removeProperty('--panel');
    document.documentElement.style.removeProperty('--text');
    document.documentElement.style.removeProperty('--muted');
    document.documentElement.style.removeProperty('--brand');
    document.documentElement.style.removeProperty('--brand-strong');
    document.documentElement.style.removeProperty('--chip-bg');
  }
};

window.addEventListener('DOMContentLoaded', () => {
  enableSmoothScroll();
  enableThemeToggle();
});
