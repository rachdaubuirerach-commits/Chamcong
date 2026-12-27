/* 
   theme-newyear.js — Hiu ng Tt Dng Lch 2027
   Confetti giy màu + câu chào nm mi
    */
'use strict';

(function () {
  // i thành false nu bn KHÔNG mun confetti ri
  const ENABLE_CONFETTI = true;

  const CONFETTI_COLORS = ['#8B5CF6', '#EC4899', '#FCD34D', '#FFFFFF', '#A78BFA'];

  /*  CONFETTI  */
  function createConfetti() {
    if (!ENABLE_CONFETTI) return;
    if (document.querySelector('.ny-confetti-layer')) return;

    const layer = document.createElement('div');
    layer.className = 'ny-confetti-layer';
    layer.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;overflow:hidden;z-index:99;';

    // CSS animation
    if (!document.getElementById('ny-confetti-css')) {
      const style = document.createElement('style');
      style.id = 'ny-confetti-css';
      style.textContent = `
        @keyframes ny-fall {
          0%   { transform: translateY(-10vh) rotate(0deg) scale(0.8); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 0.7; }
          100% { transform: translateY(110vh) rotate(360deg) scale(1); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ny-confetti-piece { display: none !important; }
        }
      `;
      document.head.appendChild(style);
    }

    const count = window.innerWidth < 600 ? 30 : 50;

    for (let i = 0; i < count; i++) {
      const c = document.createElement('div');
      c.className = 'ny-confetti-piece';
      const sizeW = Math.random() * 6 + 4;
      const sizeH = Math.random() * 10 + 5;
      const isCircle = Math.random() > 0.5;

      c.style.cssText = `
        position: absolute;
        top: -20px;
        left: ${Math.random() * 100}vw;
        width: ${sizeW}px;
        height: ${sizeH}px;
        background: ${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]};
        border-radius: ${isCircle ? '50%' : '2px'};
        animation: ny-fall ${Math.random() * 3 + 4}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
        opacity: 0.85;
        will-change: transform;
      `;
      layer.appendChild(c);
    }
    document.body.appendChild(layer);
  }

  /*  GREETING  */
  function applyGreeting() {
    const label = document.querySelector('.hero-header .greeting-label');
    if (label) {
      label.textContent = 'Happy New Year 2027';
    }

    // m bo không có câu th Tt Nguyên án sót li
    const oldPoem = document.getElementById('tet-poem-line');
    if (oldPoem) oldPoem.remove();
  }

  /*  INIT  */
  function init() {
    applyGreeting();
    createConfetti();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 600));
  } else {
    setTimeout(init, 600);
  }
  window.addEventListener('load', init);

  // Re-apply khi chuyn tab
  let tries = 0;
  const interval = setInterval(() => {
    if (typeof window.switchPage === 'function' && !window.switchPage._nyWrapped) {
      const orig = window.switchPage;
      window.switchPage = function (p) {
        const r = orig.apply(this, arguments);
        setTimeout(init, 300);
        return r;
      };
      window.switchPage._nyWrapped = true;
      clearInterval(interval);
    }
    if (++tries > 40) clearInterval(interval);
  }, 200);
})();