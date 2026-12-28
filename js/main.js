(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  /* ========================================================================
     1. Synthesized Mechanical Click (Web Audio API — zero audio files)
     ======================================================================== */
  let sfxEnabled = true;
  let audioCtx = null;

  function playClick(freq = 640, dur = 0.025) {
    if (!sfxEnabled) return;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    try {
      if (!audioCtx) audioCtx = new Ctor();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + dur);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch (e) {}
  }

  /* ========================================================================
     2. Live San Diego Clock & Cursor Telemetry
     ======================================================================== */
  const clockEl = document.getElementById("sdClock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZoneName: "short",
      }).format(now);
      clockEl.textContent = parts;
    } catch (e) {}
  }
  updateClock();
  setInterval(updateClock, 1000);

  const coordsEl = document.getElementById("cursorCoords");
  let pointerEnergy = 0.25;
  window.addEventListener("pointermove", (e) => {
    if (coordsEl) {
      const x = String(Math.round(e.clientX)).padStart(3, "0");
      const y = String(Math.round(e.clientY)).padStart(3, "0");
      coordsEl.textContent = `X:${x} Y:${y}`;
    }
    pointerEnergy = Math.min(1.0, pointerEnergy + 0.05);
  });

  /* ========================================================================
     3. Live Oscilloscope / Signal Telemetry Canvas
     ======================================================================== */
  const canvas = document.getElementById("signalCanvas");
  const lcdEl = document.getElementById("lcdReadout");
  let waveFreq = 0.032;
  let wavePhase = 0;
  let pingPulse = 0;

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle schematic grid
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, h / 2 + 0.5);
      ctx.lineTo(w, h / 2 + 0.5);
      ctx.stroke();

      // Primary telemetry waveform
      const amp = 12 + pointerEnergy * 18 + pingPulse * 14;
      ctx.strokeStyle = "#ff4d00";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const env = Math.sin((x / w) * Math.PI);
        const y =
          h / 2 +
          Math.sin(x * waveFreq + wavePhase) * amp * env +
          Math.cos(x * waveFreq * 2.3 - wavePhase * 1.4) * (amp * 0.32) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary harmonic trace
      ctx.strokeStyle = "rgba(34, 197, 94, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const env = Math.sin((x / w) * Math.PI);
        const y = h / 2 + Math.sin(x * (waveFreq * 0.7) - wavePhase * 0.8) * (amp * 0.55) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      wavePhase += 0.045 + pointerEnergy * 0.04;
      pointerEnergy = Math.max(0.22, pointerEnergy * 0.975);
      pingPulse = Math.max(0, pingPulse * 0.92);
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);

    canvas.addEventListener("click", () => {
      pingPulse = 1.0;
      playClick(880, 0.04);
      setLcd("PING // SIGNAL LOCKED — SAN DIEGO");
    });
  }

  function setLcd(text) {
    if (lcdEl) lcdEl.textContent = text.toUpperCase();
  }

  /* ========================================================================
     4. Populate Racks from config.js
     ======================================================================== */
  document.getElementById("profileName").textContent = cfg.profile.name.toUpperCase();
  document.getElementById("profileBio").textContent = cfg.profile.bio;
  document.getElementById("profileAvatar").src = cfg.profile.avatar;
  document.getElementById("yearNow").textContent = String(new Date().getFullYear());

  const pagesCount = document.getElementById("pagesCount");
  if (pagesCount) {
    pagesCount.textContent = String(cfg.githubPages.length).padStart(2, "0") + " LIVE";
  }

  const pagesMatrix = document.getElementById("pagesMatrix");
  pagesMatrix.innerHTML = cfg.githubPages
    .map(
      (p, i) => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="rack-slot" style="--slot-color:${p.accent}" data-lcd="LAUNCH // ${p.name} (${p.tag})">
        <div class="slot-top">
          <span class="slot-name-wrap">
            <span class="slot-led" aria-hidden="true"></span>
            <span>${p.name}</span>
          </span>
          <span class="slot-arrow" aria-hidden="true">0${i + 1} ↗</span>
        </div>
        <p class="slot-desc">${p.desc}</p>
      </a>`
    )
    .join("");

  const CODE_MAP = {
    peaches: "BLG",
    "youtube-personal": "YT1",
    instagram: "IG",
    tiktok: "TT",
    github: "GH",
    "youtube-demos": "YT2",
    linkedin: "IN",
  };

  const socialMatrix = document.getElementById("socialMatrix");
  socialMatrix.innerHTML = cfg.socialLinks
    .map((item) => {
      const group = item.category === "code" || item.category === "work" ? "code" : "media";
      return `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="link-key" data-group="${group}" data-lcd="${item.title} // ${item.subtitle}">
        <div class="link-key-left">
          <span class="link-code">${CODE_MAP[item.id] || "LNK"}</span>
          <div style="min-width:0">
            <div class="link-title">${item.title}</div>
            <div class="link-handle">${item.handle}</div>
          </div>
        </div>
        <span class="slot-arrow" aria-hidden="true">↗</span>
      </a>`;
    })
    .join("");

  // Hover feedback on LCD + subtle wave shift
  document.querySelectorAll("[data-lcd]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      setLcd(el.getAttribute("data-lcd"));
      waveFreq = 0.048;
      pointerEnergy = Math.min(1, pointerEnergy + 0.35);
    });
    el.addEventListener("mouseleave", () => {
      waveFreq = 0.032;
    });
    el.addEventListener("click", () => playClick(720, 0.025));
  });

  /* ========================================================================
     5. Channel Filter Keys (ALL | PAGES | MEDIA | CODE)
     ======================================================================== */
  const filterBtns = document.querySelectorAll("[data-filter]");
  const rackPages = document.getElementById("rackPages");
  const rackSocial = document.getElementById("rackSocial");
  const socialLinksEls = document.querySelectorAll("#socialMatrix .link-key");

  function applyFilter(mode) {
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === mode));
    rackPages.classList.toggle("is-dimmed", mode === "media" || mode === "code");
    rackSocial.classList.toggle("is-dimmed", mode === "pages");

    socialLinksEls.forEach((el) => {
      const grp = el.dataset.group;
      const muted = (mode === "media" && grp !== "media") || (mode === "code" && grp !== "code");
      el.classList.toggle("is-muted", muted);
    });

    pingPulse = 0.8;
    setLcd(`FILTER // CHANNEL: ${mode}`);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick(540, 0.022);
      applyFilter(btn.dataset.filter);
    });
  });

  /* ========================================================================
     6. Theme Finish Toggle (OBSIDIAN / SILVER) & SFX Toggle & Copy URL
     ======================================================================== */
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  function setTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    themeLabel.textContent = theme === "dark" ? "SILVER" : "OBSIDIAN";
    try { localStorage.setItem("kw01-theme", theme); } catch (e) {}
  }

  try {
    const saved = localStorage.getItem("kw01-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  } catch (e) {}

  themeBtn.addEventListener("click", () => {
    playClick(460, 0.028);
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    setLcd(`CHASSIS // ${next === "dark" ? "MATTE OBSIDIAN" : "WARM SILVER"}`);
  });

  const sfxBtn = document.getElementById("sfxToggle");
  const sfxLed = document.getElementById("sfxLed");
  sfxBtn.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxBtn.setAttribute("aria-pressed", String(sfxEnabled));
    sfxLed.classList.toggle("on", sfxEnabled);
    if (sfxEnabled) playClick(780, 0.025);
    setLcd(`AUDIO // SFX ${sfxEnabled ? "ENABLED" : "MUTED"}`);
  });

  const copyBtn = document.getElementById("copySiteBtn");
  copyBtn.addEventListener("click", () => {
    playClick(820, 0.028);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("https://kevinlwebb.github.io/").catch(() => {});
    }
    copyBtn.textContent = "COPIED ✓";
    setLcd("CLIPBOARD // HTTPS://KEVINLWEBB.GITHUB.IO/");
    setTimeout(() => { copyBtn.textContent = "COPY HUB URL"; }, 1400);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "1") { playClick(540); applyFilter("all"); }
    if (e.key === "2") { playClick(540); applyFilter("pages"); }
    if (e.key === "3") { playClick(540); applyFilter("media"); }
    if (e.key === "4") { playClick(540); applyFilter("code"); }
    if (e.key.toLowerCase() === "t") themeBtn.click();
    if (e.key.toLowerCase() === "m") sfxBtn.click();
  });

  // Live GitHub public repo count
  if (window.fetch && cfg.profile.githubUsername) {
    fetch(`https://api.github.com/users/${cfg.profile.githubUsername}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number") {
          document.getElementById("ghRepoBadge").textContent = `${data.public_repos} PUBLIC REPOS`;
        }
      })
      .catch(() => {});
  }
})();
