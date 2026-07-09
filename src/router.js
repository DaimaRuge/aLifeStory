/**
 * 浮光掠影 — Simple Hash-Based SPA Router
 * Routes views into the #app container
 */

const routes = {};
let currentCleanup = null;

/**
 * Register a route
 * @param {string} path - Hash path (e.g., 'timeline')
 * @param {object} viewModule - Module with render() and optional init()/destroy()
 */
export function registerRoute(path, viewModule) {
  routes[path] = viewModule;
}

/**
 * Navigate to a route
 * @param {string} path - Target route
 */
export function navigate(path) {
  window.location.hash = path;
}

/**
 * Get current route path
 */
export function getCurrentRoute() {
  return window.location.hash.slice(1) || 'landing';
}

/**
 * Initialize the router — listens for hash changes
 */
export function initRouter() {
  const handleRoute = async () => {
    const path = getCurrentRoute();
    const viewModule = routes[path];
    const app = document.getElementById('app');

    if (!app) return;

    // Cleanup previous view
    if (currentCleanup && typeof currentCleanup === 'function') {
      currentCleanup();
      currentCleanup = null;
    }

    if (viewModule) {
      // Fade out
      app.style.opacity = '0';
      app.style.transform = 'translateY(10px)';

      await new Promise(r => setTimeout(r, 200));

      // Render new view
      app.innerHTML = viewModule.render();

      // Fade in
      requestAnimationFrame(() => {
        app.style.transition = 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        app.style.opacity = '1';
        app.style.transform = 'translateY(0)';
      });

      // Initialize view (event listeners, animations)
      if (viewModule.init) {
        // Small delay to let DOM settle
        await new Promise(r => setTimeout(r, 50));
        currentCleanup = viewModule.init();
      }

      // Update nav active states
      updateNavActiveState(path);

      // Scroll to top
      window.scrollTo({ top: 0 });
    }
  };

  window.addEventListener('hashchange', handleRoute);

  // Handle initial load
  handleRoute();
}

/**
 * Update navbar active link
 */
function updateNavActiveState(currentPath) {
  document.querySelectorAll('.navbar-link').forEach(link => {
    const linkPath = link.getAttribute('href')?.slice(1) || '';
    link.classList.toggle('active', linkPath === currentPath);
  });
}
