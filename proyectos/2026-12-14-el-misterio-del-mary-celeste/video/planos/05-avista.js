// «Un mes después, otro barco, el Dei Gratia, lo ve cerca de las islas Azores. Avanza dando bandazos. Le gritan.
// Nadie contesta.»
// Día gris, mar picado. En primer plano, la proa y la jarcia del Dei Gratia; a lo lejos, un barco pequeño. «ve»: se
// abre el círculo de un catalejo y el Mary Celeste llena la lente. «bandazos»: se escora de un lado a otro, con las
// velas rotas flameando. «gritan»: la lente tiembla. «Nadie contesta»: la lente se acerca a la cubierta vacía.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(6).inicio;
const f6 = v.frase(6), f7 = v.frase(7);
const Tve = f6.t("ve"), Tban = f7.t("bandazos"), Tgri = f7.t("gritan"), Tnad = f7.t("nadie"), Fin = v.frase(8).inicio;
export const momentos = { catalejo: Tve - 0.1, bandazos: Tban, gritan: Tgri, nadie: Tnad };

function escena(g, t, s, X0, horiz, rolExtra) {
  cielo(g, t, { horiz, luna: null, nubes: 1, desliza: t * 40 });
  g.fillStyle = "rgba(110,122,128,0.42)"; g.fillRect(0, 0, 1080, horiz);
  const Y0 = horiz + 1.6 * s;
  const uB = Math.sqrt(Math.max(0.0004, (Y0 - horiz) / (1920 + 200 - horiz)));
  const opM = { horiz, mueve: -t * 90, bravo: 0.85 };
  mar(g, t, { ...opM, lunaX: 540, luz: 0.5, objetos: [{ u: uB, dibuja: () => {
    const rol = 0.05 * Math.sin(t * 1.3) + rolExtra;
    barco(g, X0, nivel(X0, uB, t, opM) + 0.5 * s, s, t, { rol, roto: 1, flamea: 1, luzLuna: 0.75, linterna: 0, bote: false });
  } }] });
  g.fillStyle = "rgba(120,130,135,0.18)"; g.fillRect(0, horiz - 300, 1080, 1920);
  niebla(g, t, { y: horiz - 20, al: 0.5, vel: 40 });
}

export function dibuja(g, t) {
  const abre = k.suave(k.tramo(t, Tve - 0.2, Tve + 0.5));
  const ban = k.tramo(t, Tban - 0.5, Tgri);
  const rolExtra = 0.16 * Math.sin((t - Tban + 0.5) * 3.2) * Math.sin(Math.PI * ban) ;
  const temb = k.pulso(t, Tgri + 0.15, 0.25) * 10;
  const acerca = k.suave(k.tramo(t, Tnad - 0.2, Fin - 0.2));
  if (abre < 1) {
    // plano ancho desde el Dei Gratia
    g.save();
    escena(g, t, 8, 600, 1020, rolExtra);
    g.translate(0, 1920); g.rotate(0.035 * Math.sin(t * 1.4)); g.translate(0, -1920 + 40 * Math.sin(t * 1.4));
    // la proa y la jarcia del Dei Gratia, delante
    g.fillStyle = "#07090b"; g.beginPath(); g.moveTo(-50, 1920); g.lineTo(-50, 1500); g.quadraticCurveTo(300, 1560, 520, 1720); g.lineTo(600, 1920); g.closePath(); g.fill();
    g.strokeStyle = "#07090b"; g.lineWidth = 14; g.beginPath(); g.moveTo(200, 1560); g.lineTo(900, 1180); g.stroke();
    g.lineWidth = 3; for (const [a, b] of [[[900, 1180], [-40, 300]], [[700, 1290], [-40, 700]], [[880, 1190], [1100, 1700]]]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
    g.restore();
    if (abre > 0) { g.fillStyle = `rgba(2,3,4,${abre})`; g.fillRect(0, 0, 1080, 1920); }
  }
  if (abre > 0) {
    const R = k.mez(60, 470, abre), cx = 540 + temb * Math.sin(t * 60), cy = 1010 + temb * Math.cos(t * 47);
    const s = k.mez(17, 46, acerca), X0 = 540 + k.mez(-1, 6, acerca) * s;
    const off = k.lienzo(1080, 1920), o = off.getContext("2d");
    escena(o, t, s, X0, 1060 + 3.4 * s, rolExtra);
    g.save(); g.globalAlpha = abre < 1 ? 1 : 1;
    g.fillStyle = "#020304"; if (abre >= 1) g.fillRect(0, 0, 1080, 1920);
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.save(); g.clip(); g.drawImage(off, cx - 540, cy - 1010); 
    const vg = g.createRadialGradient(cx, cy, R * 0.6, cx, cy, R); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.75)");
    g.fillStyle = vg; g.fillRect(cx - R, cy - R, 2 * R, 2 * R); g.restore();
    // el aro de latón
    g.lineWidth = 26; const ga = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R); ga.addColorStop(0, "#c9a45a"); ga.addColorStop(0.5, "#5a4218"); ga.addColorStop(1, "#b08a40");
    g.strokeStyle = ga; g.beginPath(); g.arc(cx, cy, R + 13, 0, Math.PI * 2); g.stroke();
    // retícula fina
    g.strokeStyle = "rgba(20,20,20,0.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - R, cy); g.lineTo(cx + R, cy); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke();
    g.restore();
  }
  acabado(g, t, { frio: 0.12 });
}
