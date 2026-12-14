// «En Gibraltar, un fiscal se convenció de que fue un crimen.»
// Gibraltar al anochecer: el peñón enorme y, en el puerto, el Mary Celeste. «fiscal»: la cámara retrocede a través de
// una ventana y aparece, de espaldas, la silueta del fiscal con su sombrero de copa, mirando el barco. «crimen»: un
// relámpago rojo de sospecha tiñe la habitación; el fiscal se gira.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, barco, nivel, acabado, niebla } from "../mundo.js";

export const desde = (v) => v.frase(15).inicio;
const f = v.frase(15);
const Tgib = f.t("gibraltar"), Tfis = f.t("fiscal"), Tcri = f.t("crimen"), Fin = v.frase(16).inicio;
export const momentos = { retrocede: Tfis - 0.3, crimen: Tcri };

let OFF = null;
function fuera(t) {
  OFF ??= k.lienzo(1080, 1920);
  const o = OFF.getContext("2d");
  const horiz = 1150;
  cielo(o, t, { horiz, luna: [250, 520], tono: 0.55, nubes: 0.6, desliza: t * 20 });
  // el peñón
  const gp = o.createLinearGradient(0, 500, 0, horiz); gp.addColorStop(0, "#1c1a1c"); gp.addColorStop(1, "#0a0909");
  o.fillStyle = gp; o.beginPath(); o.moveTo(330, horiz); o.lineTo(470, 900); o.lineTo(640, 640); o.lineTo(760, 560); o.lineTo(860, 600); o.lineTo(960, 720); o.lineTo(1100, 820); o.lineTo(1100, horiz); o.closePath(); o.fill();
  o.strokeStyle = "rgba(200,170,140,0.25)"; o.lineWidth = 3; o.beginPath(); o.moveTo(470, 900); o.lineTo(640, 640); o.lineTo(760, 560); o.stroke();
  // luces del pueblo al pie
  const az = k.azar(9); for (let i = 0; i < 60; i++) { o.fillStyle = `rgba(255,190,110,${0.4 + az() * 0.5})`; o.fillRect(420 + az() * 660, horiz - 20 - az() * 120 * az(), 4, 4); }
  const opM = { horiz, mueve: -t * 20, bravo: 0.15 };
  mar(o, t, { ...opM, lunaX: 250, tono: 0.4, luz: 0.7, objetos: [{ u: 0.2, dibuja: () => barco(o, 260, nivel(260, 0.2, t, opM) + 2, 11, t, { roto: 1, velas: 0.25, luzLuna: 0.7, linterna: 0.6, bote: false }) }] });
  niebla(o, t, { y: horiz, al: 0.3 });
  return OFF;
}

export function dibuja(g, t) {
  const z = k.mez(1.0, 0.5, k.suave(k.tramo(t, Tfis - 0.4, Tcri - 0.2)));
  const img = fuera(t);
  // la ventana: un rectángulo de 1080x1920 escalado z, centrado un poco arriba
  const ww = 1080 * z, wh = 1920 * z, wx = 540 - ww / 2 + (1 - z) * 120, wy = 880 - wh / 2;
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.drawImage(img, wx, wy, ww, wh);
  if (z < 0.999) {
    // la pared del despacho alrededor de la ventana
    g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920); g.rect(wx, wy, ww, wh); 
    const pw = g.createRadialGradient(200, 1500, 50, 300, 1300, 1400); pw.addColorStop(0, "#4a3020"); pw.addColorStop(1, "#0c0806");
    g.fillStyle = pw; g.fill("evenodd"); g.restore();
    g.strokeStyle = "#1a110b"; g.lineWidth = 30 * z + 10; g.strokeRect(wx, wy, ww, wh);
    g.lineWidth = 16 * z + 4; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2); g.stroke();
    // el fiscal, de espaldas, con sombrero de copa
    const ap = k.suave(k.tramo(t, Tfis - 0.3, Tfis + 0.4));
    const gira = k.suave(k.tramo(t, Tcri - 0.1, Tcri + 0.5));
    g.save(); g.globalAlpha = ap; g.translate(720, 1920); const s = 1.15;
    g.fillStyle = "#050405";
    g.beginPath(); g.moveTo(-330 * s, 0); g.quadraticCurveTo(-300 * s, -520 * s, -150 * s, -600 * s); g.lineTo(150 * s, -600 * s); g.quadraticCurveTo(300 * s, -520 * s, 330 * s, 0); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(0, -700 * s, 100 * s, 120 * s, 0, 0, Math.PI * 2); g.fill();
    g.fillRect(-150 * s, -800 * s, 300 * s, 40 * s); g.fillRect(-95 * s, -1010 * s, 190 * s, 220 * s);
    // patilla y nariz cuando se gira
    if (gira > 0.01) { g.beginPath(); g.moveTo(-95 * s, -720 * s); g.lineTo(-95 * s - 40 * gira * s, -690 * s); g.lineTo(-95 * s, -660 * s); g.fill(); }
    g.strokeStyle = `rgba(255,190,130,${0.5 * ap})`; g.lineWidth = 4; g.beginPath(); g.moveTo(150 * s, -600 * s); g.quadraticCurveTo(300 * s, -520 * s, 330 * s, 0); g.stroke();
    g.beginPath(); g.arc(0, -700 * s, 100 * s, -1.2, 0.6); g.stroke();
    g.restore();
  }
  const roj = k.pulso(t, Tcri + 0.15, 0.35);
  if (roj > 0.01) { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(255,${Math.round(255 - 170 * roj)},${Math.round(255 - 190 * roj)},1)`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  acabado(g, t, { frio: 0.06 });
}
