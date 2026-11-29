// «Así que no es que sea un material pesado: es que en esa cucharadita no queda nada vacío. Sígueme para más.»
// Vuelta al valle: la cucharita de cerca, como al final del hook, con su cifra.
// - «Así que no es que sea un material pesado»: la cucharita late con su luz azul; la cifra sigue abajo.
// - «es que en esa cucharadita»: la cámara entra en su luz hasta verla por dentro: neutrones pegados unos a otros,
//   sin un solo hueco («nada vacío»).
// - «Sígueme»: la cámara sale y vuelve a la imagen del final del hook (la cucharita con 1.000.000.000 t); debajo sube
//   un botón «Seguir». «más»: un dedo lo aprieta y pasa a «Siguiendo». Reposa hasta el final.
import * as k from "#kit";
import { v } from "#voz";
import { dibuja as hook } from "./01-hook.js";
import { particula } from "../mundo.js";
import { pulgar } from "#piezas/celular.js";

export const desde = (v) => v.frase(12).inicio;

const { suave: su, tramo: tr, mez, entra, sale, azar } = k;
const f12 = v.frase(12), f13 = v.frase(13);
const T0 = f12.inicio, Tcuch = f12.t("cucharadita"), Tnada = f12.t("nada"), Tvac = f12.t("vacio");
const Tsig = f13.inicio, Tmas = f13.t("mas"), FIN = f13.fin + 0.8;
export const Taprieta = Tmas + 0.08;                      // el dedo aprieta (para el sonido)

const DIVE = [535, 850], ZMAX = 14;
const entraZ = (t) => su(tr(t, Tcuch - 0.55, Tnada + 0.05));
const saleZ = (t) => su(tr(t, Tsig - 0.35, Tsig + 0.3));
const zoom = (t) => Math.exp(Math.log(ZMAX) * entraZ(t) * (1 - saleZ(t)));

// los neutrones de dentro: una red apretada que llena la pantalla
const RB = 66, RED = [];
for (let r = -1; r * RB * 1.75 < 2000; r++) for (let c = -1; c * RB * 2.02 < 1180; c++) RED.push([c * RB * 2.02 + (r % 2 ? RB : 0), r * RB * 1.75, azar(r * 31 + c)()]);
let capa = null;

// el botón «Seguir» → «Siguiendo»
const B = [540, 1370];
function boton(g, x, y, sube, hunde, hecho) {
  if (sube <= 0) return;
  const W = 560, H = 150;
  g.save(); g.globalAlpha *= sube; g.translate(x, y + 60 * (1 - sube) + 10 * hunde);
  if (!hecho) k.brillo(g, 0, 0, 1100, "255,80,60", 0.35);
  k.redondo(g, -W / 2, -H / 2 + 16 * (1 - hunde), W, H, H / 2); g.fillStyle = hecho ? "#2a2d35" : "#8f140d"; g.fill();
  k.redondo(g, -W / 2, -H / 2, W, H, H / 2);
  const bg = g.createLinearGradient(0, -H / 2, 0, H / 2);
  if (hecho) { bg.addColorStop(0, "#5a5f6b"); bg.addColorStop(1, "#3b3f49"); } else { bg.addColorStop(0, "#ff6a5c"); bg.addColorStop(0.5, "#ff3b30"); bg.addColorStop(1, "#d42a20"); }
  g.fillStyle = bg; g.fill();
  g.fillStyle = "rgba(255,255,255,0.22)"; k.redondo(g, -W / 2 + 34, -H / 2 + 12, W - 68, 36, 18); g.fill();
  g.fillStyle = "#fff"; g.strokeStyle = "#fff"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
  g.font = "900 76px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 8; g.shadowOffsetY = 4;
  const txt = hecho ? "Siguiendo" : "Seguir", w = g.measureText(txt).width, ix = -w / 2 - 30;
  g.beginPath();
  if (hecho) { g.moveTo(ix - 26, 4); g.lineTo(ix - 10, 20); g.lineTo(ix + 18, -16); } else { g.moveTo(ix - 22, 2); g.lineTo(ix + 18, 2); g.moveTo(ix - 2, -18); g.lineTo(ix - 2, 22); }
  g.stroke();
  g.fillText(txt, 30, 6);
  g.restore();
}

export function dibuja(g, t) {
  const z = zoom(t), dentro = tr(z, 3, 10);
  // la cucharita del hook, con su vida (late, suben motas), y la cámara que entra en su luz
  g.save();
  g.translate(DIVE[0], DIVE[1]); g.scale(z, z); g.translate(-DIVE[0], -DIVE[1]);
  hook(g, 8.7 + (t - T0), { sinCifra: true });
  g.restore();
  // dentro de la luz: los neutrones apretados, sin un hueco
  if (dentro > 0) {
    capa ??= k.lienzo(1080, 1920);
    const c = capa.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920);
    c.fillStyle = "#0a1230"; c.fillRect(0, 0, 1080, 1920);
    const s = mez(0.55, 1, dentro), late = k.pulso(t, Tvac + 0.1, 0.25);
    c.translate(540, 960); c.scale(s, s); c.translate(-540, -960);
    for (const [x, y, r] of RED) particula(c, x + 1.5 * Math.sin(t * 29 + r * 40), y + 1.2 * Math.cos(t * 23 + r * 30), RB * (1 + 0.04 * late), "n");
    c.setTransform(1, 0, 0, 1, 0, 0);
    k.brillo(c, 540, 960, 1500, "azul", 0.35 + 0.3 * late);
    const vg = c.createLinearGradient(0, 200, 0, 640);
    vg.addColorStop(0, "rgba(3,5,14,0.7)"); vg.addColorStop(0.6, "rgba(3,5,14,0.5)"); vg.addColorStop(1, "rgba(3,5,14,0)");
    c.fillStyle = vg; c.fillRect(0, 0, 1080, 640);
    g.save(); g.globalAlpha *= dentro; g.drawImage(capa, 0, 0); g.restore();
  }
  // un velo arriba mientras la luz llena la pantalla, para que se lea el subtítulo
  const velo = 0.65 * tr(z, 1.3, 2.5);
  if (velo > 0.01) {
    const vg = g.createLinearGradient(0, 200, 0, 680);
    vg.addColorStop(0, `rgba(3,5,14,${velo})`); vg.addColorStop(0.6, `rgba(3,5,14,${velo * 0.7})`); vg.addColorStop(1, "rgba(3,5,14,0)");
    g.fillStyle = vg; g.fillRect(0, 0, 1080, 680);
  }
  // la cifra del hook, mientras la cámara está fuera
  const cifra = 1 - tr(z, 1.05, 1.6);
  if (cifra > 0) k.pastilla(g, 540, 1180, "1.000.000.000", "t", "170,205,255", cifra, 104);
  // el botón y el dedo
  const sube = entra(tr(t, Tsig - 0.05, Tsig + 0.35)), aprieta = k.pulso(t, Taprieta + 0.05, 0.09), hecho = t > Taprieta + 0.04;
  boton(g, B[0], B[1], sube, aprieta, hecho);
  if (hecho) k.brillo(g, B[0], B[1], 700, "255,255,255", 0.6 * k.pulso(t, Taprieta + 0.1, 0.12));
  const llega = entra(tr(t, Tsig + 0.25, Taprieta)), vuelve = sale(tr(t, Taprieta + 0.3, Taprieta + 0.75));
  const dx = mez(320, 150, llega), dy = mez(2150, B[1] + 18, llega) + 900 * vuelve;
  if (llega > 0 && dy < 2300) pulgar(g, B[0] + dx, dy, -0.28, aprieta, 900);
}
