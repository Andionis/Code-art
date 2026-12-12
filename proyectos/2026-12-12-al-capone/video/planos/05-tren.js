// «Torrio ya vivía en Chicago, y hacia 1920 lo invitó a unirse. Llegaba en el momento justo: en enero de 1920 entró
//  en vigor la Ley Seca.»
// Corte en «Torrio»: de noche, un tren de vapor cruza la pantalla, grande, con sus ventanillas encendidas y su humo;
// pasan los postes; al fondo crece la silueta de Chicago («Chicago»). «Llegaba»: la ciudad ya está cerca, con sus
// luces. «enero»: un periódico llega girando hacia la cámara y se para en «Ley Seca»: «¡LEY SECA!», enero de 1920.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, periodico } from "../mundo.js";

const f8 = v.frase(8), f9 = v.frase(9);
export const desde = f8.inicio - 0.06;
const T0 = desde, Tchi = f8.t("chicago"), Tlle = f9.t("llegaba"), Tene = f9.t("enero"), Tley = f9.t("ley"), Fin = v.frase(10).inicio;
export const momentos = { silbato: T0 + 0.3, periodico: Tene - 0.2, golpe: Tley - 0.05 };

const az = k.azar(21);
const SKY = Array.from({ length: 34 }, (_, i) => ({ x: i * 70 - 600 + az() * 30, h: 120 + az() * 420, w: 50 + az() * 60, v: [] }));
for (const b of SKY) for (let j = 0; j < 30; j++) b.v.push({ x: az(), y: az(), on: az() < 0.45 });
const HUMO = Array.from({ length: 22 }, (_, i) => ({ i, r: 90 + az() * 120, f: az() * 6 }));

function locomotora(g, t, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  // vagones detrás (a la izquierda)
  for (let i = 0; i < 3; i++) {
    const vx = -1650 - i * 1050;
    const vg = g.createLinearGradient(0, -520, 0, -120); vg.addColorStop(0, "#2c3a2e"); vg.addColorStop(1, "#121a14");
    g.fillStyle = vg; k.redondo(g, vx, -520, 1000, 400, 30); g.fill();
    g.fillStyle = "#0b0f0c"; g.fillRect(vx - 10, -560, 1020, 50);
    for (let w = 0; w < 7; w++) { g.fillStyle = "#f0b25c"; g.fillRect(vx + 50 + w * 135, -470, 90, 130); k.brillo(g, vx + 95 + w * 135, -405, 260, "255,180,100", 0.35); }
    for (const rx of [vx + 150, vx + 850]) { g.fillStyle = "#0a0a0a"; g.beginPath(); g.arc(rx, -90, 70, 0, 6.283); g.fill(); }
  }
  // la locomotora
  g.fillStyle = "#0e0e10"; g.fillRect(-640, -620, 360, 520);              // cabina
  g.fillStyle = "#f0b25c"; g.fillRect(-590, -560, 120, 140); k.brillo(g, -530, -490, 400, "255,140,60", 0.6);
  g.fillStyle = "#050506"; g.fillRect(-660, -650, 400, 40);
  const cg = g.createLinearGradient(0, -480, 0, -180); cg.addColorStop(0, "#3a3a40"); cg.addColorStop(0.3, "#16161a"); cg.addColorStop(1, "#050506");
  g.fillStyle = cg; k.redondo(g, -300, -480, 900, 300, 140); g.fill();     // caldera
  g.strokeStyle = "#5a5148"; g.lineWidth = 10; for (const bx of [-100, 150, 400]) { g.beginPath(); g.moveTo(bx, -480); g.lineTo(bx, -180); g.stroke(); }
  g.fillStyle = "#0b0b0d"; g.fillRect(380, -680, 110, 210); g.fillRect(350, -700, 170, 40);   // chimenea
  g.fillStyle = "#1a1a1e"; g.beginPath(); g.arc(120, -490, 70, Math.PI, 0); g.fill();       // cúpula
  g.fillStyle = "#0b0b0d"; g.beginPath(); g.moveTo(600, -180); g.lineTo(760, -60); g.lineTo(600, -60); g.fill(); // quitapiedras
  g.fillStyle = "#fff4d0"; g.beginPath(); g.arc(610, -400, 46, 0, 6.283); g.fill(); k.brillo(g, 620, -400, 700, "255,236,190", 0.9);
  // el haz del faro
  g.save(); g.globalCompositeOperation = "lighter"; const hz = g.createLinearGradient(620, 0, 1700, 0); hz.addColorStop(0, "rgba(255,236,190,0.35)"); hz.addColorStop(1, "rgba(255,236,190,0)");
  g.fillStyle = hz; g.beginPath(); g.moveTo(620, -420); g.lineTo(1700, -650); g.lineTo(1700, -100); g.lineTo(620, -380); g.fill(); g.restore();
  // ruedas rojas con biela
  const a = t * 9;
  for (const rx of [-450, -120, 210]) {
    g.save(); g.translate(rx, -150);
    g.fillStyle = "#7a1a16"; g.beginPath(); g.arc(0, 0, 130, 0, 6.283); g.fill();
    g.fillStyle = "#2a0a08"; g.beginPath(); g.arc(0, 0, 100, 0, 6.283); g.fill();
    g.strokeStyle = "#9a2a20"; g.lineWidth = 12; g.rotate(a); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, 0); g.lineTo(100, 0); g.stroke(); }
    g.restore();
  }
  const bx = Math.cos(a) * 60, by = Math.sin(a) * 60;
  g.strokeStyle = "#7a7c80"; g.lineWidth = 22; g.beginPath(); g.moveTo(-450 + bx, -150 + by); g.lineTo(210 + bx, -150 + by); g.stroke();
  // el humo, que sale de la chimenea y se va hacia atrás
  for (const h of HUMO) {
    const edad = ((t * 1.3 + h.i / HUMO.length * 3) % 3), hx = 435 - edad * 900, hy = -720 - edad * 220 + Math.sin(edad * 3 + h.f) * 40, r = h.r * (0.5 + edad);
    const gr = g.createRadialGradient(hx, hy, 0, hx, hy, r); gr.addColorStop(0, `rgba(150,140,130,${0.45 * (1 - edad / 3)})`); gr.addColorStop(1, "rgba(150,140,130,0)");
    g.fillStyle = gr; g.fillRect(hx - r, hy - r, r * 2, r * 2);
  }
  g.restore();
}

