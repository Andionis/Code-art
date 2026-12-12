// «Pagaban a policías y jueces, y ganaban elecciones a la fuerza.»
// Corte en «Pagaban»: una mesa larga bajo una lámpara. La cámara corre por la mesa: en «policías», un sobre con
// billetes se desliza hasta una gorra de policía con su placa; en «jueces», otro llega junto al mazo de un juez; en
// «elecciones», una urna de madera con papeletas; en «fuerza», la sombra de un hombre con sombrero cae sobre la urna y
// la tapa se cierra de golpe.
import * as k from "#kit";
import { v } from "#voz";
import { acabado } from "../mundo.js";

const f = v.frase(12);
export const desde = f.inicio - 0.06;
const T0 = desde, Tpol = f.t("policias"), Tjue = f.t("jueces"), Telec = f.t("elecciones"), Tfue = f.t("fuerza"), Fin = v.frase(13).inicio;
export const momentos = { sobre1: Tpol - 0.15, sobre2: Tjue - 0.15, golpe: Tfue };

const PX = k.claves([[T0, -60], [Tpol + 0.15, 0], [Tjue - 0.15, 900], [Telec - 0.2, 1800], [Fin, 1840]]);

function sobre(g, x, y, u) {
  if (u <= 0) return;
  const sx = k.mez(x - 700, x, k.entra(u));
  // la manga y la mano que lo empujan
  g.fillStyle = "#16151a"; g.fillRect(sx - 900, y - 30, 760, 120);
  g.strokeStyle = "rgba(200,200,210,0.12)"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(sx - 900, y - 20 + i * 20); g.lineTo(sx - 140, y - 20 + i * 20); g.stroke(); }
  g.fillStyle = "#e9e2d4"; g.fillRect(sx - 160, y - 34, 30, 128);
  g.fillStyle = "#b88a68"; g.beginPath(); g.ellipse(sx - 90, y + 30, 70, 50, 0, 0, 6.283); g.fill();
  // el sobre con los billetes
  g.save(); g.translate(sx + 40, y + 20); g.rotate(-0.05);
  g.fillStyle = "#e4d6b6"; g.fillRect(-120, -70, 240, 140);
  g.fillStyle = "#4e7a4a"; g.fillRect(-100, -96, 190, 36); g.fillStyle = "#3a5e38"; g.fillRect(-90, -88, 50, 20);
  g.strokeStyle = "rgba(90,70,50,0.7)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-120, -70); g.lineTo(0, 10); g.lineTo(120, -70); g.stroke();
  g.restore();
}

