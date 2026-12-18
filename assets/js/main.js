import {
  INTERNSHIP_TRACKS,
  SOFTWARE_SOLUTIONS,
  TECH_SUPPORT_CATEGORIES,
  SAMPLE_CERTIFICATES,
  FAQS,
  OFFICE_GALLERY
} from './data.js';
import { initSiteNavigation } from './nav.js';

// 1. Progressive enhancement polyfills (conditional only)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, dialog)) dialog.close();
    });
  }
}

// 2. Dialog Helpers (Native showModal + returnValue cleanup)
function initDialogs() {
  for (const dialog of document.querySelectorAll('dialog:not(.Drawer)')) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  }
}

function openApplyDialog(preselectedTrackTitle = '', preselectedDuration = '') {
  const dialog = document.getElementById('apply-dialog');
  const trackSelect = document.getElementById('app-track');
  const durationSelect = document.getElementById('app-duration');
  const statusEl = document.getElementById('apply-status');
  if (!dialog || !trackSelect) return;

  if (preselectedTrackTitle) {
    for (const opt of trackSelect.options) {
      if (opt.value === preselectedTrackTitle || opt.textContent.includes(preselectedTrackTitle)) {
        trackSelect.value = opt.value;
        break;
      }
    }
  }
  if (preselectedDuration && durationSelect) {
    for (const opt of durationSelect.options) {
      if (opt.value === preselectedDuration) {
        durationSelect.value = opt.value;
        break;
      }
    }
  }
  if (statusEl) {
    statusEl.className = '';
    statusEl.textContent = '';
  }
  dialog.showModal();
}

function openSyllabusDialog(trackId) {
  const track = INTERNSHIP_TRACKS.find((t) => t.id === trackId);
  const dialog = document.getElementById('syllabus-dialog');
  const titleEl = document.getElementById('syllabus-dialog-title');
  const bodyEl = document.getElementById('syllabus-dialog-body');
  if (!track || !dialog || !titleEl || !bodyEl) return;

  titleEl.textContent = track.title;
  bodyEl.innerHTML = `
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-block-end: 1rem;">
      <span class="badge badge--indigo">${track.categoryLabel}</span>
      <span class="badge badge--emerald">${track.duration}</span>
      <span class="badge badge--amber">${track.eligibility}</span>
    </div>
    <p style="font-size: var(--text-sm); color: var(--ink-secondary); margin-block-end: 1rem;">${track.summary}</p>
    <p style="font-size: var(--text-sm); font-weight: 700; margin-block-end: 0.65rem;">Weekly Remote Roadmap &amp; Deliverables</p>
    <ol style="display: grid; gap: 0.6rem; list-style: none; margin-block-end: 1.25rem;">
      ${track.syllabus
        .map(
          (item) => `
          <li style="padding: 0.7rem 0.9rem; border-radius: var(--radius-sm); background: var(--bg-subtle); border: 1px solid var(--border-subtle); font-size: var(--text-sm);">
            <strong style="color: var(--brand-primary);">${item.week}:</strong> ${item.topic}
          </li>`
        )
        .join('')}
    </ol>
    <div style="padding: 0.85rem 1rem; border-radius: var(--radius-sm); background: var(--bg-emerald-soft); border: 1px solid #a7f3d0; font-size: var(--text-sm); margin-block-end: 1.25rem;">
      <strong>Outcome:</strong> ${track.outcome}
    </div>
    <div style="display: flex; justify-content: flex-end; gap: 0.65rem;">
      <button type="button" class="btn btn--primary" id="syllabus-apply-cta">Apply for This Track</button>
    </div>
  `;

  document.getElementById('syllabus-apply-cta')?.addEventListener('click', () => {
    dialog.close();
    openApplyDialog(track.title);
  });

  dialog.showModal();
}

