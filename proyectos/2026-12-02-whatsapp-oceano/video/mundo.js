// Lo que comparten los planos: la burbuja verde del mensaje, la noche sobre el mar (cielo, luna, olas), el agua por
// dentro, el satélite. Mundo 3D: el agua está en y = 0; la burbuja corre hacia -z.
import * as k from "#kit";

const { azar, proyecta, F, mez } = k;

// ---------------------------------------------------------------- la burbuja del mensaje
// Una burbuja de chat verde, de ancho w px, centrada en (x, y), con su texto, la hora y el doble check (azul si
// leido > 0). brillo: el halo verde alrededor (0..1). al: transparencia.
export const VERDE = "37,211,102";
export function burbuja(g, x, y, w, { brillo = 1, al = 1, leido = 0, texto = "¡Hola! ¿Cómo estás?", giro = 0 } = {}) {
  if (al <= 0.003 || w < 2) return;
  const h = w * 0.36, r = h * 0.32, A = g.globalAlpha;
  g.save(); g.globalAlpha = A * al;
  if (brillo > 0) k.brillo(g, x, y, w * 2.1, VERDE, 0.55 * brillo);
  g.translate(x, y); g.rotate(giro);
  const x0 = -w / 2, y0 = -h / 2;
  // la forma: rectángulo redondeado con su piquito abajo a la derecha
  const forma = () => {
    g.beginPath();
    g.moveTo(x0 + r, y0); g.lineTo(x0 + w - r, y0); g.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    g.lineTo(x0 + w, y0 + h - r * 0.2); g.quadraticCurveTo(x0 + w + h * 0.04, y0 + h + h * 0.02, x0 + w + h * 0.22, y0 + h + h * 0.04);
    g.lineTo(x0 + w - r * 0.6, y0 + h); g.lineTo(x0 + r, y0 + h); g.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
    g.lineTo(x0, y0 + r); g.quadraticCurveTo(x0, y0, x0 + r, y0); g.closePath();
  };
  g.save(); g.shadowColor = `rgba(${VERDE},0.9)`; g.shadowBlur = w * 0.09;
  forma();
  const gr = g.createLinearGradient(0, y0, 0, y0 + h);
  gr.addColorStop(0, "#f2fff0"); gr.addColorStop(0.5, "#d4fbc9"); gr.addColorStop(1, "#a9eb9a");
  g.fillStyle = gr; g.fill(); g.restore();
  // borde de luz y brillo de cristal arriba
  forma(); g.strokeStyle = `rgba(${VERDE},0.95)`; g.lineWidth = Math.max(1.5, w * 0.012); g.stroke();
  g.save(); forma(); g.clip();
  const br = g.createLinearGradient(0, y0, 0, y0 + h * 0.5);
  br.addColorStop(0, "rgba(255,255,255,0.7)"); br.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = br; g.fillRect(x0, y0, w, h * 0.45);
  g.restore();
  // el texto, la hora y el doble check
  g.textBaseline = "middle"; g.fillStyle = "#0d2a18";
  let fs = h * 0.3; g.font = `600 ${fs}px Figtree`;
  const mw = g.measureText(texto).width; if (mw > w * 0.86) { fs *= (w * 0.86) / mw; g.font = `600 ${fs}px Figtree`; }
  g.fillText(texto, x0 + w * 0.07, y0 + h * 0.38);
  g.fillStyle = "#4f6f58"; g.font = `500 ${h * 0.17}px Figtree`;
  g.fillText("9:41", x0 + w * 0.68, y0 + h * 0.76);
  const cx = x0 + w * 0.86, cy = y0 + h * 0.77, s = h * 0.12;
  g.strokeStyle = leido > 0 ? k.mezColor("#7a8f80", "#2fa7f0", leido) : "#7a8f80"; g.lineWidth = Math.max(1.5, h * 0.045); g.lineCap = "round"; g.lineJoin = "round";
  for (const dx of [0, s * 0.9]) { g.beginPath(); g.moveTo(cx + dx - s, cy); g.lineTo(cx + dx - s * 0.45, cy + s * 0.55); g.lineTo(cx + dx + s * 0.6, cy - s * 0.6); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- la noche
const azN = azar(4040);
const ESTRELLAS = Array.from({ length: 700 }, () => {
  const a = azN() * 6.2832, y = 0.03 + Math.pow(azN(), 0.8) * 0.97, r = Math.sqrt(1 - y * y);
  return { d: [Math.cos(a) * r, y, Math.sin(a) * r], b: 0.25 + Math.pow(azN(), 3) * 0.9, s: azN() < 0.08 ? 2.6 : 1.6 };
});
export const LUNA = k.uni([-0.32, 0.2, -1]);
// sólo hacia dónde mira la cámara (lo infinitamente lejos)
const giroDe = (cam) => ({ p: [0, 0, 0], e: cam.e });

export function horizonte(cam) { const P = proyecta(giroDe(cam), [cam.e.f[0] * 1000, 0, cam.e.f[2] * 1000]); return P ? P.y : -9999; }

export function noche(g, cam) {
  const yh = horizonte(cam), c0 = giroDe(cam);
  const fg = g.createLinearGradient(0, yh - 1500, 0, yh);
  fg.addColorStop(0, "#02040d"); fg.addColorStop(0.6, "#0a1533"); fg.addColorStop(0.92, "#1d3566"); fg.addColorStop(1, "#33507f");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  for (const s of ESTRELLAS) {
    const P = proyecta(c0, k.por(s.d, 1000));
    if (!P || P.x < -5 || P.x > 1085 || P.y < -5 || P.y > Math.min(1925, yh - 6)) continue;
    g.fillStyle = `rgba(235,240,255,${s.b * Math.min(1, (yh - P.y) / 200)})`; g.fillRect(P.x, P.y, s.s, s.s);
  }
  const L = proyecta(c0, k.por(LUNA, 1000));
  if (L) {
    k.brillo(g, L.x, L.y, 700, "190,210,255", 0.5);
    const lg = g.createRadialGradient(L.x - 18, L.y - 18, 5, L.x, L.y, 62);
    lg.addColorStop(0, "#ffffff"); lg.addColorStop(0.7, "#e9eefc"); lg.addColorStop(1, "#b9c6e6");
    g.fillStyle = lg; g.beginPath(); g.arc(L.x, L.y, 62, 0, 6.2832); g.fill();
    g.save(); g.globalAlpha = 0.25; g.globalCompositeOperation = "multiply"; g.beginPath(); g.arc(L.x, L.y, 62, 0, 6.2832); g.clip(); g.drawImage(k.manchas, L.x - 90, L.y - 90, 180, 180); g.restore();
  }
  // las luces de la costa del otro lado, en el horizonte
  g.save(); g.globalCompositeOperation = "lighter";
  const az = azar(77);
  for (let i = 0; i < 90; i++) {
    const ang = -0.12 + az() * 0.24, d = [Math.sin(ang), 0.0015 + az() * 0.002, -Math.cos(ang)];
    const P = proyecta(c0, k.por(d, 1000)); if (!P) continue;
    g.fillStyle = az() < 0.7 ? "rgba(255,210,140,0.9)" : "rgba(255,255,255,0.8)"; g.fillRect(P.x, P.y - 2, 2.2, 2.2);
  }
  g.restore();
  return yh;
}

// ---------------------------------------------------------------- el mar por encima
export const ola = (x, z, t) => 0.16 * Math.sin(0.9 * x + 1.1 * z + 2.0 * t) + 0.1 * Math.sin(-0.7 * x + 0.75 * z + 1.4 * t + 1) + 0.05 * Math.sin(2.3 * x - 1.6 * z + 3.1 * t);
const TIERS = [[0.4, 0, 12], [1.2, 12, 40], [3.5, 40, 120], [12, 120, 520]];

export function mar(g, cam, t) {
  const yh = horizonte(cam);
  if (yh > 1920) return;
  const mg = g.createLinearGradient(0, yh, 0, 1920);
  mg.addColorStop(0, "#284670"); mg.addColorStop(0.08, "#0f2346"); mg.addColorStop(1, "#04101f");
  g.fillStyle = mg; g.fillRect(0, Math.max(0, yh - 1), 1080, 1921 - Math.max(0, yh - 1));
  const L = proyecta(giroDe(cam), k.por(LUNA, 1000));
  const cz = cam.p[2], cx = cam.p[0];
  g.save(); g.lineCap = "round";
  for (const [sp, d0, d1] of TIERS) {
    const zA = Math.floor((cz - d0) / sp) * sp;
    for (let z = zA; z > cz - d1; z -= sp) {
      const dz = cz - z; if (dz < 0.4) continue;
      const W = 2 + dz * 0.75, n = Math.max(10, Math.min(46, Math.round(60 / Math.sqrt(dz))));
      const pts = [];
      for (let i = 0; i <= n; i++) { const x = cx - W + (2 * W * i) / n; const P = proyecta(cam, [x, ola(x, z, t), z]); if (P) pts.push(P); }
      if (pts.length < 2) continue;
      const lejos = Math.min(1, dz / 260);
      g.strokeStyle = `rgba(120,160,215,${0.32 * (1 - lejos) + 0.05})`; g.lineWidth = Math.max(1, 26 / dz);
      g.beginPath(); g.moveTo(pts[0].x, pts[0].y); for (const p of pts) g.lineTo(p.x, p.y); g.stroke();
      // el camino de la luna: destellos donde la ola mira a la luz
      if (L) {
        g.globalCompositeOperation = "lighter";
        for (let i = 1; i < pts.length; i++) {
          const p = pts[i], dxl = Math.abs(p.x - L.x) / (140 + 900 * Math.max(0, (p.y - yh) / 1400));
          if (dxl > 1) continue;
          const a = (1 - dxl) * (0.5 + 0.5 * Math.sin(p.x * 0.05 + z * 3.1 + t * 4));
          g.strokeStyle = `rgba(215,230,255,${0.75 * a})`; g.lineWidth = Math.max(1, 34 / dz);
          g.beginPath(); g.moveTo(pts[i - 1].x, pts[i - 1].y); g.lineTo(p.x, p.y); g.stroke();
        }
        g.globalCompositeOperation = "source-over";
      }
    }
  }
  g.restore();
  // bruma en el horizonte
  const bg = g.createLinearGradient(0, yh - 40, 0, yh + 120);
  bg.addColorStop(0, "rgba(60,90,140,0)"); bg.addColorStop(0.35, "rgba(60,90,140,0.45)"); bg.addColorStop(1, "rgba(60,90,140,0)");
  g.fillStyle = bg; g.fillRect(0, yh - 40, 1080, 160);
}

// ---------------------------------------------------------------- el agua por dentro
// prof: lo hondo que está la cámara (0 = justo bajo la superficie): cuanto más hondo, más oscuro.
export function bajoAgua(g, t, prof = 0, al = 1) {
  if (al <= 0.003) return;
  const A = g.globalAlpha; g.save(); g.globalAlpha = A * al;
  const o = Math.min(1, prof / 40);
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, k.mezColor("#2d9bd6", "#0d4f86", o)); fg.addColorStop(0.45, k.mezColor("#0f5e9e", "#072d58", o)); fg.addColorStop(1, k.mezColor("#052a55", "#020c1f", o));
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.globalCompositeOperation = "lighter";
  g.globalAlpha = A * al * 0.16 * (1 - 0.7 * o);
  const off = (t * 40) % 1100;
  g.drawImage(k.causticas, -off, -100, 1100, 1300); g.drawImage(k.causticas, 1100 - off, -100, 1100, 1300);
  g.globalAlpha = A * al;
  g.restore();
  g.save(); g.globalAlpha = A * al; k.rayos(g, t, 1500, 1 - 0.6 * o, 7, "190,235,255"); g.restore();
}

// Burbujitas de aire que suben: n, en una caja de pantalla alrededor de (x, y).
const azB = azar(5151);
const BURB = Array.from({ length: 120 }, () => ({ x: azB() - 0.5, f: azB(), r: 3 + azB() * 9, v: 0.6 + azB() * 0.8, w: azB() * 6.28 }));
export function burbujitas(g, t, x, y, ancho, alto, al = 1, n = 60) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al;
  for (let i = 0; i < n; i++) {
    const b = BURB[i], u = (b.f + t * b.v * 0.5) % 1;
    const bx = x + b.x * ancho + Math.sin(t * 3 + b.w) * 10, by = y + alto / 2 - u * alto, r = b.r * (0.6 + u * 0.6);
    g.strokeStyle = `rgba(220,245,255,${0.7 * Math.sin(u * Math.PI)})`; g.lineWidth = 2;
    g.beginPath(); g.arc(bx, by, r, 0, 6.2832); g.stroke();
    g.fillStyle = `rgba(255,255,255,${0.5 * Math.sin(u * Math.PI)})`; g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, r * 0.25, 0, 6.2832); g.fill();
  }
  g.restore();
}

