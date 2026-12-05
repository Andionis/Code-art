// Lo que comparten los planos: la calle de noche (las dos casas pegadas, la loma con la antena, el cielo), el
// comentario que se responde, la cámara 2D y el velo de los subtítulos. La burbuja y el chat: #piezas/burbuja-chat.js.
import * as k from "#kit";

const { azar, redondo, mez } = k;

// ---------------------------------------------------------------- la cámara 2D
export function vista(g, Z, cx, cy) { g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z); }
export const sinVista = (g) => g.setTransform(1, 0, 0, 1, 0, 0);
export function camino2D(claves) {
  const Zs = k.claves(claves.map(([t, c]) => [t, Math.log(c[0])])), X = k.claves(claves.map(([t, c]) => [t, c[1]])), Y = k.claves(claves.map(([t, c]) => [t, c[2]]));
  return (t) => [Math.exp(Zs(t)), X(t), Y(t)];
}
export const aPantalla = (c, x, y) => [540 + (x - c[1]) * c[0], 960 + (y - c[2]) * c[0]];

// ---------------------------------------------------------------- la calle (mundo en px a zoom 1)
export const SUELO = 1520;
export const VENT_A = [330, 1250], VENT_B = [770, 1250]; // las ventanas encendidas: la tuya y la de tu amigo
export const ANTENA = [1720, 420];                     // la punta de la antena, en la loma

const azN = azar(3030);
const ESTRELLAS = Array.from({ length: 260 }, () => [azN() * 4200 - 1400, azN() * 2400 - 1300, 0.3 + azN() * 0.7, azN() < 0.1 ? 3 : 2]);

// el cielo: degradado, estrellas y luna (no se mueven con la cámara del todo: están lejos)
export function cielo(g, c) {
  sinVista(g);
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#050817"); fg.addColorStop(0.55, "#121d45"); fg.addColorStop(1, "#2a2f63");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const px = c[1] * 0.15, py = c[2] * 0.15;
  for (const [x, y, b, s] of ESTRELLAS) { const X = ((x - px) % 1400 + 1400) % 1400 - 160, Y = y - py + 300; if (Y < -10 || Y > 1930) continue; g.fillStyle = `rgba(235,240,255,${b})`; g.fillRect(X, Y, s, s); }
  const L = [220 - px * 0.5, 380 - py * 0.5];
  k.brillo(g, L[0], L[1], 520, "190,210,255", 0.5);
  const lg = g.createRadialGradient(L[0] - 15, L[1] - 15, 5, L[0], L[1], 56);
  lg.addColorStop(0, "#ffffff"); lg.addColorStop(0.7, "#e9eefc"); lg.addColorStop(1, "#b9c6e6");
  g.fillStyle = lg; g.beginPath(); g.arc(L[0], L[1], 56, 0, 6.2832); g.fill();
}

