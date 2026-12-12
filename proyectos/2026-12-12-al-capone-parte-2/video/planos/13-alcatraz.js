// «Terminó en Alcatraz, después de pasar por otras prisiones.»
// Corte en «Terminó»: la bahía de noche, con niebla. La isla de Alcatraz, la cárcel encima con sus ventanas, y el faro
// cuyo haz barre la niebla. La cámara vuela sobre el agua hacia la isla.
import * as k from "#kit";
import { v } from "#voz";
import { acabado } from "../mundo.js";

const f = v.frase(13);
export const desde = "termino";
const T0 = f.inicio, Talc = f.t("alcatraz"), Fin = v.frase(14).inicio;
export const momentos = { sirena: T0 + 0.15, olas: Talc };
const az = k.azar(101);
const VENT = Array.from({ length: 36 }, () => ({ on: az() < 0.5, f: az() * 6 }));

export function dibuja(g, t) {
  const u = k.tramo(t, T0, Fin);
  const Z = k.mez(0.85, 1.25, k.suave(u)), cy = k.mez(1000, 1060, u);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - cy * Z);
  // el cielo de noche con niebla
  const sk = g.createLinearGradient(0, -400, 0, 1200); sk.addColorStop(0, "#0a1018"); sk.addColorStop(1, "#3a4a56");
  g.fillStyle = sk; g.fillRect(-800, -800, 2700, 2200);
  // la isla: roca oscura
  g.fillStyle = "#14181c"; g.beginPath(); g.moveTo(-300, 1180); g.quadraticCurveTo(-100, 900, 200, 880); g.lineTo(900, 860); g.quadraticCurveTo(1200, 900, 1400, 1180); g.fill();
  // el bloque de celdas
  const bg = g.createLinearGradient(0, 640, 0, 900); bg.addColorStop(0, "#6a6e70"); bg.addColorStop(1, "#2a2e30");
  g.fillStyle = bg; g.fillRect(140, 660, 760, 230);
  g.fillStyle = "#4a4e50"; g.fillRect(120, 640, 800, 24);
  VENT.forEach((w, i) => { const c = i % 12, r = Math.floor(i / 12); g.fillStyle = w.on ? `rgba(255,214,140,${0.6 + 0.2 * Math.sin(t * 2 + w.f)})` : "#141618"; g.fillRect(170 + c * 60, 690 + r * 62, 26, 38); });
  // el faro y su haz
  g.fillStyle = "#8a8c88"; g.fillRect(890, 420, 44, 260); g.fillStyle = "#3a3c3a"; g.fillRect(880, 400, 64, 30);
  const ang = t * 1.6;
  g.save(); g.globalCompositeOperation = "lighter";
  const L = 2200, dx = Math.cos(ang), sp = Math.abs(Math.sin(ang)) * 0.6 + 0.4;
  const hg = g.createLinearGradient(912, 0, 912 + dx * L, 0); hg.addColorStop(0, `rgba(255,240,200,${0.4 * sp})`); hg.addColorStop(1, "rgba(255,240,200,0)");
  g.fillStyle = hg; g.beginPath(); g.moveTo(912, 400); g.lineTo(912 + dx * L, 400 - 260); g.lineTo(912 + dx * L, 400 + 260); g.fill();
  g.restore();
  k.brillo(g, 912, 400, 300, "255,240,200", 0.9);
  // el agua: olas que se mueven
  const wg = g.createLinearGradient(0, 1100, 0, 2400); wg.addColorStop(0, "#1a2834"); wg.addColorStop(1, "#05080c");
  g.fillStyle = wg; g.fillRect(-800, 1120, 2700, 1400);
  for (let i = 0; i < 26; i++) { const y = 1140 + i * i * 2.2, o = (t * (30 + i * 4) + i * 90) % 260; g.strokeStyle = `rgba(160,190,210,${0.12 + i * 0.008})`; g.lineWidth = 2 + i * 0.25; g.beginPath(); for (let x = -800 + o - 260; x < 1900; x += 260) { g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 6 - i * 0.4, x + 120, y); } g.stroke(); }
  // el reflejo de las luces en el agua
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,200,120,0.12)"; for (let i = 0; i < 12; i++) g.fillRect(180 + i * 60 + Math.sin(t * 3 + i) * 6, 1140, 18, 260); g.restore();
  g.restore();
  // la niebla que pasa
  for (let i = 0; i < 5; i++) {
    const x = ((t * 60 + i * 400) % 2000) - 500, y = 900 + i * 150, r = 500;
    const ng = g.createRadialGradient(x, y, 0, x, y, r); ng.addColorStop(0, "rgba(170,185,195,0.16)"); ng.addColorStop(1, "rgba(170,185,195,0)");
    g.fillStyle = ng; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  acabado(g, t, { velo: 0.45 });
}
