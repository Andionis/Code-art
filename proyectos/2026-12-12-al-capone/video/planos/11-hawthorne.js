// «En Cicero, mientras Capone comía en el restaurante Hawthorne, varios automóviles se detuvieron frente al edificio.
//  Lo que ocurrió después parecía sacado de una película. ¿Lograron acabar con Al Capone? Descúbrelo en la segunda
//  parte. ¡Sígueme para no perdértela!»
// Contado como lo cuentan los relatos de la época, sin enseñar el ataque. Corte en «En»: Cicero, un mediodía gris de
// 1926: la fachada del hotel Hawthorne y su restaurante; detrás del ventanal, la silueta de Capone en una mesa
// («comía»). «automóviles»: entran por la izquierda, uno detrás de otro, y frenan en «detuvieron». «Lo que ocurrió
// después»: la cámara se acerca al auto más cercano: su ventanilla baja despacio y dentro solo hay oscuridad
// («película»). «¿Lograron acabar…?»: la oscuridad lo llena todo; un fogonazo blanco en «Capone» y negro. «segunda
// parte»: «PARTE 2».
import * as k from "#kit";
import { v } from "#voz";
import { acabado, autoLado, capone, fuente, rotuloParte } from "../mundo.js";

const f16 = v.frase(16), f17 = v.frase(17), f18 = v.frase(18);
export const desde = f16.inicio - 0.06;
const T0 = desde, Tcom = f16.t("comia"), Taut = f16.t("automoviles"), Tdet = f16.t("detuvieron"), Tedi = f16.t("edificio");
const Tlo = f17.inicio, Tpel = f17.t("pelicula"), Tlog = f18.t("lograron"), Tcap = f18.t("capone"), Tseg = f18.t("segunda"), Fin = v.duracion;
export const momentos = { motores: Taut - 0.6, frenos: [Tdet - 0.2, Tdet + 0.1, Tdet + 0.35], ventanilla: Tlo + 0.3, fogonazo: Tcap + 0.05 };

// tres autos: el primero frena en el centro; los otros, detrás
const AUTOS = [
  { xf: 700, d: 0 },
  { xf: -190, d: 0.25 },
  { xf: -1100, d: 0.5 },
];
const S = 190; // px por metro (en el mundo de la escena)