// 4. Hero Track Finder
function initTrackFinder() {
  const branchEl = document.getElementById('finder-branch');
  const yearEl = document.getElementById('finder-year');
  const durationEl = document.getElementById('finder-duration');
  const goalEl = document.getElementById('finder-goal');
  const trackNameEl = document.getElementById('finder-track-name');
  const trackMetaEl = document.getElementById('finder-track-meta');
  const applyBtn = document.getElementById('finder-apply-btn');
  const syllabusBtn = document.getElementById('finder-syllabus-btn');

  if (!branchEl || !goalEl || !trackNameEl) return;

  let currentTrack = INTERNSHIP_TRACKS[0];

  const computeRecommendation = () => {
    const branch = branchEl.value;
    const goal = goalEl.value;
    const duration = durationEl.value;
    const year = yearEl.value;

    let targetId = 'fullstack-mern';
    if (goal === 'placement' || (year === '4' && goal === 'web')) {
      targetId = goal === 'placement' ? 'dsa-placement' : 'fullstack-mern';
    } else if (goal === 'ai' || branch === 'ai') {
      targetId = duration === '4 Weeks' ? 'data-analytics' : 'ai-ml-python';
    } else if (goal === 'infra') {
      targetId = 'cloud-cyber';
    } else if (goal === 'iot' || branch === 'ece' || branch === 'mech') {
      targetId = goal === 'web' ? 'fullstack-mern' : 'iot-embedded';
    } else if (year === '3' && branch === 'cse' && goal === 'web') {
      targetId = 'fullstack-mern';
    }

    currentTrack = INTERNSHIP_TRACKS.find((t) => t.id === targetId) || INTERNSHIP_TRACKS[0];
    trackNameEl.textContent = currentTrack.title;
    trackMetaEl.textContent = `${duration} • 100% Remote • ${currentTrack.outcome}`;
  };

  [branchEl, yearEl, durationEl, goalEl].forEach((el) => el.addEventListener('change', computeRecommendation));
  computeRecommendation();

  applyBtn?.addEventListener('click', () => {
    openApplyDialog(currentTrack.title, durationEl.value);
  });

  syllabusBtn?.addEventListener('click', () => {
    openSyllabusDialog(currentTrack.id);
  });
}

// 5. Render & Filter Internship Catalog
function initCatalog() {
  const grid = document.getElementById('tracks-grid');
  const tablist = document.getElementById('track-tablist');
  const tabs = Array.from(tablist?.querySelectorAll('[role="tab"]') || []);
  const searchInput = document.getElementById('track-search');
  const liveStatus = document.getElementById('tracks-live-status');
  const appTrackSelect = document.getElementById('app-track');

  if (appTrackSelect) {
    appTrackSelect.innerHTML = [
      ...INTERNSHIP_TRACKS.map((t) => `<option value="${t.title}">${t.title}</option>`),
      '<option value="1-Month Remote Internship (₹499)">1-Month Remote Internship (₹499)</option>',
      '<option value="1-3 Months Industrial Remote Internship (₹499)">1-3 Months Industrial Remote Internship (₹499)</option>',
      '<option value="3-Month Internship + Placement Prep (₹500)">3-Month Internship + Placement Prep (₹500)</option>'
    ].join('');
  }

  if (!grid || !tabs.length) return;

  let activeCategory = 'all';
  let query = '';

  const renderTracks = () => {
    const q = query.trim().toLowerCase();
    const filtered = INTERNSHIP_TRACKS.filter((t) => {
      const catMatch = activeCategory === 'all' || t.category === activeCategory;
      const textMatch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.eligibility.toLowerCase().includes(q) ||
        t.stack.some((s) => s.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="panel-card" style="grid-column: 1 / -1; text-align: center;">
          <h3>No matching internship tracks found</h3>
          <p class="field-hint" style="margin-block: 0.5rem 1rem;">Try clearing your search or selecting "All Tracks".</p>
          <button type="button" class="btn btn--secondary btn--sm" id="reset-track-filter">Show All Tracks</button>
        </div>
      `;
      document.getElementById('reset-track-filter')?.addEventListener('click', () => {
        query = '';
        if (searchInput) searchInput.value = '';
        selectTab(tabs[0]);
      });
    } else {
      grid.innerHTML = filtered
        .map(
          (track) => `
          <article class="track-card">
            <div class="track-card__top">
              <span class="badge badge--${track.badgeTone}">${track.badge}</span>
              <span style="font-size: var(--text-xs); font-weight: 700; color: var(--brand-emerald);">● Admissions Open</span>
            </div>
            <div>
              <h3 class="track-card__title">${track.title}</h3>
            </div>
            <div>
              <p class="track-card__desc">${track.summary}</p>
              <ul class="track-card__tags" aria-label="Technologies covered">
                ${track.stack.map((tech) => `<li class="tech-chip">${tech}</li>`).join('')}
              </ul>
            </div>
            <div>
              <div class="track-card__meta">
                <span>⏱ ${track.duration}</span>
                <span>🎓 ${track.eligibility}</span>
              </div>
              <div class="track-card__actions" style="margin-block-start: 0.85rem;">
                <button type="button" class="btn btn--secondary btn--sm" data-syllabus-id="${track.id}">View Syllabus</button>
                <button type="button" class="btn btn--primary btn--sm" data-apply-track="${track.title}">Apply Now</button>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }

    if (liveStatus) {
      liveStatus.textContent = `Showing ${filtered.length} B.Tech remote internship track${filtered.length === 1 ? '' : 's'}.`;
    }
  };

  const selectTab = (targetTab) => {
    activeCategory = targetTab.dataset.category || 'all';
    for (const tab of tabs) {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    grid.setAttribute('aria-labelledby', targetTab.id);
    renderTracks();
  };

  tabs.forEach((tab, index) => {
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        tabs[nextIdx].focus();
        selectTab(tabs[nextIdx]);
      }
    });
  });

  searchInput?.addEventListener('input', (e) => {
    query = e.target.value;
    renderTracks();
  });

  grid.addEventListener('click', (e) => {
    const sylBtn = e.target.closest('[data-syllabus-id]');
    if (sylBtn) {
      openSyllabusDialog(sylBtn.dataset.syllabusId);
      return;
    }
    const applyBtn = e.target.closest('[data-apply-track]');
    if (applyBtn) {
      openApplyDialog(applyBtn.dataset.applyTrack);
    }
  });

  renderTracks();
}

