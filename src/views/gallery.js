/**
 * 浮光掠影 — Gallery View (映画初现)
 * Visual restoration showcase: photo repair demos, life film strip, gene reconstruction
 */

import { initScrollReveal } from '../utils/scroll-observer.js';
import { demoCharacter } from '../data/demo-character.js';

// Film strip milestones for age progression
const milestones = [
  { age: 7, year: 1955, label: '入学启蒙' },
  { age: 20, year: 1968, label: '上山下乡' },
  { age: 30, year: 1978, label: '大学求学' },
  { age: 38, year: 1986, label: '科技攻关' },
  { age: 44, year: 1992, label: '南下深圳' },
  { age: 57, year: 2005, label: '向死而生' },
  { age: 64, year: 2012, label: '归乡修志' },
  { age: 76, year: 2024, label: '安然辞世' },
];

/**
 * Render the gallery view
 */
export function render() {
  return `
    <section class="gallery-view">
      <!-- Hero Header -->
      <header class="gallery-header content-narrow">
        <h1 class="text-epitaph-large reveal">映画初现</h1>
        <p class="text-muted reveal">视觉行乐图复活引擎 · 让沉默的影像开口说话</p>
      </header>

      <!-- ===================== Photo Restoration Demo ===================== -->
      <div class="gallery-restoration content-container">
        <h2 class="reveal">容像修复</h2>
        <p class="text-muted reveal">基于深度学习的老照片高清修复引擎</p>

        <div class="restoration-grid">
          ${renderRestorationCard(
            '全家福',
            '1975',
            '四口之家，门前合影',
            'family'
          )}
          ${renderRestorationCard(
            '教师证件照',
            '1980',
            '青年教师，意气风发',
            'portrait'
          )}
          ${renderRestorationCard(
            '田间劳作',
            '1992',
            '金秋稻田，丰收时节',
            'landscape'
          )}
        </div>
      </div>

      <div class="section-divider content-container"><span class="section-divider-icon">◆</span></div>

      <!-- ===================== Life Film Preview ===================== -->
      <div class="gallery-film content-container">
        <h2 class="reveal">生命长河电影</h2>
        <p class="text-muted reveal">角色一致性保持算法 · 从少年到暮年的连续影像</p>

        <!-- Film strip showing age progression -->
        <div class="film-strip reveal">
          ${milestones.map((m, i) => `
            <div class="film-frame" style="animation-delay: ${i * 120}ms">
              <div class="film-frame-image">
                <div class="film-silhouette film-silhouette--${getAgeClass(m.age)}">
                  <div class="silhouette-head"></div>
                  <div class="silhouette-body"></div>
                </div>
              </div>
              <span class="film-frame-age">${m.age}岁 · ${m.year}</span>
              <span class="film-frame-label">${m.label}</span>
            </div>
          `).join('')}
        </div>

        <!-- Video player mockup -->
        <div class="film-player glass-panel-heavy reveal">
          <div class="film-player-screen">
            <div class="film-player-overlay">
              <button class="film-play-btn" aria-label="播放生命电影">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="23" stroke="currentColor" stroke-width="2" opacity="0.6"/>
                  <polygon points="19,14 36,24 19,34" fill="currentColor"/>
                </svg>
              </button>
              <p class="film-player-title">《${demoCharacter.family_name}${demoCharacter.given_name} · 一生行旅》</p>
              <p class="film-player-duration">时长 3:42</p>
            </div>
          </div>
          <div class="film-player-controls">
            <span class="film-time-current">0:00</span>
            <div class="film-scrubber">
              <div class="film-scrubber-fill"></div>
              <div class="film-scrubber-handle"></div>
            </div>
            <span class="film-time-total">3:42</span>
          </div>
        </div>
      </div>

      <div class="section-divider content-container"><span class="section-divider-icon">◆</span></div>

      <!-- ===================== Gene Reverse Reconstruction ===================== -->
      <div class="gallery-gene content-container">
        <h2 class="reveal">基因逆推 · 远祖容像</h2>
        <p class="text-muted reveal">基于直系后代面部微特征的反向合成</p>

        <div class="gene-demo glass-panel reveal">
          <div class="gene-flow">
            <div class="gene-node">
              <div class="gene-node-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="11" r="5" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M6 28c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>
              <span>后代面部特征</span>
            </div>
            <div class="gene-arrow">
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                <path d="M0 8h36M30 2l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="gene-node gene-node-ai">
              <div class="gene-node-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" stroke-width="1.5"/>
                  <circle cx="12" cy="14" r="2" fill="currentColor"/>
                  <circle cx="20" cy="14" r="2" fill="currentColor"/>
                  <path d="M11 20c1.5 2 7.5 2 9 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>
              <span>AI 基因逆推引擎</span>
            </div>
            <div class="gene-arrow">
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                <path d="M0 8h36M30 2l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="gene-node">
              <div class="gene-node-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="11" r="5" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/>
                  <path d="M6 28c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
                  <path d="M13 8l6 6M19 8l-6 6" stroke="currentColor" stroke-width="1" opacity="0.3"/>
                </svg>
              </div>
              <span>远祖容像合成</span>
            </div>
          </div>
          <p class="text-ui gene-demo-note">此功能需上传家族成员照片后激活</p>
        </div>
      </div>
    </section>
  `;
}

