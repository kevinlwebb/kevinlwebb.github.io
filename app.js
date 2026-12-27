(function () {
  'use strict';

  /* ========================================================================
     Helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showAlert(html) {
    const el = document.getElementById('retroAlert');
    if (!el) return;
    el.innerHTML = html;
    el.hidden = false;
  }

  /* Set today's date in classic MySpace Last Login format */
  const lastLoginEl = document.getElementById('lastLoginDate');
  if (lastLoginEl) {
    const now = new Date();
    lastLoginEl.textContent =
      (now.getMonth() + 1) + '/' + now.getDate() + '/' + now.getFullYear();
  }

  /* ========================================================================
     1. Profile Tabs (Wall | Top 7 Links | Info & Blurbs)
     ======================================================================== */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const navTriggers = document.querySelectorAll('[data-tab-trigger]');

  function activateTab(tabName) {
    tabButtons.forEach(function (btn) {
      const active = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    tabPanels.forEach(function (panel) {
      const active = panel.id === 'tab-' + tabName;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    navTriggers.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-tab-trigger') === tabName);
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.getAttribute('data-tab'));
    });
  });

  navTriggers.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      activateTab(link.getAttribute('data-tab-trigger'));
    });
  });

  /* ========================================================================
     2. Wall Filter & Live Search
     ======================================================================== */
  const wallFilterBtns = document.querySelectorAll('.wf-pill');
  const wallPosts = document.querySelectorAll('#wallFeed .wall-post');
  const wallSearch = document.getElementById('wallSearch');
  let activeCategory = 'all';

  function applyWallFilters() {
    const query = (wallSearch ? wallSearch.value : '').trim().toLowerCase();
    wallPosts.forEach(function (post) {
      const cats = (post.getAttribute('data-cat') || '').split(/\s+/);
      const hay = ((post.getAttribute('data-search') || '') + ' ' + post.textContent).toLowerCase();
      const catMatch = activeCategory === 'all' || cats.includes(activeCategory);
      const queryMatch = !query || hay.includes(query);
      post.classList.toggle('is-hidden', !(catMatch && queryMatch));
    });
  }

  wallFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCategory = btn.getAttribute('data-wall-filter');
      wallFilterBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      applyWallFilters();
    });
  });

  if (wallSearch) {
    wallSearch.addEventListener('input', function () {
      activateTab('wall');
      applyWallFilters();
    });
  }

  /* ========================================================================
     3. Like Buttons (Persisted in localStorage)
     ======================================================================== */
  const LIKE_KEY = 'webbspace-likes';
  let likedPosts = {};
  try {
    likedPosts = JSON.parse(localStorage.getItem(LIKE_KEY) || '{}');
  } catch (e) {}

  function renderLikes() {
    document.querySelectorAll('.like-btn').forEach(function (btn) {
      const id = btn.getAttribute('data-post-id');
      const isLiked = !!likedPosts[id];
      btn.classList.toggle('is-liked', isLiked);
      btn.textContent = isLiked ? 'Unlike' : 'Like';
      const tally = document.querySelector('[data-tally-for="' + id + '"]');
      if (tally) {
        tally.textContent = isLiked ? ' (👍 You like this)' : '';
      }
    });
  }

  document.querySelectorAll('.like-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-post-id');
      likedPosts[id] = !likedPosts[id];
      try {
        localStorage.setItem(LIKE_KEY, JSON.stringify(likedPosts));
      } catch (e) {}
      renderLikes();
    });
  });
  renderLikes();

  /* ========================================================================
     4. Copy URL, Poke Kevin & Add to Friends
     ======================================================================== */
  const copyUrlBtn = document.getElementById('copyUrlBtn');
  if (copyUrlBtn) {
    copyUrlBtn.addEventListener('click', function () {
      const url = 'https://kevinlwebb.github.io';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(function () {});
      }
      copyUrlBtn.textContent = 'Copied!';
      setTimeout(function () {
        copyUrlBtn.textContent = 'Copy';
      }, 1500);
    });
  }

  let pokeTotal = 0;
  try {
    pokeTotal = parseInt(localStorage.getItem('webbspace-pokes') || '0', 10) || 0;
  } catch (e) {}

  const btnPoke = document.getElementById('btnPoke');
  const pokeCountEl = document.getElementById('pokeCount');

  function updatePokeUI() {
    if (pokeCountEl) {
      pokeCountEl.textContent = pokeTotal > 0 ? '(' + pokeTotal + ')' : '';
    }
  }
  updatePokeUI();

  if (btnPoke) {
    btnPoke.addEventListener('click', function () {
      pokeTotal += 1;
      try {
        localStorage.setItem('webbspace-pokes', String(pokeTotal));
      } catch (e) {}
      updatePokeUI();
      showAlert('👉 <strong>You poked Kevin!</strong> (Poke #' + pokeTotal + ')');
      if (pokeTotal === 1) {
        openImWindow();
        botReplyDelayed('Hey! Did you just poke me?! 😂 Consider yourself poked back 👉');
      }
    });
  }

  const btnAddFriend = document.getElementById('btnAddFriend');
  const friendIcon = document.getElementById('friendIcon');
  const friendLabel = document.getElementById('friendLabel');
  let isFriend = false;

  if (btnAddFriend) {
    btnAddFriend.addEventListener('click', function () {
      isFriend = !isFriend;
      if (friendLabel) friendLabel.textContent = isFriend ? 'Friends ✓' : 'Add as Friend';
      showAlert(
        isFriend
          ? '🎉 <strong>You and Kevin Webb are now friends!</strong>'
          : 'Removed from friends list.'
      );
    });
  }

  /* ========================================================================
     5. Interactive Wall Composer
     ======================================================================== */
  const WALL_KEY = 'webbspace-user-wall';
  const wallForm = document.getElementById('wallForm');
  const wallAuthor = document.getElementById('wallAuthor');
  const wallInput = document.getElementById('wallInput');
  const userWallContainer = document.getElementById('userWallPosts');

  let savedWallPosts = [];
  try {
    savedWallPosts = JSON.parse(localStorage.getItem(WALL_KEY) || '[]');
  } catch (e) {}

  function renderUserWall() {
    if (!userWallContainer) return;
    userWallContainer.innerHTML = '';
    savedWallPosts.forEach(function (item) {
      const initial = (item.author || 'G').trim().charAt(0).toUpperCase() || 'G';
      const article = document.createElement('article');
      article.className = 'wall-post';
      article.innerHTML =
        '<div class="post-avatar-guest">' + escapeHtml(initial) + '</div>' +
        '<div class="post-body">' +
          '<div class="post-headline"><strong>' + escapeHtml(item.author) + '</strong> wrote on <strong>Kevin Webb\'s</strong> wall:</div>' +
          '<p class="post-text">' + escapeHtml(item.text) + '</p>' +
          '<div class="post-meta"><span>' + escapeHtml(item.time) + '</span></div>' +
        '</div>';
      userWallContainer.appendChild(article);
    });
  }
  renderUserWall();

  document.querySelectorAll('[data-quick-wall]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (wallInput) {
        wallInput.value = btn.getAttribute('data-quick-wall');
        wallInput.focus();
      }
    });
  });

  if (wallForm) {
    wallForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const text = (wallInput ? wallInput.value : '').trim();
      if (!text) return;
      const author = (wallAuthor ? wallAuthor.value : '').trim() || 'Guest';
      savedWallPosts.unshift({
        author: author,
        text: text,
        time: 'Just now'
      });
      savedWallPosts = savedWallPosts.slice(0, 10);
      try {
        localStorage.setItem(WALL_KEY, JSON.stringify(savedWallPosts));
      } catch (err) {}
      wallInput.value = '';
      renderUserWall();
      showAlert('📝 <strong>Wall post added!</strong> Thanks for signing Kevin\'s wall, ' + escapeHtml(author) + '!');
      botReplyDelayed('Thanks for writing on my wall, ' + escapeHtml(author) + '! Appreciate you stopping by 🙌');
    });
  }

  /* ========================================================================
     6. WebbSpaceIM — Interactive Retro Private Message Bot
     ======================================================================== */
  const imWindow = document.getElementById('imWindow');
  const imDockTab = document.getElementById('imDockTab');
  const imLog = document.getElementById('imLog');
  const imTyping = document.getElementById('imTyping');
  const imForm = document.getElementById('imForm');
  const imInput = document.getElementById('imInput');
  const imUnreadBadge = document.getElementById('imUnreadBadge');

  let formatBold = false;
  let formatItalic = false;

  function scrollImToBottom() {
    if (imLog) {
      imLog.scrollTop = imLog.scrollHeight;
    }
  }

  function appendImMessage(sender, htmlContent, isBot) {
    if (!imLog) return;
    const row = document.createElement('div');
    row.className = 'im-msg';
    row.innerHTML =
      '<span class="' + (isBot ? 'im-sender-bot' : 'im-sender-user') + '">' +
      escapeHtml(sender) + ':</span> ' + htmlContent;
    imLog.appendChild(row);
    scrollImToBottom();
  }

  function getBotResponse(rawText) {
    const t = rawText.trim().toLowerCase();

    // Direct homage to the iconic Tom MySpaceIM "woo!" screenshot
    if (/^woo+!*$/.test(t)) {
      return 'woo!';
    }
    if (/\b(tom|myspace|top 8|top8|pc4pc)\b/.test(t)) {
      return 'Haha classic 2006 vibes! Tom was my first friend too 😎 Check out my <strong>Top 7 Links</strong> tab if you want the quick directory!';
    }
    if (/\b(travel|trip|wife|peach|peaches|abroad|blog|medium|vacation|flight|country|countries)\b/.test(t)) {
      return 'My wife and I run a travel blog together called <strong>Peaches Abroad</strong>! 🍑✈️ You can read our trip stories &amp; guides on Medium here: <a href="https://medium.com/@peachesabroad" target="_blank" rel="noopener noreferrer">medium.com/@peachesabroad</a>';
    }
    if (/\b(soccer|football|goal|match|stadium|sport|sports)\b/.test(t)) {
      return 'Big soccer fan! ⚽ I post soccer &amp; travel videos on my personal YouTube (<a href="https://www.youtube.com/@thewebbventures" target="_blank" rel="noopener noreferrer">@thewebbventures</a>) and shorter clips on TikTok (<a href="https://www.tiktok.com/@webbventures" target="_blank" rel="noopener noreferrer">@webbventures</a>)!';
    }
    if (/\b(tiktok|tik tok|short|clips|reels)\b/.test(t)) {
      return 'Catch my travel &amp; soccer short clips on TikTok: <a href="https://www.tiktok.com/@webbventures" target="_blank" rel="noopener noreferrer">tiktok.com/@webbventures</a> 🎬';
    }
    if (/\b(insta|instagram|ig|photo|photos|pic|pics)\b/.test(t)) {
      return 'I share travel snapshots and reels over on Instagram: <a href="https://www.instagram.com/webbventures/" target="_blank" rel="noopener noreferrer">instagram.com/webbventures</a> 📸';
    }
    if (/\b(youtube|yt|video|videos|vlog|vlogs|channel)\b/.test(t)) {
      return 'I actually have two YouTube channels! 🎥<br>• Personal (travel &amp; soccer): <a href="https://www.youtube.com/@thewebbventures" target="_blank" rel="noopener noreferrer">@thewebbventures</a><br>• School &amp; GitHub project demos: <a href="https://www.youtube.com/@kevinwebb5418" target="_blank" rel="noopener noreferrer">@kevinwebb5418</a>';
    }
    if (/\b(code|coding|github|repo|repos|project|projects|python|school|build|builds|hardware|iot)\b/.test(t)) {
      return 'You can check out my code on GitHub (<a href="https://github.com/kevinlwebb" target="_blank" rel="noopener noreferrer">github.com/kevinlwebb</a>) and see demos of my school &amp; GitHub projects on YouTube (<a href="https://www.youtube.com/@kevinwebb5418" target="_blank" rel="noopener noreferrer">@kevinwebb5418</a>) 💻🛠️';
    }
    if (/\b(work|job|linkedin|resume|hire|career|connect|professional)\b/.test(t)) {
      return 'Keeping this page mostly fun, but for the professional side you can always connect with me on LinkedIn: <a href="https://www.linkedin.com/in/kevinlwebb03/" target="_blank" rel="noopener noreferrer">linkedin.com/in/kevinlwebb03</a> 💼';
    }
    if (/\b(link|links|all|help|menu|socials|find you)\b/.test(t)) {
      return 'Here\'s the full map of everywhere I hang out:<br>🍑 <a href="https://medium.com/@peachesabroad" target="_blank" rel="noopener noreferrer">Peaches Abroad Blog</a><br>🎥 <a href="https://www.youtube.com/@thewebbventures" target="_blank" rel="noopener noreferrer">Webb Ventures YT</a> · <a href="https://www.tiktok.com/@webbventures" target="_blank" rel="noopener noreferrer">TikTok</a> · <a href="https://www.instagram.com/webbventures/" target="_blank" rel="noopener noreferrer">Instagram</a><br>💻 <a href="https://github.com/kevinlwebb" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="https://www.youtube.com/@kevinwebb5418" target="_blank" rel="noopener noreferrer">Project Videos</a> · <a href="https://www.linkedin.com/in/kevinlwebb03/" target="_blank" rel="noopener noreferrer">LinkedIn</a>';
    }
    if (/\b(poke|poked)\b/.test(t)) {
      return '👉 Poke right back at ya! Try clicking "Poke Kevin" on the left sidebar too 😄';
    }
    if (/\b(hi|hello|hey|yo|sup|whats up|what's up|howdy|hola)\b/.test(t)) {
      return 'Hey! 👋 Welcome to WebbSpace! Ask me about my <strong>travel blog</strong>, <strong>soccer videos</strong>, <strong>code projects</strong>, or just say <strong>woo!</strong>';
    }
    if (/\b(how are you|how's it going|hows it going)\b/.test(t)) {
      return 'Doing great! Probably daydreaming about the next trip or soccer match ✈️⚽ What brings you by?';
    }
    if (/\b(thanks|thank you|thx|ty|cool|awesome|nice|love)\b/.test(t)) {
      return 'Appreciate that!! Feel free to sign my Wall or check out <a href="https://medium.com/@peachesabroad" target="_blank" rel="noopener noreferrer">Peaches Abroad</a> before you head out 🙌';
    }

    const fallbacks = [
      'Ooh good question! I\'m Kevin\'s retro 2006 IM bot 🤖 — try asking about my <strong>travel blog</strong>, <strong>soccer videos</strong>, <strong>TikTok/IG</strong>, <strong>GitHub code</strong>, or type <strong>links</strong>!',
      'Haha love it! If you want to explore, ask me about <strong>Peaches Abroad</strong>, <strong>Webb Ventures</strong>, or my <strong>coding projects</strong> — or just hit me with a <strong>woo!</strong> 😄'
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  let typingTimer = null;
  function botReplyDelayed(htmlMessage) {
    if (imTyping) imTyping.hidden = false;
    scrollImToBottom();
    clearTimeout(typingTimer);
    typingTimer = setTimeout(function () {
      if (imTyping) imTyping.hidden = true;
      appendImMessage('kevin', htmlMessage, true);
    }, 520);
  }

  function sendUserIm(text) {
    const clean = text.trim();
    if (!clean) return;
    let formatted = escapeHtml(clean);
    if (formatBold) formatted = '<strong>' + formatted + '</strong>';
    if (formatItalic) formatted = '<em>' + formatted + '</em>';
    appendImMessage('you', formatted, false);
    if (imUnreadBadge) imUnreadBadge.hidden = true;
    botReplyDelayed(getBotResponse(clean));
  }

  function initImGreeting() {
    if (!imLog) return;
    imLog.innerHTML = '';
    appendImMessage(
      'kevin',
      'yo! ask me about my <strong>travel blog</strong>, <strong>soccer videos</strong>, <strong>code</strong>, or say <strong>woo!</strong>',
      true
    );
  }
  initImGreeting();

  function openImWindow() {
    if (imWindow) imWindow.hidden = false;
    if (imDockTab) imDockTab.hidden = true;
    if (imUnreadBadge) imUnreadBadge.hidden = true;
    if (imInput) imInput.focus();
  }

  function minimizeImWindow() {
    if (imWindow) imWindow.hidden = true;
    if (imDockTab) imDockTab.hidden = false;
  }

  // On phone screens, start WebbSpaceIM docked so the full profile fits on one screen
  if (window.innerWidth <= 680) {
    minimizeImWindow();
  }

  ['navOpenIm', 'btnSendMsg', 'btnOpenIm2'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openImWindow);
  });

  const imMinimizeBtn = document.getElementById('imMinimizeBtn');
  const imCloseBtn = document.getElementById('imCloseBtn');
  const imClearBtn = document.getElementById('imClearBtn');

  if (imMinimizeBtn) imMinimizeBtn.addEventListener('click', minimizeImWindow);
  if (imCloseBtn) imCloseBtn.addEventListener('click', minimizeImWindow);
  if (imDockTab) imDockTab.addEventListener('click', openImWindow);
  if (imClearBtn) imClearBtn.addEventListener('click', initImGreeting);

  if (imForm && imInput) {
    imForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = imInput.value;
      imInput.value = '';
      sendUserIm(val);
    });

    imInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const val = imInput.value;
        imInput.value = '';
        sendUserIm(val);
      }
    });
  }

  // Quick prompt chips & "Ask Kevin in IM" buttons on Wall posts
  document.querySelectorAll('[data-im-send]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openImWindow();
      sendUserIm(btn.getAttribute('data-im-send'));
    });
  });

  document.querySelectorAll('[data-im-prompt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openImWindow();
      sendUserIm(btn.getAttribute('data-im-prompt'));
    });
  });

  // Retro IM formatting buttons
  const fmtBoldBtn = document.getElementById('fmtBold');
  const fmtItalicBtn = document.getElementById('fmtItalic');
  if (fmtBoldBtn) {
    fmtBoldBtn.addEventListener('click', function () {
      formatBold = !formatBold;
      fmtBoldBtn.classList.toggle('is-active', formatBold);
    });
  }
  if (fmtItalicBtn) {
    fmtItalicBtn.addEventListener('click', function () {
      formatItalic = !formatItalic;
      fmtItalicBtn.classList.toggle('is-active', formatItalic);
    });
  }

  document.querySelectorAll('[data-insert-emoji]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!imInput) return;
      imInput.value += btn.getAttribute('data-insert-emoji');
      imInput.focus();
    });
  });

  // Draggable WebbSpaceIM Window (desktop)
  const dragHandle = document.getElementById('imDragHandle');
  if (dragHandle && imWindow) {
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    dragHandle.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button') || window.innerWidth <= 640) return;
      dragging = true;
      const rect = imWindow.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      imWindow.style.right = 'auto';
      imWindow.style.bottom = 'auto';
      imWindow.style.left = rect.left + 'px';
      imWindow.style.top = rect.top + 'px';
      dragHandle.setPointerCapture(e.pointerId);
    });

    dragHandle.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const maxX = window.innerWidth - imWindow.offsetWidth;
      const maxY = window.innerHeight - imWindow.offsetHeight;
      const nx = Math.max(0, Math.min(maxX, e.clientX - offsetX));
      const ny = Math.max(36, Math.min(maxY, e.clientY - offsetY));
      imWindow.style.left = nx + 'px';
      imWindow.style.top = ny + 'px';
    });

    dragHandle.addEventListener('pointerup', function () {
      dragging = false;
    });
  }

  /* ========================================================================
     7. Retro Profile Song (Web Audio API gentle chill synth loop)
     ======================================================================== */
  const musicToggle = document.getElementById('musicToggle');
  const musicStatus = document.getElementById('musicStatus');
  let audioCtx = null;
  let musicTimer = null;
  let musicPlaying = false;
  const chords = [
    [261.63, 329.63, 392.0], // C
    [220.0, 261.63, 329.63], // Am
    [174.61, 220.0, 261.63], // F
    [196.0, 246.94, 293.66]  // G
  ];
  let chordIndex = 0;

  function playChord() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = chords[chordIndex % chords.length];
    chordIndex += 1;

    notes.forEach(function (freq) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.03, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.4);
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', function () {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;

      if (!musicPlaying) {
        if (!audioCtx) audioCtx = new AudioContextCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        musicPlaying = true;
        musicToggle.textContent = '⏸';
        if (musicStatus) musicStatus.textContent = 'Playing retro synth...';
        playChord();
        musicTimer = setInterval(playChord, 1500);
      } else {
        musicPlaying = false;
        clearInterval(musicTimer);
        musicToggle.textContent = '▶';
        if (musicStatus) musicStatus.textContent = 'Paused';
      }
    });
  }

  /* ========================================================================
     8. Live GitHub Repo Count (Graceful Fallback)
     ======================================================================== */
  if (window.fetch) {
    fetch('https://api.github.com/users/kevinlwebb')
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (data && typeof data.public_repos === 'number') {
          const wallPill = document.getElementById('wallGhPill');
          const sidebarStat = document.getElementById('sidebarGhStat');
          if (wallPill) wallPill.textContent = data.public_repos + ' public repos';
      if (sidebarStat) {
        sidebarStat.innerHTML =
          '<span class="info-label">GitHub:</span> <a href="https://github.com/kevinlwebb" target="_blank" rel="noopener noreferrer">@kevinlwebb</a> (' +
          data.public_repos + ' repos)';
      }
        }
      })
      .catch(function () {});
  }
})();
