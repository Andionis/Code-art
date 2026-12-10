// «Así que, cuando apoyas el dedo, se roba un poquito de esa electricidad justo en los cruces que tocas.
//  El celular revisa todos los cruces más de cien veces por segundo, y donde falta electricidad... ahí está tu dedo.»
// La red de cerca, con sus bolitas. El dedo (de vidrio, como antes) baja y toca en «dedo»; «roba»: las bolitas de
// debajo de la yema vuelan a la yema y se meten; sus cruces quedan oscuros. El dedo se va. «revisa»: una barra de luz
// barre las filas, cada vez más deprisa («cien veces»); «falta»: barre una última vez despacio y se para en los cruces
// oscuros, que se marcan con un círculo. «ahí está tu dedo»: el dedo de verdad vuelve a tocar ahí, la cámara se aleja
// hasta el celular entero, vuelve la pantalla de colores y se abre la app que tocó.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { APP, NC, NF, SW, SH, bolita, celular, colX, dedo, dedoDeVidrio, encuadre, filaY, fondoNoche, ondaToque, pantallaDeColores, red, veloSub } from "../mundo.js";

const f5 = v.frase(5), f6 = v.frase(6);
export const desde = f5.inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, claves, entra, mez } = k;
const Tapo = f5.t("apoyas"), Tded = f5.t("dedo"), Trob = f5.t("roba"), Tcru = f5.t("cruces"), Ttoc = f5.t("tocas");
const Trev = f6.t("revisa"), Tcien = f6.t("cien"), Tfal = f6.t("falta"), Tahi = f6.t("ahi"), Tdedo2 = f6.t("dedo");

const P = APP(9);
// los cruces que toca la yema
const ROBADOS = [];
for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) { const d = Math.hypot(colX(i) - P.x, filaY(j) - P.y); if (d < 75) ROBADOS.push({ i, j, d, sale: Trob - 0.15 + ROBADOS.length * 0.07 }); }
const robado = new Map(ROBADOS.map((r) => [r.i + "," + r.j, r]));
export const momentos = { toca: Tded, roba: ROBADOS.map((r) => r.sale), revisa: Trev, falta: Tfal, toca2: Tahi + 0.2, abre: Tdedo2 + 0.1 };

// la cámara: de cerca sobre la yema; al final se aleja hasta el celular entero
const escala = claves([[f5.inicio, 3.4], [f6.inicio, 3.2], [Tahi - 0.1, 3.0], [Tdedo2 + 0.6, 0.93]]);
const py = claves([[f5.inicio, P.y + 60], [f6.inicio, P.y + 60], [Tahi - 0.1, P.y + 40], [Tdedo2 + 0.6, 700]]);
const px = claves([[f5.inicio, P.x + 40], [Tahi - 0.1, P.x + 30], [Tdedo2 + 0.6, SW / 2]]);
const vista = (t) => encuadre(px(t), py(t), escala(t), 0, 540, 980);

// el dedo de vidrio: baja, toca, se queda y se va
const lejos = claves([[f5.inicio, 0.7], [Tapo - 0.1, 0.45], [Tded, 0], [f6.inicio, 0], [Trev + 0.4, 1.5]]);
const va = (t) => k.sale(tr(t, f6.inicio, Trev + 0.45));
// el dedo de verdad, al final
const lejos2 = claves([[Tahi - 0.4, 0.45], [Tahi + 0.15, 0], [Tdedo2 + 0.2, 0], [f6.fin + 0.6, 0.6]]);

// la barra que revisa: cada vez más deprisa (vueltas por segundo)
const vueltas = (t) => mez(0.9, 7, su(tr(t, Trev, Tcien + 0.4))) * (1 - su(tr(t, Tfal - 0.6, Tfal - 0.4)));
const FASE = [];
for (let tt = 0, f = 0; tt < 40; tt += 1 / 240) { FASE.push(f); f += (tt > Trev ? vueltas(tt) : 0) / 240; }
const fase = (t) => FASE[Math.max(0, Math.min(FASE.length - 1, Math.round(t * 240)))];

