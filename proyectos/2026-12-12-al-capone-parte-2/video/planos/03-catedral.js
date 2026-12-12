// «…Weiss fue asesinado a tiros frente a una catedral.»
// Corte en «Weiss»: una tarde gris de octubre. Weiss cruza la calle hacia la escalinata de una catedral gótica. En
// «asesinado», fogonazos desde una ventana de enfrente (a la izquierda); las palomas de la escalinata echan a volar y
// su sombrero sale rodando por los escalones. La cámara sube con las palomas hasta las torres y el rosetón
// («catedral»). Sin enseñar el cuerpo.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone } from "../mundo.js";

const f = v.frase(3);
export const desde = "weiss#2";
const T0 = f.t("weiss", 2), Tase = f.t("asesinado"), Ttir = f.t("tiros"), Tcat = f.t("catedral"), Fin = v.frase(4).inicio;
export const disparos = [0, 0.13, 0.26, 0.42, 0.55].map((d) => Tase + 0.05 + d);
export const momentos = { palomas: Tase + 0.2, campana: Tcat + 0.1 };
const WEISS = { sombrero: ["#231c18", "#4a3c32", "#231c18"], traje: ["#2a1c14", "#5a3e2c", "#2a1c14"], corbata: "#1d3a2a", cinta: "#0a0808" };
const az = k.azar(61);
const PALOMAS = Array.from({ length: 16 }, () => ({ x: 120 + az() * 840, y: 1500 + az() * 300, vx: (az() - 0.5) * 500, vy: -500 - az() * 500, f: az() * 6 }));

function catedral(g, t) {
  // cielo gris de tarde
  const sk = g.createLinearGradient(0, -1600, 0, 1200); sk.addColorStop(0, "#5d6670"); sk.addColorStop(1, "#b9ab98");
  g.fillStyle = sk; g.fillRect(-400, -2000, 1900, 4200);
  // la fachada de piedra
  const pg = g.createLinearGradient(0, 0, 1080, 0); pg.addColorStop(0, "#5c5248"); pg.addColorStop(0.5, "#8a7d6c"); pg.addColorStop(1, "#4e463e");
  g.fillStyle = pg;
  g.fillRect(140, -600, 800, 2000);
  // las dos torres con aguja
  for (const x of [140, 760]) {
    g.fillRect(x, -1100, 180, 600);
    g.beginPath(); g.moveTo(x - 10, -1100); g.lineTo(x + 90, -1560); g.lineTo(x + 190, -1100); g.fill();
    g.fillStyle = "#2a2420"; for (const yy of [-1000, -800]) { g.beginPath(); g.moveTo(x + 60, yy + 140); g.lineTo(x + 60, yy + 40); g.quadraticCurveTo(x + 90, yy - 10, x + 120, yy + 40); g.lineTo(x + 120, yy + 140); g.fill(); }
    g.fillStyle = pg;
  }
  // el frontón y el rosetón
  g.beginPath(); g.moveTo(320, -600); g.lineTo(540, -900); g.lineTo(760, -600); g.fill();
  g.save(); g.translate(540, -280);
  g.fillStyle = "#2a2622"; g.beginPath(); g.arc(0, 0, 200, 0, 6.283); g.fill();
  const vg = g.createRadialGradient(0, 0, 10, 0, 0, 190); vg.addColorStop(0, "#e8c070"); vg.addColorStop(0.5, "#8a3a5a"); vg.addColorStop(1, "#2a3a7a");
  g.fillStyle = vg; g.beginPath(); g.arc(0, 0, 180, 0, 6.283); g.fill();
  g.strokeStyle = "#3a332c"; g.lineWidth = 14; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(180, 0); g.stroke(); }
  g.beginPath(); g.arc(0, 0, 70, 0, 6.283); g.stroke();
  g.restore();
  k.brillo(g, 540, -280, 500, "255,210,150", 0.25 + 0.2 * k.pulso(t, Tcat + 0.2, 0.5));
  // el portal ojival
  g.fillStyle = "#1a1512"; g.beginPath(); g.moveTo(400, 1180); g.lineTo(400, 400); g.quadraticCurveTo(540, 120, 680, 400); g.lineTo(680, 1180); g.fill();
  g.strokeStyle = "#6a5e50"; g.lineWidth = 16; for (const o of [30, 60]) { g.beginPath(); g.moveTo(400 - o, 1180); g.lineTo(400 - o, 400); g.quadraticCurveTo(540, 120 - o * 1.6, 680 + o, 400); g.lineTo(680 + o, 1180); g.stroke(); }
  for (const x of [230, 850]) { g.fillStyle = "#1a1512"; g.beginPath(); g.moveTo(x - 50, 900); g.lineTo(x - 50, 520); g.quadraticCurveTo(x, 420, x + 50, 520); g.lineTo(x + 50, 900); g.fill(); }
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(k.manchas, 140, -1560, 800, 2960); g.restore();
  // la escalinata
  for (let i = 0; i < 8; i++) { const y = 1180 + i * 50; g.fillStyle = i % 2 ? "#8c8070" : "#a09482"; g.fillRect(-300 - i * 30, y, 1680 + i * 60, 50); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-300 - i * 30, y + 40, 1680 + i * 60, 10); }
  // la acera y la calle
  g.fillStyle = "#6a6258"; g.fillRect(-500, 1580, 2100, 600);
}

