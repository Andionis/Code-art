// «El capitán habría subido a todos al bote, atado al barco con una cuerda… y la cuerda se rompió.»
// De noche, en mar abierto: el bote con las diez siluetas, atado por una cuerda larga a la popa del Mary Celeste.
// «bote»: la gente baja al bote. «cuerda»: la cuerda se tensa. «rompió»: se parte; las puntas saltan, el barco sigue
// su rumbo empujado por el viento y el bote se queda atrás, solo.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, bote, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(20).inicio;
const f = v.frase(20);
const Tbot = f.t("bote"), Tcue = f.t("cuerda"), Trom = f.t("rompio"), Fin = v.frase(21).inicio;
export const momentos = { bote: Tbot, tensa: Tcue, rompe: Trom - 0.05 };

export function dibuja(g, t) {
  const horiz = 1050, opM = { horiz, mueve: -t * 60, bravo: 0.55 };
  const roto = t > Trom - 0.05;
  const separa = roto ? (t - Trom + 0.05) : 0;
  const shipX = 230 - 40 * k.suave(k.tramo(t, f.inicio, Trom)) - separa * 120;
  const boatX = 830 + separa * 20;
  const zz = 1 + 0.14 * k.suave(k.tramo(t, f.inicio, Trom - 0.2));
  g.save(); g.translate(560, 1300); g.scale(zz, zz); g.translate(-560, -1300);
  cielo(g, t, { horiz, luna: [700, 420], nubes: 0.9, desliza: t * 20 });
  const uS = 0.4, uB = 0.6;
  let popa = null, proaB = null;
  mar(g, t, { ...opM, lunaX: 700, luz: 1, objetos: [
    { u: uS, dibuja: () => {
      const y = nivel(shipX, uS, t, opM) + 2;
      barco(g, shipX, y, 21, t, { dir: -1, roto: 0.8, flamea: 0.5, luzLuna: 0.65, linterna: 0.8, bote: false });
      popa = [shipX + 15.3 * 21, y - 2.6 * 21];
    } },
    { u: uB, dibuja: () => {
      const y = nivel(boatX, uB, t, opM) - 18;
      const gente = Math.round(k.mez(0, 10, k.tramo(t, Tbot - 1.2, Tbot + 0.4)));
      bote(g, boatX, y, 430, { gente, rol: 0.06 * Math.sin(t * 1.6), luz: 0.6 });
      proaB = [boatX - 215, y - 10];
      // la cuerda
      if (popa) {
        const tensa = k.suave(k.tramo(t, Tcue - 0.3, Tcue + 0.4));
        g.strokeStyle = "#b8a07a"; g.lineWidth = 5; g.lineCap = "round";
        if (!roto) {
          const mx = (popa[0] + proaB[0]) / 2, my = Math.max(popa[1], proaB[1]) + k.mez(90, 8, tensa) + Math.sin(t * 3) * 6 * (1 - tensa);
          g.beginPath(); g.moveTo(...popa); g.quadraticCurveTo(mx, my, ...proaB); g.stroke();
        } else {
          const u = Math.min(1, separa * 2.5);
          const mx = (popa[0] + proaB[0]) / 2;
          g.beginPath(); g.moveTo(...popa); g.quadraticCurveTo(popa[0] + 60, popa[1] + 60 * u, mx - 30 - 80 * u, popa[1] + 120 * u + 20 * Math.sin(t * 8)); g.stroke();
          g.beginPath(); g.moveTo(...proaB); g.quadraticCurveTo(proaB[0] - 60, proaB[1] + 40 * u, mx + 30 + 60 * u, proaB[1] + 110 * u + 15 * Math.sin(t * 7)); g.stroke();
          if (separa < 0.4) { g.save(); g.globalCompositeOperation = "lighter"; const h = g.createRadialGradient(mx, popa[1], 0, mx, popa[1], 120); h.addColorStop(0, `rgba(255,240,200,${0.7 * (1 - separa / 0.4)})`); h.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = h; g.fillRect(mx - 120, popa[1] - 120, 240, 240); g.restore(); }
        }
      }
    } },
  ] });
  niebla(g, t, { y: horiz + 40, al: 0.5 + 0.5 * k.suave(k.tramo(t, Trom, Fin + 0.5)), vel: 25 });
  g.restore();
  acabado(g, t, { frio: 0.15 });
}
