// «Capone estaba en Florida, y nadie pudo probar quién lo ordenó.»
// Corte en «Capone»: Florida a pleno sol. El mar turquesa, palmeras que se mecen, y Capone con traje claro y sombrero
// blanco, tranquilo. «nadie pudo probar»: una nube tapa el sol, el color se enfría y la cámara se acerca a su cara en
// sombra: nadie sabe.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone } from "../mundo.js";

const f = v.frase(7);
export const desde = f.inicio - 0.04;
const T0 = f.inicio, Tflo = f.t("florida"), Tnad = f.t("nadie"), Tord = f.t("ordeno"), Fin = v.frase(8).inicio;
export const momentos = { olas: T0 + 0.2, sombra: Tnad };
const CLARO = { sombrero: ["#cfc8b8", "#f6f1e4", "#cfc8b8"], traje: ["#b8a888", "#e8dcc0", "#a89878"], corbata: "#2a3a6a", cinta: "#2a2a2a" };

function palmera(g, x, y, h, t, fase) {
  g.save(); g.translate(x, y);
  const sw = Math.sin(t * 1.3 + fase) * 0.05;
  g.strokeStyle = "#6a4a30"; g.lineWidth = 34; g.lineCap = "round";
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(40, -h * 0.5, 60 + sw * h, -h); g.stroke();
  g.translate(60 + sw * h, -h);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.45 + Math.sin(t * 1.6 + i + fase) * 0.06;
    g.save(); g.rotate(a); g.fillStyle = i % 2 ? "#2f6a3a" : "#3e8048";
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(150, -60, 320, 40); g.quadraticCurveTo(150, 10, 0, 0); g.fill(); g.restore();
  }
  g.restore();
}

export function dibuja(g, t) {
  const frio = k.suave(k.tramo(t, Tnad - 0.2, Tnad + 0.6));
  const Z = k.mez(1.0, 1.08, k.tramo(t, T0, Tnad)) + 0.35 * k.suave(k.tramo(t, Tnad, Fin + 0.3)), cy = k.mez(1150, 1020, k.suave(k.tramo(t, Tnad, Fin))), cx = 540;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  // cielo y sol
  const sk = g.createLinearGradient(0, -200, 0, 1100); sk.addColorStop(0, k.mezColor("#2a8ad0", "#3a4a5e", frio)); sk.addColorStop(1, k.mezColor("#bfe6f2", "#7a8896", frio));
  g.fillStyle = sk; g.fillRect(-500, -500, 2100, 1700);
  k.brillo(g, 820, 330, 700, "255,240,180", 0.9 * (1 - frio)); g.fillStyle = `rgba(255,248,210,${1 - frio * 0.7})`; g.beginPath(); g.arc(820, 330, 90, 0, 6.283); g.fill();
  // la nube que tapa el sol
  const nx = k.mez(1500, 820, frio);
  g.fillStyle = k.mezColor("#e8eef2", "#5a6472", frio); for (const [dx, dy, r] of [[-120, 20, 110], [0, -20, 150], [130, 20, 120], [40, 60, 130]]) { g.beginPath(); g.arc(nx + dx, 330 + dy, r, 0, 6.283); g.fill(); }
  // el mar
  const mg = g.createLinearGradient(0, 1000, 0, 1300); mg.addColorStop(0, k.mezColor("#1aa0b8", "#2a4a5a", frio)); mg.addColorStop(1, k.mezColor("#56d0d0", "#3a5a66", frio));
  g.fillStyle = mg; g.fillRect(-500, 1000, 2100, 300);
  g.strokeStyle = `rgba(255,255,255,${0.5 - frio * 0.3})`; g.lineWidth = 4;
  for (let i = 0; i < 8; i++) { const y = 1030 + i * 34, o = (t * 40 + i * 70) % 200; g.beginPath(); for (let x = -500 + o; x < 1600; x += 200) { g.moveTo(x, y); g.lineTo(x + 70, y); } g.stroke(); }
  // la arena / terraza
  g.fillStyle = k.mezColor("#f0d8a8", "#7a7468", frio); g.fillRect(-500, 1300, 2100, 1100);
  palmera(g, 80, 1500, 900, t, 0); palmera(g, 1010, 1480, 1000, t, 2);
  // Capone de traje claro
  capone(g, 540, 2250, 780, { luz: k.mez(0.95, 0.25, frio), ropa: CLARO, cicatriz: 0.4, giro: Math.sin(t * 0.9) * 0.2 });
  g.restore();
  if (frio > 0) { g.fillStyle = `rgba(20,30,50,${0.25 * frio})`; g.fillRect(0, 0, 1080, 1920); }
  acabado(g, t, { velo: 0.4, vineta: k.mez(0.4, 0.8, frio) });
}
