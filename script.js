/* ============================================================
   ARTE BEAUTÉ — script.js
   Light, dependency-free JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Intersection Observer: Fade-in ---------- */
  const fadeTargets = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target); // 一度表示したら監視解除
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  fadeTargets.forEach((el) => fadeObserver.observe(el));


  /* ---------- Header: スクロールで背景追加 ---------- */
  const header = document.getElementById('header');

  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });


  /* ---------- ハンバーガーメニュー ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const nav     = document.getElementById('nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuBtn.classList.toggle('is-open', isOpen);
      menuBtn.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
      // メニューが開いているときはスクロール無効
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // メニューリンクをクリックで閉じる
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuBtn.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }


  /* ---------- スムーズスクロール（ヘッダー高さを考慮） ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ---------- CTA ボタンのパルスアニメーション ---------- */
  // ガラスボタンにホバー時のさざ波エフェクト
  document.querySelectorAll('.btn--glass').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'all .35s cubic-bezier(.25,.46,.45,.94)';
    });
  });


  /* ---------- Menu カード: 視差ホバー ---------- */
  const menuCards = document.querySelectorAll('.menu__card');

  menuCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = e.clientX - rect.left;
      const y     = e.clientY - rect.top;
      const cx    = rect.width  / 2;
      const cy    = rect.height / 2;
      const rotX  = ((y - cy) / cy) * -4;   // 最大 4deg
      const rotY  = ((x - cx) / cx) *  4;

      card.style.transform = `translateY(-10px) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* ---------- ヒーロー初期アニメーション ---------- */
  // ページ読み込み時、ヒーロー内の .fade-in を遅延表示
  window.addEventListener('DOMContentLoaded', () => {
    const heroFades = document.querySelectorAll('.hero .fade-in');
    heroFades.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('is-visible');
      }, 200 + i * 180);
    });
  });

})();
