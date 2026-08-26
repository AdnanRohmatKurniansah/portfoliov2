export const getSystemTheme = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark'; // default
};

export const getSavedTheme = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const saved = window.localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  }
  return getSystemTheme();
};

export const applyTheme = (theme) => {
  if (typeof window === 'undefined') return;

  const root = document.documentElement;
  root.classList.add('no-theme-transition');
  root.setAttribute('data-theme', theme);
  window.localStorage.setItem('theme', theme);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove('no-theme-transition');
    });
  });

  const event = new CustomEvent('theme-change', { detail: theme });
  window.dispatchEvent(event);
};