// una casa: de x0 a x1, con su fachada de color, techo, puerta y ventana encendida (centro vent)
function casa(g, x0, x1, alto, color, sombra, vent, luz) {
  const yT = SUELO - alto, w = x1 - x0;
  // el techo
  g.fillStyle = "#2a2230"; g.beginPath(); g.moveTo(x0 - 30, yT + 10); g.lineTo((x0 + x1) / 2, yT - w * 0.42); g.lineTo(x1 + 30, yT + 10); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 4;
  for (let i = 1; i < 6; i++) { const u = i / 6; g.beginPath(); g.moveTo(mez(x0 - 30, (x0 + x1) / 2, u), mez(yT + 10, yT - w * 0.42, u)); g.lineTo(mez(x1 + 30, (x0 + x1) / 2, u), mez(yT + 10, yT - w * 0.42, u)); g.stroke(); }
  // la fachada
  const fg = g.createLinearGradient(x0, 0, x1, 0); fg.addColorStop(0, color); fg.addColorStop(1, sombra);
  g.fillStyle = fg; g.fillRect(x0, yT, w, alto);
  g.save(); g.beginPath(); g.rect(x0, yT, w, alto); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, x0, yT, w, alto); g.restore();
  // la puerta
  g.fillStyle = "#3a2a22"; redondo(g, x0 + w * 0.12, SUELO - 190, 100, 190, 12); g.fill();
  g.fillStyle = "#d8b25a"; g.beginPath(); g.arc(x0 + w * 0.12 + 82, SUELO - 95, 6, 0, 6.2832); g.fill();
  // la ventana encendida
  const [vx, vy] = vent, vw = 150, vh = 130;
  k.brillo(g, vx, vy, 520, "255,200,120", 0.45 * luz);
  const vg = g.createLinearGradient(0, vy - vh / 2, 0, vy + vh / 2);
  vg.addColorStop(0, k.mezColor("#3a3550", "#ffe7a8", luz)); vg.addColorStop(1, k.mezColor("#262238", "#ffb85a", luz));
  g.fillStyle = vg; g.fillRect(vx - vw / 2, vy - vh / 2, vw, vh);
  g.strokeStyle = "#f2efe6"; g.lineWidth = 10; g.strokeRect(vx - vw / 2, vy - vh / 2, vw, vh);
  g.lineWidth = 6; g.beginPath(); g.moveTo(vx, vy - vh / 2); g.lineTo(vx, vy + vh / 2); g.moveTo(vx - vw / 2, vy); g.lineTo(vx + vw / 2, vy); g.stroke();
  g.fillStyle = "#f2efe6"; g.fillRect(vx - vw / 2 - 14, vy + vh / 2, vw + 28, 14);
}

// la loma con la antena (la punta en ANTENA); brilla con `luz`
function antena(g, luz) {
  const [ax, ay] = ANTENA, base = ay + 620;
  // la torre: celosía de metal
  g.strokeStyle = "#9aa3ad"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.moveTo(ax - 70, base); g.lineTo(ax - 12, ay + 40); g.moveTo(ax + 70, base); g.lineTo(ax + 12, ay + 40); g.stroke();
  g.lineWidth = 4;
  for (let i = 0; i < 9; i++) { const u0 = i / 9, u1 = (i + 1) / 9; const y0 = mez(base, ay + 40, u0), y1 = mez(base, ay + 40, u1), w0 = mez(70, 12, u0), w1 = mez(70, 12, u1); g.beginPath(); g.moveTo(ax - w0, y0); g.lineTo(ax + w1, y1); g.moveTo(ax + w0, y0); g.lineTo(ax - w1, y1); g.moveTo(ax - w1, y1); g.lineTo(ax + w1, y1); g.stroke(); }
  // los paneles
  g.fillStyle = "#e4e8ee";
  for (const [dx, dy] of [[-34, 70], [22, 70], [-34, 150], [22, 150]]) { redondo(g, ax + dx, ay + dy - 50, 14, 60, 4); g.fill(); }
  g.strokeStyle = "#9aa3ad"; g.lineWidth = 6; g.beginPath(); g.moveTo(ax, ay + 40); g.lineTo(ax, ay - 30); g.stroke();
  // la luz roja de la punta, y el brillo verde al recibir
  k.brillo(g, ax, ay - 30, 70, "255,60,60", 0.9);
  g.fillStyle = "#ff4a4a"; g.beginPath(); g.arc(ax, ay - 30, 9, 0, 6.2832); g.fill();
  if (luz > 0) k.brillo(g, ax, ay + 80, 700, "37,211,102", 0.8 * luz);
}

