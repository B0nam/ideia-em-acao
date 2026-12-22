// Fundo do hero: pessoas (pontos) que se conectam; de vez em quando uma ideia acende e passa de mão em mão.
// Respeita "reduzir movimento" (desenha um quadro parado), pausa fora da tela e tem botão de pausa.
(function () {
  const cv = document.getElementById("net");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const hero = cv.parentElement;
  const btn = document.getElementById("pause");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INDIGO = "39,39,214", LIMA = "200,240,60", INK = "11,13,38";

  let W = 0, H = 0, dpr = 1, nodes = [], running = !reduce, visible = true, raf = 0, last = 0, nextIdea = 0;
  const mouse = { x: -999, y: -999, on: false };
  const LINK = () => Math.max(120, Math.min(200, W / 7));

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.max(22, Math.min(90, (W * H) / 14000)));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      r: 2.2 + Math.random() * 1.8, e: 0, wait: 0, ring: 0,
    }));
    draw();
  }

  function light(n, delay) { if (n.e < .05 && n.wait <= 0) n.wait = delay; }

  function step(dt) {
    const D = LINK();
    for (const n of nodes) {
      n.x += n.vx * dt * .06; n.y += n.vy * dt * .06;
      if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      if (n.wait > 0) { n.wait -= dt; if (n.wait <= 0) { n.e = 1; n.ring = 0; } }
      if (n.e > 0) { n.e = Math.max(0, n.e - dt / 1800); n.ring += dt / 900; }
    }
    // a ideia passa para quem está conectado
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (a.e < .8) continue;
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const b = nodes[j];
        if (Math.hypot(a.x - b.x, a.y - b.y) < D) light(b, 380 + Math.random() * 260);
      }
    }
    nextIdea -= dt;
    if (nextIdea <= 0) { light(nodes[(Math.random() * nodes.length) | 0], 0); nextIdea = 2600 + Math.random() * 2200; }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const D = LINK();
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > D) continue;
        const k = 1 - d / D, hot = Math.max(a.e, b.e);
        ctx.strokeStyle = hot > .15 ? `rgba(${INDIGO},${.18 + k * .3 + hot * .45})` : `rgba(${INDIGO},${.07 + k * .2})`;
        ctx.lineWidth = hot > .15 ? 1.4 : 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      if (mouse.on) {
        const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (d < D * 1.3) {
          ctx.strokeStyle = `rgba(${INDIGO},${.5 * (1 - d / (D * 1.3))})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      if (n.e > .02) {
        ctx.strokeStyle = `rgba(${LIMA},${n.e * .9})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 3 + n.ring * 16, 0, 6.283); ctx.stroke();
        ctx.fillStyle = `rgba(${LIMA},${Math.min(1, .35 + n.e)})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 3.5, 0, 6.283); ctx.fill();
        ctx.strokeStyle = `rgba(${INK},${.5 + n.e * .4})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 3.5, 0, 6.283); ctx.stroke();
      }
      ctx.fillStyle = `rgba(${INDIGO},${.55 + n.e * .4})`;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
    }
  }

  function loop(t) {
    raf = 0;
    if (!running || !visible || document.hidden) return;
    const dt = Math.min(48, t - (last || t)); last = t;
    step(dt); draw();
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && running && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(loop); } }

  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; start(); }).observe(hero);
  document.addEventListener("visibilitychange", start);
  hero.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; });
  hero.addEventListener("pointerleave", () => { mouse.on = false; });

  function setLabel() { if (btn) { btn.textContent = running ? "Pausar animação" : "Retomar animação"; btn.setAttribute("aria-pressed", String(!running)); } }
  if (btn) btn.addEventListener("click", () => { running = !running; setLabel(); if (running) start(); });
  setLabel();
  if (reduce) { for (let i = 0; i < 3; i++) light(nodes[i * 7 % nodes.length] || nodes[0], 0); nodes.forEach(n => { if (n.wait > 0) { n.e = .9; n.wait = 0; } }); draw(); }
  resize(); start();
})();