// 6. Certificate Verification
function initCertificateVerifier() {
  const form = document.getElementById('verify-form');
  const input = document.getElementById('cert-id-input');
  const resultEl = document.getElementById('verify-result');
  if (!form || !input || !resultEl) return;

  const verifyId = (rawId) => {
    const id = rawId.trim().toUpperCase();
    const record = SAMPLE_CERTIFICATES[id];

    if (record) {
      resultEl.className = 'verify-result verify-result--valid';
      resultEl.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-block-end: 0.5rem;">
          <strong style="color: var(--brand-emerald);">✓ Verified Authentic Certificate</strong>
          <span class="badge badge--emerald">${record.id}</span>
        </div>
        <p><strong>Intern Name:</strong> ${record.studentName}</p>
        <p><strong>Program:</strong> ${record.college}</p>
        <p><strong>Track:</strong> ${record.track}</p>
        <p><strong>Duration:</strong> ${record.duration} • <strong>Grade:</strong> ${record.grade}</p>
        <p><strong>Capstone:</strong> ${record.project}</p>
        <p><strong>Issued On:</strong> ${record.issuedOn} • <strong>Signatories:</strong> ${record.signatory}</p>
      `;
    } else {
      resultEl.className = 'verify-result verify-result--error';
      resultEl.innerHTML = `
        <strong>No matching certificate found for "${id || 'empty input'}".</strong><br>
        Please double-check the ID format (e.g. <code>ATI-2026-BTECH-1042</code>) or contact <a href="mailto:technovisionjsr@gmail.com">technovisionjsr@gmail.com</a> / <a href="tel:+919304879698">+91 9304879698</a>.
      `;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    verifyId(input.value);
  });

  for (const btn of document.querySelectorAll('[data-sample-id]')) {
    btn.addEventListener('click', () => {
      input.value = btn.dataset.sampleId;
      verifyId(input.value);
    });
  }
}

// 7. Office Gallery & Lightbox
function initGallery() {
  const container = document.getElementById('office-gallery');
  const dialog = document.getElementById('gallery-dialog');
  const modalImg = document.getElementById('gallery-modal-img');
  const modalCap = document.getElementById('gallery-modal-caption');
  if (!container) return;

  container.innerHTML = OFFICE_GALLERY.map(
    (item, idx) => `
    <button type="button" class="gallery-item" data-gallery-idx="${idx}">
      <img src="${item.src}" alt="${item.alt}" loading="lazy" width="400" height="300">
      <div class="gallery-item__caption">${item.caption}</div>
    </button>
  `
  ).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gallery-idx]');
    if (!btn || !dialog || !modalImg || !modalCap) return;
    const item = OFFICE_GALLERY[Number(btn.dataset.galleryIdx)];
    if (!item) return;
    modalImg.src = item.src;
    modalImg.alt = item.alt;
    modalCap.textContent = item.caption;
    dialog.showModal();
  });
}

// 8. FAQ Accessible Accordion
function initFaq() {
  const container = document.getElementById('faq-list');
  if (!container) return;

  container.innerHTML = FAQS.map(
    (item, i) => `
    <div class="faq-item">
      <h3>
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${i === 0 ? 'true' : 'false'}"
          aria-controls="faq-panel-${i}"
          id="faq-btn-${i}"
        >
          <span>${item.q}</span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </h3>
      <div class="faq-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}" ${i === 0 ? '' : 'hidden'}>
        <p>${item.a}</p>
      </div>
    </div>
  `
  ).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-trigger');
    if (!btn) return;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(!expanded));
    if (panel) panel.hidden = expanded;
  });
}

// 9. Accessible Form Validation & WhatsApp / Application Handling
function validateFormFields(form) {
  let valid = true;
  for (const el of form.querySelectorAll('input[required], textarea[required], select[required]')) {
    const existingErr = el.parentElement.querySelector('.field-error');
    if (existingErr) existingErr.remove();

    if (!el.checkValidity()) {
      valid = false;
      el.setAttribute('aria-invalid', 'true');
      const errId = `${el.id}-err`;
      const p = document.createElement('p');
      p.id = errId;
      p.className = 'field-error';
      p.textContent = el.validationMessage || 'Please fill in this required field.';
      el.setAttribute('aria-describedby', errId);
      el.parentElement.appendChild(p);
    } else {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
    }
  }
  return valid;
}

function openSupportDialog(preselectedCategory = '') {
  const dialog = document.getElementById('support-dialog');
  const select = document.getElementById('sup-category');
  const statusEl = document.getElementById('support-status');
  if (!dialog) return;

  if (preselectedCategory && select) {
    for (const opt of select.options) {
      if (opt.value.toLowerCase().includes(preselectedCategory.toLowerCase())) {
        select.value = opt.value;
        break;
      }
    }
  }
  if (statusEl) {
    statusEl.className = '';
    statusEl.textContent = '';
  }
  dialog.showModal();
}

function initHeroModes() {
  const tablist = document.getElementById('hero-mode-tablist');
  const tabs = Array.from(tablist?.querySelectorAll('[role="tab"]') || []);
  const supportPanel = document.getElementById('hero-panel-support');
  const internPanel = document.getElementById('hero-panel-intern');
  const heroSupportForm = document.getElementById('hero-support-form');

  const selectMode = (target) => {
    const mode = target.dataset.heroMode;
    for (const t of tabs) {
      const selected = t === target;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    }
    if (supportPanel) supportPanel.hidden = mode !== 'support';
    if (internPanel) internPanel.hidden = mode !== 'intern';
  };

  tabs.forEach((tab, idx) => {
    tab.tabIndex = idx === 0 ? 0 : -1;
    tab.addEventListener('click', () => selectMode(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        selectMode(next);
      }
    });
  });

  heroSupportForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateFormFields(heroSupportForm)) return;
    const fd = new FormData(heroSupportForm);
    const text = encodeURIComponent(
      `Hello Agile Tech Indian Team,\nI need Software / Tech Support:\n• Service: ${fd.get('service')}\n• Name/Company: ${fd.get('name')}\n• Phone: ${fd.get('phone')}\n• City & Details: ${fd.get('details')}`
    );
    window.open(`https://wa.me/919304879698?text=${text}`, '_blank', 'noopener,noreferrer');
  });
}