export function dibuja(g, t) {
  fondoNoche(g, 0.35);
  const V = vista(t), E = escala(t);
  const arriba = py(t) - 980 / E - 40, abajo = py(t) + 980 / E + 40;
  // la marca: las filas y columnas que se cruzan donde falta
  const marca = su(tr(t, Tfal - 0.05, Tfal + 0.35));
  const cerca = (a, b) => Math.abs(a - b) < 60;
  const filas = (j) => 1 + 0.6 * marca * (cerca(filaY(j), P.y) ? 1 : 0);
  const cols = (i) => 1 + 0.6 * marca * (cerca(colX(i), P.x) ? 1 : 0);
  const carga = () => 1;
  const oscuro = (i, j) => { const r = robado.get(i + "," + j); return r ? su(tr(t, r.sale, r.sale + 0.3)) : 0; };
  const colores = su(tr(t, Tdedo2 - 0.2, Tdedo2 + 0.5));   // vuelve la pantalla de colores
  const abre = tr(t, Tdedo2 + 0.1, Tdedo2 + 0.6);

  celular(g, V, (gp) => {
    if (colores < 1) {
      red(gp, t, { filas, cols, carga, oscuro, late: 1 });
      // los cruces robados: un anillo que los señala en «cruces que tocas»
      const se = k.pulso(t, Tcru + 0.25, 0.5);
      for (const r of ROBADOS) {
        const x = colX(r.i), y = filaY(r.j);
        if (se > 0.01) { gp.strokeStyle = `rgba(255,240,200,${0.8 * se})`; gp.lineWidth = 3; gp.beginPath(); gp.arc(x, y, 18 + 6 * se, 0, Math.PI * 1.98); gp.stroke(); }
        // las bolitas vuelan a la yema
        const u = tr(t, r.sale, r.sale + 0.4);
        if (u > 0 && u < 1) {
          const e = entra(u);
          bolita(gp, mez(x, P.x, e), mez(y, P.y, e) - 30 * Math.sin(Math.PI * u), 9.5 * (1 - 0.6 * e), 1);
        }
      }
      // la barra que revisa
      const vel = vueltas(t);
      if (t > Trev - 0.05 && t < Tfal + 0.6) {
        let yb, al = su(tr(t, Trev - 0.05, Trev + 0.15));
        if (t < Tfal - 0.4) yb = mez(arriba, abajo, fase(t) % 1);
        else yb = mez(arriba, P.y, entra(tr(t, Tfal - 0.4, Tfal + 0.05)));
        if (t > Tfal + 0.05) al *= 1 - su(tr(t, Tfal + 0.2, Tfal + 0.6));
        const cola = Math.min(abajo - arriba, (abajo - arriba) * 0.08 * Math.max(1, vel * 0.6));
        const bg = gp.createLinearGradient(0, yb - cola, 0, yb + 6);
        bg.addColorStop(0, "rgba(150,240,255,0)"); bg.addColorStop(0.85, `rgba(150,240,255,${0.16 * al})`); bg.addColorStop(1, `rgba(255,255,255,${0.9 * al})`);
        gp.save(); gp.globalCompositeOperation = "lighter"; gp.fillStyle = bg; gp.fillRect(-20, yb - cola, SW + 40, cola + 6);
        gp.fillStyle = `rgba(255,255,255,${0.9 * al})`; gp.fillRect(-20, yb - 3, SW + 40, 6); gp.restore();
      }
      // el círculo donde falta
      if (marca > 0.01) {
        const r = 95 * (1.4 - 0.4 * entra(marca));
        gp.save(); gp.globalAlpha *= marca * (1 - colores);
        gp.strokeStyle = "rgba(255,255,255,0.95)"; gp.lineWidth = 5; gp.beginPath(); gp.arc(P.x, P.y, r, 0, Math.PI * 1.98); gp.stroke();
        gp.strokeStyle = "rgba(120,230,255,0.35)"; gp.lineWidth = 18; gp.beginPath(); gp.arc(P.x, P.y, r, 0, Math.PI * 1.98); gp.stroke();
        gp.restore();
        k.brillo(gp, P.x, P.y, 300, "120,230,255", 0.4 * marca * (1 - colores));
      }
    }
    if (colores > 0) {
      gp.save(); gp.globalAlpha *= colores;
      pantallaDeColores(gp, t, 9, abre);
      gp.restore();
    }
  }, (ge) => {
    // el dedo de vidrio
    if (t < Trev + 0.5) {
      const L = lejos(t), s = 1 + 1.6 * L, x = P.x - 23 + 260 * va(t), y = P.y - 63 + 1100 * va(t);
      ge.save(); ge.translate(x, y); ge.scale(s, s); ge.translate(-x, -y);
      const nivel = 0.06 * su(tr(t, Trob, Trob + 0.6 + ROBADOS.length * 0.07));
      dedoDeVidrio(ge, x, y, -0.35, 150, 1300, t, { nivel, desdeYema: true, corre: -1, al: 0.95 });
      ge.restore();
      if (t > Trob - 0.2) k.brillo(ge, P.x, P.y, 260, "255,214,90", 0.6 * su(tr(t, Trob, Trob + 0.4)) * (1 - va(t)));
    }
    ondaToque(ge, P.x, P.y, t - Tded, 0.5, "255,230,160");
    // el dedo de verdad
    if (t > Tahi - 0.4) {
      ondaToque(ge, P.x, P.y, t - (Tahi + 0.15), 0.8);
      { const L2 = lejos2(t), w = su(tr(t, Tahi - 0.4, Tahi + 0.15)); dedo(ge, P.x + 300 * (1 - w), P.y + 900 * (1 - w), L2, -0.35 + 0.25 * L2); }
    }
  }, colores);

  veloSub(g, 1 - colores);
  sombraSubtitulos(g, t);
  marcaDeAgua(g, { t });
}