export function calle(g, c, t, { luzA = 1, luzB = 1, luzAntena = 0 } = {}) {
  cielo(g, c);
  vista(g, ...c);
  // la loma a lo lejos
  g.fillStyle = "#18203f"; g.beginPath(); g.moveTo(800, SUELO); g.quadraticCurveTo(1500, ANTENA[1] + 420, 2400, SUELO - 60); g.lineTo(2400, SUELO + 400); g.lineTo(800, SUELO + 400); g.closePath(); g.fill();
  antena(g, luzAntena);
  // las casas de atrás, en silueta
  g.fillStyle = "#1c2346";
  for (const [x, w, h] of [[-700, 360, 380], [-320, 300, 300], [1000, 320, 340], [1360, 420, 260]]) { g.fillRect(x, SUELO - h, w, h); g.beginPath(); g.moveTo(x - 20, SUELO - h); g.lineTo(x + w / 2, SUELO - h - w * 0.35); g.lineTo(x + w + 20, SUELO - h); g.fill(); }
  // la calle y la acera
  const cg = g.createLinearGradient(0, SUELO, 0, SUELO + 1400); cg.addColorStop(0, "#3a3a4c"); cg.addColorStop(1, "#141420");
  g.fillStyle = cg; g.fillRect(-2000, SUELO, 6000, 3000);
  g.fillStyle = "#5a5a6c"; g.fillRect(-2000, SUELO, 6000, 26);
  g.fillStyle = "#4a4a5c"; g.fillRect(-2000, SUELO + 140, 6000, 10);
  g.fillStyle = "rgba(255,220,120,0.55)"; for (let x = -1900; x < 4000; x += 260) g.fillRect(x, SUELO + 300, 140, 14);
  // un farol
  g.fillStyle = "#3b3f4a"; g.fillRect(1062, SUELO - 520, 14, 520); g.fillRect(1020, SUELO - 525, 60, 12);
  k.brillo(g, 1030, SUELO - 500, 360, "255,210,140", 0.6);
  g.save(); g.globalAlpha = 0.18; g.fillStyle = "#ffd48c"; g.beginPath(); g.moveTo(1010, SUELO - 505); g.lineTo(1050, SUELO - 505); g.lineTo(1180, SUELO + 20); g.lineTo(880, SUELO + 20); g.closePath(); g.fill(); g.restore();
  // las dos casas pegadas
  casa(g, 120, 540, 560, "#2fa6a0", "#1d6f6b", VENT_A, luzA);
  casa(g, 560, 980, 560, "#e07a5f", "#a24d38", VENT_B, luzB);
  sinVista(g);
}

// ---------------------------------------------------------------- el comentario (como el de TikTok)
export function comentario(g, al = 1, y = 590) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al;
  const x = 90, w = 900, h = 250;
  g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 40; g.shadowOffsetY = 14;
  g.fillStyle = "#ffffff"; redondo(g, x, y, w, h, 34); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#8a8f98"; g.beginPath(); g.arc(x + 60, y + 62, 30, 0, 6.2832); g.fill();
  g.fillStyle = "#e8eaee"; g.beginPath(); g.arc(x + 60, y + 54, 11, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(x + 60, y + 80, 19, 11, 0, Math.PI, 0); g.fill();
  g.textBaseline = "middle"; g.fillStyle = "#7b818c"; g.font = "600 30px Figtree"; g.fillText("Respuesta a un comentario", x + 110, y + 62);
  g.fillStyle = "#15171c"; g.font = "700 40px Figtree";
  g.fillText("Pero yo le mando mensaje a mi amigo que", x + 40, y + 140);
  g.fillText("vive al lado… ¿da la vuelta completa?", x + 40, y + 196);
  // el piquito
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(x + 120, y + h - 2); g.lineTo(x + 150, y + h + 34); g.lineTo(x + 190, y + h - 2); g.closePath(); g.fill();
  g.restore();
}

// Velo oscuro arriba, detrás del subtítulo.
export function velo(g, al = 0.5) {
  const vg = g.createLinearGradient(0, 200, 0, 640);
  vg.addColorStop(0, `rgba(2,6,16,${al})`); vg.addColorStop(0.6, `rgba(2,6,16,${al * 0.6})`); vg.addColorStop(1, "rgba(2,6,16,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 640);
}
