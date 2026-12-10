// «¿Cómo sabe la pantalla de tu celular dónde la tocas? Porque debajo del vidrio hay una red invisible de cables.
//  Unos van de lado a lado, otros de arriba abajo, y en cada cruce hay un poquito de electricidad esperando.»
// Un solo plano: el celular viene volando hacia la cámara, el dedo baja y toca («tocas»: onda de luz); «vidrio»: la
// pantalla de colores se vuelve vidrio y desde la yema se enciende la red en ola («red»). El dedo se va y la cámara
// entra en la red: la luz corre por los hilos de lado a lado, luego de arriba abajo; en «cruce» nacen las bolitas.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { APP, SW, celular, colX, dedo, encuadre, filaY, fondoNoche, ondaToque, pantallaDeColores, red } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr, entra, claves, mez } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3);
const Ttoc = f1.t("tocas"), Tvid = f2.t("vidrio"), Tred = f2.t("red"), Tinv = f2.t("invisible");
const Tlado = f3.t("lado"), Tarr = f3.t("arriba"), Tcru = f3.t("cruce"), Tesp = f3.t("esperando");
export const momentos = { toca: Ttoc, red: Tred, lado: Tlado, arriba: Tarr, cruce: Tcru };

const P = APP(9); // donde toca la yema
// la cámara: el celular llega volando y frena; luego entra hacia la yema y baja por la red
const escala = claves([[0, 0.22], [1.25, 0.9], [Ttoc, 0.95], [Tinv + 0.3, 0.98], [f2.fin + 0.2, 1.45], [Tlado + 0.1, 4.6], [f3.fin, 5.2]]);
const giro = claves([[0, -0.75], [1.25, -0.08], [Ttoc, -0.05], [Tinv + 0.3, -0.04], [Tlado + 0.2, 0]]);
const px = claves([[0, SW / 2], [Ttoc, SW / 2 - 20], [Tinv + 0.3, P.x + 40], [Tlado + 0.2, P.x + 20], [f3.fin, P.x + 30]]);
const py = claves([[0, 700], [Ttoc, 690], [Tinv + 0.3, P.y + 60], [Tlado + 0.2, P.y + 20], [Tcru, P.y + 120], [f3.fin, P.y + 190]]);
const vista = (t) => encuadre(px(t), py(t), escala(t), giro(t), 540, mez(1250, 980, entra(tr(t, 0, 1.25))));

// el dedo: baja desde la cámara y toca; se levanta y se va cuando la red ya está
const lejos = claves([[0, 1], [1.2, 0.75], [Ttoc - 0.02, 0], [Tinv + 0.25, 0], [Tinv + 1.0, 1.2]]);
const alDedo = () => 1;
const va = (t) => k.sale(tr(t, Tinv + 0.3, Tinv + 1.0)); // se va hacia abajo, fuera de la imagen

// los destellos que pasan junto a la cámara mientras el celular llega volando
const az = k.azar(77);
const CHISPAS = Array.from({ length: 70 }, () => ({ a: az() * Math.PI * 2, d: az(), v: 0.6 + az() * 0.8, c: az() < 0.5 ? "90,220,255" : "255,120,220" }));

const az2 = k.azar(91);
const MOTAS = Array.from({ length: 14 }, () => ({ x: az2() * 1500, y: az2() * 2400, r: 160 + az2() * 260, c: az2() < 0.5 ? "120,210,255" : "255,140,230" }));

