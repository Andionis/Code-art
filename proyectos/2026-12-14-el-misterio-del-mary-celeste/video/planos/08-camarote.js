// «Y lo inquietante: comida y agua para seis meses. Las cosas de todos… intactas.»
// El camarote del capitán, a la luz de una lámpara que se balancea. «comida»: la mesa, con el pan y los platos sin
// tocar. «agua»: los barriles de agua dulce al fondo. «seis meses»: la cifra. «cosas de todos»: la cámara pasa por el
// abrigo y la gorra colgados, las botas, el baúl abierto. «intactas»: todo quieto.
import * as k from "#kit";
import { v } from "#voz";
import { cuarto, lampara, barril, acabado } from "../mundo.js";

export const desde = (v) => v.frase(10).inicio;
const f = v.frase(10);
const Tcom = f.t("comida"), Tagu = f.t("agua"), Tmes = f.t("meses"), Tcos = f.t("cosas"), Tint = f.t("intactas"), Fin = v.frase(11).inicio;
export const momentos = { comida: Tcom, agua: Tagu, meses: Tmes, cosas: Tcos };

function mesa(g, t) {
  // tablero en perspectiva
  g.beginPath(); g.moveTo(170, 1240); g.lineTo(910, 1240); g.lineTo(1060, 1560); g.lineTo(20, 1560); g.closePath();
  const gr = g.createLinearGradient(0, 1240, 0, 1560); gr.addColorStop(0, "#5a3c22"); gr.addColorStop(1, "#2a1a0e");
  g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.strokeStyle = "rgba(0,0,0,0.3)"; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(170 + i * 92, 1240); g.lineTo(20 + i * 130, 1560); g.stroke(); } g.restore();
  g.fillStyle = "#1a0f07"; g.fillRect(20, 1560, 1040, 40); g.fillRect(70, 1600, 50, 320); g.fillRect(960, 1600, 50, 320);
  // mantel de cuadros (un pico)
  // platos
  const plato = (x, y, r) => { g.fillStyle = "#cfc8b8"; g.beginPath(); g.ellipse(x, y, r, r * 0.38, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#a9a294"; g.beginPath(); g.ellipse(x, y + 2, r * 0.7, r * 0.26, 0, 0, Math.PI * 2); g.fill(); };
  plato(330, 1330, 120); plato(720, 1320, 115); plato(560, 1460, 140);
  // pan
  const pan = (x, y, w) => { const pg = g.createRadialGradient(x - w * 0.2, y - w * 0.25, 5, x, y, w); pg.addColorStop(0, "#e8b56a"); pg.addColorStop(1, "#7a4618"); g.fillStyle = pg; g.beginPath(); g.ellipse(x, y, w, w * 0.45, -0.1, 0, Math.PI * 2); g.fill(); g.strokeStyle = "rgba(90,45,15,0.8)"; g.lineWidth = 4; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * w * 0.35 - 15, y - w * 0.3); g.lineTo(x + i * w * 0.35 + 15, y + w * 0.1); g.stroke(); } };
  pan(560, 1430, 95); pan(330, 1305, 60);
  // jarra y tazas
  const taza = (x, y) => { g.fillStyle = "#e0dccf"; g.fillRect(x - 30, y - 60, 60, 60); g.beginPath(); g.ellipse(x, y - 60, 30, 10, 0, 0, Math.PI * 2); g.fillStyle = "#3a2a1c"; g.fill(); g.strokeStyle = "#e0dccf"; g.lineWidth = 8; g.beginPath(); g.arc(x + 34, y - 30, 16, -1.4, 1.4); g.stroke(); };
  taza(720, 1310); taza(240, 1420);
  const jg = g.createLinearGradient(820, 0, 920, 0); jg.addColorStop(0, "#6a7a80"); jg.addColorStop(0.4, "#c0ccd0"); jg.addColorStop(1, "#3a4448");
  g.fillStyle = jg; g.beginPath(); g.moveTo(830, 1400); g.quadraticCurveTo(810, 1300, 845, 1230); g.lineTo(895, 1230); g.quadraticCurveTo(930, 1300, 910, 1400); g.closePath(); g.fill();
  // pipa
  g.strokeStyle = "#1c0f08"; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.moveTo(400, 1500); g.lineTo(250, 1530); g.stroke();
  g.fillStyle = "#3a1e0c"; g.beginPath(); g.ellipse(410, 1485, 26, 34, 0, 0, Math.PI * 2); g.fill();
}

