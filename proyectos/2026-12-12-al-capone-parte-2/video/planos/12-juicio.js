// «En octubre de 1931 lo declararon culpable de evasión de impuestos: once años de prisión.»
// Corte en «En»: la sala del tribunal, madera oscura y ventiladores. El juez en lo alto; Capone, de espaldas, en el
// banquillo. En «culpable» el mazo cae y la sala tiembla. «once años de prisión»: once barrotes bajan uno a uno hasta
// cerrar la imagen.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fuente } from "../mundo.js";

const f = v.frase(12);
export const desde = f.inicio - 0.04;
const T0 = f.inicio, Tdec = f.t("declararon"), Tcul = f.t("culpable"), Tonc = f.t("once"), Tpri = f.t("prision"), Fin = v.frase(13).inicio;
export const barrotes = Array.from({ length: 11 }, (_, i) => Tonc - 0.05 + i * 0.075);
export const momentos = { mazo: Tcul + 0.12, barrotes };

export function dibuja(g, t) {
  fuente();
  const golpe = k.pulso(t, Tcul + 0.12, 0.06);
  const Z = k.mez(1.0, 1.15, k.suave(k.tramo(t, T0, Tcul))) + 0.04 * k.tramo(t, Tcul, Fin);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - 1000 * Z + golpe * 12);
  // la pared de madera y la bandera
  const wg = g.createLinearGradient(0, 0, 0, 1900); wg.addColorStop(0, "#2a1a10"); wg.addColorStop(1, "#4a2e1a");
  g.fillStyle = wg; g.fillRect(-300, -300, 1700, 2600);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 6; for (let x = -300; x < 1400; x += 120) { g.strokeRect(x + 10, 300, 100, 700); }
  // los ventiladores del techo
  for (const x of [200, 880]) { g.save(); g.translate(x, 260); g.fillStyle = "#1a1210"; g.fillRect(-6, -200, 12, 200); g.rotate(t * 7); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.ellipse(80, 0, 80, 14, 0, 0, 6.283); g.fill(); } g.restore(); }
  // el estrado del juez
  g.fillStyle = "#5a3820"; g.fillRect(140, 820, 800, 420); g.fillStyle = "#6e4628"; g.fillRect(120, 800, 840, 40);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 6; for (const x of [200, 460, 720]) g.strokeRect(x, 880, 200, 300);
  // el juez de toga negra
  g.fillStyle = "#0c0c10"; g.beginPath(); g.moveTo(400, 820); g.quadraticCurveTo(420, 620, 540, 600); g.quadraticCurveTo(660, 620, 680, 820); g.fill();
  g.fillStyle = "#c09070"; g.beginPath(); g.ellipse(540, 545, 58, 70, 0, 0, 6.283); g.fill();
  g.fillStyle = "#d8d4cc"; g.beginPath(); g.ellipse(540, 495, 62, 34, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#e8e2d4"; g.fillRect(522, 610, 36, 40);
  // el mazo
  const um = k.tramo(t, Tcul - 0.25, Tcul + 0.12), sube = k.tramo(t, Tcul + 0.4, Tcul + 0.9);
  const ang = k.mez(-1.1, 0.15, um * um) - 0.9 * k.suave(sube) * 0;
  g.save(); g.translate(680, 790); g.rotate(ang);
  g.fillStyle = "#8a5a32"; k.redondo(g, -200, -8, 200, 16, 6); g.fill(); k.redondo(g, -270, -50, 90, 100, 16); g.fill();
  g.restore();
  if (golpe > 0.05) k.brillo(g, 430, 800, 500, "255,230,180", 0.7 * golpe);
  // la barandilla y Capone de espaldas en primer plano (su sombrero, sus hombros)
  g.fillStyle = "#3a2414"; g.fillRect(-300, 1420, 1700, 40);
  for (let x = -260; x < 1400; x += 70) g.fillRect(x, 1460, 24, 300);
  g.fillStyle = "#2a1a0e"; g.fillRect(-300, 1760, 1700, 600);
  capone(g, 300, 2550, 760, { silueta: 0.85, rim: "255,200,140", giro: 0.4 });
  g.restore();
  // los once barrotes bajan uno a uno
  barrotes.forEach((tb, i) => {
    const u = k.entra(k.tramo(t, tb, tb + 0.18));
    if (u <= 0) return;
    const x = 50 + i * 98, y1 = k.mez(-1950, 0, u);
    const bg = g.createLinearGradient(x - 22, 0, x + 22, 0); bg.addColorStop(0, "#2a2e34"); bg.addColorStop(0.45, "#c8ced8"); bg.addColorStop(1, "#30343c");
    g.fillStyle = bg; g.fillRect(x - 22, y1, 44, 1920);
  });
  const cierra = k.tramo(t, Tpri, Fin);
  if (cierra > 0) { g.fillStyle = `rgba(0,0,0,${0.45 * cierra})`; g.fillRect(0, 0, 1080, 1920); }
  acabado(g, t, { velo: 0.45 });
}
