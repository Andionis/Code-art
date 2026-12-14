// «¿Qué vio el capitán para cambiar un barco entero por un bote diminuto… con su hija en brazos?»
// En el bote, de noche y en la niebla: de cerca, las siluetas apretadas; el capitán, de pie, mira atrás. «barco
// entero»: a lo lejos, entre la niebla, el Mary Celeste enorme con su linterna, alejándose. «bote diminuto»: la
// cámara se aleja y el bote se ve pequeñísimo en el agua negra. «hija en brazos»: la niña en brazos del capitán, con
// un borde de luz de luna.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, persona, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(24).inicio;
const f = v.frase(24);
const Tbar = f.t("barco"), Tdim = f.t("diminuto"), Thij = f.t("hija"), Fin = v.frase(25).inicio;
export const momentos = { barco: Tbar, aleja: Tdim - 0.3, hija: Thij };

export function dibuja(g, t) {
  const aleja = k.suave(k.tramo(t, Tdim - 0.4, Tdim + 0.8)) * (1 - k.suave(k.tramo(t, Thij - 0.6, Thij + 0.3)));
  const z = k.mez(1, 0.45, aleja);
  const horiz = 1000, opM = { horiz, mueve: -t * 30, bravo: 0.45 };
  cielo(g, t, { horiz, luna: [300, 520], nubes: 0.9, desliza: t * 10 });
  const barcoAl = k.suave(k.tramo(t, Tbar - 0.4, Tbar + 0.4));
  mar(g, t, { ...opM, lunaX: 300, luz: 0.9, objetos: [
    { u: 0.12, dibuja: () => { g.save(); g.globalAlpha = 0.25 + 0.75 * barcoAl; const x = 600 + (t - f.inicio) * 10; barco(g, x, nivel(x, 0.12, t, opM) + 3, 11, t, { roto: 0.8, luzLuna: 0.6, linterna: 1, bote: false, fantasma: 0.6 }); g.restore(); } },
  ] });
  niebla(g, t, { y: horiz + 40, al: 0.8, vel: 20, esc: 1.4 });
  // el bote de cerca, a escala z
  g.save(); g.translate(540, 1500); g.scale(z, z); g.translate(-540, -1500);
  const bob = Math.sin(t * 1.4) * 14, rol = 0.03 * Math.sin(t * 1.1);
  g.save(); g.translate(540, 1500 + bob); g.rotate(rol);
  // la gente apretada
  const borde = "rgba(190,210,225,0.7)";
  [[-380, "marinero", 340], [-300, "marinero", 330], [-210, "marinero", 345], [-120, "mujer", 330], [250, "marinero", 340], [330, "marinero", 330], [410, "marinero", 345], [170, "marinero", 330]].forEach(([x, tipo, h]) => persona(g, x, 40, h, tipo, { col: "#05070a", borde }));
  // el capitán, de pie, de espaldas al bote, con la niña en brazos
  persona(g, 30, 40, 430, "capitan", { col: "#04060a", borde: "rgba(210,225,240,0.9)", brazos: 0.25 });
  const hi = k.suave(k.tramo(t, Thij - 0.2, Thij + 0.4));
  g.save(); g.translate(78, -175); g.rotate(-0.3);
  persona(g, 0, 0, 170, "nina", { col: "#04060a", borde: `rgba(220,235,250,${0.5 + 0.5 * hi})` }); g.restore();
  if (hi > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; const h = g.createRadialGradient(70, -260, 0, 70, -260, 220); h.addColorStop(0, `rgba(170,200,230,${0.25 * hi})`); h.addColorStop(1, "rgba(120,160,200,0)"); g.fillStyle = h; g.fillRect(-150, -480, 440, 440); g.restore(); }
  // el casco del bote
  g.beginPath(); g.moveTo(-540, 0); g.quadraticCurveTo(-500, 200, -380, 220); g.lineTo(400, 220); g.quadraticCurveTo(520, 190, 560, -20); g.closePath();
  const gb = g.createLinearGradient(0, 0, 0, 220); gb.addColorStop(0, "#5a4636"); gb.addColorStop(1, "#120c08"); g.fillStyle = gb; g.fill();
  g.strokeStyle = "rgba(200,210,220,0.5)"; g.lineWidth = 6; g.beginPath(); g.moveTo(-540, 0); g.lineTo(560, -20); g.stroke();
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3; for (const y of [70, 140]) { g.beginPath(); g.moveTo(-510, y); g.lineTo(530, y - 10); g.stroke(); }
  g.restore();
  // el agua por delante
  g.restore();
  mar(g, t, { horiz: 1560, mueve: -t * 30, bravo: 0.5, lunaX: 300, luz: 0.6 });
  niebla(g, t, { y: 1500, al: 0.4, vel: 30, esc: 1.2, desfase: 300 });
  acabado(g, t, { frio: 0.2 });
}
