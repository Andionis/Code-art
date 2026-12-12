// «Murió en 1947, con apenas 48 años.»
// Corte en «Murió»: Miami al atardecer. El sol, rojo, baja hacia el mar entre palmeras negras; en el porche de la casa
// blanca, una silla vacía con su sombrero encima. El sol toca el horizonte en «48». La cámara se acerca a la silla.
import * as k from "#kit";
import { v } from "#voz";
import { acabado } from "../mundo.js";

const f = v.frase(16);
export const desde = "murio";
const T0 = f.inicio, T48 = f.t("48"), Fin = v.frase(17).inicio;
export const momentos = { olas: T0 + 0.2 };

function palmera(g, x, y, h, t, fase, esc = 1) {
  g.save(); g.translate(x, y); g.scale(esc, esc);
  const sw = Math.sin(t * 1.1 + fase) * 0.04;
  g.strokeStyle = "#140a08"; g.lineWidth = 30; g.lineCap = "round";
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-50, -h * 0.5, -40 + sw * h, -h); g.stroke();
  g.translate(-40 + sw * h, -h); g.fillStyle = "#140a08";
  for (let i = 0; i < 7; i++) { g.save(); g.rotate(-Math.PI / 2 + (i - 3) * 0.48 + Math.sin(t * 1.4 + i + fase) * 0.05); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(150, -60, 320, 40); g.quadraticCurveTo(150, 10, 0, 0); g.fill(); g.restore(); }
  g.restore();
}

export function dibuja(g, t) {
  const u = k.tramo(t, T0, Fin);
  const Z = k.mez(1.0, 1.3, k.suave(u)), cx = k.mez(540, 600, u), cy = k.mez(1080, 1350, k.suave(u));
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  // el cielo del atardecer y el sol que baja
  const sk = g.createLinearGradient(0, -300, 0, 1150); sk.addColorStop(0, "#2a1a3e"); sk.addColorStop(0.5, "#c0483a"); sk.addColorStop(1, "#f4a24a");
  g.fillStyle = sk; g.fillRect(-500, -500, 2100, 1700);
  const sy = k.mez(820, 1110, k.tramo(t, T0 - 0.5, T48 + 0.2));
  k.brillo(g, 540, sy, 900, "255,170,90", 0.8);
  g.save(); g.beginPath(); g.rect(-500, -500, 2100, 1610); g.clip(); g.fillStyle = "#ffd890"; g.beginPath(); g.arc(540, sy, 120, 0, 6.283); g.fill(); g.restore();
  // el mar
  const mg = g.createLinearGradient(0, 1110, 0, 1400); mg.addColorStop(0, "#8a3a3a"); mg.addColorStop(1, "#2a1420");
  g.fillStyle = mg; g.fillRect(-500, 1110, 2100, 400);
  g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 10; i++) { const y = 1120 + i * 26, w = 200 - i * 12 + Math.sin(t * 3 + i) * 20; g.fillStyle = `rgba(255,190,110,${0.3 - i * 0.025})`; g.fillRect(540 - w / 2, y, w, 8); } g.restore();
  // el porche: suelo de madera, barandilla
  g.fillStyle = "#3a2420"; g.fillRect(-500, 1500, 2100, 1000);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 4; for (let y = 1520; y < 2500; y += 50) { g.beginPath(); g.moveTo(-500, y); g.lineTo(1600, y); g.stroke(); }
  g.fillStyle = "#e8d4c0"; g.fillRect(-500, 1300, 2100, 22); for (let x = -480; x < 1600; x += 80) g.fillRect(x, 1320, 16, 180);
  palmera(g, 60, 1320, 900, t, 0); palmera(g, 1050, 1320, 1000, t, 2, 1.1);
  // la silla de jardín vacía, con su sombrero
  g.save(); g.translate(660, 1880);
  g.fillStyle = "#e8e0d2"; g.strokeStyle = "#1a100c"; g.lineWidth = 6;
  g.fillRect(-150, -60, 300, 30); g.fillRect(-150, -60, 22, 260); g.fillRect(128, -60, 22, 260);
  g.save(); g.translate(0, -60); g.rotate(-0.15); g.fillRect(-150, -380, 300, 30); for (let i = 0; i < 4; i++) g.fillRect(-140, -340 + i * 80, 280, 50); g.restore();
  g.fillRect(-180, -170, 40, 120); g.fillRect(140, -170, 40, 120);
  // el sombrero
  g.fillStyle = "#4c4a48"; g.beginPath(); g.ellipse(10, -70, 150, 28, 0, 0, 6.283); g.fill();
  const hg = g.createLinearGradient(-90, 0, 90, 0); hg.addColorStop(0, "#4c4a48"); hg.addColorStop(0.5, "#a7a29a"); hg.addColorStop(1, "#55524e");
  g.fillStyle = hg; g.beginPath(); g.moveTo(-80, -78); g.quadraticCurveTo(-90, -170, -50, -185); g.quadraticCurveTo(10, -165, 70, -185); g.quadraticCurveTo(100, -170, 90, -78); g.fill();
  g.fillStyle = "#0c0b0b"; g.fillRect(-82, -100, 174, 20);
  g.restore();
  k.brillo(g, 640, 1750, 400, "255,180,100", 0.25);
  g.restore();
  acabado(g, t, { velo: 0.45 });
}
