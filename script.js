(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeLabel = document.querySelector('[data-theme-label]');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const storeBadges = [...document.querySelectorAll('ms-store-badge')];

  const readStoredTheme = () => {
    try {
      const value = localStorage.getItem('site-theme');
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  };

  const getSystemTheme = () =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';

  const applyTheme = (theme, persist = false) => {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    const next = resolved === 'dark' ? 'light' : 'dark';
    root.dataset.theme = resolved;

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(resolved === 'dark'));
      themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
      themeToggle.title = `Switch to ${next} mode`;
    }
    if (themeLabel) {
      themeLabel.textContent = `Switch to ${next} mode`;
    }
    if (themeColorMeta) {
      themeColorMeta.content = resolved === 'dark' ? '#0c111b' : '#fbfcfe';
    }

    // Microsoft Store badge: "dark" artwork is designed for light backgrounds,
    // and "light" artwork is designed for dark backgrounds.
    storeBadges.forEach((badge) => badge.setAttribute('theme', next));

    if (persist) {
      try {
        localStorage.setItem('site-theme', resolved);
      } catch {
        // Ignore storage failures in restricted browser modes.
      }
    }
  };

  applyTheme(readStoredTheme() || getSystemTheme(), false);

  if (storeBadges.length && window.customElements) {
    window.customElements.whenDefined('ms-store-badge').then(() => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      storeBadges.forEach((badge) => badge.setAttribute('theme', next));
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Keep OS theme changes in sync when the user has not explicitly picked a theme.
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = (event) => {
      if (!readStoredTheme()) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
    }
  }

  // Desktop "Apps" dropdown (click/keyboard driven, never hover-only).
  const dropdown = document.querySelector('[data-dropdown]');
  const dropdownTrigger = dropdown ? dropdown.querySelector('[data-dropdown-trigger]') : null;
  const dropdownPanel = dropdown ? dropdown.querySelector('[data-dropdown-panel]') : null;

  const setDropdownOpen = (open, returnFocus = false) => {
    if (!dropdownTrigger || !dropdownPanel) return;
    dropdownTrigger.setAttribute('aria-expanded', String(open));
    dropdownPanel.hidden = !open;
    if (!open && returnFocus) {
      dropdownTrigger.focus();
    }
  };

  if (dropdown && dropdownTrigger && dropdownPanel) {
    setDropdownOpen(false);

    dropdownTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdownTrigger.getAttribute('aria-expanded') === 'true';
      setDropdownOpen(!isOpen);
    });

    dropdownPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDropdownOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        setDropdownOpen(false);
      }
    });

    dropdown.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) {
        setDropdownOpen(false);
      }
    });
  }

  // Mobile navigation drawer with smooth slide-down, inert state, scroll lock, and Escape handling.
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const mobileScrim = document.querySelector('[data-mobile-scrim]');

  const setMobileMenuOpen = (open, returnFocus = false) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileDrawer.dataset.open = String(open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if ('inert' in mobileDrawer) {
      mobileDrawer.inert = !open;
    }
    if (mobileScrim) {
      mobileScrim.dataset.open = String(open);
      mobileScrim.setAttribute('aria-hidden', String(!open));
    }
    document.body.classList.toggle('nav-open', open);
    if (!open && returnFocus) {
      menuToggle.focus();
    }
  };

  if (menuToggle && mobileDrawer) {
    setMobileMenuOpen(false);

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    if (mobileScrim) {
      mobileScrim.addEventListener('click', () => setMobileMenuOpen(false, true));
    }

    if (window.matchMedia) {
      const desktopMq = window.matchMedia('(min-width: 768px)');
      const onResizeToDesktop = (event) => {
        if (event.matches) setMobileMenuOpen(false);
      };
      if (typeof desktopMq.addEventListener === 'function') {
        desktopMq.addEventListener('change', onResizeToDesktop);
      }
    }
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (dropdownTrigger && dropdownTrigger.getAttribute('aria-expanded') === 'true') {
      setDropdownOpen(false, true);
    }
    if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMobileMenuOpen(false, true);
    }
  });

  // Dynamic copyright year.
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = year;
  });

  // Optional GitHub latest release label updater for elements marked with data-gh-release-version.
  const versionEls = [...document.querySelectorAll('[data-gh-release-version]')];
  if (versionEls.length) {
    const CACHE_TTL_MS = 15 * 60 * 1000;
    const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

    const normalizeTag = (raw) => {
      if (typeof raw !== 'string') return '';
      const clean = raw.trim();
      if (!clean) return '';
      return /^\d/.test(clean) ? `v${clean}` : clean;
    };

    const readCache = (repo) => {
      try {
        const raw = localStorage.getItem(`gh-latest-release:${repo}`);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.tag === 'string' && typeof parsed.ts === 'number') {
          return parsed;
        }
      } catch {
        return null;
      }
      return null;
    };

    const writeCache = (repo, tag) => {
      try {
        localStorage.setItem(`gh-latest-release:${repo}`, JSON.stringify({ tag, ts: Date.now() }));
      } catch {
        // Ignore storage errors.
      }
    };

    const applyVersion = (repo, tag) => {
      if (!tag) return;
      versionEls.forEach((el) => {
        if ((el.dataset.ghReleaseVersion || '').trim() !== repo) return;
        const prefix = el.dataset.ghPrefix || '';
        const suffix = el.dataset.ghSuffix || '';
        el.textContent = `${prefix}${tag}${suffix}`;
      });
    };

    const repos = new Set(
      versionEls
        .map((el) => (el.dataset.ghReleaseVersion || '').trim())
        .filter((repo) => REPO_RE.test(repo))
    );

    repos.forEach((repo) => {
      const cached = readCache(repo);
      if (cached && cached.tag) {
        applyVersion(repo, cached.tag);
        if (Date.now() - cached.ts < CACHE_TTL_MS) return;
      }

      fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          const tag = normalizeTag(data && data.tag_name);
          if (tag) {
            writeCache(repo, tag);
            applyVersion(repo, tag);
          }
        })
        .catch(() => {
          // Keep static fallback text when offline or rate-limited.
        });
    });
  }
})();
