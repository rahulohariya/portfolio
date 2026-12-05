(function() {
  'use strict';

  // ── State ──────────────────────────────────────────────────────────
  const STATE = {
    currentTask: 1,
    timer: { running: false, remaining: 20 * 60, interval: null },
    tasks: {
      1: { text: '', imageDataUrl: '', scrollTop: 0 },
      2: { text: '', scrollTop: 0 }
    },
    typingSpeed: { chars: 0, start: null, interval: null },
    zoomLevel: 1,
    selectedQ2: 0
  };
  const TARGETS = { 1: 150, 2: 250 };
  const DEFAULT_TIMES = { 1: 20 * 60, 2: 40 * 60 };

  // ── DOM refs ──────────────────────────────────────────────────────
  const $ = id => document.getElementById(id);
  const writingArea    = $('writing-area');
  const timerDisplay   = $('timer-display');
  const wordCountEl    = $('word-count');
  const charCountEl    = $('char-count');
  const paraCountEl    = $('para-count');
  const targetInfoEl   = $('target-info');
  const progressFill   = $('progress-bar-fill');
  const progressLabel  = $('progress-label');
  const uploadedImg    = $('uploaded-img');
  const uploadOverlay  = $('upload-overlay');
  const imageActions   = $('image-actions');
  const fileInput      = $('file-input');
  const autosaveEl     = $('autosave-indicator');
  const typingSpeedEl  = $('typing-speed');
  const zoomBtns       = $('zoom-btns');
  const t1Panel        = $('t1-panel');
  const t2Panel        = $('t2-panel');
  const lphLabel       = $('lph-label');

  // ── Utilities ─────────────────────────────────────────────────────
  function countWords(text) {
    return text.trim() === '' ? 0 : text.trim().split(/\s+/).filter(w => w.length > 0).length;
  }
  function countParas(text) {
    return text.trim() === '' ? 0 : text.trim().split(/\n+/).filter(p => p.trim().length > 0).length;
  }
  function formatTime(secs) {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  }
  function showToast(msg, duration = 2200) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
  }
  let autosaveTimer;
  function triggerAutosave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      saveToStorage();
      autosaveEl.classList.add('show');
      setTimeout(() => autosaveEl.classList.remove('show'), 1800);
    }, 800);
  }

  // ── Storage ───────────────────────────────────────────────────────
  function saveToStorage() {
    try {
      STATE.tasks[STATE.currentTask].text = writingArea.value;
      localStorage.setItem('ielts_state', JSON.stringify({
        currentTask: STATE.currentTask,
        tasks: STATE.tasks,
        timer: { remaining: STATE.timer.remaining },
        selectedQ2: STATE.selectedQ2
      }));
    } catch(e) {}
  }
  function loadFromStorage() {
    try {
      const raw = localStorage.getItem('ielts_state');
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.tasks) {
        STATE.tasks[1] = Object.assign(STATE.tasks[1], data.tasks[1] || {});
        STATE.tasks[2] = Object.assign(STATE.tasks[2], data.tasks[2] || {});
      }
      if (data.currentTask) STATE.currentTask = data.currentTask;
      if (data.timer && data.timer.remaining != null) STATE.timer.remaining = data.timer.remaining;
      if (data.selectedQ2 != null) STATE.selectedQ2 = data.selectedQ2;
    } catch(e) {}
  }

  // ── Timer ─────────────────────────────────────────────────────────
  function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(STATE.timer.remaining);
    const total = DEFAULT_TIMES[STATE.currentTask];
    const pct = STATE.timer.remaining / total;
    timerDisplay.classList.remove('warn', 'danger');
    if (pct <= 0.1)      timerDisplay.classList.add('danger');
    else if (pct <= 0.25) timerDisplay.classList.add('warn');
  }
  function startTimer() {
    if (STATE.timer.running) return;
    STATE.timer.running = true;
    $('btn-start').style.display = 'none';
    $('btn-pause').style.display = '';
    STATE.timer.interval = setInterval(() => {
      if (STATE.timer.remaining <= 0) {
        clearInterval(STATE.timer.interval);
        STATE.timer.running = false;
        $('btn-pause').style.display = 'none';
        $('btn-start').style.display = '';
        showToast('⏰ Time is up!', 4000);
        return;
      }
      STATE.timer.remaining--;
      updateTimerDisplay();
      if (STATE.timer.remaining === 300) showToast('⚠ 5 minutes remaining', 3000);
      if (STATE.timer.remaining === 60)  showToast('⚠ 1 minute remaining', 3000);
    }, 1000);
  }
  function pauseTimer() {
    clearInterval(STATE.timer.interval);
    STATE.timer.running = false;
    $('btn-pause').style.display = 'none';
    $('btn-start').style.display = '';
    $('btn-start').textContent = '▶ Resume';
  }
  function resetTimer() {
    clearInterval(STATE.timer.interval);
    STATE.timer.running = false;
    STATE.timer.remaining = DEFAULT_TIMES[STATE.currentTask];
    $('btn-pause').style.display = 'none';
    $('btn-start').style.display = '';
    $('btn-start').textContent = '▶ Start';
    updateTimerDisplay();
  }
  $('btn-start').addEventListener('click', startTimer);
  $('btn-pause').addEventListener('click', pauseTimer);
  $('btn-reset').addEventListener('click', resetTimer);

  // ── Word count & stats ────────────────────────────────────────────
  function updateStats() {
    const text  = writingArea.value;
    const words = countWords(text);
    const chars = text.length;
    const paras = countParas(text);
    const target = TARGETS[STATE.currentTask];

    wordCountEl.textContent = words;
    wordCountEl.className = 'stat-value' + (words >= target ? ' good' : words >= target * 0.8 ? ' warn' : '');
    charCountEl.textContent = chars;
    paraCountEl.textContent = paras;

    const pct = Math.min(100, Math.round((words / target) * 100));
    progressFill.style.width = pct + '%';
    progressFill.classList.toggle('complete', words >= target);
    progressLabel.textContent = `${words} / ${target}`;
    targetInfoEl.textContent = target + ' words min';
  }

  writingArea.addEventListener('input', () => {
    updateStats();
    triggerAutosave();
    trackTypingSpeed();
  });

  // ── Typing speed ──────────────────────────────────────────────────
  let typingStarted = false, typingStartTime, charsAtStart = 0;
  function trackTypingSpeed() {
    if (!typingStarted) {
      typingStarted = true;
      typingStartTime = Date.now();
      charsAtStart = writingArea.value.length;
      if (STATE.typingSpeed.interval) clearInterval(STATE.typingSpeed.interval);
      STATE.typingSpeed.interval = setInterval(updateTypingSpeed, 3000);
    }
  }
  function updateTypingSpeed() {
    if (!typingStarted) return;
    const elapsed = (Date.now() - typingStartTime) / 1000 / 60;
    if (elapsed < 0.05) return;
    const charsTyped = writingArea.value.length - charsAtStart;
    const wpm = Math.round((charsTyped / 5) / elapsed);
    if (wpm > 0 && wpm < 200) typingSpeedEl.textContent = wpm + ' wpm';
  }

  // ── Task switching ────────────────────────────────────────────────
  function switchTask(taskNum) {
    // Save current
    STATE.tasks[STATE.currentTask].text = writingArea.value;
    STATE.tasks[STATE.currentTask].scrollTop = writingArea.scrollTop;

    // Reset timer state for new task
    clearInterval(STATE.timer.interval);
    STATE.timer.running = false;
    STATE.timer.remaining = DEFAULT_TIMES[taskNum];
    $('btn-pause').style.display = 'none';
    $('btn-start').style.display = '';
    $('btn-start').textContent = '▶ Start';

    STATE.currentTask = taskNum;

    // Restore text
    writingArea.value = STATE.tasks[taskNum].text;

    // Update panels
    const isT1 = taskNum === 1;
    t1Panel.style.display = isT1 ? 'block' : 'none';
    t2Panel.style.display = isT1 ? 'none' : 'block';
    lphLabel.textContent = isT1 ? 'Question — Academic Task 1' : 'Question — Academic Task 2';
    zoomBtns.style.display = isT1 && uploadedImg.style.display !== 'none' ? '' : 'none';

    // Tab highlight
    document.querySelectorAll('.task-tab').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.task) === taskNum);
    });

    updateTimerDisplay();
    updateStats();

    // Restore Q2 question display when switching to Task 2
    if (!isT1) {
      const saved = STATE.tasks[2] && STATE.tasks[2].questionRaw;
      if (saved) {
        t2PasteTextarea.value = saved;
        applyT2Question(saved);
      }
    }

    // Typing speed reset
    typingStarted = false;
    typingSpeedEl.textContent = '';

    setTimeout(() => { writingArea.scrollTop = STATE.tasks[taskNum].scrollTop || 0; }, 0);
    saveToStorage();
  }

  document.querySelectorAll('.task-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTask(parseInt(btn.dataset.task)));
  });

  // ── Image upload ──────────────────────────────────────────────────
  function setImage(dataUrl) {
    uploadedImg.src = dataUrl;
    uploadedImg.style.display = 'block';
    uploadOverlay.style.display = 'none';
    imageActions.style.display = 'flex';
    zoomBtns.style.display = '';
    STATE.tasks[1].imageDataUrl = dataUrl;
    applyZoom();
    saveToStorage();
  }
  function clearImage() {
    uploadedImg.src = '';
    uploadedImg.style.display = 'none';
    uploadOverlay.style.display = 'flex';
    imageActions.style.display = 'none';
    zoomBtns.style.display = 'none';
    STATE.tasks[1].imageDataUrl = '';
    STATE.zoomLevel = 1;
    saveToStorage();
  }

  uploadOverlay.addEventListener('click', () => fileInput.click());
  $('replace-img-btn').addEventListener('click', () => fileInput.click());
  $('remove-img-btn').addEventListener('click', clearImage);

  fileInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setImage(ev.target.result);
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  // Drag & drop
  const imageContainer = document.getElementById('image-container');
  imageContainer.addEventListener('dragover', e => { e.preventDefault(); imageContainer.classList.add('drag-over'); });
  imageContainer.addEventListener('dragleave', ()=> imageContainer.classList.remove('drag-over'));
  imageContainer.addEventListener('drop', e => {
    e.preventDefault();
    imageContainer.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = ev => setImage(ev.target.result);
    reader.readAsDataURL(file);
  });

  // ── Zoom ──────────────────────────────────────────────────────────
  function applyZoom() {
    uploadedImg.style.transform = `scale(${STATE.zoomLevel})`;
    uploadedImg.style.transformOrigin = 'top left';
  }
  $('zoom-in').addEventListener('click', () => {
    STATE.zoomLevel = Math.min(3, parseFloat((STATE.zoomLevel + 0.2).toFixed(1)));
    applyZoom();
  });
  $('zoom-out').addEventListener('click', () => {
    STATE.zoomLevel = Math.max(0.4, parseFloat((STATE.zoomLevel - 0.2).toFixed(1)));
    applyZoom();
  });
  $('zoom-reset').addEventListener('click', () => { STATE.zoomLevel = 1; applyZoom(); });

  // ── Task 2 question selection ─────────────────────────────────────
  // Task 2 question area
  const t2PasteTextarea = $('t2-paste-textarea');
  const t2DisplayContent = $('t2-display-content');
  const t2EmptyMsg = $('t2-empty-msg');
  const t2dTopic = $('t2d-topic');
  const t2dInstr = $('t2d-instr');

  const T2_SAMPLES = [
    'Some people believe that technology has made people less creative. Others disagree. Discuss both views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
    'In many countries, the gap between the rich and the poor is increasing. What are the causes of this problem, and what measures can be taken to reduce it?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
    'Some people think that it is more important to spend money on roads and motorways than on public transport. To what extent do you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
    'The world is experiencing a dramatic increase in population. This is causing problems not only for poor, undeveloped countries but also for industrialised and developing nations. Discuss some possible solutions to this problem.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.'
  ];

  function applyT2Question(rawText) {
    if (!rawText || !rawText.trim()) return;
    const parts = rawText.trim().split(/\n\n+/);
    const topic = parts[0].trim();
    const instr = parts.slice(1).join('\n\n').trim() || 'Give reasons for your answer and include any relevant examples from your own knowledge or experience.';
    t2dTopic.textContent = topic;
    t2dInstr.textContent = instr;
    t2EmptyMsg.style.display = 'none';
    t2DisplayContent.style.display = 'block';
    STATE.tasks[2].questionRaw = rawText;
    saveToStorage();
  }

  function clearT2Question() {
    t2PasteTextarea.value = '';
    t2DisplayContent.style.display = 'none';
    t2EmptyMsg.style.display = 'block';
    document.querySelectorAll('.sample-q').forEach(el => el.classList.remove('active-q'));
    STATE.tasks[2].questionRaw = '';
    saveToStorage();
  }

  $('t2-apply-btn').addEventListener('click', () => {
    const val = t2PasteTextarea.value.trim();
    if (!val) { showToast('Please paste or type a question first'); return; }
    applyT2Question(val);
    showToast('Question applied');
  });

  $('t2-clear-btn2').addEventListener('click', clearT2Question);

  document.querySelectorAll('.sample-q').forEach((el, i) => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.sample-q').forEach(s => s.classList.remove('active-q'));
      el.classList.add('active-q');
      t2PasteTextarea.value = T2_SAMPLES[i];
      applyT2Question(T2_SAMPLES[i]);
      STATE.selectedQ2 = i;
      showToast('Sample question loaded');
    });
  });

  // Task 1 custom prompt
  $('use-t1-prompt').addEventListener('click', () => {
    const val = $('t1-custom-prompt').value.trim();
    if (!val) return;
    $('t1-prompt').textContent = val;
    $('t1-sub-prompt').textContent = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
    showToast('Task 1 prompt updated');
  });

  // ── Download essay ────────────────────────────────────────────────
  $('download-btn').addEventListener('click', () => {
    const text = writingArea.value;
    if (!text.trim()) { showToast('Nothing to save yet'); return; }
    const task  = STATE.currentTask === 1 ? 'Task1' : 'Task2';
    const words = countWords(text);
    const header = `IELTS Academic Writing ${task === 'Task1' ? 'Task 1' : 'Task 2'}\nDate: ${new Date().toLocaleDateString()}\nWord Count: ${words}\n${'─'.repeat(50)}\n\n`;
    const blob = new Blob([header + text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `IELTS_${task}_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    showToast('Essay downloaded');
  });

  // ── Fullscreen ────────────────────────────────────────────────────
  $('fullscreen-btn').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      $('fullscreen-btn').textContent = '⛶ Exit';
    } else {
      document.exitFullscreen();
      $('fullscreen-btn').textContent = '⛶ Fullscreen';
    }
  });

  // ── Prevent autocorrect on writing area ──────────────────────────
  writingArea.addEventListener('keydown', e => {
    // Allow Tab to insert spaces
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = writingArea.selectionStart;
      const end   = writingArea.selectionEnd;
      writingArea.value = writingArea.value.substring(0, start) + '    ' + writingArea.value.substring(end);
      writingArea.selectionStart = writingArea.selectionEnd = start + 4;
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      saveToStorage();
      autosaveEl.classList.add('show');
      setTimeout(() => autosaveEl.classList.remove('show'), 1800);
      showToast('Saved');
    }
    if ((e.ctrlKey || e.metaKey) && e.key === '1') { e.preventDefault(); switchTask(1); }
    if ((e.ctrlKey || e.metaKey) && e.key === '2') { e.preventDefault(); switchTask(2); }
  });

  // ── Init ──────────────────────────────────────────────────────────
  loadFromStorage();

  // Restore UI from state
  const ct = STATE.currentTask;
  t1Panel.style.display = ct === 1 ? '' : 'none';
  t2Panel.style.display = ct === 2 ? '' : 'none';
  lphLabel.textContent  = ct === 1 ? 'Question — Academic Task 1' : 'Question — Academic Task 2';
  document.querySelectorAll('.task-tab').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.task) === ct);
  });

  writingArea.value = STATE.tasks[ct].text || '';
  t1Panel.style.display = ct === 1 ? 'block' : 'none';
  t2Panel.style.display = ct === 2 ? 'block' : 'none';

  // Restore image
  if (STATE.tasks[1].imageDataUrl) {
    uploadedImg.src = STATE.tasks[1].imageDataUrl;
    uploadedImg.style.display = 'block';
    uploadOverlay.style.display = 'none';
    imageActions.style.display = 'flex';
    if (ct === 1) zoomBtns.style.display = '';
  }

  // Restore Q2 question from storage
  if (STATE.tasks[2] && STATE.tasks[2].questionRaw) {
    t2PasteTextarea.value = STATE.tasks[2].questionRaw;
    applyT2Question(STATE.tasks[2].questionRaw);
    if (STATE.selectedQ2 >= 0) {
      document.querySelectorAll('.sample-q')[STATE.selectedQ2]?.classList.add('active-q');
    }
  }

  updateTimerDisplay();
  updateStats();

  // Focus writing area on load
  setTimeout(() => writingArea.focus(), 200);

})();
