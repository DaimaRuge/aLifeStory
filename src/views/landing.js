/**
 * 浮光掠影 — Landing Page View
 * Cinematic entry experience with hero, mission, paradigms, and demo intro
 */
import { typewriter, inkReveal } from '../utils/text-effects.js';
import { initScrollReveal } from '../utils/scroll-observer.js';

export function render() {
  return `
    <section class="landing">

      <!-- Hero: full viewport cinematic entry -->
      <div class="landing-hero">
        <div class="landing-hero-inner">
          <!-- Decorative mist layers -->
          <div class="landing-mist landing-mist--left" aria-hidden="true"></div>
          <div class="landing-mist landing-mist--right" aria-hidden="true"></div>

          <!-- Centered title with ink-spread animation -->
          <h1 class="text-epitaph-hero landing-title animate-ink-spread">浮光掠影</h1>

          <!-- Typewriter subtitle -->
          <p class="landing-subtitle" id="landing-subtitle" aria-label="记录、纪念、拜祭生命的遗迹"></p>

          <!-- Tagline -->
          <p class="landing-tagline reveal">捕捉浮光碎影，重构数字灵魂</p>

          <!-- Decorative seal -->
          <div class="landing-seal reveal" aria-hidden="true">
            <div class="seal">永记</div>
          </div>

          <!-- Scroll indicator -->
          <div class="landing-scroll-hint" aria-label="向下滚动">
            <span class="landing-scroll-text">向下探索</span>
            <span class="landing-scroll-arrow">▾</span>
          </div>
        </div>
      </div>

      <!-- Mission section -->
      <div class="landing-mission content-narrow">
        <div class="section-divider reveal"><span class="section-divider-icon">◆</span></div>
        <h2 class="text-epitaph-large reveal">何为浮光掠影？</h2>
        <p class="text-classical reveal">
          人生如白驹过隙，浮光掠影间，多少悲欢离合、壮志豪情，皆随风散去，不留痕迹。然而每一段生命，皆有其不可替代之意义——那些曾经的热泪与欢笑、挣扎与突破、爱恋与离别，构成了一个人独一无二的精神图谱。
        </p>
        <p class="text-classical reveal">
          「浮光掠影」，取意于光影流转、岁月如梭。吾辈以现代数字技术为骨，以中华古典文史传统为魂，试图为每一个平凡而伟大的生命，铸造一座永恒的数字丰碑——让生命可沉淀，精神可对话，文明可传承。
        </p>
      </div>

      <!-- Three Paradigms showcase -->
      <div class="landing-paradigms content-container">
        <div class="section-divider reveal"><span class="section-divider-icon">◆</span></div>
        <h2 class="text-epitaph-large reveal">三范式 · 数字灵魂重构</h2>
        <p class="text-muted reveal" style="text-align:center; margin-bottom: var(--space-10);">
          以三种古典中国文史体裁，重新定义数字生命记录
        </p>
        <div class="paradigm-cards stagger-children">
          <!-- 年谱 — Chronological Annals -->
          <div class="paradigm-card card reveal-scale">
            <div class="paradigm-icon">📜</div>
            <h3 class="paradigm-title">年谱 · 行年录</h3>
            <p class="paradigm-subtitle text-gold">Chronological Annals</p>
            <p class="paradigm-desc">
              以编年之法，铺陈一生行迹。每一个年份，一个节点，一段记忆。从呱呱坠地到最后的远行，时间之河在此凝固成一条可回溯的光带。
            </p>
            <div class="paradigm-tags">
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>时间线</span>
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>里程碑</span>
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>干支纪年</span>
            </div>
          </div>

          <!-- 列传 — Biographical Narrative -->
          <div class="paradigm-card card reveal-scale">
            <div class="paradigm-icon">📖</div>
            <h3 class="paradigm-title">列传 · 人物志</h3>
            <p class="paradigm-subtitle text-gold">Biographical Narrative</p>
            <p class="paradigm-desc">
              效司马迁《史记》列传之法，以叙事笔法重构人物一生。非流水账式的罗列，而是有取舍、有详略、有起承转合的生命叙事。
            </p>
            <div class="paradigm-tags">
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>叙事</span>
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>人物关系</span>
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>品德评价</span>
            </div>
          </div>

          <!-- 墓志铭 — Memorial Epitaph -->
          <div class="paradigm-card card reveal-scale">
            <div class="paradigm-icon">🏛️</div>
            <h3 class="paradigm-title">墓志铭 · 永恒之碑</h3>
            <p class="paradigm-subtitle text-gold">Memorial Epitaph</p>
            <p class="paradigm-desc">
              铭者，志不朽也。以精炼之文字，镌刻一生之精华。如古人之碑铭，以最简约而隽永的方式，道尽一个灵魂的重量与光辉。
            </p>
            <div class="paradigm-tags">
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>铭文</span>
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>篆刻</span>
              <span class="virtue-tag"><span class="virtue-tag-icon"></span>灵魂对话</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Demo character intro -->
      <div class="landing-demo content-narrow">
        <div class="section-divider reveal"><span class="section-divider-icon">◆</span></div>
        <h2 class="text-epitaph-large reveal">且听一段故事</h2>
        <div class="landing-demo-card glass-panel gold-border reveal">
          <div class="landing-demo-header">
            <div class="seal landing-demo-seal">林</div>
            <div class="landing-demo-info">
              <h3>林远山</h3>
              <p class="text-muted">公元一九四八年至二〇二四年 · 安徽桐城</p>
            </div>
          </div>
          <p class="text-classical">
            林远山，安徽桐城人也。生于书香门第，长于风雨飘摇之世。少年聪慧，遭逢乱世而不坠青云之志；下乡务农十年，坚持自学不辍。及恢复高考，一举登科，入中国科学技术大学，终成材料科学之俊才。后投身航天事业，攻克国之重器；复下海经商，创建实业。晚年归隐故里，著书立说，至死不渝。其一生，可谓"风雨七十载，初心如磐石"。
          </p>
          <div class="landing-demo-cta">
            <a href="#timeline" class="btn btn-primary">开启修史之旅</a>
            <a href="#biography" class="btn btn-secondary">阅读列传</a>
          </div>
        </div>
      </div>

      <!-- Footer space -->
      <div class="landing-footer">
        <p class="text-muted">「浮光掠影」— 记录、纪念、拜祭生命的遗迹</p>
      </div>

    </section>
  `;
}

