/**
 * 浮光掠影 — Soul Dialogue View (精神永续)
 * Interactive chat with the digital life entity
 */
import { soulResponses } from '../data/soul-responses.js';
import { demoCharacter } from '../data/demo-character.js';
import { initScrollReveal } from '../utils/scroll-observer.js';

const c = demoCharacter;
const entityName = `${c.family_name}${c.given_name}`;

export function render() {
  const push = soulResponses.crossTemporalPush;
  const suggestions = soulResponses.responses.map(r =>
    `<button class="soul-chip" data-trigger="${r.trigger}">${r.question}</button>`
  ).join('');

  return `
    <section class="soul-view">
      <!-- Cross-temporal push notification -->
      <div class="soul-push glass-panel gold-border content-narrow reveal">
        <span class="soul-push-icon">🕰</span>
        <div class="soul-push-content">
          <p class="soul-push-title">${push.title}</p>
          <p class="soul-push-message">${push.message.split('\n')[0]}</p>
          <button class="btn btn-ghost soul-push-expand" id="push-expand">展开完整故事 ▾</button>
          <div class="soul-push-full" id="push-full" hidden>
            ${push.message.split('\n\n').map(p => `<p>${p}</p>`).join('')}
          </div>
        </div>
      </div>

      <!-- Portrait / Light Frame -->
      <div class="soul-portrait content-narrow">
        <div class="soul-frame">
          <div class="soul-frame-glow animate-breathing"></div>
          <div class="soul-frame-inner">
            <div class="soul-avatar">
              <div class="soul-avatar-silhouette">
                <div class="soul-avatar-head"></div>
                <div class="soul-avatar-body"></div>
              </div>
            </div>
          </div>
        </div>
        <h2 class="text-epitaph-large" style="margin-top: var(--space-6);">${entityName}</h2>
        <p class="text-muted">数字生命体 · 已激活</p>
        <div class="soul-status">
          <span class="soul-status-dot"></span>
          <span class="text-ui">基于 ${c.age_at_death} 年生命数据构建 · ${c.ancestral_home}</span>
        </div>
      </div>

      <!-- Chat Interface -->
      <div class="soul-chat content-narrow">
        <div class="soul-chat-messages" id="soul-messages">
          <!-- Messages are rendered here dynamically -->
        </div>

        <!-- Suggested questions -->
        <div class="soul-suggestions" id="soul-suggestions">
          <p class="text-ui" style="margin-bottom: var(--space-3);">你可以问他：</p>
          <div class="soul-suggestion-chips">
            ${suggestions}
          </div>
        </div>

        <!-- Input area -->
        <div class="soul-input-area glass-panel">
          <input type="text" id="soul-input" class="soul-input" placeholder="向长辈请教..." autocomplete="off" />
          <button id="soul-send" class="btn btn-primary soul-send-btn">问道</button>
        </div>
      </div>
    </section>`;
}

/** Create a chat message element */
function createMessage(text, type, name) {
  const div = document.createElement('div');
  div.className = `chat-bubble chat-bubble--${type}`;
  if (name) {
    div.innerHTML = `<div class="chat-bubble-name">${name}</div>`;
  }
  // Handle multi-paragraph text
  const paragraphs = text.split('\n\n').filter(p => p.trim());
  paragraphs.forEach(p => {
    const pEl = document.createElement('p');
    pEl.textContent = p.trim();
    pEl.style.marginBottom = paragraphs.length > 1 ? 'var(--space-3)' : '0';
    div.appendChild(pEl);
  });
  return div;
}

