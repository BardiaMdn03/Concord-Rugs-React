import { useRef, useEffect } from 'react';

const RW = 260;
const RH = 390;
const FR = 22;          // fringe length
const CW = RW;
const CH = RH + FR * 2; // canvas includes fringe top + bottom

/* ── helpers ── */
function diamond(ctx, x, y, rw, rh) {
  ctx.beginPath();
  ctx.moveTo(x, y - rh); ctx.lineTo(x + rw, y);
  ctx.lineTo(x, y + rh); ctx.lineTo(x - rw, y);
  ctx.closePath(); ctx.fill();
}

function rosette(ctx, x, y, outerR, petalCount, petalColor, alpha = 0.72) {
  for (let i = 0; i < petalCount; i++) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((i / petalCount) * Math.PI * 2);
    ctx.fillStyle = petalColor;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(0, -outerR * 0.62, outerR * 0.26, outerR * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function gemCenter(ctx, x, y, r) {
  ctx.fillStyle = '#1C1B2E';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#E0B84A';
  ctx.beginPath(); ctx.arc(x, y, r * 0.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F6EDD8';
  ctx.beginPath(); ctx.arc(x, y, r * 0.28, 0, Math.PI * 2); ctx.fill();
}

function smallMotif(ctx, x, y) {
  rosette(ctx, x, y, 9, 6, '#C4973A', 0.55);
  ctx.fillStyle = '#E0B84A';
  ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
}

/* ── main rug drawing (called once into offscreen canvas) ── */
function drawRug(ctx) {
  const oy = FR; // rug top y-offset (fringe above)

  // ── field ──
  ctx.fillStyle = '#580D17';
  ctx.fillRect(0, oy, RW, RH);

  // ── border 1: outer gold line ──
  ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 2;
  ctx.strokeRect(1, oy + 1, RW - 2, RH - 2);

  // ── border 2: navy guard band ──
  ctx.fillStyle = '#1A192E';
  ctx.fillRect(3, oy + 3, RW - 6, RH - 6);

  // ── border 3: gold inner line ──
  ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 1.5;
  ctx.strokeRect(12, oy + 12, RW - 24, RH - 24);

  // ── main field ──
  ctx.fillStyle = '#6B1220';
  ctx.fillRect(14, oy + 14, RW - 28, RH - 28);

  // ── inner accent line ──
  ctx.strokeStyle = 'rgba(196,151,58,0.4)'; ctx.lineWidth = 1;
  ctx.strokeRect(20, oy + 20, RW - 40, RH - 40);

  // ── guard band diamond chain ──
  const bY = oy + 7.5;
  const dSp = 12;
  ctx.fillStyle = '#C4973A'; ctx.globalAlpha = 0.82;
  for (let x = dSp / 2; x < RW; x += dSp) {
    diamond(ctx, x, bY, 3.5, 3.5);
    diamond(ctx, x, oy + RH - 7.5, 3.5, 3.5);
  }
  for (let y = oy + dSp / 2; y < oy + RH; y += dSp) {
    diamond(ctx, 7.5, y, 3.5, 3.5);
    diamond(ctx, RW - 7.5, y, 3.5, 3.5);
  }
  ctx.globalAlpha = 1;

  // ── central medallion ──
  const cx = RW / 2, cy = oy + RH / 2;

  // halo
  ctx.strokeStyle = 'rgba(196,151,58,0.25)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(cx, cy, 72, 88, 0, 0, Math.PI * 2); ctx.stroke();

  // body
  ctx.fillStyle = '#3A0910';
  ctx.beginPath(); ctx.ellipse(cx, cy, 58, 72, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(cx, cy, 58, 72, 0, 0, Math.PI * 2); ctx.stroke();

  // 16 outer petals alternating gold / light-gold
  for (let i = 0; i < 16; i++) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((i / 16) * Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? '#C4973A' : '#E0B84A';
    ctx.globalAlpha = i % 2 === 0 ? 0.82 : 0.48;
    ctx.beginPath();
    ctx.ellipse(0, i % 2 === 0 ? -54 : -50, i % 2 === 0 ? 6 : 4, i % 2 === 0 ? 17 : 12, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha = 1;

  // 8 inner petals
  rosette(ctx, cx, cy, 52, 8, '#E0B84A', 0.78);

  // mid ring
  ctx.fillStyle = '#6B1220';
  ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.stroke();

  // 6-pointed star inside ring
  for (let i = 0; i < 6; i++) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((i / 6) * Math.PI * 2);
    ctx.fillStyle = '#C4973A'; ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, -17); ctx.lineTo(4.5, -6); ctx.lineTo(0, 0); ctx.lineTo(-4.5, -6);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha = 1;
  gemCenter(ctx, cx, cy, 9);

  // ── 4 corner medallions ──
  const corners = [
    [22, oy + 22], [RW - 22, oy + 22],
    [22, oy + RH - 22], [RW - 22, oy + RH - 22],
  ];
  for (const [qx, qy] of corners) {
    ctx.fillStyle = '#3A0910';
    ctx.beginPath(); ctx.arc(qx, qy, 19, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(qx, qy, 19, 0, Math.PI * 2); ctx.stroke();
    rosette(ctx, qx, qy, 17, 8, '#C4973A', 0.7);
    gemCenter(ctx, qx, qy, 5.5);
  }

  // ── mid-axis accents (small medallion pairs on long axis) ──
  const midAccents = [
    [cx, oy + 38], [cx, oy + RH - 38],
  ];
  for (const [ax, ay] of midAccents) {
    ctx.fillStyle = '#3A0910';
    ctx.beginPath(); ctx.ellipse(ax, ay, 14, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(ax, ay, 14, 18, 0, 0, Math.PI * 2); ctx.stroke();
    rosette(ctx, ax, ay, 15, 8, '#E0B84A', 0.65);
    ctx.fillStyle = '#E0B84A';
    ctx.beginPath(); ctx.arc(ax, ay, 3.5, 0, Math.PI * 2); ctx.fill();
  }

  // ── field fill motifs ──
  const fArea = { x: 22, y: oy + 22, w: RW - 44, h: RH - 44 };
  for (let col = 0; col <= 4; col++) {
    for (let row = 0; row <= 8; row++) {
      const fx = fArea.x + (fArea.w / 4) * col;
      const fy = fArea.y + (fArea.h / 8) * row;
      const dCenter = Math.sqrt((fx - cx) ** 2 + ((fy - cy) * 0.78) ** 2);
      const dCorner = Math.min(...corners.map(([qx, qy]) => Math.hypot(fx - qx, fy - qy)));
      const dAxis   = Math.min(...midAccents.map(([ax, ay]) => Math.hypot(fx - ax, fy - ay)));
      if (dCenter > 68 && dCorner > 28 && dAxis > 22) {
        smallMotif(ctx, fx, fy);
      }
    }
  }

  // ── fringe ──
  for (let x = 4; x < RW - 4; x += 5) {
    const sway = Math.sin(x * 0.65) * 3.5;
    ctx.globalAlpha = 0.5 + Math.abs(Math.sin(x * 0.4)) * 0.3;
    ctx.strokeStyle = x % 15 < 5 ? '#C4973A' : '#EBD9B4';
    ctx.lineWidth = 0.85;
    // top
    ctx.beginPath(); ctx.moveTo(x, oy); ctx.lineTo(x + sway, oy - FR); ctx.stroke();
    // bottom
    ctx.beginPath(); ctx.moveTo(x, oy + RH); ctx.lineTo(x + sway, oy + RH + FR); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/* ── React component ── */
export default function PersianRugRipple() {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width  = CW;
    canvas.height = CH;

    // Render rug once into offscreen buffer
    const off = document.createElement('canvas');
    off.width = CW; off.height = CH;
    drawRug(off.getContext('2d'));

    const ctx = canvas.getContext('2d');
    const STRIP = 2; // px height of each scanline slice
    let startTime = null;

    const animate = (ts) => {
      if (!startTime) startTime = ts;
      const t = ts - startTime;

      ctx.clearRect(0, 0, CW, CH);

      for (let y = 0; y < CH; y += STRIP) {
        const p = y / CH;
        // Two overlapping waves give an organic, fabric-like ripple
        const xOff =
          Math.sin(p * Math.PI * 4.5 + t * 0.0014) * 7 +
          Math.sin(p * Math.PI * 2.3 - t * 0.0009) * 3;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y, CW, STRIP);
        ctx.clip();
        ctx.drawImage(off, xOff, 0, CW, CH);
        ctx.restore();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Animated Persian rug"
      style={{
        display: 'block',
        width: `min(${CW}px, 62vw)`,
        aspectRatio: `${CW} / ${CH}`,
        marginBottom: '2rem',
        filter:
          'drop-shadow(0 28px 55px rgba(0,0,0,0.6)) drop-shadow(0 0 35px rgba(196,151,58,0.18))',
      }}
    />
  );
}