// ---------------------------------------------------------------- el satélite
// En (x, y), s px por unidad, girado ang. El cuerpo dorado (de 1 × 1), dos paneles azules de 2,6 × 0,9 y su antena.
export function satelite(g, x, y, s, ang = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(ang); g.scale(s, s);
  // los brazos
  g.fillStyle = "#9aa3ad"; g.fillRect(-1.2, -0.04, 2.4, 0.08);
  for (const lado of [-1, 1]) {
    const px = lado < 0 ? -3.85 : 1.25;
    const pg = g.createLinearGradient(px, -0.45, px + 2.6, 0.45);
    pg.addColorStop(0, "#14306e"); pg.addColorStop(0.5, "#2856b8"); pg.addColorStop(1, "#102a5e");
    g.fillStyle = pg; g.fillRect(px, -0.45, 2.6, 0.9);
    g.strokeStyle = "rgba(170,200,255,0.55)"; g.lineWidth = 0.025;
    for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(px + i * 0.325, -0.45); g.lineTo(px + i * 0.325, 0.45); g.stroke(); }
    for (let j = 1; j < 3; j++) { g.beginPath(); g.moveTo(px, -0.45 + j * 0.3); g.lineTo(px + 2.6, -0.45 + j * 0.3); g.stroke(); }
    g.strokeStyle = "#c9d1da"; g.lineWidth = 0.04; g.strokeRect(px, -0.45, 2.6, 0.9);
    const rf = g.createLinearGradient(px, -0.45, px + 2.6, 0.45);
    rf.addColorStop(0, "rgba(255,255,255,0)"); rf.addColorStop(0.45, "rgba(200,225,255,0.35)"); rf.addColorStop(0.55, "rgba(255,255,255,0)");
    g.fillStyle = rf; g.fillRect(px, -0.45, 2.6, 0.9);
  }
  // el cuerpo, de papel dorado arrugado
  const cg = g.createLinearGradient(-0.55, -0.6, 0.55, 0.6);
  cg.addColorStop(0, "#ffe29a"); cg.addColorStop(0.4, "#d9a531"); cg.addColorStop(0.7, "#8a5d12"); cg.addColorStop(1, "#c79024");
  g.fillStyle = cg; k.redondo(g, -0.6, -0.65, 1.2, 1.3, 0.08); g.fill();
  g.save(); k.redondo(g, -0.6, -0.65, 1.2, 1.3, 0.08); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.5; g.drawImage(k.red, -0.6, -0.65, 1.2, 1.3); g.restore();
  // la antena: un plato
  g.fillStyle = "#e8ecf0"; g.beginPath(); g.ellipse(0, -0.95, 0.42, 0.16, 0, 0, 6.2832); g.fill();
  g.strokeStyle = "#7d8690"; g.lineWidth = 0.05; g.beginPath(); g.moveTo(0, -0.65); g.lineTo(0, -0.95); g.stroke();
  g.restore();
  k.brillo(g, x, y, s * 4, "255,220,150", 0.12 * al);
}

// Velo oscuro arriba, detrás del subtítulo.
export function velo(g, al = 0.5) {
  const vg = g.createLinearGradient(0, 200, 0, 640);
  vg.addColorStop(0, `rgba(2,6,16,${al})`); vg.addColorStop(0.6, `rgba(2,6,16,${al * 0.6})`); vg.addColorStop(1, "rgba(2,6,16,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 640);
}
export { mez };
