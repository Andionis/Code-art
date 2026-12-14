// «A bordo van diez personas: siete marineros, el capitán Benjamin Briggs, su esposa… y su hija de dos años.»
// En alta mar, al atardecer: la cubierta de lado. «siete marineros»: llegan, uno detrás de otro, siete siluetas.
// «capitán»: el capitán, con su gorra, en el centro, con luz detrás. «esposa»: a su lado, su esposa. «hija»: la niña,
// pequeñita, de la mano. Cada uno se queda en su sitio.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, barco, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(5).inicio;
const f = v.frase(5);
const Tsie = f.t("siete"), Tcap = f.t("capitan"), Tesp = f.t("esposa"), Thij = f.t("hija"), Fin = v.frase(6).inicio;
export const llegadas = [];
const GENTE = [];
const XS = [-6.6, -5.6, -4.6, 2.4, 3.4, 4.4, 5.4];
XS.forEach((x, i) => { const tt = Tsie + 0.12 + i * 0.14; GENTE.push({ x, tipo: "marinero", t: tt }); llegadas.push(tt); });
GENTE.push({ x: -2.0, tipo: "capitan", t: Tcap }, { x: -1.0, tipo: "mujer", t: Tesp + 0.05 }, { x: -0.25, tipo: "nina", t: Thij });
llegadas.push(Tcap, Tesp + 0.05, Thij);

export function dibuja(g, t) {
  const z = k.suave(k.tramo(t, Tcap - 0.5, Tcap + 0.5)), z2 = k.suave(k.tramo(t, Tesp, Thij + 0.6));
  const sz = k.mez(k.mez(70, 78, k.tramo(t, f.inicio, Tcap)), 150, z) + 15 * z2;
  const cx = k.mez(-0.6, -1.6 + 0.5 * z2, z);
  const cy = 4.6 + 300 / sz;
  const Y0 = 960 + cy * sz, X0 = 540 - cx * sz, horiz = Y0 - 2.6 * sz;
  cielo(g, t, { horiz, luna: null, tono: 0.85, nubes: 0.5, desliza: t * 30 });
  g.save(); g.globalCompositeOperation = "lighter";
  const sg = g.createRadialGradient(540, horiz, 0, 540, horiz, 700);
  sg.addColorStop(0, "rgba(255,160,80,0.75)"); sg.addColorStop(0.3, "rgba(255,110,50,0.25)"); sg.addColorStop(1, "rgba(255,80,30,0)");
  g.fillStyle = sg; g.fillRect(0, horiz - 700, 1080, 900); g.restore();
  const gente = GENTE.map((p) => {
    const a = k.entra(k.tramo(t, p.t - 0.08, p.t + 0.3));
    return { x: p.x - (1 - a) * 0.8, tipo: p.tipo, al: a, col: "#0a0605", borde: `rgba(255,170,90,${0.9 * a})` };
  });
  const uB = Math.sqrt((Y0 - horiz) / (1920 + 200 - horiz));
  const opM = { horiz, mueve: -t * 120, bravo: 0.3 };
  mar(g, t, { ...opM, lunaX: 540, tono: 0.9, luz: 0.9, objetos: [{ u: uB, dibuja: () => {
    barco(g, X0, nivel(540, uB, t, opM) + 0.4 * sz, sz, t, { rol: 0.01 * Math.sin(t), luzLuna: 0.55, linterna: 0.5, gente, bote: true });
  } }] });
  acabado(g, t, { frio: 0.0 });
}
