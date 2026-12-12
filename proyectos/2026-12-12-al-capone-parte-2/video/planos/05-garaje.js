// «Hasta el 14 de febrero de 1929. Falsos policías entraron a un garaje y…»
// Corte en «Hasta»: una mañana de nieve en Chicago. Un corazón rojo de San Valentín cae girando y se posa en la nieve en
// «febrero». La cámara sube y deja ver la calle: el garaje de enfrente. «Falsos policías»: un auto negro con insignia
// de policía llega y frena; bajan hombres de uniforme azul y cruzan hacia el garaje («entraron»); la puerta se cierra
// en «garaje».
import * as k from "#kit";
import { v } from "#voz";
import { acabado, autoLado, capone, fuente } from "../mundo.js";

const f5 = v.frase(5), f6 = v.frase(6);
export const desde = "hasta";
const T0 = f5.inicio, Tfeb = f5.t("febrero"), Tano = f5.t("1929"), Tfal = f6.t("falsos"), Tpol = f6.t("policias"), Tent = f6.t("entraron"), Tgar = f6.t("garaje"), Fin = f6.t("fusilaron");
export const momentos = { corazon: Tfeb - 0.05, motor: Tfal - 0.6, freno: Tpol + 0.05, puerta: Tgar + 0.3, pasos: [Tpol + 0.4, Tpol + 0.7, Tpol + 1.0] };
const POLI = { sombrero: ["#141a2c", "#2a3450", "#141a2c"], traje: ["#0c1222", "#1e2844", "#0c1222"], corbata: "#0c1222", cinta: "#0a0a0a" };
const az = k.azar(81);
const NIEVE = Array.from({ length: 220 }, () => ({ x: az() * 1200 - 60, y: az() * 2000, v: 60 + az() * 120, r: 2 + az() * 5, f: az() * 6 }));

function calle(g, t) {
  // cielo blanco de invierno y la fachada del garaje
  const sk = g.createLinearGradient(0, -600, 0, 1300); sk.addColorStop(0, "#8c99a8"); sk.addColorStop(1, "#d7dbe0");
  g.fillStyle = sk; g.fillRect(-1200, -1000, 3500, 3000);
  g.fillStyle = "#6a4a3a"; g.fillRect(-300, 300, 1700, 900);
  for (let r = 0; r < 22; r++) for (let c = -3; c < 22; c++) { g.fillStyle = (r + c) % 3 ? "#73503e" : "#62453a"; g.fillRect(c * 80 + (r % 2) * 40, 300 + r * 41, 76, 37); }
  g.fillStyle = "#e7ebef"; g.fillRect(-300, 290, 1700, 18);
  // el letrero y las ventanas tapadas
  fuente();
  g.fillStyle = "#2a2018"; g.fillRect(150, 380, 780, 120);
  g.fillStyle = "#e7dcc0"; g.font = "96px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("S-M-C CARTAGE CO.", 540, 444);
  for (const x of [40, 880]) { g.fillStyle = "#1e1814"; g.fillRect(x, 580, 160, 220); g.fillStyle = "#c9c2b0"; g.fillRect(x + 10, 590, 140, 200); }
  // el portón (se cierra en «garaje»)
  const cierra = k.suave(k.tramo(t, Tgar - 0.1, Tgar + 0.45));
  g.fillStyle = "#0e0b09"; g.fillRect(300, 620, 480, 580);
  const ab = k.mez(1, 0, cierra);
  g.fillStyle = "#4a3a2c"; g.fillRect(300, 620, 240 * (1 - ab), 580); g.fillRect(780 - 240 * (1 - ab), 620, 240 * (1 - ab), 580);
  g.strokeStyle = "rgba(0,0,0,0.4)"; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(300 + i * 40 * (1 - ab), 620); g.lineTo(300 + i * 40 * (1 - ab), 1200); g.stroke(); }
  // la acera y la calle con nieve
  g.fillStyle = "#dfe4ea"; g.fillRect(-1200, 1200, 3500, 90);
  const cg = g.createLinearGradient(0, 1290, 0, 2400); cg.addColorStop(0, "#b9c0c8"); cg.addColorStop(1, "#eef1f4");
  g.fillStyle = cg; g.fillRect(-1200, 1290, 3500, 1300);
  g.strokeStyle = "rgba(120,130,140,0.35)"; g.lineWidth = 10; for (const y of [1560, 1640]) { g.beginPath(); g.moveTo(-1200, y); g.lineTo(2300, y); g.stroke(); }
}

