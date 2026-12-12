// «Pero la masacre llenó los periódicos del país: Capone ya era un problema nacional.»
// Corte en «Pero»: los periódicos de todas las ciudades vuelan hacia la cámara girando y se apilan, uno sobre otro
// («llenó los periódicos del país»). En «Capone», el último llega al centro y se queda: su cara en portada y
// «ENEMIGO PÚBLICO».
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fondoCalido, fuente, periodico } from "../mundo.js";

const f = v.frase(8);
export const desde = "pero";
const T0 = f.inicio, Tmas = f.t("masacre"), Tper = f.t("periodicos"), Tpai = f.t("pais"), Tcap = f.t("capone"), Tnac = f.t("nacional"), Fin = v.frase(9).inicio;
const PAPELES = [
  ["CHICAGO DAILY", "¡MASACRE!", "SIETE MUERTOS EN UN GARAJE"],
  ["NEW YORK EVENING", "MATANZA", "EN CHICAGO"],
  ["BOSTON HERALD", "¡SIETE!", "EL DÍA DE SAN VALENTÍN"],
  ["LOS ANGELES DAILY", "HORROR", "GUERRA DE BANDAS"],
  ["DETROIT NEWS", "¡MASACRE!", "¿QUIÉN FUE?"],
  ["MIAMI DAILY", "¡SANGRE!", "SAN VALENTÍN SANGRIENTO"],
  ["WASHINGTON TIMES", "¿CAPONE?", "NADIE PUEDE PROBARLO"],
];
export const llegadas = PAPELES.map((_, i) => Tmas - 0.1 + i * 0.3);
const az = k.azar(91);
const POS = PAPELES.map(() => ({ x: 140 + az() * 800, y: 700 + az() * 900, a: (az() - 0.5) * 0.7 }));

export function dibuja(g, t) {
  fuente();
  fondoCalido(g, 540, 1000, "200,150,90", "#0f0c0a", 0.5);
  const Z = 1 + 0.06 * k.tramo(t, T0, Fin);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - 1100 * Z);
  // los periódicos llegan desde lejos girando y caen en su sitio
  PAPELES.forEach(([cab, tit, sub], i) => {
    const u = k.tramo(t, llegadas[i] - 0.45, llegadas[i]);
    if (u <= 0) return;
    const e = k.entra(u), p = POS[i];
    const esc = k.mez(0.15, 1, e), gira = p.a + (1 - e) * 6;
    g.save(); g.translate(k.mez(540, p.x, e), k.mez(900, p.y, e)); g.scale(esc, esc);
    periodico(g, 0, 0, 560, gira, tit, sub, 1, cab);
    g.restore();
  });
  // el último: Capone en portada
  const u = k.tramo(t, Tcap - 0.45, Tcap + 0.05);
  if (u > 0) {
    const e = k.entra(u), esc = k.mez(0.2, 1, e), ang = (1 - e) * -5 + 0.03;
    g.save(); g.translate(540, k.mez(900, 1180, e)); g.scale(esc, esc); g.rotate(ang);
    const w = 820, h = w * 1.3;
    periodico(g, 0, 0, w, 0, "", "", 1, "LA NACIÓN");
    g.fillStyle = "#1b1712"; g.font = `${w * 0.15}px SofiaXC`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ENEMIGO PÚBLICO", 0, -h / 2 + w * 0.3);
    g.save(); g.beginPath(); g.rect(-w * 0.4, -h / 2 + w * 0.44, w * 0.8, w * 0.62); g.clip();
    g.fillStyle = "#cfc2a6"; g.fillRect(-w * 0.4, -h / 2 + w * 0.44, w * 0.8, w * 0.62);
    capone(g, 0, -h / 2 + w * 1.98, 640, { luz: 0.7, cicatriz: 0.7 });
    g.globalCompositeOperation = "saturation"; g.fillStyle = "#808080"; g.fillRect(-w * 0.4, -h / 2 + w * 0.44, w * 0.8, w * 0.62);
    g.restore();
    g.strokeStyle = "#1b1712"; g.lineWidth = 6; g.strokeRect(-w * 0.4, -h / 2 + w * 0.44, w * 0.8, w * 0.62);
    g.restore();
  }
  g.restore();
  // en «nacional» un golpe de luz
  const gl = k.pulso(t, Tnac + 0.1, 0.25);
  if (gl > 0.02) k.brillo(g, 540, 1100, 1400, "255,230,190", 0.35 * gl);
  acabado(g, t, { velo: 0.5 });
}
