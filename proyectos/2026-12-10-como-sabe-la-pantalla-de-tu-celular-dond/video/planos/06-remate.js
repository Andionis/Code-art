// «Así que tu pantalla no siente tu dedo: siente la electricidad que le quitas. Envíaselo a un amigo que le pueda
//  interesar.»
// La red de cerca, con el dedo apoyado y sus cruces oscuros. «no siente tu dedo»: el dedo se vuelve de vidrio y se
// borra; «electricidad que le quitas»: solo queda la luz que se llevó, girando donde estaba la yema; «quitas», late.
// Luego vuelve a sus cruces, la cámara se aleja hasta el celular entero y vuelve la pantalla de colores (como al
// principio del video).
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { APP, NC, NF, SW, SH, bolita, celular, colX, dedo, dedoDeVidrio, encuadre, filaY, fondoNoche, pantallaDeColores, red, veloSub } from "../mundo.js";

const f9 = v.frase(9), f10 = v.frase(10);
export const desde = f9.inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, claves, entra, mez } = k;
const Tno = f9.t("no"), Tded = f9.t("dedo"), Telec = f9.t("electricidad"), Tqui = f9.t("quitas"), Tenv = f10.t("enviaselo");
const P = APP(9);
const ROBADOS = [];
for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) if (Math.hypot(colX(i) - P.x, filaY(j) - P.y) < 75) ROBADOS.push({ i, j });
const esRobado = new Set(ROBADOS.map((r) => r.i + "," + r.j));
const Tvuelve = f9.fin - 0.35;
export const momentos = { borra: Tno, luz: Telec, quitas: Tqui, vuelve: Tvuelve, aleja: Tenv };

const escala = claves([[f9.inicio, 3.3], [Tvuelve + 0.3, 3.0], [Tenv + 1.4, 0.8], [f10.fin + 1.5, 0.66]]);
const px = claves([[f9.inicio, P.x + 30], [Tvuelve + 0.3, P.x + 30], [Tenv + 1.4, SW / 2]]);
const py = claves([[f9.inicio, P.y + 50], [Tvuelve + 0.3, P.y + 50], [Tenv + 1.4, SH / 2]]);
const vista = (t) => encuadre(px(t), py(t), escala(t), 0, 540, 1000);

export function dibuja(g, t) {
  fondoNoche(g, 0.35);
  const V = vista(t);
  const vuelve = su(tr(t, Tvuelve, Tvuelve + 0.5));
  const oscuro = (i, j) => (esRobado.has(i + "," + j) ? 1 - vuelve : 0);
  const colores = su(tr(t, Tenv + 0.3, Tenv + 1.2));
  const real = 1 - su(tr(t, Tno, Tded + 0.15));                         // el dedo de verdad se borra
  const vidrio = su(tr(t, Tno, Tded)) * (1 - su(tr(t, Tded + 0.5, Telec + 0.1)));
  const luz = su(tr(t, Tded + 0.3, Telec)) * (1 - vuelve);              // la luz que se llevó
  const late = k.pulso(t, Tqui + 0.1, 0.45);

  celular(g, V, (gp) => {
    if (colores < 1) {
      red(gp, t, { carga: () => 1, oscuro, late: 1 });
      // la luz robada: gira donde estaba la yema, y al final vuelve a sus cruces
      ROBADOS.forEach((r, q) => {
        const a = (q / ROBADOS.length) * Math.PI * 2 + t * 1.6, rr = 34 + 8 * late;
        const x0 = P.x + rr * Math.cos(a), y0 = P.y + rr * Math.sin(a);
        const e = entra(tr(t, Tvuelve, Tvuelve + 0.45));
        const x = mez(x0, colX(r.i), e), y = mez(y0, filaY(r.j), e);
        if (luz > 0.01 && e < 0.98) bolita(gp, x, y, 10 * (1 + 0.35 * late), luz);
      });
      k.brillo(gp, P.x, P.y, 380 * (1 + 0.5 * late), "255,214,90", 0.55 * luz + 0.4 * late * luz);
    }
    if (colores > 0) { gp.save(); gp.globalAlpha *= colores; pantallaDeColores(gp, t); gp.restore(); }
  }, (ge) => {
    if (vidrio > 0.01) dedoDeVidrio(ge, P.x - 23, P.y - 63, -0.35, 150, 1300, t, { nivel: 0.06, desdeYema: true, corre: -1, al: vidrio });
    if (real > 0.01) { ge.save(); ge.globalAlpha *= real; dedo(ge, P.x, P.y, 0, -0.35); ge.restore(); }
  }, colores);

  veloSub(g, 1 - colores);
  sombraSubtitulos(g, t);
}
