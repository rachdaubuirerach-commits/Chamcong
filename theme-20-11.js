'use strict';

/**
 * theme-noel.js — Giáng Sinh lung linh 🎄✨
 * - Tuyết rơi toàn màn hình
 * - Sao vàng lấp lánh
 * - Đèn LED chớp tắt trên header
 * - Chuông lắc lư cạnh lời chào
 * - Confetti chào mừng
 */

(function () {
  const DECORATED_FLAG = 'noelDecorated';

  /* ────────── 1. Lời chào Giáng Sinh có chuông ────────── */
  function changeGreeting() {
    const heroLabel = document.querySelector('.hero-header .greeting-label');
    if (!heroLabel) return;
    if (heroLabel.dataset.noelChanged) return;
    heroLabel.dataset.noelChanged = '1';

    heroLabel.classList.add('noel-greeting');
    heroLabel.innerHTML =
      '<span class="noel-bell">🔔</span>' +
      '<span>Chúc Mừng Giáng Sinh</span>' +
      '<span class="noel-bell noel-bell-2">🔔</span>';
  }

  /* ────────── 2. Tuyết rơi ────────── */
  function createSnowLayer() {
    if (document.querySelector('.noel-snow-layer')) return;
    const layer = document.createElement('div');
    layer.className = 'noel-snow-layer';
    layer.setAttribute('aria-hidden', 'true');

    const count = window.innerWidth < 600 ? 35 : 65;
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('div');
      flake.className = 'noel-snowflake';
      const size = 2 + Math.random() * 5;
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = Math.random() * 100 + '%';
      flake.style.animationDuration = (8 + Math.random() * 14) + 's';
      flake.style.animationDelay = (Math.random() * 12) + 's';
      flake.style.opacity = (0.35 + Math.random() * 0.6).toFixed(2);
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  }

  /* ────────── 3. Sao vàng lấp lánh ────────── */
  function createStarLayer() {
    if (document.querySelector('.noel-star-layer')) return;
    const layer = document.createElement('div');
    layer.className = 'noel-star-layer';
    layer.setAttribute('aria-hidden', 'true');

    const glyphs = ['✦', '✧', '★', '✶', '❋'];
    const count = window.innerWidth < 600 ? 12 : 20;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      star.className = 'noel-star';
      star.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.fontSize = (8 + Math.random() * 12) + 'px';
      star.style.animationDuration = (1.8 + Math.random() * 2.5) + 's';
      star.style.animationDelay = (Math.random() * 3) + 's';
      layer.appendChild(star);
    }
    document.body.appendChild(layer);
  }

  /* ────────── 4. Đèn LED trên header ────────── */
  function addLightsStrip() {
    document.querySelectorAll('.hero-header, .page-header').forEach((header) => {
      if (header.querySelector('.noel-lights-strip')) return;
      if (getComputedStyle(header).position === 'static') {
        header.style.position = 'relative';
      }
      const strip = document.createElement('div');
      strip.className = 'noel-lights-strip';
      strip.setAttribute('aria-hidden', 'true');

      const colors = ['#FFD700', '#EF4444', '#22C55E', '#3B82F6', '#EC4899', '#F59E0B'];
      const width = header.offsetWidth || window.innerWidth;
      const count = Math.min(40, Math.max(10, Math.floor(width / 22)));

      for (let i = 0; i < count; i++) {
        const c = colors[i % colors.length];
        const bulb = document.createElement('div');
        bulb.className = 'noel-bulb';
        bulb.style.background = c;
        bulb.style.color = c; // cho box-shadow dùng currentColor
        bulb.style.left = ((i + 0.5) / count * 100) + '%';
        bulb.style.animationDelay = (i * 0.15) + 's';
        strip.appendChild(bulb);
      }
      header.appendChild(strip);
    });
  }

  /* ────────── 5. Confetti chào mừng ────────── */
  function fireConfetti() {
    const emojis = ['🎄', '🎁', '⭐', '🔔', '❄️', '🎅', '✨', '🦌'];
    const count = window.innerWidth < 600 ? 14 : 22;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'noel-confetti';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = (15 + Math.random() * 70) + '%';
      el.style.top = '10%';
      el.style.fontSize = (14 + Math.random() * 16) + 'px';
      el.style.animationDelay = (Math.random() * 0.4) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }
  }

  /* ────────── Tổng hợp decorate ────────── */
  let hasFired = false;
  function decorate(triggerConfetti) {
    changeGreeting();
    addLightsStrip();

    if (triggerConfetti && !hasFired) {
      hasFired = true;
      fireConfetti();
    }
  }

  function fullDecorate(triggerConfetti) {
    createSnowLayer();
    createStarLayer();
    decorate(triggerConfetti);
  }

  /* ────────── Boot ────────── */
  function boot() {
    fullDecorate(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 600));
  } else {
    setTimeout(boot, 600);
  }
  window.addEventListener('load', () => setTimeout(boot, 1000));

  /* ────────── Wrap switchPage để re-inject khi điều hướng ────────── */
  let tries = 0;
  const interval = setInterval(() => {
    if (typeof window.switchPage === 'function' && !window.switchPage._noelWrapped) {
      const orig = window.switchPage;
      window.switchPage = function (p) {
        const r = orig.apply(this, arguments);
        // Đảm bảo lớp tuyết + sao vẫn còn, và header được gắn đèn
        setTimeout(() => fullDecorate(false), 300);
        return r;
      };
      window.switchPage._noelWrapped = true;
      clearInterval(interval);
    }
    if (++tries > 40) clearInterval(interval);
  }, 200);
})();