export function dibuja(g, t) {
  // la cámara: abajo, con Weiss; en «asesinado» sube con las palomas hasta el rosetón
  const sube = k.suave(k.tramo(t, Tase + 0.25, Tcat + 0.3));
  const Z = k.mez(1.05, 0.9, sube), cy = k.mez(1330, -150, sube), cx = 540;
  let shx = 0; for (const d of disparos) shx += k.pulso(t, d, 0.04) * 8;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z + shx, 960 - cy * Z);
  catedral(g, t);
  // Weiss camina hacia la escalinata; en los disparos sale del cuadro por abajo con la cámara que sube
  const xw = k.mez(260, 470, k.tramo(t, T0 - 0.5, Tase + 0.1)), paso = Math.sin(t * 9) * 6 * (1 - k.tramo(t, Tase, Tase + 0.1));
  const cae = k.suave(k.tramo(t, Tase + 0.2, Tase + 0.8));
  g.save(); g.translate(xw, 1700 + paso); g.scale(1, 1 - 0.3 * cae); g.translate(-xw, -1700);
  capone(g, xw, 1700 + paso, 560, { luz: 0.55, cicatrices: 0, ropa: WEISS, giro: 0.3 });
  g.restore();
  // su sombrero rueda por los escalones (después de los disparos)
  const us = k.tramo(t, Tase + 0.2, Tase + 1.6);
  if (us > 0) {
    const hx = xw + 160 * us + 60, hy = 1700 - 1.0 * 560 + us * 520 - Math.abs(Math.sin(us * 14)) * 60 * (1 - us);
    g.save(); g.translate(hx, hy); g.rotate(us * 9);
    g.fillStyle = "#2c241e"; g.beginPath(); g.ellipse(0, 0, 130, 30, 0, 0, 6.283); g.fill(); g.fillStyle = "#3a3028"; g.beginPath(); g.ellipse(0, -30, 70, 40, 0, Math.PI, 0); g.fill();
    g.restore();
  }
  // las palomas: echan a volar con los disparos
  const vu = t - (Tase + 0.12);
  for (const p of PALOMAS) {
    const u = Math.max(0, vu);
    const x = p.x + p.vx * u, y = p.y + p.vy * u - 300 * u * u;
    const al = Math.sin(t * 22 + p.f) * (u > 0 ? 1 : 0.1);
    g.save(); g.translate(x, y); g.fillStyle = "#3a3634";
    g.beginPath(); g.ellipse(0, 0, 26, 14, 0, 0, 6.283); g.fill();
    g.beginPath(); g.moveTo(-6, 0); g.lineTo(-30, -36 * al); g.lineTo(10, -4); g.fill(); g.beginPath(); g.moveTo(6, 0); g.lineTo(34, -34 * al); g.lineTo(-6, -4); g.fill();
    g.restore();
  }
  g.restore();
  // los fogonazos llegan desde la izquierda (la ventana de enfrente)
  for (const d of disparos) { const p = k.pulso(t, d, 0.05); if (p > 0.03) { k.brillo(g, -60, 1150, 900, "255,220,170", 0.9 * p); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,230,190,${0.12 * p})`; g.fillRect(0, 0, 1080, 1920); g.restore(); } }
  acabado(g, t, { velo: 0.45 });
}