function escena(g, t) {
  // el cielo gris de mediodía y la fachada del hotel
  const sk = g.createLinearGradient(0, 0, 0, 1920); sk.addColorStop(0, "#7a7a78"); sk.addColorStop(1, "#b8ada0");
  g.fillStyle = sk; g.fillRect(-2000, -500, 5000, 3000);
  const fg = g.createLinearGradient(-200, 0, 1300, 0); fg.addColorStop(0, "#4a3a30"); fg.addColorStop(1, "#6a5444");
  g.fillStyle = fg; g.fillRect(-1600, 200, 3600, 1260);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, -1600, 200, 3600, 1260); g.restore();
  g.strokeStyle = "rgba(20,12,8,0.3)"; g.lineWidth = 3; for (let y = 220; y < 1460; y += 26) { g.beginPath(); g.moveTo(-1600, y); g.lineTo(2000, y); g.stroke(); }
  // ventanas de arriba
  for (let i = -6; i < 9; i++) { g.fillStyle = "#1e1814"; g.fillRect(i * 230 + 40, 560, 130, 200); g.fillStyle = "rgba(190,190,200,0.35)"; g.fillRect(i * 230 + 48, 568, 114, 90); }
  // el letrero del hotel
  fuente();
  g.fillStyle = "#1a120c"; g.fillRect(120, 820, 840, 150);
  g.font = "120px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#e9d9b0"; g.fillText("HOTEL HAWTHORNE", 540, 898);
  // el toldo y el ventanal del restaurante
  g.fillStyle = "#5a1a18"; g.beginPath(); g.moveTo(40, 1010); g.lineTo(1040, 1010); g.lineTo(1080, 1080); g.lineTo(0, 1080); g.fill();
  for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#e8dcc0" : "#5a1a18"; g.fillRect(i * 108, 1060, 108, 24); }
  g.fillStyle = "#1a120c"; g.fillRect(60, 1090, 960, 380);
  const vg = g.createLinearGradient(0, 1100, 0, 1460); vg.addColorStop(0, "#e2a860"); vg.addColorStop(1, "#8a5a30");
  g.fillStyle = vg; g.fillRect(80, 1100, 920, 360);
  k.brillo(g, 540, 1260, 1000, "255,190,110", 0.5);
  // dentro: mesas y la silueta de Capone sentado, comiendo
  g.fillStyle = "#2a1a10"; g.fillRect(200, 1380, 300, 20); g.fillRect(640, 1380, 300, 20);
  g.save(); g.beginPath(); g.rect(80, 1100, 920, 360); g.clip();
  const bo = Math.sin(t * 2.4) * 4 * k.tramo(t, Tcom - 0.3, Tcom + 0.2);
  capone(g, 780, 1600 + bo, 230, { silueta: 0.85, rim: "255,200,140", luz: 0.4 });
  g.fillStyle = "#3a2414"; g.fillRect(640, 1380, 300, 20);
  g.fillStyle = "#efe6d2"; g.beginPath(); g.ellipse(780, 1376, 46, 10, 0, 0, 6.283); g.fill();
  g.restore();
  g.strokeStyle = "#1a120c"; g.lineWidth = 14; for (const x of [310, 540, 770]) { g.beginPath(); g.moveTo(x, 1100); g.lineTo(x, 1460); g.stroke(); }
  g.fillStyle = "rgba(255,255,255,0.08)"; g.beginPath(); g.moveTo(80, 1100); g.lineTo(300, 1100); g.lineTo(140, 1460); g.lineTo(80, 1460); g.fill();
  // la acera y la calle
  g.fillStyle = "#8a8074"; g.fillRect(-2000, 1460, 5000, 70);
  const cg = g.createLinearGradient(0, 1530, 0, 2100); cg.addColorStop(0, "#4a4540"); cg.addColorStop(1, "#1a1816");
  g.fillStyle = cg; g.fillRect(-2000, 1530, 5000, 700);
  // los autos
  for (const a of AUTOS) {
    const u = k.tramo(t, Taut - 0.5 + a.d, Tdet + a.d * 0.6);
    if (u <= 0) continue;
    const e = 1 - Math.pow(1 - u, 2.2), x = k.mez(a.xf - 2600, a.xf, e);
    const fr = k.pulso(t, Tdet + a.d * 0.6, 0.12) * 0.03; // el cabeceo al frenar
    const vb = a.d === 0 ? k.suave(k.tramo(t, Tlo + 0.2, Tpel + 0.4)) : 0;
    g.save(); g.translate(x, 1800); g.rotate(fr);
    autoLado(g, 0, 0, S, { faros: 0.3, ventanilla: vb, rueda: e * 40 });
    g.restore();
  }
}

export function dibuja(g, t) {
  // la cámara: plano general; en «Lo que ocurrió» va a la ventanilla del primer auto y la llena
  const ve = k.suave(k.tramo(t, Tlo - 0.1, Tlog));
  const vx = 700 + 0.0 * S, vy = 1800 - 1.5 * S; // centro de la ventanilla delantera
  const Z0 = k.mez(0.95, 1.06, k.suave(k.tramo(t, T0, Taut))), Z = Math.exp(k.mez(Math.log(Z0), Math.log(4.2), ve)), cx = k.mez(540, vx, ve), cy = k.mez(1120, vy, ve);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  escena(g, t);
  g.restore();
  // la oscuridad lo llena todo en «¿Lograron…?» y el fogonazo en «Capone»
  const negro = k.suave(k.tramo(t, Tlog - 0.4, Tlog + 0.3));
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
  const fo = k.pulso(t, Tcap + 0.08, 0.1);
  if (fo > 0.01) { g.fillStyle = `rgba(255,240,220,${0.85 * fo})`; g.fillRect(0, 0, 1080, 1920); }
  acabado(g, t, { velo: 0.45 * (1 - negro) });
  rotuloParte(g, t, Tseg - 0.25, Fin + 1, "PARTE 2");
}
