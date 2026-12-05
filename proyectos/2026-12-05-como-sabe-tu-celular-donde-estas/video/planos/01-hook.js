// «¿Cómo sabe tu celular dónde estás, aunque no tengas datos? Gracias a Einstein.»
// - Fotograma 0: la Tierra entera, grande, y la cámara ya cae hacia ella a toda velocidad. Es la pantalla del mapa del
//   celular (aún no se sabe): la Tierra se vuelve la ciudad de noche, la ciudad sus calles y, en «estás», el punto azul
//   late en el centro. Mientras cae, la pantalla se encoge y se ve que es un celular.
// - «aunque no tengas datos»: en «datos», salta una etiqueta roja «SIN DATOS» con las barras de señal tachadas.
// - «Gracias a Einstein»: la etiqueta se va; del cielo bajan cuatro hilos de luz, uno detrás de otro, hasta el punto
//   azul; en «Einstein», el punto destella. Sigue (sin corte) en el plano 02, que sube por esos hilos.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { celularMapa, espacio, sinDatos, senal, LLENA } from "../mundo.js";

export const desde = 0;

const Testas = v.t("estas"), Tdatos = v.t("datos"), Taunque = v.t("aunque"), Tgracias = v.t("gracias"), Teins = v.t("einstein");
export const CXC = 540, CYC = 1000;

// el zoom: ya cayendo en el fotograma 0, frena al llegar a la calle
export const zoom = (t) => 9.4 * (1 - k.entra(k.tramo(t, -0.02, Testas + 0.55))) - 0.35 * k.suave(k.tramo(t, Testas + 0.4, 5.4));
// la escala del celular: la pantalla llena la imagen y luego se encoge hasta verse entero
export const escala = (t) => k.mez(LLENA * 1.03, 1.0, k.suave(k.tramo(t, 0.55, Testas + 0.5)));

// los hilos de señal: de fuera de la imagen al punto azul, uno tras otro
export const HILOS = [[-60, -120], [330, -260], [790, -240], [1160, -60]];
export const llegaHilo = (i) => Tgracias + i * 0.17;

export function dibuja(g, t) {
  espacio(g);
  const L = zoom(t), E = escala(t);
  const extra = (gp) => {
    // la etiqueta «SIN DATOS», bajo el punto
    // llega en «aunque» con la señal llena; las barras se apagan una a una hasta «datos», y ahí se vuelve roja
    const al = k.entra(k.tramo(t, Taunque - 0.1, Taunque + 0.15)) * (1 - k.suave(k.tramo(t, Tgracias + 0.1, Tgracias + 0.45)));
    const esc = 1.25 + 0.2 * k.pulso(t, Tdatos + 0.08, 0.12);
    const barras = 4 * (1 - k.tramo(t, Taunque + 0.2, Tdatos - 0.05));
    sinDatos(gp, 324, 648 + 230, al, esc, barras, k.suave(k.tramo(t, Tdatos - 0.05, Tdatos + 0.1)));
  };
  celularMapa(g, CXC, CYC, E, L, t, extra, 0.05 * k.suave(k.tramo(t, Testas, Tdatos + 0.2)) - 0.05 * k.suave(k.tramo(t, Tdatos + 0.2, Tgracias + 0.5)));
  // los hilos y el destello
  HILOS.forEach(([x, y], i) => {
    const u = k.entra(k.tramo(t, llegaHilo(i), llegaHilo(i) + 0.32));
    senal(g, x, y, CXC, CYC, u, 1);
  });
  k.brillo(g, CXC, CYC, 420, "120,200,255", 0.9 * k.pulso(t, Teins + 0.05, 0.18));
  k.brillo(g, CXC, CYC, 900, "120,200,255", 0.35 * k.pulso(t, Teins + 0.05, 0.25));
  marcaDeAgua(g, { t });
}
