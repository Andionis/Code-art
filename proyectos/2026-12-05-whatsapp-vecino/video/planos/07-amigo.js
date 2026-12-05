// «Envíaselo a un amigo que le pueda interesar.»
// Otro sitio: tu celular, con el chat de tu amigo; la burbuja que mandaste, con sus dos checks. Corte en «Envíaselo».
// - El celular se acerca un poco.
// - «amigo»: el doble check se pone azul (tu amigo lo leyó) y arriba sale «escribiendo…». Reposa hasta el final.
import * as k from "#kit";
import { v } from "#voz";
import { telefono, fondo, SW } from "#piezas/celular.js";
import { burbuja, chat } from "#piezas/burbuja-chat.js";
import { velo } from "../mundo.js";

const f10 = v.frase(10);
export const desde = (vz) => vz.frase(10).inicio;
const { suave: su, tramo: tr, mez } = k;
const T10 = f10.inicio, Tami = f10.t("amigo"), Tfin = f10.fin + 0.8;
export const momentos = { azul: Tami, escribe: Tami + 0.5 };

export function dibuja(g, t) {
  fondo(g, 540, 1080, 0.32);
  const esc = mez(0.98, 1.08, su(tr(t, T10, Tfin))), leido = su(tr(t, Tami - 0.05, Tami + 0.2));
  telefono(g, 540, 1210, esc, -0.02 + 0.02 * su(tr(t, T10, Tfin)), (p) => {
    const escribe = t > Tami + 0.5;
    const pos = chat(p, { nombre: "Mi amigo", estado: escribe ? "escribiendo…" : "en línea", recibido: "¿Vienes a jugar?", horaRecibido: "9:40" });
    burbuja(p, pos.bx, pos.by, pos.bw, { leido, brillo: 0.35 + 0.9 * k.pulso(t, Tami + 0.1, 0.2), texto: "¡Hola! ¿Cómo estás?", hora: "9:41" });
  });
  velo(g, 0.45);
}