function initSoftwareAndSupport() {
  const swGrid = document.getElementById('software-grid');
  if (swGrid) {
    swGrid.innerHTML = SOFTWARE_SOLUTIONS.map(
      (sol) => `
      <article class="solution-card">
        <div>
          <span class="badge badge--${sol.badgeTone}">${sol.badge}</span>
        </div>
        <h3 class="track-card__title">${sol.title}</h3>
        <p class="track-card__desc">${sol.description}</p>
        <div>
          <ul class="solution-card__list">
            ${sol.deliverables.map((d) => `<li>✓ ${d}</li>`).join('')}
          </ul>
          <button type="button" class="btn btn--secondary btn--sm" style="margin-block-start: 0.85rem; inline-size: 100%;" data-open-support="${sol.title}">
            Get Quote for ${sol.badge}
          </button>
        </div>
      </article>
    `
    ).join('');
  }

  const supGrid = document.getElementById('support-grid');
  const supTablist = document.getElementById('support-tablist');
  const supTabs = Array.from(supTablist?.querySelectorAll('[role="tab"]') || []);
  if (!supGrid || !supTabs.length) return;

  const renderSupport = (catKey, labelId) => {
    const group = TECH_SUPPORT_CATEGORIES[catKey];
    if (!group) return;
    supGrid.setAttribute('aria-labelledby', labelId);
    supGrid.innerHTML = group.items
      .map(
        (item) => `
        <article class="support-card">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <ul class="track-card__tags" aria-label="Included capabilities">
            ${item.tags.map((tag) => `<li class="tech-chip">${tag}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');
  };

  const selectSupportTab = (target) => {
    for (const t of supTabs) {
      const selected = t === target;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    }
    renderSupport(target.dataset.supportCat, target.id);
  };

  supTabs.forEach((tab, index) => {
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener('click', () => selectSupportTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % supTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + supTabs.length) % supTabs.length;
      if (nextIdx !== -1) {
        e.preventDefault();
        supTabs[nextIdx].focus();
        selectSupportTab(supTabs[nextIdx]);
      }
    });
  });

  renderSupport('remote', 'stab-remote');
}

