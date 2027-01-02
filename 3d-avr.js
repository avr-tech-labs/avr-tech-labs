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
      background: #ffffff;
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
      animation: wsLoad 1.9s ease forwards;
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

    /* 2. Full-Screen 3D Orbit Circle Overlay */
    #avr3dOverlay {
      position: fixed;
      inset: 0;
      background: #050507;
      color: #f8fafc;
      z-index: 10000;
      display: none;
      overflow: hidden;
      user-select: none;
      touch-action: none;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    }
    #avr3dOverlay.open { display: block; animation: a3dFade 0.3s ease; }
    @keyframes a3dFade { from { opacity: 0; } to { opacity: 1; } }

    /* Live Starfield / Particle Canvas Background */
    #a3dBgCanvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.65;
    }

    /* Moving Ambient Aurora Spotlight */
    #a3dGlow {
      position: fixed; top: 50%; left: 50%;
      width: 540px; height: 540px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 225, 217, 0.16), rgba(56, 189, 248, 0.05) 45%, transparent 72%);
      filter: blur(85px);
      pointer-events: none;
      z-index: 1;
      animation: auroraDrift 11s ease-in-out infinite alternate;
    }
    @keyframes auroraDrift {
      0% { transform: translate(-52%, -52%) scale(0.95); }
      50% { transform: translate(-48%, -48%) scale(1.08); }
      100% { transform: translate(-50%, -52%) scale(1); }
    }

    /* Subtle Dark Grid */
    #avr3dOverlay::before {
      content: "";
      position: fixed; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.032) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.032) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(circle at center, black 42%, transparent 92%);
      -webkit-mask-image: radial-gradient(circle at center, black 42%, transparent 92%);
      pointer-events: none;
      z-index: 2;
    }

    /* Dynamic Headline & Subheadline -> Top-Right Compact Box (Isolated Zone) */
    .a3d-dynamic-head {
      position: fixed;
      top: 66px;
      right: 14px;
      left: auto;
      transform: none;
      text-align: right;
      z-index: 260;
      pointer-events: none;
      width: 64%;
      max-width: 280px;
      padding: 9px 13px;
      border-radius: 14px;
      background: rgba(5, 5, 10, 0.9);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.65);
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    .a3d-dynamic-head.swap {
      opacity: 0;
      transform: translateY(-6px);
    }
    .a3d-dh-kicker {
      display: inline-block;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5px;
      font-weight: 800;
      letter-spacing: 1.6px;
      color: #00E1D9;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .a3d-dh-title {
      font-size: clamp(0.96rem, 3.4vw, 1.3rem);
      font-weight: 900;
      color: #f8fafc;
      margin: 0 0 3px 0;
      letter-spacing: -0.3px;
      line-height: 1.15;
    }
    .a3d-dh-sub {
      font-size: 9.5px;
      color: #94a3b8;
      margin: 0;
      line-height: 1.3;
    }

    /* Top Header */
    .a3d-top {
      position: fixed; top: 0; left: 0; width: 100%;
      padding: 14px 16px;
      display: flex; justify-content: space-between; align-items: center;
      z-index: 280;
    }

    /* Live Moving 3D Mood Orb */
    .a3d-brand-wrap {
      display: flex; align-items: center; gap: 10px;
      position: relative;
    }
    .a3d-mood-orb {
      width: 50px; height: 50px;
      border-radius: 50%;
      display: grid; place-items: center;
      cursor: pointer;
      position: relative;
      z-index: 2;
      overflow: hidden;
      background: radial-gradient(circle at 32% 26%, #dcfce7 0%, #22c55e 42%, #052e16 95%);
      box-shadow:
        0 10px 26px rgba(34, 197, 94, 0.5),
        inset 0 4px 10px rgba(255,255,255,0.72),
        inset 0 -8px 14px rgba(0,0,0,0.55);
      animation: orbFloat 3.4s ease-in-out infinite;
      transition: background 0.35s ease, box-shadow 0.35s ease;
    }
    @keyframes orbFloat {
      0%, 100% { transform: translateY(0px) rotate(-6deg) scale(1); }
      25% { transform: translateY(-4px) rotate(4deg) scale(1.04); }
      50% { transform: translateY(1px) rotate(8deg) scale(0.98); }
      75% { transform: translateY(-3px) rotate(-4deg) scale(1.03); }
    }
    .a3d-mood-orb::before {
      content: "";
      position: absolute;
      inset: -40%;
      background: linear-gradient(120deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%);
      animation: orbShine 3.8s ease-in-out infinite;
      pointer-events: none;
    }
    @keyframes orbShine {
      0% { transform: translateX(-80%) rotate(10deg); }
      50%, 100% { transform: translateX(80%) rotate(10deg); }
    }
    .a3d-mood-orb::after {
      content: "";
      position: absolute;
      top: 5px; left: 9px;
      width: 22px; height: 10px;
      border-radius: 50%;
      background: linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.1));
      filter: blur(1px);
      transform: rotate(-20deg);
      pointer-events: none;
    }
    .a3d-mood-orb:active { transform: scale(0.9) !important; }

    .a3d-mood-orb.mood-0 { background: radial-gradient(circle at 32% 26%, #dcfce7 0%, #22c55e 42%, #052e16 95%); box-shadow: 0 10px 26px rgba(34, 197, 94, 0.55), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55); }
    .a3d-mood-orb.mood-1 { background: radial-gradient(circle at 32% 26%, #fee2e2 0%, #ef4444 45%, #450a0a 95%); box-shadow: 0 10px 28px rgba(239, 68, 68, 0.65), inset 0 4px 10px rgba(255,255,255,0.6), inset 0 -8px 14px rgba(0,0,0,0.55); }
    .a3d-mood-orb.mood-2 { background: radial-gradient(circle at 32% 26%, #fce7f3 0%, #ec4899 45%, #500724 95%); box-shadow: 0 10px 28px rgba(236, 72, 153, 0.65), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.5); }
    .a3d-mood-orb.mood-3 { background: radial-gradient(circle at 32% 26%, #cffafe 0%, #06b6d4 45%, #083344 95%); box-shadow: 0 10px 28px rgba(6, 182, 212, 0.65), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55); }
    .a3d-mood-orb.mood-4 { background: radial-gradient(circle at 32% 26%, #fef3c7 0%, #f59e0b 45%, #451a03 95%); box-shadow: 0 10px 28px rgba(245, 158, 11, 0.6), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55); }
    .a3d-mood-orb.mood-5 { background: radial-gradient(circle at 32% 26%, #ede9fe 0%, #8b5cf6 45%, #2e1065 95%); box-shadow: 0 10px 28px rgba(139, 92, 246, 0.65), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55); }

    .a3d-mood-svg {
      width: 30px; height: 30px;
      pointer-events: none;
      filter: drop-shadow(0 2px 2px rgba(0,0,0,0.35));
      animation: faceLook 4.2s ease-in-out infinite;
    }
    @keyframes faceLook {
      0%, 100% { transform: translate(0px, 0px); }
      25% { transform: translate(2.5px, -1.5px); }
      50% { transform: translate(0px, 1.5px); }
      75% { transform: translate(-2.5px, -1px); }
    }

    .a3d-click-bubble {
      position: absolute;
      top: 56px;
      left: 0;
      background: #bef264;
      color: #052e16;
      font-size: 10px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
      box-shadow: 0 6px 18px rgba(190, 242, 100, 0.35);
      animation: a3dBounce 1.8s ease-in-out infinite;
      pointer-events: none;
      transition: background 0.3s ease, color 0.3s ease;
    }
    .a3d-click-bubble::before {
      content: "";
      position: absolute;
      top: -4px;
      left: 18px;
      width: 8px;
      height: 8px;
      background: inherit;
      transform: rotate(45deg);
    }
    @keyframes a3dBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(4px); }
    }

    .a3d-top-actions { display: flex; gap: 8px; align-items: center; }
    .a3d-menu-btn {
      background: #f5f2e9;
      color: #111111;
      border: none;
      padding: 7px 15px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
    }
    .a3d-close {
      background: rgba(255,255,255,0.08);
      color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.16);
      width: 34px; height: 34px;
      border-radius: 50%;
      font-size: 13px;
      cursor: pointer;
      display: grid; place-items: center;
    }

    /* Full-Screen 3D Menu Drawer (All 8 items from 2nd photo) */
    #a3dMenuDrawer {
      position: fixed;
      inset: 0;
      background: rgba(4, 8, 18, 0.96);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      z-index: 400;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      padding: 24px;
    }
    #a3dMenuDrawer.open { display: flex; animation: a3dFade 0.25s ease; }
    .a3d-drawer-close {
      position: fixed;
      top: 16px;
      right: 16px;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.2);
      background: rgba(255,255,255,0.08);
      color: #f8fafc;
      font-size: 16px;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .a3d-drawer-link {
      font-size: 1.25rem;
      font-weight: 700;
      color: #cbd5e1;
      text-decoration: none;
      padding: 6px 20px;
      border-radius: 12px;
      transition: all 0.2s ease;
    }
    .a3d-drawer-link:hover, .a3d-drawer-link.active {
      color: #00E1D9;
      background: rgba(0, 225, 217, 0.12);
    }

    /* 3D Orbit Circle Stage (Strictly Isolated Zone) */
    .a3d-stage {
      position: fixed;
      top: 152px;
      bottom: 128px;
      left: 0;
      right: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      z-index: 5;
      overflow: hidden;
    }
    .a3d-stage:active { cursor: grabbing; }

    /* Center Full Glowing Ring Track */
    .a3d-orbit-ring {
      position: relative;
      width: 490px;
      height: 490px;
      border-radius: 50%;
      border: 1.5px dashed rgba(0, 225, 217, 0.35);
      box-shadow: 0 0 60px rgba(0, 225, 217, 0.08), inset 0 0 60px rgba(0, 225, 217, 0.06);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .a3d-orbit-ring::before {
      content: "";
      position: absolute;
      inset: 30px;
      border-radius: 50%;
      border: 1px solid rgba(56, 189, 248, 0.2);
      pointer-events: none;
    }

    /* Center AVR TECH LABS Core Badge */
    .a3d-center-core {
      position: absolute;
      width: 146px;
      height: 146px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #0f1f3d 0%, #060b16 72%);
      border: 2px solid #00E1D9;
      box-shadow:
        0 0 38px rgba(0, 225, 217, 0.45),
        inset 0 0 24px rgba(0, 225, 217, 0.22);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      z-index: 120;
      padding: 12px;
      pointer-events: none;
      animation: corePulse 3.2s ease-in-out infinite;
    }
    @keyframes corePulse {
      0%, 100% { box-shadow: 0 0 34px rgba(0, 225, 217, 0.4), inset 0 0 20px rgba(0, 225, 217, 0.18); }
      50% { box-shadow: 0 0 52px rgba(0, 225, 217, 0.68), inset 0 0 28px rgba(0, 225, 217, 0.32); }
    }
    .a3d-center-core img {
      width: 34px;
      height: 34px;
      object-fit: contain;
      background: #ffffff;
      border-radius: 8px;
      padding: 3px;
      margin-bottom: 6px;
    }
    .a3d-core-title {
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.8px;
      line-height: 1.1;
      background: linear-gradient(135deg, #ffffff 30%, #00E1D9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-transform: uppercase;
    }
    .a3d-core-sub {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5px;
      color: #94a3b8;
      letter-spacing: 1px;
      margin-top: 3px;
      text-transform: uppercase;
    }

    /* Orbiting Cards around the Full Circle */
    .a3d-card {
      position: absolute;
      width: 148px;
      height: 92px;
      border-radius: 13px;
      padding: 9px 11px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      color: #f8fafc;
      text-decoration: none;
      background: linear-gradient(155deg, rgba(22, 28, 42, 0.96), rgba(11, 14, 22, 0.96));
      border: 1px solid rgba(255,255,255,0.16);
      box-shadow: 0 14px 32px rgba(0,0,0,0.8);
      overflow: hidden;
      cursor: pointer;
      will-change: transform, opacity;
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }
    .a3d-card::before {
      content: "";
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2.5px;
      background: var(--accent, #00E1D9);
    }
    .a3d-card.is-active {
      background: linear-gradient(155deg, rgba(28, 36, 56, 0.99), rgba(14, 19, 30, 0.99));
      border-color: var(--accent, #00E1D9);
      box-shadow: 0 18px 42px rgba(0,0,0,0.92), 0 0 24px color-mix(in srgb, var(--accent, #00E1D9) 45%, transparent);
    }
    .a3d-card-top { display: flex; justify-content: space-between; align-items: center; }
    .a3d-badge {
      font-size: 6.8px; font-weight: 800; letter-spacing: 0.7px;
      padding: 2px 6px; border-radius: 999px;
      background: rgba(255,255,255,0.08);
      color: var(--accent, #00E1D9);
    }
    .a3d-num { font-size: 8px; font-weight: 700; color: rgba(255,255,255,0.4); }
    .a3d-card h2 { font-size: 12px; font-weight: 800; margin: 0 0 2px 0; line-height: 1.2; }
    .a3d-card p { font-size: 8.5px; color: #94a3b8; margin: 0; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
    .a3d-card-foot {
      display: flex; justify-content: space-between; align-items: center;
      padding-top: 4px; border-top: 1px solid rgba(255,255,255,0.08);
    }
    .a3d-metric {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5px; color: var(--accent, #00E1D9); font-weight: 700;
    }
    .a3d-open { font-size: 8px; font-weight: 700; color: #f8fafc; }

    /* Bottom-Left Controls Box */
    .a3d-controls-wrap {
      position: fixed;
      bottom: 62px;
      left: 14px;
      right: auto;
      top: auto;
      transform: none;
      text-align: left;
      z-index: 260;
      padding: 7px 11px;
      border-radius: 15px;
      background: rgba(6, 6, 10, 0.88);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
    }
    .a3d-controls {
      display: flex;
      gap: 7px;
      justify-content: flex-start;
      margin-bottom: 4px;
    }
    .a3d-ctrl {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.2);
      background: rgba(255,255,255,0.08);
      color: #f8fafc;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .a3d-ctrl svg { width: 12px; height: 12px; stroke: #f8fafc; fill: none; }
    .a3d-hint {
      position: static;
      font-size: 7px;
      letter-spacing: 1.2px;
      color: rgba(255, 255, 255, 0.78);
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      white-space: nowrap;
      pointer-events: none;
    }

    /* Bottom Footer Info */
    .a3d-bottom {
      position: fixed; bottom: 14px; left: 16px; right: 16px;
      display: flex; justify-content: space-between; align-items: center; z-index: 200;
    }
    .a3d-bio { display: flex; align-items: center; gap: 10px; }
    .a3d-bio img {
      width: 34px; height: 34px; border-radius: 50%;
      object-fit: contain; background: #fff; padding: 3px;
    }
    .a3d-bio small { display: block; font-size: 8px; color: #71717a; letter-spacing: 1px; font-weight: 700; }
    .a3d-bio strong { display: block; font-size: 11.5px; color: #f4f4f5; }
    .a3d-credit { font-size: 10px; color: #52525b; font-weight: 600; }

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

    /* Mobile Responsive Fix: Full Circle, Zero Card Touching */
    @media (max-width: 720px) {
      .a3d-credit { display: none; }
      .a3d-dynamic-head {
        top: 66px;
        right: 12px;
        width: 63%;
        padding: 7px 11px;
      }
      .a3d-stage {
        top: 158px;
        bottom: 130px;
      }
      .a3d-orbit-ring {
        width: 268px;
        height: 268px;
      }
      .a3d-orbit-ring::before { inset: 18px; }
      .a3d-center-core {
        width: 98px;
        height: 98px;
        padding: 6px;
      }
      .a3d-center-core img {
        width: 24px;
        height: 24px;
        margin-bottom: 3px;
      }
      .a3d-core-title { font-size: 9.5px; }
      .a3d-core-sub { font-size: 5.8px; }
      .a3d-card {
        width: 94px;
        height: 60px;
        padding: 6px 7px;
        border-radius: 10px;
      }
      .a3d-card h2 { font-size: 9px; margin: 0; }
      .a3d-card p { display: none; }
      .a3d-card-foot { padding-top: 2px; }
      .a3d-metric { font-size: 6.5px; }
      .a3d-open { font-size: 7px; }
      .a3d-controls-wrap {
        bottom: 58px;
        left: 12px;
        padding: 6px 9px;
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
      <div class="ws-kicker">INITIALIZING EXPERIENCE</div>
      <h1 class="ws-title">Welcome to AVR Tech Labs</h1>
      <p class="ws-sub">Architecting High-Performance Digital Ecosystems • Scalable Web & Mobile Engineering</p>
      <div class="ws-bar"><div class="ws-bar-fill"></div></div>
      <button class="ws-skip" id="wsSkipBtn">Skip Intro →</button>
    `;
    document.body.appendChild(splash);
  }

  const pauseIconSvg = `<svg viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round"><line x1="9" y1="6" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="18"/></svg>`;
  const playIconSvg = `<svg viewBox="0 0 24 24" stroke-width="2" stroke-linejoin="round"><polygon points="8,5 19,12 8,19" fill="#f8fafc"/></svg>`;

  // 8 Items matching the 2nd photo navigation menu
  const items = [
    {
      badge: "HOME", title: "Home", desc: "Welcome to AVR Tech Labs.",
      metric: "Hero", accent: "#00E1D9", link: "index.html#hero",
      kicker: "START HERE", headline: "AVR Tech Labs Home", subhead: "Scalable software architecture & digital engineering."
    },
    {
      badge: "SERVICES", title: "Capabilities", desc: "Web, Mobile & ERP engineering.",
      metric: "Details", accent: "#38BDF8", link: "services.html",
      kicker: "CORE SERVICES", headline: "Technical Capabilities", subhead: "Full-stack web, mobile apps, ERP & UI/UX specs."
    },
    {
      badge: "AI TOOL", title: "Advisor", desc: "Interactive architecture blueprint.",
      metric: "Terminal", accent: "#A855F7", link: "index.html#advisor",
      kicker: "SYSTEM DESIGN", headline: "Architecture Advisor", subhead: "Preview recommended tech stacks & cloud topology."
    },
    {
      badge: "WHY US", title: "Advantage", desc: "Fast sprints & IP ownership.",
      metric: "2-4 Wks", accent: "#10B981", link: "index.html#why-us",
      kicker: "THE AVR EDGE", headline: "Our Advantage", subhead: "Direct architect access & 100% source code ownership."
    },
    {
      badge: "IMPACT", title: "ROI", desc: "Calculate time & cost saved.",
      metric: "Calc", accent: "#F59E0B", link: "index.html#roi",
      kicker: "TANGIBLE IMPACT", headline: "Digitization ROI", subhead: "Estimate hours & expenses saved with automation."
    },
    {
      badge: "WORK", title: "Work", desc: "Live portals, apps & games.",
      metric: "7 Live", accent: "#EC4899", link: "index.html#portfolio",
      kicker: "PORTFOLIO", headline: "Featured Work", subhead: "Explore PSO Hub, School ERP, FinCalc & more."
    },
    {
      badge: "QUOTE", title: "Estimator", desc: "Instant project budget quote.",
      metric: "Instant", accent: "#F43F5E", link: "index.html#estimator",
      kicker: "BUDGET TOOL", headline: "Cost Estimator", subhead: "Get a quick timeline & ballpark cost estimate."
    },
    {
      badge: "REACH", title: "Contact", desc: "Start your project today.",
      metric: "24 Hr", accent: "#22C55E", link: "index.html#contact",
      kicker: "GET IN TOUCH", headline: "Start a Conversation", subhead: "Connect via email, form or direct WhatsApp."
    }
  ];

  // 3D Orbit Circle Overlay HTML
  const overlay = document.createElement('div');
  overlay.id = 'avr3dOverlay';
  overlay.innerHTML = `
    <canvas id="a3dBgCanvas"></canvas>
    <div id="a3dGlow"></div>

    <div class="a3d-dynamic-head" id="a3dDynamicHead">
      <span class="a3d-dh-kicker" id="a3dDhKicker">START HERE</span>
      <h2 class="a3d-dh-title" id="a3dDhTitle">AVR Tech Labs Home</h2>
      <p class="a3d-dh-sub" id="a3dDhSub">Scalable software architecture & digital engineering.</p>
    </div>

    <div class="a3d-top">
      <div class="a3d-brand-wrap">
        <div class="a3d-mood-orb mood-0" id="a3dMoodOrb" title="Click me!">
          <svg class="a3d-mood-svg" id="a3dMoodSvg" viewBox="0 0 64 64"></svg>
        </div>
        <div class="a3d-click-bubble" id="a3dClickBubble">click me!</div>
      </div>
      <div class="a3d-top-actions">
        <button class="a3d-menu-btn" id="a3dFullSiteBtn">menu &bull;</button>
        <button class="a3d-close" id="a3dCloseBtn">✕</button>
      </div>
    </div>

    <div id="a3dMenuDrawer">
      <button class="a3d-drawer-close" id="a3dDrawerClose">✕</button>
      ${items.map((item, idx) => `<a href="${item.link}" class="a3d-drawer-link${idx === 0 ? ' active' : ''}">${item.title}</a>`).join('')}
      <button class="nav-3d-pill" id="a3dDrawerBackBtn" style="margin-top: 8px; padding: 8px 20px;">3D View</button>
    </div>

    <div class="a3d-controls-wrap">
      <div class="a3d-controls">
        <button class="a3d-ctrl" id="a3dPrev" aria-label="Previous">
          <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        </button>
        <button class="a3d-ctrl" id="a3dPause" aria-label="Pause or Play">${pauseIconSvg}</button>
        <button class="a3d-ctrl" id="a3dNext" aria-label="Next">
          <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </div>
      <p class="a3d-hint">ROTATE OR DRAG</p>
    </div>

    <div class="a3d-stage" id="a3dStage">
      <div class="a3d-orbit-ring" id="a3dOrbitRing">
        <div class="a3d-center-core">
          <img src="avr-logo.png" alt="AVR Tech Labs" />
          <div class="a3d-core-title">AVR<br/>TECH LABS</div>
          <div class="a3d-core-sub">3D ECOSYSTEM</div>
        </div>
        <div id="a3dCarousel"></div>
      </div>
    </div>

    <div class="a3d-bottom">
      <div class="a3d-bio">
        <img src="avr-logo.png" alt="AVR Tech Labs" />
        <div>
          <small>AVR TECH LABS</small>
          <strong>Web, Mobile & ERP Engineering.</strong>
        </div>
      </div>
      <div class="a3d-credit">© 2026 AVR TECH LABS</div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Live Ambient Starfield Background Canvas
  const bgCanvas = document.getElementById('a3dBgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgParticles = [];

  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener('resize', resizeBg);

  const particleCount = window.innerWidth < 720 ? 34 : 58;
  for (let i = 0; i < particleCount; i++) {
    bgParticles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.55 + 0.2,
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
  }

  // 6 Realistic Moving SVG Faces
  const moods = [
    { name: 'smile', bubbleBg: '#bef264', bubbleColor: '#052e16', svg: `<circle cx="22" cy="26" r="4.5" fill="#052e16"/><circle cx="42" cy="26" r="4.5" fill="#052e16"/><path d="M16 38 Q32 54 48 38" stroke="#052e16" stroke-width="5.5" stroke-linecap="round" fill="none"/>` },
    { name: 'angry', bubbleBg: '#fca5a5', bubbleColor: '#450a0a', svg: `<path d="M14 20 L28 26" stroke="#450a0a" stroke-width="5" stroke-linecap="round"/><path d="M50 20 L36 26" stroke="#450a0a" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="30" r="3.8" fill="#450a0a"/><circle cx="42" cy="30" r="3.8" fill="#450a0a"/><path d="M18 47 Q32 37 46 47" stroke="#450a0a" stroke-width="5" stroke-linecap="round" fill="none"/>` },
    { name: 'love', bubbleBg: '#fbcfe8', bubbleColor: '#500724', svg: `<path d="M22 31 C22 25 14 21 14 16 C14 12 18 11 22 15 C26 11 30 12 30 16 C30 21 22 25 22 31 Z" fill="#881337"/><path d="M42 31 C42 25 34 21 34 16 C34 12 38 11 42 15 C46 11 50 12 50 16 C50 21 42 25 42 31 Z" fill="#881337"/><path d="M18 40 Q32 52 46 40" stroke="#500724" stroke-width="5" stroke-linecap="round" fill="none"/>` },
    { name: 'cool', bubbleBg: '#a5f3fc', bubbleColor: '#083344', svg: `<rect x="11" y="21" width="18" height="12" rx="4" fill="#083344"/><rect x="35" y="21" width="18" height="12" rx="4" fill="#083344"/><line x1="29" y1="26" x2="35" y2="26" stroke="#083344" stroke-width="4"/><path d="M20 44 Q32 50 44 42" stroke="#083344" stroke-width="4.5" stroke-linecap="round" fill="none"/>` },
    { name: 'wink', bubbleBg: '#fde68a', bubbleColor: '#451a03', svg: `<circle cx="22" cy="26" r="4.5" fill="#451a03"/><path d="M36 27 Q42 20 48 27" stroke="#451a03" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M18 40 Q32 52 46 40" stroke="#451a03" stroke-width="5" stroke-linecap="round" fill="none"/>` },
    { name: 'shock', bubbleBg: '#ddd6fe', bubbleColor: '#2e1065', svg: `<circle cx="22" cy="25" r="5.5" fill="#2e1065"/><circle cx="42" cy="25" r="5.5" fill="#2e1065"/><ellipse cx="32" cy="44" rx="7" ry="9" fill="#2e1065"/>` }
  ];

  let moodIdx = 0;
  const moodOrb = document.getElementById('a3dMoodOrb');
  const moodSvg = document.getElementById('a3dMoodSvg');
  const clickBubble = document.getElementById('a3dClickBubble');

  function applyMood(idx) {
    const m = moods[idx];
    moodOrb.className = `a3d-mood-orb mood-${idx}`;
    moodSvg.innerHTML = m.svg;
    clickBubble.style.background = m.bubbleBg;
    clickBubble.style.color = m.bubbleColor;
    clickBubble.textContent = idx === 0 ? 'click me!' : m.name + '!';
  }
  applyMood(0);
  moodOrb.addEventListener('click', () => {
    moodIdx = (moodIdx + 1) % moods.length;
    applyMood(moodIdx);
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

  const carousel = document.getElementById('a3dCarousel');
  const stage = document.getElementById('a3dStage');
  const menuDrawer = document.getElementById('a3dMenuDrawer');
  let progress = 0, target = 0, isPaused = false, isDragging = false, moved = false, startX = 0, animId = null, lastIdx = -1;

  const cards = items.map((item, i) => {
    const el = document.createElement('a');
    el.className = 'a3d-card';
    el.href = item.link;
    if (item.link.startsWith('http')) { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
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
        <span class="a3d-open">Open ↗</span>
      </div>
    `;
    el.addEventListener('click', (e) => {
      if (moved) { e.preventDefault(); return; }
      if (!item.link.startsWith('http')) close3D();
    });
    carousel.appendChild(el);
    return el;
  });

  function updateCircle() {
    renderBg();
    if (!isPaused && !isDragging) target += 0.0038;
    progress += (target - progress) * 0.09;
    const total = cards.length;
    const isMobile = window.innerWidth < 720;

    // Responsive circle radius so FULL circle fits cleanly with zero card overlap
    const radius = isMobile ? 128 : 245;

    const activeIdx = ((Math.round(progress) % total) + total) % total;
    if (activeIdx !== lastIdx) {
      lastIdx = activeIdx;
      cards.forEach((c, idx) => c.classList.toggle('is-active', idx === activeIdx));

      // Dynamic Headline & Subheadline update
      const activeItem = items[activeIdx];
      const headWrap = document.getElementById('a3dDynamicHead');
      const kickerEl = document.getElementById('a3dDhKicker');
      const titleEl = document.getElementById('a3dDhTitle');
      const subEl = document.getElementById('a3dDhSub');

      if (headWrap && activeItem) {
        headWrap.classList.add('swap');
        setTimeout(() => {
          kickerEl.textContent = activeItem.kicker;
          kickerEl.style.color = activeItem.accent;
          titleEl.textContent = activeItem.headline;
          subEl.textContent = activeItem.subhead;
          headWrap.classList.remove('swap');
        }, 160);
      }
    }

    cards.forEach((card, i) => {
      const angle = ((i - progress) / total) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      let offset = (i - progress) % total;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      const isActive = Math.abs(offset) < 0.5;
      const scale = isActive ? (isMobile ? 1.08 : 1.12) : 0.96;

      card.style.left = '50%';
      card.style.top = '50%';
      card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      card.style.zIndex = isActive ? 100 : 40 + Math.round((Math.sin(angle) + 1) * 10);
      card.style.opacity = isActive ? 1 : 0.92;
    });

    animId = requestAnimationFrame(updateCircle);
  }

  function open3D() { overlay.classList.add('open'); if (!animId) updateCircle(); }
  function close3D() { menuDrawer.classList.remove('open'); overlay.classList.remove('open'); if (animId) { cancelAnimationFrame(animId); animId = null; } }

  if (splash) {
    const finishSplash = () => { splash.classList.add('hide'); open3D(); };
    const splashTimer = setTimeout(finishSplash, 2000);
    document.getElementById('wsSkipBtn').addEventListener('click', () => {
      clearTimeout(splashTimer); finishSplash();
    });
  }

  document.getElementById('a3dCloseBtn').addEventListener('click', close3D);
  document.getElementById('a3dFullSiteBtn').addEventListener('click', () => menuDrawer.classList.add('open'));
  document.getElementById('a3dDrawerClose').addEventListener('click', () => menuDrawer.classList.remove('open'));
  document.getElementById('a3dDrawerBackBtn').addEventListener('click', () => menuDrawer.classList.remove('open'));
  menuDrawer.querySelectorAll('.a3d-drawer-link').forEach((link) => {
    link.addEventListener('click', () => close3D());
  });

  overlay.addEventListener('wheel', (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    target += delta * 0.0028;
  });

  stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    moved = false;
    startX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = startX - e.clientX;
    if (Math.abs(dx) > 6) moved = true;
    target += dx * 0.0065;
    startX = e.clientX;
  });
  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    target = Math.round(target);
  });

  const pauseBtn = document.getElementById('a3dPause');
  document.getElementById('a3dPrev').addEventListener('click', () => target = Math.round(target) - 1);
  document.getElementById('a3dNext').addEventListener('click', () => target = Math.round(target) + 1);
  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.innerHTML = isPaused ? playIconSvg : pauseIconSvg;
  });

  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') target = Math.round(target) + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') target = Math.round(target) - 1;
    else if (e.key === ' ') {
      e.preventDefault();
      isPaused = !isPaused;
      pauseBtn.innerHTML = isPaused ? playIconSvg : pauseIconSvg;
    }
    else if (e.key === 'Escape') {
      if (menuDrawer.classList.contains('open')) menuDrawer.classList.remove('open');
      else close3D();
    }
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
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
})();