export function dibuja(g, t) {
  // la cámara: abajo, con el corazón en la nieve → sube y se aleja a la calle
  const sube = k.suave(k.tramo(t, Tano - 0.1, Tfal + 0.2));
  const Z = k.mez(k.mez(1.6, 1.75, k.tramo(t, T0, Tano)), 0.92, sube) + 0.04 * k.tramo(t, Tfal, Fin);
  const cy = k.mez(1980, 980, sube), cx = k.mez(560, 540, sube);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  calle(g, t);
  // el auto de policía: llega por la izquierda y frena delante del garaje
  const ua = k.tramo(t, Tfal - 0.9, Tpol + 0.1), xa = k.mez(-1500, 120, 1 - Math.pow(1 - ua, 2.4));
  if (ua > 0) {
    g.save(); g.translate(xa, 1620); g.rotate(k.pulso(t, Tpol + 0.1, 0.12) * 0.03);
    autoLado(g, 0, 0, 175, { faros: 0.3, rueda: ua * 30 });
    g.fillStyle = "#d9b04a"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 18 : 42; g.lineTo(-0.05 * 175 + Math.cos(a) * r, -1.2 * 175 + Math.sin(a) * r); } g.fill();
    g.restore();
  }
  // los falsos policías: bajan y cruzan hacia el portón
  for (let i = 0; i < 4; i++) {
    const u = k.tramo(t, Tpol + 0.15 + i * 0.12, Tgar + 0.1 + i * 0.08);
    if (u <= 0 || u >= 1) continue;
    const x = k.mez(420 + i * 90, 470 + i * 50, u), y = k.mez(1660, 1215, u), s = k.mez(340, 250, u);
    const al = k.tramo(u, 0, 0.18) * (1 - k.tramo(u, 0.85, 1));
    g.save(); g.globalAlpha *= al;
    capone(g, x, y + Math.abs(Math.sin(u * 20)) * -8, s, { silueta: 0.8, rim: "200,215,240", cicatrices: 0, ropa: POLI, giro: 0.6 });
    g.restore();
  }
  // el corazón de San Valentín: cae girando y se posa en la nieve en «febrero»
  const uc = k.tramo(t, T0 - 0.2, Tfeb);
  const hx = 560 + Math.sin(uc * 7) * 70 * (1 - uc), hy = k.mez(1560, 2020, k.suave(uc));
  g.save(); g.translate(hx, hy); g.rotate(Math.sin(uc * 9) * 0.6 * (1 - uc) + 0.2); g.scale(1, k.mez(1, 0.55, k.suave(k.tramo(t, Tfeb - 0.15, Tfeb + 0.1))));
  g.fillStyle = "rgba(0,0,0,0.15)"; g.beginPath(); g.ellipse(10, 80, 110, 20, 0, 0, 6.283); g.fill();
  g.fillStyle = "#c8282e"; g.beginPath(); g.moveTo(0, 70); g.bezierCurveTo(-140, -20, -80, -120, 0, -50); g.bezierCurveTo(80, -120, 140, -20, 0, 70); g.fill();
  g.fillStyle = "rgba(255,255,255,0.3)"; g.beginPath(); g.ellipse(-45, -40, 22, 12, -0.6, 0, 6.283); g.fill();
  g.strokeStyle = "#f2e3c8"; g.lineWidth = 5; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(0, 50); g.bezierCurveTo(-110, -15, -70, -95, 0, -35); g.bezierCurveTo(70, -95, 110, -15, 0, 50); g.stroke(); g.setLineDash([]);
  g.restore();
  g.restore();
  // la nieve que cae (delante)
  for (const p of NIEVE) { const y = (p.y + t * p.v) % 2000 - 40; g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.arc(p.x + Math.sin(t * 0.8 + p.f) * 30, y, p.r, 0, 6.283); g.fill(); }
  acabado(g, t, { velo: 0.5, vineta: 0.6 });
}
