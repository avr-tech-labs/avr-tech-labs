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
      width: 86px; height: 86px;
      border-radius: 22px;
      background: conic-gradient(from 0deg, #00E1D9, #1e40af, #38BDF8, #00E1D9);
      padding: 3px;
      display: grid; place-items: center;
      box-shadow: 0 0 40px rgba(0, 225, 217, 0.45);
      margin-bottom: 20px;
      animation: wsPulse 2s ease-in-out infinite;
    }
    @keyframes wsPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.06); }
    }
    .ws-logo-inner {
      width: 100%; height: 100%;
      border-radius: 19px;
      background: #0a1224;
      display: grid; place-items: center;
      padding: 8px; overflow: hidden;
    }
    .ws-logo-inner img { width: 100%; height: 100%; object-fit: contain; }
    .ws-kicker {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.72rem;
      letter-spacing: 3px;
      color: #00E1D9;
      text-transform: uppercase;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .ws-title {
      font-size: clamp(1.8rem, 6vw, 3rem);
      font-weight: 900;
      letter-spacing: -0.8px;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #ffffff 30%, #00E1D9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .ws-sub {
      font-size: 0.9rem;
      color: #94a3b8;
      max-width: 440px;
      margin-bottom: 26px;
    }
    .ws-bar {
      width: 210px; height: 3px;
      background: rgba(255,255,255,0.1);
      border-radius: 999px; overflow: hidden;
    }
    .ws-bar-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #00E1D9, #38BDF8);
      animation: wsLoad 1.8s ease forwards;
    }
    @keyframes wsLoad { to { width: 100%; } }
    .ws-skip {
      margin-top: 18px;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.2);
      color: #cbd5e1;
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 0.75rem;
      cursor: pointer;
    }

    /* 2. Modern Interactive Bento Grid Overlay */
    #avr3dOverlay {
      position: fixed;
      inset: 0;
      background: #040710;
      color: #f8fafc;
      z-index: 10000;
      display: none;
      overflow-y: auto;
      overflow-x: hidden;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    }
    #avr3dOverlay.open {
      display: block;
      animation: bentoFade 0.28s ease;
    }
    @keyframes bentoFade {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Subtle Starfield & Aurora Glow */
    #a3dBgCanvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.5;
    }
    #a3dGlow {
      position: fixed;
      top: -120px;
      left: 50%;
      width: 680px;
      height: 420px;
      transform: translateX(-50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 225, 217, 0.16), rgba(56, 189, 248, 0.05) 50%, transparent 75%);
      filter: blur(85px);
      pointer-events: none;
      z-index: 1;
    }
    #avr3dOverlay::before {
      content: "";
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px);
      background-size: 48px 48px;
      mask-image: radial-gradient(circle at top center, black 35%, transparent 90%);
      -webkit-mask-image: radial-gradient(circle at top center, black 35%, transparent 90%);
      pointer-events: none;
      z-index: 1;
    }

    /* Container */
    .bento-shell {
      position: relative;
      z-index: 5;
      max-width: 1120px;
      margin: 0 auto;
      padding: 20px 18px 42px 18px;
    }

    /* Top Bar */
    .bento-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
      padding: 12px 16px;
      border-radius: 18px;
      background: rgba(10, 16, 30, 0.72);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.09);
    }
    .bento-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .bento-brand img {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      object-fit: contain;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(0, 225, 217, 0.35);
      padding: 3px;
    }
    .bento-brand-text strong {
      display: block;
      font-size: 0.92rem;
      font-weight: 800;
      letter-spacing: -0.2px;
      color: #f8fafc;
    }
    .bento-brand-text span {
      display: block;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      color: #00E1D9;
      letter-spacing: 0.8px;
    }
    .bento-top-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .bento-menu-btn {
      background: #00E1D9;
      color: #040812;
      border: none;
      padding: 8px 15px;
      border-radius: 999px;
      font-weight: 800;
      font-size: 0.78rem;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .bento-menu-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(0, 225, 217, 0.35);
    }
    .bento-close-btn {
      background: rgba(255,255,255,0.07);
      color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.14);
      width: 34px;
      height: 34px;
      border-radius: 50%;
      font-size: 13px;
      cursor: pointer;
      display: grid;
      place-items: center;
      transition: background 0.2s ease;
    }
    .bento-close-btn:hover { background: rgba(255,255,255,0.15); }

    /* Hero Header inside Hub */
    .bento-hero {
      text-align: center;
      margin-bottom: 22px;
    }
    .bento-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.68rem;
      color: #10B981;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.28);
      padding: 4px 12px;
      border-radius: 999px;
      margin-bottom: 12px;
    }
    .bento-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #10B981;
      box-shadow: 0 0 8px #10B981;
    }
    .bento-hero h1 {
      font-size: clamp(1.55rem, 4.5vw, 2.35rem);
      font-weight: 900;
      letter-spacing: -0.6px;
      margin: 0 0 8px 0;
      background: linear-gradient(135deg, #ffffff 35%, #94a3b8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .bento-hero p {
      font-size: 0.88rem;
      color: #94a3b8;
      max-width: 560px;
      margin: 0 auto 18px auto;
    }

    /* Filter Tabs */
    .bento-filters {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 22px;
    }
    .bento-filter-btn {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      color: #94a3b8;
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .bento-filter-btn:hover {
      border-color: rgba(0, 225, 217, 0.45);
      color: #f8fafc;
    }
    .bento-filter-btn.active {
      background: rgba(0, 225, 217, 0.14);
      border-color: #00E1D9;
      color: #00E1D9;
      box-shadow: 0 0 18px rgba(0, 225, 217, 0.22);
    }

    /* Responsive Bento Grid */
    .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 14px;
    }
    .bento-card {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-decoration: none;
      color: #f8fafc;
      padding: 20px;
      border-radius: 20px;
      background: linear-gradient(155deg, rgba(16, 24, 42, 0.84), rgba(9, 13, 24, 0.9));
      border: 1px solid rgba(255, 255, 255, 0.09);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      overflow: hidden;
      transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
      min-height: 165px;
    }
    .bento-card::before {
      content: "";
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--accent, #00E1D9), transparent);
      opacity: 0.7;
    }
    .bento-card:hover {
      transform: translateY(-4px);
      border-color: var(--accent, #00E1D9);
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), 0 0 22px rgba(0, 225, 217, 0.14);
    }
    .bento-card.span-8 { grid-column: span 8; }
    .bento-card.span-6 { grid-column: span 6; }
    .bento-card.span-4 { grid-column: span 4; }
    .bento-card.hidden { display: none; }

    .bento-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
    }
    .bento-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.8px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255,255,255,0.06);
      color: var(--accent, #00E1D9);
      border: 1px solid rgba(255,255,255,0.08);
    }
    .bento-arrow {
      font-size: 0.9rem;
      color: #64748b;
      transition: transform 0.2s ease, color 0.2s ease;
    }
    .bento-card:hover .bento-arrow {
      color: var(--accent, #00E1D9);
      transform: translate(2px, -2px);
    }
    .bento-card h3 {
      font-size: 1.2rem;
      font-weight: 800;
      margin: 0 0 6px 0;
      letter-spacing: -0.3px;
    }
    .bento-card p {
      font-size: 0.84rem;
      color: #94a3b8;
      margin: 0 0 14px 0;
      line-height: 1.48;
    }
    .bento-card-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 10px;
      border-top: 1px solid rgba(255,255,255,0.07);
      font-size: 0.74rem;
    }
    .bento-metric {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      color: var(--accent, #00E1D9);
    }
    .bento-cta {
      color: #e2e8f0;
      font-weight: 700;
    }

    /* Footer Row */
    .bento-foot {
      margin-top: 26px;
      padding-top: 16px;
      border-top: 1px solid rgba(255,255,255,0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 0.75rem;
      color: #64748b;
    }

    /* Navbar Trigger Pill */
    .nav-3d-pill {
      background: rgba(0, 225, 217, 0.14);
      color: #00E1D9;
      border: 1px solid rgba(0, 225, 217, 0.45);
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
    }

    /* Responsive Breakpoints */
    @media (max-width: 900px) {
      .bento-card.span-8,
      .bento-card.span-6,
      .bento-card.span-4 {
        grid-column: span 6;
      }
    }
    @media (max-width: 600px) {
      .bento-shell { padding: 14px 12px 36px 12px; }
      .bento-top { padding: 10px 12px; margin-bottom: 18px; }
      .bento-grid { grid-template-columns: 1fr; gap: 12px; }
      .bento-card.span-8,
      .bento-card.span-6,
      .bento-card.span-4 {
        grid-column: span 1;
        min-height: 145px;
        padding: 16px;
      }
    }
  `;
  document.head.appendChild(style);

  // Welcome Splash Screen (Home Page only)
  const isHome = !window.location.hash && (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || !window.location.pathname.includes('services.html'));
  let splash = null;
  if (isHome) {
    splash = document.createElement('div');
    splash.id = 'avrWelcomeSplash';
    splash.innerHTML = `
      <div class="ws-logo-ring">
        <div class="ws-logo-inner"><img src="avr-logo.png" alt="AVR Tech Labs" /></div>
      </div>
      <div class="ws-kicker">AVR TECH LABS</div>
      <h1 class="ws-title">Welcome to AVR Tech Labs</h1>
      <p class="ws-sub">Scalable Web Platforms, Mobile Apps & Custom Institutional ERP Systems</p>
      <div class="ws-bar"><div class="ws-bar-fill"></div></div>
      <button class="ws-skip" id="wsSkipBtn">Enter Hub →</button>
    `;
    document.body.appendChild(splash);
  }

  // Bento Grid Data (Business-Focused)
  const items = [
    {
      cat: "services", span: "span-8", badge: "CORE SERVICE",
      title: "Full-Stack Web Engineering",
      desc: "High-speed React.js portals, Node.js REST APIs, and scalable MongoDB cloud architectures built for modern businesses.",
      metric: "2–3 Weeks Delivery", cta: "Explore Specs", accent: "#00E1D9", link: "services.html#web"
    },
    {
      cat: "services", span: "span-4", badge: "MOBILE APPS",
      title: "React Native Mobile",
      desc: "Cross-platform Android & iOS applications engineered with Expo CLI for 60 FPS fluidity.",
      metric: "Android + iOS", cta: "View Details", accent: "#38BDF8", link: "services.html#mobile"
    },
    {
      cat: "projects", span: "span-6", badge: "LIVE PROJECT • ERP",
      title: "Sri Bharathi EM School ERP",
      desc: "Complete institutional management: student attendance, automated WhatsApp absent alerts, fee ledgers, and report cards.",
      metric: "Live on Netlify", cta: "Open Portal", accent: "#A855F7", link: "https://sri-bharathi-em-school.netlify.app/"
    },
    {
      cat: "projects", span: "span-6", badge: "LIVE PROJECT • PORTAL",
      title: "PSO Career Hub",
      desc: "Bilingual Telugu & English student guidance platform with A-to-Z roadmaps, calculators, and Firebase real-time updates.",
      metric: "Live Portal", accent: "#10B981", cta: "Open Portal", link: "https://avr-tech-labs.github.io/PSO-ORG/"
    },
    {
      cat: "tools", span: "span-4", badge: "FINTECH UTILITY",
      title: "FinCalc Hub",
      desc: "Zero-latency financial planning and daily utility calculators running smoothly in the browser.",
      metric: "Live Tool", cta: "Launch Tool", accent: "#F59E0B", link: "https://avr-tech-labs.github.io/fincalc-hub/"
    },
    {
      cat: "services", span: "span-4", badge: "DESIGN SYSTEM",
      title: "UI/UX Re-Engineering",
      desc: "Dark/light dual-theme redesigns with modern glassmorphism focused on client trust and conversions.",
      metric: "1–2 Weeks", cta: "View Specs", accent: "#EC4899", link: "services.html#uiux"
    },
    {
      cat: "tools", span: "span-4", badge: "INTERACTIVE TOOL",
      title: "Project Cost Estimator",
      desc: "Calculate your ballpark investment and sprint timeline instantly before booking a consultation.",
      metric: "Instant Quote", cta: "Calculate", accent: "#F43F5E", link: "index.html#estimator"
    }
  ];

  // Overlay HTML
  const overlay = document.createElement('div');
  overlay.id = 'avr3dOverlay';
  overlay.innerHTML = `
    <canvas id="a3dBgCanvas"></canvas>
    <div id="a3dGlow"></div>

    <div class="bento-shell">
      <div class="bento-top">
        <div class="bento-brand">
          <img src="avr-logo.png" alt="AVR Tech Labs" />
          <div class="bento-brand-text">
            <strong>AVR TECH LABS</strong>
            <span>SOLUTIONS & LIVE HUB</span>
          </div>
        </div>
        <div class="bento-top-actions">
          <button class="bento-menu-btn" id="bentoFullSiteBtn">Full Website →</button>
          <button class="bento-close-btn" id="bentoCloseBtn" aria-label="Close">✕</button>
        </div>
      </div>

      <div class="bento-hero">
        <div class="bento-status"><span class="bento-dot"></span> Accepting New Projects • 99.9% Uptime Architecture</div>
        <h1>Digital Products Built to Scale</h1>
        <p>Browse our core engineering services, live deployed portals, and interactive tools in one clean hub.</p>
      </div>

      <div class="bento-filters" id="bentoFilters">
        <button class="bento-filter-btn active" data-filter="all">All (7)</button>
        <button class="bento-filter-btn" data-filter="services">Services (3)</button>
        <button class="bento-filter-btn" data-filter="projects">Live Projects (2)</button>
        <button class="bento-filter-btn" data-filter="tools">Tools (2)</button>
      </div>

      <div class="bento-grid" id="bentoGrid"></div>

      <div class="bento-foot">
        <span>© 2027 AVR Tech Labs • Anantapur, Andhra Pradesh</span>
        <span>Web • Mobile • Institutional ERP</span>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Render Bento Cards
  const grid = document.getElementById('bentoGrid');
  items.forEach((item) => {
    const card = document.createElement('a');
    card.className = `bento-card ${item.span}`;
    card.setAttribute('data-cat', item.cat);
    card.href = item.link;
    if (item.link.startsWith('http')) {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    } else {
      card.addEventListener('click', closeHub);
    }
    card.style.setProperty('--accent', item.accent);
    card.innerHTML = `
      <div>
        <div class="bento-card-top">
          <span class="bento-badge">${item.badge}</span>
          <span class="bento-arrow">↗</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="bento-card-foot">
        <span class="bento-metric">${item.metric}</span>
        <span class="bento-cta">${item.cta} →</span>
      </div>
    `;
    grid.appendChild(card);
  });

  // Filter Logic
  const filterBtns = overlay.querySelectorAll('.bento-filter-btn');
  const cards = overlay.querySelectorAll('.bento-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');
      cards.forEach((c) => {
        if (f === 'all' || c.getAttribute('data-cat') === f) {
          c.classList.remove('hidden');
        } else {
          c.classList.add('hidden');
        }
      });
    });
  });

  // Subtle Ambient Particle Background
  const bgCanvas = document.getElementById('a3dBgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgParticles = [], animId = null;

  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener('resize', resizeBg);

  const count = window.innerWidth < 720 ? 28 : 48;
  for (let i = 0; i < count; i++) {
    bgParticles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.45 + 0.15,
      color: i % 3 === 0 ? 'rgba(0, 225, 217,' : 'rgba(255, 255, 255,'
    });
  }

  function renderBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let i = 0; i < bgParticles.length; i++) {
      const p = bgParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = bgCanvas.width;
      if (p.x > bgCanvas.width) p.x = 0;
      if (p.y < 0) p.y = bgCanvas.height;
      if (p.y > bgCanvas.height) p.y = 0;
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `${p.color} ${p.alpha})`;
      bgCtx.fill();
    }
    animId = requestAnimationFrame(renderBg);
  }

  function openHub() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (!animId) renderBg();
  }
  function closeHub() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (animId) { cancelAnimationFrame(animId); animId = null; }
  }

  // Add Hub pill in Navbar
  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    const hubBtn = document.createElement('button');
    hubBtn.className = 'nav-3d-pill';
    hubBtn.textContent = 'Hub';
    hubBtn.title = 'Open Solutions Bento Hub';
    hubBtn.addEventListener('click', openHub);
    navActions.prepend(hubBtn);
  }

  if (splash) {
    const finishSplash = () => { splash.classList.add('hide'); openHub(); };
    const splashTimer = setTimeout(finishSplash, 1900);
    document.getElementById('wsSkipBtn').addEventListener('click', () => {
      clearTimeout(splashTimer);
      finishSplash();
    });
  }

  document.getElementById('bentoCloseBtn').addEventListener('click', closeHub);
  document.getElementById('bentoFullSiteBtn').addEventListener('click', closeHub);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeHub();
  });
})();
