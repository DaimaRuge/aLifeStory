/**
 * 浮光掠影 — Main Application Entry Point
 * Initializes the design system, particle canvas, router, and navbar
 */

// --- Styles ---
import './styles/index.css';
import './styles/typography.css';
import './styles/animations.css';
import './styles/components.css';
import './styles/landing.css';
import './styles/timeline.css';
import './styles/biography.css';
import './styles/epitaph.css';
import './styles/gallery.css';
import './styles/soul.css';

// --- Core ---
import { registerRoute, initRouter, getCurrentRoute } from './router.js';
import { initParticles } from './components/particle-canvas.js';
import { renderNavbar, initNavbar } from './components/navbar.js';

// --- Views ---
import * as landingView from './views/landing.js';
import * as timelineView from './views/timeline.js';
import * as biographyView from './views/biography.js';
import * as epitaphView from './views/epitaph.js';
import * as galleryView from './views/gallery.js';
import * as soulView from './views/soul.js';

/**
 * Bootstrap the application
 */
function initApp() {
  // 1. Register all routes
  registerRoute('landing', landingView);
  registerRoute('timeline', timelineView);
  registerRoute('biography', biographyView);
  registerRoute('epitaph', epitaphView);
  registerRoute('gallery', galleryView);
  registerRoute('soul', soulView);

  // 2. Initialize particle background
  const destroyParticles = initParticles();

  // 3. Render and initialize navbar
  renderNavbar();
  const destroyNavbar = initNavbar();

  // 4. Start the router (renders initial view)
  initRouter();

  // 5. Set default route if none specified
  if (!window.location.hash) {
    window.location.hash = 'landing';
  }

  // Log init for dev
  console.log(
    '%c浮光掠影 %c— 数字生命体系统',
    'color: #d4b87a; font-size: 20px; font-weight: bold; font-family: serif;',
    'color: #8888aa; font-size: 14px; font-family: sans-serif;'
  );
  console.log(
    '%c记录、纪念、拜祭生命的遗迹',
    'color: #B58E36; font-style: italic; font-family: serif;'
  );
}

// --- Launch ---
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
