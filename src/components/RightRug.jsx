import { useRef, useEffect } from 'react';

const RUG_W = 52;

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function drawTurkishTile(ctx, x, y, s) {
  ctx.save(); ctx.translate(x + s / 2, y + s / 2);
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.42); ctx.lineTo(s * 0.28, 0); ctx.lineTo(0, s * 0.42); ctx.lineTo(-s * 0.28, 0);
  ctx.closePath();
  ctx.fillStyle = '#A0522D'; ctx.globalAlpha = 0.65; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.22); ctx.lineTo(s * 0.15, 0); ctx.lineTo(0, s * 0.22); ctx.lineTo(-s * 0.15, 0);
  ctx.closePath();
  ctx.fillStyle = '#C4973A'; ctx.globalAlpha = 0.8; ctx.fill();
  ctx.restore(); ctx.globalAlpha = 1;
}

function drawTurkishStar(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  for (let rot = 0; rot < 2; rot++) {
    ctx.save(); ctx.rotate(rot * Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.38, -r * 0.38); ctx.lineTo(r, 0);
    ctx.lineTo(r * 0.38, r * 0.38); ctx.lineTo(0, r); ctx.lineTo(-r * 0.38, r * 0.38);
    ctx.lineTo(-r, 0); ctx.lineTo(-r * 0.38, -r * 0.38); ctx.closePath();
    ctx.fillStyle = '#2A6B6B'; ctx.globalAlpha = 0.7; ctx.fill(); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
  ctx.fillStyle = '#C4973A'; ctx.globalAlpha = 0.9; ctx.fill();
  ctx.restore(); ctx.globalAlpha = 1;
}

function drawTurkishRug(canvas) {
  const ctx = canvas.getContext('2d');
  const H = canvas.height;
  const W = RUG_W;
  const raw = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
  const p = easeInOut(Math.min(1, Math.max(0, raw)));
  const unrolledH = Math.round(p * H);
  const rollR = Math.round((1 - p) * (W / 2));
  ctx.clearRect(0, 0, W, H);
  if (unrolledH <= 0 && rollR <= 1) return;

  if (unrolledH > 0) {
    ctx.fillStyle = '#5C2010'; ctx.fillRect(0, rollR, W, unrolledH);
    ctx.fillStyle = '#7A2E18'; ctx.fillRect(4, rollR + 4, W - 8, Math.max(0, unrolledH - 8));
    ctx.fillStyle = '#2A6B6B'; ctx.globalAlpha = 0.85;
    ctx.fillRect(2, rollR, 5, unrolledH); ctx.fillRect(W - 7, rollR, 5, unrolledH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 1; ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.moveTo(9, rollR + 4); ctx.lineTo(9, rollR + unrolledH - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - 10, rollR + 4); ctx.lineTo(W - 10, rollR + unrolledH - 4); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#A0522D'; ctx.lineWidth = 0.8; ctx.globalAlpha = 0.4;
    for (let yy = rollR + 18; yy < rollR + unrolledH - 10; yy += 28) {
      ctx.beginPath();
      for (let xx = 10; xx <= W - 10; xx += 6) {
        const zz = ((Math.floor(xx / 6) % 2) === 0) ? yy - 2 : yy + 2;
        if (xx === 10) ctx.moveTo(xx, zz); else ctx.lineTo(xx, zz);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const tileSize = 24;
    for (let yy = rollR + 14; yy < rollR + unrolledH - tileSize; yy += 36) {
      drawTurkishTile(ctx, 6, yy, tileSize);
      if (yy + 18 < rollR + unrolledH - tileSize) drawTurkishTile(ctx, W / 2 - tileSize / 2, yy + 18, tileSize);
    }
    for (let yy = rollR + 50; yy < rollR + unrolledH - 20; yy += 80) drawTurkishStar(ctx, W / 2, yy, 12);
    if (unrolledH > 6) {
      ctx.strokeStyle = '#A0522D'; ctx.lineWidth = 1; ctx.globalAlpha = 0.6;
      for (let fx = 6; fx < W - 6; fx += 5) {
        const flen = 6 + Math.sin(fx * 0.9) * 2;
        ctx.beginPath(); ctx.moveTo(fx, rollR + unrolledH - 2); ctx.lineTo(fx, rollR + unrolledH + flen); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    const grad = ctx.createLinearGradient(0, rollR + unrolledH - 18, 0, rollR + unrolledH + 10);
    grad.addColorStop(0, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = grad; ctx.fillRect(0, rollR + unrolledH - 18, W, 28);
  }

  if (rollR > 1) {
    const cx = W / 2, cy = rollR;
    const cylGrad = ctx.createLinearGradient(0, cy - rollR, W, cy + rollR);
    cylGrad.addColorStop(0, 'rgba(50,15,5,0.9)'); cylGrad.addColorStop(0.3, '#7A2E18');
    cylGrad.addColorStop(0.55, '#A0522D'); cylGrad.addColorStop(0.75, '#5C2010');
    cylGrad.addColorStop(1, 'rgba(30,8,2,0.95)');
    ctx.beginPath(); ctx.ellipse(cx, cy, W / 2 - 2, rollR, 0, 0, Math.PI * 2);
    ctx.fillStyle = cylGrad; ctx.fill();
    const hlGrad = ctx.createLinearGradient(0, cy - rollR, 0, cy);
    hlGrad.addColorStop(0, 'rgba(255,255,255,0.15)'); hlGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.beginPath(); ctx.ellipse(cx, cy, W / 2 - 2, rollR, 0, 0, Math.PI * 2);
    ctx.fillStyle = hlGrad; ctx.fill();
    ctx.strokeStyle = '#2A6B6B'; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
    ctx.beginPath(); ctx.ellipse(cx, cy, W / 2 - 2, rollR * 0.18, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 0.4;
    ctx.beginPath(); ctx.ellipse(cx, cy, W / 2 - 2, rollR * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    if (rollR > 6) {
      ctx.strokeStyle = '#C4973A'; ctx.lineWidth = 0.7;
      const numLines = Math.floor(rollR / 5);
      for (let i = 1; i <= numLines; i++) {
        const angle = (i / (numLines + 1)) * Math.PI;
        const yOff = Math.cos(angle) * rollR, xOff = Math.sin(angle) * (W / 2 - 2);
        ctx.globalAlpha = 0.25 * Math.sin(angle);
        ctx.beginPath(); ctx.moveTo(cx - xOff * 0.9, cy + yOff * 0.6); ctx.lineTo(cx + xOff * 0.9, cy + yOff * 0.6); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    const sGrad = ctx.createRadialGradient(cx, cy + rollR, 0, cx, cy + rollR, W * 0.6);
    sGrad.addColorStop(0, 'rgba(0,0,0,0.5)'); sGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sGrad; ctx.fillRect(0, cy + rollR - 6, W, 18);
  }
}

export default function RightRug() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = RUG_W;
      canvas.height = window.innerHeight;
      drawTurkishRug(canvas);
    };
    const onScroll = () => drawTurkishRug(canvas);

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="rugCanvasRight"
      aria-hidden="true"
    />
  );
}
