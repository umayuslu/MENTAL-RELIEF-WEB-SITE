 (function () {
  'use strict';

  var modal = document.getElementById('auth-modal');
  var btnJoin = document.getElementById('btn-join');
  var btnLogin = document.getElementById('btn-login');
  var btnRegister = document.getElementById('btn-register');
  var ctaJoin = document.getElementById('cta-join');
  var modalClose = document.getElementById('modal-close');
  var showRegister = document.getElementById('show-register');
  var showLogin = document.getElementById('show-login');
  var loginView = document.getElementById('login-view');
  var registerView = document.getElementById('register-view');
  var modalTitle = document.getElementById('modal-title');

  var landingView = document.getElementById('landing-view');
  var dashboardView = document.getElementById('dashboard-view');
  var btnLogout = document.getElementById('btn-logout');
  var navHome = document.getElementById('nav-home');

  // Dashboard tabs & dynamic content
  var tabFeed = document.getElementById('tab-feed');
  var tabRoutine = document.getElementById('tab-routine');
  var tabEvidence = document.getElementById('tab-evidence');
  var panelFeed = document.getElementById('tab-panel-feed');
  var panelRoutine = document.getElementById('tab-panel-routine');
  var panelEvidence = document.getElementById('tab-panel-evidence');
  var routineList = document.getElementById('routine-list');
  var newTaskInput = document.getElementById('new-task-input');
  var addTaskBtn = document.getElementById('add-task-btn');
  var evidenceInput = document.getElementById('evidence-input');
  var evidenceDropzone = document.getElementById('evidence-dropzone');
  var evidenceDropzoneText = document.getElementById('evidence-dropzone-text');
  var evidenceGallery = document.getElementById('evidence-gallery');
  var taskMessage = document.getElementById('task-validation-message');

  // Social Feed
  var feedPostText = document.getElementById('feed-post-text');
  var feedPostBtn = document.getElementById('feed-post-btn');
  var feedList = document.getElementById('feed-list');
  var progressText = document.getElementById('progress-text');
  var progressFill = document.getElementById('progress-fill');
  var streakCounter = document.getElementById('streak-counter');

  // Lightbox elements
  var lightbox = document.getElementById('lightbox');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxImage = document.getElementById('lightbox-image');
  var lightboxMeta = document.getElementById('lightbox-meta');

  /* Urge Surfing (ERP) */
  var urgeDurationSelect = document.getElementById('urge-duration');
  var urgeHitBtn = document.getElementById('urge-hit-btn');
  var urgeCountdown = document.getElementById('urge-countdown');
  var urgePrompt = document.getElementById('urge-prompt');
  var urgeEnd = document.getElementById('urge-end');
  var urgeYesBtn = document.getElementById('urge-yes-btn');
  var urgeNoBtn = document.getElementById('urge-no-btn');

  /* SOS Calming (breathing) */
  var sosOpenBtn = document.getElementById('sos-open-btn');
  var sosOverlay = document.getElementById('sos-modal');
  var sosCloseBtn = document.getElementById('sos-close-btn');
  var sosCircle = document.getElementById('sos-circle');
  var sosPhaseTitle = document.getElementById('sos-phase-title');
  var sosPhaseSeconds = document.getElementById('sos-phase-seconds');
  var sosInstruction = document.getElementById('sos-instruction');

  var isLoggedIn = !!(window.MindReliefAuth && window.MindReliefAuth.getCurrentUser && window.MindReliefAuth.getCurrentUser());
  var forceLanding = typeof window !== 'undefined' && window.location && window.location.search && window.location.search.indexOf('landing=1') !== -1;

  function applyAuthState() {
    if (landingView && dashboardView) {
      var showLanding = !isLoggedIn || forceLanding;
      if (!showLanding) {
        landingView.style.display = 'none';
        dashboardView.style.display = 'block';
        dashboardView.classList.remove('view-fade-in');
        dashboardView.offsetHeight;
        dashboardView.classList.add('view-fade-in');
      } else {
        dashboardView.style.display = 'none';
        landingView.style.display = 'block';
        landingView.classList.remove('view-fade-in');
        landingView.offsetHeight;
        landingView.classList.add('view-fade-in');
      }
    }

    var showLanding = !isLoggedIn || forceLanding;
    if (btnLogin) btnLogin.style.display = showLanding ? 'inline-flex' : 'none';
    if (btnRegister) btnRegister.style.display = showLanding ? 'inline-flex' : 'none';
    if (btnJoin) btnJoin.style.display = showLanding ? 'inline-flex' : 'none';
    if (ctaJoin) ctaJoin.style.display = showLanding ? 'inline-flex' : 'none';
    if (btnLogout) {
      btnLogout.style.display = showLanding ? 'none' : 'inline-flex';
    }

    if (sosOpenBtn) {
      sosOpenBtn.style.display = showLanding ? 'none' : 'inline-flex';
    }

    if (showLanding) {
      // If user navigates back to landing/logout, stop any running supportive modules.
      try { if (typeof stopUrgeTimerUI === 'function') stopUrgeTimerUI(); } catch (e) {}
      try { if (typeof stopSOS === 'function') stopSOS(); } catch (e) {}
    }

    if (!showLanding && panelFeed && panelRoutine && panelEvidence) {
      initDashboard();
    }
  }

  function openModal(mode) {
    if (!modal) return;
    var target = mode || 'login';
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (target === 'register') showRegisterView();
    else showLoginView();
  }

  function closeModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function showLoginView() {
    if (loginView && registerView) {
      loginView.hidden = false;
      registerView.hidden = true;
    }
    if (modalTitle) {
      modalTitle.textContent = 'Welcome back';
    }
  }

  function showRegisterView() {
    if (loginView && registerView) {
      loginView.hidden = true;
      registerView.hidden = false;
    }
    if (modalTitle) {
      modalTitle.textContent = 'Üye Ol';
    }
  }

  if (btnJoin) btnJoin.addEventListener('click', function () { openModal('login'); });
  if (ctaJoin) ctaJoin.addEventListener('click', function () { openModal('login'); });
  if (btnLogin) btnLogin.addEventListener('click', function () { openModal('login'); });
  if (btnRegister) btnRegister.addEventListener('click', function () { openModal('register'); });
  if (modalClose) modalClose.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  if (showRegister) showRegister.addEventListener('click', showRegisterView);
  if (showLogin) showLogin.addEventListener('click', showLoginView);

  if (navHome) {
    navHome.addEventListener('click', function (e) {
      e.preventDefault();
      if (!isLoggedIn) {
        if (landingView) landingView.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (btnLogout) {
    btnLogout.addEventListener('click', function () {
      if (window.MindReliefAuth && window.MindReliefAuth.logout) {
        window.MindReliefAuth.logout();
      }
      isLoggedIn = false;
      applyAuthState();
      closeModal();
      if (landingView) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  /* Tabs inside dashboard: only one tab visible at a time (display block/none) */
  function setActiveTab(target) {
    if (!tabFeed || !tabRoutine || !tabEvidence || !panelFeed || !panelRoutine || !panelEvidence) return;

    var isFeed = target === 'feed';
    var isRoutine = target === 'routine';
    var isEvidence = target === 'evidence';

    tabFeed.classList.toggle('is-active', isFeed);
    tabRoutine.classList.toggle('is-active', isRoutine);
    tabEvidence.classList.toggle('is-active', isEvidence);

    tabFeed.setAttribute('aria-selected', String(isFeed));
    tabRoutine.setAttribute('aria-selected', String(isRoutine));
    tabEvidence.setAttribute('aria-selected', String(isEvidence));

    panelFeed.style.display = isFeed ? 'block' : 'none';
    panelRoutine.style.display = isRoutine ? 'block' : 'none';
    panelEvidence.style.display = isEvidence ? 'block' : 'none';

    panelFeed.hidden = !isFeed;
    panelRoutine.hidden = !isRoutine;
    panelEvidence.hidden = !isEvidence;
  }

  if (tabRoutine) {
    tabRoutine.addEventListener('click', function () {
      setActiveTab('routine');
    });
  }

  if (tabFeed) {
    tabFeed.addEventListener('click', function () {
      setActiveTab('feed');
    });
  }

  if (tabEvidence) {
    tabEvidence.addEventListener('click', function () {
      setActiveTab('evidence');
    });
  }

  /* Login form */
  var loginForm = document.getElementById('login-form');
  var loginMessage = document.getElementById('login-message');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('modal-email').value.trim();
      var sifre = document.getElementById('modal-password').value;
      if (!email || !sifre) {
        loginMessage.textContent = 'Lütfen e-posta ve şifreyi girin.';
        loginMessage.className = 'form-message form-message-error';
        return;
      }
      if (email.indexOf('@') === -1) {
        loginMessage.textContent = 'Geçerli bir e-posta adresi girin (@ içermelidir).';
        loginMessage.className = 'form-message form-message-error';
        return;
      }
      var result = window.MindReliefAuth.login(email, sifre);
      if (result.ok) {
        loginMessage.textContent = 'Giriş başarılı.';
        loginMessage.className = 'form-message form-message-success';
        isLoggedIn = true;
        setTimeout(function () {
          closeModal();
          applyAuthState();
        }, 600);
      } else {
        loginMessage.textContent = result.message || 'E-posta veya şifre hatalı.';
        loginMessage.className = 'form-message form-message-error';
      }
    });
  }

  /* Register form */
  var registerForm = document.getElementById('register-form');
  var registerMessage = document.getElementById('register-message');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ad = document.getElementById('modal-ad').value.trim();
      var soyad = document.getElementById('modal-soyad').value.trim();
      var email = document.getElementById('modal-reg-email').value.trim();
      var sifre = document.getElementById('modal-reg-password').value;
      var sifre2 = document.getElementById('modal-reg-password2').value;
      if (!ad || !soyad || !email || !sifre || !sifre2) {
        registerMessage.textContent = 'Lütfen tüm alanları doldurun.';
        registerMessage.className = 'form-message form-message-error';
        return;
      }
      if (sifre.length < 6) {
        registerMessage.textContent = 'Şifre en az 6 karakter olmalıdır.';
        registerMessage.className = 'form-message form-message-error';
        return;
      }
      if (sifre !== sifre2) {
        registerMessage.textContent = 'Şifreler eşleşmiyor.';
        registerMessage.className = 'form-message form-message-error';
        return;
      }
      var result = window.MindReliefAuth.register(ad, soyad, email, sifre);
      if (result.ok) {
        registerMessage.textContent = 'Kayıt başarılı. Giriş yapabilirsiniz.';
        registerMessage.className = 'form-message form-message-success';
        setTimeout(function () {
          showLoginView();
          registerMessage.textContent = '';
        }, 1200);
      } else {
        registerMessage.textContent = result.message || 'Bu e-posta zaten kayıtlı.';
        registerMessage.className = 'form-message form-message-error';
      }
    });
  }

  /* Daily Routine (localStorage + Daily progress + Streak) */
  var TASKS_PREFIX = 'mindrelief_tasks_';
  var COMPLETED_DAYS_KEY = 'mindrelief_completed_days';

  // 5 tasks so progress can show like "3/5 Completed"
  var DEFAULT_TASKS = [
    { text: 'Sabah rutini – nefes egzersizi' },
    { text: 'Düşünce günlüğü – 5 dakika yaz' },
    { text: 'Akşam gevşeme – kısa yürüyüş' },
    { text: 'Mindful nefes – 2 dakika' },
    { text: 'Şükran notu – 3 madde' }
  ];

  var tasks = [];
  var currentTasksDateKey = null;
  var routineBound = false;

  function pad2(n) {
    return n.toString().padStart(2, '0');
  }

  function formatDateKey(date) {
    var y = date.getFullYear();
    var m = pad2(date.getMonth() + 1);
    var d = pad2(date.getDate());
    return y + '-' + m + '-' + d;
  }

  function getTodayKey() {
    return formatDateKey(new Date());
  }

  function addDaysKey(dateKey, delta) {
    var parts = dateKey.split('-').map(function (x) { return parseInt(x, 10); });
    var dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + delta);
    return formatDateKey(dt);
  }

  function uid() {
    try {
      if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    } catch (e) {}
    return String(Date.now()) + '_' + Math.random().toString(16).slice(2);
  }

  function safeParseJSON(raw) {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function tasksStorageKey(dateKey) {
    return TASKS_PREFIX + dateKey;
  }

  function loadTasksForToday() {
    currentTasksDateKey = getTodayKey();
    var key = tasksStorageKey(currentTasksDateKey);
    var parsed = safeParseJSON(localStorage.getItem(key));

    if (parsed && Array.isArray(parsed.tasks)) {
      tasks = parsed.tasks;
      return;
    }

    // First time today: seed defaults and persist them.
    tasks = DEFAULT_TASKS.map(function (t) {
      return { id: uid(), text: t.text, done: false, createdAt: Date.now() };
    });
    saveTasksForToday();
  }

  function saveTasksForToday() {
    if (!currentTasksDateKey) return;
    var key = tasksStorageKey(currentTasksDateKey);
    localStorage.setItem(key, JSON.stringify({ tasks: tasks, updatedAt: Date.now() }));
  }

  function loadCompletedDaysSet() {
    var raw = localStorage.getItem(COMPLETED_DAYS_KEY);
    var parsed = safeParseJSON(raw);
    if (!Array.isArray(parsed)) return new Set();
    var set = new Set(parsed.filter(function (d) { return typeof d === 'string'; }));
    return set;
  }

  function saveCompletedDaysSet(set) {
    localStorage.setItem(COMPLETED_DAYS_KEY, JSON.stringify(Array.from(set)));
  }

  function computeStreak(completedSet, endDateKey) {
    if (!completedSet.has(endDateKey)) return 0;
    var streak = 0;
    var cursor = endDateKey;
    while (completedSet.has(cursor)) {
      streak += 1;
      cursor = addDaysKey(cursor, -1);
    }
    return streak;
  }

  function updateGamificationUI() {
    var total = tasks.length;
    var completed = tasks.reduce(function (acc, t) { return acc + (t.done ? 1 : 0); }, 0);

    if (progressText) progressText.textContent = total > 0 ? (completed + '/' + total + ' Completed') : '0/0 Completed';
    var pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    if (progressFill) progressFill.style.width = pct + '%';
    var progressBarEl = progressFill && progressFill.parentElement ? progressFill.parentElement : null;
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(pct));

    var todayCompleted = total > 0 && completed === total;
    var todayKey = currentTasksDateKey || getTodayKey();

    var completedSet = loadCompletedDaysSet();
    if (todayCompleted) completedSet.add(todayKey);
    else completedSet.delete(todayKey);
    saveCompletedDaysSet(completedSet);

    var endKey = todayCompleted ? todayKey : addDaysKey(todayKey, -1);
    var streak = computeStreak(completedSet, endKey);
    if (streakCounter) streakCounter.textContent = streak + ' Days' + (streak > 0 ? ' 🔥' : '');
  }

  function renderTasks() {
    if (!routineList) return;
    routineList.innerHTML = '';

    tasks.forEach(function (task) {
      var li = document.createElement('li');
      li.className = 'routine-item';
      li.dataset.taskId = task.id;

      var label = document.createElement('label');
      label.className = 'routine-label';

      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.dataset.taskId = task.id;
      checkbox.checked = !!task.done;

      var span = document.createElement('span');
      span.textContent = task.text;

      label.appendChild(checkbox);
      label.appendChild(span);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'task-delete-btn';
      delBtn.setAttribute('aria-label', 'Görevi sil');
      delBtn.textContent = '×';

      li.appendChild(label);
      li.appendChild(delBtn);
      routineList.appendChild(li);
    });

    updateGamificationUI();
  }

  function bindRoutineListenersOnce() {
    if (!routineList || routineBound) return;
    routineBound = true;

    if (addTaskBtn) {
      addTaskBtn.addEventListener('click', function () {
        var value = newTaskInput ? newTaskInput.value.trim() : '';
        if (!value) {
          if (taskMessage) {
            taskMessage.textContent = 'Lütfen boş olmayan bir görev girin.';
            taskMessage.className = 'form-message form-message-error';
          }
          if (newTaskInput) newTaskInput.focus();
          return;
        }
        if (taskMessage) {
          taskMessage.textContent = '';
          taskMessage.className = 'form-message';
        }

        tasks.push({ id: uid(), text: value, done: false, createdAt: Date.now() });
        saveTasksForToday();
        renderTasks();

        if (newTaskInput) {
          newTaskInput.value = '';
          newTaskInput.focus();
        }
      });
    }

    if (newTaskInput) {
      newTaskInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (addTaskBtn) addTaskBtn.click();
        }
      });
    }

    routineList.addEventListener('change', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'INPUT' || t.type !== 'checkbox') return;
      var taskId = t.dataset.taskId;
      if (!taskId) return;

      var found = tasks.find(function (x) { return x.id === taskId; });
      if (!found) return;
      found.done = !!t.checked;
      saveTasksForToday();
      updateGamificationUI();
    });

    routineList.addEventListener('click', function (e) {
      if (!e.target || !e.target.classList.contains('task-delete-btn')) return;
      var item = e.target.closest('.routine-item');
      if (!item) return;
      var taskId = item.dataset.taskId;
      if (!taskId) return;

      tasks = tasks.filter(function (x) { return x.id !== taskId; });
      saveTasksForToday();
      renderTasks();
    });
  }

  function ensureRoutineInitialized() {
    if (!routineList) return;
    bindRoutineListenersOnce();
    loadTasksForToday();
    renderTasks();
  }

  /* Evidence Gallery (upload + notes + localStorage + canvas compression) */
  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function formatEvidenceTimestamp(date) {
    var h = pad2(date.getHours());
    var m = pad2(date.getMinutes());
    var day = date.getDate();
    var month = MONTH_NAMES[date.getMonth()];
    return h + ':' + m + ' - ' + day + ' ' + month;
  }

  var EVIDENCE_KEY = 'mindrelief_evidence';
  var evidenceBound = false;
  var evidenceList = [];

  function loadEvidenceFromStorage() {
    var parsed = safeParseJSON(localStorage.getItem(EVIDENCE_KEY));
    if (!Array.isArray(parsed)) return [];
    var list = parsed.filter(function (x) { return x && typeof x.dataUrl === 'string'; });
    list.sort(function (a, b) {
      var ta = a && a.timestampISO ? new Date(a.timestampISO).getTime() : 0;
      var tb = b && b.timestampISO ? new Date(b.timestampISO).getTime() : 0;
      return tb - ta;
    });
    return list;
  }

  function saveEvidenceToStorage(list) {
    localStorage.setItem(EVIDENCE_KEY, JSON.stringify(list));
  }

  function renderEvidenceList() {
    if (!evidenceGallery) return;
    evidenceGallery.innerHTML = '';

    if (!evidenceList.length) {
      var empty = document.createElement('p');
      empty.textContent = 'Henüz kanıt eklenmedi. Bir fotoğraf yükleyebilirsin.';
      empty.style.color = 'var(--charcoal-muted)';
      empty.style.fontSize = '0.95rem';
      empty.style.marginTop = '1rem';
      evidenceGallery.appendChild(empty);
      return;
    }

    evidenceList.forEach(function (ev) {
      var wrapper = document.createElement('div');
      wrapper.className = 'evidence-item evidence-item-saved';
      wrapper.dataset.evidenceId = ev.id;

      var img = document.createElement('img');
      img.className = 'evidence-thumb evidence-thumb-click';
      img.src = ev.dataUrl;
      img.alt = 'Evidence photo';

      var noteEl = document.createElement('p');
      noteEl.className = 'evidence-note';
      noteEl.textContent = ev.note || '';

      var meta = document.createElement('div');
      meta.className = 'evidence-meta';
      meta.textContent = ev.timestampText || '';

      wrapper.appendChild(img);
      wrapper.appendChild(noteEl);
      wrapper.appendChild(meta);
      evidenceGallery.appendChild(wrapper);
    });
  }

  function openLightbox(evidenceObj) {
    if (!lightbox || !lightboxImage || !lightboxMeta) return;
    lightboxImage.src = evidenceObj.dataUrl;
    lightboxImage.alt = 'Evidence photo';

    // Use textContent to avoid HTML injection.
    var metaText = '';
    if (evidenceObj.note) metaText += evidenceObj.note + '\n';
    metaText += evidenceObj.timestampText || '';
    lightboxMeta.textContent = metaText;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  function compressImageToBase64(file, maxSize, quality) {
    maxSize = maxSize || 900;
    quality = typeof quality === 'number' ? quality : 0.78;
    return new Promise(function (resolve, reject) {
      var objectUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var scale = Math.min(1, maxSize / Math.max(w, h));
          var newW = Math.max(1, Math.round(w * scale));
          var newH = Math.max(1, Math.round(h * scale));

          var canvas = document.createElement('canvas');
          canvas.width = newW;
          canvas.height = newH;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, newW, newH);
          var dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        } catch (e) {
          reject(e);
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      };
      img.onerror = function (e) {
        URL.revokeObjectURL(objectUrl);
        reject(e);
      };
      img.src = objectUrl;
    });
  }

  function createEvidenceDraftCard(file) {
    if (!evidenceGallery) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'evidence-item evidence-item-draft';

    var url = URL.createObjectURL(file);
    var img = document.createElement('img');
    img.className = 'evidence-thumb evidence-thumb-preview';
    img.src = url;
    img.alt = file.name || 'Evidence photo';

    var noteLabel = document.createElement('label');
    noteLabel.className = 'evidence-note-label';
    noteLabel.textContent = 'Add a note about how you feel...';

    var noteInput = document.createElement('textarea');
    noteInput.className = 'evidence-note-input';
    noteInput.placeholder = 'How do you feel? (Add a note...)';
    noteInput.rows = 2;

    var noteError = document.createElement('p');
    noteError.className = 'form-message form-message-error';
    noteError.style.display = 'none';
    noteError.style.marginBottom = '0.5rem';

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'btn-save-note';
    saveBtn.textContent = 'Compressing...';
    saveBtn.disabled = true;

    wrapper.appendChild(img);
    wrapper.appendChild(noteLabel);
    wrapper.appendChild(noteInput);
    wrapper.appendChild(noteError);
    wrapper.appendChild(saveBtn);
    evidenceGallery.appendChild(wrapper);

    // Compress right away for quota safety.
    var compressedDataUrl = null;
    compressImageToBase64(file, 900, 0.78).then(function (dataUrl) {
      compressedDataUrl = dataUrl;
      img.src = dataUrl;
      try { URL.revokeObjectURL(url); } catch (e) {}
      saveBtn.textContent = 'Save Evidence';
      saveBtn.disabled = false;
    }).catch(function () {
      noteError.textContent = 'Fotoğraf sıkıştırılamadı. Lütfen başka bir dosya deneyin.';
      noteError.style.display = 'block';
      try { URL.revokeObjectURL(url); } catch (e) {}
      saveBtn.textContent = 'Save Evidence';
      saveBtn.disabled = true;
    });

    saveBtn.addEventListener('click', function () {
      if (!compressedDataUrl) return;
      var noteText = (noteInput.value || '').trim();
      if (!noteText) {
        noteError.textContent = 'Lütfen notunu yaz.';
        noteError.style.display = 'block';
        noteInput.focus();
        return;
      }
      noteError.style.display = 'none';
      saveBtn.disabled = true;

      var savedAt = new Date();
      var evidenceObj = {
        id: uid(),
        dataUrl: compressedDataUrl,
        note: noteText,
        timestampISO: savedAt.toISOString(),
        timestampText: formatEvidenceTimestamp(savedAt)
      };

      evidenceList.push(evidenceObj);
      evidenceList.sort(function (a, b) {
        var ta = a && a.timestampISO ? new Date(a.timestampISO).getTime() : 0;
        var tb = b && b.timestampISO ? new Date(b.timestampISO).getTime() : 0;
        return tb - ta;
      });
      saveEvidenceToStorage(evidenceList);

      // Convert draft card to saved card.
      wrapper.classList.remove('evidence-item-draft');
      wrapper.classList.add('evidence-item-saved');
      wrapper.dataset.evidenceId = evidenceObj.id;
      wrapper.innerHTML = '';

      var savedImg = document.createElement('img');
      savedImg.className = 'evidence-thumb evidence-thumb-click';
      savedImg.src = evidenceObj.dataUrl;
      savedImg.alt = 'Evidence photo';

      var savedNote = document.createElement('p');
      savedNote.className = 'evidence-note';
      savedNote.textContent = evidenceObj.note;

      var savedMeta = document.createElement('div');
      savedMeta.className = 'evidence-meta';
      savedMeta.textContent = evidenceObj.timestampText;

      wrapper.appendChild(savedImg);
      wrapper.appendChild(savedNote);
      wrapper.appendChild(savedMeta);

      // Keep lightbox current
      saveBtn.disabled = false;
    });
  }

  function handleEvidenceFiles(files) {
    if (!files || !files.length) return;
    Array.prototype.forEach.call(files, function (file) {
      if (file && file.type && file.type.indexOf('image') === 0) {
        createEvidenceDraftCard(file);
      }
    });
  }

  function bindEvidenceListenersOnce() {
    if (!evidenceDropzone || !evidenceInput || evidenceBound) return;
    evidenceBound = true;

    var defaultDropText = evidenceDropzoneText ? evidenceDropzoneText.textContent : 'Sürükle bırak veya tıklayarak fotoğraf seçin.';

    evidenceDropzone.addEventListener('click', function () {
      evidenceInput.click();
    });

    ['dragenter', 'dragover'].forEach(function (eventName) {
      evidenceDropzone.addEventListener(eventName, function (e) {
        e.preventDefault();
        e.stopPropagation();
        evidenceDropzone.classList.add('is-dragover');
        if (evidenceDropzoneText) evidenceDropzoneText.textContent = 'Drop your photo here';
      });
    });

    ['dragleave', 'drop'].forEach(function (eventName) {
      evidenceDropzone.addEventListener(eventName, function (e) {
        e.preventDefault();
        e.stopPropagation();
        evidenceDropzone.classList.remove('is-dragover');
        if (evidenceDropzoneText) evidenceDropzoneText.textContent = defaultDropText;
      });
    });

    evidenceDropzone.addEventListener('drop', function (e) {
      var dt = e.dataTransfer;
      if (dt && dt.files) {
        handleEvidenceFiles(dt.files);
      }
    });

    evidenceInput.addEventListener('change', function (e) {
      handleEvidenceFiles(e.target.files);
      evidenceInput.value = '';
    });

    if (evidenceGallery) {
      evidenceGallery.addEventListener('click', function (e) {
        var img = e.target && e.target.classList && e.target.classList.contains('evidence-thumb-click') ? e.target : null;
        if (!img) return;
        var card = img.closest('.evidence-item');
        if (!card) return;
        var evidenceId = card.dataset.evidenceId;
        if (!evidenceId) return;
        var found = evidenceList.find(function (x) { return x.id === evidenceId; });
        if (!found) return;
        openLightbox(found);
      });
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }
  }

  function ensureEvidenceInitialized() {
    if (!evidenceGallery) return;
    bindEvidenceListenersOnce();
    evidenceList = loadEvidenceFromStorage();
    renderEvidenceList();
  }

  /* ---------------- Social Feed (Topluluk Akışı) ---------------- */
  var FEED_KEY = 'mindrelief_social_posts_v1';
  var feedPosts = [];
  var feedBound = false;

  var FEED_DEFAULT_MOCK = [
    { authorName: 'Ayşe', content: 'Yataktan çıkmak bugün zordu ama başardım!', createdAgoMin: 5 },
    { authorName: 'Kerem', content: 'Ocağı kontrol etmeden evden çıktım!', createdAgoMin: 18 },
    { authorName: 'Merve', content: 'Bir düşünceyi fark ettim ve daha yumuşak davrandım.', createdAgoMin: 42 }
  ];

  function initialsFromName(name) {
    var trimmed = (name || '').trim();
    if (!trimmed) return 'U';
    var parts = trimmed.split(/\s+/).filter(Boolean);
    var first = parts[0] ? parts[0][0] : '';
    var second = parts[1] ? parts[1][0] : '';
    var out = (first + second).toUpperCase();
    return out || first.toUpperCase() || 'U';
  }

  function relativeTurkishTime(createdAtISO) {
    var thenMs = createdAtISO ? new Date(createdAtISO).getTime() : 0;
    if (!thenMs) return 'az önce';
    var diffSec = Math.max(0, Math.floor((Date.now() - thenMs) / 1000));
    if (diffSec < 30) return 'az önce';
    if (diffSec < 60) return diffSec + 'sn önce';
    var diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return diffMin + 'dk önce';
    var diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return diffHour + 's önce';
    var diffDay = Math.floor(diffHour / 24);
    return diffDay + 'g önce';
  }

  function loadFeedFromStorage() {
    var parsed = safeParseJSON(localStorage.getItem(FEED_KEY));
    if (!Array.isArray(parsed) || parsed.length === 0) return [];
    return parsed;
  }

  function saveFeedToStorage(list) {
    localStorage.setItem(FEED_KEY, JSON.stringify(list));
  }

  function seedMockIfEmpty() {
    if (feedPosts && feedPosts.length) return;
    feedPosts = FEED_DEFAULT_MOCK.map(function (m) {
      var createdAt = new Date(Date.now() - m.createdAgoMin * 60 * 1000);
      return {
        id: uid(),
        authorName: m.authorName,
        authorInitials: initialsFromName(m.authorName),
        content: m.content,
        createdAtISO: createdAt.toISOString(),
        likes: 0,
        likedByMe: false
      };
    });
    saveFeedToStorage(feedPosts);
  }

  function createPostCard(post) {
    var card = document.createElement('article');
    card.className = 'feed-card';
    card.dataset.postId = post.id;

    var head = document.createElement('div');
    head.className = 'feed-card-head';

    var avatar = document.createElement('div');
    avatar.className = 'feed-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = post.authorInitials || initialsFromName(post.authorName);

    var userWrap = document.createElement('div');
    userWrap.className = 'feed-user-wrap';

    var username = document.createElement('div');
    username.className = 'feed-username';
    username.textContent = post.authorName;

    var relTime = document.createElement('div');
    relTime.className = 'feed-rel-time';
    relTime.textContent = relativeTurkishTime(post.createdAtISO);

    userWrap.appendChild(username);
    userWrap.appendChild(relTime);

    head.appendChild(avatar);
    head.appendChild(userWrap);

    var text = document.createElement('p');
    text.className = 'feed-text';
    text.textContent = post.content;

    var actions = document.createElement('div');
    actions.className = 'feed-actions';

    var likeBtn = document.createElement('button');
    likeBtn.type = 'button';
    likeBtn.className = 'feed-like-btn';
    likeBtn.dataset.postId = post.id;
    likeBtn.setAttribute('aria-label', 'Like');

    var likeIcon = document.createElement('span');
    likeIcon.className = 'feed-like-icon';
    likeIcon.textContent = post.likedByMe ? '♥' : '♡';

    var likeCount = document.createElement('span');
    likeCount.className = 'feed-like-count';
    likeCount.textContent = String(post.likes || 0);

    likeBtn.appendChild(likeIcon);
    likeBtn.appendChild(likeCount);

    actions.appendChild(likeBtn);

    card.appendChild(head);
    card.appendChild(text);
    card.appendChild(actions);
    return card;
  }

  function renderFeedList() {
    if (!feedList) return;
    feedList.innerHTML = '';

    if (!feedPosts || !feedPosts.length) {
      var empty = document.createElement('p');
      empty.className = 'feed-empty';
      empty.textContent = 'Henüz paylaşım yok. Hadi ilk adımı sen at.';
      feedList.appendChild(empty);
      return;
    }

    feedPosts.forEach(function (p) {
      feedList.appendChild(createPostCard(p));
    });
  }

  function getCurrentUserName() {
    try {
      if (window.MindReliefAuth && window.MindReliefAuth.getCurrentUser) {
        var u = window.MindReliefAuth.getCurrentUser();
        if (u && u.ad) return u.ad;
      }
    } catch (e) {}
    return 'Ben';
  }

  function bindFeedListenersOnce() {
    if (feedBound) return;
    if (!feedPostText || !feedPostBtn || !feedList) return;
    feedBound = true;

    feedPostBtn.addEventListener('click', function () {
      var content = (feedPostText.value || '').trim();
      if (!content) return;

      var now = new Date();
      var authorName = getCurrentUserName();

      var post = {
        id: uid(),
        authorName: authorName,
        authorInitials: initialsFromName(authorName),
        content: content,
        createdAtISO: now.toISOString(),
        likes: 0,
        likedByMe: false
      };

      feedPosts.unshift(post);
      saveFeedToStorage(feedPosts);
      feedPostText.value = '';
      renderFeedList();
    });

    feedPostText.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        feedPostBtn.click();
      }
    });

    // Like toggling (event delegation)
    feedList.addEventListener('click', function (e) {
      var btn = e.target && e.target.classList && e.target.classList.contains('feed-like-btn')
        ? e.target
        : (e.target.closest ? e.target.closest('.feed-like-btn') : null);
      if (!btn) return;

      var postId = btn.dataset.postId;
      if (!postId) return;

      var found = feedPosts.find(function (p) { return p.id === postId; });
      if (!found) return;

      if (found.likedByMe) {
        found.likedByMe = false;
        found.likes = Math.max(0, (found.likes || 0) - 1);
      } else {
        found.likedByMe = true;
        found.likes = (found.likes || 0) + 1;
      }

      saveFeedToStorage(feedPosts);
      renderFeedList();
    });
  }

  function ensureFeedInitialized() {
    if (!feedList) return;
    bindFeedListenersOnce();
    feedPosts = loadFeedFromStorage();
    seedMockIfEmpty();
    renderFeedList();
  }

  /* ---------------- Urge Surfing (ERP Tool) ---------------- */
  var URGE_LOG_KEY = 'mindrelief_erp_log';
  var urgeIntervalId = null;
  var urgePromptIntervalId = null;
  var urgeRunning = false;
  var urgeRemainingSec = 0;
  var urgePromptIndex = 0;

  var urgePrompts = [
    'Bu duygu geçici. Şimdi sadece gözlemle.',
    'Dürtüyü bir dalga gibi sür: Yükselir, sonra azalır.',
    'Kompulsiyona doğru acele etme. 1 adım daha bekle.',
    'Şu an zorlayıcı bir an yaşıyorsun; bu geçecek.',
    'Dürtü “alarm” gibi geliyor. Güvenli şekilde beklemeyi seç.',
    'Yavaş nefes al. Hissediyorsun, ama eyleme zorunlu değilsin.'
  ];

  function formatMMSS(totalSeconds) {
    var s = Math.max(0, totalSeconds);
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    return pad2(mm) + ':' + pad2(ss);
  }

  function logUrgeChoice(choice, durationSec) {
    var raw = safeParseJSON(localStorage.getItem(URGE_LOG_KEY));
    var list = Array.isArray(raw) ? raw : [];
    list.push({
      choice: choice, // 'yes' | 'no'
      durationSec: durationSec,
      atISO: new Date().toISOString()
    });
    localStorage.setItem(URGE_LOG_KEY, JSON.stringify(list));
  }

  function stopUrgeTimerUI() {
    if (urgeIntervalId) clearInterval(urgeIntervalId);
    if (urgePromptIntervalId) clearInterval(urgePromptIntervalId);
    urgeIntervalId = null;
    urgePromptIntervalId = null;
    urgeRunning = false;
  }

  function setUrgeUIState(running) {
    if (urgeDurationSelect) urgeDurationSelect.disabled = !!running;
    if (urgeHitBtn) urgeHitBtn.disabled = !!running;
  }

  function startUrgeTimer() {
    if (!urgeDurationSelect || !urgeHitBtn || !urgeCountdown || !urgePrompt || !urgeEnd) return;
    if (urgeRunning) return;

    var durationSec = parseInt(urgeDurationSelect.value, 10);
    if (!durationSec || durationSec <= 0) durationSec = 300;

    urgeEnd.hidden = true;
    urgeRemainingSec = durationSec;
    urgePromptIndex = 0;
    urgePrompt.textContent = urgePrompts[0] || '';
    urgeCountdown.textContent = formatMMSS(urgeRemainingSec);

    setUrgeUIState(true);
    urgeRunning = true;

    // Countdown using setInterval (required).
    urgeIntervalId = setInterval(function () {
      urgeRemainingSec -= 1;
      urgeCountdown.textContent = formatMMSS(urgeRemainingSec);

      if (urgeRemainingSec <= 0) {
        stopUrgeTimerUI();
        urgeCountdown.textContent = '00:00';
        urgePrompt.textContent = 'Zorlayıcı his geçti. Şimdi tekrar karar ver.';
        urgeEnd.hidden = false;
        // Lock controls while user chooses.
        setUrgeUIState(true);
      }
    }, 1000);

    // Rotating calming prompts (separate setInterval).
    urgePromptIntervalId = setInterval(function () {
      urgePromptIndex += 1;
      urgePrompt.textContent = urgePrompts[urgePromptIndex % urgePrompts.length];
    }, 4000);
  }

  function bindUrgeListenersOnce() {
    if (!urgeHitBtn || !urgeYesBtn || !urgeNoBtn) return;
    if (urgeHitBtn.dataset.bound === '1') return;
    urgeHitBtn.dataset.bound = '1';

    urgeHitBtn.addEventListener('click', function () {
      startUrgeTimer();
    });

    urgeYesBtn.addEventListener('click', function () {
      logUrgeChoice('yes', parseInt(urgeDurationSelect ? urgeDurationSelect.value : '0', 10));
      urgePrompt.textContent = 'Teşekkür ederim. Şimdi bir nefes daha alıp, bir sonraki adımı seçebilirsin.';
      urgeEnd.hidden = true;
      setUrgeUIState(false);
    });

    urgeNoBtn.addEventListener('click', function () {
      logUrgeChoice('no', parseInt(urgeDurationSelect ? urgeDurationSelect.value : '0', 10));
      urgePrompt.textContent = 'Harika. Beklemeyi seçtin. Bu, dürtünün gücünü azaltmaya yardımcı olabilir.';
      urgeEnd.hidden = true;
      setUrgeUIState(false);
    });
  }

  /* ---------------- SOS Calming (4-7-8) ---------------- */
  var sosRunning = false;
  var sosIntervalId = null;
  var sosTimeoutId = null;

  var breathPhases = [
    { title: 'Al', seconds: 4, scale: 1.25 },
    { title: 'Tut', seconds: 7, scale: 1.25 },
    { title: 'Ver', seconds: 8, scale: 0.85 }
  ];

  function stopSOS() {
    sosRunning = false;
    if (sosIntervalId) clearInterval(sosIntervalId);
    if (sosTimeoutId) clearTimeout(sosTimeoutId);
    sosIntervalId = null;
    sosTimeoutId = null;

    if (sosOverlay) {
      sosOverlay.classList.remove('is-open');
      sosOverlay.setAttribute('aria-hidden', 'true');
    }
    if (sosCircle) sosCircle.style.transform = 'scale(1)';
  }

  function startSOSSequence() {
    if (!sosOverlay || !sosPhaseTitle || !sosPhaseSeconds || !sosCircle) return;
    if (sosRunning) return;

    sosRunning = true;
    sosOverlay.classList.add('is-open');
    sosOverlay.setAttribute('aria-hidden', 'false');

    var phaseIndex = 0;

    function runPhase(i) {
      var phase = breathPhases[i];
      if (!phase) {
        // Restart cycle seamlessly.
        phaseIndex = 0;
        return runPhase(phaseIndex);
      }

      sosPhaseTitle.textContent = phase.title;
      sosCircle.style.transform = 'scale(' + phase.scale + ')';

      var secondsLeft = phase.seconds;
      sosPhaseSeconds.textContent = String(secondsLeft);

      if (sosIntervalId) clearInterval(sosIntervalId);
      sosIntervalId = setInterval(function () {
        secondsLeft -= 1;
        sosPhaseSeconds.textContent = String(Math.max(0, secondsLeft));
        if (secondsLeft <= 0) {
          if (sosIntervalId) clearInterval(sosIntervalId);
          sosIntervalId = null;
          phaseIndex += 1;
          sosTimeoutId = setTimeout(function () {
            runPhase(phaseIndex);
          }, 50);
        }
      }, 1000);
    }

    runPhase(0);
  }

  function bindSOSListenersOnce() {
    if (!sosOpenBtn || !sosCloseBtn) return;
    if (sosOpenBtn.dataset.bound === '1') return;
    sosOpenBtn.dataset.bound = '1';

    sosOpenBtn.addEventListener('click', function () {
      startSOSSequence();
    });
    sosCloseBtn.addEventListener('click', function () {
      stopSOS();
    });
    if (sosOverlay) {
      sosOverlay.addEventListener('click', function (e) {
        if (e.target === sosOverlay) stopSOS();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sosOverlay && sosOverlay.classList.contains('is-open')) stopSOS();
    });
  }

  function ensureExtraDashboardFeatures() {
    bindUrgeListenersOnce();
    bindSOSListenersOnce();
  }

  function initDashboard() {
    ensureFeedInitialized();
    ensureRoutineInitialized();
    ensureEvidenceInitialized();
    ensureExtraDashboardFeatures();
  }

  applyAuthState();
  setActiveTab('feed');
})(); 
