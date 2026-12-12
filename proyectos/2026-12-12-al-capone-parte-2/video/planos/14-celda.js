// «La sífilis que llevaba años sin tratar avanzó y comenzó a destruir sus capacidades mentales.»
// Corte en «La»: la celda. Capone sin sombrero, con el uniforme de preso y el número 85, bajo la luz de la ventanita.
// En la pared, sus recuerdos dibujados con tiza: el sombrero, el auto, la ruleta, el dólar. «avanzó»: la imagen empieza
// a desdoblarse y temblar; «destruir»: los recuerdos se deshacen en polvo, uno a uno; la oscuridad cierra los bordes.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fuente } from "../mundo.js";

const f = v.frase(14);
export const desde = f.inicio - 0.04;
const T0 = f.inicio, Tsif = f.t("sifilis"), Tava = f.t("avanzo"), Tdes = f.t("destruir"), Tcap = f.t("capacidades"), Tmen = f.t("mentales"), Fin = v.frase(15).inicio;
const PRESO = { traje: ["#3e4650", "#6a7480", "#3a424c"], corbata: "#6a7480", sombrero: ["#000", "#000", "#000"], cinta: "#000" };
const RECUERDOS = [
  { x: 210, y: 720, tipo: "sombrero", t: Tdes },
  { x: 870, y: 700, tipo: "auto", t: Tdes + 0.35 },
  { x: 180, y: 1180, tipo: "ruleta", t: Tcap },
  { x: 900, y: 1160, tipo: "dolar", t: Tcap + 0.35 },
];
export const momentos = { tiza: RECUERDOS.map((r) => r.t) };
const az = k.azar(111);
const POLVO = Array.from({ length: 40 }, () => ({ dx: (az() - 0.5) * 220, dy: (az() - 0.5) * 160, v: 120 + az() * 200 }));

function tiza(g, r) {
  g.strokeStyle = "rgba(235,232,220,0.85)"; g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
  g.save(); g.translate(r.x, r.y);
  if (r.tipo === "sombrero") { g.beginPath(); g.ellipse(0, 40, 120, 24, 0, 0, 6.283); g.moveTo(-70, 30); g.quadraticCurveTo(-80, -60, -40, -70); g.quadraticCurveTo(0, -50, 40, -70); g.quadraticCurveTo(80, -60, 70, 30); g.stroke(); }
  else if (r.tipo === "auto") { g.beginPath(); g.moveTo(-130, 30); g.lineTo(-130, -40); g.lineTo(-40, -40); g.lineTo(-30, -80); g.lineTo(60, -80); g.lineTo(70, -30); g.lineTo(130, -20); g.lineTo(130, 30); g.closePath(); g.moveTo(-60, 50); g.arc(-80, 50, 26, 0, 6.283); g.moveTo(106, 50); g.arc(80, 50, 26, 0, 6.283); g.stroke(); }
  else if (r.tipo === "ruleta") { g.beginPath(); g.arc(0, 0, 90, 0, 6.283); g.moveTo(40, 0); g.arc(0, 0, 40, 0, 6.283); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); g.lineTo(Math.cos(a) * 90, Math.sin(a) * 90); } g.stroke(); }
  else { fuente(); g.fillStyle = "rgba(235,232,220,0.85)"; g.font = "200px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$", 0, 0); }
  g.restore();
}

function celda(g, t, deshace) {
  // la pared de cemento y la luz de la ventanita
  g.fillStyle = "#3a3e42"; g.fillRect(-300, -300, 1700, 2700);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, -300, -300, 1700, 2700); g.restore();
  g.fillStyle = "#14181c"; g.fillRect(440, 380, 200, 150);
  g.strokeStyle = "#2a2e32"; g.lineWidth = 12; for (const x of [490, 540, 590]) { g.beginPath(); g.moveTo(x, 380); g.lineTo(x, 530); g.stroke(); }
  g.save(); g.globalCompositeOperation = "lighter";
  const hg = g.createLinearGradient(0, 400, 0, 1900); hg.addColorStop(0, "rgba(200,215,235,0.22)"); hg.addColorStop(1, "rgba(200,215,235,0)");
  g.fillStyle = hg; g.beginPath(); g.moveTo(440, 460); g.lineTo(640, 460); g.lineTo(900, 1900); g.lineTo(240, 1900); g.fill(); g.restore();
  // los recuerdos de tiza
  for (const r of RECUERDOS) {
    const d = k.tramo(t, r.t, r.t + 0.6);
    if (d < 1) { g.save(); g.globalAlpha *= 1 - d; g.translate(0, d * 30); tiza(g, r); g.restore(); }
    if (d > 0 && d < 1) for (const p of POLVO) { g.fillStyle = `rgba(235,232,220,${0.6 * (1 - d)})`; g.beginPath(); g.arc(r.x + p.dx * (0.5 + d), r.y + p.dy + p.v * d * d * 2, 3, 0, 6.283); g.fill(); }
  }
  // el suelo y la litera
  g.fillStyle = "#24272a"; g.fillRect(-300, 1650, 1700, 800);
  g.fillStyle = "#5a5e62"; g.fillRect(-300, 1460, 420, 30); g.fillStyle = "#8a8478"; g.fillRect(-300, 1420, 400, 44);
}

export function dibuja(g, t) {
  const desd = k.suave(k.tramo(t, Tava - 0.1, Tmen + 0.4));
  const Z = k.mez(1.0, 1.22, k.suave(k.tramo(t, T0, Fin))), cy = k.mez(1150, 1050, k.tramo(t, T0, Fin));
  const tiembla = desd * Math.sin(t * 13) * 6;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z + tiembla, 960 - cy * Z);
  celda(g, t, desd);
  // Capone de preso: la figura se desdobla con la enfermedad
  const dib = (dx, al) => {
    g.save(); g.globalAlpha *= al; g.translate(dx, 0);
    capone(g, 540, 2050, 600, { sinSombrero: true, ropa: PRESO, luz: 0.55, cicatriz: 0.4, giro: Math.sin(t * 0.7) * 0.15 });
    fuente(); g.fillStyle = "#e8e4d8"; g.fillRect(560, 2050 - 1.25 * 600, 110, 70); g.fillStyle = "#1a1a1a"; g.font = "64px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("85", 615, 2050 - 1.25 * 600 + 37);
    g.restore();
  };
  if (desd > 0.02) { dib(-40 * desd - Math.sin(t * 2.3) * 20 * desd, 0.35 * desd); dib(40 * desd + Math.sin(t * 1.9) * 20 * desd, 0.35 * desd); }
  dib(0, 1 - 0.3 * desd);
  g.restore();
  // la oscuridad cierra los bordes
  const os = k.tramo(t, Tdes, Fin);
  if (os > 0) { const vg = g.createRadialGradient(540, 960, k.mez(900, 380, os), 540, 960, k.mez(1400, 900, os)); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.92)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920); }
  acabado(g, t, { velo: 0.45 });
}
