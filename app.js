/* ============================================================
   CSCA Math Prep — application logic (EN / RU)
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'csca-math-prep-v1';
  const ALL_QUESTIONS = QUESTIONS.concat(EXAM_BANK, MOCK_BANK, CROP_BANK);
  const QMAP = Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, q]));
  const TMAP = Object.fromEntries(TOPICS.map(t => [t.id, t]));

  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const modalEl = document.getElementById('modal');

  /* ---------------- State ---------------- */
  function defaultState() {
    return {
      version: 1,
      progress: {},   // qid -> { c, w, last }
      mistakes: {},   // qid -> { misses, last }
      sessions: [],   // { date, mode, topic, total, correct, seconds }
      settings: { theme: 'light', lang: 'en', timer: true }
    };
  }

  let state;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state = Object.assign(defaultState(), JSON.parse(raw));
    if (!state.settings) state.settings = defaultState().settings;
    if (!state.settings.lang) state.settings.lang = 'en';
  } catch (e) {
    state = defaultState();
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { /* storage may be unavailable — app still works in memory */ }
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'csca-progress.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast(ui('progress_exported', 'Progress saved to file'));
  }

  const b64u = bytes => btoa(String.fromCharCode.apply(null, bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = s => {
    const t = s.replace(/-/g, '+').replace(/_/g, '/');
    return Uint8Array.from(atob(t + '='.repeat((4 - t.length % 4) % 4)), c => c.charCodeAt(0));
  };
  async function deriveKey(login, password, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(login + ':' + password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function makeSyncCode(login, password) {
    if (!window.crypto || !crypto.subtle) return null;
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(login, password, salt);
    const enc = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key,
      new TextEncoder().encode(JSON.stringify(state))));
    return 'CSCA1.' + b64u(salt) + '.' + b64u(iv) + '.' + b64u(enc);
  }
  async function readSyncCode(code, login, password) {
    const parts = code.trim().split('.');
    if (parts.length !== 4 || parts[0] !== 'CSCA1') throw new Error('bad');
    const key = await deriveKey(login, password, unb64u(parts[1]));
    const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64u(parts[2]) }, key, unb64u(parts[3]));
    return JSON.parse(new TextDecoder().decode(dec));
  }
  function openSyncModal(kind, presetCode) {
    const isCreate = kind === 'create';
    modalEl.innerHTML = `<div class="modal-box">
      <h3>${esc(ui(isCreate ? 'sync_create' : 'sync_restore', isCreate ? 'Create sync code' : 'Restore from code'))}</h3>
      <p>${esc(ui('sync_code_hint', 'Save this code and move it to another device. Without the login and password it is useless.'))}</p>
      <input id="syncLogin" class="search-input" style="margin-bottom:10px" placeholder="${esc(ui('sync_login', 'Login'))}">
      <input id="syncPass" class="search-input" type="password" style="margin-bottom:10px" placeholder="${esc(ui('sync_password', 'Password'))}">
      ${isCreate ? '' : `<textarea id="syncCode" class="search-input" rows="4" style="margin-bottom:10px;resize:vertical">${esc(presetCode || '')}</textarea>`}
      <div id="syncResult" class="small" style="word-break:break-all;margin-bottom:12px"></div>
      <div class="modal-actions">
        <button class="btn btn-ghost" data-action="sync-close">${esc(ui('cancel', 'Cancel'))}</button>
        <button class="btn btn-primary" data-action="${isCreate ? 'sync-do-create' : 'sync-do-restore'}">${esc(ui(isCreate ? 'sync_make' : 'sync_apply', isCreate ? 'Create code' : 'Restore'))}</button>
      </div>
    </div>`;
    modalEl.classList.remove('hidden');
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== 'object' || !data.progress) throw new Error('bad');
        const base = defaultState();
        state = Object.assign(base, data);
        state.settings = Object.assign(base.settings, data.settings || {});
        if (!state.settings.lang) state.settings.lang = 'en';
        save(); render();
        toast(ui('progress_imported', 'Progress restored'));
      } catch (e) {
        toast(ui('progress_bad_file', 'Invalid progress file'));
      }
    };
    reader.readAsText(file);
  }

  /* ---------------- Localization ---------------- */
  const lang = () => (state.settings && state.settings.lang) || 'en';
  const ui = (key, en, vars) => {
    let s = (lang() === 'ru' && I18N.ru.ui[key]) ? I18N.ru.ui[key] : en;
    if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.split('{' + k + '}').join(String(v)); });
    return s;
  };
  const tname = tp => lang() === 'ru' ? (I18N.ru.topics[tp.id] || tp.name) : tp.name;
  const dlabel = d => lang() === 'ru' ? I18N.ru.difficulties[d] : DIFFICULTIES[d].label;
  const tq = q => {
    if (lang() !== 'ru') return q;
    const x = I18N.ru.questions[q.id];
    return x ? Object.assign({}, q, { q: x.q, options: x.options, exp: x.exp }) : q;
  };
  const expText = q => (lang() === 'ru' && q.id >= 1000)
    ? ui('exp_en_label', 'Solution (EN)') + ': ' + q.exp
    : q.exp;
  const qImage = q => {
    if (q && q.image) return q.image;
    if (!q || !q.source || !q.num) return null;
    const m = QUESTION_IMAGES[q.source];
    if (!m) return null;
    return `question-crops/${m.dir}/q-${String(q.num).padStart(3, '0')}.jpg`;
  };
  const answerImage = q => {
    const m = q && q.source ? QUESTION_IMAGES[q.source] : null;
    return m && m.answers ? `question-crops/${m.dir}/answers.jpg` : null;
  };
  const similarFor = id => (typeof SIMILAR !== 'undefined' && SIMILAR[id]) ? SIMILAR[id] : [];

  /* ---------------- Helpers ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const qById = id => QMAP[id];
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmtTime = sec => {
    sec = Math.max(0, Math.floor(sec));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  };
  const dateKey = d => d.toISOString().slice(0, 10);
  const prettyDate = iso => {
    const d = new Date(iso);
    return isNaN(d) ? '—' : d.toLocaleDateString(lang() === 'ru' ? 'ru-RU' : undefined, { month: 'short', day: 'numeric' });
  };

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  let modalConfirm = null;
  function showModal(title, message, confirmLabel, onConfirm, danger) {
    modalConfirm = onConfirm;
    modalEl.innerHTML = `
      <div class="modal-box">
        <h3>${esc(title)}</h3>
        <p>${esc(message)}</p>
        <div class="modal-actions">
          <button class="btn btn-ghost" data-action="modal-cancel">${esc(ui('cancel', 'Cancel'))}</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-action="modal-confirm">${esc(confirmLabel)}</button>
        </div>
      </div>`;
    modalEl.classList.remove('hidden');
  }
  function closeModal() { modalEl.classList.add('hidden'); modalConfirm = null; }

  /* ---------------- Analytics ---------------- */
  function totals() {
    let c = 0, w = 0;
    Object.values(state.progress).forEach(p => { c += p.c || 0; w += p.w || 0; });
    return { answered: c + w, correct: c, accuracy: pct(c, c + w) };
  }
  function topicStats(id) {
    const ids = QUESTIONS.filter(q => q.topic === id).map(q => q.id);
    let c = 0, attempted = 0;
    ids.forEach(qid => {
      const p = state.progress[qid];
      if (p) { c += p.c || 0; attempted += (p.c || 0) + (p.w || 0); }
    });
    return { total: ids.length, attempted, correct: c, accuracy: pct(c, attempted), practiced: ids.filter(qid => state.progress[qid]).length };
  }
  function streakDays() {
    const days = new Set(state.sessions.map(s => String(s.date).slice(0, 10)));
    if (!days.size) return 0;
    const d = new Date();
    if (!days.has(dateKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------------- View state ---------------- */
  let view = 'home';
  let formulaTopic = 'numbers';
  let formulaMode = 'sheet';
  let archiveCount = 'all';
  let archiveMode = 'tests';
  let pdfDocId = PDF_DOCS[0].id;
  let pdfDocName = Object.keys(QUESTION_IMAGES).find(n => QUESTION_IMAGES[n].questions > 0) || '';
  const config = { topic: 'all', count: 10, difficulty: 'all', mode: 'practice', timer: true };
  let quiz = null;
  let lastResults = null;

  function navigate(v) {
    document.getElementById('mainNav').classList.remove('open');
    if (view === 'quiz' && quiz && !quiz.finished && v !== 'quiz') {
      showModal(ui('leave_title', 'Leave this test?'), ui('leave_text', 'Your current answers in this session will be discarded.'),
        ui('leave_btn', 'Leave test'), () => {
          stopTimer(); quiz = null; closeModal(); navigate(v);
        }, true);
      return;
    }
    view = v;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ============================================================
     VIEWS
     ============================================================ */

  function renderHome() {
    const t = totals();
    const mistakes = Object.keys(state.mistakes).length;
    const heroStats = `
      <div class="hero-stats">
        <div><strong>${ALL_QUESTIONS.length}</strong><span>${esc(ui('hero_stat_1', 'Practice questions'))}</span></div>
        <div><strong>${TOPICS.length}</strong><span>${esc(ui('hero_stat_2', 'CSCA topics'))}</span></div>
        <div><strong>${state.sessions.length}</strong><span>${esc(ui('hero_stat_3', 'Tests completed'))}</span></div>
      </div>`;

    const streak = streakDays();
    const statCards = [
      { icon: '✍️', label: ui('st_answered', 'Questions answered'), value: t.answered,
        sub: t.answered ? ui('sub_keep', 'Keep going!') : ui('sub_start', 'Start your first session') },
      { icon: '🎯', label: ui('st_accuracy', 'Overall accuracy'), value: t.accuracy + '%',
        sub: t.answered ? `${t.correct} ${esc(ui('sub_correct', 'correct answers'))}` : ui('sub_no_data', 'No data yet') },
      { icon: '🔥', label: ui('st_streak', 'Study streak'), value: streak + ' ' + (lang() === 'ru' ? (streak === 1 ? 'день' : (streak > 1 && streak < 5) ? 'дня' : 'дней') : 'day' + (streak === 1 ? '' : 's')),
        sub: ui('sub_days', 'Consecutive active days') },
      { icon: '⚠️', label: ui('st_mistakes', 'Mistakes to review'), value: mistakes,
        sub: mistakes ? ui('sub_review', 'Clear them to improve') : ui('sub_clear', 'Nothing pending — nice!') }
    ].map(s => `
      <div class="card stat-card">
        <div class="stat-top"><span class="stat-icon">${s.icon}</span></div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${esc(s.label)}</div>
        <div class="stat-sub">${esc(s.sub)}</div>
      </div>`).join('');

    const attempted = TOPICS.map(tp => ({ tp, s: topicStats(tp.id) })).filter(x => x.s.attempted > 0);
    const weak = attempted.sort((a, b) => a.s.accuracy - b.s.accuracy).slice(0, 2);

    return `
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">🎓 China Scholastic Competency Assessment</span>
          <h1>${esc(ui('hero_title_1', 'Master CSCA'))}<br>${esc(ui('hero_title_2', 'Mathematics.'))}</h1>
          <p>${esc(ui('hero_desc', 'Practice exam-style questions, learn from detailed explanations, and track every topic. Everything you need to walk into the test with confidence.'))}</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" data-view="setup">${esc(ui('hero_btn_start', 'Start practicing →'))}</button>
            <button class="btn btn-ghost btn-lg" data-view="formulas">${esc(ui('hero_btn_formulas', 'Formula sheet'))}</button>
          </div>
          ${heroStats}
        </div>
        <div class="hero-art"><div class="formula-orbit"><span>ƒ(x)</span></div></div>
      </section>

      <div class="section-head"><div><h2>${esc(ui('progress_title', 'Your progress'))}</h2><p>${esc(ui('progress_desc', 'A quick look at where you stand'))}</p></div></div>
      <div class="stat-grid">${statCards}</div>

      <div class="section-head">
        <div><h2>${esc(ui('explore_title', 'Explore topics'))}</h2><p>${esc(ui('explore_desc', 'Choose an area and drill down into it'))}</p></div>
        <button class="btn btn-ghost btn-sm" data-view="topics">${esc(ui('view_all', 'View all →'))}</button>
      </div>
      <div class="topic-grid">${TOPICS.slice(0, 4).map(topicCard).join('')}</div>

      ${weak.length ? `
      <div class="section-head"><div><h2>${esc(ui('focus_title', 'Focus areas'))}</h2><p>${esc(ui('focus_desc', 'Topics where you lost the most points'))}</p></div></div>
      <div class="card panel" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <div>
          <strong>${weak.map(x => esc(tname(x.tp))).join(' & ')}</strong>
          <div class="muted small">${esc(ui('focus_text', 'Average accuracy {pct}% — a little extra practice here pays off.', { pct: Math.round(weak.reduce((a, x) => a + x.s.accuracy, 0) / weak.length) }))}</div>
        </div>
        <button class="btn btn-primary" data-action="practice-topic" data-id="${weak[0].tp.id}">${esc(ui('focus_btn', 'Practice {name} →', { name: tname(weak[0].tp) }))}</button>
      </div>` : ''}`;
  }

  function topicCard(tp) {
    const s = topicStats(tp.id);
    const progress = pct(s.practiced, s.total);
    return `
      <div class="card topic-card" style="--topic-color:${tp.color}">
        <span class="topic-icon">${tp.icon}</span>
        <h3>${esc(tname(tp))}</h3>
        <div class="cn">${esc(tp.cn)}</div>
        <div class="q-count">${esc(ui('questions_n', s.total + ' questions', { n: s.total }))} · ${s.attempted ? s.accuracy + '% ' + esc(ui('topic_accuracy', 'accuracy')) : esc(ui('topic_not_started', 'Not started'))}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        <div class="progress-label"><span>${s.practiced}/${s.total} ${esc(ui('topic_covered', 'covered'))}</span><span>${progress}%</span></div>
        <button class="btn btn-soft btn-sm topic-action" data-action="practice-topic" data-id="${tp.id}">${esc(ui('practice_topic', 'Practice this topic →'))}</button>
      </div>`;
  }

  function renderTopics() {
    return `
      <div class="section-head" style="margin-top:0">
        <div><h2>${esc(ui('topics_title', 'All topics'))}</h2><p>${esc(ui('topics_desc', 'Eight areas covered by the CSCA mathematics test'))}</p></div>
        <button class="btn btn-primary" data-view="setup">${esc(ui('mixed_practice', 'Mixed practice →'))}</button>
      </div>
      <div class="topic-grid">${TOPICS.map(topicCard).join('')}</div>
      <div class="tip-box" style="margin-top:22px"><strong>${esc(ui('explore_title', 'Explore topics'))}:</strong> ${esc(ui('exam_tip', 'CSCA maths questions are multiple choice and time-limited. Train both speed and accuracy — use exam mode with the timer on at least once a week.'))}</div>`;
  }

  function renderSetup() {
    const topicChoices = [{ id: 'all', name: null, icon: '🎯' }, ...TOPICS].map(tp => `
      <button class="choice ${config.topic === tp.id ? 'selected' : ''}" data-action="cfg" data-field="topic" data-value="${tp.id}">
        ${tp.icon ? tp.icon + ' ' : ''}${esc(tp.id === 'all' ? ui('all_topics', 'All topics') : tname(tp))}
      </button>`).join('');

    const counts = [5, 10, 20, 'all'].map(n => `
      <button class="choice ${config.count === n ? 'selected' : ''}" data-action="cfg" data-field="count" data-value="${n}">
        ${n === 'all' ? esc(ui('all_questions', 'All questions')) : esc(ui('questions_n', n + ' questions', { n }))}
      </button>`).join('');

    const diffs = ['all', 'easy', 'medium', 'hard'].map(d => `
      <button class="choice ${config.difficulty === d ? 'selected' : ''}" data-action="cfg" data-field="difficulty" data-value="${d}">
        ${d === 'all' ? esc(ui('mixed_diff', 'Mixed')) : esc(dlabel(d))}
      </button>`).join('');

    const modes = [['practice', '📚 ' + ui('mode_practice', 'Practice — instant feedback')], ['exam', '⏱️ ' + ui('mode_exam', 'Exam — submit at the end')]].map(([m, label]) => `
      <button class="choice ${config.mode === m ? 'selected' : ''}" data-action="cfg" data-field="mode" data-value="${m}" style="width:100%;text-align:left">${esc(label)}</button>`).join('');

    const pool = filteredIds();
    const est = Math.max(1, Math.ceil(Math.min(pool.length, config.count === 'all' ? pool.length : config.count) * (config.mode === 'exam' ? 2 : 1)));

    return `
      <div class="setup-grid">
        <div class="card panel">
          <h2>${esc(ui('setup_title', 'Set up your session'))}</h2>
          <p class="lead">${esc(ui('setup_desc', 'Tailor the test to what you want to work on.'))}</p>

          <div class="field">
            <span class="field-label">${esc(ui('f_topic', 'Topic'))}</span>
            <div class="choice-row">${topicChoices}</div>
          </div>

          <div class="field">
            <span class="field-label">${esc(ui('f_count', 'Number of questions'))}</span>
            <div class="choice-row">${counts}</div>
          </div>

          <div class="field">
            <span class="field-label">${esc(ui('f_difficulty', 'Difficulty'))}</span>
            <div class="choice-row">${diffs}</div>
          </div>

          <div class="field">
            <span class="field-label">${esc(ui('f_mode', 'Mode'))}</span>
            <div class="choice-row" style="flex-direction:column">${modes}</div>
          </div>

          <div class="toggle-row">
            <div class="toggle-info"><strong>${esc(ui('timer_title', 'Turn on the timer'))}</strong><span>${esc(config.mode === 'exam' ? ui('timer_2', '2 minutes per question') : ui('timer_1', '1 minute per question'))}</span></div>
            <label class="switch"><input type="checkbox" id="timerToggle" ${config.timer ? 'checked' : ''}><span class="slider"></span></label>
          </div>
        </div>

        <div class="card panel summary-box">
          <h3>${esc(ui('summary_title', 'Session summary'))}</h3>
          <div class="summary-line"><span>${esc(ui('f_topic', 'Topic'))}</span><strong>${esc(config.topic === 'all' ? ui('all_topics', 'All topics') : tname(TMAP[config.topic]))}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_questions', 'Questions'))}</span><strong>${Math.min(pool.length, config.count === 'all' ? pool.length : config.count)}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_difficulty', 'Difficulty'))}</span><strong>${config.difficulty === 'all' ? esc(ui('mixed_diff', 'Mixed')) : esc(dlabel(config.difficulty))}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_mode', 'Mode'))}</span><strong>${config.mode === 'exam' ? esc(ui('s_exam', 'Exam')) : esc(ui('s_practice', 'Practice'))}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_time', 'Time limit'))}</span><strong>${config.timer ? '~' + est + (lang() === 'ru' ? ' мин' : ' min') : esc(ui('off', 'Off'))}</strong></div>
          <button class="btn btn-primary btn-lg" data-action="start-quiz">${esc(ui('start_test', 'Start test →'))}</button>
          <div class="tip-box"><strong>${esc(ui('explore_title', 'Explore topics'))}:</strong> ${esc(ui('setup_tip', 'Tip: wrong answers are saved automatically so you can review them later.'))}</div>
        </div>
      </div>`;
  }

  function filteredIds() {
    const ids = QUESTIONS.filter(q =>
      (config.topic === 'all' || q.topic === config.topic) &&
      (config.difficulty === 'all' || q.difficulty === config.difficulty)
    ).map(q => q.id);
    const shuffled = shuffle(ids);
    return config.count === 'all' ? shuffled : shuffled.slice(0, config.count);
  }

  /* ---------------- Quiz ---------------- */
  function startQuiz(ids, mode, topicLabel, meta) {
    if (!ids.length) { toast(ui('toast_no_questions', 'No questions match those filters.')); return; }
    stopTimer();
    const perQuestion = mode === 'exam' ? 120 : 60;
    const isCrop = meta && meta.bank === 'crop';
    const seconds = isCrop ? 3600 : (config.timer ? ids.length * perQuestion : 0);
    quiz = {
      mode,
      meta: meta || null,
      topicLabel: topicLabel || ui('all_topics', 'All topics'),
      ids: isCrop ? ids.slice().sort((a, b) => qById(a).num - qById(b).num)
        : (meta && meta.ordered ? ids.slice() : shuffle(ids)),
      answers: {},
      current: 0,
      flagged: [],
      secondsLeft: seconds,
      totalSeconds: seconds,
      startedAt: Date.now(),
      finished: false
    };
    if (seconds) {
      quiz.interval = setInterval(() => {
        quiz.secondsLeft--;
        if (quiz.secondsLeft <= 0) { finishQuiz(true); return; }
        const pill = document.getElementById('timerPill');
        if (pill) {
          pill.textContent = '⏱ ' + fmtTime(quiz.secondsLeft);
          pill.classList.toggle('low', quiz.secondsLeft <= 30);
        }
      }, 1000);
    }
    view = 'quiz';
    render();
  }
  function stopTimer() { if (quiz && quiz.interval) clearInterval(quiz.interval); }

  function renderQuiz() {
    const q = tq(qById(quiz.ids[quiz.current]));
    const total = quiz.ids.length;
    const idx = quiz.current;
    const answered = Object.keys(quiz.answers).length;

    const header = `
      <div class="quiz-top">
        <button class="back-link" data-action="quit-quiz">← ${esc(ui('exit_test', 'Exit test'))}</button>
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-meta"><span>${esc(quiz.topicLabel)}</span><span>${esc(ui('question_of', 'Question {i} of {n}', { i: idx + 1, n: total }))}</span></div>
          <div class="progress-track" style="margin:0"><div class="progress-fill" style="width:${pct(idx + 1, total)}%;--topic-color:var(--primary);background:var(--primary)"></div></div>
        </div>
        ${quiz.totalSeconds ? `<span class="timer-pill ${quiz.secondsLeft <= 30 ? 'low' : ''}" id="timerPill">⏱ ${fmtTime(quiz.secondsLeft)}</span>` : ''}
        <span class="tag ${quiz.mode === 'exam' ? 'medium' : 'easy'}">${quiz.mode === 'exam' ? esc(ui('exam_mode', 'EXAM MODE')) : esc(ui('practice_mode', 'PRACTICE MODE'))}</span>
      </div>`;

    const options = (q.options || ['', '', '', '']).map((opt, i) => {
      let cls = 'option';
      const chosen = quiz.answers[q.id] === i;
      if (quiz.mode === 'practice' && chosen) cls += i === q.answer ? ' correct' : ' wrong';
      else if (chosen) cls += ' selected';
      let status = '';
      if (quiz.mode === 'practice' && chosen) status = `<span class="opt-status">${i === q.answer ? '✓' : '✕'}</span>`;
      return `<button class="${cls}" data-action="answer" data-index="${i}" ${quiz.mode === 'practice' && chosen ? 'disabled' : ''}>
        <span class="letter">${'ABCD'[i]}</span><span>${esc(opt)}</span>${status}
      </button>`;
    }).join('');

    const feedback = (quiz.mode === 'practice' && quiz.answers[q.id] !== undefined) ? `
      <div class="feedback ${quiz.answers[q.id] === q.answer ? 'ok' : 'no'}">
        <div class="fb-title">${quiz.answers[q.id] === q.answer
          ? esc(ui('correct_title', '✓ Correct!'))
          : esc(ui('wrong_title', '✕ Not quite — the correct answer is {letter}', { letter: 'ABCD'[q.answer] }))}</div>
        <div>${q.image
          ? (q.answerImage ? `<a href="${q.answerImage}" target="_blank" rel="noopener">${esc(ui('answer_key', 'Answer key'))} ↗</a>` : '')
          : esc(expText(q))}</div>
      </div>` : '';

    const navGrid = quiz.ids.map((id, i) => {
      const cls = ['nav-num', quiz.answers[id] !== undefined ? 'answered' : '',
        i === quiz.current ? 'current' : '', quiz.flagged.includes(id) ? 'flagged' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" data-action="jump" data-index="${i}">${i + 1}</button>`;
    }).join('');

    const footer = quiz.mode === 'practice' ? `
      <div class="quiz-footer">
        <button class="flag-btn ${quiz.flagged.includes(q.id) ? 'flagged' : ''}" data-action="flag">${quiz.flagged.includes(q.id) ? esc(ui('flagged', '🚩 Flagged')) : esc(ui('flag_later', '🚩 Flag for later'))}</button>
        <button class="btn btn-primary" data-action="${idx === total - 1 ? 'submit-quiz' : 'next'}">${idx === total - 1 ? esc(ui('finish_test', 'Finish test ✓')) : esc(ui('next_q', 'Next question →'))}</button>
      </div>` : `
      <div class="quiz-footer">
        <div style="display:flex;gap:8px">
          <button class="flag-btn ${quiz.flagged.includes(q.id) ? 'flagged' : ''}" data-action="flag">${esc(ui('flag', '🚩 Flag'))}</button>
          <button class="btn btn-ghost btn-sm" data-action="prev" ${idx === 0 ? 'disabled' : ''}>${esc(ui('prev', '← Previous'))}</button>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-ghost btn-sm" data-action="next" ${idx === total - 1 ? 'disabled' : ''}>${esc(ui('next', 'Next →'))}</button>
          <button class="btn btn-primary" data-action="submit-quiz">${esc(ui('submit_test', 'Submit test'))}</button>
        </div>
      </div>`;

    return `${header}
      <div class="quiz-layout">
        <div class="card question-card">
          <div class="question-meta">
            <span class="question-number">${esc(ui('question_label', 'QUESTION {i}/{n}', { i: idx + 1, n: total }))}</span>
            ${q.difficulty ? `<span class="tag ${DIFFICULTIES[q.difficulty].cls}">${esc(dlabel(q.difficulty))}</span>` : ''}
            ${q.topic && TMAP[q.topic] ? `<span class="tag" style="background:var(--bg-soft);color:var(--text-muted)">${esc(tname(TMAP[q.topic]))}</span>` : ''}
            ${q.source ? `<span class="tag" style="background:var(--bg-soft);color:var(--text-muted)">${esc(String(q.sourceName || q.source).slice(0, 26))}${q.num ? ' · #' + q.num : ''}</span>` : ''}
            <span class="muted small" style="margin-left:auto">${esc(ui('answered_count', '{n}/{total} answered', { n: answered, total }))}</span>
          </div>
          ${qImage(q) ? `<img class="question-image" src="${qImage(q)}" alt="Original question" loading="lazy">
          ${q.q ? `<details class="text-toggle"><summary>${esc(ui('show_text', 'Show question text'))}</summary><p class="question-text">${esc(q.q)}</p></details>` : ''}`
            : `<p class="question-text">${esc(q.q)}</p>`}
          <div class="options">${options}</div>
          ${feedback}
          ${footer}
        </div>
        <aside class="card navigator">
          <h3>${esc(ui('navigator_title', 'Question navigator'))}</h3>
          <p>${esc(ui('navigator_desc', 'Jump to any question'))}</p>
          <div class="nav-grid">${navGrid}</div>
          <div class="legend">
            <span><i style="background:var(--primary)"></i>${esc(ui('legend_current', 'Current'))}</span>
            <span><i style="background:var(--primary-soft)"></i>${esc(ui('legend_answered', 'Answered'))}</span>
            <span><i style="background:var(--warning)"></i>${esc(ui('legend_flagged', 'Flagged'))}</span>
          </div>
          <button class="btn btn-ghost btn-sm" style="width:100%;margin-top:16px" data-action="quit-quiz">${esc(ui('exit_test', 'Exit test'))}</button>
        </aside>
      </div>`;
  }

  function finishQuiz(auto) {
    if (!quiz || quiz.finished) return;
    stopTimer();
    quiz.finished = true;
    let correct = 0;
    const details = quiz.ids.map(id => {
      const ok = quiz.answers[id] === qById(id).answer;
      if (ok) correct++;
      const p = state.progress[id] || { c: 0, w: 0, last: null };
      if (ok) p.c = (p.c || 0) + 1; else p.w = (p.w || 0) + 1;
      p.last = new Date().toISOString();
      state.progress[id] = p;

      if (!ok) {
        const m = state.mistakes[id] || { misses: 0, last: null };
        m.misses = (m.misses || 0) + 1;
        m.last = new Date().toISOString();
        state.mistakes[id] = m;
      } else if (state.mistakes[id]) {
        delete state.mistakes[id];
      }
      return { id, ok, chosen: quiz.answers[id] };
    });

    const used = quiz.totalSeconds ? quiz.totalSeconds - quiz.secondsLeft : Math.round((Date.now() - quiz.startedAt) / 1000);
    let points = null;
    if (quiz.meta && quiz.meta.bank === 'crop') {
      points = 0;
      details.forEach(d => {
        const n = qById(d.id).num || 0;
        if (d.ok) points += n <= 40 ? 2 : 2.5;
      });
    }
    state.sessions.push({
      date: new Date().toISOString(), mode: quiz.mode, topic: quiz.topicLabel,
      total: quiz.ids.length, correct, seconds: Math.max(0, used), points
    });
    if (state.sessions.length > 60) state.sessions = state.sessions.slice(-60);
    save();

    lastResults = {
      mode: quiz.mode, topic: quiz.topicLabel, total: quiz.ids.length, correct,
      seconds: Math.max(0, used), details, auto, points
    };
    view = 'results';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderResults() {
    const r = lastResults;
    const missed = r.details.filter(d => !d.ok).map(d => d.id);
    const byTopic = TOPICS.map(tp => {
      const ids = r.details.filter(d => qById(d.id).topic === tp.id);
      if (!ids.length) return '';
      const c = ids.filter(d => d.ok).length;
      return `<div class="break-row">
        <span class="break-name">${tp.icon} ${esc(tname(tp))}</span>
        <span class="break-bar"><i style="width:${pct(c, ids.length)}%;background:${tp.color}"></i></span>
        <span class="break-val">${pct(c, ids.length)}%</span>
      </div>`;
    }).filter(Boolean).join('');

    const reviews = r.details.map(d => {
      const q = tq(qById(d.id));
      return `<div class="card review-item">
        <div class="review-head">
          <span class="res-badge ${d.ok ? 'ok' : 'no'}">${d.ok ? esc(ui('badge_correct', 'CORRECT')) : esc(ui('badge_incorrect', 'INCORRECT'))}</span>
          ${q.difficulty ? `<span class="tag ${DIFFICULTIES[q.difficulty].cls}">${esc(dlabel(q.difficulty))}</span>` : ''}
          ${q.topic && TMAP[q.topic] ? `<span class="muted small">${esc(tname(TMAP[q.topic]))}</span>` : ''}
        </div>
        ${qImage(q) ? `<img class="question-image" src="${qImage(q)}" alt="Original question" loading="lazy">` : ''}
        ${q.q ? `<div class="review-q">${esc(q.q)}</div>` : ''}
        ${q.options ? `<div class="review-options">${q.options.map((o, i) => {
          let cls = 'review-opt';
          if (i === q.answer) cls += ' ok';
          else if (i === d.chosen) cls += ' no';
          return `<div class="${cls}">${'ABCD'[i]}. ${esc(o)}${i === q.answer ? ' ✓' : ''}</div>`;
        }).join('')}</div>` : ''}
        <div class="review-exp"><strong>${qImage(q) ? esc(ui('correct_answer', 'Correct answer: {letter}', { letter: 'ABCD'[q.answer] })) : esc(ui('explanation', 'Explanation: '))}</strong>
          ${q.answerImage ? `<a href="${q.answerImage}" target="_blank" rel="noopener">${esc(ui('answer_key', 'Answer key'))} ↗</a>` : (!qImage(q) ? esc(expText(q)) : '')}</div>
      </div>`;
    }).join('');

    const score = pct(r.correct, r.total);
    const hasPoints = r.points !== null && r.points !== undefined;
    const ringPct = hasPoints ? Math.round(r.points) : score;
    const headline = ringPct >= 80 ? ui('res_excellent', 'Excellent work! 🎉') : ringPct >= 60 ? ui('res_good', 'Good progress 👍') : ui('res_keep', 'Keep practising 💪');

    return `
      ${r.auto ? `<div class="tip-box" style="margin-bottom:16px"><strong>${esc(ui('res_keep', 'Keep practising 💪'))}</strong> ${esc(ui('time_up', 'Time is up! Your test was submitted automatically.'))}</div>` : ''}
      <div class="card result-hero">
        <div class="score-ring" style="--pct:${ringPct}">
          <div class="score-inner"><div class="big">${hasPoints ? r.points : score + '%'}</div><div class="pct">${r.correct} / ${r.total}</div></div>
        </div>
        <h1>${esc(headline)}</h1>
        <p>${esc(r.topic)} · ${r.mode === 'exam' ? esc(ui('s_exam', 'Exam')) : esc(ui('s_practice', 'Practice'))}</p>
        <div class="result-metrics">
          <div><strong>${r.correct}</strong><span>${esc(ui('m_correct', 'Correct'))}</span></div>
          <div><strong>${r.total - r.correct}</strong><span>${esc(ui('m_incorrect', 'Incorrect'))}</span></div>
          ${hasPoints ? `<div><strong>${r.points} / 100</strong><span>${esc(ui('m_points', 'Points'))}</span></div>` : ''}
          <div><strong>${fmtTime(r.seconds)}</strong><span>${esc(ui('m_time', 'Time used'))}</span></div>
        </div>
        ${answerImage(qById(r.details[0].id)) ? `<div style="text-align:center;margin-top:14px"><a class="btn btn-ghost btn-sm" href="${answerImage(qById(r.details[0].id))}" target="_blank" rel="noopener">${esc(ui('answer_key', 'Answer key'))} ↗</a></div>` : ''}
        <div class="result-actions">
          ${missed.length ? `<button class="btn btn-primary" data-action="retry-missed">${esc(ui('retry_missed', 'Retry {n} missed →', { n: missed.length }))}</button>` : `<button class="btn btn-primary" data-view="setup">${esc(ui('new_session', 'New session →'))}</button>`}
          <button class="btn btn-ghost" data-action="practice-again">${esc(ui('same_settings', 'Same settings'))}</button>
          <button class="btn btn-ghost" data-view="home">${esc(ui('dashboard', 'Dashboard'))}</button>
        </div>
      </div>

      <div class="section-head"><div><h2>${esc(ui('breakdown_title', 'Topic breakdown'))}</h2><p>${esc(ui('breakdown_desc', 'How you performed across areas'))}</p></div></div>
      <div class="breakdown">${byTopic}</div>

      <div class="section-head"><div><h2>${esc(ui('review_title', 'Review every question'))}</h2><p>${esc(ui('review_desc', 'Correct answers and explanations'))}</p></div></div>
      ${reviews}`;
  }

  function renderMistakes() {
    const entries = Object.entries(state.mistakes).sort((a, b) => (b[1].misses || 0) - (a[1].misses || 0));
    if (!entries.length) {
      return `<div class="section-head" style="margin-top:0"><div><h2>${esc(ui('mistakes_title', 'Mistake review'))}</h2><p>${esc(ui('mistakes_desc', 'Your wrong answers are collected here'))}</p></div></div>
        <div class="card empty-state"><div class="big-icon">✨</div><h3>${esc(ui('no_mistakes_title', 'No mistakes saved'))}</h3>
        <p class="muted">${esc(ui('no_mistakes_text', "Every question you get wrong is stored here automatically. You're all clear for now!"))}</p>
        <button class="btn btn-primary" data-view="setup">${esc(ui('hero_btn_start', 'Start practicing →'))}</button></div>`;
    }
    const rows = entries.map(([id, m]) => {
      const q = qById(id);
      if (!q) return '';
      const simIds = similarFor(id).filter(sid => qById(sid));
      const simHtml = simIds.length ? `
        <div class="similar-block">
          <div class="similar-title">${esc(ui('similar_title', 'Similar questions'))}</div>
          <div class="similar-thumbs">${simIds.map(sid => `<img src="${qImage(qById(sid))}" alt="Similar question" loading="lazy">`).join('')}</div>
          <button class="btn btn-soft btn-sm" data-action="practice-similar" data-id="${id}">${esc(ui('practice_similar', 'Practice similar ({n}) →', { n: simIds.length }))}</button>
        </div>` : '';
      return `<div class="card mistake-item">
        <span class="m-icon">${m.misses}×</span>
        <div class="mistake-body">
          <div class="mistake-meta">
            ${q.difficulty ? `<span class="tag ${DIFFICULTIES[q.difficulty].cls}">${esc(dlabel(q.difficulty))}</span>` : ''}
            ${q.topic && TMAP[q.topic] ? `<span>${esc(tname(TMAP[q.topic]))}</span>` : ''}<span>${esc(ui('missed_times', 'Missed {n} times', { n: m.misses }))}</span>
            <span>${esc(ui('last', 'Last:'))} ${prettyDate(m.last)}</span>
          </div>
          ${qImage(q) ? `<img class="question-image" src="${qImage(q)}" alt="Original question" loading="lazy">` : ''}
          ${q.q ? `<div class="m-q">${esc(tq(q).q)}</div>` : ''}
          ${simHtml}
          <button class="btn btn-soft btn-sm" data-action="clear-mistake" data-id="${id}">${esc(ui('mastered', 'Mark as mastered ✓'))}</button>
        </div>
      </div>`;
    }).join('');

    return `
      <div class="section-head" style="margin-top:0">
        <div><h2>${esc(ui('mistakes_title', 'Mistake review'))}</h2><p>${esc(ui('revisit', '{n} questions to revisit', { n: entries.length }))}</p></div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-primary" data-action="review-mistakes">${esc(ui('review_with_similar', 'Review all + similar →'))}</button>
          <button class="btn btn-danger btn-sm" data-action="clear-all-mistakes">${esc(ui('clear_list', 'Clear list'))}</button>
        </div>
      </div>
      <div class="tip-box" style="margin-bottom:18px"><strong>${esc(ui('mistakes_title', 'Mistake review'))}:</strong> ${esc(ui('how_it_works', 'How it works: answer a saved question correctly in any session and it is removed automatically.'))}</div>
      ${rows}`;
  }

  function renderStats() {
    const t = totals();
    const best = state.sessions.length ? Math.max(...state.sessions.map(s =>
      (s.points !== null && s.points !== undefined) ? Math.round(s.points) : pct(s.correct, s.total))) : 0;
    const days = new Set(state.sessions.map(s => String(s.date).slice(0, 10))).size;

    const cards = [
      { icon: '📝', value: t.answered, label: ui('total_answers', 'Total answers') },
      { icon: '🎯', value: t.accuracy + '%', label: ui('st_accuracy', 'Overall accuracy') },
      { icon: '🏆', value: best + '%', label: ui('best_score', 'Best test score') },
      { icon: '📅', value: days, label: ui('active_days', 'Active days') }
    ].map(c => `<div class="card stat-card"><span class="stat-icon">${c.icon}</span><div class="stat-value">${c.value}</div><div class="stat-label">${esc(c.label)}</div></div>`).join('');

    const bars = TOPICS.map(tp => {
      const s = topicStats(tp.id);
      return `<div class="hbar">
        <div class="hbar-top"><span>${tp.icon} ${esc(tname(tp))} <span class="faint">(${s.attempted})</span></span><strong>${s.attempted ? s.accuracy + '%' : '—'}</strong></div>
        <div class="hbar-track"><div class="hbar-fill" style="width:${s.accuracy}%;background:${tp.color}"></div></div>
      </div>`;
    }).join('');

    const diff = { easy: { c: 0, w: 0 }, medium: { c: 0, w: 0 }, hard: { c: 0, w: 0 } };
    Object.entries(state.progress).forEach(([id, p]) => {
      const d = qById(Number(id));
      if (!d) return;
      const key = d.difficulty && diff[d.difficulty] ? d.difficulty : 'medium';
      diff[key].c += p.c || 0;
      diff[key].w += p.w || 0;
    });
    const dc = diff.easy.c + diff.medium.c + diff.hard.c;
    const dw = diff.easy.w + diff.medium.w + diff.hard.w;
    const easyP = pct(dc + dw ? diff.easy.c + diff.easy.w : 0, dc + dw);
    const medP = pct(dc + dw ? diff.medium.c + diff.medium.w : 0, dc + dw);
    const donut = `<div class="donut" style="--easy:${easyP}%;--medium:${easyP + medP}%">
        <div class="donut-inner"><strong>${dc + dw}</strong><span>${esc(ui('answers_word', 'answers'))}</span></div></div>
      <div class="legend-list">
        ${['easy', 'medium', 'hard'].map(d => {
          const x = diff[d], n = x.c + x.w;
          return `<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px;background:var(--${d === 'easy' ? 'success' : d === 'medium' ? 'warning' : 'danger'})"></i>${esc(dlabel(d))}</span><strong>${n} · ${pct(x.c, n)}%</strong></div>`;
        }).join('')}
      </div>`;

    const sessions = state.sessions.slice().reverse().slice(0, 12).map(s => `
      <tr>
        <td>${prettyDate(s.date)}</td>
        <td><span class="pill">${esc(s.topic)}</span></td>
        <td>${s.mode === 'exam' ? esc(ui('s_exam', 'Exam')) : esc(ui('s_practice', 'Practice'))}</td>
        <td>${s.correct}/${s.total}${s.points !== null && s.points !== undefined ? ' · ' + s.points + ' / 100' : ' (' + pct(s.correct, s.total) + '%)'}</td>
        <td class="muted">${fmtTime(s.seconds)}</td>
      </tr>`).join('');

    return `
      <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('stats_title', 'Your statistics'))}</h2><p>${esc(ui('stats_desc', "Every answer tells a story — here's yours"))}</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-soft btn-sm" data-action="export-progress">${esc(ui('export_progress', 'Export progress ↓'))}</button>
          <button class="btn btn-soft btn-sm" data-action="import-progress">${esc(ui('import_progress', 'Import progress ↑'))}</button>
          <button class="btn btn-primary btn-sm" data-action="sync-create">${esc(ui('sync_create', 'Sync code ↑'))}</button>
          <button class="btn btn-primary btn-sm" data-action="sync-restore">${esc(ui('sync_restore', 'Restore by code ↓'))}</button>
          <button class="btn btn-ghost btn-sm" data-action="reset-progress">${esc(ui('reset_progress', 'Reset progress'))}</button>
        </div></div>
      <div class="stat-grid">${cards}</div>
      <div class="chart-grid" style="margin-top:18px">
        <div class="card chart-panel"><h3>${esc(ui('accuracy_topic', 'Accuracy by topic'))}</h3>${bars}</div>
        <div class="card chart-panel"><h3>${esc(ui('difficulty_mix', 'Difficulty mix'))}</h3><div class="donut-wrap">${donut}</div></div>
      </div>
      <div class="section-head"><div><h2>${esc(ui('recent_title', 'Recent sessions'))}</h2><p>${esc(ui('recent_desc', 'Last 12 tests'))}</p></div></div>
      <div class="card table-wrap">
        ${sessions ? `<table class="data-table"><thead><tr><th>${esc(ui('th_date', 'Date'))}</th><th>${esc(ui('th_topic', 'Topic'))}</th><th>${esc(ui('th_mode', 'Mode'))}</th><th>${esc(ui('th_result', 'Result'))}</th><th>${esc(ui('th_time', 'Time'))}</th></tr></thead><tbody>${sessions}</tbody></table>`
          : `<div class="empty-state"><p class="muted">${esc(ui('no_sessions', 'No sessions yet. Take a test to see your history here.'))}</p></div>`}
      </div>`;
  }

  function renderFormulas() {
    const modeTabs = `
      <div class="choice-row" style="margin-bottom:18px">
        <button class="choice ${formulaMode === 'sheet' ? 'selected' : ''}" data-action="formula-mode" data-mode="sheet">${esc(ui('formula_tab_sheet', 'Formula sheet'))}</button>
        <button class="choice ${formulaMode === 'archive' ? 'selected' : ''}" data-action="formula-mode" data-mode="archive">${esc(ui('formula_tab_archive', 'Archive (27 pages)'))}</button>
      </div>`;

    if (formulaMode === 'archive') {
      const quick = FORMULA_PAGES.map(p => `
        <button class="choice btn-sm" data-action="formula-jump" data-p="${p.p}">${p.p}. ${esc(lang() === 'ru' ? p.ru : p.en)}</button>`).join('');
      const pages = FORMULA_PAGES.map(p => `
        <div class="card formula-page-card" id="fpage-${p.p}">
          <div class="formula-page-head">
            <strong>${esc(lang() === 'ru' ? p.ru : p.en)}</strong>
            <span class="faint">${esc(ui('formula_page', 'Page {n}', { n: p.p }))}</span>
          </div>
          <img src="formulas/page-${String(p.p).padStart(2, '0')}.png" alt="${esc(p.en)}" loading="lazy">
        </div>`).join('');
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('formulas_title', 'Formula sheet'))}</h2><p>${esc(ui('formulas_desc', 'Key CSCA maths formulas with Chinese terms for bilingual study'))}</p></div></div>
        ${modeTabs}
        <div class="tip-box" style="margin-bottom:18px">${esc(ui('formula_archive_hint', 'All 27 pages from the formula PDF — formulas, tables and graphs in their original form.'))}
          <a href="pdf/${encodeURIComponent('формулы__7_.pdf')}" target="_blank" rel="noopener">${esc(ui('formula_open_pdf', 'Open source PDF ↗'))}</a></div>
        <div class="card panel" style="margin-bottom:16px">
          <input id="formulaSearch" class="search-input" type="search" placeholder="${esc(ui('formula_search', 'Search topics...'))}" autocomplete="off">
          <div class="choice-row" style="margin-top:12px">${quick}</div>
        </div>
        <div class="formula-page-grid">${pages}</div>`;
    }

    const tabs = TOPICS.map(tp => `
      <button class="formula-tab ${formulaTopic === tp.id ? 'active' : ''}" data-action="formula-tab" data-topic="${tp.id}" style="--topic-color:${tp.color}">${tp.icon} ${esc(tname(tp))}</button>`).join('');
    const list = FORMULAS[formulaTopic].map((f, i) => {
      const tr = lang() === 'ru' ? (I18N.ru.formulas[formulaTopic] || [])[i] : null;
      return `<div class="formula-card">
        <span class="f-term">${esc(tr ? tr.term : f.term)}</span><span class="f-cn">${esc(f.cn)}</span>
        <code class="f-formula">${esc(f.formula)}</code>
        <div class="f-note">${esc(tr ? tr.note : f.note)}</div>
      </div>`;
    }).join('');
    return `
      <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('formulas_title', 'Formula sheet'))}</h2><p>${esc(ui('formulas_desc', 'Key CSCA maths formulas with Chinese terms for bilingual study'))}</p></div></div>
      ${modeTabs}
      <div class="card formula-panel">
        <div class="formula-tabs">${tabs}</div>
        <div class="formula-list">${list}</div>
      </div>`;
  }

  function renderArchive() {
    const modeTabs = `
      <div class="choice-row" style="margin-bottom:18px">
        <button class="choice ${archiveMode === 'tests' ? 'selected' : ''}" data-action="archive-mode" data-mode="tests">${esc(ui('archive_tab_tests', 'Tests'))}</button>
        <button class="choice ${archiveMode === 'pages' ? 'selected' : ''}" data-action="archive-mode" data-mode="pages">${esc(ui('archive_tab_pages', 'PDF pages'))}</button>
        <button class="choice ${archiveMode === 'crops' ? 'selected' : ''}" data-action="archive-mode" data-mode="crops">${esc(ui('archive_tab_crops', 'Question images'))}</button>
      </div>`;

    if (archiveMode === 'crops') {
      const names = Object.keys(QUESTION_IMAGES).filter(n => QUESTION_IMAGES[n].questions > 0);
      const selected = names.includes(pdfDocName) ? pdfDocName : names[0];
      const m = QUESTION_IMAGES[selected];
      const docButtons = names.map(n => `
        <button class="choice ${n === selected ? 'selected' : ''}" data-action="crop-doc" data-name="${esc(n)}" title="${esc(n)}">${esc(n.slice(0, 42))}</button>`).join('');
      const cards = Array.from({ length: m.questions }, (_, i) => `
        <div class="card formula-page-card">
          <div class="formula-page-head"><strong>${esc(ui('question_n', 'Question {n}', { n: i + 1 }))}</strong></div>
          <img src="question-crops/${m.dir}/q-${String(i + 1).padStart(3, '0')}.jpg" alt="Question ${i + 1}" loading="lazy">
        </div>`).join('');
      const key = m.answers ? `<div class="card panel" style="margin-top:18px"><h3>${esc(ui('answer_key', 'Answer key'))}</h3>
        <img style="max-width:100%;border:1px solid var(--border);border-radius:10px" src="question-crops/${m.dir}/answers.jpg" alt="Answer key" loading="lazy"></div>` : '';
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('archive_title', 'Exam archive'))}</h2><p>${esc(ui('crops_hint', 'Every question and answer key cropped from the original PDFs.'))}</p></div></div>
        ${modeTabs}
        <div class="card panel" style="margin-bottom:16px">
          <strong>${esc(ui('archive_select_doc', 'Choose a file'))}</strong>
          <div class="choice-row" style="margin-top:12px">${docButtons}</div>
        </div>
        <div class="formula-page-grid">${cards}</div>${key}`;
    }

    if (archiveMode === 'pages') {
      const doc = PDF_DOCS.find(d => d.id === pdfDocId) || PDF_DOCS[0];
      const docButtons = PDF_DOCS.map(d => `
        <button class="choice ${d.id === doc.id ? 'selected' : ''}" data-action="pdf-doc" data-id="${d.id}" title="${esc(d.name)}">${esc(d.name.slice(0, 42))} · ${d.count}</button>`).join('');
      const pages = Array.from({ length: doc.count }, (_, i) => `
        <div class="card formula-page-card">
          <div class="formula-page-head"><strong>${esc(doc.name)}</strong><span class="faint">${esc(ui('archive_page', 'Page {n}', { n: i + 1 }))}</span></div>
          <img src="pdf-pages/${doc.id}/page-${String(i + 1).padStart(3, '0')}.jpg" alt="${esc(doc.name)} — ${i + 1}" loading="lazy">
        </div>`).join('');
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('archive_title', 'Exam archive'))}</h2><p>${esc(ui('archive_pages_hint', 'All pages of every file, exactly as in the originals.'))}</p></div></div>
        ${modeTabs}
        <div class="card panel" style="margin-bottom:16px">
          <strong>${esc(ui('archive_select_doc', 'Choose a file'))}</strong>
          <div class="choice-row" style="margin-top:12px">${docButtons}</div>
        </div>
        <div class="formula-page-grid">${pages}</div>`;
    }

    const paperCards = CROP_SOURCES.map(s => `
      <div class="card topic-card" style="--topic-color:#6366f1">
        <span class="topic-icon">📝</span>
        <h3>${esc(s.name)}</h3>
        <div class="q-count">${esc(ui('questions_count', '{n} questions', { n: s.count }))}</div>
        <button class="btn btn-soft btn-sm topic-action" data-action="start-exam" data-bank="crop" data-source="${esc(s.name)}">${esc(ui('start_paper', 'Start test →'))}</button>
      </div>`).join('');

    const pdfLinks = PDF_DOCS.map(d => `<li><a href="pdf/${encodeURIComponent(d.name)}" target="_blank" rel="noopener">${esc(ui('open_pdf', 'Open PDF ↗'))} · ${esc(d.name)}</a></li>`).join('');

    return `
      <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('archive_tests_title', 'Mock exams'))}</h2><p>${esc(ui('archive_tests_desc', 'Each file is a separate test. Questions go strictly in order.'))}</p></div></div>
      ${modeTabs}
      <div class="topic-grid">${paperCards}</div>

      <div class="section-head"><div><h2>${esc(ui('archive_pdf', 'Source PDF files'))}</h2><p>${esc(ui('archive_pdf_desc', 'All files from the CSCA folder on your desktop'))}</p></div></div>
      <div class="card panel"><ul style="columns:2;margin:0;padding-left:20px">${pdfLinks}</ul></div>`;
  }

  /* ---------------- Render dispatcher ---------------- */
  function render() {
    const isRu = lang() === 'ru';
    document.documentElement.setAttribute('data-theme', state.settings.theme || 'light');
    document.documentElement.setAttribute('lang', isRu ? 'ru' : 'en');
    document.title = isRu ? 'CSCA Math Prep — Практика, обучение, успех' : 'CSCA Math Prep — Practice, Learn, Succeed';

    const themeBtn = document.getElementById('themeBtn');
    themeBtn.textContent = state.settings.theme === 'dark' ? '☀️' : '🌙';
    themeBtn.title = ui('theme_title', 'Toggle dark mode');
    themeBtn.setAttribute('aria-label', ui('theme_title', 'Toggle dark mode'));

    const langBtn = document.getElementById('langBtn');
    langBtn.textContent = isRu ? 'EN' : 'RU';
    langBtn.title = ui('header_switch', 'Switch language');

    const menuBtn = document.getElementById('menuBtn');
    menuBtn.setAttribute('aria-label', ui('menu_label', 'Menu'));

    const navKeys = {
      home: ['nav_home', 'Home'], topics: ['nav_topics', 'Topics'], setup: ['nav_practice', 'Practice'],
      mistakes: ['nav_mistakes', 'Mistakes'], stats: ['nav_stats', 'Statistics'],
      formulas: ['nav_formulas', 'Formulas'], archive: ['nav_archive', 'Exam papers']
    };
    document.querySelectorAll('.main-nav button').forEach(b => {
      const [k, en] = navKeys[b.dataset.view] || [];
      if (b.dataset.view === 'mistakes' && b.firstChild) b.firstChild.textContent = ui(k, en) + ' ';
      else if (k) b.textContent = ui(k, en);
      b.classList.toggle('active', b.dataset.view === view);
    });

    const badge = document.getElementById('navBadge');
    const bm = Object.keys(state.mistakes).length;
    badge.textContent = bm;
    badge.classList.toggle('zero', bm === 0);

    const footer = document.querySelector('.site-footer .container');
    if (footer && footer.children.length >= 2) {
      footer.children[0].textContent = ui('footer_1', 'CSCA Math Prep · Built for international applicants to Chinese universities');
      footer.children[1].textContent = ui('footer_2', 'Your progress is saved automatically in this browser.');
    }

    const views = {
      home: renderHome, topics: renderTopics, setup: renderSetup, quiz: renderQuiz,
      results: renderResults, mistakes: renderMistakes, stats: renderStats,
      formulas: renderFormulas, archive: renderArchive
    };
    app.innerHTML = (views[view] || renderHome)();
  }

  /* ---------------- Events ---------------- */
  document.addEventListener('click', async e => {
    const el = e.target.closest('[data-view],[data-action]');
    if (!el) {
      if (e.target.id === 'modal') closeModal();
      return;
    }
    if (el.dataset.view) { navigate(el.dataset.view); return; }

    const a = el.dataset.action;
    switch (a) {
      case 'cfg': {
        const field = el.dataset.field;
        let v = el.dataset.value;
        if (field === 'count') v = v === 'all' ? 'all' : Number(v);
        config[field] = v;
        if (field === 'mode') config.timer = true;
        render();
        break;
      }
      case 'start-quiz': {
        startQuiz(filteredIds(), config.mode, config.topic === 'all' ? ui('all_topics', 'All topics') : tname(TMAP[config.topic]));
        break;
      }
      case 'practice-topic': {
        config.topic = el.dataset.id; config.count = 10;
        render(); navigate('setup');
        break;
      }
      case 'answer': {
        if (quiz && !quiz.finished) {
          quiz.answers[quiz.ids[quiz.current]] = Number(el.dataset.index);
          render();
        }
        break;
      }
      case 'next': {
        if (quiz && quiz.current < quiz.ids.length - 1) { quiz.current++; render(); }
        break;
      }
      case 'prev': {
        if (quiz && quiz.current > 0) { quiz.current--; render(); }
        break;
      }
      case 'jump': {
        if (quiz) { quiz.current = Number(el.dataset.index); render(); }
        break;
      }
      case 'flag': {
        if (!quiz) break;
        const id = quiz.ids[quiz.current];
        quiz.flagged = quiz.flagged.includes(id) ? quiz.flagged.filter(x => x !== id) : [...quiz.flagged, id];
        render();
        break;
      }
      case 'submit-quiz': {
        if (!quiz) break;
        if (quiz.mode === 'exam' && Object.keys(quiz.answers).length < quiz.ids.length) {
          showModal(ui('submit_title', 'Submit unfinished test?'),
            ui('submit_text', 'You have answered {a} of {n} questions. Unanswered ones count as incorrect.', { a: Object.keys(quiz.answers).length, n: quiz.ids.length }),
            ui('submit_btn', 'Submit anyway'), () => { closeModal(); finishQuiz(false); });
        } else finishQuiz(false);
        break;
      }
      case 'quit-quiz':
        showModal(ui('leave_title', 'Leave this test?'), ui('leave_text', 'Your current answers in this session will be discarded.'),
          ui('leave_btn', 'Leave test'), () => {
            stopTimer(); quiz = null; closeModal(); navigate('home');
          }, true);
        break;
      case 'retry-missed': {
        const ids = lastResults.details.filter(d => !d.ok).map(d => d.id);
        startQuiz(ids, 'practice', ui('label_missed_questions', 'Missed questions'), { bank: 'review', ordered: true, count: ids.length });
        break;
      }
      case 'review-mistakes': {
        const ids = [];
        Object.keys(state.mistakes).map(Number).filter(id => qById(id)).forEach(id => {
          if (!ids.includes(id)) ids.push(id);
          similarFor(id).forEach(sid => { if (qById(sid) && !ids.includes(sid) && ids.length < 60) ids.push(sid); });
        });
        startQuiz(ids, 'practice', ui('label_mistake_review', 'Mistake review'), { bank: 'review', ordered: true, count: ids.length });
        break;
      }
      case 'practice-similar': {
        const id = Number(el.dataset.id);
        const ids = [id].concat(similarFor(id).filter(sid => qById(sid)));
        startQuiz(ids, 'practice', ui('similar_title', 'Similar questions'), { bank: 'review', ordered: true, count: ids.length });
        break;
      }
      case 'practice-again': {
        if (quiz && quiz.meta) {
          const bank = quiz.meta.bank === 'crop' ? CROP_BANK : quiz.meta.bank === 'mock' ? MOCK_BANK : EXAM_BANK;
          let ids = bank.filter(q => quiz.meta.source === 'all' || q.source === quiz.meta.source).map(q => q.id);
          if (quiz.meta.bank === 'crop') ids.sort((a, b) => qById(a).num - qById(b).num);
          else ids = shuffle(ids).slice(0, quiz.meta.count);
          startQuiz(ids, quiz.mode, quiz.topicLabel, quiz.meta);
        } else {
          startQuiz(filteredIds(), config.mode, config.topic === 'all' ? ui('all_topics', 'All topics') : tname(TMAP[config.topic]));
        }
        break;
      }
      case 'archive-mode':
        archiveMode = el.dataset.mode; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'pdf-doc':
        pdfDocId = el.dataset.id; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'crop-doc':
        pdfDocName = el.dataset.name; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'formula-jump': {
        const card = document.getElementById('fpage-' + el.dataset.p);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        break;
      }
      case 'archive-count': {
        const v = el.dataset.value;
        archiveCount = v === 'all' ? 'all' : Number(v);
        render();
        break;
      }
      case 'start-exam': {
        const kind = el.dataset.bank;
        const bank = kind === 'crop' ? CROP_BANK : kind === 'mock' ? MOCK_BANK : EXAM_BANK;
        const src = el.dataset.source;
        let ids = bank.filter(q => src === 'all' || q.source === src).map(q => q.id);
        if (kind === 'crop') ids.sort((a, b) => qById(a).num - qById(b).num);
        else { ids = shuffle(ids); if (archiveCount !== 'all') ids = ids.slice(0, archiveCount); }
        const name = (bank.find(q => q.source === src) || {}).sourceName || src;
        startQuiz(ids, 'practice', name, { bank: kind, source: src, count: ids.length });
        break;
      }
      case 'clear-mistake':
        delete state.mistakes[Number(el.dataset.id)];
        save(); render(); toast(ui('toast_mastered', 'Marked as mastered.'));
        break;
      case 'clear-all-mistakes':
        showModal(ui('clear_mistakes_title', 'Clear all mistakes?'), ui('clear_mistakes_text', 'This removes every saved wrong answer. Your statistics are not affected.'),
          ui('clear_btn', 'Clear all'), () => {
            state.mistakes = {}; save(); closeModal(); render(); toast(ui('toast_cleared', 'Mistake list cleared.'));
          }, true);
        break;
      case 'formula-tab':
        formulaTopic = el.dataset.topic; render();
        break;
      case 'formula-mode':
        formulaMode = el.dataset.mode; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'export-progress':
        exportProgress();
        break;
      case 'import-progress':
        document.getElementById('importFile').click();
        break;
      case 'sync-create':
        openSyncModal('create');
        break;
      case 'sync-restore':
        openSyncModal('restore');
        break;
      case 'sync-close':
        closeModal();
        break;
      case 'sync-do-create': {
        const login = document.getElementById('syncLogin').value.trim();
        const password = document.getElementById('syncPass').value;
        if (!login || !password) { toast(ui('sync_error', 'Check the code, login and password')); break; }
        try {
          const code = await makeSyncCode(login, password);
          if (!code) { toast(ui('sync_no_crypto', 'Open the public HTTPS version to use encryption')); break; }
          document.getElementById('syncResult').textContent = code;
          document.getElementById('syncResult').dataset.code = code;
          const copy = document.createElement('button');
          copy.className = 'btn btn-soft btn-sm';
          copy.textContent = ui('sync_copy', 'Copy code');
          copy.dataset.action = 'sync-copy';
          document.getElementById('syncResult').appendChild(document.createElement('br'));
          document.getElementById('syncResult').appendChild(copy);
          toast(ui('sync_created', 'Sync code created'));
        } catch (e) { toast(ui('sync_error', 'Check the code, login and password')); }
        break;
      }
      case 'sync-copy': {
        const code = document.getElementById('syncResult').dataset.code || '';
        try { await navigator.clipboard.writeText(code); toast('Copied'); }
        catch (e) { toast('Copy manually'); }
        break;
      }
      case 'sync-do-restore': {
        const login = document.getElementById('syncLogin').value.trim();
        const password = document.getElementById('syncPass').value;
        const code = document.getElementById('syncCode').value;
        try {
          const data = await readSyncCode(code, login, password);
          if (!data || typeof data !== 'object' || !data.progress) throw new Error('bad');
          const base = defaultState();
          state = Object.assign(base, data);
          state.settings = Object.assign(base.settings, data.settings || {});
          save(); closeModal(); render();
          toast(ui('sync_done', 'Progress restored'));
        } catch (e) { toast(ui('sync_error', 'Check the code, login and password')); }
        break;
      }
      case 'reset-progress':
        showModal(ui('reset_title', 'Reset all progress?'), ui('reset_text', 'This deletes your answers, mistakes and session history. This cannot be undone.'),
          ui('reset_btn', 'Reset everything'), () => {
            state = defaultState(); save(); closeModal(); navigate('home'); toast(ui('toast_reset', 'Progress reset.'));
          }, true);
        break;
      case 'modal-confirm': {
        const fn = modalConfirm; closeModal(); if (fn) fn();
        break;
      }
      case 'modal-cancel':
        closeModal();
        break;
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'formulaSearch') {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll('.formula-page-card').forEach(card => {
        card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'importFile' && e.target.files && e.target.files[0]) {
      importProgress(e.target.files[0]);
      e.target.value = '';
    }
    if (e.target.id === 'timerToggle') {
      config.timer = e.target.checked;
      render();
    }
  });

  document.getElementById('themeBtn').addEventListener('click', () => {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    save(); render();
  });

  document.getElementById('langBtn').addEventListener('click', () => {
    state.settings.lang = lang() === 'ru' ? 'en' : 'ru';
    save(); render();
    toast(state.settings.lang === 'ru' ? 'Язык переключён на русский' : 'Language switched to English');
  });

  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('mainNav').classList.toggle('open');
  });

  document.addEventListener('keydown', e => {
    if (view !== 'quiz' || !quiz || quiz.finished) return;
    if (e.key >= '1' && e.key <= '4') {
      const i = Number(e.key) - 1;
      if (!(quiz.mode === 'practice' && quiz.answers[quiz.ids[quiz.current]] !== undefined)) {
        quiz.answers[quiz.ids[quiz.current]] = i; render();
      }
    }
    if (e.key === 'ArrowRight') { const b = document.querySelector('[data-action="next"]'); if (b && !b.disabled) b.click(); }
    if (e.key === 'ArrowLeft') { const b = document.querySelector('[data-action="prev"]'); if (b && !b.disabled) b.click(); }
  });

  render();

  const syncParam = new URLSearchParams(location.search).get('sync');
  if (syncParam) openSyncModal('restore', syncParam);
})();