/** Create typing indicator */
function createTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'chat-bubble chat-bubble--entity typing-bubble';
  div.innerHTML = `
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  return div;
}

/** Scroll chat to bottom */
function scrollToBottom(container) {
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

export function init() {
  const scrollCleanup = initScrollReveal();
  const messagesContainer = document.getElementById('soul-messages');
  const input = document.getElementById('soul-input');
  const sendBtn = document.getElementById('soul-send');
  const chips = document.querySelectorAll('.soul-chip');
  const pushExpand = document.getElementById('push-expand');
  const pushFull = document.getElementById('push-full');
  const timeouts = [];

  if (!messagesContainer) return () => {};

  // --- Show greeting with delay ---
  const greetingTimeout = setTimeout(() => {
    const typing = createTypingIndicator();
    messagesContainer.appendChild(typing);
    scrollToBottom(messagesContainer);

    const greetTimeout = setTimeout(() => {
      typing.remove();
      const msg = createMessage(soulResponses.greeting, 'entity', entityName);
      messagesContainer.appendChild(msg);
      scrollToBottom(messagesContainer);
    }, 1500);
    timeouts.push(greetTimeout);
  }, 800);
  timeouts.push(greetingTimeout);

  // --- Handle sending a message ---
  function handleSend(questionText, triggerKey) {
    if (!questionText.trim()) return;

    // Show user message
    const userMsg = createMessage(questionText, 'user');
    messagesContainer.appendChild(userMsg);
    scrollToBottom(messagesContainer);

    // Clear input
    if (input) input.value = '';

    // Find matching response
    let response = null;
    if (triggerKey) {
      const match = soulResponses.responses.find(r => r.trigger === triggerKey);
      if (match) response = match.response;
    }
    if (!response) {
      // Fuzzy match by checking if input contains any trigger keyword
      const match = soulResponses.responses.find(r =>
        questionText.includes(r.trigger) || r.question.includes(questionText.slice(0, 4))
      );
      response = match
        ? match.response
        : `嗯……这个问题我要想想。\n\n你说的这个事，让我想起一句话——"世事洞明皆学问，人情练达即文章。"不管什么事，多看、多想、多经历，慢慢就明白了。\n\n不着急。茶还热着呢，慢慢聊。`;
    }

    // Show typing indicator then response
    const typing = createTypingIndicator();
    messagesContainer.appendChild(typing);
    scrollToBottom(messagesContainer);

    const responseTimeout = setTimeout(() => {
      typing.remove();
      const entityMsg = createMessage(response, 'entity', entityName);
      messagesContainer.appendChild(entityMsg);
      scrollToBottom(messagesContainer);
    }, 1200 + Math.random() * 1000);
    timeouts.push(responseTimeout);
  }

  // --- Input handlers ---
  const handleKeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input.value);
    }
  };
  const handleSendClick = () => handleSend(input.value);

  if (input) input.addEventListener('keydown', handleKeydown);
  if (sendBtn) sendBtn.addEventListener('click', handleSendClick);

  // --- Chip handlers ---
  const handleChipClick = (e) => {
    const chip = e.currentTarget;
    const trigger = chip.dataset.trigger;
    const match = soulResponses.responses.find(r => r.trigger === trigger);
    if (match) {
      handleSend(match.question, trigger);
      // Disable used chip
      chip.disabled = true;
      chip.style.opacity = '0.4';
    }
  };
  chips.forEach(chip => chip.addEventListener('click', handleChipClick));

  // --- Push expand ---
  const handlePushExpand = () => {
    if (pushFull) {
      const hidden = pushFull.hidden;
      pushFull.hidden = !hidden;
      pushExpand.textContent = hidden ? '收起故事 ▴' : '展开完整故事 ▾';
    }
  };
  if (pushExpand) pushExpand.addEventListener('click', handlePushExpand);

  // --- Cleanup ---
  return () => {
    scrollCleanup();
    timeouts.forEach(t => clearTimeout(t));
    if (input) input.removeEventListener('keydown', handleKeydown);
    if (sendBtn) sendBtn.removeEventListener('click', handleSendClick);
    chips.forEach(chip => chip.removeEventListener('click', handleChipClick));
    if (pushExpand) pushExpand.removeEventListener('click', handlePushExpand);
  };
}
