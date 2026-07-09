/**
 * 浮光掠影 — Epitaph View (传神四维墓志铭)
 * The culminating memorial: 志 (record) + 铭 (verse)
 */
import { demoCharacter } from '../data/demo-character.js';
import { initScrollReveal } from '../utils/scroll-observer.js';

export function render() {
  const c = demoCharacter;

  // Family tree nodes
  const familyTree = `
    <div class="family-tree">
      <div class="family-generation">
        <div class="family-node family-node--ancestor">
          <span class="family-node-label">祖父</span>
          <span class="family-node-name">${c.paternal_grandfather.name}</span>
          <span class="family-node-note">${c.paternal_grandfather.note}</span>
        </div>
        <div class="family-node family-node--ancestor">
          <span class="family-node-label">祖母</span>
          <span class="family-node-name">${c.paternal_grandmother.name}</span>
          <span class="family-node-note">${c.paternal_grandmother.note}</span>
        </div>
      </div>
      <div class="family-connector" aria-hidden="true">│</div>
      <div class="family-generation">
        <div class="family-node family-node--parent">
          <span class="family-node-label">父</span>
          <span class="family-node-name">${c.father.name}</span>
          <span class="family-node-note">${c.father.note}</span>
        </div>
        <div class="family-node family-node--parent">
          <span class="family-node-label">母</span>
          <span class="family-node-name">${c.mother.name}</span>
          <span class="family-node-note">${c.mother.note}</span>
        </div>
      </div>
      <div class="family-connector" aria-hidden="true">│</div>
      <div class="family-generation">
        <div class="family-node family-node--subject">
          <span class="family-node-label">本传</span>
          <span class="family-node-name">${c.family_name}${c.given_name}</span>
          <span class="family-node-note">字${c.courtesy_name}，谥${c.posthumous_title}</span>
        </div>
        <div class="family-node family-node--spouse">
          <span class="family-node-label">配</span>
          <span class="family-node-name">${c.spouse}</span>
        </div>
      </div>
      <div class="family-connector" aria-hidden="true">│</div>
      <div class="family-generation">
        ${c.children.map(ch => `
          <div class="family-node family-node--child">
            <span class="family-node-label">${ch.relation}</span>
            <span class="family-node-name">${ch.name}</span>
            <span class="family-node-note">${ch.note}</span>
          </div>
        `).join('')}
      </div>
      <div class="family-connector" aria-hidden="true">│</div>
      <div class="family-generation">
        ${c.grandchildren.map(gc => `
          <div class="family-node family-node--grandchild">
            <span class="family-node-label">${gc.relation}</span>
            <span class="family-node-name">${gc.name}</span>
          </div>
        `).join('')}
      </div>
    </div>`;

  // Metadata grid
  const metaItems = [
    { label: '讳', value: c.given_name },
    { label: '字', value: c.courtesy_name },
    { label: '谥', value: c.posthumous_title },
    { label: '籍贯', value: c.ancestral_home },
    { label: '生', value: c.birth_date },
    { label: '卒', value: c.death_date },
    { label: '配', value: c.spouse },
    { label: '享年', value: `${c.age_at_death}岁` },
  ];

  // Split ming into lines for vertical display
  const mingLines = c.epitaph_ming.split('\n').filter(l => l.trim());

  return `
    <section class="epitaph-view">
      <div class="epitaph-zhi content-narrow">
        <header class="epitaph-header reveal">
          <h1 class="text-epitaph-large">故${c.family_name}公${c.given_name}墓志铭</h1>
          <div class="section-divider"><span class="section-divider-icon">◆</span></div>
        </header>

        <div class="epitaph-lineage glass-panel gold-border reveal">
          <h3 class="text-gold" style="text-align:center; margin-bottom: var(--space-6); letter-spacing: 0.15em;">世 系</h3>
          ${familyTree}
        </div>

        <div class="epitaph-metadata reveal">
          ${metaItems.map(m => `
            <div class="epitaph-meta-item">
              <span class="epitaph-meta-label">${m.label}</span>
              <span class="epitaph-meta-value">${m.value}</span>
            </div>
          `).join('')}
        </div>

        <div class="section-divider reveal"><span class="section-divider-icon">◆</span></div>

        <div class="epitaph-zhi-text text-classical reveal">
          ${c.epitaph_zhi.split('\n\n').map(p => `<p>${p}</p>`).join('')}
        </div>
      </div>

      <div class="section-divider"><span class="section-divider-icon">◆</span></div>

      <div class="epitaph-ming content-narrow">
        <h2 class="text-gold-gradient reveal" style="text-align:center; font-size: var(--text-3xl); letter-spacing: 0.15em; margin-bottom: var(--space-10);">铭 曰</h2>

        <div class="ming-verse-container reveal">
          <div class="ming-verse">
            ${mingLines.map(line => `<div class="ming-line">${line}</div>`).join('')}
          </div>
        </div>

        <div class="epitaph-seal-area reveal">
          <div class="seal seal-large epitaph-final-seal">${c.given_name}</div>
        </div>
      </div>

      <div style="text-align:center; padding: var(--space-12) 0 var(--space-24);">
        <a href="#gallery" class="btn btn-primary">观看映画 →</a>
      </div>
    </section>`;
}

export function init() {
  const scrollCleanup = initScrollReveal();

  // Seal stamp animation
  const seal = document.querySelector('.epitaph-final-seal');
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
    if (sealObserver) sealObserver.disconnect();
  };
}
