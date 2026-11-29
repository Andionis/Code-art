// «Así que no le sobran corazones: sin los tres, su sangre azul no llegaría a ninguna parte.
//  Envíaselo a un amigo que le pueda interesar, y sígueme para más.»
// Corte en «Así»: el mar abierto, el pulpo transparente con sus tres corazones latiendo.
// - «corazones»: los tres laten fuerte a la vez.
// - «sin»: los tres se apagan y la sangre se queda parada en la base de los brazos: «no llegaría a ninguna parte».
// - «Envíaselo»: se vuelven a encender y la sangre corre hasta la punta de los ocho brazos.
// - «sígueme»: entra el botón SÍGUEME y se aprieta. Luego la cámara sube y el pulpo vuelve a ser rojo, hasta quedar
//   igual que el primer fotograma del video (el video vuelve a empezar sin que se note).
// Sin marca de agua (lo pidió para este video).
import * as k from "#kit";
import { v } from "#voz";
import { mar, pulpo, latido, integra, velo } from "../mundo.js";

export const desde = "asi";

const { suave: su, tramo: tr, mez, entra, claves } = k;
const f10 = v.frase(10), f11 = v.frase(11);
const T0 = f10.inicio, Tcor = f10.t("corazones"), Tsin = f10.t("sin"), Tpar = f10.t("parte");
const Tenv = f11.inicio, Tami = f11.t("amigo"), Tsig = f11.t("sigueme"), Tmas = f11.t("mas"), Tf = f11.fin;
export const momentos = { corazones: Tcor, apaga: Tsin, enciende: Tenv, boton: Tsig, aprieta: Tsig + 0.4 };

const apagado = (t) => su(tr(t, Tsin - 0.1, Tsin + 0.4)) * (1 - su(tr(t, Tenv - 0.1, Tenv + 0.3)));
const fase = integra((t) => 85 * (1 - 0.95 * apagado(t)), 50);

function botonSigueme(g, x, y, hunde, brilla, al) {
  if (al <= 0.01) return;
  const W = 720, H = 190;
  g.save(); g.globalAlpha *= al; g.translate(x, y + 12 * hunde);
  if (brilla > 0) k.brillo(g, 0, 0, 1400, "255,80,60", 0.55 * brilla);
  k.redondo(g, -W / 2, -H / 2 + 22 * (1 - hunde), W, H, H / 2); g.fillStyle = "#8f140d"; g.fill();
  k.redondo(g, -W / 2, -H / 2, W, H, H / 2);
  const bg = g.createLinearGradient(0, -H / 2, 0, H / 2); bg.addColorStop(0, "#ff6a5c"); bg.addColorStop(0.5, "#ff3b30"); bg.addColorStop(1, "#d42a20");
  g.fillStyle = bg; g.fill();
  g.fillStyle = "rgba(255,255,255,0.28)"; k.redondo(g, -W / 2 + 40, -H / 2 + 14, W - 80, 44, 22); g.fill();
  // el icono de persona con un «+»
  g.save(); g.translate(-250, 4); g.fillStyle = "#fff";
  g.beginPath(); g.arc(0, -22, 22, 0, 6.283); g.fill();
  g.beginPath(); g.moveTo(-38, 40); g.quadraticCurveTo(-38, 6, 0, 6); g.quadraticCurveTo(38, 6, 38, 40); g.closePath(); g.fill();
  g.fillRect(40, -30, 34, 9); g.fillRect(52.5, -43, 9, 34);
  g.restore();
  g.fillStyle = "#fff"; g.font = "900 92px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(120,10,5,0.6)"; g.shadowBlur = 10; g.shadowOffsetY = 5;
  g.fillText("SÍGUEME", 60, 8);
  g.restore();
}

export function dibuja(g, t) {
  const END = v.duracion;
  const tp = t - END; // en el último fotograma, lo mismo que en el primero del video
  const vuelve = su(tr(t, Tmas + 0.1, END - 0.05));
  const mira = su(tr(t, Tsin + 0.6, Tpar)) * (1 - su(tr(t, Tenv - 0.05, Tami + 0.1)));
  const c = { x: 0, y: mez(mez(60, 170, mira), -900, vuelve), s: mez(mez(1.12, 1.4, mira), 0.42, vuelve) };
  mar(g, c, tp, { burbujas: vuelve });
  const off = apagado(t);
  const fuerte = k.pulso(t, Tcor + 0.15, 0.5);
  const ver = 1 - su(tr(t, Tmas, END - 0.25));
  const brazos = 1 - 0.85 * off + 0.85 * 0 ;
  const llena = off > 0.01 ? 0.12 : mez(0.12, 1, entra(tr(t, Tenv, Tami + 0.2)));
  const hasta = t < Tsin ? 1 : Math.min(brazos, llena);
  pulpo(g, c, tp, {
    x: 0, y: 200, s: 1, rot: 0, pose: { relax: 1, nada: 0, camina: 0 }, ver,
    lat: { b: [latido(t, 100, 0.4) * (1 - off), latido(t, 100, 0.4) * (1 - off), Math.max(latido(t, 82), fuerte) * (1 - off)], on: [1 - off, 1 - off, 1 - off], al: 1 },
    sangre: { fase: fase(t), al: 1, branquias: 1 - 0.5 * off, lento: off, brazos: hasta, salida: 1 - 0.6 * off },
  });
  // los tres corazones laten fuerte a la vez en «corazones»
  if (fuerte > 0.01) k.brillo(g, 540, 960 + (-28 - c.y) * c.s, 1100, "255,70,140", 0.4 * fuerte);
  // en «Envíaselo», la sangre llega a las puntas con un destello azul
  const llega = k.pulso(t, Tami + 0.2, 0.5);
  if (llega > 0.01) k.brillo(g, 540, 960 + (560 - c.y) * c.s, 1500, "90,170,255", 0.5 * llega);
  // el botón SÍGUEME
  const entraB = entra(tr(t, Tsig - 0.15, Tsig + 0.25)), salB = 1 - su(tr(t, END - 0.6, END - 0.3));
  const hunde = k.pulso(t, Tsig + 0.45, 0.25);
  g.save(); const esc = mez(0.6, 1, entraB); g.translate(540, 1240); g.scale(esc, esc); g.translate(-540, -1240);
  botonSigueme(g, 540, 1240, hunde, 0.6 * entraB + 0.6 * hunde, entraB * salB);
  g.restore();
  velo(g, 0.5);
}
