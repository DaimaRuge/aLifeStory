/**
 * 浮光掠影 — Timeline View (动态数字年谱)
 * Interactive chronological timeline with classical age notation
 */
import { timelineEvents } from '../data/timeline-events.js';
import { initScrollReveal } from '../utils/scroll-observer.js';

/** Convert numeric age to classical Chinese notation */
function ageToClassical(age) {
  if (age === 0) return '元岁';
  const digits = ['零','一','二','三','四','五','六','七','八','九'];
  const tens = ['','十','二十','三十','四十','五十','六十','七十','八十','九十'];
  if (age < 10) return digits[age] + '岁';
  const t = Math.floor(age / 10);
  const u = age % 10;
  if (u === 0) return tens[t] + '岁';
  return tens[t] + '有' + digits[u] + '岁';
}

/** Calculate 干支 year */
function ganzhiYear(year) {
  const stems = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  const branches = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  const idx = year - 4;
  return stems[((idx % 10) + 10) % 10] + branches[((idx % 12) + 12) % 12] + '年';
}

/** Event type → node color class */
function typeClass(type) {
  const map = {
    birth: 'node-gold', milestone: 'node-gold', achievement: 'node-jade',
    crisis: 'node-cinnabar', loss: 'node-cinnabar', transition: 'node-default'
  };
  return map[type] || 'node-default';
}

/** Event type → Chinese label */
function typeLabel(type) {
  const map = {
    birth: '诞生', milestone: '里程碑', achievement: '成就',
    crisis: '危机', loss: '离别', transition: '转折'
  };
  return map[type] || '';
}

/** Define eras for navigation */
const eras = [
  { id: 'youth', label: '少年', yearRange: [1948, 1965] },
  { id: 'zhiqing', label: '知青', yearRange: [1966, 1977] },
  { id: 'study', label: '求学', yearRange: [1978, 1982] },
  { id: 'engineer', label: '工程师', yearRange: [1982, 1992] },
  { id: 'merchant', label: '商海', yearRange: [1992, 2012] },
  { id: 'scholar', label: '归隐', yearRange: [2012, 2024] },
];

export function render() {
  const eventsHTML = timelineEvents.map((e, i) => {
    const classicalAge = e.age_classical || ageToClassical(e.age);
    const ganzhi = ganzhiYear(e.year);
    const side = i % 2 === 0 ? '' : 'timeline-item--right';

    return `
      <div class="timeline-item ${side} reveal" data-year="${e.year}" data-type="${e.type}">
        <div class="timeline-item-left">
          <span class="timeline-age">行年${classicalAge}</span>
          <span class="timeline-year">${e.year}</span>
          <span class="timeline-ganzhi">${ganzhi}</span>
        </div>
        <div class="timeline-item-center">
          <div class="timeline-node ${typeClass(e.type)}" data-tooltip="${typeLabel(e.type)}"></div>
        </div>
        <div class="timeline-item-right-content">
          <div class="timeline-event-card glass-panel">
            <div class="timeline-event-header">
              <h3 class="timeline-event-title">${e.title}</h3>
              ${e.era_context ? `<span class="timeline-era-tag">${e.era_context}</span>` : ''}
            </div>
            <p class="timeline-event-desc">${e.description}</p>
            <div class="timeline-event-meta">
              <span class="timeline-location">📍 ${e.location}</span>
              ${e.month ? `<span class="timeline-month">${e.month}</span>` : ''}
              ${e.has_photo ? '<span class="timeline-photo-badge">📷</span>' : ''}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');

  const eraNavHTML = eras.map(era => `
    <button class="era-btn" data-era="${era.id}" data-start="${era.yearRange[0]}" data-end="${era.yearRange[1]}">
      ${era.label}
    </button>
  `).join('');

  return `
    <section class="timeline-view">
      <header class="timeline-header content-narrow">
        <h1 class="text-epitaph-large">林远山 · 行年录</h1>
        <p class="text-muted">公元一九四八年至二〇二四年 · 安徽桐城人</p>
        <p class="text-ui" style="margin-top: var(--space-2);">谱以纪年，左记行年，右叙事迹</p>
      </header>

      <nav class="timeline-eras content-container" aria-label="时代导航">
        ${eraNavHTML}
      </nav>

      <div class="timeline-body content-container">
        <div class="timeline-line-bg" aria-hidden="true"></div>
        ${eventsHTML}
      </div>

      <footer class="timeline-footer content-narrow">
        <div class="section-divider"><span class="section-divider-icon">◆</span></div>
        <p class="text-muted" style="text-align:center;">
          行年七十有六 · 一生行迹凡十八件大事 · 跨越七个时代
        </p>
        <div style="text-align:center; margin-top: var(--space-6);">
          <a href="#biography" class="btn btn-primary">阅读列传 →</a>
        </div>
      </footer>
    </section>`;
}

export function init() {
  const scrollCleanup = initScrollReveal();

  // Era navigation
  const eraButtons = document.querySelectorAll('.era-btn');
  const handleEraClick = (e) => {
    const btn = e.currentTarget;
    const start = parseInt(btn.dataset.start);
    const end = parseInt(btn.dataset.end);

    // Highlight active era
    eraButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Scroll to first event in range
    const target = document.querySelector(`.timeline-item[data-year="${start}"]`) ||
                   document.querySelector(`.timeline-item`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  eraButtons.forEach(btn => btn.addEventListener('click', handleEraClick));

  return () => {
    scrollCleanup();
    eraButtons.forEach(btn => btn.removeEventListener('click', handleEraClick));
  };
}
