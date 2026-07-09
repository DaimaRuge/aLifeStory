/**
 * 浮光掠影 — Navbar Component
 * Glassmorphic navigation bar with scroll-aware auto-hide,
 * mobile hamburger menu, and active-link tracking.
 */

// ---------- SVG Brand Icon (Lantern / 灯笼 motif) ----------
const BRAND_SVG = `
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Outer glow ring -->
  <circle cx="18" cy="18" r="16" stroke="url(#brandGrad)" stroke-width="1.5" opacity="0.6"/>
  <!-- Inner lantern body -->
  <ellipse cx="18" cy="18" rx="8" ry="11" stroke="url(#brandGrad)" stroke-width="1.2"/>
  <!-- Flame core -->
  <path d="M18 12 C16 15, 15.5 17, 18 22 C20.5 17, 20 15, 18 12Z" fill="url(#flameGrad)" opacity="0.9"/>
  <!-- Top hook -->
  <line x1="18" y1="7" x2="18" y2="4" stroke="var(--gold-glow)" stroke-width="1" stroke-linecap="round"/>
  <circle cx="18" cy="3.5" r="1" fill="var(--gold-seal)" opacity="0.7"/>
  <!-- Bottom tassel -->
  <line x1="18" y1="29" x2="18" y2="33" stroke="var(--gold-glow)" stroke-width="0.8" stroke-linecap="round" opacity="0.5"/>
  <!-- Horizontal ribs -->
  <ellipse cx="18" cy="14" rx="7" ry="0.3" fill="var(--gold-seal)" opacity="0.25"/>
  <ellipse cx="18" cy="22" rx="7" ry="0.3" fill="var(--gold-seal)" opacity="0.25"/>
  <defs>
    <linearGradient id="brandGrad" x1="4" y1="4" x2="32" y2="32">
      <stop offset="0%" stop-color="var(--gold-seal)"/>
      <stop offset="100%" stop-color="var(--gold-glow)"/>
    </linearGradient>
    <radialGradient id="flameGrad" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#ffe4a0"/>
      <stop offset="60%" stop-color="var(--gold-glow)"/>
      <stop offset="100%" stop-color="var(--gold-seal)" stop-opacity="0.6"/>
    </radialGradient>
  </defs>
</svg>`;

// ---------- Navigation Links ----------
const NAV_LINKS = [
  { label: '归途', hash: '#landing' },
  { label: '年谱', hash: '#timeline' },
  { label: '列传', hash: '#biography' },
  { label: '墓志铭', hash: '#epitaph' },
  { label: '映画', hash: '#gallery' },
  { label: '问道', hash: '#soul' },
];

// ---------- Render ----------

/**
 * Populate the #main-nav element with the navbar markup.
 * Should be called once on app boot.
 */
export function renderNavbar() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const linksHtml = NAV_LINKS.map(
    (l) =>
      `<li><a class="navbar-link" href="${l.hash}">${l.label}</a></li>`,
  ).join('');

  nav.innerHTML = `
    <a class="navbar-brand" href="#landing" aria-label="浮光掠影 — 首页">
      <span class="navbar-brand-icon">${BRAND_SVG}</span>
      <span class="navbar-brand-text">浮光掠影</span>
    </a>

    <ul class="navbar-links" id="navbar-links">
      ${linksHtml}
    </ul>

    <button
      class="navbar-toggle"
      id="navbar-toggle"
      aria-label="切换导航菜单"
      aria-expanded="false"
      aria-controls="navbar-links"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  `;
}

// ---------- Init ----------

/**
 * Attach interactive behaviours to the navbar.
 * Must be called after renderNavbar().
 *
 * Features:
 *  - Mobile hamburger toggle
 *  - Auto-hide on scroll-down / reveal on scroll-up (50 px threshold)
 *  - Active link highlighting based on current hash
 *  - Navbar hidden on #landing, visible on other routes
 *
 * @returns {() => void} cleanup function
 */
export function initNavbar() {
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('navbar-toggle');
  const linksList = document.getElementById('navbar-links');
  if (!nav) return () => {};

  // ---- Mobile hamburger ----
  function onToggle() {
    const open = linksList.classList.toggle('open');
    toggle?.setAttribute('aria-expanded', String(open));
  }

  toggle?.addEventListener('click', onToggle);

  // Close mobile menu when a link is tapped
  function onLinkClick() {
    linksList?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }

  const links = nav.querySelectorAll('.navbar-link');
  links.forEach((a) => a.addEventListener('click', onLinkClick));

  // ---- Scroll-aware auto-hide ----
  let lastScrollY = window.scrollY;
  let ticking = false;
  const SCROLL_THRESHOLD = 50;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;

      // Only apply on non-landing pages
      if (getCurrentHash() !== 'landing') {
        if (delta > SCROLL_THRESHOLD) {
          nav.classList.add('hidden');
          // Also close mobile menu on hide
          linksList?.classList.remove('open');
          toggle?.setAttribute('aria-expanded', 'false');
        } else if (delta < -SCROLL_THRESHOLD || currentY < SCROLL_THRESHOLD) {
          nav.classList.remove('hidden');
        }
      }

      lastScrollY = currentY;
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Active link + visibility management ----
  function getCurrentHash() {
    return window.location.hash.slice(1) || 'landing';
  }

  function updateActiveState() {
    const current = getCurrentHash();

    links.forEach((a) => {
      const linkPath = a.getAttribute('href')?.slice(1) || '';
      a.classList.toggle('active', linkPath === current);
    });

    // Hide navbar on landing page
    if (current === 'landing') {
      nav.style.opacity = '0';
      nav.style.pointerEvents = 'none';
      nav.style.visibility = 'hidden';
    } else {
      nav.style.visibility = 'visible';
      nav.style.pointerEvents = '';
      // Force reflow then fade in
      // eslint-disable-next-line no-unused-expressions
      nav.offsetHeight;
      nav.style.opacity = '1';
      nav.classList.remove('hidden');
    }
  }

  // Add transition for opacity after initial setup to avoid flash
  nav.style.transition = `
    transform var(--duration-normal) var(--ease-out),
    background var(--duration-normal) var(--ease-out),
    opacity var(--duration-normal) var(--ease-out)
  `;

  window.addEventListener('hashchange', updateActiveState);

  // Initial state
  updateActiveState();

  // ---- Cleanup ----
  return function destroyNavbar() {
    toggle?.removeEventListener('click', onToggle);
    links.forEach((a) => a.removeEventListener('click', onLinkClick));
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('hashchange', updateActiveState);
  };
}
