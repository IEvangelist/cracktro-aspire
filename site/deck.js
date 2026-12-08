// Talk content for the cracktro runtime (runtime.js): slides, band themes, skins, sound and typography.
// An introduction to Aspire and aspire.dev for developers who live with startup scripts, hardcoded ports,
// long README setup steps and hand-maintained compose files.
// Keep the slide list (Id, Summary, Keywords, Captions) in step with every slide added, moved or reworded here.
(() => {
  const TITLE = "Aspire";
  const W = 1920,
    H = 1080;

  // ---------- styles ----------
  // Prefix: asp-. Families come from TYPE as var(--sans), var(--display) and var(--mono); never hard-code one.
  // One accent hue per slide, and one per band so each part of the talk reads differently:
  // purple for the Aspire model (and title/finale), orange for the toil, blue for running, gold for integrations,
  // pink for agents, teal for deploy and green for aspire.dev. Keep these in sync with THEME below.
  const css = `
    .asp { --ac: #d2a8ff; --ac2: #ab7df8; --ac3: #2a1a4a; color: #e6edf3; font: 400 32px/1.4 var(--sans); box-sizing: border-box;
      padding: 96px 140px 140px; display: grid; grid-template-rows: auto 1fr; gap: 40px; }
    .asp *, .asp *::before, .asp *::after { box-sizing: border-box; }
    .asp.toil { --ac: #ffa657; --ac2: #db6d28; --ac3: #3d1d08; }
    .asp.run { --ac: #79c0ff; --ac2: #4493f8; --ac3: #0c2550; }
    .asp.integrate { --ac: #e3b341; --ac2: #d29922; --ac3: #3a2c06; }
    .asp.agents { --ac: #ff9bce; --ac2: #db61a2; --ac3: #45122f; }
    .asp.deploy { --ac: #56d4dd; --ac2: #2a9aa3; --ac3: #0a3336; }
    .asp.start { --ac: #7ee787; --ac2: #3fb950; --ac3: #0e3319; }

    /* spot illustrations: an Octicon in a tinted tile, in the band's accent */
    .asp-spot { width: 64px; height: 64px; border-radius: 18px; display: grid; place-items: center; flex: none;
      background: linear-gradient(145deg, color-mix(in srgb, var(--ac2) 34%, #151b23), var(--ac3));
      border: 1px solid color-mix(in srgb, var(--ac) 45%, transparent); box-shadow: 0 8px 24px -12px color-mix(in srgb, var(--ac2) 55%, transparent); }
    .asp-spot svg { width: 34px; height: 34px; fill: var(--ac); }
    .asp-card > .asp-cap { display: flex; align-items: center; gap: 18px; }
    .asp-cols.code .asp-spot { width: 52px; height: 52px; border-radius: 15px; }
    .asp-cols.code .asp-spot svg { width: 28px; height: 28px; }

    /* symmetric slides: centred heading over a balanced body, with the band's spot glow behind the title */
    .asp.sym { isolation: isolate; }
    .asp.sym .asp-h { justify-items: center; text-align: center; }
    .asp.sym .asp-lede { margin-inline: auto; }
    .asp.sym::before { content: ""; position: absolute; left: 50%; top: 40px; width: 1100px; height: 420px; transform: translateX(-50%);
      background: radial-gradient(closest-side, color-mix(in srgb, var(--ac2) 20%, transparent), transparent); pointer-events: none; z-index: -1; }
    .asp.sym .asp-cols > .asp-card { text-align: center; justify-items: center; }
    .asp.sym .asp-cols > .asp-card > .asp-cap { flex-direction: column; gap: 14px; }
    .asp.sym .asp-cols:has(> .asp-card) { align-items: stretch; align-content: start; }
    .asp.sym:not(:has(> :nth-child(3))) > :is(.asp-cols, .asp-body, .asp-grid4) { align-self: center; }
    .asp.sym:has(> :nth-child(3)) { grid-template-rows: none; grid-auto-rows: auto; align-content: center; }
    .asp.sym .asp-note { text-align: center; }
    .asp.sym .asp-chips { justify-content: center; }
    /* Poppins sets wider than the engine's default face; widen band titles so "One AppHost" stays on one line, short of the band map at x=1389. */
    .bh-head { width: 1180px; }
    .asp-h { display: grid; gap: 16px; align-content: start; }
    .asp-h .kicker { color: #9198a1; }
    .asp h2 { margin: 0; font: 700 80px/1.05 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; text-wrap: balance; }
    .asp h2 em { font-style: normal; color: var(--ac); }
    .asp-lede { margin: 0; max-width: 1640px; font-size: 34px; color: #c9d1d9; text-wrap: balance; }
    .asp-body { display: grid; gap: 28px; align-content: start; min-height: 0; }
    .asp-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: start; }
    .asp-cols.wide { grid-template-columns: 1.35fr 1fr; }
    .asp-cols.three { grid-template-columns: repeat(3, 1fr); }
    .asp-cols.four { grid-template-columns: repeat(4, 1fr); gap: 24px; }
    .asp-cols.code { grid-template-columns: 1.55fr 1fr; }
    .asp-cols.code > .asp-code { font-size: 22px; padding: 24px 30px; }
    .asp-cols.code .asp-body { gap: 20px; }
    .asp-cols.code .asp-card { padding: 22px 28px; gap: 8px; }
    .asp-cols.code .asp-card h3 { font-size: 30px; }
    .asp-cols.code .asp-card p { font-size: 24px; }
    .asp-card { background: #151b23e0; border: 1px solid #30363d; border-radius: 22px; padding: 26px 32px; display: grid; gap: 12px; align-content: start; }
    .asp-card h3 { margin: 0; font: 700 34px/1.2 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .asp-card p { margin: 0; color: #c9d1d9; font-size: 27px; line-height: 1.4; }
    .asp-lbl { font: 500 20px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--ac); }
    .asp code { font-family: var(--mono); color: var(--ac); font-size: .9em; }
    .asp-note { margin: 0; font: 400 26px/1.4 var(--sans); color: #9198a1; }
    .asp-note b { color: #e6edf3; font-weight: 600; }
    .asp-tag { justify-self: start; padding: 4px 14px; border-radius: 999px; border: 1px dashed #3d444d; font: 500 18px/1.4 var(--mono); color: #9198a1; letter-spacing: .08em; text-transform: uppercase; }

    /* #tray: a mock of aspire tray's shared panel scene (src/Aspire.Tray/Common), dark palette, design units x --s */
.asp-tray { display: grid; grid-template-columns: 1fr 640px; gap: 48px; align-items: end; min-height: 0; }
.asp-tray .asp-body { align-self: center; gap: 22px; }
.asp-tray .asp-card { padding: 22px 28px; gap: 8px; }
.asp-trayd { --s: 1.5; position: relative; display: grid; justify-items: end; gap: 14px; font-family: "Segoe UI", system-ui, -apple-system, sans-serif; }
.asp-trayp { width: calc(360px * var(--s)); background: #252529; border: 1px solid #ffffff1f; border-radius: calc(8px * var(--s)); overflow: hidden; color: #F2F2F5; box-shadow: 0 30px 80px #000a; transform-origin: 85% 100%; transition: opacity .45s ease, transform .45s cubic-bezier(.2,.9,.2,1); }
.asp[data-step="0"] .asp-trayp { opacity: 0; transform: translateY(24px) scale(.96); }
.asp-trayp .hd, .asp-trayp .ft { height: calc(44px * var(--s)); background: #1E1E21; display: flex; align-items: center; gap: calc(8px * var(--s)); padding: 0 calc(14px * var(--s)); }
.asp-trayp .hd { border-bottom: 1px solid #ffffff14; }
.asp-trayp .ft { border-top: 1px solid #ffffff14; justify-content: flex-end; gap: calc(2px * var(--s)); }
.asp-trayp .hd img { width: calc(20px * var(--s)); height: calc(20px * var(--s)); }
.asp-trayp .hd b { font-size: calc(15px * var(--s)); font-weight: 600; margin-right: auto; }
.asp-trayp .hd i { width: calc(8px * var(--s)); height: calc(8px * var(--s)); border-radius: 50%; background: #34C46E; }
.asp-trayp .hd span, .asp-trayp .dt { font-size: calc(12px * var(--s)); color: #B4B4BC; }
.asp-trayp .sh { height: calc(28px * var(--s)); display: flex; align-items: center; gap: calc(4px * var(--s)); padding: 0 calc(16px * var(--s)); font-size: calc(11px * var(--s)); font-weight: 600; letter-spacing: .06em; color: #A8A8B0; }
.asp-trayp .sh .clr { margin-left: auto; color: #9C85F2; letter-spacing: 0; text-transform: none; }
.asp-trayp .row { height: calc(52px * var(--s)); margin: 0 calc(8px * var(--s)); border-radius: calc(6px * var(--s)); display: flex; align-items: center; gap: calc(12px * var(--s)); padding: 0 calc(10px * var(--s)); transition: background .35s ease; }
.asp-trayp .row > svg { width: calc(20px * var(--s)); height: calc(20px * var(--s)); flex: none; }
.asp-trayp .nm { display: grid; gap: calc(2px * var(--s)); margin-right: auto; }
.asp-trayp .nm b { font-size: calc(13px * var(--s)); font-weight: 600; }
.asp-trayp .btn { width: calc(28px * var(--s)); height: calc(28px * var(--s)); border-radius: calc(6px * var(--s)); display: grid; place-items: center; color: #F2F2F5; }
.asp-trayp .btn svg { width: calc(16px * var(--s)); height: calc(16px * var(--s)); }
.asp-trayp .ft .btn { color: #B4B4BC; }
.asp-trayp .row .btns { display: flex; gap: calc(2px * var(--s)); opacity: 0; transition: opacity .35s ease; }
.asp-trayp .acts { margin: calc(6px * var(--s)) calc(8px * var(--s)) calc(4px * var(--s)); padding: calc(4px * var(--s)); background: #1E1E21; border: 1px solid #ffffff14; border-radius: calc(8px * var(--s)); display: none; }
.asp-trayp .acts div { height: calc(30px * var(--s)); display: flex; align-items: center; gap: calc(10px * var(--s)); padding: 0 calc(8px * var(--s)); font-size: calc(12px * var(--s)); }
.asp-trayp .acts svg { width: calc(16px * var(--s)); height: calc(16px * var(--s)); color: #B4B4BC; }
.asp-trayp .acts .chev { margin-left: auto; }
.asp-trayp .list { padding-bottom: calc(6px * var(--s)); }
.asp[data-step="2"] .row.hot { background: #ffffff12; }
.asp[data-step="2"] .row.hot .btns { opacity: 1; }
.asp[data-step="2"] .row.hot .btns .btn:last-child { background: #ffffff1c; }
.asp[data-step="2"] .acts { display: block; animation: asp-tray-in .4s cubic-bezier(.2,.9,.2,1); }
@keyframes asp-tray-in { from { opacity: 0; transform: translateY(-8px); } }
.asp-traybar { width: 100%; height: 72px; border-radius: 14px; background: #202024f0; border: 1px solid #ffffff1a; display: flex; align-items: center; justify-content: flex-end; gap: 26px; padding: 0 28px; color: #d0d0d8; font: 500 22px/1.15 "Segoe UI", system-ui, sans-serif; position: relative; }
.asp-traybar .clock { text-align: right; font-size: 19px; }
.asp-trayico { position: relative; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 8px; background: #ffffff14; outline: 2px solid var(--ac); outline-offset: 4px; }
.asp-trayico img { width: 32px; height: 32px; }
.asp-trayico i { position: absolute; right: 2px; bottom: 2px; width: 14px; height: 14px; border-radius: 50%; background: #34C46E; box-shadow: 0 0 0 3px #202024; }
.asp-traytip { position: absolute; right: 120px; bottom: 88px; background: #2b2b30; border: 1px solid #ffffff26; border-radius: 8px; padding: 10px 16px; font: 400 22px/1.3 "Segoe UI", system-ui, sans-serif; color: #F2F2F5; white-space: pre; transition: opacity .35s ease; }
.asp:not([data-step="0"]) .asp-traytip { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .asp-trayp, .asp[data-step="2"] .acts { transition: none; animation: none; } }
/* in-slide steps: elements with data-at="k" light up once the step reaches k */
    .asp [data-at] { transition: opacity .45s ease, transform .45s cubic-bezier(.2,.9,.2,1), border-color .45s ease, background .45s ease; }
    .asp [data-at]:not(.on) { opacity: .14; transform: translateY(10px); }
    .asp [data-at].on.asp-card { border-color: color-mix(in srgb, var(--ac) 55%, #30363d); }
    @media (prefers-reduced-motion: reduce) { .asp [data-at] { transition: none; } .asp [data-at]:not(.on) { transform: none; } }

    /* entrance: heading lines then the body rise in once the slide arrives. Fill "backwards" only, so the
       animation never pins opacity after it ends and in-slide steps (data-at) keep control of their own state. */
    @keyframes asp-rise { from { opacity: 0; transform: translateY(24px); } }
    .slide.asp.active:not(.asp-title) > .asp-h > * { animation: asp-rise .6s cubic-bezier(.2,.8,.2,1) backwards .12s; }
    .slide.asp.active:not(.asp-title) > .asp-h > :nth-child(2) { animation-delay: .18s; }
    .slide.asp.active:not(.asp-title) > .asp-h > :nth-child(3) { animation-delay: .24s; }
    .slide.asp.active:not(.asp-title) > :not(.asp-h):not([data-at]) { animation: asp-rise .7s cubic-bezier(.2,.8,.2,1) backwards .32s; }
    .slide.asp.active:not(.asp-title) > :not(.asp-h):not([data-at]) ~ :not([data-at]) { animation-delay: .42s; }
    @media (prefers-reduced-motion: reduce) { .slide.asp.active > * , .slide.asp.active > .asp-h > * { animation: none !important; } }

    /* code panels */
    .asp-code { margin: 0; padding: 26px 32px; border-radius: 18px; background: #0d1117ee; border: 1px solid #30363d; color: #c9d1d9;
      font: 400 26px/1.55 var(--mono); white-space: pre; overflow: hidden; }
    .asp-code .ln { display: block; min-height: 1.55em; }
    .asp-code .ln:not(.on) { transform: none; }
    /* token colours: GitHub's dark syntax palette, applied by highlight() below */
    .asp-code { color: #e6edf3; }
    .asp-code .tk-k { color: #ff7b72; }
    .asp-code .tk-s { color: #a5d6ff; }
    .asp-code .tk-c { color: #8b949e; font-style: italic; }
    .asp-code .tk-f { color: #d2a8ff; }
    .asp-code .tk-y { color: #ffa657; }
    .asp-code .tk-n { color: #79c0ff; }
    .asp-code .tk-p { color: #7ee787; }
    .asp-code .tk-o { color: #8b949e; }
    /* asp-cta: a call-to-action block under a terminal, tool pills then vertical links */
    .asp-cta { display: grid; gap: 14px; justify-items: start; }
    .asp-cta .asp-tools { justify-content: flex-start; margin-bottom: 10px; }
    .asp-cta-link { display: flex; align-items: center; gap: 14px; color: #e6edf3; text-decoration: none; font: 500 26px/1.3 var(--mono); }
    .asp-cta-link img { width: 30px; height: 30px; }
    .asp-cta-link:hover span { color: var(--ac); text-decoration: underline; }    /* asp-spotcode: code lines tied to a step (data-spot) lift with a tinted bar; the other lines dim */
    .asp-spotcode .asp-code { font-size: 21px; padding: 20px 26px; } opacity .4s ease, background .4s ease, box-shadow .4s ease; border-radius: 6px; }
    .asp-spotcode:has(.asp-lift) .ln:not(.asp-lift) { opacity: .32; }
    .asp-spotcode .ln.asp-lift { background: color-mix(in srgb, var(--ac) 16%, transparent); box-shadow: inset 4px 0 0 var(--ac); }    .asp-code .hl { background: color-mix(in srgb, var(--ac) 22%, transparent); border-radius: 6px; padding: 0 4px; outline: 1px solid color-mix(in srgb, var(--ac) 60%, transparent); }
    /* one AppHost in three languages: the kicker is a tab strip, and panels stacked in one grid cell swap by step */
    .asp-tabs { display: inline-flex; align-items: center; gap: 14px; }
    .asp-tabs b { font-weight: 500; padding: 3px 14px; border-radius: 999px; border: 1px solid #30363d; color: #9198a1; letter-spacing: .04em; text-transform: none;
      transition: color .35s ease, background .35s ease, border-color .35s ease; }
    .asp-stack { display: grid; }
    .asp-stack > * { grid-area: 1 / 1; transition: opacity .45s ease, transform .45s cubic-bezier(.2,.9,.2,1); }
    .asp-apphost .asp-stack > [class*="lang-"] { opacity: 0; transform: translateY(8px); pointer-events: none; }
    .asp-apphost:not([data-step="4"]):not([data-step="5"]) .lang-ts,
    .asp-apphost[data-step="4"] .lang-cs,
    .asp-apphost[data-step="5"] .lang-go { opacity: 1; transform: none; }
    .asp-apphost .asp-tabs b.lang-ts, .asp-apphost .asp-tabs b.lang-cs, .asp-apphost .asp-tabs b.lang-go { opacity: 1; transform: none; }
    .asp-apphost:not([data-step="4"]):not([data-step="5"]) .asp-tabs b.lang-ts,
    .asp-apphost[data-step="4"] .asp-tabs b.lang-cs,
    .asp-apphost[data-step="5"] .asp-tabs b.lang-go { color: #0d1117; background: var(--ac); border-color: var(--ac); }
    @media (prefers-reduced-motion: reduce) { .asp-stack > * { transition: none; } }
    .asp-file { display: grid; grid-template-rows: auto 1fr; gap: 0; border-radius: 18px; overflow: hidden; border: 1px solid #30363d; background: #0d1117ee; }
    .asp-file > b { display: flex; justify-content: space-between; padding: 12px 22px; background: #151b23; border-bottom: 1px solid #30363d; font: 500 21px/1.3 var(--mono); color: #c9d1d9; }
    .asp-file > b span { color: #9198a1; font-weight: 400; }
    .asp-file .asp-code { border: 0; border-radius: 0; font-size: 22px; padding: 18px 22px; background: transparent; }

    /* terminal */
    .asp-term { border-radius: 18px; overflow: hidden; border: 1px solid #30363d; background: #010409f0; }
    .asp-term > header { display: flex; gap: 10px; align-items: center; padding: 14px 20px; background: #151b23; border-bottom: 1px solid #30363d; font: 400 20px/1 var(--mono); color: #9198a1; }
    .asp-term > header i { width: 14px; height: 14px; border-radius: 50%; background: #3d444d; }
    .asp-term > header span { margin-left: 12px; }
    .asp-term pre { margin: 0; padding: 22px 28px; font: 400 25px/1.6 var(--mono); color: #c9d1d9; white-space: pre; }
    .asp-term .ln { display: block; }
    .asp-term .p { color: var(--ac); }
    .asp-term .d { color: #8b949e; }
    .asp-term .ok { color: #79c0ff; }

    /* title and finale */
    .asp-title { display: grid; grid-template-rows: auto; place-content: center; justify-items: center; text-align: center; gap: 26px; padding: 0 120px 110px; overflow: hidden; }
    .asp-title h1 { position: relative; margin: 0; font: 800 200px/1 var(--display); color: #f0f6fc; --lg: #d2a8ff; }
    .asp-title .kicker { position: relative; color: #d2a8ff; letter-spacing: .2em; }
    /* official marks: the Aspire logo (aspire-brand), VS Code (microsoft/vscode) and the runtime's engine marks */
    .asp-logo-mark { position: relative; display: block; width: 168px; height: 168px; margin: 0 auto 8px; filter: drop-shadow(0 18px 48px rgba(116, 85, 221, .45)); }
    .asp-logo-mark.sm { width: 112px; height: 112px; }
    .asp-spot.asp-brandmark { background: #f6f8fa; border: 1px solid #d0d7de; box-shadow: 0 0 0 1px #0d111766; }
    .asp-spot.asp-brandmark img { width: 74%; height: 74%; object-fit: contain; }
    .asp.sym:has(> .asp-pm) { padding-top: 72px; gap: 22px; }
    .asp.sym:has(> .asp-pm) > .asp-cols > .asp-card { padding-top: 14px; padding-bottom: 14px; gap: 10px; }
    .asp.sym:has(> .asp-pm) > .asp-cols > .asp-card > .asp-cap { flex-direction: row; }
    .asp.sym:has(> .asp-pm) > .asp-cols > .asp-card .asp-spot { width: 44px; height: 44px; }
    .asp.sym:has(> .asp-pm) .asp-term { min-height: max-content; }
    .asp-pm { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px; }
    .asp-pm-row { display: grid; grid-template-columns: 44px 158px 1fr; align-items: center; gap: 14px; padding: 6px 16px; border-radius: 14px; background: #0d1117cc; border: 1px solid #30363d; }
    .asp-pm-row.wide { grid-column: 1 / -1; }
    .asp-pm-row img { width: 44px; height: 44px; object-fit: contain; box-sizing: border-box; padding: 5px; border-radius: 9px; background: #f6f8fa; border: 1px solid #d0d7de; }
    .asp-pm-row b { font: 600 24px var(--mono, monospace); color: #f0f6fc; white-space: nowrap; }
    .asp-pm-row code { font-size: 24px; color: #a5d6ff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .asp-tools { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
    .asp-tool { display: inline-flex; align-items: center; gap: 12px; padding: 8px 20px 8px 10px; border-radius: 999px; border: 1px solid #3d444d; background: #0d1117;
      font: 500 24px/1.2 var(--sans); color: #e6edf3; }
    .asp-tool i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; }
    .asp-tool i svg, .asp-tool i img { width: 26px; height: 26px; }
    .asp-tool.copilot i { background: #f0f6fc; } .asp-tool.claude i { background: #d97757; } .asp-tool.vscode i { background: #161b22; }
    .asp-tool.opencode i { background: #131010; box-shadow: inset 0 0 0 1px #3d444d; } .asp-tool.opencode i svg { width: 18px; }
    .asp-node .asp-tools { justify-content: flex-start; gap: 8px; margin-top: 12px; }
    .asp-node .asp-tool { font-size: 18px; padding: 4px 14px 4px 5px; gap: 8px; } .asp-node .asp-tool i { width: 30px; height: 30px; } .asp-node .asp-tool i svg, .asp-node .asp-tool i img { width: 19px; height: 19px; }
    .asp-title p { position: relative; margin: 0; max-width: 1400px; font-size: 42px; line-height: 1.3; color: #e6edf3; }
    .asp-title p.sub { font-size: 30px; color: #9198a1; }
    .asp-orbs { position: absolute; inset: 0; pointer-events: none; }
    .asp-orbs i { position: absolute; width: 520px; height: 520px; border-radius: 50%; filter: blur(80px); opacity: .22;
      background: radial-gradient(circle, #ab7df8, transparent 65%); animation: asp-float 22s ease-in-out infinite; animation-delay: calc(var(--n) * -5s); }
    .asp-orbs i:nth-child(1) { left: 4%; top: 8%; }
    .asp-orbs i:nth-child(2) { right: 2%; top: 30%; }
    .asp-orbs i:nth-child(3) { left: 32%; bottom: -12%; }
    @keyframes asp-float { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(60px, -40px); } }
    @media (prefers-reduced-motion: reduce) { .asp-orbs i { animation: none; } }
    .asp-links { position: relative; display: grid; gap: 14px; justify-items: start; text-align: left; margin-top: 8px; }
    .asp-links a { display: grid; grid-template-columns: 44px auto; gap: 18px; align-items: center; color: #e6edf3; text-decoration: none; font: 400 32px/1.2 var(--mono); }
    .asp-links a svg { width: 36px; height: 36px; fill: #d2a8ff; }
    .asp-links a:hover span { color: #d2a8ff; }

    /* README checklist (Step 14 of the README) */
    .asp-readme { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 40px; margin: 0; padding: 26px 36px; border-radius: 20px; background: #0d1117ee; border: 1px solid #30363d; counter-reset: rd; }
    .asp-readme li { list-style: none; display: grid; grid-template-columns: 52px 1fr; gap: 10px; font-size: 25px; line-height: 1.35; color: #c9d1d9; counter-increment: rd; }
    .asp-readme li::before { content: counter(rd) "."; font: 500 24px/1.35 var(--mono); color: var(--ac); text-align: right; }
    .asp-readme li code { font-size: 22px; }
    .asp-readme li.last { color: #f0f6fc; font-weight: 600; }
    .asp-count { display: flex; gap: 24px; align-items: baseline; font: 700 30px/1 var(--mono); color: var(--ac); }
    .asp-count span { font: 400 26px/1.3 var(--sans); color: #9198a1; }
    /* week(): the protagonist kicker, Ducky plus a Mon-Fri ribbon whose rail grows to today on entry */
    .asp-week { display: inline-flex; align-items: center; gap: 18px; font: 500 22px/1 var(--mono); letter-spacing: .04em; color: #9198a1; text-transform: none; }
    .asp-week > img { width: 52px; height: 52px; border-radius: 50%; box-shadow: 0 0 0 3px var(--ac2), 0 0 22px -4px var(--ac); }
    .asp-week > b { font: 600 24px/1 var(--sans); color: #f0f6fc; letter-spacing: 0; }
    .asp-week .days { position: relative; display: flex; gap: 10px; padding: 0 4px; }
    .asp-week .days > span { position: relative; z-index: 1; padding: 6px 12px; border-radius: 999px; border: 1px solid #30363d; background: #0d1117; color: #6e7681; font-size: 19px; }
    .asp-week .days > span.past { color: #c9d1d9; border-color: color-mix(in srgb, var(--ac) 35%, #30363d); background: color-mix(in srgb, var(--ac3) 80%, #0d1117); }
    .asp-week .days > span.now { color: #0d1117; background: var(--ac); border-color: var(--ac); font-weight: 700; animation: asp-now 2.4s ease-in-out infinite; }
    .asp-week .rail { position: absolute; left: 34px; top: 50%; height: 3px; border-radius: 2px; background: var(--ac2); width: calc(var(--d) * 70px); transform-origin: left; }
    .slide.asp.active .asp-week .rail { animation: asp-rail 1.1s cubic-bezier(.2,.8,.2,1) both .35s; }
    .asp-week .time { color: var(--ac); font-weight: 600; }
    @keyframes asp-rail { from { transform: scaleX(0); } }
    @keyframes asp-now { 50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--ac) 25%, transparent); } }
    @media (prefers-reduced-motion: reduce) { .asp-week .days > span.now, .slide.asp.active .asp-week .rail { animation: none; } }

    /* flowScene: cards rise and light, wires draw then march, a token flies, captions type on */
    .asp-af { display: grid; gap: 18px; align-content: start; min-height: 0; }
    .asp-af svg.af { width: 100%; height: auto; overflow: visible; }
    .af-n .in { opacity: 0; transform: translateY(22px) scale(.96); transform-box: fill-box; transform-origin: center; transition: opacity .55s ease, transform .7s cubic-bezier(.2,.9,.2,1); }
    .af-n.show .in { opacity: 1; transform: none; }
    .af-n .card { fill: #0d1117eb; stroke: #30363d; stroke-width: 2; transition: stroke .45s, fill .45s, filter .45s; }
    .af-n.on .card { stroke: var(--ac); fill: #161b22; filter: drop-shadow(0 0 26px color-mix(in srgb, var(--ac2) 75%, transparent)); }
    .af-n.bad .card { stroke: #f85149; filter: drop-shadow(0 0 26px #f8514999); }
    .af-n.ok .card { stroke: #3fb950; filter: drop-shadow(0 0 26px #3fb95099); }
    .af-n.on.ok .card, .af-n.on.bad .card { fill: #161b22; }
    .af-n .tile { fill: #f0f6fc0f; stroke: #ffffff14; }
    .af-n .ttl { fill: #f0f6fc; font: 700 32px var(--sans); }
    .af-n .sub { fill: #8b949e; font: 400 20px var(--mono); }
    .af-n .ln { fill: #c9d1d9; font: 400 21px var(--mono); white-space: pre; }
    .af-n .ln.k { fill: var(--ac); }
    .af-n .ln.hit { fill: #ffa657; }
    .af-n .ln.err { fill: #ff7b72; font-weight: 600; }
    .af-n .ln.ok { fill: #7ee787; }
    .af-n .ln.dim { fill: #6e7681; }
    .af-e path { fill: none; }
    .af-e .track { stroke: #30363d; stroke-width: 2; stroke-dasharray: 4 10; }
    .af-e .ink { stroke: var(--ac); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; filter: drop-shadow(0 0 6px var(--ac2)); transition: opacity .5s; }
    .af-e .march { stroke: var(--ac); stroke-width: 3.5; stroke-dasharray: 12 14; opacity: 0; transition: opacity .5s; }
    .af-e.drawn .ink { opacity: .3; }
    .af-e.drawn .march { opacity: 1; animation: af-march 1.1s linear infinite; }
    .af-e .lead { stroke: var(--ac); stroke-width: 3.5; opacity: 0; transition: opacity .3s; }
    .af-e .head { fill: var(--ac); opacity: 0; transition: opacity .3s; filter: drop-shadow(0 0 6px var(--ac2)); }
    .af-e.drawn .lead, .af-e.drawn .head { opacity: 1; }
    .af-e .af-dot { opacity: 0; }
    .af-e.live .af-dot { opacity: 1; }
    .af-dot circle { fill: #fff; filter: drop-shadow(0 0 6px var(--ac)) drop-shadow(0 0 14px var(--ac)); }
    .af-dot text { fill: var(--ac); font: 600 20px var(--mono); text-anchor: middle; paint-order: stroke; stroke: #0d1117; stroke-width: 6px; }
    .af-l { fill: #c9d1d9; font: 500 22px var(--sans); opacity: 0; transition: opacity .5s; paint-order: stroke; stroke: #0d1117; stroke-width: 6px; }
    .af-e.drawn .af-l { opacity: 1; }
    .af [data-sel] { opacity: 0; transition: opacity .5s, transform .6s cubic-bezier(.2,.9,.2,1); transform-box: fill-box; transform-origin: center; transform: scale(.9); }
    .af [data-sel].on { opacity: 1; transform: none; }
    .af-cap { margin: 0; min-height: 1.45em; text-align: center; font: 500 30px/1.45 var(--sans); color: #e6edf3; }
    /* #next-monday: old README strikes through line by line; the new one types in */
    .asp-bk { display: grid; grid-template-columns: 1.25fr 1fr; gap: 40px; align-items: start; }
    .bk-old ol { grid-template-columns: 1fr 1fr; grid-auto-flow: column; grid-template-rows: repeat(7, auto); column-gap: 24px; }
    .bk-old, .bk-new { border-radius: 20px; background: #0d1117ee; border: 1px solid #30363d; padding: 24px 32px; display: grid; gap: 14px; }
    .bk-new.on { border-color: var(--ac); box-shadow: 0 0 0 1px var(--ac), 0 0 44px -10px var(--ac2); }
    .bk-th { font: 500 20px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #8b949e; }
    .asp-bk ol { margin: 0; padding: 0; display: grid; gap: 6px; counter-reset: bk; }
    .asp-bk li { list-style: none; counter-increment: bk; display: grid; grid-template-columns: 44px 1fr; column-gap: 8px; }
    .asp-bk li::before { content: counter(bk) "."; font: 500 20px/1.5 var(--mono); color: #ffa657; text-align: right; }
    .bk-old li { font: 400 20px/1.45 var(--sans); color: #c9d1d9; text-decoration: line-through 2px transparent; transition: color .35s ease calc(var(--i) * 90ms), text-decoration-color .35s ease calc(var(--i) * 90ms), opacity .35s ease calc(var(--i) * 90ms); }
    .asp:not([data-step="0"]) .bk-old li { color: #6e7681; text-decoration-color: #f85149; opacity: .7; }
    .bk-new li { gap: 6px; font: 600 30px/1.4 var(--sans); color: #f0f6fc; }
    .bk-new li::before { color: var(--ac); font-size: 26px; }
    .bk-new li code { grid-column: 2; justify-self: start; font: 400 23px/1.4 var(--mono); color: var(--ac); white-space: nowrap; overflow: hidden; width: 0; }
    .bk-new.on li code { animation: bk-type calc(var(--n) * 40ms) steps(var(--n)) forwards calc(var(--i) * 700ms + 300ms); }
    @keyframes bk-type { to { width: calc(var(--n) * 1ch); } }
    .bk-clock { font: 700 34px/1.2 var(--mono); color: var(--ac); }
    .bk-clock.old { color: #ffa657; transition: color .4s, opacity .4s; text-decoration: line-through 3px transparent; }
    .asp:not([data-step="0"]) .bk-clock.old { color: #6e7681; text-decoration-color: #f85149; }
    @media (prefers-reduced-motion: reduce) { .bk-old li { transition: none; } .bk-new.on li code { animation: none; width: auto; } }
    .af-n.ghost.show .in { opacity: .38; }
    .af-n.ghost .card { stroke-dasharray: 8 8; }
    .af-sum { fill: color-mix(in srgb, var(--ac3) 85%, #0d1117); stroke: var(--ac); stroke-width: 2; filter: drop-shadow(0 0 20px color-mix(in srgb, var(--ac2) 60%, transparent)); }
    .af-sumt { fill: #f0f6fc; font: 600 26px var(--mono); text-anchor: middle; }
    .af-cap .rest { color: transparent; }
    @keyframes af-march { to { stroke-dashoffset: -26; } }
    @media (prefers-reduced-motion: reduce) { .af-n .in, .af-e .ink { transition: none; } .af-e.drawn .march { animation: none; } }

    /* ports scattered across files */
    .asp-grid4 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
    .asp-grid4.asp-sig .asp-card { padding: 22px 26px; gap: 10px; }
    .asp-grid4.asp-sig .asp-card p { font-size: 24px; }

    /* integration wall: rows of brand tiles drifting in alternating directions. Each track holds three copies of
       its row and slides by one copy, so the loop is seamless; tiles use margin (not gap) to keep copies equal. */
    .asp-wall { display: grid; gap: 18px; }
    .asp-wrow { display: grid; grid-template-columns: 210px 1fr; align-items: center; gap: 24px; }
    .asp-wrow > b { font: 600 20px/1.3 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--ac); text-align: right; }
    .asp-wview { overflow: hidden; padding: 10px 0 22px; -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
      mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
    .asp-wtrack { display: flex; width: max-content; animation: asp-marq var(--dur) linear infinite; animation-play-state: paused; }
    .slide.active .asp-wtrack { animation-play-state: running; }
    .asp-wtrack.rev { animation-direction: reverse; }
    @keyframes asp-marq { to { transform: translateX(calc(-100% / 3)); } }
    .asp-logo { flex: none; width: 188px; height: 118px; margin-right: 20px; border-radius: 20px; background: #f6f8fa; display: grid;
      grid-template-rows: 1fr auto; place-items: center; padding: 16px 12px 13px; box-shadow: 0 12px 28px -14px #000, inset 0 0 0 1px #d0d7de; }
    .asp-logo svg { height: 50px; width: auto; max-width: 140px; }
    .asp-logo span { font: 600 18px/1 var(--mono); color: #1f2328; }
    @media (prefers-reduced-motion: reduce) { .asp-wtrack { animation: none; } }
    .asp .port { color: #c9d1d9; border-radius: 6px; padding: 0 4px; transition: background .4s, color .4s, outline-color .4s; outline: 1px solid transparent; }
    .asp[data-step="1"] .port, .asp[data-step="2"] .port { background: #db6d2840; color: #ffa657; outline-color: #db6d28; }
    .asp[data-step="2"] .port.bad { text-decoration: line-through; text-decoration-thickness: 3px; }

    /* drift cards (Three files describe one app) */
    .asp-drift { font: 400 24px/1.5 var(--mono); color: #c9d1d9; }
    .asp-drift mark { background: none; color: var(--ac); font-weight: 600; }

    /* error wall (You've seen these errors) */
    .asp-errs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .asp-err { display: grid; gap: 12px; align-content: start; padding: 20px 24px; border-radius: 16px; background: #0d1117ee; border: 1px solid #30363d; border-left: 5px solid var(--ac2); }
    .asp-err code { display: block; font: 500 20px/1.4 var(--mono); color: var(--ac); white-space: normal; overflow-wrap: anywhere; }
    .asp-err code::before { content: "✗ "; color: var(--ac2); }
    .asp-err span { font: 500 24px/1.3 var(--sans); color: #e6edf3; }

    /* scattered logs (Your logs live in five terminals) */
    .asp-panes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
    .asp-pane { border-radius: 14px; overflow: hidden; border: 1px solid #30363d; background: #010409f0; }
    .asp-pane > b { display: block; padding: 10px 14px; background: #151b23; border-bottom: 1px solid #30363d; font: 500 18px/1.2 var(--mono); color: #9198a1; }
    .asp-pane pre { margin: 0; padding: 14px; font: 400 17px/1.55 var(--mono); color: #8b949e; white-space: pre-wrap; overflow-wrap: anywhere; height: 210px; overflow: hidden; }
    .asp-pane .hit { color: #c9d1d9; transition: color .4s, background .4s; border-radius: 4px; }
    .asp[data-step="1"] .asp-pane .hit, .asp[data-step="2"] .asp-pane .hit { color: #ffa657; background: #db6d2830; }

    /* reference wiring (WithReference writes the config) */
    .asp-wire { display: grid; grid-template-columns: 1fr 120px 1fr 120px 1fr; align-items: center; align-self: center; gap: 0; }
    .asp-wire.wide { grid-template-columns: 300px 84px 1fr 84px 1fr; }
    .asp-wire.wide .asp-env span { font-size: 18px; padding: 6px 10px; }
    .asp-wire.wide [data-at]:not(.on) { opacity: .5; }
    .asp-wire.asp-curve { position: relative; }
    .asp-curve-wires { position: absolute; inset: 0; pointer-events: none; }
    .asp-curve-wires svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .asp-nh { display: flex; align-items: center; gap: 16px; }
    .asp-nh-ic { position: relative; flex: none; width: 56px; height: 56px; border-radius: 14px; display: grid; place-items: center; background: #0d1117; border: 1px solid #3d444d; line-height: 0; }
    .asp-nh-ic .badge { position: absolute; right: -10px; bottom: -10px; width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; background: #151b23; border: 1px solid color-mix(in srgb, var(--ac) 60%, #30363d); }
    .asp-nh-ic .badge svg { width: 22px; height: 22px; fill: var(--ac); }
    .asp-node { display: grid; gap: 14px; padding: 24px 26px; border-radius: 20px; background: #151b23e0; border: 1px solid #3d444d; }
    .asp-node h3 { margin: 0; font: 600 28px/1.15 var(--mono); color: #f0f6fc; }
    .asp-node h3 small { display: block; margin-top: 6px; font: 400 20px/1.25 var(--sans); color: #9198a1; }
    .asp-env { display: grid; gap: 8px; }
    .asp-env span { padding: 6px 12px; border-radius: 10px; background: #0d1117; border: 1px solid color-mix(in srgb, var(--ac) 55%, #30363d); font: 400 20px/1.35 var(--mono); color: #e6edf3; overflow-wrap: anywhere; }
    .asp-env span b { color: var(--ac); font-weight: 500; }
    .asp-arrow { align-self: center; justify-self: stretch; line-height: 0; }
    .asp-arrow svg { width: 100%; height: 40px; overflow: visible; }

    /* connectors: a thin dashed line whose dashes march slowly toward the target, only on the active slide */
    .asp-flow .dash { fill: none; stroke: var(--ac); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 8 8; opacity: .7; animation: asp-march 1.6s linear infinite paused; }
    .asp-flow .head { fill: none; stroke: var(--ac); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; opacity: .7; }
    .slide.active .asp-flow .dash { animation-play-state: running; }
    @keyframes asp-march { to { stroke-dashoffset: -16; } }
    @media (prefers-reduced-motion: reduce) { .asp-flow .dash { animation: none; } }

    /* spotlight: a dense grid softens while one item at a time scales up, sharpens and brightens, then settles back */
    .asp .asp-spotlit > * { transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s ease, box-shadow .5s ease, background .5s ease, border-color .5s ease; transform-origin: center; }
    .asp .asp-spotlit:has(> .asp-lift) > :not(.asp-lift) { opacity: .55; }
    .asp .asp-spotlit > .asp-lift { position: relative; z-index: 2; transform: scale(1.06); opacity: 1; }
    .asp .asp-errs > .asp-lift { background: #161b22; border-color: var(--ac); box-shadow: 0 0 0 1px var(--ac), 0 18px 40px -16px #000; }
    .asp .asp-readme > .asp-lift { transform: scale(1.06); transform-origin: 10% center; color: #f0f6fc; }
    @media (prefers-reduced-motion: reduce) { .asp .asp-spotlit > * { transition: none; } .asp .asp-spotlit > .asp-lift { transform: none; } }
    .asp-hub { grid-template-columns: 1fr 100px 1fr 100px 1.15fr; }
    .asp-hub .asp-body { gap: 22px; }
    .asp-node.asp-core { border-color: var(--ac); box-shadow: 0 0 0 1px var(--ac), 0 0 48px -12px var(--ac); }
    .asp-node.asp-core h3 { color: var(--ac); }

    /* WaitFor timeline */
    .asp-tl { display: grid; gap: 18px; padding: 30px 34px; border-radius: 20px; background: #0d1117ee; border: 1px solid #30363d; }
    .asp-tl-row { display: grid; grid-template-columns: 200px 1fr; gap: 24px; align-items: center; }
    .asp-tl-row > b { font: 500 30px/1 var(--mono); color: #f0f6fc; }
    .asp-tl-track { position: relative; height: 54px; border-radius: 12px; background: #151b23; overflow: hidden; }
    .asp-tl-track i { position: absolute; top: 0; bottom: 0; display: flex; align-items: center; padding: 0 16px; font: 500 20px/1 var(--mono); font-style: normal; white-space: nowrap; border-radius: 12px; }
    /* bars wipe in left to right, each delayed by where it starts on the time axis */
    .asp-tl-track i { clip-path: inset(0 100% 0 0); }
    .asp-tl-track.on i { animation: asp-wipe .55s cubic-bezier(.3,.7,.3,1) both calc(var(--l) * 16ms + 150ms); }
    @keyframes asp-wipe { to { clip-path: inset(0 0 0 0); } }
    @media (prefers-reduced-motion: reduce) { .asp-tl-track i { clip-path: none; } .asp-tl-track.on i { animation: none; } }
    .asp-tl-track i.wait { background: repeating-linear-gradient(45deg, #30363d 0 10px, #21262d 10px 20px); color: #9198a1; }
    .asp-tl-track i.boot { background: color-mix(in srgb, var(--ac) 30%, #151b23); color: #f0f6fc; }
    .asp-tl-track i.up { background: var(--ac2); color: #0d1117; }
    .asp-tl-axis { display: grid; grid-template-columns: 200px 1fr; gap: 24px; font: 400 20px/1 var(--mono); color: #8b949e; }
    .asp-tl-axis span { display: flex; justify-content: space-between; }
    .asp kbd.asp-key { display: inline-block; font: 600 .78em/1 var(--mono); padding: .12em .34em .16em; margin: 0 .04em; border-radius: .2em; background: linear-gradient(#2d333b, #1c2128); color: #f0f6fc; border: 2px solid #545d68; border-bottom-width: .14em; box-shadow: 0 .06em 0 #0d1117, inset 0 1px 0 #ffffff1f; vertical-align: .08em; }
    .asp p kbd.asp-key { font-size: .85em; border-bottom-width: 4px; }
    .asp-tl.res { gap: 14px; padding: 24px 30px; }
    .asp-tl.res .asp-tl-row, .asp-tl.res .asp-tl-axis { grid-template-columns: 250px 1fr; }
    .asp-tl.res .asp-tl-row > b { font-size: 26px; }
    .asp-tl.res .asp-tl-track { height: 50px; }
    .asp-tl-track i.gate { background: color-mix(in srgb, var(--ac) 22%, #151b23); border: 2px solid var(--ac); color: #f0f6fc; }
    .asp-tl-track i.idle { border: 2px dashed #30363d; color: #6e7681; }
    .asp-tl-track i.down { background: #ffa657; color: #0d1117; font-weight: 700; }
    .asp-tl-track i.retry { background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--ac) 45%, #151b23) 0 10px, color-mix(in srgb, var(--ac) 25%, #151b23) 10px 20px); color: #f0f6fc; }
    .asp-res-cols { margin-top: 26px; }
    .asp-res-cols .card p { font-size: 22px; }

    /* chips */
    .asp-chips { display: flex; flex-wrap: wrap; gap: 12px; }
    .asp-chips span { padding: 8px 18px; border-radius: 999px; border: 1px solid #3d444d; background: #0d1117; font: 400 24px/1.3 var(--mono); color: #e6edf3; }
    .asp-chips.big span { font-size: 30px; padding: 12px 24px; }
    .asp-tt { display: grid; grid-template-columns: 200px 1fr 1fr; gap: 0; border: 1px solid #3d444d; border-radius: 16px; overflow: hidden; background: #0d1117; }
    .asp-tt > * { padding: 9px 18px; border-top: 1px solid #262c36; }
    .asp-tt > .th { border-top: 0; background: #161b22; display: flex; align-items: center; gap: 12px; font-size: 22px; font-weight: 600; color: #f0f6fc; justify-content: flex-start; }
    .asp-tt > .th img, .asp-tt > .th svg { width: 26px; height: 26px; flex: none; margin: 0; } .asp-tt > .th small { font: 500 18px var(--mono, monospace); color: #9198a1; }
    .asp-tt > .grp { font: 600 17px var(--mono, monospace); letter-spacing: .12em; text-transform: uppercase; color: var(--ac); display: flex; align-items: center; }
    .asp-tt > :nth-child(3n) { border-left: 1px solid #3d444d; padding-left: 22px; }
    .asp-tt > .cell { display: flex; flex-wrap: wrap; align-content: center; gap: 6px; }
    .asp-tt code { font-size: 16px; padding: 3px 9px; border-radius: 8px; background: #161b22; border: 1px solid #30363d; color: #c9d1d9; }
    .asp-tt [data-at] { transition: opacity .45s ease, transform .45s ease; }
    .asp-lang { display: inline-flex; flex: none; line-height: 0; }
    .asp-tabs b { display: inline-flex; align-items: center; gap: 8px; }
    .asp-chips.langs span { display: inline-flex; align-items: center; gap: 10px; }
    .asp-chips.langs .asp-lang path[fill="#000000"] { fill: #e6edf3; }
    .asp-chips span b { color: var(--ac); font-weight: 500; }

    /* dashboard mock: follows the Aspire dashboard's dark theme (header tabs, resource rows, trace detail) */
    .asp-db { --db-bg: #221e2d; --db-hd: #0f0d14; --db-ln: #3a3548; --db-in: #2a2637; --db-tx: #eeecf3; --db-mut: #a39eb3; --db-pu: #a78bfa; display: grid; grid-template-rows: auto 1fr auto; border-radius: 18px; overflow: hidden; border: 1px solid var(--db-ln); background: var(--db-bg); color: var(--db-tx); font: 400 21px/1.3 var(--sans); box-shadow: 0 30px 80px #0009; text-align: left; }
    .asp-db svg { flex: none; }
    .asp-db-hd { display: flex; align-items: stretch; height: 74px; background: var(--db-hd); border-bottom: 1px solid var(--db-ln); }
    .asp-db-app { display: flex; align-items: center; gap: 14px; padding: 0 26px; border-right: 1px solid var(--db-ln); font: 700 28px/1 var(--sans); }
    .asp-db-app .hm { color: var(--db-mut); margin-left: 8px; display: flex; }
    .asp-db-tabs { display: flex; align-items: stretch; padding-left: 12px; }
    .asp-db-tabs span { display: flex; align-items: center; gap: 10px; padding: 0 20px; color: #d6d2e0; font-weight: 500; border-bottom: 3px solid transparent; white-space: nowrap; }
    .asp-db-tabs span.cur { color: var(--db-pu); border-bottom-color: var(--db-pu); }
    .asp-db-ic { margin-left: auto; display: flex; align-items: center; gap: 24px; padding: 0 26px; color: #d6d2e0; }
    .asp-db-ic .live { position: relative; display: flex; }
    .asp-db-ic .live::after { content: ""; position: absolute; right: -3px; bottom: -3px; width: 10px; height: 10px; border-radius: 50%; background: #3fb950; }
    .asp-db-bd { padding: 20px 24px 10px; display: grid; gap: 10px; align-content: start; }
    .asp-db-tool { display: flex; gap: 10px; align-items: center; }
    .asp-db-search { flex: 1; display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 16px; border: 1px solid var(--db-ln); border-radius: 8px; background: var(--db-in); color: var(--db-mut); }
    .asp-db-btn { width: 52px; height: 52px; display: grid; place-items: center; border: 1px solid var(--db-ln); border-radius: 8px; background: var(--db-in); color: #d6d2e0; }
    .asp-db-all { display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 8px; background: #2d2939; box-shadow: inset 4px 0 0 var(--db-pu); font-weight: 600; }
    .asp-db-all small { margin-left: auto; color: var(--db-mut); font-size: 20px; font-weight: 500; }
    .asp-db-sec { display: flex; align-items: center; gap: 12px; padding: 8px 16px 4px; color: var(--db-mut); font: 600 17px/1 var(--sans); letter-spacing: .06em; }
    .asp-db-sec b { padding: 4px 10px; border-radius: 999px; background: var(--db-ln); color: var(--db-tx); letter-spacing: 0; }
    .asp-db-sec svg { margin-left: auto; }
    .asp-db-tile { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 9px; background: #36304a; }
    .asp-db-ty { display: flex; align-items: center; gap: 10px; color: #d6d2e0; }
    .asp-db-ty::after { content: ""; width: 11px; height: 11px; border-radius: 50%; background: #3fb950; }
    .asp-db-row { display: grid; grid-template-columns: 42px 150px 140px 200px 1fr 330px 70px; align-items: center; gap: 16px; padding: 12px 16px; border-radius: 8px; }
    .asp-db-row b { font-weight: 600; }
    .asp-db-row .mut { display: flex; align-items: center; gap: 8px; color: var(--db-mut); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .asp-db-row .url { display: flex; align-items: center; gap: 10px; font: 400 19px/1.2 var(--mono); color: #d6d2e0; }
    .asp-db-row .url u { color: var(--db-pu); }
    .asp-db-pill { font: 500 16px/1 var(--sans); padding: 5px 10px; border-radius: 999px; background: var(--db-ln); color: var(--db-tx); }
    .asp-db-row .act { display: flex; gap: 16px; justify-content: flex-end; color: #d6d2e0; }
    .asp-db-ft { display: flex; align-items: center; gap: 12px; padding: 12px 24px; border-top: 1px solid var(--db-ln); color: var(--db-mut); font-size: 18px; }
    .asp-db-ft kbd { font: 500 16px/1 var(--sans); padding: 5px 9px; border-radius: 6px; background: #36304a; color: #d6d2e0; }
    .asp-db-ft .r { margin-left: auto; display: flex; gap: 12px; align-items: center; }

    /* trace detail */
    .asp-db-split { display: grid; grid-template-columns: 330px 1fr; }
    .asp-db-side { border-right: 1px solid var(--db-ln); padding: 18px; display: grid; gap: 8px; align-content: start; }
    .asp-db-side .asp-db-row { grid-template-columns: 42px 1fr auto; padding: 8px 10px; }
    .asp-db-main { padding: 18px 24px; display: grid; gap: 14px; align-content: start; min-width: 0; }
    .asp-db-crumb { display: flex; align-items: center; gap: 16px; }
    .asp-db-back { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border: 1px solid var(--db-ln); border-radius: 8px; background: var(--db-in); color: var(--db-pu); }
    .asp-db-crumb b { font-weight: 600; }
    .asp-db-crumb small { color: var(--db-mut); font: 400 19px/1 var(--mono); }
    .asp-db-sum { display: flex; flex-wrap: wrap; gap: 6px 22px; color: #d6d2e0; }
    .asp-db-sum b { color: var(--db-tx); font-weight: 700; }
    .asp-db-wf > div { display: grid; grid-template-columns: 400px 110px 1fr 84px; align-items: center; gap: 0 14px; height: 54px; }
    .asp-db-wf .th { color: var(--db-mut); height: 48px; }
    .asp-db-nm { display: flex; align-items: center; gap: 10px; white-space: nowrap; overflow: hidden; }
    .asp-db-nm .mk { width: 5px; height: 30px; border-radius: 3px; flex: none; }
    .asp-db-nm .cv { width: 22px; display: flex; color: var(--db-mut); flex: none; }
    .asp-db-nm .chip { display: flex; align-items: center; gap: 6px; color: var(--db-mut); font-size: 19px; }
    .asp-db-tl { position: relative; height: 100%; border-right: 1px solid var(--db-ln); background: linear-gradient(90deg, var(--db-ln) 1px, transparent 1px) 0 0 / 25% 100%; }
    .asp-db-tl i { position: absolute; top: 14px; height: 28px; border-radius: 5px; }
    .asp-db-tl em { position: absolute; top: 16px; font: 400 18px/24px var(--sans); font-style: normal; color: #d6d2e0; white-space: nowrap; }
    .asp-db-tl em.in { color: #1b1726; font-weight: 600; }
    .asp-db-tl span { position: absolute; top: 12px; font-size: 19px; color: var(--db-mut); }
    .asp-db-wf .asp-db-act { color: #d6d2e0; display: flex; justify-content: center; }

    /* deploy fan-out */
    .asp-fan { display: grid; grid-template-columns: 440px 160px 1fr; align-items: center; gap: 0; }
    .asp-fan-src { padding: 30px; border-radius: 22px; background: #151b23e0; border: 2px solid var(--ac2); display: grid; gap: 10px; text-align: center; }
    .asp-fan-src b { font: 700 40px/1.1 var(--mono); color: #f0f6fc; }
    .asp-fan-src span { font-size: 24px; color: #9198a1; }
    .asp-fan-wire svg { width: 160px; height: 640px; }
    .asp-fan-out { display: grid; gap: 14px; }
    .asp-fan-out .asp-card { padding: 14px 26px; display: grid; grid-template-columns: auto 1fr; align-items: center; column-gap: 22px; row-gap: 10px; }
    .asp-fan-out .asp-card h3 { text-align: right; }
    .asp-fan-out .asp-card > .asp-code { grid-column: 1 / -1; }
    .asp-card > .asp-code { padding: 18px 24px; font-size: 24px; }
    .asp-fan-out .asp-code { padding: 10px 16px; font-size: 20px; }

    /* before and after */
    /* What goes away: five chores converge on one AppHost and fan out as five outcomes */
    .asp-xf { position: relative; display: grid; grid-template-columns: 1fr 340px 1fr; column-gap: 80px; align-items: center; align-self: center; }
    .asp-xf .xf-col { display: grid; gap: 16px; position: relative; z-index: 1; }
    .asp-xf .xf-col.was { --ac: #ffa657; --ac2: #db6d28; --ac3: #3d1d08; }
    .asp-xf .xf-col.now { --ac: #79c0ff; --ac2: #4493f8; --ac3: #0c2550; }
    .asp-xf .xf-th { font: 500 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--ac); display: flex; gap: 12px; align-items: center; padding-left: 6px; }
    .asp-xf .xf-chip { display: flex; align-items: center; gap: 20px; min-height: 88px; padding: 10px 22px 10px 14px; border-radius: 18px; background: #151b23; border: 1px solid #30363d; font-size: 27px; line-height: 1.25; color: #e6edf3;
      transition: opacity .45s ease, transform .45s cubic-bezier(.2,.9,.2,1), border-color .45s ease, box-shadow .45s ease; }
    .asp-xf .xf-chip .asp-spot { width: 52px; height: 52px; border-radius: 14px; }
    .asp-xf .xf-chip .asp-spot svg { width: 28px; height: 28px; }
    .asp-xf .now .xf-chip { color: #f0f6fc; }
    .asp-xf .xf-chip code { font-size: .86em; }
    .asp-xf .xf-chip.on { border-color: color-mix(in srgb, var(--ac) 40%, #30363d); }
    .asp-xf .xf-chip.asp-lift { border-color: var(--ac); box-shadow: 0 0 0 1px var(--ac), 0 18px 40px -18px color-mix(in srgb, var(--ac2) 70%, #000); transform: scale(1.04); }
    .asp-xf .was .xf-chip.asp-lift { transform-origin: right center; }
    .asp-xf .now .xf-chip.asp-lift { transform-origin: left center; }
    .asp-xf .xf-hub { position: relative; z-index: 1; align-self: end; height: 504px; display: grid; justify-items: center; align-content: center; gap: 14px; padding: 34px 26px 30px; border-radius: 28px; text-align: center;
      background: linear-gradient(160deg, #2a1a4a, #151b23 70%); border: 1px solid #ab7df8; box-shadow: 0 0 0 1px #ab7df855, 0 30px 80px -30px #7455dd; }
    .asp-xf .xf-hub .asp-logo-mark { width: 120px; height: 120px; margin: 0; }
    .asp-xf .xf-hub b { white-space: nowrap; font: 600 40px/1.1 var(--display, var(--sans)); color: #f0f6fc; }
    .asp-xf .xf-hub code { font-size: 28px; color: #f0f6fc; background: #0d1117; border: 1px solid #d2a8ff88; border-radius: 12px; padding: 8px 18px; }
    .asp-xf .xf-hub small { white-space: nowrap; font: 400 21px/1.3 var(--mono); color: #c9d1d9; }
    .asp-xf .xf-wires { position: absolute; inset: 0; pointer-events: none; }
    .asp-xf .xf-wires svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .asp-xf .xf-wires .dash { transition: opacity .45s ease, stroke-width .45s ease; transform: none; }
    .asp-xf .xf-wires .dash.was { stroke: #ffa657; }
    .asp-xf .xf-wires .dash.now { stroke: #79c0ff; }
    .asp-xf .xf-wires .dash:not(.on) { opacity: 0; transform: none; }
    .asp-xf .xf-wires .dash.asp-lift { opacity: 1; stroke-width: 3.5; }
    @media (prefers-reduced-motion: reduce) { .asp-xf .xf-chip, .asp-xf .xf-wires .dash { transition: none; } .asp-xf .xf-chip.asp-lift { transform: none; } }

    /* learning path */
    .asp-path { display: grid; grid-template-columns: repeat(4, 1fr); gap: 26px; counter-reset: ap; }
    .asp-path .asp-card { counter-increment: ap; position: relative; padding-top: 70px; }
    .asp-path .asp-card::before { content: counter(ap); position: absolute; left: 30px; top: 22px; font: 700 34px/1 var(--mono); color: var(--ac); }
    .asp-path .asp-card code { font-size: 21px; color: #9198a1; }
    .asp.sym > .asp-path { align-self: center; }
    .asp.sym .asp-path .asp-card { text-align: center; justify-items: center; padding: 30px 22px; }
    .asp.sym .asp-path .asp-card::before { left: 22px; top: 20px; font-size: 28px; }
    .asp.sym .asp-path .asp-card > .asp-cap { flex-direction: column; gap: 14px; }
  `;

  // ---------- spots ----------
  // Primer Octicons (MIT, https://primer.style/octicons), 24px paths, drawn as card spot illustrations.
  const SPOT_PATHS = {
    "container": ["M13.152.682a2.251 2.251 0 0 1 2.269 0l.007.004 6.957 4.276a2.277 2.277 0 0 1 1.126 1.964v7.516c0 .81-.432 1.56-1.133 1.968l-.002.001-11.964 7.037-.004.003c-.706.41-1.578.41-2.284 0l-.026-.015-6.503-4.502a2.268 2.268 0 0 1-1.096-1.943V9.438c0-.392.1-.77.284-1.1l.003-.006.014-.026c.197-.342.48-.627.82-.827h.002L13.152.681Zm.757 1.295h-.001L2.648 8.616l6.248 4.247a.775.775 0 0 0 .758-.01h.001l11.633-6.804-6.629-4.074a.75.75 0 0 0-.75.003ZM8.517 14.33a2.286 2.286 0 0 1-.393-.18l-.023-.014-6.102-4.147v7.003c0 .275.145.528.379.664l.025.014 6.114 4.232V14.33ZM18 9.709l-3.25 1.9v7.548L18 17.245Zm-7.59 4.438-.002.002a2.296 2.296 0 0 1-.391.18v7.612l3.233-1.902v-7.552Zm9.09-5.316v7.532l2.124-1.25a.776.776 0 0 0 .387-.671V7.363Z"],
    "terminal": ["M9.25 12a.75.75 0 0 1-.22.53l-2.75 2.75a.75.75 0 0 1-1.06-1.06L7.44 12 5.22 9.78a.75.75 0 1 1 1.06-1.06l2.75 2.75c.141.14.22.331.22.53Zm2 2a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5h-5Z","M0 4.75C0 3.784.784 3 1.75 3h20.5c.966 0 1.75.784 1.75 1.75v14.5A1.75 1.75 0 0 1 22.25 21H1.75A1.75 1.75 0 0 1 0 19.25Zm1.75-.25a.25.25 0 0 0-.25.25v14.5c0 .138.112.25.25.25h20.5a.25.25 0 0 0 .25-.25V4.75a.25.25 0 0 0-.25-.25Z"],
    "book": ["M0 3.75A.75.75 0 0 1 .75 3h7.497c1.566 0 2.945.8 3.751 2.014A4.495 4.495 0 0 1 15.75 3h7.5a.75.75 0 0 1 .75.75v15.063a.752.752 0 0 1-.755.75l-7.682-.052a3 3 0 0 0-2.142.878l-.89.891a.75.75 0 0 1-1.061 0l-.902-.901a2.996 2.996 0 0 0-2.121-.879H.75a.75.75 0 0 1-.75-.75Zm12.75 15.232a4.503 4.503 0 0 1 2.823-.971l6.927.047V4.5h-6.75a3 3 0 0 0-3 3ZM11.247 7.497a3 3 0 0 0-3-2.997H1.5V18h6.947c1.018 0 2.006.346 2.803.98Z"],
    "database": ["M12 1.25c2.487 0 4.773.402 6.466 1.079.844.337 1.577.758 2.112 1.264.536.507.922 1.151.922 1.907v12.987l-.026.013h.026c0 .756-.386 1.4-.922 1.907-.535.506-1.268.927-2.112 1.264-1.693.677-3.979 1.079-6.466 1.079s-4.774-.402-6.466-1.079c-.844-.337-1.577-.758-2.112-1.264C2.886 19.9 2.5 19.256 2.5 18.5h.026l-.026-.013V5.5c0-.756.386-1.4.922-1.907.535-.506 1.268-.927 2.112-1.264C7.226 1.652 9.513 1.25 12 1.25ZM4 14.371v4.116l-.013.013H4c0 .211.103.487.453.817.351.332.898.666 1.638.962 1.475.589 3.564.971 5.909.971 2.345 0 4.434-.381 5.909-.971.739-.296 1.288-.63 1.638-.962.349-.33.453-.607.453-.817h.013L20 18.487v-4.116a7.85 7.85 0 0 1-1.534.8c-1.693.677-3.979 1.079-6.466 1.079s-4.774-.402-6.466-1.079a7.843 7.843 0 0 1-1.534-.8ZM20 12V7.871a7.85 7.85 0 0 1-1.534.8C16.773 9.348 14.487 9.75 12 9.75s-4.774-.402-6.466-1.079A7.85 7.85 0 0 1 4 7.871V12c0 .21.104.487.453.817.35.332.899.666 1.638.961 1.475.59 3.564.972 5.909.972 2.345 0 4.434-.382 5.909-.972.74-.295 1.287-.629 1.638-.96.35-.33.453-.607.453-.818ZM4 5.5c0 .211.103.487.453.817.351.332.898.666 1.638.962 1.475.589 3.564.971 5.909.971 2.345 0 4.434-.381 5.909-.971.739-.296 1.288-.63 1.638-.962.349-.33.453-.607.453-.817 0-.211-.103-.487-.453-.817-.351-.332-.898-.666-1.638-.962-1.475-.589-3.564-.971-5.909-.971-2.345 0-4.434.381-5.909.971-.739.296-1.288.63-1.638.962C4.104 5.013 4 5.29 4 5.5Z"],
    "link": ["M14.78 3.653a3.936 3.936 0 1 1 5.567 5.567l-3.627 3.627a3.936 3.936 0 0 1-5.88-.353.75.75 0 0 0-1.18.928 5.436 5.436 0 0 0 8.12.486l3.628-3.628a5.436 5.436 0 1 0-7.688-7.688l-3 3a.75.75 0 0 0 1.06 1.061l3-3Z","M7.28 11.153a3.936 3.936 0 0 1 5.88.353.75.75 0 0 0 1.18-.928 5.436 5.436 0 0 0-8.12-.486L2.592 13.72a5.436 5.436 0 1 0 7.688 7.688l3-3a.75.75 0 1 0-1.06-1.06l-3 3a3.936 3.936 0 0 1-5.567-5.568l3.627-3.627Z"],
    "code": ["M15.22 4.97a.75.75 0 0 1 1.06 0l6.5 6.5a.75.75 0 0 1 0 1.06l-6.5 6.5a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L21.19 12l-5.97-5.97a.75.75 0 0 1 0-1.06Zm-6.44 0a.75.75 0 0 1 0 1.06L2.81 12l5.97 5.97a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215l-6.5-6.5a.75.75 0 0 1 0-1.06l6.5-6.5a.75.75 0 0 1 1.06 0Z"],
    "package": ["M12.876.64V.639l8.25 4.763c.541.313.875.89.875 1.515v9.525a1.75 1.75 0 0 1-.875 1.516l-8.25 4.762a1.748 1.748 0 0 1-1.75 0l-8.25-4.763a1.75 1.75 0 0 1-.875-1.515V6.917c0-.625.334-1.202.875-1.515L11.126.64a1.748 1.748 0 0 1 1.75 0Zm-1 1.298L4.251 6.34l7.75 4.474 7.75-4.474-7.625-4.402a.248.248 0 0 0-.25 0Zm.875 19.123 7.625-4.402a.25.25 0 0 0 .125-.216V7.639l-7.75 4.474ZM3.501 7.64v8.803c0 .09.048.172.125.216l7.625 4.402v-8.947Z"],
    "apps": ["M5.5 2.75A2.75 2.75 0 0 0 2.75 5.5v3a2.75 2.75 0 0 0 2.75 2.75h3a2.75 2.75 0 0 0 2.75-2.75v-3A2.75 2.75 0 0 0 8.5 2.75h-3ZM4.25 5.5c0-.69.56-1.25 1.25-1.25h3c.69 0 1.25.56 1.25 1.25v3c0 .69-.56 1.25-1.25 1.25h-3c-.69 0-1.25-.56-1.25-1.25v-3Zm1.25 7.25a2.75 2.75 0 0 0-2.75 2.75v3a2.75 2.75 0 0 0 2.75 2.75h3a2.75 2.75 0 0 0 2.75-2.75v-3a2.75 2.75 0 0 0-2.75-2.75h-3ZM4.25 15.5c0-.69.56-1.25 1.25-1.25h3c.69 0 1.25.56 1.25 1.25v3c0 .69-.56 1.25-1.25 1.25h-3c-.69 0-1.25-.56-1.25-1.25v-3Zm8.5-10a2.75 2.75 0 0 1 2.75-2.75h3a2.75 2.75 0 0 1 2.75 2.75v3a2.75 2.75 0 0 1-2.75 2.75h-3a2.75 2.75 0 0 1-2.75-2.75v-3Zm2.75-1.25c-.69 0-1.25.56-1.25 1.25v3c0 .69.56 1.25 1.25 1.25h3c.69 0 1.25-.56 1.25-1.25v-3c0-.69-.56-1.25-1.25-1.25h-3Zm0 8.5a2.75 2.75 0 0 0-2.75 2.75v3a2.75 2.75 0 0 0 2.75 2.75h3a2.75 2.75 0 0 0 2.75-2.75v-3a2.75 2.75 0 0 0-2.75-2.75h-3Zm-1.25 2.75c0-.69.56-1.25 1.25-1.25h3c.69 0 1.25.56 1.25 1.25v3c0 .69-.56 1.25-1.25 1.25h-3c-.69 0-1.25-.56-1.25-1.25v-3Z"],
    "gear": ["M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1.5 0a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z","M12 1c.266 0 .532.009.797.028.763.055 1.345.617 1.512 1.304l.352 1.45c.019.078.09.171.225.221.247.089.49.19.728.302.13.061.246.044.315.002l1.275-.776c.603-.368 1.411-.353 1.99.147.402.349.78.726 1.128 1.129.501.578.515 1.386.147 1.99l-.776 1.274c-.042.069-.058.185.002.315.112.238.213.481.303.728.048.135.142.205.22.225l1.45.352c.687.167 1.249.749 1.303 1.512.038.531.038 1.063 0 1.594-.054.763-.616 1.345-1.303 1.512l-1.45.352c-.078.019-.171.09-.221.225-.089.248-.19.491-.302.728-.061.13-.044.246-.002.315l.776 1.275c.368.603.353 1.411-.147 1.99-.349.402-.726.78-1.129 1.128-.578.501-1.386.515-1.99.147l-1.274-.776c-.069-.042-.185-.058-.314.002a8.606 8.606 0 0 1-.729.303c-.135.048-.205.142-.225.22l-.352 1.45c-.167.687-.749 1.249-1.512 1.303-.531.038-1.063.038-1.594 0-.763-.054-1.345-.616-1.512-1.303l-.352-1.45c-.019-.078-.09-.171-.225-.221a8.138 8.138 0 0 1-.728-.302c-.13-.061-.246-.044-.315-.002l-1.275.776c-.603.368-1.411.353-1.99-.147-.402-.349-.78-.726-1.128-1.129-.501-.578-.515-1.386-.147-1.99l.776-1.274c.042-.069.058-.185-.002-.314a8.606 8.606 0 0 1-.303-.729c-.048-.135-.142-.205-.22-.225l-1.45-.352c-.687-.167-1.249-.749-1.304-1.512a11.158 11.158 0 0 1 0-1.594c.055-.763.617-1.345 1.304-1.512l1.45-.352c.078-.019.171-.09.221-.225.089-.248.19-.491.302-.728.061-.13.044-.246.002-.315l-.776-1.275c-.368-.603-.353-1.411.147-1.99.349-.402.726-.78 1.129-1.128.578-.501 1.386-.515 1.99-.147l1.274.776c.069.042.185.058.315-.002.238-.112.481-.213.728-.303.135-.048.205-.142.225-.22l.352-1.45c.167-.687.749-1.249 1.512-1.304C11.466 1.01 11.732 1 12 1Zm-.69 1.525c-.055.004-.135.05-.161.161l-.353 1.45a1.832 1.832 0 0 1-1.172 1.277 7.147 7.147 0 0 0-.6.249 1.833 1.833 0 0 1-1.734-.074l-1.274-.776c-.098-.06-.186-.036-.228 0a9.774 9.774 0 0 0-.976.976c-.036.042-.06.131 0 .228l.776 1.274c.314.529.342 1.18.074 1.734a7.147 7.147 0 0 0-.249.6 1.831 1.831 0 0 1-1.278 1.173l-1.45.351c-.11.027-.156.107-.16.162a9.63 9.63 0 0 0 0 1.38c.004.055.05.135.161.161l1.45.353a1.832 1.832 0 0 1 1.277 1.172c.074.204.157.404.249.6.268.553.24 1.204-.074 1.733l-.776 1.275c-.06.098-.036.186 0 .228.301.348.628.675.976.976.042.036.131.06.228 0l1.274-.776a1.83 1.83 0 0 1 1.734-.075c.196.093.396.176.6.25a1.831 1.831 0 0 1 1.173 1.278l.351 1.45c.027.11.107.156.162.16a9.63 9.63 0 0 0 1.38 0c.055-.004.135-.05.161-.161l.353-1.45a1.834 1.834 0 0 1 1.172-1.278 6.82 6.82 0 0 0 .6-.248 1.831 1.831 0 0 1 1.733.074l1.275.776c.098.06.186.036.228 0 .348-.301.675-.628.976-.976.036-.042.06-.131 0-.228l-.776-1.275a1.834 1.834 0 0 1-.075-1.733c.093-.196.176-.396.25-.6a1.831 1.831 0 0 1 1.278-1.173l1.45-.351c.11-.027.156-.107.16-.162a9.63 9.63 0 0 0 0-1.38c-.004-.055-.05-.135-.161-.161l-1.45-.353c-.626-.152-1.08-.625-1.278-1.172a6.576 6.576 0 0 0-.248-.6 1.833 1.833 0 0 1 .074-1.734l.776-1.274c.06-.098.036-.186 0-.228a9.774 9.774 0 0 0-.976-.976c-.042-.036-.131-.06-.228 0l-1.275.776a1.831 1.831 0 0 1-1.733.074 6.88 6.88 0 0 0-.6-.249 1.835 1.835 0 0 1-1.173-1.278l-.351-1.45c-.027-.11-.107-.156-.162-.16a9.63 9.63 0 0 0-1.38 0Z"],
    "stack": ["M11.063 1.456a1.749 1.749 0 0 1 1.874 0l8.383 5.316a1.751 1.751 0 0 1 0 2.956l-8.383 5.316a1.749 1.749 0 0 1-1.874 0L2.68 9.728a1.751 1.751 0 0 1 0-2.956Zm1.071 1.267a.25.25 0 0 0-.268 0L3.483 8.039a.25.25 0 0 0 0 .422l8.383 5.316a.25.25 0 0 0 .268 0l8.383-5.316a.25.25 0 0 0 0-.422Z","M1.867 12.324a.75.75 0 0 1 1.035-.232l8.964 5.685a.25.25 0 0 0 .268 0l8.964-5.685a.75.75 0 0 1 .804 1.267l-8.965 5.685a1.749 1.749 0 0 1-1.874 0l-8.965-5.685a.75.75 0 0 1-.231-1.035Z","M1.867 16.324a.75.75 0 0 1 1.035-.232l8.964 5.685a.25.25 0 0 0 .268 0l8.964-5.685a.75.75 0 0 1 .804 1.267l-8.965 5.685a1.749 1.749 0 0 1-1.874 0l-8.965-5.685a.75.75 0 0 1-.231-1.035Z"],
    "pulse": ["M9.002 2.5a.75.75 0 0 1 .691.464l6.302 15.305 2.56-6.301a.75.75 0 0 1 .695-.468h4a.75.75 0 0 1 0 1.5h-3.495l-3.06 7.532a.75.75 0 0 1-1.389.004L8.997 5.21l-3.054 7.329A.75.75 0 0 1 5.25 13H.75a.75.75 0 0 1 0-1.5h4l3.558-8.538a.75.75 0 0 1 .694-.462Z"],
    "checklist": ["M3.5 3.75a.25.25 0 0 1 .25-.25h13.5a.25.25 0 0 1 .25.25v10a.75.75 0 0 0 1.5 0v-10A1.75 1.75 0 0 0 17.25 2H3.75A1.75 1.75 0 0 0 2 3.75v16.5c0 .966.784 1.75 1.75 1.75h7a.75.75 0 0 0 0-1.5h-7a.25.25 0 0 1-.25-.25V3.75Z","M6.25 7a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Zm-.75 4.75a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Zm16.28 4.53a.75.75 0 1 0-1.06-1.06l-4.97 4.97-1.97-1.97a.75.75 0 1 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l5.5-5.5Z"],
    "plug": ["M7 11.5H2.938c-.794 0-1.438.644-1.438 1.437v8.313a.75.75 0 0 1-1.5 0v-8.312A2.939 2.939 0 0 1 2.937 10H7V6.151c0-.897.678-1.648 1.57-1.74l6.055-.626 1.006-1.174A1.752 1.752 0 0 1 16.96 2h1.29c.966 0 1.75.784 1.75 1.75V6h3.25a.75.75 0 0 1 0 1.5H20V14h3.25a.75.75 0 0 1 0 1.5H20v2.25a1.75 1.75 0 0 1-1.75 1.75h-1.29a1.75 1.75 0 0 1-1.329-.611l-1.006-1.174-6.055-.627A1.749 1.749 0 0 1 7 15.348Zm9.77-7.913v.001l-1.201 1.4a.75.75 0 0 1-.492.258l-6.353.657a.25.25 0 0 0-.224.249v9.196a.25.25 0 0 0 .224.249l6.353.657c.191.02.368.112.493.258l1.2 1.401a.252.252 0 0 0 .19.087h1.29a.25.25 0 0 0 .25-.25v-14a.25.25 0 0 0-.25-.25h-1.29a.252.252 0 0 0-.19.087Z"],
    "workflow": ["M1 3a2 2 0 0 1 2-2h6.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H7v4.063C7 16.355 7.644 17 8.438 17H12.5v-2.5a2 2 0 0 1 2-2H21a2 2 0 0 1 2 2V21a2 2 0 0 1-2 2h-6.5a2 2 0 0 1-2-2v-2.5H8.437A2.939 2.939 0 0 1 5.5 15.562V11.5H3a2 2 0 0 1-2-2Zm2-.5a.5.5 0 0 0-.5.5v6.5a.5.5 0 0 0 .5.5h6.5a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5ZM14.5 14a.5.5 0 0 0-.5.5V21a.5.5 0 0 0 .5.5H21a.5.5 0 0 0 .5-.5v-6.5a.5.5 0 0 0-.5-.5Z"],
    "cpu": ["M8.75 8h6.5a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-.75.75h-6.5a.75.75 0 0 1-.75-.75v-6.5A.75.75 0 0 1 8.75 8Zm.75 6.5h5v-5h-5Z","M15.25 1a.75.75 0 0 1 .75.75V4h2.25c.966 0 1.75.784 1.75 1.75V8h2.25a.75.75 0 0 1 0 1.5H20v5h2.25a.75.75 0 0 1 0 1.5H20v2.25A1.75 1.75 0 0 1 18.25 20H16v2.25a.75.75 0 0 1-1.5 0V20h-5v2.25a.75.75 0 0 1-1.5 0V20H5.75A1.75 1.75 0 0 1 4 18.25V16H1.75a.75.75 0 0 1 0-1.5H4v-5H1.75a.75.75 0 0 1 0-1.5H4V5.75C4 4.784 4.784 4 5.75 4H8V1.75a.75.75 0 0 1 1.5 0V4h5V1.75a.75.75 0 0 1 .75-.75Zm3 17.5a.25.25 0 0 0 .25-.25V5.75a.25.25 0 0 0-.25-.25H5.75a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25Z"],
    "graph": ["M2.5 2.75a.75.75 0 0 0-1.5 0v18.5c0 .414.336.75.75.75H20a.75.75 0 0 0 0-1.5H2.5V2.75Z","M22.28 7.78a.75.75 0 0 0-1.06-1.06l-5.72 5.72-3.72-3.72a.75.75 0 0 0-1.06 0l-6 6a.75.75 0 1 0 1.06 1.06l5.47-5.47 3.72 3.72a.75.75 0 0 0 1.06 0l6.25-6.25Z"],
    "mortar-board": ["M12.292 2.06v-.001l11.25 4.75a.749.749 0 0 1 0 1.382L19 10.108V15a.75.75 0 0 1-.11.391h-.001a2.84 2.84 0 0 1-.392.482c-.249.256-.625.58-1.163.896-1.08.638-2.776 1.23-5.334 1.23-.673 0-1.286-.041-1.846-.113a.75.75 0 0 1 .192-1.487c.492.063 1.042.1 1.654.1 2.317 0 3.746-.533 4.572-1.021.31-.178.596-.397.849-.65l.079-.085V10.74l-5.208 2.2a.75.75 0 0 1-.584 0L5.75 10.424v3.17c.502.129.96.391 1.327.758.579.578.923 1.41.923 2.428v4.5a.761.761 0 0 1-.345.634 2.157 2.157 0 0 1-.21.117 3.923 3.923 0 0 1-.52.213A6.121 6.121 0 0 1 5 22.532a6.092 6.092 0 0 1-1.925-.288 4.065 4.065 0 0 1-.52-.213 1.816 1.816 0 0 1-.22-.124.757.757 0 0 1-.335-.624v-4.5c0-1.02.344-1.85.923-2.43a2.904 2.904 0 0 1 1.327-.757V9.793L.458 8.19a.75.75 0 0 1 0-1.38l11.25-4.75a.75.75 0 0 1 .584 0ZM12 11.436 21.322 7.5 12 3.564 2.678 7.5ZM5 15c-.377 0-.745.141-1.017.413-.265.265-.483.7-.483 1.368v4.022c.299.105.797.228 1.5.228s1.201-.123 1.5-.228V16.78c0-.669-.218-1.103-.483-1.368A1.433 1.433 0 0 0 5 15Z"],
    "tools": ["M7.875 2.292a.114.114 0 0 0-.032.018A7.239 7.239 0 0 0 4.75 8.25a7.248 7.248 0 0 0 3.654 6.297c.57.327.982.955.941 1.682v.002l-.317 6.058a.75.75 0 1 1-1.498-.078l.317-6.062v-.004c.006-.09-.047-.215-.188-.296A8.749 8.749 0 0 1 3.25 8.25a8.738 8.738 0 0 1 3.732-7.169 1.547 1.547 0 0 1 1.709-.064c.484.292.809.835.809 1.46v4.714a.25.25 0 0 0 .119.213l2.25 1.385c.08.05.182.05.262 0l2.25-1.385a.25.25 0 0 0 .119-.213V2.478c0-.626.325-1.169.81-1.461a1.547 1.547 0 0 1 1.708.064 8.741 8.741 0 0 1 3.732 7.17 8.747 8.747 0 0 1-4.41 7.598c-.14.081-.193.206-.188.296v.004l.318 6.062a.75.75 0 1 1-1.498.078l-.317-6.058v-.002c-.041-.727.37-1.355.94-1.682A7.247 7.247 0 0 0 19.25 8.25a7.239 7.239 0 0 0-3.093-5.94.114.114 0 0 0-.032-.018l-.01-.001c-.003 0-.014 0-.031.01-.036.022-.084.079-.084.177V7.19c0 .608-.315 1.172-.833 1.49l-2.25 1.385a1.75 1.75 0 0 1-1.834 0l-2.25-1.384A1.752 1.752 0 0 1 8 7.192V2.477c0-.098-.048-.155-.084-.176a.068.068 0 0 0-.031-.011l-.01.001Z"],
    "server": ["M10.75 6.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5ZM6 7.25a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 6 7.25Zm4 9a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75Zm-3.25-.75a.75.75 0 0 0 0 1.5h.5a.75.75 0 0 0 0-1.5h-.5Z","M3.25 2h17.5c.966 0 1.75.784 1.75 1.75v7c0 .372-.116.716-.314 1 .198.284.314.628.314 1v7a1.75 1.75 0 0 1-1.75 1.75H3.25a1.75 1.75 0 0 1-1.75-1.75v-7c0-.358.109-.707.314-1a1.741 1.741 0 0 1-.314-1v-7C1.5 2.784 2.284 2 3.25 2Zm0 10.5a.25.25 0 0 0-.25.25v7c0 .138.112.25.25.25h17.5a.25.25 0 0 0 .25-.25v-7a.25.25 0 0 0-.25-.25Zm0-1.5h17.5a.25.25 0 0 0 .25-.25v-7a.25.25 0 0 0-.25-.25H3.25a.25.25 0 0 0-.25.25v7c0 .138.112.25.25.25Z"],
    "cloud": ["M3.103 10.107c0-4.244 3.445-7.607 7.733-7.607 3.19 0 5.912 1.858 7.099 4.563l.01.022.001.006C21.348 7.345 24 10.095 24 13.536 24 17.148 21.076 20 17.431 20H5.017C2.23 20 0 17.83 0 15.06a4.899 4.899 0 0 1 3.112-4.581 7.696 7.696 0 0 1-.009-.372ZM10.836 4c-3.485 0-6.233 2.717-6.233 6.107 0 .284.022.602.052.756a.75.75 0 0 1-.552.869c-1.52.385-2.603 1.712-2.603 3.328 0 1.917 1.532 3.44 3.517 3.44h12.414c2.843 0 5.069-2.206 5.069-4.964 0-2.759-2.226-4.965-5.069-4.965a.75.75 0 0 1-.696-.47l-.179-.446C15.606 5.5 13.424 4 10.836 4Z"],
  };
  // Card label -> spot icon. Labels without an entry get no spot.
  const SPOTS = {
    "docker-compose.yml": "container", "scripts/start.sh": "terminal", "README.md": "book",
    Resource: "database", Reference: "link", "Your language": "code", "Same CLI": "terminal", "Generated SDK": "package",
    Apps: "apps", Containers: "container", Executables: "gear", Build: "stack", Observe: "pulse",
    Defaults: "checklist", Wiring: "plug", Data: "database", AppHost: "workflow", Runtime: "cpu", Telemetry: "graph",
    Skills: "mortar-board", MCP: "tools", "Self-hosted": "container", "Any cluster": "server", Cloud: "cloud",
    "aspire publish": "package", "aspire deploy": "cloud",
    Start: "code", Wire: "plug", Watch: "pulse", Ship: "cloud", Docs: "book",
    Traces: "workflow", Metrics: "graph", "Structured logs": "book", GenAI: "cpu",
  };
  const spotSvg = name => `<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">${SPOT_PATHS[name].map(d => `<path d="${d}"/>`).join("")}</svg>`;

  // Brand marks for the integration wall: Simple Icons (CC0, https://simpleicons.org) plus the OpenAI, Oracle, AWS and Java
  // marks from aspire.dev's icon set. Each entry is [label, viewBox, inner SVG markup in the brand's own colours].
  const LOGOS = {
    postgresql: ["PostgreSQL","0 0 24 24","<path fill=\"#4169E1\" d=\"M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z\"/>"],
    redis: ["Redis","0 0 24 24","<path fill=\"#FF4438\" d=\"M22.71 13.145c-1.66 2.092-3.452 4.483-7.038 4.483-3.203 0-4.397-2.825-4.48-5.12.701 1.484 2.073 2.685 4.214 2.63 4.117-.133 6.94-3.852 6.94-7.239 0-4.05-3.022-6.972-8.268-6.972-3.752 0-8.4 1.428-11.455 3.685C2.59 6.937 3.885 9.958 4.35 9.626c2.648-1.904 4.748-3.13 6.784-3.744C8.12 9.244.886 17.05 0 18.425c.1 1.261 1.66 4.648 2.424 4.648.232 0 .431-.133.664-.365a100.49 100.49 0 0 0 5.54-6.765c.222 3.104 1.748 6.898 6.014 6.898 3.819 0 7.604-2.756 9.33-8.965.2-.764-.73-1.361-1.261-.73zm-4.349-5.013c0 1.959-1.926 2.922-3.685 2.922-.941 0-1.664-.247-2.235-.568 1.051-1.592 2.092-3.225 3.21-4.973 1.972.334 2.71 1.43 2.71 2.619z\"/>"],
    mongodb: ["MongoDB","0 0 24 24","<path fill=\"#47A248\" d=\"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z\"/>"],
    mysql: ["MySQL","0 0 24 24","<path fill=\"#4479A1\" d=\"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z\"/>"],
    qdrant: ["Qdrant","0 0 24 24","<path fill=\"#DC244C\" d=\"m12 16.5 3.897-2.25v-4.5L12 7.5 8.103 9.75v4.5zM1.607 18 12 24l3.897-2.25v-4.5L12 19.5l-6.495-3.75v-7.5L12 4.5l6.495 3.75v15L22.393 21V6L12 0 1.607 6Z\"/>"],
    milvus: ["Milvus","0 0 24 24","<path fill=\"#00A1EA\" d=\"M15.536 11.997a4.005 4.005 0 0 1-4.015 4.018c-2.36-.005-4.05-1.954-4.01-4.08a4.013 4.013 0 0 1 8.025.061zm8.463-.04a.823.823 0 0 1-.25.616q-1.122 1.128-2.248 2.25c-.082.083-.165.1-.25.054-.091-.048-.124-.121-.098-.242a12.764 12.764 0 0 0 .25-1.626 12.153 12.153 0 0 0 .028-1.49 11.56 11.56 0 0 0-.27-2.114.255.255 0 0 1 .017-.213.194.194 0 0 1 .273-.052.628.628 0 0 1 .086.075l2.174 2.174c.171.17.29.366.289.567zM11.226 20c-1.89-.002-3.488-.565-4.926-1.611a8.317 8.317 0 0 1-.952-.816q-1.125-1.112-2.253-2.221l-1.931-1.899c-.291-.285-.583-.57-.873-.857-.393-.39-.387-.83.012-1.217.296-.288.59-.579.885-.868q1.433-1.41 2.867-2.818c.532-.522 1.057-1.051 1.604-1.555a7.996 7.996 0 0 1 3.786-1.95A7.668 7.668 0 0 1 11.135 4c1.89.015 3.612.546 5.113 1.723a7.987 7.987 0 0 1 2.282 2.77 7.567 7.567 0 0 1 .76 2.556c.255 2.404-.414 4.518-2.046 6.312a7.772 7.772 0 0 1-3.927 2.366 8.995 8.995 0 0 1-2.091.274zm.364-2.137a5.819 5.819 0 0 0 .605-.036 5.35 5.35 0 0 0 .38-.05c1.525-.28 2.76-1.051 3.704-2.263.92-1.178 1.28-2.542 1.168-4.028a5.626 5.626 0 0 0-.631-2.168c-.627-1.213-1.596-2.067-2.817-2.646-1.096-.519-2.248-.649-3.443-.464A5.814 5.814 0 0 0 7.33 7.8c-.858.83-1.707 1.669-2.56 2.504-.426.419-.85.841-1.28 1.257-.274.266-.286.588-.013.857q.804.793 1.61 1.583c.722.709 1.44 1.42 2.165 2.126 1.184 1.153 2.604 1.737 4.339 1.738z\"/>"],
    sqlite: ["SQLite","0 0 24 24","<path fill=\"#003B57\" d=\"M21.678.521c-1.032-.92-2.28-.55-3.513.544a8.71 8.71 0 0 0-.547.535c-2.109 2.237-4.066 6.38-4.674 9.544.237.48.422 1.093.544 1.561a13.044 13.044 0 0 1 .164.703s-.019-.071-.096-.296l-.05-.146a1.689 1.689 0 0 0-.033-.08c-.138-.32-.518-.995-.686-1.289-.143.423-.27.818-.376 1.176.484.884.778 2.4.778 2.4s-.025-.099-.147-.442c-.107-.303-.644-1.244-.772-1.464-.217.804-.304 1.346-.226 1.478.152.256.296.698.422 1.186.286 1.1.485 2.44.485 2.44l.017.224a22.41 22.41 0 0 0 .056 2.748c.095 1.146.273 2.13.5 2.657l.155-.084c-.334-1.038-.47-2.399-.41-3.967.09-2.398.642-5.29 1.661-8.304 1.723-4.55 4.113-8.201 6.3-9.945-1.993 1.8-4.692 7.63-5.5 9.788-.904 2.416-1.545 4.684-1.931 6.857.666-2.037 2.821-2.912 2.821-2.912s1.057-1.304 2.292-3.166c-.74.169-1.955.458-2.362.629-.6.251-.762.337-.762.337s1.945-1.184 3.613-1.72C21.695 7.9 24.195 2.767 21.678.521m-18.573.543A1.842 1.842 0 0 0 1.27 2.9v16.608a1.84 1.84 0 0 0 1.835 1.834h9.418a22.953 22.953 0 0 1-.052-2.707c-.006-.062-.011-.141-.016-.2a27.01 27.01 0 0 0-.473-2.378c-.121-.47-.275-.898-.369-1.057-.116-.197-.098-.31-.097-.432 0-.12.015-.245.037-.386a9.98 9.98 0 0 1 .234-1.045l.217-.028c-.017-.035-.014-.065-.031-.097l-.041-.381a32.8 32.8 0 0 1 .382-1.194l.2-.019c-.008-.016-.01-.038-.018-.053l-.043-.316c.63-3.28 2.587-7.443 4.8-9.791.066-.069.133-.128.198-.194Z\"/>"],
    rabbitmq: ["RabbitMQ","0 0 24 24","<path fill=\"#FF6600\" d=\"M23.035 9.601h-7.677a.956.956 0 01-.962-.962V.962a.956.956 0 00-.962-.956H10.56a.956.956 0 00-.962.956V8.64a.956.956 0 01-.962.962H5.762a.956.956 0 01-.961-.962V.962A.956.956 0 003.839 0H.959a.956.956 0 00-.956.962v22.076A.956.956 0 00.965 24h22.07a.956.956 0 00.962-.962V10.58a.956.956 0 00-.962-.98zm-3.86 8.152a1.437 1.437 0 01-1.437 1.443h-1.924a1.437 1.437 0 01-1.436-1.443v-1.917a1.437 1.437 0 011.436-1.443h1.924a1.437 1.437 0 011.437 1.443z\"/>"],
    apachekafka: ["Kafka","0 0 24 24","<path fill=\"#231F20\" d=\"M9.71 2.136a1.43 1.43 0 0 0-2.047 0h-.007a1.48 1.48 0 0 0-.421 1.042c0 .41.161.777.422 1.039l.007.007c.257.264.616.426 1.019.426.404 0 .766-.162 1.027-.426l.003-.007c.261-.262.421-.629.421-1.039 0-.408-.159-.777-.421-1.042H9.71zM8.683 22.295c.404 0 .766-.167 1.027-.429l.003-.008c.261-.261.421-.631.421-1.036 0-.41-.159-.778-.421-1.044H9.71a1.42 1.42 0 0 0-1.027-.432 1.4 1.4 0 0 0-1.02.432h-.007c-.26.266-.422.634-.422 1.044 0 .406.161.775.422 1.036l.007.008c.258.262.617.429 1.02.429zm7.89-4.462c.359-.096.683-.33.882-.684l.027-.052a1.47 1.47 0 0 0 .114-1.067 1.454 1.454 0 0 0-.675-.896l-.021-.014a1.425 1.425 0 0 0-1.078-.132c-.36.091-.684.335-.881.686-.2.349-.241.75-.146 1.119.099.363.33.691.675.896h.002c.346.203.737.239 1.101.144zm-6.405-7.342a2.083 2.083 0 0 0-1.485-.627c-.58 0-1.103.242-1.482.627-.378.385-.612.916-.612 1.507s.233 1.124.612 1.514a2.08 2.08 0 0 0 2.967 0c.379-.39.612-.923.612-1.514s-.233-1.122-.612-1.507zm-.835-2.51c.843.141 1.6.552 2.178 1.144h.004c.092.093.182.196.265.299l1.446-.851a3.176 3.176 0 0 1-.047-1.808 3.149 3.149 0 0 1 1.456-1.926l.025-.016a3.062 3.062 0 0 1 2.345-.306c.77.21 1.465.721 1.898 1.482v.002c.431.757.518 1.626.313 2.408a3.145 3.145 0 0 1-1.456 1.928l-.198.118h-.02a3.095 3.095 0 0 1-2.154.201 3.127 3.127 0 0 1-1.514-.944l-1.444.848a4.162 4.162 0 0 1 0 2.879l1.444.846c.413-.47.939-.789 1.514-.944a3.041 3.041 0 0 1 2.371.319l.048.023v.002a3.17 3.17 0 0 1 1.408 1.906 3.215 3.215 0 0 1-.313 2.405l-.026.053-.003-.005a3.147 3.147 0 0 1-1.867 1.436 3.096 3.096 0 0 1-2.371-.318v-.006a3.156 3.156 0 0 1-1.456-1.927 3.175 3.175 0 0 1 .047-1.805l-1.446-.848a3.905 3.905 0 0 1-.265.294l-.004.005a3.938 3.938 0 0 1-2.178 1.138v1.699a3.09 3.09 0 0 1 1.56.862l.002.004c.565.572.914 1.368.914 2.243 0 .873-.35 1.664-.914 2.239l-.002.009a3.1 3.1 0 0 1-2.21.931 3.1 3.1 0 0 1-2.206-.93h-.002v-.009a3.186 3.186 0 0 1-.916-2.239c0-.875.35-1.672.916-2.243v-.004h.002a3.1 3.1 0 0 1 1.558-.862v-1.699a3.926 3.926 0 0 1-2.176-1.138l-.006-.005a4.098 4.098 0 0 1-1.173-2.874c0-1.122.452-2.136 1.173-2.872h.006a3.947 3.947 0 0 1 2.176-1.144V6.289a3.137 3.137 0 0 1-1.558-.864h-.002v-.004a3.192 3.192 0 0 1-.916-2.243c0-.871.35-1.669.916-2.243l.002-.002A3.084 3.084 0 0 1 8.683 0c.861 0 1.641.355 2.21.932v.002h.002c.565.574.914 1.372.914 2.243 0 .876-.35 1.667-.914 2.243l-.002.005a3.142 3.142 0 0 1-1.56.864v1.692zm8.121-1.129l-.012-.019a1.452 1.452 0 0 0-.87-.668 1.43 1.43 0 0 0-1.103.146h.002c-.347.2-.58.529-.677.896-.095.365-.054.768.146 1.119l.007.009c.2.347.519.579.874.673.357.103.755.059 1.098-.144l.019-.009a1.47 1.47 0 0 0 .657-.885 1.493 1.493 0 0 0-.141-1.118\"/>"],
    natsdotio: ["NATS","0 0 24 24","<path fill=\"#27AAE1\" d=\"M12.004 0H.404v18.807h9.938l1.714 1.602v-.026L15.966 24v-5.193h7.63V0H12.003zm7.578 14.45H15.38L6.898 6.519v7.93H4.116V4.376h4.349l8.344 7.784V4.375h2.773V14.45z\"/>"],
    ollama: ["Ollama","0 0 24 24","<path fill=\"#000000\" d=\"M16.361 10.26a.894.894 0 0 0-.558.47l-.072.148.001.207c0 .193.004.217.059.353.076.193.152.312.291.448.24.238.51.3.872.205a.86.86 0 0 0 .517-.436.752.752 0 0 0 .08-.498c-.064-.453-.33-.782-.724-.897a1.06 1.06 0 0 0-.466 0zm-9.203.005c-.305.096-.533.32-.65.639a1.187 1.187 0 0 0-.06.52c.057.309.31.59.598.667.362.095.632.033.872-.205.14-.136.215-.255.291-.448.055-.136.059-.16.059-.353l.001-.207-.072-.148a.894.894 0 0 0-.565-.472 1.02 1.02 0 0 0-.474.007Zm4.184 2c-.131.071-.223.25-.195.383.031.143.157.288.353.407.105.063.112.072.117.136.004.038-.01.146-.029.243-.02.094-.036.194-.036.222.002.074.07.195.143.253.064.052.076.054.255.059.164.005.198.001.264-.03.169-.082.212-.234.15-.525-.052-.243-.042-.28.087-.355.137-.08.281-.219.324-.314a.365.365 0 0 0-.175-.48.394.394 0 0 0-.181-.033c-.126 0-.207.03-.355.124l-.085.053-.053-.032c-.219-.13-.259-.145-.391-.143a.396.396 0 0 0-.193.032zm.39-2.195c-.373.036-.475.05-.654.086-.291.06-.68.195-.951.328-.94.46-1.589 1.226-1.787 2.114-.04.176-.045.234-.045.53 0 .294.005.357.043.524.264 1.16 1.332 2.017 2.714 2.173.3.033 1.596.033 1.896 0 1.11-.125 2.064-.727 2.493-1.571.114-.226.169-.372.22-.602.039-.167.044-.23.044-.523 0-.297-.005-.355-.045-.531-.288-1.29-1.539-2.304-3.072-2.497a6.873 6.873 0 0 0-.855-.031zm.645.937a3.283 3.283 0 0 1 1.44.514c.223.148.537.458.671.662.166.251.26.508.303.82.02.143.01.251-.043.482-.08.345-.332.705-.672.957a3.115 3.115 0 0 1-.689.348c-.382.122-.632.144-1.525.138-.582-.006-.686-.01-.853-.042-.57-.107-1.022-.334-1.35-.68-.264-.28-.385-.535-.45-.946-.03-.192.025-.509.137-.776.136-.326.488-.73.836-.963.403-.269.934-.46 1.422-.512.187-.02.586-.02.773-.002zm-5.503-11a1.653 1.653 0 0 0-.683.298C5.617.74 5.173 1.666 4.985 2.819c-.07.436-.119 1.04-.119 1.503 0 .544.064 1.24.155 1.721.02.107.031.202.023.208a8.12 8.12 0 0 1-.187.152 5.324 5.324 0 0 0-.949 1.02 5.49 5.49 0 0 0-.94 2.339 6.625 6.625 0 0 0-.023 1.357c.091.78.325 1.438.727 2.04l.13.195-.037.064c-.269.452-.498 1.105-.605 1.732-.084.496-.095.629-.095 1.294 0 .67.009.803.088 1.266.095.555.288 1.143.503 1.534.071.128.243.393.264.407.007.003-.014.067-.046.141a7.405 7.405 0 0 0-.548 1.873c-.062.417-.071.552-.071.991 0 .56.031.832.148 1.279L3.42 24h1.478l-.05-.091c-.297-.552-.325-1.575-.068-2.597.117-.472.25-.819.498-1.296l.148-.29v-.177c0-.165-.003-.184-.057-.293a.915.915 0 0 0-.194-.25 1.74 1.74 0 0 1-.385-.543c-.424-.92-.506-2.286-.208-3.451.124-.486.329-.918.544-1.154a.787.787 0 0 0 .223-.531c0-.195-.07-.355-.224-.522a3.136 3.136 0 0 1-.817-1.729c-.14-.96.114-2.005.69-2.834.563-.814 1.353-1.336 2.237-1.475.199-.033.57-.028.776.01.226.04.367.028.512-.041.179-.085.268-.19.374-.431.093-.215.165-.333.36-.576.234-.29.46-.489.822-.729.413-.27.884-.467 1.352-.561.17-.035.25-.04.569-.04.319 0 .398.005.569.04a4.07 4.07 0 0 1 1.914.997c.117.109.398.457.488.602.034.057.095.177.132.267.105.241.195.346.374.43.14.068.286.082.503.045.343-.058.607-.053.943.016 1.144.23 2.14 1.173 2.581 2.437.385 1.108.276 2.267-.296 3.153-.097.15-.193.27-.333.419-.301.322-.301.722-.001 1.053.493.539.801 1.866.708 3.036-.062.772-.26 1.463-.533 1.854a2.096 2.096 0 0 1-.224.258.916.916 0 0 0-.194.25c-.054.109-.057.128-.057.293v.178l.148.29c.248.476.38.823.498 1.295.253 1.008.231 2.01-.059 2.581a.845.845 0 0 0-.044.098c0 .006.329.009.732.009h.73l.02-.074.036-.134c.019-.076.057-.3.088-.516.029-.217.029-1.016 0-1.258-.11-.875-.295-1.57-.597-2.226-.032-.074-.053-.138-.046-.141.008-.005.057-.074.108-.152.376-.569.607-1.284.724-2.228.031-.26.031-1.378 0-1.628-.083-.645-.182-1.082-.348-1.525a6.083 6.083 0 0 0-.329-.7l-.038-.064.131-.194c.402-.604.636-1.262.727-2.04a6.625 6.625 0 0 0-.024-1.358 5.512 5.512 0 0 0-.939-2.339 5.325 5.325 0 0 0-.95-1.02 8.097 8.097 0 0 1-.186-.152.692.692 0 0 1 .023-.208c.208-1.087.201-2.443-.017-3.503-.19-.924-.535-1.658-.98-2.082-.354-.338-.716-.482-1.15-.455-.996.059-1.8 1.205-2.116 3.01a6.805 6.805 0 0 0-.097.726c0 .036-.007.066-.015.066a.96.96 0 0 1-.149-.078A4.857 4.857 0 0 0 12 3.03c-.832 0-1.687.243-2.456.698a.958.958 0 0 1-.148.078c-.008 0-.015-.03-.015-.066a6.71 6.71 0 0 0-.097-.725C8.997 1.392 8.337.319 7.46.048a2.096 2.096 0 0 0-.585-.041Zm.293 1.402c.248.197.523.759.682 1.388.03.113.06.244.069.292.007.047.026.152.041.233.067.365.098.76.102 1.24l.002.475-.12.175-.118.178h-.278c-.324 0-.646.041-.954.124l-.238.06c-.033.007-.038-.003-.057-.144a8.438 8.438 0 0 1 .016-2.323c.124-.788.413-1.501.696-1.711.067-.05.079-.049.157.013zm9.825-.012c.17.126.358.46.498.888.28.854.36 2.028.212 3.145-.019.14-.024.151-.057.144l-.238-.06a3.693 3.693 0 0 0-.954-.124h-.278l-.119-.178-.119-.175.002-.474c.004-.669.066-1.19.214-1.772.157-.623.434-1.185.68-1.382.078-.062.09-.063.159-.012z\"/>"],
    keycloak: ["Keycloak","0 0 24 24","<path fill=\"#4D4D4D\" d=\"m18.742 1.182-12.493.002C4.155 4.784 2.079 8.393 0 12.002c2.071 3.612 4.162 7.214 6.252 10.816l12.49-.004 3.089-5.404h2.158v-.002H24L23.996 6.59h-2.168zM8.327 4.792h2.081l1.04 1.8-3.12 5.413 3.117 5.403-1.035 1.81H8.327a2047.566 2047.566 0 0 0-4.168-7.204C5.547 9.606 6.937 7.2 8.327 4.792Zm6.241 0 2.086.003c1.393 2.405 2.78 4.813 4.166 7.222l-4.167 7.2h-2.08c-.382-.562-1.038-1.808-1.038-1.808l3.123-5.405-3.124-5.413z\"/>"],
    dapr: ["Dapr","0 0 24 24","<path fill=\"#0D2192\" d=\"M7.6175 7.658h10.5093a.2456.2456 0 0 1 .2461.2461v.656a.2456.2456 0 0 1-.2461.2462H7.6175a.2456.2456 0 0 1-.2461-.2462v-.656a.2456.2456 0 0 1 .2461-.2462zm2.0329-4.476h6.533a.132.132 0 0 1 .1323.1324v4.5199a.132.132 0 0 1-.1323.1323h-6.533a.132.132 0 0 1-.1324-.1323v-4.52a.132.132 0 0 1 .1324-.1323zm5.8312 16.9-1.0503.736-1.0502-.736.1544-4.2073h1.7917zm-9.6058-4.244H4.0963v-.5588c-.17.2134-.3418.369-.5155.4666-.3038.17-.6492.255-1.0362.255-.6258 0-1.1828-.2152-1.671-.6457C.2911 14.8415 0 14.1614 0 13.315c0-.861.2984-1.5482.8952-2.0619.4738-.4088 1.0182-.6131 1.6331-.6131.358 0 .6945.076 1.0091.2279.1809.0868.3672.2297.5589.4286V7.6881h1.7795Zm-1.7253-2.5177c0-.3183-.1121-.5887-.3364-.8112-.2242-.2224-.4955-.3337-.8138-.3337-.3545 0-.6456.1339-.8735.4016-.1845.217-.2767.4648-.2767.7433 0 .2786.0922.5264.2767.7434.2243.2677.5154.4016.8735.4016.322 0 .5941-.1104.8166-.331.2224-.2207.3336-.492.3336-.814Zm8.3997 2.5178h-1.7796v-.559c-.17.2135-.3418.369-.5154.4667-.3038.17-.6492.255-1.0363.255-.6257 0-1.1827-.2152-1.671-.6457-.5824-.5136-.8735-1.1937-.8735-2.0402 0-.861.2984-1.5482.8952-2.0619.4738-.4088 1.0182-.6131 1.633-.6131.3581 0 .6945.076 1.0092.2279.1809.0868.3671.2297.5588.4286v-.4938h1.7796zm-1.7253-2.5178c0-.3183-.1121-.5887-.3364-.8112-.2242-.2224-.4955-.3337-.8138-.3337-.3545 0-.6457.1339-.8735.4016-.1845.217-.2767.4648-.2767.7433 0 .2786.0922.5264.2767.7434.2242.2677.5154.4016.8735.4016.3219 0 .594-.1104.8165-.331.2225-.2207.3337-.492.3337-.814zm8.6004.0054c0 .861-.2984 1.5483-.8952 2.062-.4738.4087-1.0182.6131-1.633.6131-.3582 0-.6945-.076-1.0092-.2279-.1809-.0868-.3672-.2297-.5589-.4286v3.0114h-1.7795v-7.553h1.7795v.5588c.1592-.2098.331-.3654.5155-.4666.3038-.17.6492-.255 1.0362-.255.6258 0 1.1828.2152 1.6711.6456.5823.5137.8735 1.1938.8735 2.0402zm-1.85-.0054c0-.2857-.0905-.5335-.2714-.7433-.2278-.2677-.5208-.4016-.8789-.4016-.322 0-.594.1104-.8165.331-.2225.2207-.3337.492-.3337.814 0 .3183.1121.5887.3364.8111.2242.2225.4955.3338.8138.3338.358 0 .6493-.1339.8735-.4016.1845-.217.2767-.4648.2767-.7434zM24 12.4467c-.2496-.1193-.5028-.179-.7596-.179-.586 0-.9657.2387-1.1393.7162-.0651.1737-.0977.407-.0977.7v2.1542h-1.7796v-5.0355h1.7796v.8248c.188-.293.3906-.5046.6077-.6348.293-.1737.6402-.2605 1.0417-.2605a4.51 4.51 0 0 1 .3472.0163z\"/>"],
    minio: ["MinIO","0 0 24 24","<path fill=\"#C72E49\" d=\"M13.2072.006c-.6216-.0478-1.2.1943-1.6211.582a2.15 2.15 0 0 0-.0938 3.0352l3.4082 3.5507a3.042 3.042 0 0 1-.664 4.6875l-.463.2383V7.2853a15.4198 15.4198 0 0 0-8.0174 10.4862v.0176l6.5487-3.3281v7.621L13.7794 24V13.6817l.8965-.4629a4.4432 4.4432 0 0 0 1.2207-7.0292l-3.371-3.5254a.7489.7489 0 0 1 .037-1.0547.7522.7522 0 0 1 1.0567.0371l.4668.4863-.006.0059 4.0704 4.2441a.0566.0566 0 0 0 .082 0 .06.06 0 0 0 0-.0703l-3.1406-5.1425-.1484.1425.1484-.1445C14.4945.3926 13.8287.0538 13.2072.006Zm-.9024 9.8652v2.9941l-4.1523 2.1484a13.9787 13.9787 0 0 1 2.7676-3.9277 14.1784 14.1784 0 0 1 1.3847-1.2148z\"/>"],
    docker: ["Docker","0 0 24 24","<path fill=\"#6172FF\" d=\"M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z\"/>"],
    podman: ["Podman","0 0 24 24","<path fill=\"#892CA0\" d=\"M17.2.275L6.75.308a.259.259 0 0 0-.203.098L.056 8.602a.259.259 0 0 0-.05.219l2.356 10.194a.26.26 0 0 0 .14.174l9.43 4.511a.258.258 0 0 0 .224-.002l9.401-4.566a.259.259 0 0 0 .141-.175L23.993 8.75a.258.258 0 0 0-.051-.22L17.403.374A.259.259 0 0 0 17.2.275zm-.123.517l6.385 7.966-2.242 9.964-9.177 4.457-9.205-4.402L.54 8.827 6.875.824zM11.46 2.857c-.933 0-1.84.1-2.426.332h-.002c-1.554.569-2.725 2.105-3.074 3.952v.004c-.309 1.463-.392 2.703-.556 3.824-.07.481-.159.94-.283 1.387-.628.497-1.079 1.263-1.244 2.138v.004c-.116.547-.181 1.04-.237 1.5h-.644v.518h8.891c-.061.464-.122.996-.181 1.42H7.596v.517h7.939c-.242-.078-.486-.218-.756-.502h-.697l-.85.488-.232-.396.162-.092h-1.069c.113-.776.17-1.601.373-2.564v-.004c.22-1.164.96-2.112 1.895-2.453l.004-.002h.002c.318-.127.928-.205 1.543-.205.613 0 1.244.075 1.622.207.935.341 1.676 1.29 1.895 2.453v.004c.204.963.26 1.788.373 2.564h-.742l.162.092-.233.396-.85-.488h-.75c-.219.25-.474.412-.747.502h4.392v-.518h-.842c-.103-.743-.181-1.67-.382-2.623v-.002a4.14 4.14 0 0 0-.264-.863h1.863v-.517h-2.13a3.488 3.488 0 0 0-.8-.906h1.8v-.518H17.95a8.862 8.862 0 0 1-.193-.775h1.484v-.518h-1.576c-.013-.081-.027-.161-.039-.244-.164-1.12-.246-2.36-.555-3.824v-.004c-.348-1.848-1.52-3.383-3.075-3.952l-.002-.002h-.002c-.65-.227-1.596-.33-2.531-.33zm0 .386c.904 0 1.833.11 2.404.309h.002c1.4.514 2.5 1.934 2.826 3.666v.003c.303 1.436.385 2.66.552 3.805.076.515.173 1.013.315 1.505-.449-.135-1.05-.197-1.648-.197-.12 0-.236.003-.352.008l-1.863-1.865a2.17 2.17 0 0 0 .11-.246l2.13 1.23.13-.224-2.185-1.262c.016-.069.027-.14.036-.21l2.302.616.068-.248-2.354-.63c-.02-1.153-1.008-2.078-2.208-2.078-1.205 0-2.196.931-2.206 2.091l-2.303.617.066.25 2.252-.605c.01.076.024.151.041.224L7.436 11.24l.129.222 2.087-1.207c.034.089.074.176.12.258l-1.266 1.266a6.959 6.959 0 0 0-1.045-.075c-.603 0-1.186.064-1.578.22a2.668 2.668 0 0 0-.285.124c.076-.335.137-.675.187-1.021.168-1.144.248-2.37.551-3.805l.002-.001v-.002c.326-1.733 1.426-3.153 2.828-3.666h.002l.004-.002c.488-.194 1.381-.307 2.287-.307zM8.473 5.194a1.295 1.295 0 0 0-.965.502l-.117.153.306.236.12-.152a.923.923 0 0 1 .673-.352.92.92 0 0 1 .67.262l.139.134.271-.275-.136-.137a1.293 1.293 0 0 0-.961-.37zm6.39 0a1.289 1.289 0 0 0-.96.371l-.138.137.274.275.136-.134a.923.923 0 0 1 .672-.262.923.923 0 0 1 .674.352l.119.152.307-.236-.12-.153c-.23-.3-.587-.486-.964-.502zM8.53 6.708c-.642 0-1.164.538-1.164 1.19 0 .65.522 1.187 1.164 1.187.643 0 1.164-.536 1.164-1.188 0-.651-.521-1.19-1.164-1.19zm6.273 0c-.643 0-1.162.538-1.162 1.19 0 .65.52 1.187 1.162 1.187.643 0 1.164-.536 1.164-1.188 0-.651-.521-1.19-1.164-1.19zm-6.273.387c.428 0 .776.355.776.802 0 .447-.348.8-.776.8a.785.785 0 0 1-.775-.8c0-.035.002-.07.006-.103.07.191.248.318.445.318a.487.487 0 0 0 .477-.496.49.49 0 0 0-.383-.486.759.759 0 0 1 .23-.035zm6.273 0c.428 0 .777.355.777.802 0 .447-.349.8-.777.8a.785.785 0 0 1-.77-.9c.072.19.248.315.444.315a.486.486 0 0 0 .479-.496.491.491 0 0 0-.383-.484.755.755 0 0 1 .23-.037zm-3.08.716c1.012 0 1.819.775 1.819 1.723 0 .947-.807 1.722-1.819 1.722s-1.82-.775-1.82-1.722c0-.948.808-1.723 1.82-1.723zm-.002.528c-.142 0-.258.043-.355.076a.804.804 0 0 1-.232.054c-.107 0-.2.047-.268.127a.568.568 0 0 0-.104.207c-.04.134-.062.268-.08.315a.276.276 0 0 0 .032.25c.033.056.071.1.117.146.09.092.206.183.322.268.12.088.237.166.326.224l-.008.09c-.043.036-.14.102-.324.178a.533.533 0 0 1-.299.025.43.43 0 0 1-.236-.172c.015-.138.044-.293.068-.449l-.376-.095c-.05.238-.067.43-.094.64l.037.059c.143.224.318.344.506.392a.908.908 0 0 0 .52-.033 1.57 1.57 0 0 0 .444-.242c.088.067.244.174.446.242a.908.908 0 0 0 .52.033.868.868 0 0 0 .507-.392l.037-.059a6.292 6.292 0 0 0-.096-.637l-.377.092c.032.148.051.32.07.451a.434.434 0 0 1-.237.17.533.533 0 0 1-.3-.025c-.178-.068-.272-.14-.325-.178l-.006-.084c.09-.058.209-.137.336-.23.115-.085.231-.176.322-.268a.72.72 0 0 0 .117-.146.273.273 0 0 0 .031-.25c-.018-.047-.039-.181-.08-.315a.564.564 0 0 0-.103-.207.343.343 0 0 0-.268-.127.815.815 0 0 1-.234-.054c-.097-.033-.212-.076-.354-.076zm.002.386c.057 0 .134.024.23.057.09.03.208.07.337.076.04.102.06.237.09.338a.361.361 0 0 1-.041.045 2.66 2.66 0 0 1-.276.228c-.165.122-.271.188-.342.233a5.287 5.287 0 0 1-.34-.233 2.557 2.557 0 0 1-.275-.228.34.34 0 0 1-.04-.047c.035-.119.046-.234.089-.34.08.012.246-.042.336-.072a.837.837 0 0 1 .232-.057zm-3.234.61a.635.635 0 0 0-.611.517l1.084-.289a.614.614 0 0 0-.473-.228zm6.336 0a.61.61 0 0 0-.436.187c.352.096.69.184 1.033.275a.632.632 0 0 0-.597-.462zm-.623.607c-.007.035-.002.07-.002.103l.921.532a.648.648 0 0 0 .276-.313l-1.195-.322zm-5.086.05l-1.18.315c.078.15.207.264.362.316l.797-.46c.018-.059.015-.12.021-.17zm4.441.714l1.656 1.658a4.19 4.19 0 0 0-.826.146l-.95-1.647a2.51 2.51 0 0 0 .12-.157zm-3.646.03c.04.055.083.118.129.169l-.658 1.134a2.656 2.656 0 0 0-.276-.119l-.002-.002a3.3 3.3 0 0 0-.292-.082zm3.338.317l.892 1.547c-.623.251-1.149.725-1.523 1.33h-1.652c-.262-.75-.741-1.38-1.358-1.764l.623-1.082c.394.347.919.559 1.492.559a2.25 2.25 0 0 0 1.526-.59zM7.46 12.09c.574 0 1.167.073 1.518.195.867.319 1.555 1.203 1.76 2.285l.001.002v.002c.109.513.173.98.227 1.424H9.86a.386.386 0 0 0-.494 0H9.11a1.351 1.351 0 0 0-.078-.418.799.799 0 0 0 .569.238c.45 0 .814-.375.814-.828a.824.824 0 0 0-.814-.828.822.822 0 0 0-.791 1.016 1.495 1.495 0 0 0-1.18-.559c-.798 0-1.46.611-1.48 1.38h-.342a.386.386 0 0 0-.494 0H4.028c.054-.445.116-.912.224-1.425l.002-.002v-.002c.205-1.084.894-1.97 1.764-2.287h.002l.004-.002c.295-.117.863-.191 1.437-.19zm-1.91 1.105a.898.898 0 0 0-.67.348l-.119.154.307.237.119-.155a.525.525 0 0 1 .379-.197.52.52 0 0 1 .377.147l.138.136.272-.275-.137-.137a.895.895 0 0 0-.666-.258zm4.094 0a.9.9 0 0 0-.668.258l-.137.137.273.275.137-.136a.522.522 0 0 1 .377-.147.525.525 0 0 1 .379.197l.119.155.307-.237-.12-.154a.894.894 0 0 0-.667-.348zm4.222.735a.947.947 0 0 0-.707.365l-.117.154.306.237.12-.155a.568.568 0 0 1 .413-.213.571.571 0 0 1 .414.159l.14.136.27-.275-.138-.137a.942.942 0 0 0-.701-.271zm4.374 0a.942.942 0 0 0-.7.271l-.14.137.272.275.139-.136a.571.571 0 0 1 .414-.159.568.568 0 0 1 .414.213l.119.155.306-.237-.117-.154a.947.947 0 0 0-.707-.365zm-12.65.232a.824.824 0 0 0-.815.828c0 .453.365.828.814.828.45 0 .815-.375.815-.828a.824.824 0 0 0-.815-.828zm5.518.285h1.242a4.137 4.137 0 0 0-.263.864v.002c-.05.237-.092.464-.127.685h-.602a16.77 16.77 0 0 0-.236-1.5l-.002-.002c-.003-.016-.009-.032-.012-.049zm-5.519.102a.43.43 0 0 1 .426.441.43.43 0 0 1-.426.442c-.22 0-.4-.171-.422-.397a.298.298 0 0 0 .215.092.31.31 0 0 0 .305-.316.317.317 0 0 0-.129-.258c.01-.001.02-.004.031-.004zm4.014 0c.235 0 .427.193.427.441a.433.433 0 0 1-.427.442.427.427 0 0 1-.422-.405.3.3 0 0 0 .256.145.31.31 0 0 0 .304-.317.314.314 0 0 0-.207-.298c.023-.004.045-.008.069-.008zm4.304.414a.865.865 0 0 0-.856.87c0 .478.382.874.856.874a.868.868 0 0 0 .857-.873.867.867 0 0 0-.857-.871zm4.292 0a.867.867 0 0 0-.814 1.14 1.597 1.597 0 0 0-1.295-.652c-.846 0-1.546.65-1.568 1.463l-1.525.408.066.248 1.477-.394c.004.028.009.06.015.087l-1.418.817.131.222 1.367-.789c.235.552.801.94 1.455.94.66 0 1.233-.397 1.463-.957l1.398.806.13-.222-1.45-.836c.005-.025.008-.053.012-.078l1.511.404.067-.248-1.563-.418a1.438 1.438 0 0 0-.107-.5c.157.186.39.303.648.303a.867.867 0 0 0 .856-.873.865.865 0 0 0-.856-.871zm-10.567.043c.598 0 1.071.444 1.092.992h-.41c.007-.01.016-.02.023-.033a.24.24 0 0 0 .025-.22c-.005-.016-.021-.102-.05-.196a.416.416 0 0 0-.078-.156.282.282 0 0 0-.225-.108.499.499 0 0 1-.129-.031c-.062-.021-.142-.05-.248-.05-.106 0-.188.029-.25.05a.49.49 0 0 1-.127.031.29.29 0 0 0-.225.108.424.424 0 0 0-.08.156c-.029.094-.043.18-.048.195a.242.242 0 0 0 .023.22c.008.014.017.023.025.034h-.41c.02-.548.494-.992 1.092-.992zm6.275.344c.259 0 .47.211.47.484a.477.477 0 0 1-.47.486.472.472 0 0 1-.467-.453.322.322 0 0 0 .246.115c.18 0 .326-.15.326-.338a.34.34 0 0 0-.156-.289c.017-.002.033-.005.05-.005zm4.292 0c.26 0 .469.211.469.484 0 .272-.21.486-.469.486a.477.477 0 0 1-.47-.486c0-.016.002-.031.004-.047a.33.33 0 0 0 .312.24c.18 0 .326-.15.326-.338a.338.338 0 0 0-.256-.332.475.475 0 0 1 .084-.007zm-10.567.24c.021 0 .063.01.125.031.086.03.117.039.186.049.012.041.022.088.033.129a1.475 1.475 0 0 1-.168.138c-.038.028-.064.045-.088.061h-.176c-.024-.016-.052-.033-.09-.06a1.602 1.602 0 0 1-.168-.14l.034-.128c.107-.014.146-.04.185-.049a.504.504 0 0 1 .127-.031zm8.458.25c.661 0 1.184.502 1.184 1.113 0 .156-.035.304-.096.44l-.002-.024-.022-.156a2.443 2.443 0 0 0-.04-.24l-.377.093.044.274a.24.24 0 0 1-.115.074.299.299 0 0 1-.168-.014c-.087-.03-.132-.063-.18-.094.057-.037.13-.084.198-.134.08-.06.16-.123.226-.19a.542.542 0 0 0 .092-.111.245.245 0 0 0 .026-.225c-.008-.019-.022-.112-.053-.21a.444.444 0 0 0-.084-.163.286.286 0 0 0-.23-.107.566.566 0 0 1-.14-.037c-.065-.022-.152-.055-.263-.055-.11 0-.195.032-.262.055a.575.575 0 0 1-.14.037.294.294 0 0 0-.23.107.436.436 0 0 0-.083.162c-.03.1-.045.192-.052.211a.246.246 0 0 0 .025.225.534.534 0 0 0 .09.111c.066.067.146.13.226.19.068.05.138.095.194.132a.57.57 0 0 1-.18.096.305.305 0 0 1-.17.014.237.237 0 0 1-.111-.076c.008-.09.026-.177.04-.272l-.376-.094c-.032.146-.045.286-.063.409a1.052 1.052 0 0 1-.09-.428c0-.611.521-1.113 1.182-1.113zm0 .623c.026 0 .074.01.14.033.066.025.169.052.206.055l.035.156c-.04.04-.112.1-.184.152-.095.07-.14.095-.197.131-.056-.036-.1-.061-.195-.13a1.236 1.236 0 0 1-.184-.157l.035-.152a1.04 1.04 0 0 0 .206-.055.523.523 0 0 1 .138-.033zm-2.22.353a.43.43 0 0 0-.385.272l.656-.176a.416.416 0 0 0-.271-.096zm4.333 0a.414.414 0 0 0-.22.07l.603.16a.426.426 0 0 0-.383-.23zm-4.054.567l-.607.162a.436.436 0 0 0 .125.113zm3.925.002l.407.234a.443.443 0 0 0 .087-.102zm-1.986.234c.067.047.165.108.285.148a.68.68 0 0 0 .389.024.57.57 0 0 0 .232-.121 1.201 1.201 0 0 1-.904.394c-.356 0-.67-.145-.885-.375a.58.58 0 0 0 .207.102c.144.036.28.014.391-.024.12-.04.218-.1.285-.148zm-9.524 1.61v.517h6.214v-.518zm3.619 1.292v.517H15.3v-.517z\"/>"],
    kubernetes: ["Kubernetes","0 0 24 24","<path fill=\"#326CE5\" d=\"M10.204 14.35l.007.01-.999 2.413a5.171 5.171 0 0 1-2.075-2.597l2.578-.437.004.005a.44.44 0 0 1 .484.606zm-.833-2.129a.44.44 0 0 0 .173-.756l.002-.011L7.585 9.7a5.143 5.143 0 0 0-.73 3.255l2.514-.725.002-.009zm1.145-1.98a.44.44 0 0 0 .699-.337l.01-.005.15-2.62a5.144 5.144 0 0 0-3.01 1.442l2.147 1.523.004-.002zm.76 2.75l.723.349.722-.347.18-.78-.5-.623h-.804l-.5.623.179.779zm1.5-3.095a.44.44 0 0 0 .7.336l.008.003 2.134-1.513a5.188 5.188 0 0 0-2.992-1.442l.148 2.615.002.001zm10.876 5.97l-5.773 7.181a1.6 1.6 0 0 1-1.248.594l-9.261.003a1.6 1.6 0 0 1-1.247-.596l-5.776-7.18a1.583 1.583 0 0 1-.307-1.34L2.1 5.573c.108-.47.425-.864.863-1.073L11.305.513a1.606 1.606 0 0 1 1.385 0l8.345 3.985c.438.209.755.604.863 1.073l2.062 8.955c.108.47-.005.963-.308 1.34zm-3.289-2.057c-.042-.01-.103-.026-.145-.034-.174-.033-.315-.025-.479-.038-.35-.037-.638-.067-.895-.148-.105-.04-.18-.165-.216-.216l-.201-.059a6.45 6.45 0 0 0-.105-2.332 6.465 6.465 0 0 0-.936-2.163c.052-.047.15-.133.177-.159.008-.09.001-.183.094-.282.197-.185.444-.338.743-.522.142-.084.273-.137.415-.242.032-.024.076-.062.11-.089.24-.191.295-.52.123-.736-.172-.216-.506-.236-.745-.045-.034.027-.08.062-.111.088-.134.116-.217.23-.33.35-.246.25-.45.458-.673.609-.097.056-.239.037-.303.033l-.19.135a6.545 6.545 0 0 0-4.146-2.003l-.012-.223c-.065-.062-.143-.115-.163-.25-.022-.268.015-.557.057-.905.023-.163.061-.298.068-.475.001-.04-.001-.099-.001-.142 0-.306-.224-.555-.5-.555-.275 0-.499.249-.499.555l.001.014c0 .041-.002.092 0 .128.006.177.044.312.067.475.042.348.078.637.056.906a.545.545 0 0 1-.162.258l-.012.211a6.424 6.424 0 0 0-4.166 2.003 8.373 8.373 0 0 1-.18-.128c-.09.012-.18.04-.297-.029-.223-.15-.427-.358-.673-.608-.113-.12-.195-.234-.329-.349-.03-.026-.077-.062-.111-.088a.594.594 0 0 0-.348-.132.481.481 0 0 0-.398.176c-.172.216-.117.546.123.737l.007.005.104.083c.142.105.272.159.414.242.299.185.546.338.743.522.076.082.09.226.1.288l.16.143a6.462 6.462 0 0 0-1.02 4.506l-.208.06c-.055.072-.133.184-.215.217-.257.081-.546.11-.895.147-.164.014-.305.006-.48.039-.037.007-.09.02-.133.03l-.004.002-.007.002c-.295.071-.484.342-.423.608.061.267.349.429.645.365l.007-.001.01-.003.129-.029c.17-.046.294-.113.448-.172.33-.118.604-.217.87-.256.112-.009.23.069.288.101l.217-.037a6.5 6.5 0 0 0 2.88 3.596l-.09.218c.033.084.069.199.044.282-.097.252-.263.517-.452.813-.091.136-.185.242-.268.399-.02.037-.045.095-.064.134-.128.275-.034.591.213.71.248.12.556-.007.69-.282v-.002c.02-.039.046-.09.062-.127.07-.162.094-.301.144-.458.132-.332.205-.68.387-.897.05-.06.13-.082.215-.105l.113-.205a6.453 6.453 0 0 0 4.609.012l.106.192c.086.028.18.042.256.155.136.232.229.507.342.84.05.156.074.295.145.457.016.037.043.09.062.129.133.276.442.402.69.282.247-.118.341-.435.213-.71-.02-.039-.045-.096-.065-.134-.083-.156-.177-.261-.268-.398-.19-.296-.346-.541-.443-.793-.04-.13.007-.21.038-.294-.018-.022-.059-.144-.083-.202a6.499 6.499 0 0 0 2.88-3.622c.064.01.176.03.213.038.075-.05.144-.114.28-.104.266.039.54.138.87.256.154.06.277.128.448.173.036.01.088.019.13.028l.009.003.007.001c.297.064.584-.098.645-.365.06-.266-.128-.537-.423-.608zM16.4 9.701l-1.95 1.746v.005a.44.44 0 0 0 .173.757l.003.01 2.526.728a5.199 5.199 0 0 0-.108-1.674A5.208 5.208 0 0 0 16.4 9.7zm-4.013 5.325a.437.437 0 0 0-.404-.232.44.44 0 0 0-.372.233h-.002l-1.268 2.292a5.164 5.164 0 0 0 3.326.003l-1.27-2.296h-.01zm1.888-1.293a.44.44 0 0 0-.27.036.44.44 0 0 0-.214.572l-.003.004 1.01 2.438a5.15 5.15 0 0 0 2.081-2.615l-2.6-.44-.004.005z\"/>"],
    python: ["Python","0 0 24 24","<path fill=\"#3776AB\" d=\"M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088\"/>"],
    nodedotjs: ["Node.js","0 0 24 24","<path fill=\"#5FA04E\" d=\"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z\"/>"],
    vite: ["Vite","0 0 24 24","<path fill=\"#9135FF\" d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"/>"],
    go: ["Go","0 0 24 24","<path fill=\"#00ADD8\" d=\"M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z\"/>"],
    dotnet: [".NET","0 0 24 24","<path fill=\"#512BD4\" d=\"M24 8.77h-2.468v7.565h-1.425V8.77h-2.462V7.53H24zm-6.852 7.565h-4.821V7.53h4.63v1.24h-3.205v2.494h2.953v1.234h-2.953v2.604h3.396zm-6.708 0H8.882L4.78 9.863a2.896 2.896 0 0 1-.258-.51h-.036c.032.189.048.592.048 1.21v5.772H3.157V7.53h1.659l3.965 6.32c.167.261.275.442.323.54h.024c-.04-.233-.06-.629-.06-1.185V7.529h1.372zm-8.703-.693a.868.829 0 0 1-.869.829.868.829 0 0 1-.868-.83.868.829 0 0 1 .868-.828.868.829 0 0 1 .869.829Z\"/>"],
    rust: ["Rust","0 0 24 24","<path fill=\"#000000\" d=\"M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z\"/>"],
    nuxt: ["Nuxt","0 0 24 24","<path fill=\"#00DC82\" d=\"M13.4642 19.8295h8.9218c.2834 0 .5618-.0723.8072-.2098a1.5899 1.5899 0 0 0 .5908-.5732 1.5293 1.5293 0 0 0 .216-.783 1.529 1.529 0 0 0-.2167-.7828L17.7916 7.4142a1.5904 1.5904 0 0 0-.5907-.573 1.6524 1.6524 0 0 0-.807-.2099c-.2833 0-.5616.0724-.807.2098a1.5904 1.5904 0 0 0-.5907.5731L13.4642 9.99l-2.9954-5.0366a1.5913 1.5913 0 0 0-.591-.573 1.6533 1.6533 0 0 0-.8071-.2098c-.2834 0-.5617.0723-.8072.2097a1.5913 1.5913 0 0 0-.591.573L.2168 17.4808A1.5292 1.5292 0 0 0 0 18.2635c-.0001.2749.0744.545.216.783a1.59 1.59 0 0 0 .5908.5732c.2454.1375.5238.2098.8072.2098h5.6003c2.219 0 3.8554-.9454 4.9813-2.7899l2.7337-4.5922L16.3935 9.99l4.3944 7.382h-5.8586ZM7.123 17.3694l-3.9083-.0009 5.8586-9.8421 2.9232 4.921-1.9572 3.2892c-.7478 1.1967-1.5972 1.6328-2.9163 1.6328z\"/>"],
    openai: ["OpenAI","0 0 24 24","<path fill=\"#0d1117\" d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"/>"],
    oracle: ["Oracle","0 0 512 67","<path fill=\"#ea1b22\" d=\"M221.034 43.303h33.832l-17.889-28.781l-32.833 52.037h-14.942l39.935-62.508c1.736-2.525 4.63-4.051 7.84-4.051c3.104 0 5.998 1.473 7.682 3.946l40.093 62.613H269.81l-7.05-11.628h-34.253zM376.251 54.93V.631h-12.68v59.614c0 1.631.631 3.21 1.841 4.42s2.841 1.894 4.63 1.894h57.825l7.472-11.628zm-209.78-9.734c12.313 0 22.31-9.944 22.31-22.256c0-12.313-9.997-22.31-22.31-22.31h-55.473v65.93h12.676v-54.3h41.956c5.893 0 10.628 4.789 10.628 10.682c0 5.892-4.735 10.68-10.628 10.68l-35.747-.052l37.851 32.99h18.416l-25.466-21.362zM32.97 66.559C14.77 66.56 0 51.827 0 33.622C0 15.416 14.77.632 32.97.632h38.32c18.204 0 32.963 14.784 32.963 32.99c0 18.205-14.759 32.937-32.964 32.937zm37.468-11.628c11.791 0 21.341-9.524 21.341-21.31S82.228 12.26 70.437 12.26h-36.62c-11.787 0-21.342 9.576-21.342 21.362S22.03 54.93 33.816 54.93zm240.78 11.628c-18.204 0-32.99-14.732-32.99-32.937c0-18.206 14.786-32.99 32.99-32.99h45.514l-7.42 11.628H312.06c-11.786 0-21.362 9.576-21.362 21.362s9.576 21.309 21.362 21.309h45.723l-7.472 11.628zm155.06-11.628c-9.734 0-17.995-6.524-20.52-15.522h54.194l7.471-11.628h-61.665c2.525-8.945 10.786-15.521 20.52-15.521h37.2L511 .63h-45.565c-18.205 0-32.99 14.785-32.99 32.99s14.785 32.938 32.99 32.938h39.094L512 54.931z\"/>"],
    aws: ["AWS","0 0 128 128","<path fill=\"#252f3e\" d=\"M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Zm0 0\"/> <path fill=\"#f90\" d=\"M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z\"/>"],
    typescript: ["TypeScript","0 0 128 128","<path fill=\"#fff\" d=\"M22.67 47h99.67v73.67H22.67z\"/><path fill=\"#007acc\" d=\"M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.690 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.870-3.53c-3.79-.26-6.23 1.730-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.150-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.870a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z\"/>"],
    javascript: ["JavaScript","0 0 128 128","<path fill=\"#F0DB4F\" d=\"M1.408 1.408h125.184v125.185H1.408z\"/><path fill=\"#323330\" d=\"M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.830-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z\"/>"],
    csharp: ["C#","0 0 72 72","<path d=\"M8 24.4518V47.5458C8 50.4038 9.524 53.0458 12 54.4738L32 66.0218C34.476 67.4518 37.524 67.4518 40 66.0218L60 54.4738C62.476 53.0438 64 50.4038 64 47.5458V24.4518C64 21.5938 62.476 18.9518 60 17.5238L40 5.97777C37.524 4.54777 34.476 4.54777 32 5.97777L12 17.5238C9.524 18.9538 8 21.5938 8 24.4518Z\" fill=\"url(#asp-cs-grad)\"/><path d=\"M22 32V40C22 40.53 22.21 41.04 22.586 41.414C22.962 41.79 23.47 42 24 42C24.53 42 25.04 41.79 25.414 41.414C25.79 41.038 26 40.53 26 40C26 39.47 26.21 38.96 26.586 38.586C26.962 38.21 27.47 38 28 38C28.53 38 29.04 38.21 29.414 38.586C29.79 38.962 30 39.47 30 40C30 41.592 29.368 43.118 28.242 44.242C27.116 45.368 25.59 46 24 46C22.41 46 20.882 45.368 19.758 44.242C18.632 43.116 18 41.59 18 40V32C18 30.408 18.632 28.882 19.758 27.758C20.884 26.632 22.41 26 24 26C25.59 26 27.118 26.632 28.242 27.758C29.366 28.884 30 30.41 30 32C30 32.53 29.79 33.04 29.414 33.414C29.038 33.79 28.53 34 28 34C27.47 34 26.96 33.79 26.586 33.414C26.21 33.038 26 32.53 26 32C26 31.47 25.79 30.96 25.414 30.586C25.038 30.21 24.53 30 24 30C23.47 30 22.96 30.21 22.586 30.586C22.21 30.962 22 31.47 22 32ZM54 40C54 40.53 53.79 41.04 53.414 41.414C53.038 41.79 52.53 42 52 42H50V44C50 44.53 49.79 45.04 49.414 45.414C49.038 45.788 48.53 46 48 46C47.47 46 46.96 45.79 46.586 45.414C46.212 45.038 46 44.53 46 44V42H42V44C42 44.53 41.79 45.04 41.414 45.414C41.038 45.788 40.53 46 40 46C39.47 46 38.96 45.79 38.586 45.414C38.21 45.038 38 44.53 38 44V42H36C35.47 42 34.96 41.79 34.586 41.414C34.21 41.038 34 40.53 34 40C34 39.47 34.21 38.96 34.586 38.586C34.962 38.21 35.47 38 36 38H38V34H36C35.47 34 34.96 33.79 34.586 33.414C34.21 33.038 34 32.53 34 32C34 31.47 34.21 30.96 34.586 30.586C34.962 30.21 35.47 30 36 30H38V28C38 27.47 38.21 26.96 38.586 26.586C38.962 26.21 39.47 26 40 26C40.53 26 41.04 26.21 41.414 26.586C41.79 26.962 42 27.47 42 28V30H46V28C46 27.47 46.21 26.96 46.586 26.586C46.962 26.21 47.47 26 48 26C48.53 26 49.04 26.21 49.414 26.586C49.788 26.962 50 27.47 50 28V30H52C52.53 30 53.04 30.21 53.414 30.586C53.788 30.962 54 31.47 54 32C54 32.53 53.79 33.04 53.414 33.414C53.038 33.79 52.53 34 52 34H50V38H52C52.53 38 53.04 38.21 53.414 38.586C53.788 38.962 54 39.47 54 40ZM46 34H42V38H46V34Z\" fill=\"white\"/><defs><linearGradient id=\"asp-cs-grad\" x1=\"13.5\" y1=\"18.5\" x2=\"40.5\" y2=\"65.5\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#927BE5\"/><stop offset=\"1\" stop-color=\"#512BD4\"/></linearGradient></defs>"],
    homebrew: ["Homebrew", "0 0 24 24", "<path fill=\"#FBB040\" d=\"M7.938 0a.214.214 0 0 0-.206.156c-.316 1.104.179 2.15.838 2.935.153.181.313.347.476.501a2.039 2.039 0 0 0-.665.02c-1.184.233-2.193.985-2.74 2.532a3.893 3.893 0 0 0-.2 1.466 1.565 1.565 0 0 0-1.156 1.504 1.59 1.59 0 0 0 1.227 1.541l.026 12.046c0 .195.1.377.264.482a.214.214 0 0 0 .008.005c.537.31 2.047.812 5.21.812 3.238 0 4.7-.678 5.181-1.04a.214.214 0 0 0 .008-.007.571.571 0 0 0 .206-.439c.002-.344.002-1.136.002-1.604a.143.143 0 0 1 .147-.144c.397.006.869.006 1.318.005a1.826 1.826 0 0 0 1.832-1.825v-5.804a1.826 1.826 0 0 0-1.825-1.826H16.56a.14.14 0 0 1-.143-.144V10.6h.007v-.001a1.573 1.573 0 0 0 1.356-1.556c0-.816-.627-1.489-1.424-1.563-.025-1.438-.437-2.126-.736-2.58a.214.214 0 0 0-.005-.007c-.364-.51-1.193-1.282-2.275-1.316-.503-.016-.842.124-1.125.254-.217.1-.42.177-.67.22.002-1.286.945-1.981.945-1.981a.214.214 0 0 0 .05-.298s-.087-.122-.21-.26c-.121-.136-.269-.294-.47-.378a.214.214 0 0 0-.079-.017.214.214 0 0 0-.145.055 4.308 4.308 0 0 0-.875 1.101 3.42 3.42 0 0 0-.133.273 3.497 3.497 0 0 0-.381-.846C9.794.978 9.063.436 8.017.016A.214.214 0 0 0 7.939 0zm.156.524c.85.378 1.43.83 1.79 1.403.274.438.426.962.484 1.584a3.07 3.07 0 0 0-.012.462 6.897 6.897 0 0 1-.168-.052 5.487 5.487 0 0 1-1.29-1.106c-.551-.657-.935-1.46-.804-2.291zM11.8 1.618c.07.054.141.101.212.18.034.039.032.04.058.073-.332.308-1.07 1.144-.952 2.453a.214.214 0 0 0 .222.195c.469-.017.782-.172 1.056-.299.273-.126.508-.228.931-.214.875.027 1.639.715 1.939 1.134.295.449.65 1 .663 2.36a1.66 1.66 0 0 0-.41.142 1.938 1.938 0 0 0-1.77-1.16 1.94 1.94 0 0 0-1.87 1.448 1.783 1.783 0 0 0-1.356-.64c-.484 0-.91.205-1.233.517a1.873 1.873 0 0 0-1.85-1.625c-.649 0-1.218.335-1.552.84a3.1 3.1 0 0 1 .157-.735c.51-1.437 1.355-2.045 2.42-2.254.367-.073.664-.011.99.095.325.106.671.262 1.094.342a.214.214 0 0 0 .252-.245c-.112-.67.073-1.266.336-1.744a3.71 3.71 0 0 1 .663-.863zM7.44 6.611a1.442 1.442 0 0 1 1.363 1.925.214.214 0 0 0 .168.283h.005a.214.214 0 0 0 .238-.146 1.373 1.373 0 0 1 2.613-.01.214.214 0 0 0 .417-.09 1.509 1.509 0 0 1 1.504-1.664c.678 0 1.249.445 1.442 1.056a.214.214 0 0 0 .259.143l.15-.04a.214.214 0 0 0 .051-.02 1.139 1.139 0 0 1 1.702.995 1.14 1.14 0 0 1-.985 1.131.214.214 0 0 0-.001 0 2.215 2.215 0 0 0-.485.126 10.65 10.65 0 0 1-1.176.365.214.214 0 0 0-.162.186 1.276 1.276 0 0 1-.146.478 2.07 2.07 0 0 0-.239 1.111l.001.151a.438.438 0 0 1-.16.36.665.665 0 0 1-.43.14.586.586 0 0 1-.588-.59.803.803 0 0 0-.38-.681.214.214 0 0 0-.002-.002c-.24-.145-.43-.37-.532-.636a.214.214 0 0 0-.207-.138 19.469 19.469 0 0 1-5.37-.6l-.003-.002a9.007 9.007 0 0 0-.838-.194h.003a1.16 1.16 0 0 1-.937-1.134c0-.619.488-1.118 1.101-1.14a.214.214 0 0 0 .204-.176 1.443 1.443 0 0 1 1.42-1.187zm8.549 4.106v.455c0 .314.259.573.572.573h1.329a1.397 1.397 0 0 1 1.397 1.397v5.804a1.396 1.396 0 0 1-1.402 1.396.214.214 0 0 0-.002 0c-.448.002-.918 0-1.31-.005a.573.573 0 0 0-.584.573c0 .468 0 1.262-.002 1.603a.214.214 0 0 0 0 .001c0 .042-.019.08-.05.107-.346.26-1.75.95-4.915.95-3.107 0-4.587-.52-4.99-.752a.143.143 0 0 1-.065-.118l-.025-11.955c.145.033.288.07.431.11a.214.214 0 0 0 .003 0c.115.031.246.064.383.097v10.37c0 .129.069.247.18.31.453.217 1.767.732 4.071.732 2.32 0 3.595-.626 4.022-.884a.357.357 0 0 0 .164-.3l.001-10.21c.267-.075.531-.158.792-.254zm-7.99.894a.493.493 0 0 1 .494.493v8.578a.493.493 0 0 1-.493.493.493.493 0 0 1-.494-.493v-8.578A.493.493 0 0 1 8 11.611zm8.652 1.14a.663.663 0 0 0-.662.662v5.208a.663.663 0 0 0 .662.662h1.14a.663.663 0 0 0 .662-.662v-5.209a.663.663 0 0 0-.662-.662zm0 .428h1.14a.233.233 0 0 1 .233.233v5.21a.233.233 0 0 1-.233.232h-1.14a.233.233 0 0 1-.233-.233v-5.209a.233.233 0 0 1 .233-.233z\"/>"],
    npm: ["npm", "0 0 24 24", "<path fill=\"#CB3837\" d=\"M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z\"/>"],
    gnubash: ["Bash", "0 0 24 24", "<path fill=\"#4EAA25\" d=\"M21.038,4.9l-7.577-4.498C13.009,0.134,12.505,0,12,0c-0.505,0-1.009,0.134-1.462,0.403L2.961,4.9 C2.057,5.437,1.5,6.429,1.5,7.503v8.995c0,1.073,0.557,2.066,1.462,2.603l7.577,4.497C10.991,23.866,11.495,24,12,24 c0.505,0,1.009-0.134,1.461-0.402l7.577-4.497c0.904-0.537,1.462-1.529,1.462-2.603V7.503C22.5,6.429,21.943,5.437,21.038,4.9z M15.17,18.946l0.013,0.646c0.001,0.078-0.05,0.167-0.111,0.198l-0.383,0.22c-0.061,0.031-0.111-0.007-0.112-0.085L14.57,19.29 c-0.328,0.136-0.66,0.169-0.872,0.084c-0.04-0.016-0.057-0.075-0.041-0.142l0.139-0.584c0.011-0.046,0.036-0.092,0.069-0.121 c0.012-0.011,0.024-0.02,0.036-0.026c0.022-0.011,0.043-0.014,0.062-0.006c0.229,0.077,0.521,0.041,0.802-0.101 c0.357-0.181,0.596-0.545,0.592-0.907c-0.003-0.328-0.181-0.465-0.613-0.468c-0.55,0.001-1.064-0.107-1.072-0.917 c-0.007-0.667,0.34-1.361,0.889-1.8l-0.007-0.652c-0.001-0.08,0.048-0.168,0.111-0.2l0.37-0.236 c0.061-0.031,0.111,0.007,0.112,0.087l0.006,0.653c0.273-0.109,0.511-0.138,0.726-0.088c0.047,0.012,0.067,0.076,0.048,0.151 l-0.144,0.578c-0.011,0.044-0.036,0.088-0.065,0.116c-0.012,0.012-0.025,0.021-0.038,0.028c-0.019,0.01-0.038,0.013-0.057,0.009 c-0.098-0.022-0.332-0.073-0.699,0.113c-0.385,0.195-0.52,0.53-0.517,0.778c0.003,0.297,0.155,0.387,0.681,0.396 c0.7,0.012,1.003,0.318,1.01,1.023C16.105,17.747,15.736,18.491,15.17,18.946z M19.143,17.859c0,0.06-0.008,0.116-0.058,0.145 l-1.916,1.164c-0.05,0.029-0.09,0.004-0.09-0.056v-0.494c0-0.06,0.037-0.093,0.087-0.122l1.887-1.129 c0.05-0.029,0.09-0.004,0.09,0.056V17.859z M20.459,6.797l-7.168,4.427c-0.894,0.523-1.553,1.109-1.553,2.187v8.833 c0,0.645,0.26,1.063,0.66,1.184c-0.131,0.023-0.264,0.039-0.398,0.039c-0.42,0-0.833-0.114-1.197-0.33L3.226,18.64 c-0.741-0.44-1.201-1.261-1.201-2.142V7.503c0-0.881,0.46-1.702,1.201-2.142l7.577-4.498c0.363-0.216,0.777-0.33,1.197-0.33 c0.419,0,0.833,0.114,1.197,0.33l7.577,4.498c0.624,0.371,1.046,1.013,1.164,1.732C21.686,6.557,21.12,6.411,20.459,6.797z\"/>"],
    powershell: ["PowerShell", "0 0 24 24", "<path fill=\"#5391FE\" d=\"M23.181 2.974c.568 0 .923.463.792 1.035l-3.659 15.982c-.13.572-.697 1.035-1.265 1.035H.819c-.568 0-.923-.463-.792-1.035L3.686 4.009c.13-.572.697-1.035 1.265-1.035zm-8.375 9.346c.251-.394.227-.905-.09-1.243L9.122 5.125c-.38-.404-1.037-.407-1.466-.003-.429.402-.468 1.056-.088 1.46l4.662 4.96v.11l-7.42 5.374c-.45.327-.533.977-.187 1.453.346.476.991.597 1.44.27l8.229-5.91c.28-.196.438-.365.514-.52zm-2.796 4.399a.928.928 0 00-.934.923c0 .51.418.923.934.923h4.433a.928.928 0 00.934-.923.928.928 0 00-.934-.923z\"/>"],
    nixos: ["Nix", "0 0 24 24", "<path fill=\"#7EBAE4\" d=\"M7.352 1.592l-1.364.002L5.32 2.75l1.557 2.713-3.137-.008-1.32 2.34H14.11l-1.353-2.332-3.192-.006-2.214-3.865zm6.175 0l-2.687.025 5.846 10.127 1.341-2.34-1.59-2.765 2.24-3.85-.683-1.182h-1.336l-1.57 2.705-1.56-2.72zm6.887 4.195l-5.846 10.125 2.696-.008 1.601-2.76 4.453.016.682-1.183-.666-1.157-3.13-.008L21.778 8.1l-1.365-2.313zM9.432 8.086l-2.696.008-1.601 2.76-4.453-.016L0 12.02l.666 1.157 3.13.008-1.575 2.71 1.365 2.315L9.432 8.086zM7.33 12.25l-.006.01-.002-.004-1.342 2.34 1.59 2.765-2.24 3.85.684 1.182H7.35l.004-.006h.001l1.567-2.698 1.558 2.72 2.688-.026-.004-.006h.01L7.33 12.25zm2.55 3.93l1.354 2.332 3.192.006 2.215 3.865 1.363-.002.668-1.156-1.557-2.713 3.137.008 1.32-2.34H9.881Z\"/>"],
    java: ["Java","0 0 128 128","<path fill=\"#0074BD\" d=\"M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z\"/><path fill=\"#EA2D2E\" d=\"M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z\"/><path fill=\"#0074BD\" d=\"M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z\"/><path fill=\"#EA2D2E\" d=\"M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z\"/><path fill=\"#0074BD\" d=\"M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z\"/>"],
  };
  const logoSvg = slug => `<svg viewBox="${LOGOS[slug][1]}" height="50" aria-hidden="true">${LOGOS[slug][2]}</svg>`;

  // Dashboard mock building blocks. Icons are simple stroke glyphs that echo the dashboard's Fluent icons; the mark is
  // the Aspire logo from src/Aspire.Dashboard/Components/Controls/AspireLogo.razor.
  const DB_ICONS = {
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
    overview: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 4v16M10 12h11"/>',
    console: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h7M7 17h9"/>',
    structured: '<rect x="3" y="6" width="15" height="14" rx="2"/><path d="M7 11h7M7 15h5M20 2v5M17.5 4.5h5"/>',
    traces: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h6M10 13h6M8 17h5"/>',
    metrics: '<path d="M3 20h18M6 20v-6M11 20V8M16 20v-9M20 4l-5 4-4-2-5 4"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5M3.5 4v4.5H8M12 8v4l3 2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 17.3v.2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20.5a2 2 0 0 0 4 0"/>',
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.5M4.5 12h.5M4.5 18h.5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    chevr: '<path d="m9 6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    more: '<path d="M5 12h.5M12 12h.5M19 12h.5" stroke-width="3"/>',
    back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  };
  const dbIc = (name, size = 24) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DB_ICONS[name]}</svg>`;
  const dbBrand = (slug, size) => `<svg viewBox="${LOGOS[slug][1]}" width="${size}" height="${size}" aria-hidden="true">${LOGOS[slug][2]}</svg>`;
  const DB_MARK = `<svg viewBox="0 0 256 256" width="36" height="36" aria-hidden="true"><path d="M28 240C12.56 240 0 227.44 0 212C0 206.968 1.328 202.072 3.84 197.832L70.544 82.296L70.816 81.888L103.744 24.792C108.744 16.152 118.032 10.792 128 10.792C137.968 10.792 147.256 16.152 152.248 24.784L252.248 197.992C254.664 202.064 255.992 206.96 255.992 211.992C255.992 227.432 243.432 239.992 227.992 239.992L28 240Z" fill="#512BD4"/><path d="M202.64 144H135.92L128 130.24L105.04 90.48C104 88.72 102.56 87.2 100.64 86.16C94.96 82.8 87.6 84.8 84.24 90.56L117.6 32.8C119.68 29.2 123.52 26.8 128 26.8C132.48 26.8 136.32 29.2 138.4 32.8L171.6 90.32L171.68 90.48L171.84 90.72L202.64 144Z" fill="#7455DD"/><path d="M240 212C240 218.64 234.64 224 228 224H161.36C168 224 173.36 218.64 173.36 212C173.36 209.84 172.72 207.76 171.76 206L138.4 148.24L135.92 144H202.64L238.4 206C239.44 207.76 240 209.84 240 212Z" fill="#9780E5"/><path d="M173.36 212C173.36 218.64 168 224 161.36 224H94.6399C101.28 224 106.64 218.64 106.64 212C106.64 209.84 106.08 207.76 105.04 206C105.04 205.92 104.96 205.84 104.88 205.76L94.3199 188.56L70.5599 149.76C68.3999 146.24 64.5599 144 60.3199 144H135.92L138.4 148.24L139.416 150L171.76 206C172.72 207.76 173.36 209.84 173.36 212Z" fill="#B9AAEE"/><path d="M106.64 212C106.64 218.64 101.28 224 94.64 224H28C21.36 224 16 218.64 16 212C16 209.84 16.56 207.76 17.6 206L49.92 150C52.08 146.32 56.08 144 60.32 144C64.56 144 68.4 146.24 70.56 149.76L94.32 188.56L104.88 205.76C104.96 205.84 105.04 205.92 105.04 206C106.08 207.76 106.64 209.84 106.64 212Z" fill="#DCD5F6"/><path d="M135.92 144H60.32C56.08 144 52.08 146.32 49.92 150L53.36 144L83.92 91.12L84.24 90.64V90.56C87.6 84.8 94.96 82.8 100.64 86.16C102.56 87.2 104 88.72 105.04 90.48L128 130.24L135.92 144Z" fill="#9780E5"/></svg>`;
  const DB_TABS = [["overview", "Overview"], ["console", "Console logs"], ["structured", "Structured logs"], ["traces", "Traces"], ["metrics", "Metrics"]];
  const dbHeader = (cur, tabsAt) =>
    `<div class="asp-db-hd"><div class="asp-db-app">${DB_MARK}shop<span class="hm">${dbIc("home", 26)}</span></div>` +
    `<div class="asp-db-tabs"${tabsAt == null ? "" : ` data-at="${tabsAt}"`}>${DB_TABS.map(([k, t]) => `<span${k === cur ? ' class="cur"' : ""}>${dbIc(k)}${t}</span>`).join("")}</div>` +
    `<div class="asp-db-ic"><span class="live">${dbIc("history", 26)}</span>${dbIc("help", 26)}${dbIc("bell", 26)}${dbIc("gear", 26)}</div></div>`;
  // [name, logo, type] in the dashboard's alphabetical order; types are each resource's ResourceTypeDisplayName.
  const DB_RES = [["api", "nodedotjs", "Node.js"], ["cache", "redis", "Redis"], ["frontend", "vite", "Vite"]];
  const dbPaneTop =
    `<div class="asp-db-tool"><div class="asp-db-search">${dbIc("search", 22)}Filter…</div><span class="asp-db-btn">${dbIc("filter", 22)}</span><span class="asp-db-btn">${dbIc("list", 22)}</span></div>` +
    `<div class="asp-db-all">${dbIc("list", 22)}All resources<small>3</small></div>` +
    `<div class="asp-db-sec">RESOURCES <b>3</b>${dbIc("chev", 20)}</div>`;

  // ---------- helpers ----------
  const slides = ({ h, letters, resetIndex }) => {
    const out = [];
    const head = (kicker, title, lede) =>
      h("header", { class: "asp-h" }, h("div", { class: "kicker" }, kicker), h("h2", {}, ...[].concat(title)), lede ? h("p", { class: "asp-lede" }, ...[].concat(lede)) : null);
    const em = t => h("em", {}, t);
    const spot = name => h("span", { class: "asp-spot", innerHTML: spotSvg(name) });
    const ASPIRE_LOGO = "assets/brand/aspire-logo.svg";
    const VSCODE_LOGO = "assets/brand/vscode.svg";
    const logoUri = (slug, swap) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGOS[slug][1]}">${swap ? LOGOS[slug][2].split(swap[0]).join(swap[1]) : LOGOS[slug][2]}</svg>`);
    // Deploy targets carry their official marks; the AWS wordmark text is recoloured from #252f3e so it reads on the dark stage.
    const BRAND_SPOTS = { "VS Code": VSCODE_LOGO, Docker: logoUri("docker"), Kubernetes: logoUri("kubernetes"), "Azure · ACA": "assets/brand/azure-container-apps.svg", "AWS · preview": logoUri("aws"), "Windows · PowerShell": logoUri("powershell"), "macOS · Linux": logoUri("gnubash") };
    const aspireLogo = cls => h("img", { class: "asp-logo-mark" + (cls ? " " + cls : ""), src: ASPIRE_LOGO, alt: "Aspire logo" });
    // A tool pill with the tool's official mark: VS Code from microsoft/vscode, Claude from the runtime's aw.iconSvg,
    // GitHub Copilot as the GitHub mark (primer/octicons mark-github-24) and OpenCode from sst/opencode packages/identity/mark.svg.
    const GITHUB_MARK = "<svg viewBox=\"0 0 24 24\"><path fill=\"#0d1117\" d=\"M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.830-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.280 1.572 1.280 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943\"/></svg>";
    const OPENCODE_MARK = "<svg viewBox=\"96 64 320 384\"><path d=\"M320 224V352H192V224H320Z\" fill=\"#5A5858\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M384 416H128V96H384V416ZM320 160H192V352H320V160Z\" fill=\"#fff\"/></svg>";
    const TOOLS = {
      copilot: ["GitHub Copilot", () => GITHUB_MARK],
      claude: ["Claude Code", () => CracktroDeck.aw.iconSvg("claude", "#ffffff")],
      vscode: ["VS Code", () => `<img src="${VSCODE_LOGO}" alt="">`],
      opencode: ["OpenCode", () => OPENCODE_MARK],
    };
    const tool = id => h("span", { class: "asp-tool " + id }, TOOLS[id][1] ? h("i", { innerHTML: TOOLS[id][1](), "aria-hidden": "true" }) : null, TOOLS[id][0]);
    const tools = (...ids) => h("div", { class: "asp-tools" }, ...ids.map(tool));
    const cap = label => {
      const mark = BRAND_SPOTS[typeof label === "string" ? label : label.textContent];
      if (mark) return h("div", { class: "asp-cap" }, h("span", { class: "asp-spot asp-brandmark" }, h("img", { src: mark, alt: "" })), h("div", { class: "asp-lbl" }, label));
      const icon = SPOTS[typeof label === "string" ? label : label.textContent];
      return icon ? h("div", { class: "asp-cap" }, spot(icon), h("div", { class: "asp-lbl" }, label)) : h("div", { class: "asp-lbl" }, label);
    };
    const card = (label, title, ...body) => h("div", { class: "asp-card" }, label ? cap(label) : null, title ? h("h3", {}, title) : null, ...body);
    const p = (...kids) => h("p", {}, ...kids);
    const code = t => h("code", {}, t);
    const at = (n, el) => (el.setAttribute("data-at", String(n)), el);
    const html = (tag, attrs, markup) => h(tag, { ...attrs, innerHTML: markup });
    // One code line, revealed at step n: L(n, markup). Markup uses .k (call), .s (string), .c (comment), .t (keyword).
    const L = (n, markup) => `<span class="ln" data-at="${n}">${markup || " "}</span>`;
    // Token-level highlighting for code panels (pre.asp-code[data-lang]). Lines keep their structural spans
    // (.hl, .port, data-at); hand-written colour spans (.k/.s/.t/.c) are unwrapped first. Tokens are computed on
    // each line's text, then text nodes are split by offset, so a token may cross a structural span, e.g.
    //   "db": "Host=localhost;Port=<span class="port bad">5432</span>;..."   (one JSON string, one inner span)
    const STR = String.raw`"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'`;
    const NUM = String.raw`\b\d+(?:\.\d+)?\b`;
    const FN = String.raw`\b[A-Za-z_]\w*(?=\s*\()`;
    const TY = String.raw`\b[A-Z]\w*\b`;
    const kw = words => String.raw`\b(?:${words})\b`;
    const GRAMMAR = {
      ts: [["c", "//.*"], ["s", STR], ["n", NUM], ["k", kw("import|from|const|let|await|async|new|return|export|function|true|false|null|undefined")], ["f", FN], ["y", TY]],
      cs: [["c", "//.*"], ["s", STR], ["n", NUM], ["k", kw("var|new|using|await|async|return|true|false|null|public|static|class|void")], ["f", FN], ["y", TY]],
      go: [["c", "//.*"], ["s", STR], ["n", NUM], ["k", kw("package|import|func|var|const|return|nil|true|false|if")], ["f", FN], ["o", ":=|&"]],
      json: [["p", String.raw`"(?:[^"\\])*"(?=\s*:)`], ["s", STR], ["n", NUM], ["k", kw("true|false|null")]],
      yaml: [["c", "#.*"], ["p", String.raw`^\s*-?\s*[\w.-]+(?=:)`], ["s", STR], ["o", String.raw`[\[\]]`], ["s", String.raw`(?<=:\s+)[^\s\[\]"#][^#]*`]],
      env: [["c", "#.*"], ["p", String.raw`^[A-Z_][A-Z0-9_]*(?==)`], ["s", String.raw`(?<==).+`]],
      sh: [["c", "#.*"], ["s", String.raw`https?://\S+|${STR}`], ["k", String.raw`(?:^|(?<=\|\s*))[\w./-]+`], ["n", String.raw`(?<=\s)--?[\w-]+`], ["o", String.raw`[|&]`]],
    };
    const RX = Object.fromEntries(Object.entries(GRAMMAR).map(([lang, g]) => [lang, [g.map(([c]) => c), new RegExp(g.map(([, src]) => `(${src})`).join("|"), "gm")]]));
    const tokens = (lang, text) => {
      const [names, rx] = RX[lang];
      const out = [];
      rx.lastIndex = 0;
      for (let m; (m = rx.exec(text)); ) {
        if (!m[0]) { rx.lastIndex++; continue; }
        const g = m.slice(1).findIndex(x => x !== undefined);
        // A leading YAML list dash or indent is matched with the key; colour only the key itself.
        const lead = names[g] === "p" ? m[0].length - m[0].trimStart().replace(/^-s*/, "").length : 0;
        out.push([m.index + lead, m.index + m[0].length, names[g]]);
      }
      return out;
    };
    const highlight = root =>
      root.querySelectorAll("pre.asp-code[data-lang]").forEach(pre => {
        const lang = pre.dataset.lang;
        if (!RX[lang]) return;
        pre.querySelectorAll(".ln").forEach(ln => {
          ln.querySelectorAll("span.k, span.s, span.t, span.c").forEach(s => s.replaceWith(...s.childNodes));
          ln.normalize();
          const toks = tokens(lang, ln.textContent);
          if (!toks.length) return;
          const walker = document.createTreeWalker(ln, NodeFilter.SHOW_TEXT);
          const nodes = [];
          for (let n; (n = walker.nextNode()); ) nodes.push(n);
          let off = 0;
          for (const node of nodes) {
            const text = node.data, a0 = off, a1 = off + text.length;
            off = a1;
            const hits = toks.filter(([s, e]) => e > a0 && s < a1);
            if (!hits.length) continue;
            const frag = document.createDocumentFragment();
            let i = a0;
            for (const [s, e, cls] of hits) {
              const from = Math.max(s, a0), to = Math.min(e, a1);
              if (from > i) frag.append(text.slice(i - a0, from - a0));
              frag.append(h("span", { class: "tk-" + cls }, text.slice(from - a0, to - a0)));
              i = to;
            }
            if (i < a1) frag.append(text.slice(i - a0));
            node.replaceWith(frag);
          }
        });
      });
    const term = (title, lines) =>
      h("div", { class: "asp-term" }, h("header", {}, h("i"), h("i"), h("i"), h("span", {}, title)), html("pre", {}, lines.join("")));
    const LANG_OF = { env: "env", yml: "yaml", yaml: "yaml", json: "json", sh: "sh", ts: "ts", mts: "ts", cs: "cs", go: "go" };
    const file = (name, meta, markup) =>
      h("div", { class: "asp-file" }, h("b", {}, name, h("span", {}, meta)), html("pre", { class: "asp-code", "data-lang": LANG_OF[name.split(".").pop()] || "" }, markup));
    // In-slide steps: → (Space, Enter) and ← (Backspace) walk 0..n before the slide changes; ⌘/Alt+→ skips them.
    // A left-to-right connector: marching dashes and an open chevron (.asp-flow CSS animates the dashes).
    const flowArrow = () =>
      html("div", { class: "asp-arrow", "aria-hidden": "true" }, `<svg class="asp-flow" viewBox="0 0 120 40"><path class="dash" d="M6 20 H108"/><path class="head" d="M102 13 L110 20 L102 27"/></svg>`);
    const steps = (el, n, fx) => {
      let i = 0;
      const paint = () => {
        el.dataset.step = String(i);
        el.querySelectorAll("[data-at]").forEach(x => x.classList.toggle("on", Number(x.getAttribute("data-at")) <= i));
        // data-spot="3 5" lifts an item on those steps; its siblings dim slightly but stay readable.
        el.querySelectorAll("[data-spot]").forEach(x => x.classList.toggle("asp-lift", x.getAttribute("data-spot").split(" ").includes(String(i))));
      };
      paint();
      // fx (a flowScene): plays beat i when a step arrives going forward, snaps to its end going back.
      return {
        // [done, total] for the runtime's in-slide step indicator; slides without steps show none.
        ...(n ? { steps: () => [i, n] } : {}),
        ...(fx ? { tick: fx.tick } : {}),
        enter(dir) {
          i = dir < 0 ? n : 0;
          paint();
          fx?.go(i, dir >= 0);
        },
        onNext() {
          if (i >= n) return false;
          i++;
          paint();
          fx?.go(i, true);
          return true;
        },
        onPrev() {
          if (i <= 0) return false;
          i--;
          paint();
          fx?.go(i, false);
          return true;
        },
      };
    };
    // Always wire steps so data-at=0 content (code lines on step-less slides) is lit, not left dimmed.
    const slide = (id, group, notes, el, n = 0, fx) => (highlight(el), out.push({ id, group, notes, el, ...steps(el, n, fx) }));
    const section = (group, ...kids) => h("section", { class: `slide asp ${group}` }, ...kids);
    // The protagonist: Ducky, the new teammate whose first week the toil band follows and later slides call back to.
    // week(d, time) is a kicker: avatar, a Mon-Fri ribbon filled up to day d (0 = Monday) and the time of the scene.
    const DUCKY = "assets/avatars/ducky.jpg";
    const octi = name => "data:image/svg+xml," + encodeURIComponent(CracktroDeck.aw.iconSvg(name, "#f0f6fc").replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
    const AGENT_MARK = "data:image/svg+xml," + encodeURIComponent(CracktroDeck.aw.iconSvg("copilot", "#f0f6fc").replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
    const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    const week = (d, time, label = "Ducky's first week") =>
      h(
        "span",
        { class: "asp-week", style: { "--d": d } },
        h("img", { src: DUCKY, alt: "Ducky, the new teammate" }),
        h("b", {}, label),
        h("span", { class: "days", "aria-hidden": "true" }, h("i", { class: "rail" }), ...DAYS.map((n, i) => h("span", { class: i < d ? "past" : i === d ? "now" : "", "data-d": n }))),
        h("span", { class: "sep" }, " · "),
        h("span", { class: "time" }, time)
      );

    // A rounded orthogonal wire: right to xm, along it to y2, then a straight run into the target, so every
    // arrowhead is entered head-on instead of at the end of a tight curve.
    const elbow = (x1, y1, x2, y2, xm, r = 24) => {
      if (y1 === y2) return `M${x1} ${y1} H${x2}`;
      const s = Math.sign(y2 - y1), k = Math.min(r, Math.abs(y2 - y1) / 2);
      return `M${x1} ${y1} H${xm - k} Q${xm} ${y1} ${xm} ${y1 + s * k} V${y2 - s * k} Q${xm} ${y2} ${xm + k} ${y2} H${x2}`;
    };

    // flowScene: a gh-aw style flow in SVG. Cards rise in, wires draw themselves while a token flies along them
    // (optionally carrying a label), the target card lights up and its lines type on, and a caption types under it.
    // beats[k] plays when the slide reaches step k; earlier beats show finished, so stepping back never replays.
    //   nodes: { id: { x, y, w, h, logo?, title, sub?, lines?: (text | [text, cls])[] } }   x, y = top left
    //   edges: { id: { d, label?, lx?, ly?, anchor?, token? } }
    //   beats: [{ cap?, do: [[verb, id, atMs, durMs?]] }] with verbs show, wire, light, type, bad, ok, on (a CSS selector)
    const flowScene = ({ vw, vh, label, nodes, edges = {}, beats, extra = "", cls = "" }) => {
      const esc = CracktroDeck.aw.esc;
      let g = "";
      for (const [id, e] of Object.entries(edges))
        g +=
          `<g class="af-e" data-e="${id}"><path class="track" d="${e.d}"/><path class="ink" pathLength="1" d="${e.d}"/><path class="march" d="${e.d}"/><path class="lead" d="${e.d}"/><path class="head" d="M0 0 L-20 -10 L-14 0 L-20 10 Z"/>` +
          (e.label ? `<text class="af-l" x="${e.lx}" y="${e.ly}" text-anchor="${e.anchor || "middle"}">${[].concat(e.label).map((l, k) => `<tspan x="${e.lx}" dy="${k ? 26 : 0}">${esc(l)}</tspan>`).join("")}</text>` : "") +
          `<g class="af-dot"><circle r="10"/>${e.token ? `<text y="-20">${esc(e.token)}</text>` : ""}</g></g>`;
      for (const [id, nd] of Object.entries(nodes)) {
        const tx = nd.logo ? 96 : 30;
        g +=
          `<g class="af-n${nd.cls ? " " + nd.cls : ""}" data-n="${id}" transform="translate(${nd.x} ${nd.y})"><g class="in">` +
          `<rect class="card" width="${nd.w}" height="${nd.h}" rx="22"/>` +
          (nd.logo ? `<rect class="tile" x="22" y="20" width="58" height="58" rx="15"/><image href="${nd.logo}" x="31" y="29" width="40" height="40"/>` : "") +
          `<text class="ttl" x="${tx}" y="${nd.sub ? 50 : 60}">${esc(nd.title)}</text>` +
          (nd.sub ? `<text class="sub" x="${tx}" y="80">${esc(nd.sub)}</text>` : "") +
          (nd.lines || []).map((l, k) => { const [t, c] = [].concat(l); return `<text class="ln${c ? " " + c : ""}" x="${nd.lx ?? 30}" y="${(nd.ly ?? 130) + k * (nd.lh ?? 36)}" data-t="${esc(t)}"></text>`; }).join("") +
          `</g></g>`;
      }
      const svg = CracktroDeck.aw.svg({ cls: "af " + cls, viewBox: `0 0 ${vw} ${vh}`, label }, g + extra);
      // The full caption is laid out from the start and revealed in place, so centred text never shifts as it types.
      const capOn = h("span"), capOff = h("span", { class: "rest", "aria-hidden": "true" });
      const cap = h("p", { class: "af-cap" }, capOn, capOff);
      const el = h("div", { class: "asp-af" }, svg, cap);
      const N = Object.fromEntries([...svg.querySelectorAll(".af-n")].map(x => [x.dataset.n, x]));
      const E = Object.fromEntries([...svg.querySelectorAll(".af-e")].map(x => [x.dataset.e, { g: x, ink: x.querySelector(".ink"), dot: x.querySelector(".af-dot"), len: 0, shaped: false }]));
      const full = id => [...N[id].querySelectorAll(".ln")].map(t => t.getAttribute("data-t"));
      let step = 0, t0 = 0;
      const clamp = u => Math.max(0, Math.min(1, u));
      // Arrow geometry, once the SVG is in the document: every line is resampled to stop 11px short of the true end,
      // a solid lead-in covers its last 16px, and a notched head sits at the end on the path's tangent, so the line
      // always runs into the back of the arrow and never past its sides, on straight and curved wires alike.
      const shape = w => {
        const p = w.ink, L = p.getTotalLength(), end = p.getPointAtLength(L), pre = p.getPointAtLength(L - 3), stop = L - 11;
        const pts = [];
        for (let s = 0, n = Math.max(2, Math.ceil(stop / 6)); s <= n; s++) { const q = p.getPointAtLength((stop * s) / n); pts.push(`${q.x.toFixed(1)} ${q.y.toFixed(1)}`); }
        const d = "M" + pts.join(" L");
        w.g.querySelectorAll(".track, .ink, .march, .lead").forEach(x => x.setAttribute("d", d));
        const l2 = p.getTotalLength();
        w.g.querySelector(".lead").style.strokeDasharray = `0 ${Math.max(0, l2 - 16).toFixed(1)} 16 9999`;
        const a = (Math.atan2(end.y - pre.y, end.x - pre.x) * 180) / Math.PI;
        w.g.querySelector(".head").setAttribute("transform", `translate(${end.x.toFixed(1)} ${end.y.toFixed(1)}) rotate(${a.toFixed(1)})`);
        w.len = l2;
        w.pts = pts.map(s => s.split(" ").map(Number));
        w.shaped = true;
      };
      // Wire lint: two wires may share a path exactly (a trunk) or stay apart, but never run side by side a few pixels
      // apart. Warns once per pair when 6+ samples of one wire sit 2-12px from the other.
      const seg = (p, a, b) => {
        const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1;
        const u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l));
        return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy);
      };
      const lint = () => {
        const ws = Object.entries(E);
        for (let i = 0; i < ws.length; i++)
          for (let j = i + 1; j < ws.length; j++) {
            const [ia, A] = ws[i], [ib, B] = ws[j];
            let run = 0, worst = 0;
            for (const p of A.pts) {
              let d = Infinity;
              for (let k = 1; k < B.pts.length; k++) d = Math.min(d, seg(p, B.pts[k - 1], B.pts[k]));
              run = d > 2 && d < 12 ? run + 1 : 0;
              worst = Math.max(worst, run);
            }
            if (worst >= 6) console.warn(`flowScene: wires "${ia}" and "${ib}" run side by side; route them apart or share one path.`);
          }
        // Card lint: every card's full text (typed lines measured at their final length) keeps 24px clear of the right
        // edge and 20px of the bottom, so text never crowds a card border.
        for (const [id, n] of Object.entries(N)) {
          const card = n.querySelector(".card"), w = +card.getAttribute("width"), hh = +card.getAttribute("height");
          let right = 0, bottom = 0;
          n.querySelectorAll("text").forEach(x => {
            const keep = x.textContent;
            if (x.dataset.t) x.textContent = x.dataset.t;
            const bb = x.getBBox();
            (right = Math.max(right, bb.x + bb.width)), (bottom = Math.max(bottom, bb.y + bb.height));
            x.textContent = keep;
          });
          if (right > w - 24 || bottom > hh - 20) console.warn(`flowScene: card "${id}" text needs ${Math.ceil(right + 24)}x${Math.ceil(bottom + 20)}, card is ${w}x${hh}.`);
        }
      };
      const render = () => {
        if (svg.isConnected && Object.values(E).some(w => !w.shaped)) (Object.values(E).forEach(w => w.shaped || shape(w)), lint());
        const now = CracktroDeck.reducedMotion() ? Infinity : CracktroDeck.now();
        const st = Object.fromEntries(Object.keys(N).map(id => [id, { show: 0, on: 0, bad: 0, ok: 0, lines: [] }]));
        const wp = Object.fromEntries(Object.keys(E).map(id => [id, 0]));
        const sel = new Set();
        let capText = "", capChars = 0;
        beats.forEach((b, k) => {
          if (k > step) return;
          const e = k < step ? Infinity : now - t0;
          if (b.cap) (capText = b.cap), (capChars = Math.floor(Math.max(0, e - (b.capAt ?? 250)) / 22));
          for (const [verb, id, at = 0, dur = 900, range] of b.do) {
            if (e < at) continue;
            const s = st[id];
            if (verb === "wire") wp[id] = Math.max(wp[id], clamp((e - at) / dur));
            else if (verb === "on") sel.add(id);
            else if (verb === "type") {
              // Types lines range[0]..range[1]-1 (default all) in order at ~55 characters a second.
              const lines = full(id), [a, z] = range || [0, lines.length];
              let left = Math.floor((e - at) * 0.055);
              s.show = 1;
              for (let k = a; k < z; k++) (s.lines[k] = Math.max(s.lines[k] || 0, Math.min(lines[k].length, left))), (left -= lines[k].length + 4);
            } else if (verb === "dim") s.on = 0;
            else (s.show = 1), (s[verb === "light" ? "on" : verb] = 1);
          }
        });
        for (const [id, s] of Object.entries(st)) {
          const n = N[id];
          n.classList.toggle("show", !!(s.show || s.on || s.bad || s.ok));
          n.classList.toggle("on", !!s.on);
          n.classList.toggle("bad", !!s.bad);
          n.classList.toggle("ok", !!s.ok);
          const lines = full(id);
          n.querySelectorAll(".ln").forEach((t, k) => {
            const txt = lines[k].slice(0, s.lines[k] || 0);
            if (t.textContent !== txt) t.textContent = txt;
          });
        }
        for (const [id, p] of Object.entries(wp)) {
          const w = E[id];
          w.ink.style.strokeDashoffset = String(1 - p);
          w.g.classList.toggle("drawn", p >= 1);
          w.g.classList.toggle("live", p > 0 && p < 1);
          if (p > 0 && p < 1) {
           const pt = w.ink.getPointAtLength(w.len * CracktroDeck.aw.ease(p));
            w.dot.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
          }
        }
        svg.querySelectorAll("[data-sel]").forEach(x => x.classList.toggle("on", sel.has(x.dataset.sel)));
        const shown = capText.slice(0, capChars), rest = capText.slice(shown.length);
        if (capOn.textContent !== shown) capOn.textContent = shown;
        if (capOff.textContent !== rest) capOff.textContent = rest;
      };
      return {
        el,
        svg,
        go(i, play) {
          step = i;
          t0 = play ? CracktroDeck.now() : -1e9;
          render();
        },
        tick: render,
        full,
      };
    };

    // ---------- slides ----------

    // Aspire: title, tagline and the promise of the hour
    {
      resetIndex();
      slide(
        "title",
        "intro",
        "What: Aspire composes distributed apps in code. One AppHost describes your services, databases and containers, and one command runs them together.\nWhy: Everyone here has paid the setup tax: scripts, ports, a long README. Naming that pain first earns the next fifty minutes.\nWhen: Ask the room how many steps their own README has before you move on. Keep aspire.dev on screen while people settle in.",
        h(
          "section",
          { class: "slide asp asp-title" },
          h("div", { class: "asp-orbs", "aria-hidden": "true" }, [0, 1, 2].map(n => h("i", { "--n": n }))),
          aspireLogo(),
          h("div", { class: "kicker" }, "ASPIRE.DEV"),
          h("h1", {}, letters(TITLE, "l-grad")),
          h("p", {}, "Compose distributed apps in code."),
          h("p", { class: "sub" }, "From a fourteen-step README to one command.")
        )
      );
    }

    // ---------- band: the toil ----------

    // Day one ends at step 14: a new teammate follows the README and never reaches real work
    {
      const items = [
        ["Install Docker Desktop", 0],
        ["Install Node.js (check ", code(".nvmrc"), ")", 0],
        ["Install Redis, or use the compose file", 0],
        ["Copy ", code(".env.example"), " to ", code(".env"), 0],
        ["Ask a teammate for the API key", 1],
        ["Run ", code("docker compose up -d"), 1],
        ["Wait for Postgres. Really wait.", 1],
        ["Run ", code("./scripts/migrate.sh"), 1],
        ["Start the API on port 5000", 1],
        ["If 5000 is taken, edit three files", 2],
        ["Start the worker in a second terminal", 2],
        ["Start the frontend in a third terminal", 2],
        ["Ignore the warning about Redis", 2],
        ["Ask in chat why nothing loads", 2],
      ];
      // Spotlight order after the list is complete: the steps that stall people, out of reading order.
      const spots = { 9: "3", 4: "4", 6: "5" };
      const el = section(
        "toil",
        head(week(0, "Monday 9:00"), ["Day one ends at ", em("step 14")], "Ducky joined the team this morning and cloned the repo after standup. By lunch, they're asking in chat why nothing loads."),
        h(
          "div",
          { class: "asp-body" },
          h(
            "ol",
            { class: "asp-readme asp-spotlit" },
            items.map((it, i) =>
              at(it[it.length - 1], h("li", { class: i === items.length - 1 ? "last" : "", ...(spots[i] ? { "data-spot": spots[i] } : {}) }, h("span", {}, ...it.slice(0, -1))))
            )
          ),
          at(2, h("div", { class: "asp-count" }, "≈ half a day", h("span", {}, "before the first line of real work")))
        )
      );
      slide(
        "readme-step-14",
        "toil",
        "What: An illustrative first day. A new teammate follows a README that has grown to fourteen steps: three terminals, a secret passed by hand, a migration script and a port you edit in three files.\nWhy: Setup docs rot quietly. Nobody owns them, and the person who finds the broken step is the newest person on the team. Every later toil slide is the same week for the same person.\nWhen: Reveal the list in three beats, then spotlight the port edit, the API key and the wait for Postgres. Ask how long onboarding took on their current project.",
        el,
        6
      );
    }

    // Then come the errors: the local-dev failures every developer recognizes
    {
      const errs = [
        ["Error: listen EADDRINUSE: address already in use :::3000", "Something else already has the port", "2"],
        ["Bind for 0.0.0.0:6379 failed: port is already allocated", "Yesterday's container never stopped"],
        ["connect ECONNREFUSED 127.0.0.1:5432", "The API started before the database"],
        ["KeyError: 'OPENAI_API_KEY'", "The secret lives in a teammate's DMs", "1"],
        ['relation "orders" does not exist', "Nobody ran the migrations"],
        ["Access to fetch at 'http://localhost:5001' blocked by CORS policy", "The frontend points at last week's port"],
        ["NET::ERR_CERT_AUTHORITY_INVALID", "Local HTTPS, one more time"],
        ["no matching manifest for linux/arm64/v8", "The image doesn't run on your laptop"],
        ["It works on my machine.", "And nobody can say why it doesn't on yours", "3"],
      ];
      const el = section(
        "toil sym",
        head(week(0, "Monday 14:00"), ["Then come ", em("the errors")], "Each of these can eat an afternoon before anyone writes a line of code."),
        h("div", { class: "asp-errs asp-spotlit" }, errs.map(([msg, why, spot]) => h("div", { class: "asp-err", ...(spot ? { "data-spot": spot } : {}) }, code(msg), h("span", {}, why)))),
        at(4, h("p", { class: "asp-note" }, "Every one is ", h("b", {}, "wiring, ordering or environment"), ". Your code is fine. The setup around it is the toil."))
      );
      slide(
        "these-errors",
        "toil",
        "What: Nine error messages almost every developer has hit on a local machine: port collisions, orphaned containers, startup races, missing secrets, unrun migrations, CORS from a stale port, untrusted local HTTPS, CPU architecture mismatches and works on my machine.\nWhy: This is the buy-in moment. People recognize their own lost afternoons before they hear any product name, and every error maps to something Aspire handles later in the talk.\nWhen: The wall opens fully readable. Ask for a show of hands, then lift the missing secret, the port clash and works on my machine one at a time. The last step brings the whole wall back with the point: none of these are bugs in the app.",
        el,
        4
      );
    }

    // Every port lives in four places: one number copied across config, compose and scripts
    {
      const el = section(
        "toil sym",
        head(week(1, "Tuesday 9:00"), ["One port lives in ", em("four files")], "Someone moves Postgres to 5433 to run two branches side by side. Two of the four copies never hear about it."),
        h(
          "div",
          { class: "asp-grid4" },
          file(".env", "config", L(0, `DATABASE_URL=postgres://app:secret@localhost:<span class="port">5432</span>/app`) + L(0, `REDIS_URL=redis://localhost:6379`)),
          file("docker-compose.yml", "infra", L(0, `postgres:`) + L(0, `  image: postgres:16`) + L(0, `  ports: ["<span class="port">5432</span>:5432"]`)),
          file("appsettings.Development.json", "api", L(0, `"ConnectionStrings": {`) + L(0, `  "db": "Host=localhost;Port=<span class="port bad">5432</span>;..."`) + L(0, `}`)),
          file("scripts/start.sh", "glue", L(0, `./wait-for-it.sh localhost:<span class="port bad">5432</span> -t 60`) + L(0, `npm run dev &`) + L(0, `dotnet run --project api &`))
        )
      );
      slide(
        "port-5432",
        "toil",
        "What: Day two of the same illustrative week. One Postgres port is copied into environment files, compose, app settings and a start script.\nWhy: Hardcoded ports are the most common reason a second checkout, a second branch or a second developer collides on one machine.\nWhen: First reveal highlights every copy. Second reveal strikes the ones that silently drift when someone moves Postgres to 5433.",
        el,
        2
      );
    }

    // Your logs live in five terminals: debugging one request means reading every window
    {
      const panes = [
        ["postgres", ["LOG: database system is ready", "LOG: checkpoint starting", ["ERROR: deadlock detected", 1], "LOG: checkpoint complete"]],
        ["redis", ["Ready to accept connections tcp", "1 clients connected", "DB saved on disk"]],
        ["api :5000", ["Now listening on :5000", "GET /orders 200 41ms", ["POST /orders 500 3012ms", 1], "GET /health 200 2ms"]],
        ["worker", ["Polling queue orders", ["retry 3/3 order 8812", 1], "Polling queue orders", "Polling queue orders"]],
        ["web :3000", ["ready in 612 ms", "GET / 200", ["POST /api/orders failed", 1], "HMR update /cart.tsx"]],
      ];
      const el = section(
        "toil sym",
        head(week(2, "Wednesday 16:00"), ["The bug is in ", em("one of five terminals")], "Order 8812 fails at checkout in Ducky's first demo. The answer is in a window nobody has looked at yet."),
        h(
          "div",
          { class: "asp-panes" },
          panes.map(([name, lines]) =>
            h("div", { class: "asp-pane" }, h("b", {}, name), h("pre", {}, ...lines.map(l => (Array.isArray(l) ? h("span", { class: "hit" }, l[0]) : l)).flatMap(x => [x, "\n"])))
          )
        ),
        at(2, h("p", { class: "asp-note" }, "One request crossed four processes. Nothing ", h("b", {}, "connects the lines"), ", so you scroll, grep and guess."))
      );
      slide(
        "five-terminals",
        "toil",
        "What: Midweek in the same illustrative story: a failed checkout whose evidence is split across Postgres, Redis, the API, a worker and the web frontend, each in its own terminal.\nWhy: Local debugging without correlated telemetry means matching timestamps by eye. It sets up the dashboard and distributed traces later.\nWhen: First reveal highlights the four related lines. The note asks the room how they find which window to read first.",
        el,
        2
      );
    }

    // Three files describe one app: scripts, compose and docs each hold a partial truth
    {
      const el = section(
        "toil sym",
        head(week(4, "Friday 11:00"), ["Three files describe ", em("one app")], "Ducky asks which Redis we run. Compose says 7, the README says 6, and the start script just sleeps."),
        h(
          "div",
          { class: "asp-cols three" },
          at(0, card("docker-compose.yml", "Knows the containers", html("div", { class: "asp-drift" }, `redis: <mark>image: redis:7</mark><br>postgres: image: postgres:16`), p("Has no idea the API or the frontend exist."))),
          at(1, card("scripts/start.sh", "Knows the order", html("div", { class: "asp-drift" }, `sleep 10 <mark># hope it's up</mark><br>npm run dev &`), p("Guesses at readiness with a sleep and a prayer."))),
          at(2, card("README.md", "Knows the history", html("div", { class: "asp-drift" }, `Install <mark>Redis 6</mark> locally<br>(or use compose?)`), p("Describes the app as it was two refactors ago.")))
        ),
        at(3, h("p", { class: "asp-note" }, "None of them can ", h("b", {}, "run the whole app"), ", and none of them is the source of truth."))
      );
      slide(
        "three-files",
        "toil",
        "What: The end of the illustrative week. One app is split across a compose file, a start script and a README. Each holds part of the topology and they drift apart.\nWhy: When the description of your system is scattered, nobody can answer a simple question like what talks to what, or which Redis version we use.\nWhen: Reveal one card per beat. The closing line sets up the next band: one model that is the source of truth.",
        el,
        3
      );
    }

    // ---------- band: one AppHost ----------

    // The whole app fits on one screen: one AppHost model, stepped through TypeScript, then C#, then Go
    {
      const ts =
        L(0, `<span class="t">import</span> { createBuilder } <span class="t">from</span> <span class="s">'./.aspire/modules/aspire.mjs'</span>;`) +
        L(0) +
        L(0, `<span class="t">const</span> builder = <span class="t">await</span> <span class="k">createBuilder</span>();`) +
        L(0) +
        L(1, `<span class="t">const</span> cache = <span class="t">await</span> builder.<span class="k">addRedis</span>(<span class="s">"cache"</span>);`) +
        L(1) +
        L(2, `<span class="t">const</span> api = <span class="t">await</span> builder`) +
        L(2, `    .<span class="k">addNodeApp</span>(<span class="s">"api"</span>, <span class="s">"./api"</span>, <span class="s">"src/index.ts"</span>)`) +
        L(2, `    .<span class="k">withReference</span>(cache)`) +
        L(2, `    .<span class="k">waitFor</span>(cache)`) +
        L(2, `    .<span class="k">withHttpEndpoint</span>({ env: <span class="s">"PORT"</span> })`) +
        L(2, `    .<span class="k">withExternalHttpEndpoints</span>();`) +
        L(2) +
        L(3, `<span class="t">await</span> builder.<span class="k">addViteApp</span>(<span class="s">"frontend"</span>, <span class="s">"./frontend"</span>)`) +
        L(3, `    .<span class="k">withReference</span>(api)`) +
        L(3, `    .<span class="k">waitFor</span>(api);`) +
        L(3) +
        L(0, `<span class="t">await</span> builder.<span class="k">build</span>().<span class="k">run</span>();`);
      const cs =
        L(0, `<span class="t">var</span> builder = DistributedApplication.<span class="k">CreateBuilder</span>(args);`) +
        L(0) +
        L(0, `<span class="t">var</span> cache = builder.<span class="k">AddRedis</span>(<span class="s">"cache"</span>);`) +
        L(0) +
        L(0, `<span class="t">var</span> api = builder.<span class="k">AddNodeApp</span>(<span class="s">"api"</span>, <span class="s">"./api"</span>, <span class="s">"src/index.ts"</span>)`) +
        L(0, `    .<span class="k">WithReference</span>(cache)`) +
        L(0, `    .<span class="k">WaitFor</span>(cache)`) +
        L(0, `    .<span class="k">WithHttpEndpoint</span>(env: <span class="s">"PORT"</span>)`) +
        L(0, `    .<span class="k">WithExternalHttpEndpoints</span>();`) +
        L(0) +
        L(0, `builder.<span class="k">AddViteApp</span>(<span class="s">"frontend"</span>, <span class="s">"./frontend"</span>)`) +
        L(0, `    .<span class="k">WithReference</span>(api)`) +
        L(0, `    .<span class="k">WaitFor</span>(api);`) +
        L(0) +
        L(0, `builder.<span class="k">Build</span>().<span class="k">Run</span>();`);
      const go =
        L(0, `builder, _ := aspire.<span class="k">CreateBuilder</span>()`) +
        L(0) +
        L(0, `cache := builder.<span class="k">AddRedis</span>(<span class="s">"cache"</span>)`) +
        L(0) +
        L(0, `api := builder.<span class="k">AddNodeApp</span>(<span class="s">"api"</span>, <span class="s">"./api"</span>, <span class="s">"src/index.ts"</span>).`) +
        L(0, `    <span class="k">WithReference</span>(cache).`) +
        L(0, `    <span class="k">WaitFor</span>(cache).`) +
        L(0, `    <span class="k">WithHttpEndpoint</span>(aspire.<span class="k">HttpEndpointEnv</span>(<span class="s">"PORT"</span>)).`) +
        L(0, `    <span class="k">WithExternalHttpEndpoints</span>()`) +
        L(0) +
        L(0, `builder.<span class="k">AddViteApp</span>(<span class="s">"frontend"</span>, <span class="s">"./frontend"</span>, <span class="t">nil</span>).`) +
        L(0, `    <span class="k">WithReference</span>(api).`) +
        L(0, `    <span class="k">WaitFor</span>(api)`) +
        L(0) +
        L(0, `app, _ := builder.<span class="k">Build</span>()`) +
        L(0, `app.<span class="k">Run</span>()`);
      const LANG_LOGO = { ts: "typescript", cs: "csharp", go: "go" };
      const LANGS = [["ts", "apphost.mts", "TypeScript"], ["cs", "apphost.cs", "C#"], ["go", "apphost.go", "Go"]];
      const el = section(
        "model asp-apphost",
        head(
          h("span", { class: "asp-tabs" }, "One AppHost", ...LANGS.map(([lang, file]) => h("b", { class: "lang-" + lang }, h("i", { class: "asp-lang", innerHTML: dbBrand(LANG_LOGO[lang], 22) }), file))),
          ["The whole app fits on ", em("one screen")],
          null
        ),
        h(
          "div",
          { class: "asp-cols code" },
          h("div", { class: "asp-stack" }, ...[ts, cs, go].map((src, i) => html("pre", { class: "asp-code lang-" + LANGS[i][0], "data-lang": LANGS[i][0] }, src))),
          h(
            "div",
            { class: "asp-body" },
            at(1, card("Resource", "A Redis container", p("Image, port and health check come from the integration."))),
            at(2, card("Reference", "A Node.js API", p("Gets the cache connection injected and waits for it to be healthy."))),
            at(3, card("Reference", "A Vite frontend", p("Finds the API by name. No URL is written down anywhere."))),
            h(
              "div",
              { class: "asp-stack" },
              h("p", { class: "asp-note lang-ts" }, "Typed from ", code(".aspire/modules"), ", which the Aspire CLI generates."),
              h("p", { class: "asp-note lang-cs" }, "Same model in C#. ", h("b", {}, "The API is still TypeScript"), "; only the AppHost changed."),
              h("p", { class: "asp-note lang-go" }, "Same model in Go, with the ", code("aspire"), " package generated from your integrations.")
            )
          )
        )
      );
      slide(
        "apphost",
        "model",
        "What: One AppHost describes a Redis cache, a Node.js API and a Vite frontend in about fifteen lines. The first steps build it in TypeScript (apphost.mts); the next two show the same model in C# and in Go.\nWhy: This file replaces the compose file, the start script and most of the README. It is real code in the language your team reads, so it gets refactoring, review and type checking, and the services it runs keep their own languages.\nWhen: Reveal one resource at a time and read each line aloud, then step to C# and Go. The Go slide drops error handling for space; the aspire new Go starter checks every error. Python, Java and Rust AppHosts are experimental.",
        el,
        5
      );
    }

    // Card heading with the resource's official mark; containers get a container badge on the tile.
    const nodeHead = (name, sub, logo, container) =>
      h(
        "div",
        { class: "asp-nh" },
        h("span", { class: "asp-nh-ic", innerHTML: dbBrand(logo, 34) + (container ? `<span class="badge">${spotSvg("container")}</span>` : "") }),
        h("h3", {}, name, h("small", {}, sub))
      );    // WithReference writes the config: names become connection strings and URLs
    {
      // A flow scene: the AppHost declares three resources; each reference then flies to the process that needs it
      // and types itself in as environment variables. Ports match the dashboard slide's synthetic endpoints.
      const fx = flowScene({
        vw: 1640,
        vh: 560,
        label: "The AppHost declares a Redis cache, a Node.js API and a Vite frontend. WithReference sends the cache's connection to the API as environment variables, the API receives its PORT at run time, and the frontend receives the API's URL as API_HTTP.",
        nodes: {
          host: { x: 0, y: 200, w: 330, h: 150, logo: ASPIRE_LOGO, title: "AppHost", sub: "apphost.mts" },
          cache: { x: 420, y: 0, w: 470, h: 110, logo: logoUri("redis"), title: "cache", sub: "Redis container" },
          api: { x: 420, y: 250, w: 600, h: 260, logo: logoUri("nodedotjs"), title: "api", sub: "Node.js app · env", lines: [["ConnectionStrings__cache=localhost:61204", "k"], ["CACHE_URI=redis://localhost:61204", "k"], ["PORT=61207", "ok"]] },
          web: { x: 1100, y: 250, w: 540, h: 190, logo: logoUri("vite"), title: "frontend", sub: "Vite app · env", lines: [["API_HTTP=http://localhost:61207", "k"]] },
        },
        edges: {
          decl: { d: "M165 200 V79 Q165 55 189 55 H420" },
          ref: { d: "M655 110 V250", token: "withReference(cache)", label: "connection", lx: 676, ly: 190, anchor: "start" },
          port: { d: "M165 350 V446 Q165 470 189 470 H420", token: "PORT", label: "assigned at run", lx: 300, ly: 454 },
          api: { d: "M1020 345 H1100", token: "API_HTTP" },
        },
        beats: [
          { cap: "Three resources in the AppHost. Not one port is written down.", do: [["show", "host", 0], ["wire", "decl", 300, 700], ["show", "cache", 700], ["show", "api", 900], ["show", "web", 1100]] },
          { cap: "withReference(cache): the connection flies to the API as environment variables.", do: [["light", "cache", 0], ["wire", "ref", 200, 1100], ["light", "api", 1200], ["type", "api", 1300, 0, [0, 2]]] },
          { cap: "The API's own port is picked when the app starts, and handed to it as PORT.", do: [["dim", "cache", 0], ["light", "host", 0], ["wire", "port", 200, 1000], ["light", "api", 1100], ["type", "api", 1200, 0, [2, 3]]] },
          { cap: "Remember Tuesday's port in four files? Now it lives in none of them.", do: [["dim", "host", 0], ["dim", "api", 0], ["wire", "api", 200, 800], ["light", "web", 1000], ["type", "web", 1100]] },
        ],
      });
      const el = section("model", head("One AppHost · references", [em("WithReference"), " writes the config for you"], "Each reference becomes environment variables in the process that needs it."), fx.el);
      slide(
        "with-reference",
        "model",
        "What: A flow scene. The AppHost declares the cache, the API and the frontend. WithReference(cache) sends the Redis connection to the API as ConnectionStrings__cache and CACHE_URI; WithHttpEndpoint hands the API its PORT at run time; the frontend's reference to the API arrives as API_HTTP.\nWhy: This is the callback to Tuesday's port 5432 copied into four files. Each service reads its config from the environment and Aspire fills it in, so two checkouts can run side by side without editing a file.\nWhen: One click per reference: watch the token fly, then the variables type in. Land on the Tuesday callback. Port values are illustrative and match the dashboard slide.",
        el,
        3,
        fx
      );
    }

    // WaitFor ends the startup race: dependencies start in order, gated on health
    {
      const track = (n, parts) => at(n, h("div", { class: "asp-tl-track" }, parts.map(([cls, from, to, label]) => h("i", { class: cls, style: { left: `${from}%`, width: `${to - from}%`, "--l": from } }, label))));
      const el = section(
        "model",
        head("One AppHost · WaitFor", [em("WaitFor"), " ends the startup race"], "A service starts once its dependency passes its health checks, or is Running if it has none. No sleep, no retry loop in a script."),
        h(
          "div",
          { class: "asp-tl" },
          h("div", { class: "asp-tl-row" }, h("b", {}, "cache"), track(0, [["boot", 0, 22, "starting"], ["up", 22, 100, "healthy"]])),
          h("div", { class: "asp-tl-row" }, h("b", {}, "api"), track(1, [["wait", 0, 22, "waiting"], ["boot", 22, 48, "starting"], ["up", 48, 100, "healthy"]])),
          h("div", { class: "asp-tl-row" }, h("b", {}, "frontend"), track(2, [["wait", 0, 48, "waiting for api"], ["boot", 48, 64, "starting"], ["up", 64, 100, "running"]])),
          h("div", { class: "asp-tl-axis" }, h("span"), h("span", {}, h("span", {}, "aspire run"), h("span", {}, "time →")))
        ),
        at(3, h("p", { class: "asp-note" }, "The order lives next to the dependency it protects, so ", h("b", {}, "it can't drift"), " from the code."))
      );
      slide(
        "wait-for",
        "model",
        "What: A timeline of startup with WaitFor. The API waits for the cache to report healthy, and the frontend waits for the API.\nWhy: Most start scripts guess with sleep commands. WaitFor uses the resource's health checks when configured, otherwise it waits for Running, so the order is correct on a fast laptop and a slow CI agent alike.\nWhen: Reveal one row per step. Compare it to the sleep 10 from the start script two slides ago.",
        el,
        3
      );
    }

    // Start order is a local dev convenience: WaitFor is a startup gate, resilience handles runtime failures
    {
      const track = (n, parts) => at(n, h("div", { class: "asp-tl-track" }, parts.map(([cls, from, to, label]) => h("i", { class: cls, style: { left: `${from}%`, width: `${to - from}%`, "--l": from } }, label))));
      const el = section(
        "model",
        head("One AppHost · resilience", ["Start order is a ", em("local dev convenience")], "WaitFor is a startup gate. Failures while your app is running are your app's job."),
        h(
          "div",
          { class: "asp-tl res" },
          h("div", { class: "asp-tl-row" }, h("b", {}, "WaitFor"), track(0, [["gate", 0, 24, "startup gate"], ["idle", 24, 100, "running calls aren't gated"]])),
          h("div", { class: "asp-tl-row" }, h("b", {}, "cache"), track(0, [["boot", 0, 12, "boot"], ["up", 12, 56, "healthy"], ["down", 56, 68, "✕ restart"], ["up", 68, 100, "healthy"]])),
          h("div", { class: "asp-tl-row" }, h("b", {}, "api"), track(1, [["wait", 0, 12, "wait"], ["boot", 12, 24, "boot"], ["up", 24, 56, "healthy"], ["down", 56, 68, "✕ fails"], ["idle", 68, 100, "after: depends on the client"]])),
          h("div", { class: "asp-tl-row" }, h("b", {}, "api + retries"), track(2, [["wait", 0, 12, "wait"], ["boot", 12, 24, "boot"], ["up", 24, 56, "healthy"], ["retry", 56, 70, "retrying"], ["up", 70, 100, "healthy"]])),
          h("div", { class: "asp-tl-axis" }, h("span"), h("span", {}, h("span", {}, "aspire run"), h("span", {}, "a blip at runtime"), h("span", {}, "time →")))
        ),
        at(
          3,
          h(
            "div",
            { class: "asp-cols three asp-res-cols" },
            card("Service defaults", ["C# ", code("HttpClient")], p("The standard resilience handler adds retries, timeouts and a circuit breaker to HttpClient calls.")),
            card("Everything else", "Node.js and data clients", p("Node.js services, database and cache clients need their own resilience policies.")),
            card("Deploy targets", "Production", p("Not every target keeps start order. Bound your retries and keep retried calls idempotent."))
          )
        )
      );
      slide(
        "wait-resilience",
        "model",
        "What: A timeline after startup. WaitFor is a startup gate: it holds a dependent until its dependency is healthy, and a dependent that restarts later may pass through the gate again. It doesn't protect calls the running app makes. When the cache restarts, an api without retries fails during the outage; an api with retries can ride out a short blip.\nWhy: Developers can read WaitFor as a reliability feature. It's a convenience for local dev: restarts, failovers, network blips and rolling deploys happen while the app is running, and not every deploy target keeps the order. Bounded retries can be exhausted and are only safe for idempotent calls.\nWhen: Right after WaitFor, before anyone leaves thinking startup order makes the app robust. Name the fixes: the standard resilience handler for C# HttpClient in service defaults, and resilience policies in Node.js services and database and cache clients.",
        el,
        3
      );
    }

    // Bring the stack you already run: languages and containers in one model
    {
      const el = section(
        "model sym",
        head("One AppHost · polyglot", ["Bring the stack you ", em("already run")], "Aspire orchestrates processes and containers. It doesn't care what's inside them."),
        h(
          "div",
          { class: "asp-cols three" },
          at(0, card("Apps", "Your services", h("div", { class: "asp-chips langs" }, [["C#", "csharp"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Python", "python"], ["Java", "java"], ["Go", "go"], ["Rust", "rust"]].map(([t, slug]) => h("span", {}, h("i", { class: "asp-lang", innerHTML: dbBrand(slug, 24) }), t))))),
          at(1, card("Containers", "Anything with an image", p("Databases, caches, brokers or your own Dockerfile, side by side with local processes."))),
          at(2, card("Executables", "Even the odd one out", p("A CLI tool, a script or a legacy binary can be a resource with logs and a lifecycle.")))
        )
      );
      slide(
        "polyglot",
        "model",
        "What: The kinds of things an AppHost can run: apps in C#, TypeScript, JavaScript, Python, Java, Go or Rust, any container image, and plain executables.\nWhy: Real systems are mixed. If the orchestrator only understood one language, you'd be back to scripts for everything else.\nWhen: Ask what the oddest thing in their local setup is. Chances are it fits in the third column.",
        el,
        2
      );
    }

    // ---------- band: aspire run ----------

    // One command starts everything: aspire run builds the AppHost, starts each resource in WaitFor order (each card
    // types its state and turns green), then every resource streams OTLP into the dashboard. Ports are synthetic.
    {
      const res = (x, logo, title, sub, wait) => ({ x, y: 0, w: 360, h: 210, logo: logoUri(logo), title, sub, lines: [[wait, "dim"], ["✓ " + (title === "cache" ? "healthy" : "running"), "ok"]] });
      const fx = flowScene({
        vw: 1640,
        vh: 470,
        label: "aspire run builds the AppHost and starts the cache. Once the cache is healthy the api starts, then the frontend once the api is up. All three send logs, traces and metrics to the dashboard over OTLP.",
        nodes: {
          run: { x: 0, y: 30, w: 330, h: 150, logo: ASPIRE_LOGO, title: "aspire run", sub: "~/shop" },
          cache: res(420, "redis", "cache", "Redis", "starting…"),
          api: res(840, "nodedotjs", "api", "Node.js", "waitFor(cache)"),
          web: res(1260, "vite", "frontend", "Vite", "waitFor(api)"),
          dash: { x: 420, y: 310, w: 1200, h: 150, logo: ASPIRE_LOGO, title: "Dashboard", sub: "https://localhost:17043", lx: 660, ly: 58, lines: [["console · logs · traces · metrics", "k"], ["3 resources reporting", "ok"]] },
        },
        edges: {
          go: { d: "M330 105 H420", token: "build" },
          c2a: { d: "M780 105 H840", token: "healthy" },
          a2w: { d: "M1200 105 H1260", token: "up" },
          o1: { d: "M600 210 V310", token: "OTLP" },
          o2: { d: "M1020 210 V310", token: "OTLP" },
          o3: { d: "M1440 210 V310", token: "OTLP" },
        },
        beats: [
          { cap: "One command. The AppHost builds, then starts what it declares.", do: [["show", "run", 0], ["light", "run", 0], ["show", "cache", 300], ["show", "api", 400], ["show", "web", 500], ["show", "dash", 600]] },
          { cap: "WaitFor in action: the API starts only after the cache reports healthy.", do: [["dim", "run", 0], ["wire", "go", 0, 700], ["light", "cache", 700], ["type", "cache", 800], ["ok", "cache", 1500], ["wire", "c2a", 1700, 700], ["light", "api", 2400], ["type", "api", 2500], ["ok", "api", 3300]] },
          { cap: "Then the frontend, once the API is up. No sleep 10 anywhere.", do: [["wire", "a2w", 200, 700], ["light", "web", 900], ["type", "web", 1000], ["ok", "web", 1700]] },
          { cap: "And the dashboard is already listening. Five terminals became one command.", do: [["wire", "o1", 0, 900], ["wire", "o2", 150, 900], ["wire", "o3", 300, 900], ["light", "dash", 1200], ["type", "dash", 1300]] },
        ],
      });
      const el = section("run", head("aspire run", ["One command starts ", em("everything")], "Containers and processes start in dependency order, and telemetry flows from the first second."), fx.el);
      slide(
        "one-command",
        "run",
        "What: An illustrative aspire run. The CLI builds the AppHost and starts the cache; the api waits for the cache to be healthy, the frontend waits for the api, and all three stream OTLP logs, traces and metrics into the dashboard.\nWhy: This is WaitFor and references from the last band, running. Ducky's five terminals and the start script with sleep 10 collapse into one command, and Ctrl+C stops all of it.\nWhen: Best place for a live demo. If you demo, run the starter template here and come back for the dashboard slide.",
        el,
        3,
        fx
      );
    }

    // The dashboard opens with the app
    {
      // [started, source, endpoint (linked when http), extra endpoints]; ports are synthetic.
      const meta = {
        api: ["Started 2m ago", "src/index.ts", "http://localhost:61207", ""],
        cache: ["Started 2m ago", "docker.io/library/redis:8.10", "tcp://localhost:61204", ""],
        frontend: ["Started 1m ago", "vite", "http://localhost:61211", "+1"],
      };
      const rows = DB_RES.map(([n, logo, type]) => {
        const [st, src, url, more] = meta[n];
        return `<div class="asp-db-row"><span class="asp-db-tile">${dbBrand(logo, 24)}</span><b>${n}</b><span class="asp-db-ty">${type}</span>` +
          `<span class="mut">${dbIc("clock", 20)}${st}</span><span class="mut">${src}</span>` +
          `<span class="url">${url.startsWith("http") ? `<u>${url}</u>` : url}${more ? `<span class="asp-db-pill">${more}</span>` : ""}</span>` +
          `<span class="act">${dbIc("stop", 24)}${dbIc("more", 24)}</span></div>`;
      }).join("");
      const el = section(
        "run",
        head("aspire run · dashboard", ["The dashboard opens ", em("with the app")], "Every resource, its state, its endpoints and its telemetry in one place."),
        html(
          "div",
          { class: "asp-db", role: "img", "aria-label": "Illustrative Aspire dashboard home page: a header with Overview, Console logs, Structured logs, Traces and Metrics tabs, and a resource list showing api (Node.js), cache (Redis) and frontend (Vite) running with their sources and endpoints." },
          dbHeader("", 1) +
            `<div class="asp-db-bd">${dbPaneTop}${rows}</div>` +
            `<div class="asp-db-ft">${dbIc("list", 20)}3<span class="r"><kbd>Ctrl + click</kbd>Add/remove<kbd>Shift + click</kbd>Select range${dbIc("more", 22)}</span></div>`
        ),
        at(2, h("p", { class: "asp-note" }, "Built on ", h("b", {}, "OpenTelemetry"), ", so the same signals work later in any OTLP backend."))
      );
      slide(
        "dashboard",
        "run",
        "What: An illustrative dashboard home page, laid out like the real one. Each resource shows its type, a running dot, when it started, where it came from (a script, a container image, a dev server) and its endpoints. The header tabs lead to console logs, structured logs, traces and metrics.\nWhy: The first question after starting an app is whether it's healthy and where it's listening. This answers both without a single docker ps.\nWhen: Reveal the tabs, then the OpenTelemetry note. Endpoint ports here are synthetic examples; demo the real dashboard if you can.",
        el,
        2
      );
    }

    // One request, every hop: distributed tracing from the first request
    {
      const col = { frontend: "#f89170", api: "#2cb7bd" };
      // [step, depth, has children, name, peer chip, resource, start %, end %, duration]; times are synthetic (48ms total).
      const spans = [
        [0, 0, 1, "GET /api/products", "", "frontend", 0, 100, "48ms"],
        [0, 1, 1, "GET /products", "", "api", 4, 96, "44.2ms"],
        [1, 2, 0, "DATA redis GET", "cache", "api", 8, 12, "1.9ms"],
        [2, 2, 0, "HTTP GET catalog", "", "api", 14, 86, "34.6ms"],
        [3, 2, 0, "DATA redis SET", "cache", "api", 88, 92, "1.6ms"],
      ];
      const bar = (a, b, c, d) => {
        const w = b - a;
        const lab = w > 40 && w < 90 ? `<em class="in" style="left:calc(${a}% + 12px)">${d}</em>` : w <= 40 ? `<em style="left:calc(${b}% + 10px)">${d}</em>` : "";
        return `<i style="left:${a}%;width:${w}%;background:${c}"></i>${lab}`;
      };
      const wf =
        `<div class="th"><span>Name</span><span>Resource</span><span class="asp-db-tl">${["0ms", "12ms", "24ms", "36ms"].map((t, i) => `<span style="left:calc(${i * 25}% + 8px)">${t}</span>`).join("")}<span style="right:8px">48ms</span></span><span>Actions</span></div>` +
        spans.map(([n, d, kids, name, chip, res, a, b, dur]) =>
          `<div data-at="${n}"><span class="asp-db-nm" style="padding-left:${d * 26}px"><span class="cv">${kids ? dbIc("chev", 20) : ""}</span><span class="mk" style="background:${col[res]}"></span>${name}${chip ? `<span class="chip">${dbBrand("redis", 18)}${chip}</span>` : ""}</span>` +
          `<span>${res}</span><span class="asp-db-tl">${bar(a, b, col[res], dur)}</span><span class="asp-db-act">${dbIc("more", 22)}</span></div>`
        ).join("");
      const side = DB_RES.map(([n, logo, type]) => `<div class="asp-db-row"><span class="asp-db-tile">${dbBrand(logo, 24)}</span><b>${n}</b><span class="asp-db-ty">${type}</span></div>`).join("");
      const el = section(
        "run",
        head("aspire run · traces", ["One request, ", em("every hop")], "Distributed traces show where the time goes, across languages and containers."),
        html(
          "div",
          { class: "asp-db", role: "img", "aria-label": "Illustrative Aspire dashboard trace detail for frontend GET /api/products: the frontend calls the api, which reads the Redis cache, spends most of the 48 milliseconds fetching the catalog, then writes the cache." },
          dbHeader("traces") +
            `<div class="asp-db-split"><div class="asp-db-side">${dbPaneTop}${side}</div><div class="asp-db-main">` +
            `<div class="asp-db-crumb"><span class="asp-db-back">${dbIc("back", 22)}Traces</span><b>frontend: GET /api/products</b><small>4f1c9a2</small></div>` +
            `<div class="asp-db-sum">Trace detail <b>9:41:07.215 AM</b><span>Duration <b>48ms</b></span><span>Resources <b>3</b></span><span>Depth <b>3</b></span><span>Total spans <b>5</b></span></div>` +
            `<div class="asp-db-wf">${wf}</div></div></div>`
        ),
        at(4, h("p", { class: "asp-note" }, "The slow span is visible ", h("b", {}, "the first time you run the app"), ", before anyone files a bug."))
      );
      slide(
        "traces",
        "run",
        "What: An illustrative trace detail page, laid out like the real dashboard. The frontend proxies GET /api/products to the api, the api checks the Redis cache, misses, fetches the catalog and writes the result back. Bars are coloured by resource.\nWhy: Seeing the whole request across processes is usually a production luxury. Aspire gives it to you on your laptop from the first run.\nWhen: Reveal spans one at a time and stop on the long catalog fetch. Ask who has debugged that with console.log. Timings are synthetic.",
        el,
        4
      );
    }

    // Callback: Wednesday's failed checkout from #five-terminals, replayed as one trace. A trace id flies hop to hop,
    // each resource lights and types the line it logged, and the database turns red where the request died.
    {
      const fx = flowScene({
        vw: 1640,
        vh: 540,
        label: "Order 8812's checkout replayed as one trace: the frontend calls the api, which queues the order for the worker, which writes to Postgres and hits a deadlock. Redis is not part of this request.",
        nodes: {
          web: { x: 0, y: 30, w: 370, h: 210, logo: logoUri("vite"), title: "web", sub: ":3000", lines: [["ready in 612 ms", "dim"], ["POST /api/orders failed", "hit"]] },
          api: { x: 423, y: 30, w: 370, h: 210, logo: logoUri("nodedotjs"), title: "api", sub: ":5000", lines: [["GET /orders 200 41ms", "dim"], ["POST /orders 500 3012ms", "hit"]] },
          worker: { x: 847, y: 30, w: 370, h: 210, logo: logoUri("nodedotjs"), title: "worker", sub: "queue: orders", lines: [["Polling queue orders", "dim"], ["retry 3/3 order 8812", "hit"]] },
          db: { x: 1270, y: 30, w: 370, h: 210, logo: logoUri("postgresql"), title: "postgres", sub: "orders db", lines: [["LOG: checkpoint done", "dim"], ["ERROR: deadlock detected", "err"]] },
          redis: { x: 847, y: 330, w: 370, h: 110, logo: logoUri("redis"), title: "redis", sub: "not in this trace", cls: "ghost" },
        },
        edges: {
          a: { d: "M370 135 H423", token: "9b3e71d" },
          b: { d: "M793 135 H847", token: "9b3e71d" },
          c: { d: "M1217 135 H1270", token: "9b3e71d" },
        },
        extra: `<g data-sel="sum"><rect x="270" y="470" width="1100" height="64" rx="32" class="af-sum"/><text x="820" y="512" class="af-sumt">trace 9b3e71d · 4 resources · 3.0 s · 1 error span: postgres</text></g>`,
        beats: [
          { cap: "Wednesday, 16:00. Order 8812 failed, and its clues sat in four of five terminals.", do: [["show", "web", 0], ["show", "api", 120], ["show", "worker", 240], ["show", "db", 360], ["show", "redis", 480], ["type", "web", 500], ["type", "api", 500], ["type", "worker", 500], ["type", "db", 500]] },
          { cap: "Now replay it with a trace id. The frontend's request carries it to the api…", do: [["light", "web", 0], ["wire", "a", 300, 1000], ["light", "api", 1300]] },
          { cap: "…the api queues the order, and the worker picks it up with the same id…", do: [["dim", "web", 0], ["wire", "b", 200, 1000], ["light", "worker", 1200]] },
          { cap: "…and the worker's write dies in Postgres. That's the bug.", do: [["dim", "api", 0], ["wire", "c", 200, 1000], ["bad", "db", 1200], ["light", "db", 1200]] },
          { cap: "Same bug as Wednesday. One trace instead of five terminals, found in one click.", do: [["dim", "worker", 0], ["on", "sum", 200]] },
        ],
      });
      const el = section("run", head(week(2, "Wednesday 16:00 · replayed"), ["Wednesday's bug, in ", em("one trace")], "The same failed checkout, now with OpenTelemetry. One id ties every hop together."), fx.el);
      slide(
        "checkout-trace",
        "run",
        "What: A callback to the five-terminals slide. The same illustrative failure, order 8812, replayed as one distributed trace: the trace id travels from the frontend to the api, through the orders queue to the worker, and into Postgres, where the deadlock is the one error span. Redis sat in its own terminal on Wednesday; the trace shows it was never part of this request.\nWhy: This is the payoff for Ducky's Wednesday. The audience saw the clues scattered by hand; now they watch correlation do it for them, which is what makes the dashboard click.\nWhen: First beat is the recap, then one click per hop. Pause on the red card, then land the summary pill. Values are illustrative.",
        el,
        4,
        fx
      );
    }

    // The dashboard runs on its own: a standalone OTLP collector and viewer
    {
      const el = section(
        "run sym",
        head("Standalone dashboard", ["The dashboard runs ", em("on its own")], "It's an OpenTelemetry collector and viewer. Point any OTLP exporter at it, no AppHost required."),
        h(
          "div",
          { class: "asp-cols wide" },
          term("~/any-app", [
            L(0, `<span class="p">$</span> aspire dashboard run`),
            L(0, `<span class="ok">  ✓</span> <span class="d">UI         http://localhost:18888</span>`),
            L(0, `<span class="ok">  ✓</span> <span class="d">OTLP/gRPC  http://localhost:4317</span>`),
            L(0, `<span class="ok">  ✓</span> <span class="d">OTLP/HTTP  http://localhost:4318</span>`),
            L(1, `<span class="d"># or skip the CLI: it ships on MCR</span>`),
            L(1, `<span class="p">$</span> docker run -p 18888:18888 \\`),
            L(1, `    -p 4317:18889 -p 4318:18890 \\`),
            L(1, `    mcr.microsoft.com/aspire/dashboard`),
          ]),
          h(
            "div",
            { class: "asp-grid4 asp-sig" },
            at(0, card("Traces", null, p("Waterfalls across every service and language."))),
            at(0, card("Metrics", null, p("Counters, histograms and live charts."))),
            at(0, card("Structured logs", null, p("Filter by level, resource or any attribute."))),
            at(2, card("GenAI", null, p("Prompts, tool calls, responses and tokens per call.")))
          )
        ),
        at(2, h("p", { class: "asp-note" }, "Python, Node.js, Go, Java or .NET: ", h("b", {}, "any OpenTelemetry SDK"), " lights it up. Keep your compose file and just set ", code("OTEL_EXPORTER_OTLP_ENDPOINT"), "."))
      );
      slide(
        "dashboard-standalone",
        "run",
        "What: The Aspire dashboard also runs without an AppHost, from aspire dashboard run or the mcr.microsoft.com/aspire/dashboard container image. It receives OTLP over gRPC and HTTP and shows traces, metrics, structured logs and GenAI calls.\nWhy: Teams that aren't ready to adopt an AppHost can still get a local telemetry UI today, with their existing docker compose and startup scripts. Apps still need OpenTelemetry instrumentation; the dashboard only receives it.\nWhen: Reveal the CLI start, then the container image, then GenAI. The dashboard is secured with a browser token by default; mention --allow-anonymous only for local development.",
        el,
        2
      );
    }

    // Start it, wait for it, ask about it: the CLI as a loop for people and scripts
    {
      const el = section(
        "run sym",
        head("aspire run · the CLI", ["Start it, wait for it, ", em("ask about it")], "The same commands work for you, for CI and for coding agents."),
        h(
          "div",
          { class: "asp-cols" },
          term("~/shop", [
            L(0, `<span class="p">$</span> aspire start`),
            L(0, `<span class="d">  AppHost running in the background</span>`),
            L(1, `<span class="p">$</span> aspire wait api`),
            L(1, `<span class="ok">  ✓</span> <span class="d">api is healthy</span>`),
            L(2, `<span class="p">$</span> aspire describe`),
            L(2, `<span class="p">$</span> aspire logs api`),
            L(2, `<span class="p">$</span> aspire otel traces`),
            L(3, `<span class="p">$</span> aspire stop`),
          ]),
          h(
            "div",
            { class: "asp-body" },
            at(0, card(code("aspire start"), null, p("Runs the AppHost in the background and gives your terminal back."))),
            at(1, card(code("aspire wait"), null, p("Blocks until a resource is healthy. Perfect for scripts and tests."))),
            at(2, card(code("describe · logs · otel"), null, p("Resources, console output and telemetry, with JSON output when a tool is reading.")))
          )
        )
      );
      slide(
        "cli-loop",
        "run",
        "What: The background loop of the Aspire CLI: start the AppHost, wait for a resource to be healthy, then describe resources, read logs and query traces, and stop.\nWhy: The dashboard is for people. These commands give scripts, CI jobs and coding agents the same view, with structured output.\nWhen: Use this slide to bridge into agents. Mention that every command here also accepts a JSON format option.",
        el,
        3
      );
    }

    // F5 in VS Code, status in the tray: the extension and aspire tray wrap the same CLI
    {
      const el = section(
        "run sym",
        head("aspire run · tooling", [h("kbd", { class: "asp-key" }, "F5"), " in your editor, ", em("status in the tray")], "The VS Code extension, its MCP server and aspire tray all sit on the same CLI."),
        h(
          "div",
          { class: "asp-cols" },
          h(
            "div",
            { class: "asp-body" },
            at(0, card("VS Code", "The Aspire extension", p("Press ", h("kbd", { class: "asp-key" }, "F5"), " to run and debug the whole AppHost, with breakpoints in C#, TypeScript, Python, Go, Java and the browser."))),
            at(1, card("Command palette", "New, init, add integration", p("Scaffold an app, add integrations and install the CLI without leaving the editor. The extension's own tools let Copilot start the AppHost.")))
          ),
          h(
            "div",
            { class: "asp-body" },
            at(2, card("MCP", "The Aspire MCP server", p("The extension registers it for each AppHost, running ", code("aspire agent mcp"), ". Agents list resources, read logs and traces, and search aspire.dev."))),
            at(3, card(code("aspire tray · preview"), "Your apps at a glance", p("Run ", code("aspire tray start"), " for a status icon and one panel for your running, pinned and recent AppHosts.")))
          )
        )
      );
      slide(
        "tooling",
        "run",
        "What: The Aspire extension for VS Code (aka.ms/aspire/vscode), the Aspire MCP server it registers for each AppHost (aspire agent mcp), and aspire tray, a preview system tray app. All of them drive the same Aspire CLI. The extension's own language model tools are separate from the MCP server's tools for resources, logs, traces and docs.\nWhy: Not everyone lives in a terminal. F5 debugging across languages and a tray icon that shows which AppHosts are running remove the last reasons to keep a terminal open.\nWhen: Show the editor side first, then MCP, then the tray. Call out that aspire tray is a preview.",
        el,
        3
      );
    }

    // aspire tray: the status icon and panel, drawn from the shared tray panel scene
    {
      // 16-unit glyphs from src/Aspire.Tray/Common/TrayPanelGlyphs.cs
      const g = (d, extra = "") => html("span", { class: "btn" }, `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>${extra}`);
      const G = {
        ext: `<path d="M7 3.25H4.75a1.5 1.5 0 0 0-1.5 1.5v6.5a1.5 1.5 0 0 0 1.5 1.5h6.5a1.5 1.5 0 0 0 1.5-1.5V9M9.5 3.25h3.25V6.5M12.5 3.5l-5 5"/>`,
        stop: `<rect x="4.25" y="4.25" width="7.5" height="7.5" rx="1.5" fill="currentColor" stroke="none"/>`,
        play: `<path d="M5.25 3.75 12.25 8 5.25 12.25Z" fill="currentColor"/>`,
        more: `<g fill="currentColor" stroke="none"><circle cx="3.5" cy="8" r="1.3"/><circle cx="8" cy="8" r="1.3"/><circle cx="12.5" cy="8" r="1.3"/></g>`,
        gear: `<circle cx="8" cy="8" r="6" stroke-dasharray="2.4 2.3" stroke-width="2.2"/><circle cx="8" cy="8" r="4.6" stroke-width="1.2"/><circle cx="8" cy="8" r="2.1" stroke-width="1.4"/>`,
        globe: `<circle cx="8" cy="8" r="5.75" stroke-width="1.3"/><path d="M8 2.25c-2.9 1.95-2.9 9.55 0 11.5 2.9-1.95 2.9-9.55 0-11.5M2.25 8h11.5" stroke-width="1.3"/>`,
        power: `<path d="M5.25 3.74A5.5 5.5 0 1 0 10.75 3.74M8 2v5.5"/>`,
        win: `<rect x="2.25" y="3" width="11.5" height="10" rx="1.75" stroke-width="1.4"/><path d="M2.25 6h11.5" stroke-width="1.4"/>`,
        folder: `<path d="M2.25 4.75c0-.83.67-1.5 1.5-1.5h2.5l1.5 1.5h4.5c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5h-8.5c-.83 0-1.5-.67-1.5-1.5Z" stroke-width="1.4"/>`,
        copy: `<rect x="5.75" y="5.75" width="7.5" height="7.5" rx="1.5" stroke-width="1.4"/><path d="M10.25 3.25h-5.5c-.83 0-1.5.67-1.5 1.5v5.5" stroke-width="1.4"/>`,
        pin: `<path d="M5.25 2.75h5.5M6.5 2.75v4l-2 2.5h7l-2-2.5v-4M8 9.25v4.25" stroke-width="1.4"/>`,
        right: `<path d="M6.25 4.5 9.75 8l-3.5 3.5"/>`,
      };
      const ico = d => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
      // Status glyphs differ by shape as well as colour: a check on green (healthy), an outlined stop (stopped).
      const healthy = `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C46E"/><path d="M6 10.2l2.7 2.7L14 7.6" fill="none" stroke="#1C1C1E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const stopped = `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.25" fill="none" stroke="#8E8E96" stroke-width="1.5"/><rect x="7" y="7" width="6" height="6" rx="1" fill="#8E8E96"/></svg>`;
      const row = (cls, glyph, name, detail, btns) =>
        h("div", { class: "row " + cls }, html("span", {}, glyph).firstChild, h("div", { class: "nm" }, h("b", {}, name), h("span", { class: "dt" }, detail)), h("div", { class: "btns" }, ...btns));
      const act = (d, label, tail) => html("div", {}, `${ico(d)}<span>${label}</span>${tail ? `<span class="chev">${ico(tail)}</span>` : ""}`);
      const panel = h(
        "div",
        { class: "asp-trayp" },
        h("div", { class: "hd" }, h("img", { src: ASPIRE_LOGO, alt: "" }), h("b", {}, "Aspire"), h("i"), h("span", {}, "1 running")),
        h(
          "div",
          { class: "list" },
          h("div", { class: "sh" }, "RUNNING"),
          row("hot", healthy, "Shop", "Running · shop/Shop.AppHost", [g(G.ext), g(G.stop), g(G.more)]),
          h("div", { class: "acts" }, act(G.win, "Open in", G.right), act(G.folder, "Show in File Explorer"), act(G.copy, "Copy path"), act(G.pin, "Pin")),
          h("div", { class: "sh" }, "PINNED"),
          row("", stopped, "storefront", "Stopped · src/storefront", [g(G.play), g(G.more)]),
          html("div", { class: "sh" }, `<span>RECENT · 2</span>${ico(G.right).replace("<svg", '<svg width="20" height="20"')}<span class="clr">Clear</span>`)
        ),
        h("div", { class: "ft" }, g(G.gear), g(G.globe), g(G.power))
      );
      const el = section(
        "run sym",
        head("aspire run · tray · preview", ["Every AppHost, ", em("one click away")], "Run aspire tray start once. The icon shows what's running; the panel lets you act on it."),
        h(
          "div",
          { class: "asp-tray" },
          h(
            "div",
            { class: "asp-body" },
            at(0, card(code("aspire tray start"), "Status next to your clock", p("A green dot while AppHosts run. Amber while one starts or needs attention."))),
            at(1, card("The panel", "Running, pinned and recent", p("Each AppHost shows a health glyph, its status and its folder."))),
            at(2, card("One AppHost", "Open, stop, or jump to the code", p("Open the dashboard or stop it, then open in your editor, reveal or copy the path, or pin it.")))
          ),
          h(
            "div",
            { class: "asp-trayd" },
            panel,
            h("div", { class: "asp-traytip" }, "Aspire\nAppHosts running"),
            h("div", { class: "asp-traybar" }, h("div", { class: "asp-trayico" }, h("img", { src: ASPIRE_LOGO, alt: "Aspire tray icon" }), h("i")), h("div", { class: "clock" }, "4:20 PM", h("br"), (d => (d.setDate(d.getDate() - 1), `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`))(new Date())))
          )
        )
      );
      slide(
        "tray",
        "run",
        "What: aspire tray, a preview companion bundled with the Aspire CLI. aspire tray start puts the Aspire icon in the system tray or menu bar with a status dot: green while AppHosts run, amber while one starts or needs attention. The panel lists Running, Pinned and Recent AppHosts with status glyphs and folders. Hovering a running row shows Open dashboard, Stop and More; More opens Open in, Show in File Explorer (Finder on macOS), Copy path and Pin. The AppHost names here are illustrative.\nWhy: Developers juggle several AppHosts across repos. The tray answers 'what's running and where is the dashboard?' without hunting for a terminal, and quitting the tray leaves AppHosts running.\nWhen: Step through icon, panel, then the row actions. Call out that it is a preview and that the panel is drawn the same on Windows and macOS.",
        el,
        2
      );
    }

    // ---------- band: integrations ----------

    // Add a dependency in one line
    {
      const el = section(
        "integrate sym",
        head("Integrations", ["Add a dependency in ", em("one line")], null),
        h(
          "div",
          { class: "asp-cols" },
          term("~/shop", [
            L(0, `<span class="p">$</span> aspire add postgresql`),
            L(0, `<span class="d">  Added the PostgreSQL hosting integration</span>`),
            L(0, `<span class="d">  to the AppHost.</span>`),
          ]),
          html(
            "pre",
            { class: "asp-code", "data-lang": "cs" },
            L(1, `<span class="t">var</span> db = builder.<span class="k">AddPostgres</span>(<span class="s">"pg"</span>)`) +
              L(1, `    .<span class="k">WithDataVolume</span>()`) +
              L(1, `    .<span class="k">AddDatabase</span>(<span class="s">"catalog"</span>);`) +
              L(1) +
              L(2, `api.<span class="k">WithReference</span>(db).<span class="k">WaitFor</span>(db);`)
          )
        ),
        h(
          "div",
          { class: "asp-cols three" },
          at(1, card("Defaults", "Image, port and health check", p("The integration knows how Postgres starts and when it's ready."))),
          at(2, card("Wiring", "Connection details flow in", p("The API gets its connection string the same way it got the cache."))),
          at(2, card("Data", "Volumes keep your data", p("Restart the app without losing the rows you seeded.")))
        )
      );
      slide(
        "aspire-add",
        "integrate",
        "What: aspire add installs a hosting integration into the AppHost. Then a few lines add Postgres with a data volume and a database, and reference it from the API.\nWhy: Integrations carry the knowledge that used to live in compose files and wiki pages: image tags, ports, health checks and connection formats.\nWhen: Reveal the code, then the three cards. If you're demoing, add Postgres live and rerun.",
        el,
        2
      );
    }

    // Integrations cover the usual suspects
    {
      const rows = [
        ["Data", ["postgresql", "redis", "mongodb", "mysql", "oracle", "qdrant", "milvus", "sqlite"]],
        ["Messaging · AI", ["rabbitmq", "apachekafka", "natsdotio", "openai", "ollama", "keycloak", "dapr", "minio"]],
        ["Platforms", ["docker", "podman", "kubernetes", "aws", "python", "nodedotjs", "vite", "go", "dotnet", "java", "rust", "nuxt"]],
      ];
      const tile = slug => h("div", { class: "asp-logo", title: LOGOS[slug][0] }, h("i", { innerHTML: logoSvg(slug) }), h("span", {}, LOGOS[slug][0]));
      const wall = h(
        "div",
        { class: "asp-wall" },
        rows.map(([name, slugs], i) =>
          at(
            i,
            h(
              "div",
              { class: "asp-wrow" },
              h("b", {}, name),
              h(
                "div",
                { class: "asp-wview" },
                // Constant speed: duration scales with the row length; the middle row drifts the other way.
                h("div", { class: "asp-wtrack" + (i === 1 ? " rev" : ""), style: `--dur: ${slugs.length * 4.2}s` }, [0, 1, 2].flatMap(() => slugs.map(tile)))
              )
            )
          )
        )
      );
      const el = section(
        "integrate sym",
        head("Integrations", ["Integrations cover the ", em("usual suspects")], "Browse the catalog on aspire.dev or search it from the terminal."),
        h(
          "div",
          { class: "asp-body" },
          wall,
          at(3, h("p", { class: "asp-note" }, "Missing one? A ", h("b", {}, "container"), " or an ", h("b", {}, "executable"), " is always a resource, and community integrations fill the gaps."))
        )
      );
      slide(
        "integration-catalog",
        "integrate",
        "What: A sample of the integration catalog grouped as data, messaging, AI and platform. The full list lives at aspire.dev/integrations, and aspire integration search queries it from the terminal.\nWhy: The developer in the room wants to know if their stack is covered before they care about anything else.\nWhen: Reveal the groups and ask what's missing. The fallback line answers most of those questions.",
        el,
                3
      );
    }

    // Or point at what already exists: external services, connection strings, and Azure resources marked as existing.
    // Every line is visible from the start; each step lifts the lines its card explains (data-spot) and dims the rest.
    {
      const S = (spot, markup) => `<span class="ln" data-at="0"${spot ? ` data-spot="${spot}"` : ""}>${markup || " "}</span>`;
      const ts =
        S("0", `<span class="t">const</span> paymentsUrl = <span class="t">await</span> builder.<span class="k">addParameter</span>(<span class="s">"payments-url"</span>);`) +
        S("0", `<span class="t">const</span> payments = <span class="t">await</span> builder`) +
        S("0", `    .<span class="k">addExternalService</span>(<span class="s">"payments"</span>, paymentsUrl);`) +
        S() +
        S("1", `<span class="t">const</span> orders = <span class="t">await</span> builder.<span class="k">addConnectionString</span>(<span class="s">"orders"</span>);`) +
        S() +
        S("", `<span class="t">const</span> api = <span class="t">await</span> builder.<span class="k">addNodeApp</span>(<span class="s">"api"</span>, <span class="s">"./api"</span>, <span class="s">"src/index.ts"</span>)`) +
        S("0", `    .<span class="k">withReference</span>(payments)`) +
        S("1", `    .<span class="k">withReference</span>(orders);`);
      const az =
        S("2", `<span class="t">const</span> busName = <span class="t">await</span> builder.<span class="k">addParameter</span>(<span class="s">"bus-name"</span>);`) +
        S("2", `<span class="t">const</span> bus = <span class="t">await</span> builder.<span class="k">addAzureServiceBus</span>(<span class="s">"messaging"</span>);`) +
        S("2", `<span class="t">await</span> bus.<span class="k">asExisting</span>(busName);  <span class="c">// or run/publishAsExisting</span>`) +
        S() +
        S("2", `<span class="t">await</span> api.<span class="k">withReference</span>(bus);`);
      const el = section(
        "integrate",
        head("Integrations · apphost.mts", ["Or connect to what ", em("already exists")], "Shared databases, team APIs and Azure resources join the model without a new container."),
        h(
          "div",
          { class: "asp-cols code" },
          h("div", { class: "asp-body asp-spotcode" }, html("pre", { class: "asp-code", "data-lang": "ts" }, ts), html("pre", { class: "asp-code", "data-lang": "ts" }, az)),
          h(
            "div",
            { class: "asp-body" },
            at(0, card(code("addExternalService"), "A URL with a name", p("The API finds the payments service by name, the same way it finds the cache."))),
            at(1, card(code("addConnectionString"), "Your existing database", p("Read from configuration, so each developer can point at their own copy."))),
            at(2, card(code("asExisting"), "Use what's provisioned", p("Point at the Azure resource you already have. ", code("runAsExisting"), " for local runs only, ", code("publishAsExisting"), " for deployments only.")))
          )
        )
      );
      slide(
        "external-services",
        "integrate",
        "What: Resources Aspire doesn't create. A parameter holds the payments URL and addExternalService gives it a name; addConnectionString reads an existing database's connection string from configuration; an Azure Service Bus marked asExisting points at the bus that's already provisioned. Each step lights the lines its card explains.\nWhy: Most teams have a shared database, a partner API or Azure resources they can't recreate. Those still belong in the model, so service discovery and config stay in one place.\nWhen: One click per card. Ask who has a staging database everyone connects to. On the Azure card: asExisting applies to run and publish, runAsExisting only to local runs, publishAsExisting only to deployments; each also takes an optional resource group.",
        el,
        2
      );
    }
    // ---------- band: agents ----------

    // Your agent sees what you see
    {
      const el = section(
        "agents sym",
        head("Agents", ["Your agent sees ", em("what you see")], "Aspire hands coding agents the context they usually have to guess."),
        h(
          "div",
          { class: "asp-cols three" },
          at(0, card("AppHost", "The architecture", p("Services, dependencies and references, read from code instead of inferred from folders."), h("div", { class: "asp-chips" }, h("span", {}, "apphost.mts")))),
          at(1, card("Runtime", "The live state", p("Which resources are running, healthy or failing right now."), h("div", { class: "asp-chips" }, h("span", {}, "aspire describe")))),
          at(2, card("Telemetry", "The evidence", p("Logs, traces and errors from the exact request that broke."), h("div", { class: "asp-chips" }, h("span", {}, "aspire otel"))))
        ),
        at(3, h("div", { class: "asp-body" }, tools("copilot", "claude", "opencode", "vscode"), h("p", { class: "asp-note" }, "Any agent that can run the CLI or speak MCP.")))
      );
      slide(
        "agent-context",
        "agents",
        "What: Three kinds of context Aspire gives a coding agent: the AppHost for architecture, the runtime for live state and telemetry for evidence.\nWhy: An agent that can read the failing trace fixes the bug. One that can only read source code guesses, and you review the guess.\nWhen: Reveal the three columns, then the agent list. Keep it practical; this is about debugging, not hype.",
        el,
        3
      );
    }

    // Callback: Thursday. Ducky asks a coding agent to fix order 8812; the agent reads the failing trace through the
    // CLI, opens the code the error span points at, verifies with aspire start and wait, and hands back a fix with evidence.
    {
      const fx = flowScene({
        vw: 1640,
        vh: 540,
        label: "Ducky asks a coding agent to fix order 8812. The agent queries the failing trace with aspire otel traces, opens the worker code the error span points at, fixes the lock order, restarts and waits with aspire start and aspire wait, replays the checkout successfully and returns the fix with the trace to Ducky.",
        nodes: {
          ducky: { x: 0, y: 10, w: 400, h: 200, logo: DUCKY, title: "Ducky", sub: "Thursday 10:00", lines: [["Fix the failed checkout,"], ["order 8812."]] },
          agent: { x: 0, y: 340, w: 400, h: 120, logo: AGENT_MARK, title: "Coding agent", sub: "any agent with the CLI" },
          otel: { x: 520, y: 320, w: 500, h: 200, logo: ASPIRE_LOGO, title: "aspire otel traces", sub: "the failing request", lines: [["9b3e71d POST /orders 3.0s", "k"], ["postgres: deadlock detected", "err"]] },
          code: { x: 1140, y: 320, w: 500, h: 200, logo: logoUri("nodedotjs"), title: "worker/orders.ts", sub: "where the span points", lines: [["- UPDATE stock; INSERT order", "err"], ["+ lock rows in a fixed order", "ok"]] },
          verify: { x: 1140, y: 10, w: 500, h: 200, logo: ASPIRE_LOGO, title: "aspire start · wait", sub: "replay the checkout", lines: [["POST /orders 201 84ms", "ok"], ["0 error spans", "ok"]] },
        },
        edges: {
          ask: { d: "M200 210 V340", token: "prompt" },
          read: { d: "M400 400 H520", token: "traces" },
          open: { d: "M1020 420 H1140", token: "span" },
          run: { d: "M1390 320 V210", token: "aspire start" },
          back: { d: "M1140 110 H400", token: "fix + trace", label: "a one-file fix, with its evidence", lx: 770, ly: 92 },
        },
        beats: [
          { cap: "Thursday. Ducky hands the failed checkout to a coding agent.", do: [["show", "ducky", 0], ["light", "ducky", 0], ["type", "ducky", 300], ["show", "agent", 600], ["show", "otel", 750], ["show", "code", 900], ["show", "verify", 1050]] },
          { cap: "The agent doesn't guess from source. It asks Aspire for the failing trace.", do: [["dim", "ducky", 0], ["wire", "ask", 0, 700], ["light", "agent", 700], ["wire", "read", 900, 800], ["light", "otel", 1700], ["type", "otel", 1800], ["bad", "otel", 2600]] },
          { cap: "The error span names the worker's write, so that's the only file it opens.", do: [["dim", "agent", 0], ["wire", "open", 200, 800], ["light", "code", 1000], ["type", "code", 1100]] },
          { cap: "It restarts the app, waits for the worker and replays the checkout. Green.", do: [["dim", "code", 0], ["wire", "run", 200, 800], ["light", "verify", 1000], ["type", "verify", 1100], ["ok", "verify", 2000]] },
          { cap: "Ducky reviews a one-file fix that arrives with its proof. Wednesday's lost afternoon took minutes.", do: [["dim", "verify", 0], ["wire", "back", 200, 1300], ["light", "ducky", 1500], ["ok", "ducky", 1500]] },
        ],
      });
      const el = section("agents", head(week(3, "Thursday 10:00"), ["An agent fixes it ", em("from the trace")], "Same bug, same CLI you use. The agent reads evidence instead of guessing."), fx.el);
      slide(
        "agent-fix",
        "agents",
        "What: An illustrative agent session that closes Ducky's Wednesday bug. Ducky asks a coding agent to fix the failed checkout for order 8812. The agent runs aspire otel traces, finds the deadlock in the error span, opens the worker code that span points at, changes the lock order, restarts with aspire start, waits for the worker with aspire wait, replays the checkout and returns a one-file fix with the trace.\nWhy: The agents band's thesis in one story: architecture, live state and telemetry turn an agent from a guesser into a debugger, using the same commands a developer would run.\nWhen: One click per hop. Pause on the red trace card, then on the green verify card. The fix and timings are illustrative.",
        el,
        4,
        fx
      );
    }

    // aspire agent init wires it up
    {
      const el = section(
        "agents",
        head("Agents", [em("aspire agent init"), " wires it up"], null),
        h(
          "div",
          { class: "asp-cols wide" },
          h(
            "div",
            { class: "asp-body" },
            term("~/shop", [
              L(0, `<span class="p">$</span> aspire agent init`),
              L(1, `<span class="d">  Select agents:</span>  GitHub Copilot, Claude Code`),
              L(1, `<span class="d">  Select skills:</span>  aspire`),
              L(2, `<span class="ok">  ✓</span> <span class="d">Aspire plugin enabled</span>`),
              L(2, `<span class="ok">  ✓</span> <span class="d">Workflow skills installed</span>`),
            ]),
            // Call to action: the agents it works with, then where to read more (vertical links, URL without https://).
            at(
              2,
              h(
                "div",
                { class: "asp-cta" },
                h("div", { class: "asp-lbl" }, "Works with"),
                tools("copilot", "claude", "opencode", "vscode"),
                h("div", { class: "asp-lbl" }, "Learn more"),
                ...[
                  ["https://aspire.dev/get-started/ai-coding-agents/", "aspire.dev/get-started/ai-coding-agents"],
                  ["https://aspire.dev/get-started/aspire-skills/", "aspire.dev/get-started/aspire-skills"],
                ].map(([href, text]) => h("a", { class: "asp-cta-link", href, target: "_blank", rel: "noopener" }, h("img", { src: ASPIRE_LOGO, alt: "" }), h("span", {}, text)))
              )
            )
          ),
          h(
            "div",
            { class: "asp-body" },
            at(1, card("Skills", "Teach the CLI", p("Agents learn to start, wait, describe and read logs the way you would."))),
            at(2, card("MCP", "Optional runtime tools", p("Add ", code("--mcp"), " for direct access to resources and telemetry.")))
          )
        )
      );
      slide(
        "agent-init",
        "agents",
        "What: aspire agent init detects your coding agents and enables the Aspire plugin and workflow skills. MCP is optional and added with a flag.\nWhy: The setup is one command, and new projects created with aspire new or aspire init are offered it automatically.\nWhen: Demo it if you have an agent installed. Otherwise point to the AI coding agents page on aspire.dev and move on to deployment.",
        el,
        2
      );
    }

    // Every skill runs on the aspire CLI: the agent's request drops through skills and MCP to the CLI, which answers
    // from the live app (describe, logs, otel) and from aspire.dev (docs and API search).
    {
      const fx = flowScene({
        vw: 1640,
        vh: 480,
        label: "A coding agent calls the aspire CLI through skills or MCP. The CLI answers questions about the running app with describe and otel, and questions about Aspire itself with docs search against aspire.dev.",
        nodes: {
          agent: { x: 0, y: 170, w: 380, h: 140, logo: AGENT_MARK, title: "Your agent", sub: "skills · MCP" },
          cli: { x: 500, y: 150, w: 470, h: 180, logo: ASPIRE_LOGO, title: "aspire", sub: "one CLI, one source of truth", lines: [["agent mcp · agent init", "dim"]] },
          app: { x: 1060, y: 0, w: 580, h: 210, logo: logoUri("nodedotjs"), title: "your app", sub: "live state, logs and traces", lines: [["$ aspire describe", "k"], ["cache ✓  api ✓  worker ✓", "ok"]] },
          docs: { x: 1060, y: 270, w: 580, h: 210, logo: ASPIRE_LOGO, title: "aspire.dev", sub: "live docs and API reference", lines: [["$ aspire docs search redis", "k"], ["today's API, not training data", "ok"]] },
        },
        edges: {
          call: { d: "M380 240 H500", token: "MCP" },
          app: { d: elbow(970, 220, 1060, 105, 1000), token: "describe" },
          docs: { d: elbow(970, 260, 1060, 375, 1000), token: "docs search" },
        },
        beats: [
          { cap: "Skills and MCP are thin layers. Underneath, the agent runs the aspire CLI.", do: [["show", "agent", 0], ["light", "agent", 0], ["show", "app", 300], ["show", "docs", 400], ["wire", "call", 500, 800], ["light", "cli", 1300], ["type", "cli", 1400]] },
          { cap: "Ask about the app: live resources, logs and traces, never a stale README.", do: [["dim", "agent", 0], ["wire", "app", 200, 900], ["light", "app", 1100], ["type", "app", 1200]] },
          { cap: "Ask about Aspire: today's docs and API reference, fetched at the moment of use.", do: [["dim", "app", 0], ["wire", "docs", 200, 900], ["light", "docs", 1100], ["type", "docs", 1200]] },
        ],
      });
      const el = section("agents sym", head("Agents · CLI", ["Every skill runs on the ", em("aspire CLI")], "Skills and MCP call the same commands you type, so you can rerun anything the agent did."), fx.el);
      slide(
        "agent-cli",
        "agents",
        "What: Aspire's agent skills and its MCP server are thin layers over the aspire CLI. The same commands report the running app (describe, wait, logs, otel) and query aspire.dev live (docs search and get, api search and get).\nWhy: Agents guess when their training data is older than the framework. Querying the live docs and API reference at the moment of use closes that gap, and anything the agent does you can rerun yourself, which is exactly what the agent did for Ducky's checkout.\nWhen: One click per branch. If there's time, run aspire docs search redis in a terminal to show it.",
        el,
        2,
        fx
      );
    }
    // The extension hands agents real tools: VS Code language model tools plus the aspire agent mcp server
    {
      const GROUPS = [
        ["Lifecycle", ["aspire_apphost_start", "aspire_apphost_stop"], ["list_apphosts", "select_apphost", "wait_for_resources", "execute_resource_command"]],
        ["Debug", ["aspire_resource_debug", "aspire_list_debug_sessions", "aspire_debug_session_status", "aspire_hot_reload_status"], []],
        ["Diagnostics", ["aspire_explain_launch_failure", "aspire_open_output"], ["doctor", "list_resources", "refresh_tools"]],
        ["Observability", ["aspire_open_dashboard"], ["list_console_logs", "list_structured_logs", "list_traces", "list_trace_structured_logs"]],
        ["Docs", [], ["list_integrations", "list_docs", "search_docs", "get_doc"]],
      ];
      const cell = (n, names) => at(n, h("div", { class: "cell" }, ...names.map(code)));
      const el = section(
        "agents sym",
        head("agents · editor tools", ["Your agent gets ", em("the controls you have")], "The VS Code extension adds its own tools and the Aspire MCP server."),
        h(
          "div",
          { class: "asp-tt" },
          h("div", { class: "th" }),
          h("div", { class: "th" }, h("img", { src: VSCODE_LOGO, alt: "" }), "VS Code tools", h("small", {}, "9")),
          at(1, h("div", { class: "th" }, aspireLogo(), "Aspire MCP server", h("small", {}, "aspire agent mcp"))),
          ...GROUPS.flatMap(([g, vs, mcp]) => [h("div", { class: "grp" }, g), cell(0, vs), cell(1, mcp)])
        ),
        at(2, h("p", { class: "asp-note" }, "Copilot, Claude Code or any MCP client sees ", h("b", {}, "your running app"), ", not a guess from a README."))
      );
      slide(
        "editor-tools",
        "agents",
        "What: The Aspire extension for VS Code contributes nine language model tools (start and stop the AppHost, attach the debugger, session and hot reload status, explain a launch failure, open the dashboard or output) and registers the Aspire MCP server, which runs aspire agent mcp and adds resource, log, trace, doctor and docs tools.\nWhy: Agents stop guessing when they can ask the running app, and every tool maps to something you can do yourself in the editor or the CLI.\nWhen: Reveal the VS Code column, then the MCP column, then the note. If there's time, ask Copilot in agent mode to start the AppHost and list its resources.",
        el,
        2
      );
    }
    // Three loops, one feature's life. Loop 1: an Aspire dev and a coding agent build a feature in microsoft/aspire;
    // agent reviewers take the first pass, teammates approve, and it merges into the release branch.
    {
      const fx = flowScene({
        vw: 1640,
        vh: 470,
        label: "Loop one: an Aspire dev builds a feature with a coding agent and opens a pull request in microsoft/aspire. Agent reviewers review it first, teammates review and approve, and it merges into the release branch.",
        nodes: {
          dev: { x: 0, y: 130, w: 340, h: 210, logo: "assets/avatars/mona.jpg", title: "Aspire dev", sub: "microsoft/aspire", lines: [["builds a feature"], ["with a coding agent"]] },
          pr: { x: 400, y: 130, w: 340, h: 210, logo: octi("pr"), title: "Feature PR", sub: "code + tests", lines: [["agent helps write it"], ["the dev owns it"]] },
          bots: { x: 840, y: 0, w: 350, h: 170, logo: AGENT_MARK, title: "Agent review", sub: "the first pass", lines: [["comments, fixes pushed"]] },
          team: { x: 840, y: 300, w: 350, h: 170, logo: octi("person"), title: "Teammates", sub: "the human pass", lines: [["review and approve", "ok"]] },
          rel: { x: 1300, y: 150, w: 340, h: 170, logo: octi("merge"), title: "release/*", sub: "microsoft/aspire", lines: [["✓ merged", "ok"]] },
        },
        edges: {
          open: { d: "M340 235 H400", token: "PR" },
          bots: { d: elbow(740, 215, 840, 85, 760), token: "ready" },
          team: { d: "M1015 170 V300", token: "reviewed" },
          rel: { d: elbow(1190, 385, 1300, 235, 1210), token: "approved" },
        },
        beats: [
          { cap: "Loop one happens before you ever see a feature: inside the Aspire repo.", do: [["show", "dev", 0], ["light", "dev", 0], ["type", "dev", 300], ["show", "pr", 500], ["show", "bots", 650], ["show", "team", 800], ["show", "rel", 950]] },
          { cap: "An Aspire dev builds it with a coding agent, and owns the pull request.", do: [["dim", "dev", 0], ["wire", "open", 100, 700], ["light", "pr", 800], ["type", "pr", 900]] },
          { cap: "Agent reviewers take the first pass, then teammates review and approve.", do: [["dim", "pr", 0], ["wire", "bots", 100, 900], ["light", "bots", 1000], ["type", "bots", 1100], ["wire", "team", 2200, 700], ["dim", "bots", 2900], ["light", "team", 2900], ["type", "team", 3000]] },
          { cap: "It merges into the release branch, and that merge starts loop two.", do: [["dim", "team", 0], ["wire", "rel", 100, 900], ["light", "rel", 1000], ["type", "rel", 1100], ["ok", "rel", 1500]] },
        ],
      });
      const el = section("agents", head("Agents · loop 1 of 3 · build", ["Agents help build ", em("Aspire itself")], "Before a feature reaches you, it has already been through an agent loop."), fx.el);
      slide(
        "loop-build",
        "agents",
        "What: The first of three loops in one feature's life. An Aspire team developer builds a feature in microsoft/aspire with a coding agent and owns the pull request. Agent reviewers take the first pass, teammates review and approve, and the pull request merges into the release branch.\nWhy: The audience just saw agents debug their app. This shows the Aspire team works the same way, and sets up why the docs and the CLI can keep up with the product.\nWhen: One click per step; land on the merge, which is the trigger for loop two. Mona stands in for any Aspire team developer.",
        el,
        3,
        fx
      );
    }

    // Loop 2: the merge triggers the PR docs check, an agentic workflow that drafts a docs PR into microsoft/aspire.dev's
    // release branch and assigns the feature's author, who owns getting it merged.
    {
      const fx = flowScene({
        vw: 1640,
        vh: 470,
        label: "Loop two: the merge into the Aspire release branch triggers the PR docs check, an agentic workflow in GitHub Actions. It reads the merged feature, drafts a pull request into microsoft/aspire.dev targeting the release branch, and assigns the feature's author, who reviews it until the docs merge into the release documentation.",
        nodes: {
          rel: { x: 0, y: 150, w: 340, h: 170, logo: octi("merge"), title: "release/*", sub: "microsoft/aspire", lines: [["✓ feature merged", "ok"]] },
          wf: { x: 400, y: 130, w: 380, h: 210, logo: AGENT_MARK, title: "PR docs check", sub: "agentic workflow", lines: [["reads the merged PR"], ["and what it changed"]] },
          draft: { x: 870, y: 0, w: 370, h: 210, logo: octi("pr"), title: "Docs PR", sub: "microsoft/aspire.dev", lines: [["drafted by the agent"], ["→ release branch", "k"]] },
          owner: { x: 870, y: 280, w: 370, h: 210, logo: "assets/avatars/mona.jpg", title: "The author", sub: "assigned", lines: [["accountable for"], ["the docs landing"]] },
          docs: { x: 1340, y: 150, w: 300, h: 170, logo: ASPIRE_LOGO, title: "aspire.dev", sub: "release docs", lines: [["✓ documented", "ok"]] },
        },
        edges: {
          trig: { d: "M340 235 H400", token: "merge" },
          draft: { d: elbow(780, 215, 870, 105, 800), token: "draft PR" },
          own: { d: "M1055 210 V280", token: "assigns" },
          land: { d: elbow(1240, 385, 1340, 235, 1260), token: "merged" },
        },
        beats: [
          { cap: "Loop two starts the moment loop one merges.", do: [["show", "rel", 0], ["light", "rel", 0], ["type", "rel", 300], ["show", "wf", 500], ["show", "draft", 650], ["show", "owner", 800], ["show", "docs", 950]] },
          { cap: "The merge triggers the PR docs check, an agentic workflow in GitHub Actions.", do: [["dim", "rel", 0], ["wire", "trig", 100, 700], ["light", "wf", 800], ["type", "wf", 900]] },
          { cap: "It drafts a docs PR on aspire.dev against the release branch, and assigns the feature's author.", do: [["dim", "wf", 0], ["wire", "draft", 100, 900], ["light", "draft", 1000], ["type", "draft", 1100], ["wire", "own", 2300, 700], ["dim", "draft", 3000], ["light", "owner", 3000], ["type", "owner", 3100]] },
          { cap: "The author owns the docs, so the feature ships documented. Loop three runs on your machine.", do: [["dim", "owner", 0], ["wire", "land", 100, 900], ["light", "docs", 1000], ["type", "docs", 1100], ["ok", "docs", 1500]] },
        ],
      });
      const el = section("agents", head("Agents · loop 2 of 3 · document", ["Every feature ", em("drafts its own docs")], "A merge into the release branch hands the feature to an agent that writes it up for aspire.dev."), fx.el);
      slide(
        "loop-docs",
        "agents",
        "What: The second loop. A merge into the microsoft/aspire release branch triggers the PR docs check, an agentic workflow running in GitHub Actions. It reads the merged pull request, drafts a docs pull request into microsoft/aspire.dev targeting the release branch, and assigns the feature's author, who is accountable for the docs landing. Once merged, the feature is part of the release documentation.\nWhy: Docs usually lag features. Here the agent does the first draft and a named human owns the outcome, so the release ships documented.\nWhen: One click per step. Stress the accountability beat: the agent drafts, the author owns it.",
        el,
        3,
        fx
      );
    }

    // Loop 3: the release ships; Ducky's agent uses the Aspire skills, which call the aspire CLI. The CLI revalidates
    // aspire.dev docs and API pages with ETags, serving unchanged pages from its cache and downloading only what changed.
    {
      const fx = flowScene({
        vw: 1640,
        vh: 470,
        label: "Loop three: an Aspire release ships. Ducky's coding agent uses the Aspire skills, which call the aspire CLI to search docs and APIs. The CLI asks aspire.dev with ETags: unchanged pages come from its local cache with a 304, changed pages download with a 200. The agent answers from today's docs, including the feature documented in loop two.",
        nodes: {
          ship: { x: 0, y: 150, w: 300, h: 170, logo: octi("tag"), title: "Release", sub: "code + docs", lines: [["feature included", "ok"]] },
          agent: { x: 400, y: 130, w: 380, h: 210, logo: DUCKY, title: "Ducky's agent", sub: "Aspire skills", lines: [["\"add the new feature\""], ["→ aspire docs search", "k"]] },
          cli: { x: 880, y: 150, w: 320, h: 170, logo: ASPIRE_LOGO, title: "aspire CLI", sub: "docs · APIs", lines: [["If-None-Match: <etag>", "k"]] },
          cache: { x: 1300, y: 0, w: 340, h: 170, logo: octi("package"), title: "Local cache", sub: "304 Not Modified", lines: [["unchanged pages", "dim"]] },
          site: { x: 1300, y: 300, w: 340, h: 170, logo: octi("globe"), title: "aspire.dev", sub: "200 · changed", lines: [["only the new pages", "ok"]] },
        },
        edges: {
          ship: { d: "M300 235 H400", token: "release" },
          ask: { d: "M780 215 H880", token: "search" },
          hit: { d: elbow(1200, 210, 1300, 85, 1220), token: "304" },
          miss: { d: elbow(1200, 260, 1300, 385, 1220), token: "200" },
          answer: { d: "M880 290 H780", token: "answer" },
        },
        beats: [
          { cap: "Loop three runs on your machine, once the release ships.", do: [["show", "ship", 0], ["light", "ship", 0], ["type", "ship", 300], ["show", "agent", 500], ["show", "cli", 650], ["show", "cache", 800], ["show", "site", 950]] },
          { cap: "Ducky asks their agent for the new feature. The Aspire skills hand the question to the aspire CLI.", do: [["dim", "ship", 0], ["wire", "ship", 100, 700], ["light", "agent", 800], ["type", "agent", 900], ["wire", "ask", 2200, 700], ["dim", "agent", 2900], ["light", "cli", 2900], ["type", "cli", 3000]] },
          { cap: "The CLI checks aspire.dev with ETags: unchanged pages come from its cache, and only what changed downloads.", do: [["wire", "hit", 100, 900], ["light", "cache", 1000], ["type", "cache", 1100], ["wire", "miss", 1500, 900], ["light", "site", 2400], ["type", "site", 2500]] },
          { cap: "The agent answers from today's docs, including the page loop two wrote.", do: [["dim", "cli", 0], ["dim", "cache", 0], ["dim", "site", 0], ["wire", "answer", 100, 800], ["light", "agent", 900], ["ok", "agent", 900]] },
        ],
      });
      const el = section("agents", head("Agents · loop 3 of 3 · ship", ["Your agent reads ", em("today's release")], "Aspire skills run on the aspire CLI, which keeps aspire.dev docs fresh with ETags and a local cache."), fx.el);
      slide(
        "loop-ship",
        "agents",
        "What: The third loop. When a release ships, developers' agents use the Aspire skills, which call the aspire CLI to search docs and APIs. The CLI revalidates aspire.dev pages with ETags: unchanged pages are served from its local cache (304 Not Modified), changed pages download (200). The agent answers from today's docs, including the page drafted in loop two.\nWhy: This closes the story: the feature an Aspire dev built in loop one, documented in loop two, reaches Ducky's agent in loop three without stale training data.\nWhen: One click per step. Pause on the ETag beat; it's why the agent is both fresh and fast.",
        el,
        3,
        fx
      );
    }

    // ---------- band: deploy ----------

    // Publish artifacts or deploy directly
    {
      const el = section(
        "deploy sym",
        head("Deploy", ["Publish artifacts or ", em("deploy directly")], "The AppHost that runs your laptop also drives the deployment."),
        h(
          "div",
          { class: "asp-cols" },
          at(0, card(code("aspire publish"), "Hand off artifacts", p("Generates Docker Compose files, Kubernetes manifests, Bicep and more. Secrets stay as parameter placeholders."), p("Your existing pipeline takes it from there."))),
          at(1, card(code("aspire deploy"), "Apply the change", p("Resolves parameters, provisions what's missing and applies the deployment to the target environment."), p("State caching keeps repeat deploys fast.")))
        )
      );
      slide(
        "publish-or-deploy",
        "deploy",
        "What: Two deployment commands. aspire publish writes artifacts such as compose files, manifests or Bicep. aspire deploy resolves parameters and applies the deployment.\nWhy: Teams with a mature pipeline want artifacts; small teams want one command. Both start from the same model, so local and deployed topology match.\nWhen: Reveal publish, then deploy. Ask who in the room owns a pipeline they don't want to replace.",
        el,
        1
      );
    }

    // Same model, any target: the AppHost fans out to four environments. Each wire draws to its target, the card lights
    // and types the one AppHost line that adds it and what publish produces. Calls back to Friday's hand-written compose file.
    {
      const row = (y, logo, title, call, outp) => ({ x: 560, y, w: 1080, h: 120, logo, title, lx: 500, ly: 48, lh: 36, lines: [[call, "k"], [outp, "ok"]] });
      const fx = flowScene({
        vw: 1640,
        vh: 520,
        cls: "rows",
        label: "One AppHost with cache, api and frontend fans out to Docker Compose, Kubernetes, Azure Container Apps and AWS CDK in preview, each added with one environment call.",
        nodes: {
          host: { x: 0, y: 180, w: 400, h: 150, logo: ASPIRE_LOGO, title: "AppHost", sub: "cache · api · frontend" },
          compose: row(0, logoUri("docker"), "Docker Compose", 'AddDockerComposeEnvironment("compose")', "→ docker-compose.yaml + .env"),
          k8s: row(130, logoUri("kubernetes"), "Kubernetes", 'AddKubernetesEnvironment("k8s")', "→ Helm chart for any cluster"),
          aca: row(260, "assets/brand/azure-container-apps.svg", "Azure Container Apps", 'AddAzureContainerAppEnvironment("aca")', "→ Bicep, provisioned by aspire deploy"),
          aws: row(390, logoUri("aws", ["#252f3e", "#f0f6fc"]), "AWS · preview", 'AddAWSCDKEnvironment("aws", …)', "→ AWS CDK stacks"),
        },
        edges: {
          compose: { d: elbow(400, 255, 560, 60, 470), token: "compose" },
          k8s: { d: elbow(400, 255, 560, 190, 470), token: "k8s" },
          aca: { d: elbow(400, 255, 560, 320, 470), token: "aca" },
          aws: { d: elbow(400, 255, 560, 450, 470), token: "aws" },
        },
        beats: [
          { cap: "Add a compose environment, and Friday's hand-written compose file is generated from the model.", do: [["show", "host", 0], ["light", "host", 0], ["show", "compose", 200], ["show", "k8s", 300], ["show", "aca", 400], ["show", "aws", 500], ["wire", "compose", 700, 900], ["light", "compose", 1600], ["type", "compose", 1700]] },
          { cap: "Kubernetes is one more line. Same resources, same references.", do: [["dim", "compose", 0], ["wire", "k8s", 200, 900], ["light", "k8s", 1100], ["type", "k8s", 1200]] },
          { cap: "Azure Container Apps: aspire deploy provisions it and ships the app.", do: [["dim", "k8s", 0], ["wire", "aca", 200, 900], ["light", "aca", 1100], ["type", "aca", 1200]] },
          { cap: "AWS too, through the AWS-maintained integration, in preview. One model, four targets.", do: [["dim", "aca", 0], ["wire", "aws", 200, 900], ["light", "aws", 1100], ["type", "aws", 1200]] },
        ],
      });
      const el = section("deploy", head("Deploy", ["Same model, ", em("any target")], "Add an environment to the AppHost and the same resources land there."), fx.el);
      slide(
        "deploy-targets",
        "deploy",
        "What: One AppHost fanning out to Docker Compose, Kubernetes, Azure Container Apps and AWS, each enabled with a single environment call; each card types the call and what publishing produces. The AWS target comes from the AWS-maintained Aspire.Hosting.AWS integration, is in preview and synthesizes AWS CDK stacks. Custom targets can plug into the same model.\nWhy: The callback to Ducky's Friday: the compose file that disagreed with the README is now generated from code, so it can't drift from what you run locally.\nWhen: One click per target. Land the Friday callback on the first card. Call out that AWS is in preview.",
        el,
        3,
        fx
      );
    }

    // ---------- band: aspire.dev ----------

    // What goes away: five manual chores converge on one AppHost and come out as five outcomes
    {
      const pairs = [
        ["book", "Fourteen-step README", "terminal", [code("aspire run"), " starts the whole app"]],
        ["plug", "Ports copied into four files", "link", ["Ports assigned at run, injected by reference"]],
        ["gear", ["A ", code("sleep 10"), " in a start script"], "pulse", [code("WaitFor"), " gates startup on health checks, or Running"]],
        ["stack", "Compose, scripts and docs that disagree", "code", ["One AppHost is the source of truth"]],
        ["apps", "Logs scattered across terminals", "graph", ["One dashboard: logs, traces and metrics"]],
      ];
      // Each row reveals on its own step and lifts while it is current; step 5 is the full overview.
      const chip = (i, icon, text) => at(i, h("div", { class: "xf-chip", "data-spot": String(i) }, spot(icon), h("span", {}, ...[].concat(text))));
      const xf = h(
        "div",
        { class: "asp-xf" },
        h("div", { class: "xf-col was" }, h("div", { class: "xf-th" }, "✕ Before"), pairs.map(([icon, was], i) => chip(i, icon, was))),
        h("div", { class: "xf-hub" }, aspireLogo(), h("b", {}, "One AppHost"), code("aspire run"), h("small", {}, "TypeScript · C# · Go")),
        h("div", { class: "xf-col now" }, h("div", { class: "xf-th" }, "✓ With Aspire"), pairs.map(([, , icon, now], i) => chip(i, icon, now)))
      );
      // Straight dashed wires from each chore into the hub and from the hub out to its outcome. The hub spans the chip
      // rows (5 x 88px + 4 x 16px gaps = 504px), so each wire stays level with its row. Offsets are unscaled
      // stage pixels (offsetLeft/Top ignore the stage transform), so the paths stay aligned at any window size.
      const layer = html("div", { class: "xf-wires", "aria-hidden": "true" }, `<svg class="asp-flow"></svg>`);
      const svg = layer.firstChild;
      xf.prepend(layer);
      const drawWires = () => {
        const [was, hub, now] = [...xf.children].slice(1);
        const rows = col => [...col.querySelectorAll(".xf-chip")].map(c => [col.offsetLeft + c.offsetLeft, col.offsetTop + c.offsetTop + c.offsetHeight / 2, c.offsetWidth]);
        const hy = y => Math.min(Math.max(y, hub.offsetTop + 24), hub.offsetTop + hub.offsetHeight - 24);
        const curve = (x1, y1, x2, y2) => `M${x1} ${y1} L${x2} ${y2}`;
        const hl = hub.offsetLeft, hr = hub.offsetLeft + hub.offsetWidth;
        svg.setAttribute("viewBox", `0 0 ${xf.offsetWidth} ${xf.offsetHeight}`);
        svg.innerHTML =
          rows(was).map(([x, y, w], i) => `<path class="dash was" data-at="${i}" data-spot="${i}" d="${curve(x + w, y, hl, hy(y))}"/>`).join("") +
          rows(now).map(([x, y], i) => `<path class="dash now" data-at="${i}" data-spot="${i}" d="${curve(hr, hy(y), x, y)}"/>`).join("");
        // The wires are rebuilt after the step engine painted, so mirror its current step onto them.
        const step = Number(xf.parentNode?.dataset.step || 0);
        svg.querySelectorAll("path").forEach(path => { const i = Number(path.dataset.at); path.classList.toggle("on", i <= step); path.classList.toggle("asp-lift", i === step); });
      };
      new ResizeObserver(drawWires).observe(xf);
      const el = section("start sym", head("aspire.dev", ["What ", em("goes away")], "Five startup chores become one AppHost and one command."), xf);
      slide(
        "before-after",
        "start",
        "What: The recap. Each chore from the toil band goes into the AppHost and comes out as its replacement: one command, injected ports, gated startup, one source of truth and one dashboard.\nWhy: People remember the before-and-after more than any single feature. This is the slide they photograph.\nWhen: One click per row; keep it brisk, you've already explained every item. WaitFor waits for health checks when they're configured, otherwise for Running; it doesn't add retries. The last click shows all five, then hand them the install command.",
        el,
        5
      );
    }

    // Bookend: next Monday. Ducky onboards the next teammate; the fourteen-step README from #readme-step-14 strikes
    // through one line at a time and three steps type in. Illustrative.
    {
      const OLD = ["Install Docker Desktop", "Install Node.js (check .nvmrc)", "Install Redis, or use compose", "Copy .env.example to .env", "Ask a teammate for the API key", "Run docker compose up -d", "Wait for Postgres. Really wait.", "Run ./scripts/migrate.sh", "Start the API on port 5000", "If 5000 is taken, edit three files", "Start the worker in terminal two", "Start the web app in terminal three", "Ignore the warning about Redis", "Ask in chat why nothing loads"];
      const NEW = [["Install Docker or Podman", ""], ["Install the Aspire CLI", "irm https://aspire.dev/install.ps1 | iex"], ["Clone, then run", "git clone …/shop && aspire run"]];
      const el = section(
        "start",
        head(h("span", { class: "asp-week" }, h("img", { src: "assets/avatars/mona.jpg", alt: "Mona, the next new teammate" }), h("b", {}, "Next Monday"), h("span", { class: "sep" }, " · "), h("span", { class: "time" }, "9:00 · Mona joins, Ducky onboards")), ["The README fits on ", em("a sticky note")], "Ducky hands the next new teammate the same repo. Everything that used to be a step now lives in the AppHost."),
        h(
          "div",
          { class: "asp-bk" },
          h("div", { class: "bk-old" }, h("div", { class: "bk-th" }, "README.md · last Monday"), h("ol", {}, OLD.map((t, i) => h("li", { style: { "--i": i } }, t))), h("div", { class: "bk-clock old" }, "≈ half a day")),
          at(2, h("div", { class: "bk-new" }, h("div", { class: "bk-th" }, "README.md · today"), h("ol", {}, NEW.map(([t, c], i) => h("li", { style: { "--i": i } }, h("b", {}, t), c ? h("code", { style: { "--n": c.length } }, c) : null))), at(3, h("div", { class: "bk-clock" }, "≈ minutes to a running app"))))
        )
      );
      slide(
        "next-monday",
        "start",
        "What: The bookend to Ducky's first Monday. A week later the next teammate, Mona, joins and Ducky onboards them. The fourteen README steps strike through one at a time; three remain: install a container runtime, install the Aspire CLI, clone and run.\nWhy: The deck opened on a README that grew with every service. Closing on the same artifact makes the change concrete, and keeping the container runtime step keeps it honest.\nWhen: Click to strike the old steps, click to type the new README, click for the clock. Timings are illustrative.",
        el,
        3
      );
    }

    // Two minutes to your first app
    {
      const el = section(
        "start sym",
        head("aspire.dev", ["Two minutes to your ", em("first app")], null),
        h(
          "div",
          { class: "asp-cols" },
          card("Windows · PowerShell", null, html("pre", { class: "asp-code", "data-lang": "sh" }, L(0, `irm https://aspire.dev/install.ps1 | iex`))),
          card("macOS · Linux", null, html("pre", { class: "asp-code", "data-lang": "sh" }, L(0, `curl -sSL https://aspire.dev/install.sh | bash`)))
        ),
        // Package-manager installs listed on aspire.dev/get-started/install-cli, each with its official mark
        // (WinGet from microsoft/winget-cli's asset pack, mise from jdx/mise; Homebrew, npm, .NET and Nix from simple-icons).
        h(
          "div",
          { class: "asp-pm" },
          ...[
            // Short commands pair up; the two long ones take a full row so nothing truncates at presentation size.
            ["WinGet", "assets/brand/winget.png", "winget install Microsoft.Aspire"],
            ["npm", logoUri("npm"), "npm install -g @microsoft/aspire-cli"],
            ["dotnet tool", logoUri("dotnet"), "dotnet tool install -g Aspire.Cli"],
            ["mise", "assets/brand/mise.svg", "mise use -g aspire"],
            ["Homebrew", logoUri("homebrew"), "brew install --cask microsoft/aspire/aspire", "wide"],
            ["Nix", logoUri("nixos"), "nix profile add github:microsoft/aspire#aspire-cli", "wide"],
          ].map(([name, src, cmd, wide]) => h("div", { class: "asp-pm-row" + (wide ? " wide" : "") }, h("img", { src, alt: "" }), h("b", {}, name), h("code", {}, cmd)))
        ),
        term("~", [
          L(1, `<span class="p">$</span> aspire new aspire-ts-starter  <span class="d"># or aspire-starter, aspire-py-starter</span>`),
          L(2, `<span class="p">$</span> aspire run`),
        ]),
        at(3, h("p", { class: "asp-note" }, "Already have a repo? ", h("b", {}, code("aspire init")), " adds an AppHost next to the code you have."))
      );
      slide(
        "install",
        "start",
        "What: Install the Aspire CLI with one line on any OS, create a starter app in TypeScript, C# or Python, and run it.\nWhy: The fastest way to believe the last forty minutes is to see your own dashboard light up.\nWhen: Leave this slide up during questions. Mention aspire init for existing repositories, since most of the room has one.",
        el,
        3
      );
    }

    // aspire.dev is the map
    {
      const stops = [
        ["Start", "Build your first app", "aspire.dev/get-started/first-app"],
        ["Wire", "Find an integration", "aspire.dev/integrations"],
        ["Watch", "Explore the dashboard", "aspire.dev/dashboard"],
        ["Ship", "Deploy it", "aspire.dev/deployment"],
      ];
      const el = section(
        "start sym",
        head("aspire.dev", [em("aspire.dev"), " is the map"], "Start here: build a first app, add integrations, explore the dashboard and deploy."),
        h(
          "div",
          { class: "asp-path" },
          stops.map(([lbl, title, url], i) => at(i, card(lbl, title, code(url))))
        ),
        at(4, h("p", { class: "asp-note" }, "Agents can read it too: ", h("b", {}, code("aspire docs search")), " pulls the same docs into the terminal."))
      );
      slide(
        "learning-path",
        "start",
        "What: A four-stop path through aspire.dev that mirrors this talk: first app, integrations, dashboard and deployment.\nWhy: People leave a talk with good intentions and no next step. Giving them four concrete pages turns curiosity into a first commit.\nWhen: Reveal each stop and say the URL out loud. Finish with aspire docs search for the agent-curious.",
        el,
        4
      );
    }

    // Finale: thanks and where to find the project
    {
      resetIndex();
      const ico = d => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
      const GLOBE =
        "M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM5.78 8.75a9.64 9.64 0 0 0 1.363 4.177c.255.426.542.832.857 1.215.245-.296.551-.705.857-1.215A9.64 9.64 0 0 0 10.22 8.75Zm4.44-1.5a9.64 9.64 0 0 0-1.363-4.177c-.307-.51-.612-.919-.857-1.215a9.927 9.927 0 0 0-.857 1.215A9.64 9.64 0 0 0 5.78 7.25Zm-5.944 1.5H1.543a6.507 6.507 0 0 0 4.666 5.5c-.123-.181-.24-.365-.352-.552-.715-1.192-1.437-2.874-1.581-4.948Zm-2.733-1.5h2.733c.144-2.074.866-3.756 1.58-4.948.12-.197.237-.381.353-.552a6.507 6.507 0 0 0-4.666 5.5Zm10.181 1.5c-.144 2.074-.866 3.756-1.58 4.948-.12.197-.237.381-.353.552a6.507 6.507 0 0 0 4.666-5.5Zm2.733-1.5a6.507 6.507 0 0 0-4.666-5.5c.123.181.24.365.353.552.714 1.192 1.436 2.874 1.58 4.948Z";
      const GH =
        "M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z";
      const CHAT =
        "M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z";
      const link = (href, d, text) => h("a", { href, target: "_blank", rel: "noopener" }, html("span", {}, ico(d)), h("span", {}, text));
      slide(
        "finale",
        "finale",
        "What: Thanks, plus the three places to go next: aspire.dev for docs, the GitHub repository for issues and source, and the Discord for questions.\nWhy: A single clear call to action beats a slide full of logos. Everything Aspire is free and open source.\nWhen: Leave this up for questions. Invite people to star the repo and share what their README used to look like.",
        h(
          "section",
          { class: "slide asp asp-title" },
          h("div", { class: "asp-orbs", "aria-hidden": "true" }, [0, 1, 2].map(n => h("i", { "--n": n }))),
          aspireLogo("sm"),
          h("div", { class: "kicker" }, "THANK YOU"),
          h("h1", { style: { fontSize: "150px" } }, letters("Go compose", "l-grad")),
          h("p", {}, "Free, open source and ready for your next ", h("code", {}, "git clone"), "."),
          h(
            "div",
            { class: "asp-links" },
            link("https://aspire.dev", GLOBE, "aspire.dev"),
            link("https://github.com/microsoft/aspire", GH, "github.com/microsoft/aspire"),
            link("https://aka.ms/aspire-discord", CHAT, "aka.ms/aspire-discord")
          )
        )
      );
    }
    return out;
  };

  // ---------- sound: the runtime synth (M to mute; starts muted) ----------
  const arp = (note, vol = 0.06) => [{ voice: "bell", note, every: 0.09, vol }];
  const sound = window.CracktroDeck.synth({
    muted: true,
    music: {
      intro: [...arp([60, 64, 67, 72]), { voice: "pad", note: [48, 55, 64], dur: 2.4, vol: 0.03 }],
      toil: arp([57, 60, 63, 66], 0.05),
      model: arp([60, 64, 67, 71]),
      run: arp([62, 66, 69, 74]),
      integrate: arp([59, 62, 66, 71]),
      agents: arp([64, 67, 71, 76], 0.05),
      deploy: arp([55, 59, 62, 67]),
      start: arp([60, 65, 69, 72]),
      finale: [...arp([60, 64, 67, 76], 0.07), { voice: "pad", note: [48, 55, 64, 72], dur: 3, vol: 0.035 }],
    },
    sounds: {
      chime: [{ voice: "bell", note: 84, vol: 0.09 }],
    },
  });

  // ---------- band themes ----------
  // Fields: runtime.d.ts Theme. Keep body text #e6edf3 at 7:1 and muted #8b949e at 4:1 against every pal colour.
  const RAD = Math.PI / 180;
  const PURPLE = { base: [15, 11, 24], pal: ["#3c1e70", "#2e1660", "#251049", "#341a66"], grid: [210, 168, 255, 0.03, 0.08], accent: ["#d2a8ff", "#ab7df8", "#ecdcff", "#5a32a3"] };
  const BLUE = { base: [9, 13, 24], pal: ["#0c2d6b", "#0a2350", "#102a5c", "#0b1f45"], grid: [121, 192, 255, 0.03, 0.08], accent: ["#79c0ff", "#4493f8", "#cae8ff", "#0d419d"] };
  const ORANGE = { base: [20, 12, 6], pal: ["#4a2109", "#3a1a08", "#33170a", "#43200c"], grid: [255, 166, 87, 0.03, 0.075], accent: ["#ffa657", "#db6d28", "#ffdfb6", "#762d0a"] };
  const GOLD = { base: [19, 15, 5], pal: ["#463508", "#382a07", "#30250a", "#40310b"], grid: [227, 179, 65, 0.03, 0.075], accent: ["#e3b341", "#d29922", "#f8e3a1", "#6c4400"] };
  const PINK = { base: [21, 9, 16], pal: ["#521838", "#42132d", "#371027", "#4a1634"], grid: [255, 155, 206, 0.03, 0.075], accent: ["#ff9bce", "#db61a2", "#ffd3eb", "#7d2457"] };
  const TEAL = { base: [6, 17, 19], pal: ["#0b3d40", "#093033", "#0a2a2d", "#0d3a3d"], grid: [86, 212, 221, 0.03, 0.075], accent: ["#56d4dd", "#2a9aa3", "#b3f0f4", "#0e4f54"] };
  const GREEN = { base: [7, 17, 11], pal: ["#0f3d1f", "#0b2f18", "#0a2915", "#12391f"], grid: [126, 231, 135, 0.03, 0.075], accent: ["#7ee787", "#3fb950", "#d1fad7", "#1a5c2a"] };
  // Each band also gets its own background pattern and grid angle, so a band change is visible at a glance.
  const THEME = {
    intro: { ...PURPLE, ang: 15 * RAD, cell: 40, music: "intro", prog: [0] },
    toil: { ...ORANGE, pattern: "cross", ang: -20 * RAD, cell: 30, music: "toil", prog: [0, 1, 3] },
    model: { ...PURPLE, pattern: "grid", ang: 30 * RAD, cell: 28, music: "model", prog: [0, 2, 4, 5, 7] },
    run: { ...BLUE, pattern: "dots", ang: 0, cell: 32, music: "run", prog: [0, 2, 5, 7] },
    integrate: { ...GOLD, pattern: "grid", ang: -30 * RAD, cell: 36, music: "integrate", prog: [0, 3] },
    agents: { ...PINK, pattern: "dots", ang: 20 * RAD, cell: 26, music: "agents", prog: [0, 4, 7] },
    deploy: { ...TEAL, pattern: "lines", ang: 45 * RAD, cell: 30, music: "deploy", prog: [0, 2, 5] },
    start: { ...GREEN, pattern: "cross", ang: -15 * RAD, cell: 40, music: "start", prog: [0, 5, 7] },
    finale: { ...PURPLE, ang: -15 * RAD, cell: 40, music: "finale", prog: [0] },
  };

  // ---------- bands ----------
  // group -> [header title, subtitle, pinned header id]; groups without an entry (intro, finale) get no header slide.
  const BANDS = {
    toil: ["The toil", "One new teammate, one long first week", "the-toil"],
    model: ["One AppHost", "Your whole app, described in code", "one-apphost"],
    run: ["aspire run", "One command, one dashboard, every signal", "aspire-run"],
    integrate: ["Integrations", "Databases, brokers and clouds in a line of code", "integrations"],
    agents: ["Agents", "Give coding agents the context you have", "agents"],
    deploy: ["Deploy", "The same model, all the way to production", "deploy"],
    start: ["aspire.dev", "Install, learn and deploy from one site", "aspire-dev"],
  };
  // name -> { title, summary, bands?, slides? }; open with #<id>&tour=<name>
  const TOURS = {
    quick: {
      title: "Ten-minute tour",
      summary: "Ducky's week and its payoffs: the README, the AppHost, one trace, one agent fix and next Monday",
      slides: ["title", "readme-step-14", "five-terminals", "apphost", "with-reference", "one-command", "checkout-trace", "agent-fix", "deploy-targets", "next-monday", "install", "finale"],
    },
  };

  // ---------- start ----------
  const TYPE = {
    // Poppins for prose and titles, Fira Code (with its programming ligatures) for code.
    // Poppins ships static weights only, so slide CSS must set font-weight, not just "wght".
    sans: 'Poppins, -apple-system, "Segoe UI", sans-serif',
    mono: '"Fira Code", ui-monospace, Menlo, monospace',
    width: 100,
    faces: [
      ...[["Regular", 400], ["Medium", 500], ["SemiBold", 600], ["Bold", 700], ["ExtraBold", 800]].map(([n, w]) => (
        { family: "Poppins", src: `url("fonts/Poppins-${n}.ttf") format("truetype")`, weight: String(w), display: "block" })),
      { family: "Fira Code", src: 'url("fonts/FiraCode-VF.ttf") format("truetype")', weight: "300 700", display: "block" },
    ],
  };
  // Data-only looks: T / Shift+T cycle them, ?skin=<name> picks one.
  const SKINS = {
    night: { title: "Night", summary: "deep canvas, drifting glows and a grid" },
    projector: {
      title: "Projector",
      summary: "quiet dots and still glows for washed-out rooms",
      dark: { pattern: "dots", glow: 0.5, drift: 0, cell: 36 },
      tokens: { "--ui-accent": "#d2a8ff" },
      type: { weight: 500 },
      sound: { wave: "sine", echo: 0.4 },
    },
  };
  window.CracktroDeck.create({
    width: W,
    height: H,
    css,
    slides,
    themes: THEME,
    bands: BANDS,
    tours: TOURS,
    last: "finale",
    sound,
    type: TYPE,
    skins: SKINS,
    captions: window.CracktroCaptions,
    voice: window.CracktroVoice,
  });
})();
