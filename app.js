/* ==========================================================================
   Pega Edge Solutions — Shared Pure Vanilla JS
   Powers both index.html and course.html with zero external dependencies.
   ========================================================================== */

(function () {
  const CFG = window.PEGA_EDGE_CONFIG || {
    email: 'pegaedgesolutions@gmail.com',
    whatsappNumber: '916364209061',
    whatsappDisplay: '+91 63642 09061',
    formatNote: 'Online sessions · Batch details on enquiry',
    social: {
      linkedin: 'https://www.linkedin.com/',
      instagram: 'https://www.instagram.com/',
      youtube: 'https://www.youtube.com/'
    }
  };

  const COURSES = window.PEGA_COURSES || [];

  const ICONS = {
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><polyline points="7 9 10 12 7 15"/><line x1="12" y1="15" x2="17" y2="15"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    arrowRight: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>',
    clock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2.2 1.3"/></svg>',
    book: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h4a1.5 1.5 0 0 1 1.5 1.5v8a1.2 1.2 0 0 0-1.2-1.2H2.5z"/><path d="M13.5 3.5h-4A1.5 1.5 0 0 0 8 5v8a1.2 1.2 0 0 1 1.2-1.2h4.3z"/></svg>'
  };

  function buildWaUrl(text) {
    return `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function buildMailtoUrl(subject, body) {
    return `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderCourseCard(course) {
    const badgeClass = course.isLive ? 'course-badge course-badge--live' : 'course-badge';
    const iconSvg = ICONS[course.coverIcon] || ICONS.layers;
    const url = `course.html?id=${encodeURIComponent(course.id)}`;
    return `
      <article class="course-card" data-track="${escapeHtml(course.track)}">
        <a href="${url}" class="course-cover course-cover--${escapeHtml(course.coverTheme)}" aria-label="View details for ${escapeHtml(course.title)}">
          <span class="${badgeClass}">${escapeHtml(course.badge)}</span>
          <span class="cover-graphic">${iconSvg}</span>
          <span class="cover-tag">${escapeHtml(course.coverTag)}</span>
          <span class="cover-code">${escapeHtml(course.code)}</span>
        </a>
        <div class="course-card-body">
          <h3 class="course-card-title">
            <a href="${url}">${escapeHtml(course.title)}</a>
          </h3>
          <p class="course-card-desc">${escapeHtml(course.shortDesc)}</p>
          <div class="course-meta">
            <span class="meta-pill">${ICONS.book} ${course.modules.length} Modules</span>
            <span class="meta-pill">${ICONS.clock} Online Live</span>
          </div>
        </div>
        <div class="course-card-footer">
          <button type="button" class="card-enquire-link" data-open-enquire data-course="${escapeHtml(course.selectValue)}">Enquire now</button>
          <a href="${url}" class="card-cta-pill">View Details ${ICONS.arrowRight}</a>
        </div>
      </article>
    `;
  }

  /* ---------- Copyright Year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Bind Social Links from Single Config ---------- */
  document.querySelectorAll('[data-social]').forEach((a) => {
    const key = a.dataset.social;
    if (CFG.social && CFG.social[key]) {
      a.href = CFG.social[key];
    }
  });

  /* ---------- Mobile Nav Drawer ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  function closeMenu() {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    navLinks.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ---------- Back to Top ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const toggleTop = () => {
      backToTop.hidden = window.scrollY < 420;
    };
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Render Course Catalog Grid (index.html) ---------- */
  const courseGrid = document.getElementById('courseGrid');
  const courseCount = document.getElementById('courseCount');
  const toggleButtons = Array.from(document.querySelectorAll('.toggle-btn[data-track-filter]'));

  if (courseGrid && COURSES.length) {
    courseGrid.innerHTML = COURSES.map(renderCourseCard).join('');

    const cards = Array.from(courseGrid.querySelectorAll('.course-card'));
    const updateFilter = (track) => {
      let visible = 0;
      cards.forEach((card) => {
        const show = track === 'all' || card.dataset.track === track;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (courseCount) {
        courseCount.innerHTML = `Showing <strong>${visible}</strong> ${visible === 1 ? 'course' : 'courses'}`;
      }
      toggleButtons.forEach((btn) => {
        const active = btn.dataset.trackFilter === track;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    };

    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', () => updateFilter(btn.dataset.trackFilter));
    });

    updateFilter('all');
  }

  /* ---------- Hydrate Course Detail Page (course.html) ---------- */
  const detailRoot = document.getElementById('courseDetailRoot');
  if (detailRoot && COURSES.length) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const course = COURSES.find((c) => c.id === id) || COURSES[0];

    document.title = `${course.title} | Pega Edge Solutions`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', course.shortDesc);

    const setText = (sel, text) => {
      const el = document.getElementById(sel);
      if (el) el.textContent = text;
    };

    setText('detailBreadcrumb', course.title);
    setText('detailBadge', `${course.badge} · ${course.trackLabel}`);
    setText('detailTitle', course.title);
    setText('detailLead', course.shortDesc);
    setText('detailModulesChip', `${course.modules.length} Core Modules`);

    const heroEnquireBtn = document.getElementById('detailHeroEnquire');
    if (heroEnquireBtn) heroEnquireBtn.dataset.course = course.selectValue;

    const sidebarEnquireBtn = document.getElementById('detailSidebarEnquire');
    if (sidebarEnquireBtn) sidebarEnquireBtn.dataset.course = course.selectValue;

    const sidebarWa = document.getElementById('detailSidebarWa');
    if (sidebarWa) {
      sidebarWa.href = buildWaUrl(`Hi Pega Edge Solutions, I'd like detailed batch information about ${course.title}.`);
    }

    const sidebarCover = document.getElementById('detailSidebarCover');
    if (sidebarCover) {
      sidebarCover.className = `course-cover course-cover--${course.coverTheme}`;
      sidebarCover.innerHTML = `
        <span class="${course.isLive ? 'course-badge course-badge--live' : 'course-badge'}">${escapeHtml(course.badge)}</span>
        <span class="cover-graphic">${ICONS[course.coverIcon] || ICONS.layers}</span>
        <span class="cover-tag">${escapeHtml(course.coverTag)}</span>
        <span class="cover-code">${escapeHtml(course.code)}</span>
      `;
    }

    const overviewEl = document.getElementById('detailOverview');
    if (overviewEl) {
      overviewEl.innerHTML = course.overview.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    }

    const modulesEl = document.getElementById('detailModules');
    if (modulesEl) {
      modulesEl.innerHTML = course.modules
        .map(
          (m) => `
          <div class="module-card">
            <span class="module-num">${escapeHtml(m.num)}</span>
            <div>
              <h3>${escapeHtml(m.title)}</h3>
              <p>${escapeHtml(m.detail)}</p>
            </div>
          </div>
        `
        )
        .join('');
    }

    const highlightsEl = document.getElementById('detailHighlights');
    if (highlightsEl) {
      highlightsEl.innerHTML = course.highlights
        .map((h) => `<div class="highlight-item">${ICONS.check}<span>${escapeHtml(h)}</span></div>`)
        .join('');
    }

    const whoEl = document.getElementById('detailWho');
    if (whoEl) {
      whoEl.innerHTML = course.audience
        .map(
          (a) => `
          <div class="who-card">
            <h3>${escapeHtml(a.title)}</h3>
            <p>${escapeHtml(a.desc)}</p>
          </div>
        `
        )
        .join('');
    }

    const relatedEl = document.getElementById('relatedCoursesGrid');
    if (relatedEl) {
      const others = COURSES.filter((c) => c.id !== course.id).slice(0, 3);
      relatedEl.innerHTML = others.map(renderCourseCard).join('');
    }
  }

  /* ---------- Accessible Enquire Popup Modal ---------- */
  const pageShell = document.getElementById('pageShell');
  const modal = document.getElementById('enquireModal');
  const modalClose = document.getElementById('enquireModalClose');
  const modalCourseSelect = document.getElementById('m-course');
  let lastTrigger = null;

  function populateCourseOptions(selectEl) {
    if (!selectEl || !COURSES.length) return;
    const existing = selectEl.value;
    selectEl.innerHTML = [
      '<option value="">Select a course</option>',
      ...COURSES.map((c) => `<option value="${escapeHtml(c.selectValue)}">${escapeHtml(c.selectValue)}</option>`),
      '<option value="Other / Need guidance">Other / Need guidance</option>'
    ].join('');
    if (existing) selectEl.value = existing;
  }

  populateCourseOptions(document.getElementById('course'));
  populateCourseOptions(modalCourseSelect);

  function openEnquireModal(courseValue, triggerEl) {
    if (!modal) return;
    lastTrigger = triggerEl || document.activeElement;
    if (modalCourseSelect && courseValue) {
      modalCourseSelect.value = courseValue;
      modalCourseSelect.removeAttribute('aria-invalid');
      const err = document.getElementById('m-courseError');
      if (err) err.textContent = '';
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (pageShell) pageShell.setAttribute('inert', '');
    const firstInput = document.getElementById('m-name');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 40);
    } else if (modalClose) {
      modalClose.focus();
    }
  }

  function closeEnquireModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (pageShell) pageShell.removeAttribute('inert');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-enquire]');
    if (!trigger) return;
    e.preventDefault();
    openEnquireModal(trigger.dataset.course || '', trigger);
  });

  if (modalClose) modalClose.addEventListener('click', closeEnquireModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeEnquireModal();
    });

    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEnquireModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusable = Array.from(
          modal.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- Reusable Enquiry Form Handler (Bottom + Modal) ---------- */
  function attachEnquiryForm(formId, prefix) {
    const form = document.getElementById(formId);
    if (!form) return;

    const getField = (key) => document.getElementById(prefix ? `${prefix}-${key}` : key);
    const setErr = (key, msg) => {
      const input = getField(key);
      const err = document.getElementById(prefix ? `${prefix}-${key}Error` : `${key}Error`);
      if (err) err.textContent = msg;
      if (input) {
        if (msg) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
    };

    ['name', 'phone', 'email', 'course'].forEach((key) => {
      const el = getField(key);
      if (!el) return;
      el.addEventListener('input', () => setErr(key, ''));
      el.addEventListener('change', () => setErr(key, ''));
    });

    const validate = () => {
      const name = (getField('name')?.value || '').trim();
      const phone = (getField('phone')?.value || '').trim();
      const email = (getField('email')?.value || '').trim();
      const course = (getField('course')?.value || '').trim();
      const message = (getField('message')?.value || '').trim();

      let firstInvalid = null;

      if (!name) {
        setErr('name', 'Please enter your name.');
        firstInvalid = firstInvalid || getField('name');
      }
      if (!phone) {
        setErr('phone', 'Please enter your phone / WhatsApp number.');
        firstInvalid = firstInvalid || getField('phone');
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErr('email', 'Please enter a valid email address.');
        firstInvalid = firstInvalid || getField('email');
      }
      if (!course) {
        setErr('course', 'Please select a course.');
        firstInvalid = firstInvalid || getField('course');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return null;
      }

      return { name, phone, email, course, message };
    };

    const formatBody = (d) =>
      [
        "Hi Pega Edge Solutions! I'd like to enquire about training.",
        '',
        `Name: ${d.name}`,
        `Phone: ${d.phone}`,
        `Email: ${d.email || 'Not provided'}`,
        `Course: ${d.course}`,
        `Message: ${d.message || 'Not provided'}`
      ].join('\n');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validate();
      if (!data) return;
      window.open(buildWaUrl(formatBody(data)), '_blank', 'noopener');
      if (formId === 'modalEnquiryForm') closeEnquireModal();
    });

    const emailBtn = form.querySelector('[data-send-email]');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const data = validate();
        if (!data) return;
        window.location.href = buildMailtoUrl(`Course Enquiry: ${data.course}`, formatBody(data));
        if (formId === 'modalEnquiryForm') closeEnquireModal();
      });
    }
  }

  attachEnquiryForm('enquiryForm', '');
  attachEnquiryForm('modalEnquiryForm', 'm');
})();