/**
 * Render a single before/after restoration card
 */
function renderRestorationCard(title, year, description, variant) {
  return `
    <div class="restoration-card glass-panel reveal">
      <div class="restoration-before">
        <div class="photo-placeholder photo-old photo-old--${variant}">
          <div class="photo-noise"></div>
          <div class="photo-scratch photo-scratch--1"></div>
          <div class="photo-scratch photo-scratch--2"></div>
          <div class="photo-art photo-art--${variant}"></div>
        </div>
        <span class="restoration-label">原始照片 · ${year}</span>
      </div>
      <div class="restoration-arrow">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M14 6l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="restoration-after">
        <div class="photo-placeholder photo-restored photo-restored--${variant}">
          <div class="photo-art photo-art--${variant}"></div>
          <div class="photo-restored-shimmer"></div>
        </div>
        <span class="restoration-label">AI 修复 · 4K</span>
      </div>
      <div class="restoration-meta">
        <span class="restoration-title">${title}</span>
        <span class="restoration-desc text-muted">${description}</span>
      </div>
    </div>
  `;
}

/**
 * Map age to silhouette class for CSS art variations
 */
function getAgeClass(age) {
  if (age <= 20) return 'youth';
  if (age <= 35) return 'young';
  if (age <= 50) return 'middle';
  if (age <= 65) return 'mature';
  return 'elder';
}

/**
 * Initialize gallery interactions
 */
export function init() {
  const destroyScrollReveal = initScrollReveal();

  // Animate film scrubber bar slowly (decorative)
  const scrubberFill = document.querySelector('.film-scrubber-fill');
  const scrubberHandle = document.querySelector('.film-scrubber-handle');
  let scrubberAnim = null;

  if (scrubberFill && scrubberHandle) {
    let progress = 0;
    const tick = () => {
      progress += 0.05;
      if (progress > 100) progress = 0;
      scrubberFill.style.width = `${progress}%`;
      scrubberHandle.style.left = `${progress}%`;
      scrubberAnim = requestAnimationFrame(tick);
    };
    // Only start when visible
    const filmObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          scrubberAnim = requestAnimationFrame(tick);
          filmObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    const player = document.querySelector('.film-player');
    if (player) filmObs.observe(player);
  }

  // Play button hover pulse
  const playBtn = document.querySelector('.film-play-btn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      playBtn.closest('.film-player-overlay').classList.add('film-player-overlay--active');
    });
  }

  return () => {
    destroyScrollReveal();
    if (scrubberAnim) cancelAnimationFrame(scrubberAnim);
  };
}
