import { PORTAL_QUIZ } from './data.js';
import { initSiteNavigation } from './nav.js';

// Auto-Graded Placement & Coding Quiz
function initQuiz() {
  const stage = document.getElementById('quiz-stage');
  const badge = document.getElementById('quiz-progress-badge');
  if (!stage || !badge) return;

  let currentIndex = 0;
  const answers = new Array(PORTAL_QUIZ.length).fill(null);

  const renderQuestion = () => {
    if (currentIndex >= PORTAL_QUIZ.length) {
      const score = PORTAL_QUIZ.reduce((acc, q, i) => acc + (answers[i] === q.answerIndex ? 1 : 0), 0);
      badge.textContent = `Score: ${score} / ${PORTAL_QUIZ.length}`;
      stage.innerHTML = `
        <div class="status-banner status-banner--success" style="margin-block-end: 1rem;">
          Assessment Complete! You scored <strong>${score} out of ${PORTAL_QUIZ.length}</strong> (${Math.round((score / PORTAL_QUIZ.length) * 100)}%).
        </div>
        <div style="display: grid; gap: 0.75rem; margin-block-end: 1rem;">
          ${PORTAL_QUIZ.map((q, i) => {
            const correct = answers[i] === q.answerIndex;
            return `
              <div style="padding: 0.85rem; border-radius: var(--radius-sm); border: 1px solid ${correct ? '#6ee7b7' : '#fecaca'}; background: ${correct ? 'var(--bg-emerald-soft)' : '#fef2f2'}; font-size: var(--text-xs);">
                <strong>Q${i + 1} (${q.category}):</strong> ${correct ? '✓ Correct' : `✕ Correct answer: ${q.options[q.answerIndex]}`}<br>
                <span style="color: var(--ink-secondary);">${q.explanation}</span>
              </div>
            `;
          }).join('')}
        </div>
        <button type="button" class="btn btn--primary btn--sm" id="quiz-retry-btn">Retake Assessment</button>
      `;
      document.getElementById('quiz-retry-btn')?.addEventListener('click', () => {
        answers.fill(null);
        currentIndex = 0;
        renderQuestion();
      });
      return;
    }

    const q = PORTAL_QUIZ[currentIndex];
    const selected = answers[currentIndex];
    badge.textContent = `Question ${currentIndex + 1} / ${PORTAL_QUIZ.length}`;

    stage.innerHTML = `
      <span class="badge badge--amber" style="margin-block-end: 0.6rem;">${q.category}</span>
      <p style="font-weight: 700; font-size: var(--text-base);">${q.question}</p>
      <div class="quiz-options" role="group" aria-label="Answer choices">
        ${q.options
          .map(
            (opt, idx) => `
            <button type="button" class="quiz-option" aria-pressed="${selected === idx}" data-opt-idx="${idx}">
              <span style="font-family: var(--font-mono); font-weight: 700;">${String.fromCharCode(65 + idx)}.</span>
              <span>${opt}</span>
            </button>`
          )
          .join('')}
      </div>
      <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
        <button type="button" class="btn btn--secondary btn--sm" id="quiz-prev" ${currentIndex === 0 ? 'disabled' : ''}>← Previous</button>
        <button type="button" class="btn btn--primary btn--sm" id="quiz-next">${currentIndex === PORTAL_QUIZ.length - 1 ? 'Finish & Grade' : 'Next →'}</button>
      </div>
    `;

    stage.querySelectorAll('[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[currentIndex] = Number(btn.dataset.optIdx);
        renderQuestion();
      });
    });

    document.getElementById('quiz-prev')?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
      }
    });

    document.getElementById('quiz-next')?.addEventListener('click', () => {
      currentIndex++;
      renderQuestion();
    });
  };

  renderQuestion();
}

// 6-Week Milestone Tracker (persisted in localStorage)
function initMilestones() {
  const listEl = document.getElementById('milestone-list');
  const pctBadge = document.getElementById('milestone-pct');
  const bar = document.getElementById('milestone-bar');
  if (!listEl || !pctBadge || !bar) return;

  const milestones = [
    'Week 1: Orientation, Git/GitHub setup & Offer Letter verification',
    'Week 2: Core language/framework fundamentals & auto-graded quiz',
    'Week 3: Backend/API or ML model module + mentor code review',
    'Week 4: Database integration, testing & security hardening',
    'Week 5: Capstone deployment & README architecture documentation',
    'Week 6: Final remote viva, Certificate issuance & LOR download'
  ];

  const storageKey = 'ati_portal_milestones_v1';
  const state = JSON.parse(localStorage.getItem(storageKey) || '[true,false,false,false,false,false]');

  const render = () => {
    const doneCount = state.filter(Boolean).length;
    const pct = Math.round((doneCount / milestones.length) * 100);
    pctBadge.textContent = `${pct}% Done`;
    bar.style.inlineSize = `${pct}%`;

    listEl.innerHTML = milestones
      .map(
        (label, idx) => `
        <li class="milestone-item">
          <input type="checkbox" id="ms-${idx}" ${state[idx] ? 'checked' : ''} data-ms-idx="${idx}">
          <label for="ms-${idx}" style="font-size: var(--text-sm); cursor: pointer;">${label}</label>
        </li>
      `
      )
      .join('');
  };

  listEl.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-ms-idx]');
    if (!cb) return;
    state[Number(cb.dataset.ms-idx)] = cb.checked;
    localStorage.setItem(storageKey, JSON.stringify(state));
    render();
  });

  render();
}

// Live Offer Letter Preview Generator
function initOfferPreview() {
  const nameIn = document.getElementById('ol-name');
  const colIn = document.getElementById('ol-college');
  const trackIn = document.getElementById('ol-track');
  const durIn = document.getElementById('ol-duration');
  const feeIn = document.getElementById('ol-fee');
  const printBtn = document.getElementById('print-offer-btn');

  const nameOut = document.getElementById('ol-out-name');
  const colOut = document.getElementById('ol-out-college');
  const trackOut = document.getElementById('ol-out-track');
  const durOut = document.getElementById('ol-out-duration');
  const feeOut = document.getElementById('ol-out-fee');

  if (!nameIn || !nameOut) return;

  const sync = () => {
    nameOut.textContent = nameIn.value.trim() || 'Student Name';
    colOut.textContent = colIn.value.trim() || 'B.Tech Engineering';
    trackOut.textContent = trackIn.value;
    durOut.textContent = durIn.value;
    if (feeOut && feeIn) feeOut.textContent = feeIn.value;
  };

  [nameIn, colIn, trackIn, durIn, feeIn].filter(Boolean).forEach((el) => el.addEventListener('input', sync));
  printBtn?.addEventListener('click', () => window.print());
  sync();
}

initSiteNavigation();
initQuiz();
initMilestones();
initOfferPreview();