function initFormsAndActions() {
  // Global modal triggers
  for (const btn of document.querySelectorAll('[data-open-apply]')) {
    btn.addEventListener('click', () => openApplyDialog());
  }
  for (const btn of document.querySelectorAll('[data-open-support]')) {
    btn.addEventListener('click', () => openSupportDialog(btn.dataset.openSupport || ''));
  }
  for (const btn of document.querySelectorAll('[data-apply-plan]')) {
    btn.addEventListener('click', () => openApplyDialog(btn.dataset.applyPlan));
  }
  for (const btn of document.querySelectorAll('[data-open-bank]')) {
    btn.addEventListener('click', () => document.getElementById('bank-dialog')?.showModal());
  }

  // Support Request Dialog Form
  const supportForm = document.getElementById('support-form');
  const supportStatus = document.getElementById('support-status');
  const supportWhatsappBtn = document.getElementById('support-whatsapp-btn');

  const buildSupportText = () => {
    const fd = new FormData(supportForm);
    return `Hello Agile Tech Indian Team,\nSoftware / Tech Support Request:\n• Name/Org: ${fd.get('name')}\n• Phone: ${fd.get('phone')}\n• Service: ${fd.get('category')}\n• City: ${fd.get('city')}\n• Details: ${fd.get('details')}`;
  };

  supportForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateFormFields(supportForm)) return;
    const ticketId = `ATI-SUP-${Math.floor(100000 + Math.random() * 900000)}`;
    if (supportStatus) {
      supportStatus.className = 'status-banner status-banner--success';
      supportStatus.innerHTML = `Support ticket logged (Ref: <strong>${ticketId}</strong>). Click <strong>"Send via WhatsApp"</strong> or call <a href="tel:+919304879698">+91 9304879698</a> for same-day priority.`;
    }
  });

  supportWhatsappBtn?.addEventListener('click', () => {
    if (!validateFormFields(supportForm)) return;
    window.open(`https://wa.me/919304879698?text=${encodeURIComponent(buildSupportText())}`, '_blank', 'noopener,noreferrer');
  });

  // Copy bank details
  const copyBankBtn = document.getElementById('copy-bank-btn');
  const copyBankStatus = document.getElementById('copy-bank-status');
  copyBankBtn?.addEventListener('click', async () => {
    const text =
      'Account Name: TECHNOVISION\nBank Name: Union Bank of India\nA/c No.: 505901010001926\nBranch & IFSC Code: SSI Jamshedpur, UBIN0550591';
    try {
      await navigator.clipboard.writeText(text);
      if (copyBankStatus) copyBankStatus.textContent = 'Copied bank details to clipboard.';
    } catch {
      if (copyBankStatus) copyBankStatus.textContent = 'Please copy the details from the table above.';
    }
  });

  // Application Form
  const applyForm = document.getElementById('apply-form');
  const applyStatus = document.getElementById('apply-status');
  const whatsappBtn = document.getElementById('apply-whatsapp-btn');

  const buildApplicationSummary = () => {
    const fd = new FormData(applyForm);
    return `Hello Agile Tech Indian Team,\nI want to apply for a B.Tech Remote Internship:\n• Name: ${fd.get('studentName')}\n• Phone: ${fd.get('phone')}\n• Email: ${fd.get('email')}\n• College: ${fd.get('college')}\n• Branch/Sem: ${fd.get('branch')}\n• Track: ${fd.get('track')}\n• Duration: ${fd.get('duration')}\n• Notes: ${fd.get('notes') || 'None'}`;
  };

  applyForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateFormFields(applyForm)) return;

    const refId = `ATI-REQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const fd = new FormData(applyForm);
    const saved = JSON.parse(localStorage.getItem('ati_applications') || '[]');
    saved.push({
      refId,
      studentName: fd.get('studentName'),
      branch: fd.get('branch'),
      track: fd.get('track'),
      duration: fd.get('duration'),
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem('ati_applications', JSON.stringify(saved));

    if (applyStatus) {
      applyStatus.className = 'status-banner status-banner--success';
      applyStatus.innerHTML = `Application recorded (Ref: <strong>${refId}</strong>). For instant Offer Letter priority, click <strong>"Send via WhatsApp"</strong> or call <a href="tel:+919304879698">+91 9304879698</a>.`;
    }
  });

  whatsappBtn?.addEventListener('click', () => {
    if (!validateFormFields(applyForm)) return;
    const msg = encodeURIComponent(buildApplicationSummary());
    window.open(`https://wa.me/919304879698?text=${msg}`, '_blank', 'noopener,noreferrer');
  });

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateFormFields(contactForm)) return;

    const fd = new FormData(contactForm);
    const waText = encodeURIComponent(
      `Inquiry for Agile Tech Indian:\nName: ${fd.get('name')}\nPhone: ${fd.get('phone')}\nEmail: ${fd.get('email')}\nMessage: ${fd.get('message')}`
    );

    if (contactStatus) {
      contactStatus.className = 'status-banner status-banner--success';
      contactStatus.innerHTML = `Thank you, <strong>${fd.get('name')}</strong>! Your inquiry is ready. <a href="https://wa.me/919304879698?text=${waText}" target="_blank" rel="noopener noreferrer">Send directly on WhatsApp (+91 9304879698)</a> or call us anytime.`;
    }
    contactForm.reset();
  });
}

