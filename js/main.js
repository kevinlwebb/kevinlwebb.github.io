(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  // Consistent 1.75px-stroke SVG icons (zero emojis standing in for icons)
  const ICONS = {
    peach: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M2 12h20"/><path d="M12 3a15 15 0 0 1 4 9 15 15 0 0 1-4 9 15 15 0 0 1-4-9 15 15 0 0 1 4-9z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4V8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 0 0-4 0"/></svg>',
  };

  // Authored bespoke SVG artwork for each hovered destination
  const PREVIEWS = {
    "SDFC Analytics": {
      bg: "#0a2e36",
      svg: '<svg viewBox="0 0 240 112" fill="none"><rect x="14" y="10" width="212" height="92" rx="6" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/><line x1="120" y1="10" x2="120" y2="102" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/><circle cx="120" cy="56" r="20" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/><circle cx="168" cy="40" r="6" fill="#2dd4bf"/><circle cx="186" cy="58" r="9" fill="#2dd4bf" fill-opacity="0.45" stroke="#2dd4bf"/><circle cx="152" cy="68" r="5" fill="#fb923c"/><path d="M52 72 Q115 24 186 58" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="4 4"/></svg>',
    },
    "Fixtura": {
      bg: "#0b4635",
      svg: '<svg viewBox="0 0 240 112" fill="none"><rect x="26" y="14" width="188" height="84" rx="6" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><line x1="26" y1="36" x2="214" y2="36" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/><circle cx="48" cy="54" r="4" fill="#34d399"/><rect x="62" y="50" width="84" height="8" rx="3" fill="rgba(255,255,255,0.75)"/><rect x="164" y="50" width="32" height="8" rx="3" fill="#34d399"/><circle cx="48" cy="76" r="4" fill="#f87171"/><rect x="62" y="72" width="70" height="8" rx="3" fill="rgba(255,255,255,0.55)"/><rect x="164" y="72" width="32" height="8" rx="3" fill="#f87171"/></svg>',
    },
    "DFW Environmental Dashboard": {
      bg: "#123b2a",
      svg: '<svg viewBox="0 0 240 112" fill="none"><circle cx="88" cy="56" r="38" fill="#34d399" fill-opacity="0.14" stroke="#34d399" stroke-width="1.2"/><circle cx="152" cy="52" r="28" fill="#fbbf24" fill-opacity="0.16" stroke="#fbbf24" stroke-width="1.2"/><circle cx="88" cy="56" r="5" fill="#34d399"/><circle cx="152" cy="52" r="5" fill="#fbbf24"/><circle cx="120" cy="74" r="4" fill="#ffffff"/><path d="M24 94 Q74 68 124 78 T216 44" stroke="rgba(255,255,255,0.65)" stroke-width="2"/></svg>',
    },
    "Georgia School Analysis": {
      bg: "#5c1b1b",
      svg: '<svg viewBox="0 0 240 112" fill="none"><line x1="28" y1="26" x2="212" y2="26" stroke="rgba(255,255,255,0.2)"/><line x1="28" y1="54" x2="188" y2="54" stroke="#fca5a5" stroke-width="3"/><circle cx="188" cy="54" r="7" fill="#ffffff"/><line x1="28" y1="80" x2="72" y2="80" stroke="rgba(255,255,255,0.55)" stroke-width="3"/><circle cx="72" cy="80" r="5" fill="rgba(255,255,255,0.85)"/></svg>',
    },
    "Tweet Aggression NLP": {
      bg: "#262936",
      svg: '<svg viewBox="0 0 240 112" fill="none"><rect x="24" y="24" width="192" height="22" rx="5" fill="rgba(255,255,255,0.08)"/><rect x="34" y="31" width="56" height="8" rx="4" fill="#34d399"/><rect x="98" y="31" width="74" height="8" rx="4" fill="#fb7185"/><rect x="24" y="58" width="192" height="22" rx="5" fill="rgba(255,255,255,0.08)"/><rect x="34" y="65" width="110" height="8" rx="4" fill="#34d399"/></svg>',
    },
    "Peaches Abroad": {
      bg: "#9a3412",
      svg: '<svg viewBox="0 0 240 112" fill="none"><rect x="36" y="16" width="168" height="80" rx="8" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M58 70 Q116 26 180 48" stroke="#fed7aa" stroke-width="2" stroke-dasharray="4 4"/><circle cx="58" cy="70" r="4.5" fill="#ffffff"/><circle cx="180" cy="48" r="5.5" fill="#fed7aa"/></svg>',
    },
  };

  /* ========================================================================
     1. Live San Diego Time
     ======================================================================== */
  const clockEl = document.getElementById("sdClock");
  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(new Date());
    } catch (e) {}
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ========================================================================
     2. Interactive Soccer Pitch Physics Canvas (Resting State of Stage)
     ======================================================================== */
  const canvas = document.getElementById("pitchCanvas");
  const stage = document.getElementById("previewStage");
  const stageVisual = document.getElementById("stageVisual");
  const stageTitle = document.getElementById("stageTitle");
  const stageSub = document.getElementById("stageSub");

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const ball = { x: 190, y: 92, vx: 1.4, vy: 0.9, r: 9 };
    const trail = [];
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function drawPitch() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle grass stripes
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.025)" : "transparent";
        ctx.fillRect((w / 6) * i, 0, w / 6, h);
      }

      // Crisp pitch markings
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(16, 16, w - 32, h - 32);
      ctx.beginPath();
      ctx.moveTo(w / 2, 16);
      ctx.lineTo(w / 2, h - 16);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
      ctx.stroke();

      // Update physics
      if (!reducedMotion) {
        ball.x += ball.vx;
        ball.y += ball.vy;
        ball.vx *= 0.992;
        ball.vy *= 0.992;

        // Gentle drift so it never stops dead
        if (Math.hypot(ball.vx, ball.vy) < 0.35) {
          ball.vx += (Math.random() - 0.5) * 0.15;
          ball.vy += (Math.random() - 0.5) * 0.15;
        }

        if (ball.x < 26 || ball.x > w - 26) {
          ball.vx *= -0.88;
          ball.x = Math.max(26, Math.min(w - 26, ball.x));
        }
        if (ball.y < 26 || ball.y > h - 26) {
          ball.vy *= -0.88;
          ball.y = Math.max(26, Math.min(h - 26, ball.y));
        }

        trail.push({ x: ball.x, y: ball.y });
        if (trail.length > 18) trail.shift();
      }

      // Ball trail
      for (let i = 0; i < trail.length; i++) {
        const a = (i / trail.length) * 0.28;
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ball
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      ctx.fill();

      if (!reducedMotion) requestAnimationFrame(drawPitch);
    }
    drawPitch();

    // Click anywhere on the pitch to kick the ball toward the click
    stage.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const cy = ((e.clientY - rect.top) / rect.height) * canvas.height;
      const dx = cx - ball.x;
      const dy = cy - ball.y;
      const dist = Math.hypot(dx, dy) || 1;
      ball.vx = (dx / dist) * 7.2;
      ball.vy = (dy / dist) * 7.2;
    });
  }

  function showPreview(title, sub, bg, svg) {
    stage.classList.add("is-previewing");
    stage.style.backgroundColor = bg || "#1e293b";
    stageVisual.innerHTML = svg || "";
    stageTitle.textContent = title;
    stageSub.textContent = sub;
  }

  function resetPreview() {
    stage.classList.remove("is-previewing");
    stage.style.backgroundColor = "#0f3d2e";
    stageVisual.innerHTML = "";
    stageTitle.textContent = "";
    stageSub.textContent = "Hover any link to preview, or click the field to kick";
  }

  /* ========================================================================
     3. Render Links from config.js
     ======================================================================== */
  const pagesList = document.getElementById("pagesList");
  pagesList.innerHTML = cfg.githubPages
    .map(
      (p) => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="proj-row" data-preview-key="${p.name}" data-preview-sub="${p.desc}" data-preview-color="${p.accent}">
        <div class="proj-main">
          <span class="proj-title">${p.name}</span>
          <span class="proj-desc">${p.desc}</span>
        </div>
        <span class="row-arrow" aria-hidden="true">→</span>
      </a>`
    )
    .join("");

  const socialList = document.getElementById("socialList");
  socialList.innerHTML = cfg.socialLinks
    .map(
      (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-row" data-preview-key="${s.title}" data-preview-sub="${s.subtitle}" data-preview-color="#1e293b">
        <div class="social-left">
          <span class="social-icon" aria-hidden="true">${ICONS[s.icon] || ""}</span>
          <div style="min-width:0">
            <div class="social-name">${s.title}</div>
            <div class="social-handle">${s.handle}</div>
          </div>
        </div>
        <span class="row-arrow" aria-hidden="true">↗</span>
      </a>`
    )
    .join("");

  // Bind hover/focus previews
  document.querySelectorAll("[data-preview-key]").forEach((el) => {
    const key = el.getAttribute("data-preview-key");
    const sub = el.getAttribute("data-preview-sub");
    const fallbackBg = el.getAttribute("data-preview-color");
    const art = PREVIEWS[key];

    const activate = () => showPreview(key, sub, art ? art.bg : fallbackBg, art ? art.svg : "");
    el.addEventListener("mouseenter", activate);
    el.addEventListener("focus", activate);
    el.addEventListener("mouseleave", resetPreview);
    el.addEventListener("blur", resetPreview);
  });

  /* ========================================================================
     4. Segmented Filter & Copy Link
     ======================================================================== */
  const secPages = document.getElementById("secPages");
  const secSocial = document.getElementById("secSocial");
  const segBtns = document.querySelectorAll(".seg-btn");

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      segBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      secPages.classList.toggle("is-hidden", f === "social");
      secSocial.classList.toggle("is-hidden", f === "pages");
    });
  });

  const copyBtn = document.getElementById("copySiteBtn");
  copyBtn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("https://kevinlwebb.github.io/").catch(() => {});
    }
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = "Copy link"; }, 1500);
  });

  // Live GitHub repo count
  if (window.fetch && cfg.profile.githubUsername) {
    fetch(`https://api.github.com/users/${cfg.profile.githubUsername}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number") {
          document.getElementById("ghRepoCount").textContent = `${data.public_repos} public repos`;
        }
      })
      .catch(() => {});
  }
})();
