// «Así que cada vez que abres el mapa, estás usando la teoría de la relatividad. Envíaselo a un amigo que le pueda
// interesar.»
// Corte al celular, con la pantalla de inicio: el ícono del mapa en el centro.
// - «abres el mapa»: el ícono se abre y llena la pantalla: el mapa, con tu punto azul.
// - «estás usando la teoría de la relatividad»: del cielo bajan los cuatro hilos de los satélites, cada uno con su
//   relojito; llegan al punto y, en «relatividad», destella en dorado.
// - «Envíaselo...»: subimos: el mapa se aleja y la pantalla crece hasta que la Tierra entera llena la imagen, con tu
//   punto: el mismo fotograma con el que empieza el video (se ve en bucle sin notarlo).
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { celularMapa, espacio, senal, reloj, mapa, puntoAzul, LLENA } from "../mundo.js";
import { zoom as zoomHook, HILOS, CXC, CYC } from "./01-hook.js";

const f13 = v.frase(13), f14 = v.frase(14);
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "corte";

const Tabres = f13.t("abres"), Tmapa = f13.t("mapa"), Testas = f13.t("estas"), Trel = f13.t("relatividad"), T14 = f14.inicio;
const Lcalle = zoomHook(5.36), Lfin = zoomHook(0);
const L = (t) => k.mez(Lcalle, Lfin, k.suave(k.tramo(t, T14, 56.55)));
const E = (t) => k.mez(1.0, LLENA * 1.03, k.suave(k.tramo(t, T14 + 0.1, T14 + 1.3)));
const sale = (i) => Testas - 0.4 + i * 0.12;
export const llegan = [0, 1, 2, 3].map((i) => sale(i) + 1.25);

function icono(g, x, y, tam) {
  g.save(); g.translate(x, y);
  k.redondo(g, -tam / 2, -tam / 2, tam, tam, tam * 0.23);
  const gr = g.createLinearGradient(0, -tam / 2, 0, tam / 2); gr.addColorStop(0, "#3fd07a"); gr.addColorStop(1, "#1d8f8a");
  g.fillStyle = gr; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.fill(); g.shadowColor = "transparent";
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = tam * 0.07; g.beginPath(); g.moveTo(-tam / 2, tam * 0.15); g.lineTo(tam / 2, -tam * 0.25); g.stroke();
  g.fillStyle = "#ff3b30"; g.beginPath(); g.arc(0, -tam * 0.1, tam * 0.17, Math.PI, 0); g.lineTo(0, tam * 0.25); g.closePath(); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(0, -tam * 0.1, tam * 0.06, 0, Math.PI * 2); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  espacio(g);
  const abre = k.suave(k.tramo(t, Tabres - 0.05, Tmapa + 0.1));
  const extra = (gp) => {
    if (abre >= 1) return;
    // la pantalla de inicio encima del mapa: un hueco con forma de ícono que crece deja ver el mapa
    const SWp = 648, SHp = 1296, w = k.mez(170, SWp * 1.6, abre), h = k.mez(170, SHp * 1.3, abre);
    const fg = gp.createLinearGradient(0, 0, SWp, SHp); fg.addColorStop(0, "#2b2a6b"); fg.addColorStop(1, "#0d1530");
    gp.fillStyle = fg; gp.fillRect(0, 0, SWp, SHp);
    if (abre > 0) {
      gp.save(); k.redondo(gp, SWp / 2 - w / 2, SHp / 2 - h / 2, w, h, k.mez(40, 0, abre)); gp.clip();
      mapa(gp, SWp, SHp, L(t), t); puntoAzul(gp, SWp / 2, SHp / 2, 1, t);
      gp.restore();
    }
    gp.save(); gp.globalAlpha *= 1 - k.suave(k.tramo(abre, 0, 0.35));
    icono(gp, SWp / 2, SHp / 2, k.mez(k.mez(190, 250, k.suave(k.tramo(t, f13.inicio, Tabres))), 320, abre) * (1 + 0.06 * k.pulso(t, Tabres - 0.15, 0.1)));
    gp.restore();
  };
  celularMapa(g, CXC, CYC, E(t), L(t), t, extra);
  // los hilos con su reloj, y el destello dorado
  const apaga = 1 - k.suave(k.tramo(t, T14, T14 + 0.6));
  HILOS.forEach(([x, y], i) => {
    const u = k.entra(k.tramo(t, sale(i), llegan[i]));
    if (u <= 0) return;
    senal(g, x, y, CXC, CYC, u, apaga);
    const rx = k.mez(x, CXC, u * 0.92), ry = k.mez(y, CYC, u * 0.92);
    reloj(g, rx, ry, 46, t * 4 + i, "255,215,120", null, apaga * (1 - k.suave(k.tramo(t, llegan[i] - 0.1, llegan[i] + 0.15))));
  });
  k.brillo(g, CXC, CYC, 520, "255,205,110", 0.95 * k.pulso(t, Trel + 0.15, 0.22));
  k.brillo(g, CXC, CYC, 1100, "255,205,110", 0.4 * k.pulso(t, Trel + 0.15, 0.3));
  marcaDeAgua(g, { t });
}
