/**
 * 浮光掠影 — Biography View (家族史记列传)
 * Dramatic narrative biography with virtue analysis and 太史公曰
 */
import { biographySlices, taishigongAppraisal } from '../data/biography-slices.js';
import { virtueProfiles } from '../data/virtue-profiles.js';
import { initScrollReveal } from '../utils/scroll-observer.js';

export function render() {
  const virtueHTML = virtueProfiles.map(v => `
    <div class="virtue-card card reveal-scale">
      <div class="virtue-card-header">
        <span class="virtue-card-icon">${v.icon || '◆'}</span>
        <h3 class="virtue-card-tag">${v.virtue_tag}</h3>
      </div>
      <p class="virtue-card-category text-ui">${v.category || ''}</p>
      <p class="virtue-card-chain">${v.causal_chain}</p>
      <div class="confidence-bar">
        <div class="confidence-bar-track">
          <div class="confidence-bar-fill" style="width: ${(v.confidence_score * 100)}%"></div>
        </div>
        <span class="confidence-bar-label">${Math.round(v.confidence_score * 100)}%</span>
      </div>
    </div>
  `).join('');

  const slicesHTML = biographySlices.map((s, idx) => `
    <article class="biography-slice reveal" id="${s.id}">
      <div class="biography-slice-number">${idx + 1}</div>
      <div class="biography-slice-header">
        <span class="biography-slice-period">${s.year_range}</span>
        <h2 class="biography-slice-title">${s.title}</h2>
        <p class="biography-slice-subtitle">${s.subtitle}</p>
      </div>
      <div class="biography-slice-body text-classical">
        ${s.narrative.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      </div>
      <div class="biography-slice-analysis glass-panel">
        <div class="crisis-choice-grid">
          <div class="crisis-block">
            <div class="crisis-label"><span class="crisis-icon">⚡</span> 逆境</div>
            <p>${s.crisis}</p>
          </div>
          <div class="choice-block">
            <div class="choice-label"><span class="choice-icon">⚔️</span> 抉择</div>
            <p>${s.choice}</p>
          </div>
        </div>
        <div class="slice-virtue-tags">
          ${s.virtue_tags.map(t => `<span class="virtue-tag"><span class="virtue-tag-icon"></span>${t}</span>`).join('')}
        </div>
      </div>
      <div class="biography-slice-evidence">
        <button class="btn btn-ghost evidence-toggle" data-target="evidence-${s.id}">展开原始证据 ▾</button>
        <div class="evidence-panel" id="evidence-${s.id}" hidden>
          ${s.raw_evidence.map(e => `<blockquote class="evidence-quote">"${e.replace(/^"|"$/g, '')}"</blockquote>`).join('')}
          <div class="confidence-bar" style="margin-top: var(--space-4);">
            <span class="text-ui">置信度</span>
            <div class="confidence-bar-track">
              <div class="confidence-bar-fill" style="width: ${s.confidence * 100}%"></div>
            </div>
            <span class="confidence-bar-label">${Math.round(s.confidence * 100)}%</span>
          </div>
        </div>
      </div>
    </article>
  `).join('<div class="section-divider"><span class="section-divider-icon">◆</span></div>');

  return `
    <section class="biography-view">
      <header class="biography-header content-narrow">
        <h1 class="text-epitaph-large">林远山列传</h1>
        <p class="text-classical" style="text-indent:0; text-align:center; color: var(--ink-wash);">
          以事显人 · 透过行为推导品格 · 效《史记》列传之法
        </p>
      </header>

      <div class="virtue-summary content-container">
        <div class="section-divider reveal"><span class="section-divider-icon">◆</span></div>
        <h2 class="text-epitaph-large reveal" style="text-align:center; margin-bottom: var(--space-8);">品格图谱</h2>
        <div class="virtue-grid stagger-children">
          ${virtueHTML}
        </div>
      </div>

      <div class="section-divider"><span class="section-divider-icon">◆</span></div>

      <div class="biography-slices content-narrow">
        <h2 class="text-epitaph-large reveal" style="text-align:center; margin-bottom: var(--space-12);">五章列传</h2>
        ${slicesHTML}
      </div>

      <div class="taishigong-section content-narrow reveal">
        <div class="section-divider"><span class="section-divider-icon">◆</span></div>
        <div class="taishigong-inner">
          <div class="taishigong-seal-wrap">
            <div class="seal seal-large taishigong-seal">史</div>
          </div>
          <h2 class="text-epitaph-large" style="text-align:center; margin-bottom: var(--space-6);">太史公曰</h2>
          <blockquote class="quote-verse taishigong-text">${taishigongAppraisal}</blockquote>
        </div>
      </div>

      <div style="text-align:center; padding: var(--space-12) 0 var(--space-24);">
        <a href="#epitaph" class="btn btn-primary">阅读墓志铭 →</a>
      </div>
    </section>`;
}

export function init() {
  const scrollCleanup = initScrollReveal();

  // Evidence panel toggles
  const toggles = document.querySelectorAll('.evidence-toggle');
  const handleToggle = (e) => {
    const btn = e.currentTarget;
    const targetId = btn.dataset.target;
    const panel = document.getElementById(targetId);
    if (panel) {
      const isHidden = panel.hidden;
      panel.hidden = !isHidden;
      btn.textContent = isHidden ? '收起原始证据 ▴' : '展开原始证据 ▾';
    }
  };
  toggles.forEach(btn => btn.addEventListener('click', handleToggle));

  // Seal stamp animation on scroll
  const seal = document.querySelector('.taishigong-seal');
  let sealObserver = null;
  if (seal) {
    sealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          seal.classList.add('animate-seal-stamp');
          sealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    sealObserver.observe(seal);
  }

  return () => {
    scrollCleanup();
    toggles.forEach(btn => btn.removeEventListener('click', handleToggle));
    if (sealObserver) sealObserver.disconnect();
  };
}