function pared(g, t, cosas) {
  // abrigo y gorra colgados, a la izquierda
  g.save(); g.globalAlpha *= cosas;
  g.fillStyle = "#14100c"; g.fillRect(120, 560, 22, 22);
  g.fillStyle = "#1e2630"; g.beginPath(); g.moveTo(131, 580); g.quadraticCurveTo(40, 640, 50, 1050); g.lineTo(230, 1050); g.quadraticCurveTo(220, 640, 131, 580); g.fill();
  g.strokeStyle = "rgba(200,180,120,0.6)"; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(150, 680 + i * 80, 7, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = "#0e1218"; g.beginPath(); g.ellipse(131, 545, 70, 22, 0, 0, Math.PI * 2); g.fill(); g.fillRect(85, 500, 92, 45);
  // baúl abierto con ropa, a la derecha
  g.fillStyle = "#3a2414"; g.fillRect(800, 980, 250, 170); g.fillStyle = "#24160c"; g.beginPath(); g.moveTo(800, 980); g.lineTo(1050, 980); g.lineTo(1080, 840); g.lineTo(830, 840); g.closePath(); g.fill();
  g.fillStyle = "#8a7a66"; g.beginPath(); g.moveTo(815, 985); g.quadraticCurveTo(900, 940, 1040, 985); g.fill(); g.fillStyle = "#5a2a28"; g.beginPath(); g.moveTo(860, 990); g.quadraticCurveTo(940, 950, 1000, 1010); g.lineTo(980, 1060); g.fill();
  // botas
  g.fillStyle = "#120b06"; for (const x of [300, 370]) { g.fillRect(x, 1080, 45, 140); g.beginPath(); g.ellipse(x + 40, 1215, 50, 18, 0, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

export function dibuja(g, t) {
  const z = k.mez(1.0, 1.12, k.suave(k.tramo(t, f.inicio - 0.2, Fin)));
  const px = k.mez(0, 60, k.suave(k.tramo(t, Tcos - 0.4, Tint)));
  g.save(); g.translate(540 + px, 1100); g.scale(z, z); g.translate(-540, -1100);
  cuarto(g, t, { luz: [560, 600], calor: 1, suelo: 1240 });
  // barriles de agua y sacos al fondo (llegan con su palabra)
  const ag = k.suave(k.tramo(t, Tagu - 0.15, Tagu + 0.4));
  g.save(); g.globalAlpha = 0.35 + 0.65 * ag; for (const [x, y, w] of [[450, 1050, 170], [620, 1050, 170], [535, 860, 150]]) barril(g, x, y, w, { luz: 0.8 }); g.restore();
  pared(g, t, 0.5 + 0.5 * k.suave(k.tramo(t, Tcos - 0.2, Tcos + 0.5)));
  const com = k.suave(k.tramo(t, Tcom - 0.2, Tcom + 0.3));
  g.save(); g.globalAlpha = 0.4 + 0.6 * com; mesa(g, t); g.restore();
  lampara(g, 560, 600, 60, t, 1, 0.16);
  g.restore();
  const al = k.suave(k.tramo(t, Tmes - 0.3, Tmes + 0.1)) * (1 - k.suave(k.tramo(t, Tcos - 0.1, Tcos + 0.3)));
  if (al > 0.01) k.pastilla(g, 540, 760, "6", "meses de comida", "255,210,140", al, 130);
  acabado(g, t, { frio: 0.04 });
}