export function init() {
  // Typewriter effect on subtitle
  const subtitleEl = document.getElementById('landing-subtitle');
  let typewriterCleanup = null;

  if (subtitleEl) {
    const fullText = '记录、纪念、拜祭生命的遗迹';
    // Add cursor class while typing
    subtitleEl.classList.add('typing-cursor');

    const timeoutId = setTimeout(() => {
      typewriter(subtitleEl, fullText, 80).then(() => {
        // Remove cursor after typing completes
        subtitleEl.classList.remove('typing-cursor');
      });
    }, 1200); // Delay to let ink-spread title appear first

    typewriterCleanup = () => clearTimeout(timeoutId);
  }

  // Scroll reveal for all sections
  const scrollCleanup = initScrollReveal();

  // Smooth scroll for scroll-hint click
  const scrollHint = document.querySelector('.landing-scroll-hint');
  const onScrollHintClick = () => {
    const mission = document.querySelector('.landing-mission');
    if (mission) {
      mission.scrollIntoView({ behavior: 'smooth' });
    }
  };
  if (scrollHint) {
    scrollHint.addEventListener('click', onScrollHintClick);
  }

  // Return cleanup
  return () => {
    if (typewriterCleanup) typewriterCleanup();
    if (scrollCleanup) scrollCleanup();
    if (scrollHint) {
      scrollHint.removeEventListener('click', onScrollHintClick);
    }
  };
}
