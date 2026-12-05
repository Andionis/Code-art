// «Parece nada, pero sin corregirlo, tu ubicación se movería más de diez kilómetros cada día.»
// Corte al celular con el mapa: el punto azul donde estás de verdad.
// - «sin corregirlo»: un pin rojo marca dónde estás de verdad.
// - «tu ubicación se movería»: el punto azul se despega del pin y se va por la ciudad; el mapa se aleja para seguirlo.
// - «más de diez kilómetros»: entre el pin y el punto, una línea y la distancia que corre hasta «11 km».
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { espacio, mapa, puntoAzul, pin, SW, SH } from "../mundo.js";
import { telefono } from "#piezas/celular.js";
import { CXC, CYC } from "./01-hook.js";

const f11 = v.frase(11);
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "corte";

const Tparece = f11.t("parece"), Tpero = f11.t("pero"), Tsin = f11.t("sin"), Tubic = f11.t("ubicacion"), Tdiez = f11.t("diez"), Tdia = f11.t("dia");
const DESTINO = [7600, -8200]; // unos 11 km (1 unidad = 1 m)
const u = (t) => k.suave(k.tramo(t, Tubic - 0.1, Tdiez + 0.9));
const Lz = (t) => k.mez(-0.2, 3.35, k.suave(k.tramo(t, Tubic - 0.2, Tdiez + 0.8)));

export function dibuja(g, t) {
  espacio(g);
  const p = [DESTINO[0] * u(t), DESTINO[1] * u(t)], L = Lz(t), s = Math.exp(-L);
  const centro = [p[0] / 2, p[1] / 2];
  const aPant = (q) => [SW / 2 + (q[0] - centro[0]) * s, SH / 2 + (q[1] - centro[1]) * s];
  telefono(g, CXC, CYC, 1.0, 0, (gp) => {
    mapa(gp, SW, SH, L, t, centro[0], centro[1]);
    const P0 = aPant([0, 0]), P1 = aPant(p);
    // la línea y la distancia
    const lin = k.tramo(t, Tubic, Tubic + 0.3);
    if (lin > 0 && u(t) > 0.01) {
      gp.save(); gp.setLineDash([20, 14]); gp.strokeStyle = "rgba(255,255,255,0.9)"; gp.lineWidth = 6; gp.lineCap = "round";
      gp.beginPath(); gp.moveTo(P0[0], P0[1]); gp.lineTo(P1[0], P1[1]); gp.stroke(); gp.restore();
    }
    pin(gp, P0[0], P0[1] - 60 * (1 - k.entra(k.tramo(t, Tsin - 0.1, Tsin + 0.25))), 0.85, k.entra(k.tramo(t, Tsin - 0.1, Tsin + 0.1)));
    puntoAzul(gp, P1[0], P1[1], 0.9, t);
  });
  // «Parece nada»: las 38 millonésimas, que se encogen hasta casi desaparecer
  const pn = k.tramo(t, Tparece, Tpero);
  k.pastilla(g, 540, 1300, "0,000038", "s", "255,255,255", k.entra(k.tramo(t, Tparece - 0.1, Tparece + 0.15)) * (1 - k.suave(k.tramo(pn, 0.7, 1))), 104 * k.mez(1, 0.35, k.suave(pn)));
  const km = 11 * u(t);
  k.pastilla(g, 540, 1300, km < 1 ? km.toFixed(1).replace(".", ",") : String(Math.round(km)), "km", "255,90,80", k.entra(k.tramo(t, Tubic, Tubic + 0.25)), 104);
  marcaDeAgua(g, { t });
}
