(function () {
  'use strict';

  /* ── helpers ─────────────────────────────────────────── */
  const PI2  = Math.PI * 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const BLUE   = '#00D4FF';
  const SILVER = '#A0AAB2';
  const WHITE  = '#FFFFFF';
  const VOID   = '#05070A';

  /* smooth step */
  const ss = t => t * t * (3 - 2 * t);

  /* ── resize a canvas to its CSS size (DPR-aware) ─────── */
  function fitCanvas(canvas) {
    const dpr  = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w    = rect.width;
    const h    = rect.height;
    if (!w || !h) return { w: 0, h: 0 };
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  /* ═══════════════════════════════════════════════════════
     CARD 1 — NETWORK PULSE
     Living lattice: nodes breathe, pulses travel along edges,
     occasional spark "fires" between random node pairs.
  ═══════════════════════════════════════════════════════ */
  function initCard1(canvas) {
    const ctx = canvas.getContext('2d');
    let { w, h } = fitCanvas(canvas);
    if (!w) return;

    /* node positions relative to [0..1] normalised */
    const nodesDef = [
      [0.50, 0.22], [0.78, 0.38], [0.68, 0.72],
      [0.32, 0.72], [0.22, 0.38], [0.50, 0.55],
    ];
    const edges = [[0,1],[1,2],[2,3],[3,4],[4,0],[0,5],[1,5],[2,5],[3,5],[4,5]];

    let nodes, t = 0, raf;
    let sparks = [];

    function buildNodes() {
      nodes = nodesDef.map(([nx, ny], i) => ({
        x: nx * w, y: ny * h,
        phase: (PI2 * i) / nodesDef.length,
        speed: 0.018 + i * 0.003,
        baseR: i === 5 ? 5 : 3.5,
        isCore: i === 5,
      }));
    }

    function spawnSpark() {
      const e = edges[Math.floor(Math.random() * edges.length)];
      sparks.push({ from: e[0], to: e[1], p: 0, speed: 0.012 + Math.random() * 0.01 });
    }

    function draw() {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      /* subtle void bg */
      ctx.fillStyle = 'rgba(5,7,10,0.18)';
      ctx.fillRect(0, 0, w, h);

      /* edges */
      edges.forEach(([a, b]) => {
        const na = nodes[a], nb = nodes[b];
        const pulse = 0.12 + 0.06 * Math.sin(t * 1.4 + a * 0.9 + b * 0.7);
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = BLUE;
        ctx.lineWidth   = 0.8;
        ctx.shadowColor = BLUE;
        ctx.shadowBlur  = 6;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();
        ctx.restore();
      });

      /* travelling sparks */
      sparks = sparks.filter(s => {
        s.p += s.speed;
        if (s.p >= 1) return false;
        const na = nodes[s.from], nb = nodes[s.to];
        const sx = lerp(na.x, nb.x, s.p);
        const sy = lerp(na.y, nb.y, s.p);
        const alpha = Math.sin(s.p * Math.PI);
        ctx.save();
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle   = WHITE;
        ctx.shadowColor = BLUE;
        ctx.shadowBlur  = 14;
        ctx.beginPath();
        ctx.arc(sx, sy, 2, 0, PI2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      /* spawn spark occasionally */
      if (Math.random() < 0.03) spawnSpark();

      /* nodes */
      nodes.forEach(n => {
        const breathe = 0.85 + 0.15 * Math.sin(t * n.speed + n.phase);
        const r       = n.baseR * breathe;

        /* glow halo */
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 5);
        grd.addColorStop(0, `rgba(0,212,255,${n.isCore ? 0.35 : 0.18})`);
        grd.addColorStop(1, 'rgba(0,212,255,0)');
        ctx.save();
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 5, 0, PI2);
        ctx.fill();
        ctx.restore();

        /* dot */
        ctx.save();
        ctx.fillStyle   = n.isCore ? BLUE : WHITE;
        ctx.shadowColor = BLUE;
        ctx.shadowBlur  = n.isCore ? 16 : 8;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, PI2);
        ctx.fill();
        ctx.restore();
      });

      raf = requestAnimationFrame(draw);
    }

    buildNodes();
    draw();

    /* resize */
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      const d = fitCanvas(canvas);
      w = d.w; h = d.h;
      if (w && h) { buildNodes(); draw(); }
    });
    ro.observe(canvas);
  }

  /* ═══════════════════════════════════════════════════════
     CARD 2 — CRYSTAL FORGE
     A perfect hexagonal lattice that slowly rotates.
     Each ring "forges" progressively — edges draw themselves
     via stroke-dashoffset animation. A bright inner core pulses.
  ═══════════════════════════════════════════════════════ */
  function initCard2(canvas) {
    const ctx = canvas.getContext('2d');
    let { w, h } = fitCanvas(canvas);
    if (!w) return;

    let t = 0, raf;

    function hexPts(cx, cy, r, n = 6, offset = 0) {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = (PI2 * i) / n + offset;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      return pts;
    }

    function drawHex(pts, alpha, color, width, blur, dashRatio = 1) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth   = width;
      ctx.shadowColor = color;
      ctx.shadowBlur  = blur;
      ctx.setLineDash([]);
      ctx.beginPath();
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        /* draw only dashRatio fraction of each edge */
        const mx = lerp(a[0], b[0], clamp(dashRatio, 0, 1));
        const my = lerp(a[1], b[1], clamp(dashRatio, 0, 1));
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(mx, my);
      }
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(5,7,10,0.2)';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2, cy = h / 2;
      const minD = Math.min(w, h);

      /* ring parameters */
      const rings = [
        { r: minD * 0.12, color: BLUE,   width: 1.5, blur: 14, speed: 0.014,  alpha: 0.85 },
        { r: minD * 0.24, color: SILVER, width: 0.9, blur: 6,  speed: -0.009, alpha: 0.50 },
        { r: minD * 0.36, color: BLUE,   width: 0.7, blur: 10, speed: 0.006,  alpha: 0.35 },
        { r: minD * 0.44, color: SILVER, width: 0.5, blur: 3,  speed: -0.004, alpha: 0.22 },
      ];

      /* draw + spokes */
      rings.forEach((ring, ri) => {
        const offset = t * ring.speed;
        const pts    = hexPts(cx, cy, ring.r, 6, offset);

        /* forge-in effect using sin time */
        const forge = clamp(0.5 + 0.5 * Math.sin(t * 0.7 + ri * 1.8), 0.2, 1);
        drawHex(pts, ring.alpha * forge, ring.color, ring.width, ring.blur, ss(forge));

        /* dashed vertex markers */
        pts.forEach(([px, py]) => {
          ctx.save();
          ctx.globalAlpha = ring.alpha * forge * 0.8;
          ctx.fillStyle   = ri % 2 === 0 ? BLUE : SILVER;
          ctx.shadowColor = ri % 2 === 0 ? BLUE : SILVER;
          ctx.shadowBlur  = 8;
          ctx.beginPath();
          ctx.arc(px, py, ri === 0 ? 2.5 : 1.5, 0, PI2);
          ctx.fill();
          ctx.restore();
        });
      });

      /* radial spokes from centre to ring-3 vertices */
      const outerPts = hexPts(cx, cy, rings[2].r, 6, t * rings[2].speed);
      outerPts.forEach(([px, py]) => {
        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.strokeStyle = BLUE;
        ctx.lineWidth   = 0.6;
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.restore();
      });

      /* inner core pulse */
      const pulse = 0.7 + 0.3 * Math.sin(t * 3.2);
      const coreR = minD * 0.045 * pulse;
      const grd   = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.5);
      grd.addColorStop(0, `rgba(0,212,255,${0.7 * pulse})`);
      grd.addColorStop(0.4, `rgba(0,212,255,${0.25 * pulse})`);
      grd.addColorStop(1, 'rgba(0,212,255,0)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 3.5, 0, PI2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle   = WHITE;
      ctx.shadowColor = BLUE;
      ctx.shadowBlur  = 20;
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, PI2);
      ctx.fill();
      ctx.restore();

      raf = requestAnimationFrame(draw);
    }

    draw();

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      const d = fitCanvas(canvas);
      w = d.w; h = d.h;
      if (w && h) draw();
    });
    ro.observe(canvas);
  }

  /* ═══════════════════════════════════════════════════════
     CARD 3 — ORBIT BLOOM
     Three elliptical orbits at different tilts rotate at
     different speeds. A bright dot orbits ring-1.
     The whole system gently breathes in scale.
  ═══════════════════════════════════════════════════════ */
  function initCard3(canvas) {
    const ctx = canvas.getContext('2d');
    let { w, h } = fitCanvas(canvas);
    if (!w) return;

    let t = 0, raf;

    /* orbit dot on ring */
    const orbiter = { angle: 0 };

    function drawEllipse(cx, cy, rx, ry, tilt, alpha, color, lw, blur) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth   = lw;
      ctx.shadowColor = color;
      ctx.shadowBlur  = blur;
      ctx.translate(cx, cy);
      ctx.rotate(tilt);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, PI2);
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      t += 0.013;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(5,7,10,0.18)';
      ctx.fillRect(0, 0, w, h);

      orbiter.angle += 0.022;

      const cx    = w / 2;
      const cy    = h / 2;
      const minD  = Math.min(w, h);
      const breathe = 0.92 + 0.08 * Math.sin(t * 0.9);
      const rx    = minD * 0.40 * breathe;
      const ry    = minD * 0.14 * breathe;
      const rx2   = minD * 0.32 * breathe;
      const ry2   = minD * 0.11 * breathe;
      const rx3   = minD * 0.24 * breathe;
      const ry3   = minD * 0.24 * breathe; /* near-circle inner orbit */

      /* ring 1 — blue primary — tilted 30° */
      const tilt1 = Math.PI / 6 + t * 0.006;
      drawEllipse(cx, cy, rx,  ry,  tilt1,              0.75, BLUE,   1.3, 18);
      /* ring 2 — silver — tilted -30° */
      const tilt2 = -Math.PI / 6 + t * -0.004;
      drawEllipse(cx, cy, rx2, ry2, tilt2,              0.40, SILVER, 0.9, 6);
      /* ring 3 — silver — vertical 90° */
      const tilt3 = Math.PI / 2 + t * 0.003;
      drawEllipse(cx, cy, rx3, ry3, tilt3,              0.28, SILVER, 0.7, 4);

      /* orbiting dot on ring 1 */
      const dotX = cx + Math.cos(orbiter.angle) * rx  * Math.cos(tilt1)
                       - Math.sin(orbiter.angle) * ry  * Math.sin(tilt1);
      const dotY = cy + Math.cos(orbiter.angle) * rx  * Math.sin(tilt1)
                       + Math.sin(orbiter.angle) * ry  * Math.cos(tilt1);

      /* trail */
      for (let s = 1; s <= 8; s++) {
        const ta   = orbiter.angle - s * 0.07;
        const tx   = cx + Math.cos(ta) * rx * Math.cos(tilt1) - Math.sin(ta) * ry * Math.sin(tilt1);
        const ty   = cy + Math.cos(ta) * rx * Math.sin(tilt1) + Math.sin(ta) * ry * Math.cos(tilt1);
        ctx.save();
        ctx.globalAlpha = (1 - s / 9) * 0.45;
        ctx.fillStyle   = BLUE;
        ctx.beginPath();
        ctx.arc(tx, ty, 2.5 * (1 - s / 10), 0, PI2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle   = WHITE;
      ctx.shadowColor = BLUE;
      ctx.shadowBlur  = 18;
      ctx.globalAlpha = 0.97;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 3.5, 0, PI2);
      ctx.fill();
      ctx.restore();

      /* centre core */
      const pulse = 0.75 + 0.25 * Math.sin(t * 2.8);
      const coreR = minD * 0.05 * pulse;
      const g     = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3);
      g.addColorStop(0, `rgba(0,212,255,${0.6 * pulse})`);
      g.addColorStop(0.35, `rgba(0,212,255,${0.18 * pulse})`);
      g.addColorStop(1, 'rgba(0,212,255,0)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 3, 0, PI2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle   = WHITE;
      ctx.shadowColor = BLUE;
      ctx.shadowBlur  = 14;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, PI2);
      ctx.fill();
      ctx.restore();

      raf = requestAnimationFrame(draw);
    }

    draw();

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      const d = fitCanvas(canvas);
      w = d.w; h = d.h;
      if (w && h) draw();
    });
    ro.observe(canvas);
  }

  /* ── INIT ──────────────────────────────────────────────── */
  function init() {
    document.querySelectorAll('.wsa-card-canvas').forEach(canvas => {
      const id = canvas.getAttribute('data-card');
      const fn = { '1': initCard1, '2': initCard2, '3': initCard3 }[id];
      if (!fn) return;

      /* IntersectionObserver: only run when visible */
      const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          obs.disconnect();
          fn(canvas);
        }
      }, { threshold: 0.1 });
      obs.observe(canvas);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