export function dibuja(g, t) {
  // la pared oscura y la lámpara verde
  g.fillStyle = "#0a0807"; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 540, 900, 1900, "255,190,110", 0.4);
  g.fillStyle = "#1e5a3a"; g.beginPath(); g.moveTo(330, 640); g.lineTo(750, 640); g.lineTo(650, 560); g.lineTo(430, 560); g.fill();
  g.fillStyle = "#fff2c8"; g.fillRect(380, 640, 320, 10); k.brillo(g, 540, 660, 900, "255,230,160", 0.6);
  const px = PX(t);
  g.save(); g.translate(540, 1250); g.scale(1.45, 1.45); g.translate(-540, -1250); g.translate(-px, 0);
  // la mesa
  const mg = g.createLinearGradient(0, 1050, 0, 1920); mg.addColorStop(0, "#7a4a26"); mg.addColorStop(0.3, "#4a2a16"); mg.addColorStop(1, "#140a05");
  g.fillStyle = mg; g.fillRect(-1000, 1050, 4000, 870);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; for (let x = -1000; x < 3000; x += 1500) g.drawImage(k.manchas, x, 1050, 1500, 870); g.restore();
  // 1 · la gorra de policía (x = 540)
  g.save(); g.translate(640, 1240);
  g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.ellipse(0, 60, 230, 40, 0, 0, 6.283); g.fill();
  g.fillStyle = "#0a0a0c"; g.beginPath(); g.ellipse(40, 40, 200, 40, 0.05, 0, Math.PI); g.fill(); // visera
  const cg = g.createLinearGradient(-170, 0, 170, 0); cg.addColorStop(0, "#0e1424"); cg.addColorStop(0.5, "#2a3a5a"); cg.addColorStop(1, "#0e1424");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-160, 40); g.lineTo(-180, -110); g.quadraticCurveTo(0, -160, 180, -110); g.lineTo(160, 40); g.fill();
  g.fillStyle = "#050608"; g.fillRect(-162, 0, 324, 40);
  g.fillStyle = "#e2b55c"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 22 : 50; g.lineTo(r * Math.cos(a), -60 + r * Math.sin(a)); } g.fill();
  k.brillo(g, 0, -60, 200, "255,220,140", 0.5);
  g.restore();
  sobre(g, 380, 1330, k.tramo(t, Tpol - 0.4, Tpol + 0.1));
  // 2 · el mazo del juez (x = 1440)
  g.save(); g.translate(1540, 1230);
  g.fillStyle = "#2a1408"; g.beginPath(); g.ellipse(0, 70, 170, 44, 0, 0, 6.283); g.fill(); g.fillStyle = "#6a3a1a"; g.fillRect(-170, 30, 340, 40); g.beginPath(); g.ellipse(0, 30, 170, 44, 0, 0, 6.283); g.fillStyle = "#8a5228"; g.fill();
  const go = k.pulso(t, Tjue + 0.05, 0.12);
  g.save(); g.translate(60, -60 + go * 40); g.rotate(-0.4 + go * 0.25);
  g.fillStyle = "#4a2410"; g.fillRect(0, -18, 340, 36);
  const hg = g.createLinearGradient(-90, 0, 90, 0); hg.addColorStop(0, "#3a1c0c"); hg.addColorStop(0.5, "#9a5a2a"); hg.addColorStop(1, "#3a1c0c");
  g.fillStyle = hg; k.redondo(g, -90, -60, 180, 120, 20); g.fill();
  g.restore();
  // la manga negra de la toga
  g.fillStyle = "#050505"; g.beginPath(); g.moveTo(420, -200); g.lineTo(200, -40); g.lineTo(260, 40); g.lineTo(520, -100); g.fill();
  g.restore();
  sobre(g, 1280, 1340, k.tramo(t, Tjue - 0.4, Tjue + 0.1));
  // 3 · la urna (x = 2340)
  const fu = k.entra(k.tramo(t, Tfue - 0.25, Tfue));
  g.save(); g.translate(2380, 1300);
  g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.ellipse(0, 220, 300, 50, 0, 0, 6.283); g.fill();
  const ug = g.createLinearGradient(-260, 0, 260, 0); ug.addColorStop(0, "#4a2a14"); ug.addColorStop(0.5, "#9a6a3a"); ug.addColorStop(1, "#3a2010");
  g.fillStyle = ug; g.fillRect(-260, -160, 520, 380);
  g.strokeStyle = "#2a160a"; g.lineWidth = 8; g.strokeRect(-260, -160, 520, 380);
  // papeletas que entran
  for (let i = 0; i < 4; i++) { const e = k.tramo(t, Telec - 0.3 + i * 0.18, Telec + 0.1 + i * 0.18); if (e <= 0 || e >= 1) continue; g.fillStyle = "#efe6d2"; g.fillRect(-60 + i * 10, -420 + e * 300, 120, 90); }
  // la tapa: abierta, y se cierra de golpe en «fuerza»
  const abierta = k.suave(k.tramo(t, Telec - 0.6, Telec - 0.2)) * (1 - fu);
  g.save(); g.translate(-270, -160); g.rotate(-0.5 * abierta);
  g.fillStyle = "#6a3e1e"; g.fillRect(0, -40, 540, 40); g.fillStyle = "#2a160a"; g.fillRect(200, -40, 140, 12); g.restore();
  g.restore();
  g.restore();
  // la sombra del hombre del sombrero, que cae sobre todo en «fuerza»
  const so = k.entra(k.tramo(t, Telec + 0.1, Tfue));
  if (so > 0) {
    g.save(); g.globalAlpha = 0.75 * so; g.fillStyle = "#020101";
    g.translate(k.mez(1500, 760, so), 1900); g.scale(2.6, 2.6);
    g.beginPath(); g.moveTo(-200, 0); g.lineTo(-180, -420); g.quadraticCurveTo(-160, -480, -70, -500); g.lineTo(-60, -560); g.lineTo(-170, -570); g.lineTo(-70, -585); g.lineTo(-60, -660); g.quadraticCurveTo(0, -690, 60, -660); g.lineTo(70, -585); g.lineTo(170, -570); g.lineTo(60, -560); g.lineTo(70, -500); g.quadraticCurveTo(160, -480, 180, -420); g.lineTo(200, 0); g.fill();
    g.restore();
  }
  k.brillo(g, 540, 1300, 1200, "255,240,220", 0.35 * k.pulso(t, Tfue + 0.02, 0.08));
  acabado(g, t);
}