export function dibuja(g, t) {
  fondoNoche(g, 0.35);
  // la velocidad: destellos que salen del centro hacia fuera
  const vel = 1 - su(tr(t, 0.6, 1.4));
  if (vel > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    for (const c of CHISPAS) {
      const r = ((c.d + t * c.v * 1.6) % 1) ** 2 * 1400 + 60, r0 = r * 0.82;
      const x = 540 + Math.cos(c.a) * r, y = 960 + Math.sin(c.a) * r, x0 = 540 + Math.cos(c.a) * r0, y0 = 960 + Math.sin(c.a) * r0;
      g.strokeStyle = `rgba(${c.c},${0.7 * vel})`; g.lineWidth = 2 + r / 300; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke();
    }
    g.restore();
  }

  const V = vista(t);
  const vidrio = su(tr(t, Tvid - 0.05, Tvid + 0.6));       // la pantalla de colores se vuelve vidrio
  const ola = { x: P.x, y: P.y, r: 1150 * k.sale(tr(t, Tvid + 0.1, Tred + 0.3)) };
  const brillaInv = k.pulso(t, Tinv + 0.15, 0.5);
  // los hilos: medio encendidos; luego la luz corre de lado a lado y de arriba abajo
  // la luz corre por lo que se ve (media imagen a cada lado del foco), dos veces seguidas
  const ancho = 600 / escala(t);
  const correF = (j) => { const u = (tr(t, Tlado - 0.45 + j * 0.03, Tlado + 0.75 + j * 0.03) * 2) % 1.0001; return u > 0 && u < 1 && t < Tlado + 0.8 + j * 0.03 ? mez(px(t) - ancho - 60, px(t) + ancho + 60, u) : null; };
  const correC = (i) => { const u = (tr(t, Tarr - 0.45 + i * 0.05, Tarr + 0.95 + i * 0.05) * 2) % 1.0001; return u > 0 && u < 1 && t < Tarr + 1.0 + i * 0.05 ? mez(py(t) - ancho * 1.8 - 60, py(t) + ancho * 1.8 + 60, u) : null; };
  const filas = (j) => 0.6 + 0.3 * brillaInv + 0.4 * su(tr(t, Tlado - 0.2 + j * 0.012, Tlado + 0.5 + j * 0.012));
  const cols = (i) => 0.6 + 0.3 * brillaInv + 0.4 * su(tr(t, Tarr - 0.2 + i * 0.02, Tarr + 0.6 + i * 0.02));
  // las bolitas: nacen en «cruce», de la cámara hacia fuera
  const foco = { x: px(t), y: py(t) };
  const carga = (i, j) => entra(tr(t, Tcru - 0.15 + Math.hypot(colX(i) - foco.x, filaY(j) - foco.y) / 900, Tcru + 0.2 + Math.hypot(colX(i) - foco.x, filaY(j) - foco.y) / 900));
  const late = su(tr(t, Tesp - 0.4, Tesp + 0.3));

  celular(g, V, (gp) => {
    if (vidrio > 0) red(gp, t, { ola, filas, cols, pulsoF: correF, pulsoC: correC, carga: t > Tcru - 0.3 ? carga : null, late });
    if (vidrio < 1) {
      gp.save(); gp.globalAlpha *= 1 - vidrio;
      pantallaDeColores(gp, t);
      gp.restore();
    }
    // el vidrio: un reflejo que pasa cuando se vuelve transparente
    if (vidrio > 0 && vidrio < 1) k.brillo(gp, mez(-200, SW + 200, vidrio), mez(-100, 1400, vidrio), 900, "200,240,255", 0.35 * Math.sin(Math.PI * vidrio));
  }, (ge) => {
    ondaToque(ge, P.x, P.y, t - Ttoc);
    if (t < Tinv + 1.05) dedo(ge, P.x + 260 * va(t), P.y + 1100 * va(t), lejos(t), -0.35 + 0.25 * lejos(t), alDedo(t));
  }, 1 - vidrio * 0.7);

  // profundidad: motas de luz desenfocadas por delante del vidrio, que se mueven más deprisa que la red
  const dentroRed = su(tr(t, f2.fin - 0.2, Tlado + 0.2));
  if (dentroRed > 0) {
    for (const m of MOTAS) {
      const x = ((m.x - px(t) * escala(t) * 1.35) % 1500 + 1500) % 1500 - 210, y = ((m.y - py(t) * escala(t) * 1.35) % 2400 + 2400) % 2400 - 240;
      k.brillo(g, x, y, m.r, m.c, 0.22 * dentroRed);
    }
  }
  // un velo detrás del subtítulo cuando la red llena la imagen
  const velo = su(tr(t, f2.fin - 0.3, Tlado));
  if (velo > 0) {
    const vg = g.createLinearGradient(0, 230, 0, 600);
    vg.addColorStop(0, "rgba(3,6,18,0)"); vg.addColorStop(0.35, `rgba(3,6,18,${0.55 * velo})`); vg.addColorStop(0.65, `rgba(3,6,18,${0.55 * velo})`); vg.addColorStop(1, "rgba(3,6,18,0)");
    g.fillStyle = vg; g.fillRect(0, 230, 1080, 370);
  }
  sombraSubtitulos(g, t);
  marcaDeAgua(g, { t });
}
