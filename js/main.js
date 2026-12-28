(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4V9Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.48A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.48 9.4.48 9.4.48s7.55 0 9.4-.48a3 3 0 0 0 2.1-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2-2.74V9.4a6.33 6.33 0 1 0 5.45 6.27V8.73a8.16 8.16 0 0 0 4.77 1.52V6.84c-.34 0-.67-.05-1-.15Z"/></svg>',
    peach: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c4.5-1.5 7-5.2 7-9.2A5.3 5.3 0 0 0 13.7 5.5c-1.1 0-1.7.5-1.7.5s-.6-.5-1.7-.5A5.3 5.3 0 0 0 5 10.8C5 14.8 7.5 18.5 12 20Z"/><path d="M12 6c0-2 1.5-3.5 3.5-3.5"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="15" height="14" rx="2"/><polygon points="23 7 17 12 23 17 23 7"/></svg>',
  };

  // Populate Hero
  document.getElementById("profileName").textContent = cfg.profile.name;
  document.getElementById("profileTagline").textContent = cfg.profile.tagline;
  document.getElementById("profileBio").textContent = cfg.profile.bio;
  document.getElementById("profileLocation").textContent = cfg.profile.location;
  document.getElementById("profileAvatar").src = cfg.profile.avatar;
  document.getElementById("yearNow").textContent = String(new Date().getFullYear());

  // Quick Social Icon Strip
  const quickRow = document.getElementById("quickIconRow");
  quickRow.innerHTML = cfg.socialLinks
    .map(
      (item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="quick-pill">
        ${ICONS[item.icon] || ""}
        <span>${item.title}</span>
      </a>`
    )
    .join("");

  // Live GitHub Pages Grid (Bento)
  const pagesGrid = document.getElementById("pagesGrid");
  pagesGrid.innerHTML = cfg.githubPages
    .map(
      (p) => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="page-tile" style="--tile-accent:${p.accent}">
        <div class="page-tile-top">
          <span class="page-title-wrap">
            <span class="tile-dot" aria-hidden="true"></span>
            <span>${p.name}</span>
          </span>
          <span class="tile-tag">${p.tag}</span>
        </div>
        <p class="page-desc">${p.desc}</p>
      </a>`
    )
    .join("");

  // Media Links (Webb Ventures card)
  const renderStackRow = (item) => `
    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="stack-row">
      <div class="stack-row-left">
        <span class="row-icon">${ICONS[item.icon] || ""}</span>
        <div style="min-width:0">
          <div class="row-title">${item.title}</div>
          <div class="row-sub">${item.subtitle}</div>
        </div>
      </div>
      <span class="row-arrow" aria-hidden="true">↗</span>
    </a>`;

  document.getElementById("mediaLinks").innerHTML = cfg.socialLinks
    .filter((l) => l.category === "media")
    .map(renderStackRow)
    .join("");

  document.getElementById("codeLinks").innerHTML = cfg.socialLinks
    .filter((l) => l.category === "code" || l.category === "work")
    .map(renderStackRow)
    .join("");

  // Outside of Work Pills
  document.getElementById("interestPills").innerHTML = cfg.outsideWork
    .map((i) => `<li>${i.emoji} ${i.label}</li>`)
    .join("");

  // Quick Links View (Elevated Linktree)
  document.getElementById("quickSocialList").innerHTML = cfg.socialLinks
    .map(
      (item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="lt-card">
        <div class="stack-row-left">
          <span class="row-icon">${ICONS[item.icon] || ""}</span>
          <div style="min-width:0">
            <div class="row-title">${item.title}</div>
            <div class="row-sub">${item.subtitle}</div>
          </div>
        </div>
        <span class="tile-tag">${item.badge}</span>
      </a>`
    )
    .join("");

  document.getElementById("quickPagesList").innerHTML = cfg.githubPages
    .map(
      (p) => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="lt-card">
        <div class="stack-row-left">
          <span class="tile-dot" style="background:${p.accent};width:10px;height:10px" aria-hidden="true"></span>
          <div style="min-width:0">
            <div class="row-title">${p.name}</div>
            <div class="row-sub">${p.desc}</div>
          </div>
        </div>
        <span class="tile-tag">${p.tag}</span>
      </a>`
    )
    .join("");

  // 3-Mode View Switcher (Bento | Quick Links | Notebook)
  const rootEl = document.documentElement;
  const bentoView = document.getElementById("bentoView");
  const linksView = document.getElementById("linksView");
  const modeBtns = document.querySelectorAll("[data-set-view]");

  function setView(mode) {
    rootEl.setAttribute("data-view", mode);
    const isLinks = mode === "links";
    bentoView.hidden = isLinks;
    linksView.hidden = !isLinks;
    modeBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-view") === mode);
    });
    try { localStorage.setItem("kw-view-mode", mode); } catch (e) {}
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.getAttribute("data-set-view")));
  });

  try {
    const savedView = localStorage.getItem("kw-view-mode");
    if (savedView && ["bento", "links", "notebook"].includes(savedView)) {
      setView(savedView);
    }
  } catch (e) {}

  // Light / Dark Mode Toggle
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  function setTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    try { localStorage.setItem("kw-theme", theme); } catch (e) {}
  }

  try {
    const savedTheme = localStorage.getItem("kw-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  } catch (e) {}

  themeToggle.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  });

  // Copy Hub Link
  const copyBtn = document.getElementById("copySiteBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  copyBtn.addEventListener("click", () => {
    const url = "https://kevinlwebb.github.io/";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    copyFeedback.textContent = "Copied!";
    setTimeout(() => { copyFeedback.textContent = ""; }, 1600);
  });

  // Live GitHub Public Repo Count (graceful fallback)
  if (window.fetch && cfg.profile.githubUsername) {
    fetch(`https://api.github.com/users/${cfg.profile.githubUsername}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number") {
          document.getElementById("ghRepoBadge").textContent = `${data.public_repos} public repos`;
        }
      })
      .catch(() => {});
  }
})();