export function dibuja(g, t) {
  const cerca = k.suave(k.tramo(t, T0, Tlle + 1));
  // el cielo de noche y la ciudad al fondo, que crece
  const sk = g.createLinearGradient(0, 0, 0, 1920); sk.addColorStop(0, "#05060c"); sk.addColorStop(0.55, "#1a1c2a"); sk.addColorStop(0.72, "#4a3628"); sk.addColorStop(1, "#0a0706");
  g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 540, 1250, 2200, "255,170,100", 0.25 + 0.3 * cerca);
  const esc = k.mez(0.8, 1.7, cerca), hor = 1200, scroll = t * 18;
  g.save(); g.translate(540, hor); g.scale(esc, esc);
  for (const b of SKY) {
    const x = b.x - scroll % 70;
    g.fillStyle = "#0d0c12"; g.fillRect(x, -b.h, b.w, b.h);
    for (const w of b.v) if (w.on) { g.fillStyle = "rgba(255,200,120,0.85)"; g.fillRect(x + 6 + w.x * (b.w - 16), -b.h + 10 + w.y * (b.h - 20), 6, 9); }
  }
  g.restore();
  // la tierra y la vía
  g.fillStyle = "#0b0908"; g.fillRect(0, 1200, 1080, 720);
  g.fillStyle = "#2a241e"; g.fillRect(0, 1555, 1080, 18);
  for (let x = -((t * 1400) % 90); x < 1080; x += 90) { g.fillStyle = "#1a1512"; g.fillRect(x, 1572, 50, 22); }
  // los postes del telégrafo, que pasan rápido
  for (let x = 1200 - ((t * 900) % 700); x > -200; x -= 700) { g.fillStyle = "#050404"; g.fillRect(x, 980, 16, 600); g.fillRect(x - 60, 1010, 136, 10); }
  // el tren
  locomotora(g, t, 420 + Math.sin(t * 1.1) * 6, 1540, 0.86);
  lluviaNieve(g, t);
  // el periódico: llega girando en «enero» y se para en «Ley Seca»
  const u = k.entra(k.tramo(t, Tene - 0.25, Tley - 0.05));
  if (u > 0) {
    g.save(); g.globalAlpha = Math.min(1, u * 3);
    g.fillStyle = `rgba(0,0,0,${0.45 * u})`; g.fillRect(0, 0, 1080, 1920); g.restore();
    periodico(g, 540, k.mez(1160, 1150, u), k.mez(80, 820, u), (1 - u) * 9.4, "¡LEY SECA!", "ENERO DE 1920", Math.min(1, u * 4));
    k.brillo(g, 540, 1150, 1600, "255,240,210", 0.3 * k.pulso(t, Tley, 0.15));
  }
  acabado(g, t);
}

function lluviaNieve(g, t) {
  // chispas de la locomotora
  const az2 = k.azar(Math.floor(t * 20));
  for (let i = 0; i < 6; i++) k.brillo(g, 700 + az2() * 200, 1100 + az2() * 120, 20, "255,160,80", 0.6);
}
