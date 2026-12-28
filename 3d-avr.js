(function () {
  const style = document.createElement('style');
  style.textContent = `
    /* 1. Branded Welcome Splash Screen */
    #avrWelcomeSplash {
      position: fixed;
      inset: 0;
      background: radial-gradient(circle at center, #091326 0%, #03060d 70%);
      z-index: 12000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      color: #f8fafc;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      transition: opacity 0.65s ease, visibility 0.65s ease;
    }
    #avrWelcomeSplash.hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .ws-logo-ring {
      width: 92px; height: 92px;
      border-radius: 24px;
      background: conic-gradient(from 0deg, #00E1D9, #1e40af, #38BDF8, #00E1D9);
      padding: 3px;
      display: grid; place-items: center;
      box-shadow: 0 0 45px rgba(0, 225, 217, 0.45);
      margin-bottom: 22px;
      animation: wsPulse 2s ease-in-out infinite;
    }
    @keyframes wsPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.06); }
    }
    .ws-logo-inner {
      width: 100%; height: 100%;
      border-radius: 21px;
      background: #ffffff;
      display: grid; place-items: center;
      padding: 8px; overflow: hidden;
    }
    .ws-logo-inner img { width: 100%; height: 100%; object-fit: contain; }
    .ws-kicker {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem;
      letter-spacing: 3.5px;
      color: #00E1D9;
      text-transform: uppercase;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .ws-title {
      font-size: clamp(1.9rem, 5vw, 3.2rem);
      font-weight: 900;
      letter-spacing: -1px;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #ffffff 30%, #00E1D9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .ws-sub {
      font-size: 0.96rem;
      color: #94a3b8;
      max-width: 480px;
      margin-bottom: 28px;
    }
    .ws-bar {
      width: 220px; height: 3px;
      background: rgba(255,255,255,0.1);
      border-radius: 999px; overflow: hidden;
    }
    .ws-bar-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #00E1D9, #38BDF8);
      animation: wsLoad 2.1s ease forwards;
    }
    @keyframes wsLoad { to { width: 100%; } }
    .ws-skip {
      margin-top: 20px;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.18);
      color: #cbd5e1;
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 0.75rem;
      cursor: pointer;
    }

    /* 2. Full-Screen 3D Spiral Overlay */
    #avr3dOverlay {
      position: fixed;
      inset: 0;
      background: #03060d;
      color: #f8fafc;
      z-index: 10000;
      display: none;
      overflow: hidden;
      user-select: none;
      touch-action: none;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    }
    #avr3dOverlay.open { display: block; animation: a3dFade 0.35s ease; }
    @keyframes a3dFade { from { opacity: 0; } to { opacity: 1; } }

    #a3dParticles {
      position: fixed; inset: 0;
      width: 100vw; height: 100vh;
      pointer-events: none; z-index: 1;
      opacity: 0.55;
    }

    .a3d-progress-track {
      position: fixed; top: 0; left: 0; width: 100%; height: 2px;
      background: rgba(255,255,255,0.06); z-index: 30;
    }
    #a3dProgressFill {
      height: 100%; width: 16.6%;
      background: linear-gradient(90deg, #00E1D9, #38BDF8, #A855F7);
      transition: width 0.3s ease;
    }

    #a3dGlow {
      position: fixed; top: 50%; left: 50%;
      width: 680px; height: 680px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 225, 217, 0.18), transparent 68%);
      filter: blur(75px);
      pointer-events: none;
      transition: background 0.6s ease;
      z-index: 0;
    }

    #avr3dOverlay::before {
      content: "";
      position: fixed; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 68px 68px;
      mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      pointer-events: none;
      z-index: 1;
    }

    .a3d-top {
      position: fixed; top: 0; left: 0; width: 100%;
      padding: 18px 24px;
      display: flex; justify-content: space-between; align-items: center;
      z-index: 25;
    }

    /* 3D Glowing Smiley Orb + Click Me Bubble */
    .a3d-brand-wrap {
      display: flex; align-items: center; gap: 12px;
      position: relative;
    }
    .a3d-smiley-orb {
      width: 48px; height: 48px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #86efac, #22c55e 45%, #052e16 100%);
      display: grid; place-items: center;
      font-size: 23px;
      cursor: pointer;
      box-shadow: 0 0 24px rgba(34, 197, 94, 0.55), inset 0 2px 6px rgba(255,255,255,0.45);
      animation: wsPulse 2.4s ease-in-out infinite;
      border: 1.5px solid rgba(134, 239, 172, 0.65);
      position: relative;
      z-index: 2;
      transition: transform 0.2s ease;
    }
    .a3d-smiley-orb:active { transform: scale(0.92); }
    .a3d-click-bubble {
      position: absolute;
      top: 56px;
      left: 0;
      background: #bef264;
      color: #052e16;
      font-size: 10.5px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
      box-shadow: 0 6px 18px rgba(190, 242, 100, 0.35);
      animation: a3dBounce 1.8s ease-in-out infinite;
      pointer-events: none;
    }
    .a3d-click-bubble::before {
      content: "";
      position: absolute;
      top: -4px;
      left: 18px;
      width: 8px;
      height: 8px;
      background: #bef264;
      transform: rotate(45deg);
    }
    @keyframes a3dBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(4px); }
    }

    .a3d-toast {
      position: fixed;
      top: 86px;
      left: 50%;
      transform: translateX(-50%) translateY(-10px);
      background: rgba(15, 23, 42, 0.92);
      border: 1px solid rgba(0, 225, 217, 0.55);
      color: #f8fafc;
      padding: 9px 20px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 700;
      box-shadow: 0 10px 30px rgba(0,0,0,0.6);
      opacity: 0;
      pointer-events: none;
      transition: all 0.3s ease;
      z-index: 40;
      white-space: nowrap;
    }
    .a3d-toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .a3d-brand-text strong { display: block; font-size: 14px; font-weight: 800; letter-spacing: 0.6px; }
    .a3d-brand-text small { display: block; font-size: 9px; color: #00E1D9; letter-spacing: 1.4px; font-weight: 700; }

    .a3d-welcome-pill {
      display: flex; align-items: center; gap: 10px;
      font-size: 11px; font-weight: 700; letter-spacing: 1.8px; color: #cbd5e1;
      padding: 6px 16px; border-radius: 999px;
      border: 1px solid rgba(0, 225, 217, 0.25);
      background: rgba(0, 225, 217, 0.06);
    }
    .a3d-welcome-pill b { color: #00E1D9; }

    .a3d-top-actions { display: flex; gap: 8px; }
    .a3d-menu-btn, .a3d-quote-btn, .a3d-close {
      padding: 9px 16px; border-radius: 999px;
      font-weight: 700; font-size: 12px; cursor: pointer;
      transition: all 0.2s ease;
    }
    .a3d-menu-btn { background: #00E1D9; color: #040812; border: none; }
    .a3d-menu-btn:hover { background: #5eead4; }
    .a3d-quote-btn {
      background: rgba(37, 211, 102, 0.14); color: #4ade80;
      border: 1px solid rgba(37, 211, 102, 0.4);
      text-decoration: none; display: inline-flex; align-items: center; gap: 5px;
    }
    .a3d-close { background: rgba(255,255,255,0.08); color: #fff; border: 1px solid rgba(255,255,255,0.18); }

    .a3d-watermark {
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      font-size: clamp(90px, 22vw, 220px);
      font-weight: 900; color: rgba(255,255,255,0.02);
      letter-spacing: 18px; pointer-events: none; z-index: 1;
    }

    .a3d-dots {
      position: fixed; right: 20px; top: 50%;
      transform: translateY(-50%);
      display: flex; flex-direction: column; gap: 10px; z-index: 25;
    }
    .a3d-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: rgba(255,255,255,0.2); border: none; padding: 0; cursor: pointer;
      transition: all 0.3s ease;
    }
    .a3d-dot.active {
      height: 22px; border-radius: 999px;
      background: #00E1D9; box-shadow: 0 0 12px rgba(0, 225, 217, 0.7);
    }

    .a3d-stage {
      position: fixed; inset: 0;
      perspective: 1100px;
      display: flex; align-items: center; justify-content: center;
      cursor: grab; z-index: 5;
    }
    .a3d-stage:active { cursor: grabbing; }
    .a3d-carousel {
      position: relative; width: 350px; height: 235px;
      transform-style: preserve-3d;
    }
    .a3d-card {
      position: absolute; inset: 0;
      border-radius: 22px; padding: 24px;
      display: flex; flex-direction: column; justify-content: space-between;
      color: #f8fafc; text-decoration: none;
      background: rgba(12, 22, 42, 0.92);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255,255,255,0.16);
      box-shadow: 0 28px 70px rgba(0,0,0,0.75);
      overflow: hidden;
      transition: border-color 0.3s ease;
      cursor: pointer;
    }
    .a3d-card::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5px;
      background: var(--accent, #00E1D9);
    }
    .a3d-card.is-active {
      border-color: var(--accent, #00E1D9);
      box-shadow: 0 30px 80px rgba(0,0,0,0.85), 0 0 26px rgba(0, 225, 217, 0.18);
    }
    .a3d-card-top { display: flex; justify-content: space-between; align-items: center; }
    .a3d-badge {
      font-size: 9.5px; font-weight: 800; letter-spacing: 1px;
      padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.16);
      color: var(--accent, #00E1D9);
    }
    .a3d-num { font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.45); }
    .a3d-card h2 { font-size: 21px; font-weight: 800; margin: 0 0 6px 0; }
    .a3d-card p { font-size: 13px; color: #cbd5e1; margin: 0; line-height: 1.45; }
    .a3d-card-foot {
      display: flex; justify-content: space-between; align-items: center;
      padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1);
    }
    .a3d-metric {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px; color: var(--accent, #00E1D9); font-weight: 700;
    }
    .a3d-open { font-size: 12px; font-weight: 700; color: #f8fafc; display: inline-flex; align-items: center; gap: 5px; }

    .a3d-controls-wrap {
      position: fixed; bottom: 82px; left: 50%;
      transform: translateX(-50%); text-align: center; z-index: 25;
    }
    .a3d-controls { display: flex; gap: 10px; justify-content: center; margin-bottom: 8px; }
    .a3d-ctrl {
      width: 42px; height: 42px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.18);
      background: rgba(15, 23, 42, 0.78); color: #f8fafc;
      font-size: 15px; cursor: pointer; backdrop-filter: blur(10px);
    }
    .a3d-ctrl:hover { border-color: #00E1D9; color: #00E1D9; }
    .a3d-hint { font-size: 9.5px; letter-spacing: 2.2px; color: #94a3b8; margin: 0; }

    .a3d-bottom {
      position: fixed; bottom: 18px; left: 24px; right: 24px;
      display: flex; justify-content: space-between; align-items: center; z-index: 25;
      font-size: 11px; color: #64748b; font-weight: 600;
    }

    .nav-3d-pill {
      background: rgba(0, 225, 217, 0.14);
      color: #00E1D9;
      border: 1px solid rgba(0, 225, 217, 0.45);
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
      letter-spacing: 0.5px;
      transition: all 0.2s ease;
    }
    .nav-3d-pill:hover { background: #00E1D9; color: #040812; }

    @media (max-width: 720px) {
      .a3d-dots, .a3d-welcome-pill, .a3d-quote-btn { display: none; }
      .a3d-carousel { width: 315px; height: 215px; }
      .a3d-brand-text small { display: none; }
    }
  `;
  document.head.appendChild(style);

  // Build Welcome Splash Screen (Home Page only)
  const isHome = !window.location.hash && (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || !window.location.pathname.includes('services.html'));

  let splash = null;
  if (isHome) {
    splash = document.createElement('div');
    splash.id = 'avrWelcomeSplash';
    splash.innerHTML = `
      <div class="ws-logo-ring">
        <div class="ws-logo-inner"><img src="avr-logo.png" alt="AVR Tech Labs" /></div>
      </div>
      <div class="ws-kicker">INITIALIZING EXPERIENCE</div>
      <h1 class="ws-title">Welcome to AVR Tech Labs</h1>
      <p class="ws-sub">Architecting High-Performance Digital Ecosystems • Scalable Web & Mobile Engineering</p>
      <div class="ws-bar"><div class="ws-bar-fill"></div></div>
      <button class="ws-skip" id="wsSkipBtn">Skip Intro →</button>
    `;
    document.body.appendChild(splash);
  }

  // Build 3D Spiral Overlay
  const overlay = document.createElement('div');
  overlay.id = 'avr3dOverlay';
  overlay.innerHTML = `
    <canvas id="a3dParticles"></canvas>
    <div class="a3d-progress-track"><div id="a3dProgressFill"></div></div>
    <div id="a3dGlow"></div>
    <div class="a3d-watermark">AVR</div>
    <div class="a3d-toast" id="a3dToast">👋 Welcome to AVR Tech Labs!</div>

    <div class="a3d-top">
      <div class="a3d-brand-wrap">
        <div class="a3d-smiley-orb" id="a3dSmileyBtn" title="Click me!">😊</div>
        <div class="a3d-click-bubble" id="a3dClickBubble">click me!</div>
        <div class="a3d-brand-text">
          <strong>AVR TECH LABS</strong>
          <small>DIGITAL ENGINEERING</small>
        </div>
      </div>
      <div class="a3d-welcome-pill">WELCOME TO <b>AVR TECH LABS</b> &nbsp;|&nbsp; <span id="a3dCounter">01 / 06</span></div>
      <div class="a3d-top-actions">
        <a href="https://wa.me/9030025364?text=Hello%20AVR%20Tech%20Labs,%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" class="a3d-quote-btn">Get Quote ↗</a>
        <button class="a3d-menu-btn" id="a3dFullSiteBtn">Full Site ↗</button>
        <button class="a3d-close" id="a3dCloseBtn">✕</button>
      </div>
    </div>

    <div class="a3d-dots" id="a3dDots"></div>

    <div class="a3d-stage" id="a3dStage">
      <div class="a3d-carousel" id="a3dCarousel"></div>
    </div>

    <div class="a3d-controls-wrap">
      <div class="a3d-controls">
        <button class="a3d-ctrl" id="a3dPrev">↑</button>
        <button class="a3d-ctrl" id="a3dPause">⏸</button>
        <button class="a3d-ctrl" id="a3dNext">↓</button>
      </div>
      <p class="a3d-hint">SCROLL • DRAG • ARROW KEYS</p>
    </div>

    <div class="a3d-bottom">
      <span>contact@avrtechlabs.com</span>
      <span>© 2026 AVR TECH LABS</span>
    </div>
  `;
  document.body.appendChild(overlay);

  // Smiley Orb Click -> Voice Greeting + Toast + Hide Bubble
  const smileyBtn = document.getElementById('a3dSmileyBtn');
  const clickBubble = document.getElementById('a3dClickBubble');
  const toastEl = document.getElementById('a3dToast');
  smileyBtn.addEventListener('click', () => {
    if (clickBubble) clickBubble.style.display = 'none';
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2800);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance('Welcome to AVR Tech Labs!');
      utter.rate = 0.98;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    }
  });

  // Add subtle 3D pill in 2D Navbar
  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    const nav3dBtn = document.createElement('button');
    nav3dBtn.className = 'nav-3d-pill';
    nav3dBtn.textContent = '3D';
    nav3dBtn.title = 'Open 3D Showcase';
    nav3dBtn.addEventListener('click', open3D);
    navActions.prepend(nav3dBtn);
  }

  // Particles
  const pCanvas = document.getElementById('a3dParticles');
  const pCtx = pCanvas.getContext('2d');
  let particles = [];
  function resizeParticles() { pCanvas.width = window.innerWidth; pCanvas.height = window.innerHeight; }
  resizeParticles();
  window.addEventListener('resize', resizeParticles);
  for (let i = 0; i < 42; i++) {
    particles.push({
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35
    });
  }
  function drawParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    pCtx.fillStyle = 'rgba(0, 225, 217, 0.55)';
    particles.forEach((p) => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > pCanvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > pCanvas.height) p.dy *= -1;
      pCtx.beginPath(); pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); pCtx.fill();
    });
  }

  const items = [
    { badge: "WEB ENGINEERING", title: "Full-Stack Web Apps", desc: "React.js SPAs, Node.js REST APIs, MongoDB & cloud-native architectures.", metric: "2–3 Weeks • 99.9%", accent: "#00E1D9", glow: "rgba(0,225,217,0.22)", link: "services.html#web" },
    { badge: "MOBILE APPS", title: "Cross-Platform Mobile", desc: "Single-codebase Android & iOS apps built with React Native & Expo CLI.", metric: "60 FPS • Offline-First", accent: "#38BDF8", glow: "rgba(56,189,248,0.22)", link: "services.html#mobile" },
    { badge: "INSTITUTIONAL ERP", title: "School & ERP Portals", desc: "Student lifecycles, fee ledgers, attendance analytics & PDF reporting.", metric: "RBAC • Automated PDF", accent: "#A855F7", glow: "rgba(168,85,247,0.22)", link: "services.html#erp" },
    { badge: "UI/UX DESIGN", title: "UI/UX Re-Engineering", desc: "Dual dark/light themes, glassmorphism & high-conversion interfaces.", metric: "1–2 Weeks • Modern UI", accent: "#10B981", glow: "rgba(16,185,129,0.22)", link: "services.html#uiux" },
    { badge: "INTERACTIVE", title: "AI Stack Advisor", desc: "Preview recommended engineering stacks & cloud deployment topologies.", metric: "Live Terminal", accent: "#F59E0B", glow: "rgba(245,158,11,0.22)", link: "index.html#advisor" },
    { badge: "ESTIMATOR", title: "Project Cost Estimator", desc: "Generate an instant ballpark timeline & budget quote for your build.", metric: "Instant Quote", accent: "#F43F5E", glow: "rgba(244,63,94,0.22)", link: "index.html#estimator" }
  ];

  const carousel = document.getElementById('a3dCarousel');
  const stage = document.getElementById('a3dStage');
  const counterEl = document.getElementById('a3dCounter');
  const glowEl = document.getElementById('a3dGlow');
  const progressFill = document.getElementById('a3dProgressFill');
  const dotsWrap = document.getElementById('a3dDots');

  let progress = 0, target = 0, isPaused = false, isDragging = false, moved = false, startY = 0, animId = null, lastIdx = -1;
  const dots = [];

  const cards = items.map((item, i) => {
    const el = document.createElement('a');
    el.className = 'a3d-card';
    el.href = item.link;
    el.style.setProperty('--accent', item.accent);
    el.innerHTML = `
      <div class="a3d-card-top">
        <span class="a3d-badge">${item.badge}</span>
        <span class="a3d-num">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div>
        <h2>${item.title}</h2>
        <p>${item.desc}</p>
      </div>
      <div class="a3d-card-foot">
        <span class="a3d-metric">${item.metric}</span>
        <span class="a3d-open">Inspect ↗</span>
      </div>
    `;

    el.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        return;
      }
      close3D();
    });
    carousel.appendChild(el);

    const dot = document.createElement('button');
    dot.className = 'a3d-dot';
    dot.addEventListener('click', () => {
      const total = items.length;
      const activeIdx = ((Math.round(progress) % total) + total) % total;
      let diff = i - activeIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      target = Math.round(progress) + diff;
    });
    dotsWrap.appendChild(dot);
    dots.push(dot);
    return el;
  });

  function updateSpiral() {
    drawParticles();
    if (!isPaused && !isDragging) target += 0.0075;
    progress += (target - progress) * 0.085;
    const total = cards.length;
    const radius = window.innerWidth < 600 ? 175 : 320;
    const yStep = window.innerWidth < 600 ? 118 : 145;

    const activeIdx = ((Math.round(progress) % total) + total) % total;
    if (activeIdx !== lastIdx) {
      lastIdx = activeIdx;
      counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      glowEl.style.background = `radial-gradient(circle, ${items[activeIdx].glow}, transparent 68%)`;
      progressFill.style.width = `${((activeIdx + 1) / total) * 100}%`;
      dots.forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));
      cards.forEach((c, idx) => c.classList.toggle('is-active', idx === activeIdx));
    }

    cards.forEach((card, i) => {
      let offset = (i - progress) % total;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const angle = offset * 0.72;
      const x = Math.sin(angle) * radius * 0.72;
      const z = Math.cos(angle) * radius - radius;
      const y = offset * yStep;
      const rotY = -angle * (180 / Math.PI) * 0.62;
      const dist = Math.abs(offset);

      card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${Math.max(0.76, 1.15 - dist * 0.16)})`;
      card.style.filter = `blur(${Math.max(0, (dist - 0.85) * 1.4)}px)`;
      card.style.opacity = Math.max(0.35, 1 - dist * 0.22);
      card.style.zIndex = Math.round(100 - dist * 20);
    });
    animId = requestAnimationFrame(updateSpiral);
  }

  function open3D() { overlay.classList.add('open'); if (!animId) updateSpiral(); }
  function close3D() { overlay.classList.remove('open'); if (animId) { cancelAnimationFrame(animId); animId = null; } }

  if (splash) {
    const finishSplash = () => {
      splash.classList.add('hide');
      open3D();
    };
    const splashTimer = setTimeout(finishSplash, 2200);
    document.getElementById('wsSkipBtn').addEventListener('click', () => {
      clearTimeout(splashTimer);
      finishSplash();
    });
  }

  document.getElementById('a3dCloseBtn').addEventListener('click', close3D);
  document.getElementById('a3dFullSiteBtn').addEventListener('click', close3D);

  overlay.addEventListener('wheel', (e) => { target += e.deltaY * 0.0025; });
  stage.addEventListener('pointerdown', (e) => { isDragging = true; moved = false; startY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    if (Math.abs(startY - e.clientY) > 6) moved = true;
    target += (startY - e.clientY) * 0.006;
    startY = e.clientY;
  });
  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    target = Math.round(target);
  });

  const pauseBtn = document.getElementById('a3dPause');
  document.getElementById('a3dPrev').addEventListener('click', () => target = Math.round(target) - 1);
  document.getElementById('a3dNext').addEventListener('click', () => target = Math.round(target) + 1);
  pauseBtn.addEventListener('click', () => { isPaused = !isPaused; pauseBtn.textContent = isPaused ? '▶' : '⏸'; });

  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') target = Math.round(target) + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') target = Math.round(target) - 1;
    else if (e.key === ' ') { e.preventDefault(); isPaused = !isPaused; pauseBtn.textContent = isPaused ? '▶' : '⏸'; }
    else if (e.key === 'Escape') close3D();
  });

  // Subtle 3D Mouse Tilt on All 2D Cards
  const tiltTargets = document.querySelectorAll('.service-box, .why-card, .project-showcase-card, .process-card, .matrix-item, .insight-card, .testimonial-card');
  tiltTargets.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();
