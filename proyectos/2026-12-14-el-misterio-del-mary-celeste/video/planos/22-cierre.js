// «Envíaselo a un amigo que le pueda interesar.»
// Vuelve la primera imagen: el Mary Celeste, solo, saliendo de la niebla bajo la luna, con las velas rotas y la
// linterna encendida. La cámara se acerca despacio; al final la niebla lo cubre todo (y enlaza con el principio).
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(25).inicio;
const f = v.frase(25);
const Tami = f.t("amigo");
export const momentos = { aparece: f.inicio + 0.1 };

export function dibuja(g, t) {
  const u = k.tramo(t, f.inicio, v.duracion);
  const s = k.mez(20, 34, k.suave(u));
  const cx = 3 + 5 * k.suave(u), cy = 14.5 - 2.5 * k.suave(u);
  const Y0 = 960 + cy * s, X0 = 540 - cx * s, horiz = Math.min(1250, Y0 - 3.5 * s);
  const opM = { horiz, mueve: -t * 260, bravo: 0.55 };
  const uB = Math.sqrt(Math.max(0.01, (Y0 - horiz) / (1920 + 200 - horiz)));
  cielo(g, t, { horiz, luna: [800, horiz - 760], desliza: cx * 10 });
  niebla(g, t, { y: horiz - 60, al: 0.9, vel: 30, esc: 1.2 });
  mar(g, t, { ...opM, lunaX: 800, luz: 1, objetos: [{ u: uB, dibuja: () => barco(g, X0, nivel(540, uB, t, opM) + 0.6 * s, s, t, { rol: 0.035 * Math.sin(t * 0.9), roto: 0.5, flamea: 0.4, luzLuna: 0.85, linterna: 0.9, bote: false, fantasma: 0.5 }) }] });
  const cubre = k.suave(k.tramo(t, Tami + 0.6, v.duracion));
  niebla(g, t, { y: 1250, al: 0.35 + 1.4 * cubre, vel: 60, esc: 1.6, desfase: 400 });
  niebla(g, t, { y: 800, al: 1.2 * cubre, vel: 40, esc: 1.6, desfase: 1200 });
  acabado(g, t, {});
  const neg = k.suave(k.tramo(t, v.duracion - 0.7, v.duracion));
  if (neg > 0) { g.fillStyle = `rgba(0,0,0,${neg})`; g.fillRect(0, 0, 1080, 1920); }
}
