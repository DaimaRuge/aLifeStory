/**
 * 浮光掠影 — Text Effects Utility
 * Typewriter, ink-spread, and character-by-character reveal effects
 */

/**
 * Typewriter effect — reveals text character by character
 * @param {HTMLElement} element - Target element
 * @param {string} text - Text to type
 * @param {number} speed - Milliseconds per character (default: 60)
 * @returns {Promise} Resolves when typing is complete
 */
export function typewriter(element, text, speed = 60) {
  return new Promise((resolve) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      element.textContent = text;
      resolve();
      return;
    }

    element.textContent = '';
    let i = 0;

    const type = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    };

    type();
  });
}

/**
 * Ink reveal — fades in text with a subtle spread effect
 * Characters appear one by one with varying delays
 * @param {HTMLElement} element - Target element
 * @param {number} staggerMs - Delay between characters (default: 40)
 */
export function inkReveal(element, staggerMs = 40) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const text = element.textContent;
  element.innerHTML = '';

  if (prefersReducedMotion) {
    element.textContent = text;
    return;
  }

  [...text].forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.style.cssText = `
      opacity: 0;
      display: inline-block;
      animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * staggerMs}ms forwards;
    `;
    element.appendChild(span);
  });
}

/**
 * Counter animation — animates a number from 0 to target
 * @param {HTMLElement} element - Target element
 * @param {number} target - Target number
 * @param {number} duration - Animation duration in ms (default: 2000)
 * @param {string} suffix - Optional suffix (e.g., '%', '年')
 */
export function animateCounter(element, target, duration = 2000, suffix = '') {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    element.textContent = target + suffix;
    return;
  }

  const start = performance.now();
  const step = (timestamp) => {
    const progress = Math.min((timestamp - start) / duration, 1);
    // Ease out quad
    const easedProgress = 1 - (1 - progress) * (1 - progress);
    const current = Math.floor(easedProgress * target);
    element.textContent = current + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = target + suffix;
    }
  };
  requestAnimationFrame(step);
}
