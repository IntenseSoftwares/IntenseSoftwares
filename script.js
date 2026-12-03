(() => {
  const root = document.documentElement;
  const themeButton = document.createElement('button');
  const themeItem = document.createElement('li');
  const themeIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.6 8.6 0 1 0 20.9 13Z"></path></svg>';
  let storedTheme = null;

  try {
    storedTheme = localStorage.getItem('site-theme');
  } catch {
    // The site still works when browser storage is unavailable.
  }

  const initialTheme = storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const setTheme = (theme, persist = false) => {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'dark' ? '#111827' : '#3159cf';
    if (persist) {
      try {
        localStorage.setItem('site-theme', theme);
      } catch {
        // The selected theme remains active for this page when storage is unavailable.
      }
    }
  };

  themeButton.type = 'button';
  themeButton.className = 'theme-toggle';
  themeButton.setAttribute('aria-label', 'Dark mode');
  themeButton.setAttribute('aria-pressed', 'false');
  themeButton.title = 'Toggle dark mode';
  themeButton.innerHTML = `${themeIcon}<span>Dark mode</span>`;
  themeItem.append(themeButton);

  const nav = document.querySelector('[data-site-nav]');
  const navList = nav && nav.querySelector('ul');
  if (navList) navList.append(themeItem);

  setTheme(initialTheme);
  themeButton.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  const toggle = document.querySelector('[data-menu-toggle]');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.dataset.open === 'true';
      nav.dataset.open = String(!isOpen);
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.dataset.open = 'false';
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
