/* =============================================================================
   YADNESH SAINDANE — PORTFOLIO INTERACTIVE SCRIPT
   ============================================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. SCROLL PROGRESS BAR
     --------------------------------------------------------------------- */
  function initScrollProgress() {
    const bar = document.getElementById('scrollBarFill');
    if (!bar) return;

    function onScroll() {
      const doc = document.documentElement;
      const scrolled = doc.scrollTop || document.body.scrollTop;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      bar.style.width = pct + '%';
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------------------------------------------------------------
     2. NAVIGATION, SCROLLSPY & MOBILE DRAWER
     --------------------------------------------------------------------- */
  function initNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-drawer a');

    if (sections.length && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
              });
            }
          });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    const toggleBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileMenu');

    if (toggleBtn && drawer) {
      function toggleMenu(forceState) {
        const isOpen = typeof forceState === 'boolean'
          ? forceState
          : !drawer.classList.contains('open');

        drawer.classList.toggle('open', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        drawer.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      }

      toggleBtn.addEventListener('click', () => toggleMenu());
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => toggleMenu(false));
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          toggleMenu(false);
          toggleBtn.focus();
        }
      });
    }
  }

  /* ---------------------------------------------------------------------
     3. CURSOR SPOTLIGHT ON CARDS
     --------------------------------------------------------------------- */
  function initSpotlightCards() {
    const cards = document.querySelectorAll('.spotlight-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ---------------------------------------------------------------------
     3b. SMOOTH SCROLL REVEAL
     --------------------------------------------------------------------- */
  function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll('.project-card, .lab-card, .timeline-item, .skill-category, .edu-card, .rec-item');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => {
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     4. PROJECT CATEGORY FILTERS
     --------------------------------------------------------------------- */
  function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('#projectsGrid .project-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        cards.forEach((card) => {
          const cats = (card.dataset.category || '').split(' ');
          const match = filter === 'all' || cats.includes(filter);
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     5. TOAST & COPY EMAIL
     --------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function initCopyEmail() {
    document.querySelectorAll('.copy-email-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.dataset.email || 'yadneshsaindane7@gmail.com';
        try {
          await navigator.clipboard.writeText(email);
          showToast('Copied ' + email + ' to clipboard');
        } catch {
          showToast('Email: ' + email);
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     6. CONTACT DESK (INQUIRY PILLS, FORMSPREE + MAILTO FALLBACK)
     --------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('formSubmitBtn');
    const btnLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
    const topicInput = document.getElementById('formTopic');
    const mailtoBtn = document.getElementById('mailtoFallbackBtn');

    document.querySelectorAll('.inquiry-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.inquiry-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        if (topicInput) topicInput.value = pill.dataset.topic || 'General Inquiry';
      });
    });

    if (mailtoBtn && form) {
      mailtoBtn.addEventListener('click', () => {
        const topic = topicInput ? topicInput.value : 'Portfolio Inquiry';
        const name = (form.name && form.name.value.trim()) || '';
        const subjectVal = (form.subject && form.subject.value.trim()) || topic;
        const msgVal = (form.message && form.message.value.trim()) || '';
        const body = `${msgVal}${name ? `\n\n— ${name}` : ''}`;
        const mailto = `mailto:yadneshsaindane7@gmail.com?subject=${encodeURIComponent(`[${topic}] ${subjectVal}`)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
      });
    }

    if (!form) return;

    function showStatus(message, kind) {
      if (!status) return;
      status.textContent = message;
      status.className = 'form-status ' + kind;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = (form.name && form.name.value) ? form.name.value.trim() : '';
      const email = (form.email && form.email.value) ? form.email.value.trim() : '';
      const message = (form.message && form.message.value) ? form.message.value.trim() : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name) {
        showStatus('Please enter your name.', 'error');
        form.name.focus();
        return;
      }
      if (!email || !emailRegex.test(email)) {
        showStatus('Please provide a valid email address.', 'error');
        form.email.focus();
        return;
      }
      if (!message || message.length < 6) {
        showStatus('Please enter a message (at least 6 characters).', 'error');
        form.message.focus();
        return;
      }

      const endpoint = form.getAttribute('action');
      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = 'Transmitting…';
      showStatus('Sending signal…', 'success');

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          showStatus(`Signal received, ${name.split(' ')[0]}! I'll get back to you soon.`, 'success');
          form.reset();
        } else {
          showStatus('Delivery unavailable right now — click "Email App" to send directly to yadneshsaindane7@gmail.com.', 'error');
        }
      } catch {
        showStatus('Network error — click "Email App" to send directly to yadneshsaindane7@gmail.com.', 'error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = 'Send a Signal';
      }
    });
  }

  /* ---------------------------------------------------------------------
     6b. INLINE AUDIO PLAYER (PEHLI BAAR)
     --------------------------------------------------------------------- */
  function initAudioPlayer() {
    const audio = document.getElementById('pehliBaarAudio');
    const playBtn = document.getElementById('audioPlayBtn');
    const progress = document.getElementById('audioProgress');
    const progressFill = document.getElementById('audioProgressFill');
    const timeEl = document.getElementById('audioTime');
    if (!audio || !playBtn || !progress || !progressFill || !timeEl) return;

    const iconPlay = playBtn.querySelector('.icon-play');
    const iconPause = playBtn.querySelector('.icon-pause');

    function fmt(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function syncIcons(playing) {
      if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
      if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
      playBtn.setAttribute('aria-label', playing ? 'Pause Pehli Baar' : 'Play Pehli Baar');
    }

    audio.addEventListener('loadedmetadata', () => {
      timeEl.textContent = `0:00 / ${fmt(audio.duration)}`;
    });

    audio.addEventListener('timeupdate', () => {
      const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      progressFill.style.width = `${pct}%`;
      progress.setAttribute('aria-valuenow', String(Math.round(pct)));
      timeEl.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    });

    audio.addEventListener('ended', () => {
      syncIcons(false);
      progressFill.style.width = '0%';
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => syncIcons(true)).catch(() => {});
      } else {
        audio.pause();
        syncIcons(false);
      }
    });

    progress.addEventListener('click', (e) => {
      if (!audio.duration) return;
      const rect = progress.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
    });
  }

  /* ---------------------------------------------------------------------
     7. FOOTER
     --------------------------------------------------------------------- */
  function initFooter() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const backToTop = document.getElementById('backToTopLink');
    if (backToTop) {
      backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNavigation();
    initSpotlightCards();
    initScrollReveal();
    initProjectFilters();
    initCopyEmail();
    initContactForm();
    initAudioPlayer();
    initFooter();
  });
})();
