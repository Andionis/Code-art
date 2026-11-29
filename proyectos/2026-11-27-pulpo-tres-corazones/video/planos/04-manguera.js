// «como el agua en una manguera que pisas.»
// Corte en «como»: un jardín al sol; una manguera verde echa un chorro fuerte.
// - Primer fotograma: el chorro ya sale fuerte, en arco, hacia la derecha.
// - «pisas»: un zapato baja y pisa la manguera; se aplasta y el chorro se queda en un hilito. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { velo } from "../mundo.js";

export const desde = "como";

const { suave: su, tramo: tr, mez, entra } = k;
const f5 = v.frase(5);
const Tpis = f5.t("pisas");
export const momentos = { pisa: Tpis };

const BOQ = [470, 1090]; // la boquilla
const az = k.azar(88);
const GOTAS = Array.from({ length: 140 }, () => ({ ph: az(), dy: (az() - 0.5) * 2, r: 5 + az() * 9 }));
const PASTO = Array.from({ length: 260 }, () => ({ x: az() * 1120 - 20, y: 900 + az() * 1050, h: 30 + az() * 60, a: (az() - 0.5) * 0.5 }));

function chorro(g, f, t) {
  // un arco: sale hacia arriba a la derecha y cae; su largo depende de la fuerza
  const vx = mez(40, 360, f), vy = mez(20, -620, f), fin = mez(0.3, 1, f);
  const pt = (v) => { const u = v * fin; return [BOQ[0] + 40 + vx * u, BOQ[1] - 20 + vy * u + 900 * u * u]; };
  g.save(); g.lineCap = "round";
  g.strokeStyle = "rgba(170,225,255,0.55)"; g.lineWidth = mez(8, 34, f);
  g.beginPath(); for (let j = 0; j <= 30; j++) { const [x, y] = pt(j / 30); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = mez(3, 10, f);
  g.beginPath(); for (let j = 0; j <= 30; j++) { const [x, y] = pt(j / 30); j ? g.lineTo(x, y - 4) : g.moveTo(x, y - 4); } g.stroke();
  for (const q of GOTAS) {
    const u = (t * 1.6 + q.ph) % 1;
    const [x, y] = pt(u * 1.08);
    g.fillStyle = `rgba(210,240,255,${0.8 * (1 - u * 0.6)})`;
    g.beginPath(); g.arc(x + q.dy * 14 * u * f, y + q.dy * 20 * u, q.r * mez(0.5, 1, f), 0, 6.283); g.fill();
  }
  g.restore();
}

function zapato(g, x, y) {
  g.save(); g.translate(x, y);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(10, 30, 230, 26, 0, 0, 6.283); g.fill();
  // la pierna, con su pantalón
  const pg = g.createLinearGradient(-120, 0, 60, 0); pg.addColorStop(0, "#14306b"); pg.addColorStop(0.45, "#3a6cd0"); pg.addColorStop(1, "#1d3f8a");
  g.fillStyle = pg; g.beginPath(); g.moveTo(-130, -1300); g.lineTo(70, -1300); g.lineTo(55, -175); g.lineTo(-120, -175); g.closePath(); g.fill();
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(k.red, -140, -1300, 220, 1130); g.restore();
  g.fillStyle = "#2a55ad"; k.redondo(g, -128, -215, 190, 50, 10); g.fill();
  g.strokeStyle = "rgba(255,210,120,0.6)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-100, -1300); g.lineTo(-95, -220); g.stroke();
  // la parte de arriba del zapato
  const zg = g.createLinearGradient(0, -200, 0, 0); zg.addColorStop(0, "#ff5a4a"); zg.addColorStop(1, "#b81f17");
  g.fillStyle = zg; g.beginPath(); g.moveTo(-130, -200); g.lineTo(40, -200); g.quadraticCurveTo(70, -110, 200, -80);
  g.quadraticCurveTo(250, -60, 235, -10); g.lineTo(-140, -10); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 8; g.lineCap = "round";
  for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(-10 + j * 32, -170 + j * 22); g.lineTo(40 + j * 32, -160 + j * 22); g.stroke(); }
  // la suela
  g.fillStyle = "#f2f2ee"; k.redondo(g, -150, -20, 400, 46, 20); g.fill();
  g.fillStyle = "#c9c9c2"; g.fillRect(-150, 12, 400, 10);
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(-40, -170, 60, 14, -0.2, 0, 6.283); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  // el cielo y el sol
  const cg = g.createLinearGradient(0, 0, 0, 1000); cg.addColorStop(0, "#3aa0f0"); cg.addColorStop(1, "#bfe8ff");
  g.fillStyle = cg; g.fillRect(0, 0, 1080, 1000);
  k.brillo(g, 880, 260, 900, "255,240,190", 0.7);
  // el pasto
  const pg = g.createLinearGradient(0, 860, 0, 1920); pg.addColorStop(0, "#7bd04a"); pg.addColorStop(1, "#2f7d22");
  g.fillStyle = pg; g.fillRect(0, 880, 1080, 1040);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, -200, 860, 1500, 1200); g.restore();
  g.lineCap = "round";
  for (const p of PASTO) {
    g.strokeStyle = p.y > 1300 ? "#3f9a2c" : "#5cb83a"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo(p.x + p.a * 40, p.y - p.h * 0.6, p.x + p.a * 80 + 6 * Math.sin(t * 2 + p.x), p.y - p.h); g.stroke();
  }
  g.save(); g.translate(450, 1150); g.scale(1.45, 1.45); g.translate(-450, -1150);
  const pisa = entra(tr(t, Tpis - 0.18, Tpis + 0.08));
  const fuerza = 1 - 0.9 * su(tr(t, Tpis, Tpis + 0.3));
  // la manguera: de la izquierda a la boquilla; bajo el zapato se aplasta
  const PX = 230;
  const hy = (x) => 1185 + 25 * Math.sin(x * 0.01) - Math.max(0, x - 320) * 0.45;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 60;
  g.beginPath(); for (let x = -40; x <= BOQ[0]; x += 20) { const y = hy(x) + 26; x === -40 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  for (const [w, col] of [[56, "#1d6b2a"], [44, "#2fa043"], [14, "#8be59b"]]) {
    g.strokeStyle = col; g.lineWidth = w;
    g.beginPath();
    for (let x = -40; x <= BOQ[0]; x += 10) {
      const aplast = pisa * Math.exp(-((x - PX) ** 2) / 3000);
      const y = hy(x) + (w === 14 ? -10 : 0) + 14 * aplast;
      x === -40 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
  }
  g.restore();
  // la boquilla de metal
  g.save(); g.translate(BOQ[0], BOQ[1]); g.rotate(-0.45);
  const mg = g.createLinearGradient(0, -30, 0, 30); mg.addColorStop(0, "#fff3b0"); mg.addColorStop(0.5, "#e0b23a"); mg.addColorStop(1, "#8a6512");
  g.fillStyle = mg; k.redondo(g, -40, -32, 110, 64, 14); g.fill();
  g.restore();
  chorro(g, fuerza, t);
  // el zapato baja
  const zy = mez(-260, hy(PX) - 18, pisa);
  zapato(g, PX - 20, zy);
  g.restore();
  velo(g, 0.35);
}
