// «Los agujeritos de los lados tampoco son adorno: hay uno en cada pedazo de tela, y son para que respire tu cabeza.
// Así que la gorra que llevas puesta es una naranja de tela con visera… y un botón que le cierra la punta.
// Ese botón no es decoración: es la tapa de toda la gorra. Envíaselo a un amigo que le pueda interesar.»
// Sigue del agujero (plano 07).
// - «agujeritos de los lados»: la cámara baja al costado de la gorra (sin botón) y gira despacio; «uno en cada
//   pedazo»: los ojales se encienden uno a uno; «respire»: sale aire caliente por ellos.
// - «Así que la gorra…»: la cámara se aleja y la visera se aparta; «naranja»: los seis gajos se abren y se cierran;
//   «visera»: la visera vuelve a su sitio de golpe; «botón»: el botón cae y en «cierra la punta» se encaja.
// - «Ese botón»: la cámara sube al botón; «tapa»: brilla.
// - «Envíaselo…»: la cámara se aleja y la gorra gira entera, como en el primer fotograma.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, vineta, velo, gorraConTela, puntoPanel, H } from "../mundo.js";

export const desde = (v) => v.frase(14).inicio;
export const entrada = "sigue";

const { suave: su, tramo: tr, mez, entra, sale } = k;
const f14 = v.frase(14), f15 = v.frase(15), f16 = v.frase(16), f17 = v.frase(17);
const T0 = f14.inicio, Tlados = f14.t("lados"), Thay = f14.t("hay"), Ttela = f14.t("tela"), Tresp = f14.t("respire"), Tfin14 = f14.fin;
const Tasi = f15.inicio, Tnar = f15.t("naranja"), Tvis = f15.t("visera"), Tbot = f15.t("boton"), Tcierra = f15.t("cierra"), Tpunta = f15.t("punta");
const Tese = f16.inicio, Ttapa = f16.t("tapa"), Tgorra16 = f16.t("gorra");
const Tenv = f17.inicio, Tamigo = f17.t("amigo"), Tfin = f17.fin + 0.8;

const cam = k.ruta([
  [T0 - 0.1, { pos: [0.06, H + 0.58, 0.27], mira: [0, H, 0] }],
  [Tlados + 0.5, { pos: [0.4, 1.3, 2.3], mira: [0, 0.5, 0] }],
  [Tfin14, { pos: [-0.5, 1.2, 2.3], mira: [0, 0.5, 0] }],
  [Tvis, { pos: [1.4, 2.0, 3.6], mira: [0, 0.35, 0.3] }],
  [Tpunta, { pos: [1.3, 2.3, 3.4], mira: [0, 0.4, 0.2] }],
  [Ttapa, { pos: [0.1, H + 0.75, 0.55], mira: [0, H, 0] }],
  [Tgorra16 + 0.2, { pos: [0.1, H + 0.78, 0.58], mira: [0, H, 0] }],
  [Tamigo + 0.6, { pos: [0.9, 2.6, 3.4], mira: [0, 0.35, 0] }],
]);

const rotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
// el giro de la gorra: despacio al ver los ojales; al final, como al principio
const giro = (t) => 0.4 + 0.6 * (t - T0) + 2.2 * su(tr(t, Tenv, Tfin));
const Toj = (i) => Thay + i * ((Ttela - Thay + 0.2) / 6);
const azA = k.azar(77);
const SOPLOS = Array.from({ length: 6 * 5 }, () => ({ fase: azA(), dx: azA() * 2 - 1, tam: 0.7 + azA() * 0.6 }));

export function dibuja(g, t) {
  estudio(g, t);
  const c = cam(t);
  const gi = giro(t);
  // la visera: se aparta al empezar «Así que…» y vuelve en «visera»
  const fuera = su(tr(t, Tasi, Tasi + 0.7)) * (1 - entra(tr(t, Tvis - 0.3, Tvis + 0.05)));
  // los gajos se abren en «naranja»
  const abre = 0.28 * su(tr(t, Tnar - 0.2, Tnar + 0.3)) * (1 - su(tr(t, Tnar + 0.5, Tvis - 0.3)));
  // el botón cae en «botón» y encaja en «cierra»
  const cae = tr(t, Tbot - 0.1, Tcierra);
  const bot = { off: [0, 2.2 * (1 - cae * cae), 0], brillo: 0.9 * k.pulso(t, Ttapa + 0.05, 0.2) + 0.4 * k.pulso(t, Tcierra, 0.1) };
  const luzOj = (i) => su(tr(t, Toj(i), Toj(i) + 0.2)) * (1 - su(tr(t, Tfin14, Tasi + 0.3)));
  gorraConTela(g, c, [{
    giro: gi, abre, nudo: cae <= 0 ? 1 : 0, agujero: cae <= 0 ? 1 : 0, sinBoton: cae <= 0, boton: bot,
    visera: { off: [0, -0.15 * fuera, 3.5 * sale(fuera)] }, ojales: luzOj,
  }]);
  // el brillo de cada ojal al encenderse
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 6; i++) {
    const l = luzOj(i); if (l < 0.01) continue;
    const P = rotY(puntoPanel(i, 0, 0.6), gi);
    if (k.pto(k.uni(P), k.uni(k.res(c.p, P))) < 0.05) continue;
    const p = k.proyecta(c, P); if (p) k.brillo(g, p.x, p.y, 170, "255,190,120", 0.6 * l * (0.7 + 0.3 * k.pulso(t, Toj(i) + 0.1, 0.15)));
  }
  g.restore();
  // el aire caliente que sale por los ojales
  const resp = su(tr(t, Tresp - 0.4, Tresp + 0.1)) * (1 - su(tr(t, Tfin14 - 0.1, Tasi + 0.4)));
  if (resp > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 6; i++) {
      const P = rotY(puntoPanel(i, 0, 0.6), gi), n = rotY(puntoPanel(i, 0, 0.6), gi);
      const haciaCam = k.pto(k.uni(n), k.uni(k.res(c.p, P)));
      if (haciaCam < 0.1) continue;
      const p0 = k.proyecta(c, P);
      if (!p0) continue;
      g.lineCap = "round";
      for (let j = 0; j < 3; j++) {
        const sd = SOPLOS[i * 5 + j];
        const traza = () => {
          g.beginPath();
          for (let m = 0; m <= 14; m++) {
            const u = m / 14, y = p0.y - u * 300 * sd.tam, x = p0.x + (j - 1) * 14 + Math.sin(u * 5 + t * 4 + sd.fase * 6) * 26 * u + sd.dx * 40 * u;
            m ? g.lineTo(x, y) : g.moveTo(x, y);
          }
        };
        for (const [w, al] of [[34, 0.06], [16, 0.12], [6, 0.25]]) { traza(); g.strokeStyle = `rgba(255,205,160,${al * resp})`; g.lineWidth = w; g.stroke(); }
      }
    }
    g.restore();
  }
  vineta(g);
  velo(g, 0.4);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { ojales: Array.from({ length: 6 }, (_, i) => Toj(i)), respira: Tresp, naranja: Tnar, visera: Tvis, cierra: Tcierra, tapa: Ttapa };