function initMacbookShowcase() {
  const showcase = document.getElementById('macbook-showcase');
  const tablist = document.getElementById('macbook-tablist');
  const tabs = Array.from(tablist?.querySelectorAll('[role="tab"]') || []);
  const urlLabel = document.getElementById('macbook-url-label');
  if (!showcase || !tabs.length) return;

  const sceneInfo = {
    web: { panelId: 'mb-scene-web', url: 'agiletechindian.in/web-studio' },
    app: { panelId: 'mb-scene-app', url: 'agiletechindian.in/mobile-apps' },
    erp: { panelId: 'mb-scene-erp', url: 'agiletechindian.in/software-suite' }
  };

  let activeIdx = 0;
  let timer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const activate = (idx) => {
    activeIdx = idx;
    const target = tabs[idx];
    const key = target.dataset.mbScene;

    for (const tab of tabs) {
      const selected = tab === target;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }

    for (const [k, info] of Object.entries(sceneInfo)) {
      const panel = document.getElementById(info.panelId);
      if (panel) panel.hidden = k !== key;
    }
    if (urlLabel && sceneInfo[key]) {
      urlLabel.textContent = sceneInfo[key].url;
    }
  };

  const stopAuto = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const startAuto = () => {
    if (reducedMotion || timer) return;
    timer = setInterval(() => {
      activate((activeIdx + 1) % tabs.length);
    }, 4200);
  };

  tabs.forEach((tab, idx) => {
    tab.tabIndex = idx === 0 ? 0 : -1;
    tab.addEventListener('click', () => {
      stopAuto();
      activate(idx);
    });
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (next !== -1) {
        e.preventDefault();
        stopAuto();
        tabs[next].focus();
        activate(next);
      }
    });
  });

  showcase.addEventListener('pointerenter', stopAuto);
  showcase.addEventListener('pointerleave', startAuto);

  activate(0);
  startAuto();
}

// Initialize all modules
initSiteNavigation();
initDialogs();
initHeroModes();
initMacbookShowcase();
initSoftwareAndSupport();
initTrackFinder();
initCatalog();
initCertificateVerifier();
initGallery();
initFaq();
initFormsAndActions();
