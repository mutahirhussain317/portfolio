/* ============================================================
   script.js — Mutahir Hussain Portfolio
   ============================================================ */

(function () {
  'use strict';

  /* ── Progress Bar ─────────────────────────────────────── */
  const progressBar = document.getElementById('progress-bar');
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const val = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = val + '%';
  }

  /* ── Navbar scroll state ──────────────────────────────── */
  const navbar = document.getElementById('navbar');
  function updateNavbar() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }

  /* ── Active nav link ──────────────────────────────────── */
  const navLinks = document.querySelectorAll('.nav-links a[data-section]');
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.dataset.section === current);
    });
  }

  window.addEventListener('scroll', () => {
    updateProgress();
    updateNavbar();
    updateActiveLink();
  }, { passive: true });

  /* ── Mobile nav toggle ────────────────────────────────── */
  const toggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (toggle && navMenu) {
    toggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    // close on link click
    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
      });
    });
  }

  /* ── Accordion ────────────────────────────────────────── */
  document.querySelectorAll('.acc-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.acc-item');
      const body = item.querySelector('.acc-body');
      const inner = item.querySelector('.acc-body-inner');
      const isOpen = item.classList.contains('open');

      // close all others
      document.querySelectorAll('.acc-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.acc-body').style.maxHeight = '0';
        }
      });

      item.classList.toggle('open', !isOpen);
      body.style.maxHeight = isOpen ? '0' : inner.scrollHeight + 'px';
    });
  });

  /* ── Tabs ─────────────────────────────────────────────── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      const wrapper = btn.closest('.tabs-wrapper');
      wrapper.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      wrapper.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      wrapper.querySelector('.tab-panel[data-tab="' + target + '"]').classList.add('active');
    });
  });

  /* ── Collapsibles ─────────────────────────────────────── */
  document.querySelectorAll('.collapsible-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.collapsible-item');
      const content = item.querySelector('.collapsible-content');
      const inner = item.querySelector('.collapsible-inner');
      const isOpen = trigger.classList.contains('open');

      trigger.classList.toggle('open', !isOpen);
      content.style.maxHeight = isOpen ? '0' : inner.scrollHeight + 'px';
    });
  });

  /* ── Scroll-reveal (Intersection Observer) ────────────── */
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => observer.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  /* ── Smooth scroll for anchor links ──────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-h')) || 64;
        const top = target.getBoundingClientRect().top + window.scrollY - offset - 8;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Initial calls ────────────────────────────────────── */
  updateNavbar();
  updateActiveLink();
  updateProgress();

})();
