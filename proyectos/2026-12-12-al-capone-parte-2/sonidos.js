// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { disparos as d1 } from "./video/planos/01-ataque.js";
import { momentos as m2 } from "./video/planos/02-weiss.js";
import { disparos as d3, momentos as m3 } from "./video/planos/03-catedral.js";
import { momentos as m4 } from "./video/planos/04-imperio.js";
import { momentos as m5 } from "./video/planos/05-garaje.js";
import { disparos as d6 } from "./video/planos/06-pared.js";
import { momentos as m7 } from "./video/planos/07-florida.js";
import { llegadas } from "./video/planos/08-periodicos.js";
import { momentos as m9 } from "./video/planos/09-esposas.js";
import { momentos as m10 } from "./video/planos/10-impuestos.js";
import { momentos as m11 } from "./video/planos/11-tablero.js";
import { momentos as m12 } from "./video/planos/12-juicio.js";
import { momentos as m13 } from "./video/planos/13-alcatraz.js";
import { momentos as m14 } from "./video/planos/14-celda.js";
import { momentos as m15 } from "./video/planos/15-salida.js";
import { momentos as m16 } from "./video/planos/16-miami.js";
import { momentos as m17 } from "./video/planos/17-final.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// 1 · el ataque: ráfagas (una de cada dos, alternando), el ventanal que estalla, los vidrios, Capone que se levanta
d1.forEach((t, i) => { if (i % 2 === 0) pon("estallido", t, { db: i % 4 ? -17 : -14, vel: 1.6 + (i % 3) * 0.15, lp: 3000, que: "ráfaga" }); });
pon("empujon", 0.02, { ancla: "empieza", db: -10, vel: 0.9, que: "la cámara se lanza" });
pon("cristal", f(1).t("fuego") + 0.03, { db: -7, vel: 0.9, que: "el ventanal estalla" });
pon("estallido", f(1).t("fuego") + 0.03, { db: -9, lp: 1400, que: "el golpe del estallido" });
pon("cristal", f(1).t("fuego") + 0.8, { db: -15, vel: 1.3, que: "caen los vidrios" });
pon("aire", f(2).t("capone") - 0.15, { db: -13, vel: 0.7, que: "la cámara baja a la mesa" });
pon("aire", f(2).t("ileso") - 0.4, { db: -12, vel: 0.8, que: "Capone se levanta" });
pon("cristal", f(2).t("ileso") + 0.2, { db: -18, vel: 1.5, que: "vidrios que le caen del abrigo" });
// 2 · Weiss y el calendario
pon("aire", f(3).t("hymie") - 0.2, { db: -14, vel: 0.7, que: "la cámara se acerca a Weiss" });
pon("metal", f(3).t("banda"), { db: -18, vel: 1.2, que: "la lámpara cruje" });
m2.hojas.forEach((t, i) => pon("papel", t + 0.05, { db: -13 - i, vel: 1.2 + i * 0.1, que: "se arranca una hoja" }));
pon("aire", m2.hojas[0] - 0.1, { db: -14, vel: 0.9, que: "la cámara pasa al calendario" });
// 3 · la catedral
pon("tierra", f(3).t("weiss", 2) + 0.15, { db: -17, vel: 1.2, que: "los pasos de Weiss" });
d3.forEach((t, i) => pon("estallido", t, { db: -13 - (i % 2) * 2, vel: 1.7, lp: 2600, que: "disparo" }));
pon("aire", m3.palomas, { db: -12, vel: 0.9, que: "las palomas echan a volar" });
pon("sube", m3.palomas + 0.3, { db: -15, vel: 0.8, que: "la cámara sube a las torres" });
pon("golpe-hondo", m3.campana, { db: -13, vel: 0.7, que: "la campana" });
// 4 · el imperio
pon("aire", f(4).t("momento") - 0.2, { db: -12, vel: 0.6, que: "la cámara se aleja" });
m4.luces.forEach((t, i) => pon("clic", t + 0.02, { db: -13, vel: 0.9 + i * 0.1, que: "se enciende un sitio" }));
pon("cash", m4.billetes, { db: -12, que: "vuelan los billetes" });
// 5 · San Valentín: el corazón, el auto, los pasos, el portón
pon("aire", f(5).inicio + 0.1, { db: -14, vel: 0.6, que: "el corazón cae girando" });
pon("papel", m5.corazon, { db: -13, vel: 0.9, que: "el corazón se posa en la nieve" });
pon("aire", f(5).t("1929") + 0.3, { db: -14, vel: 0.6, que: "la cámara sube a la calle" });
pon("aire", m5.motor, { db: -12, vel: 0.7, que: "llega el auto" });
pon("desliza", m5.freno, { db: -12, vel: 0.9, que: "el auto frena" });
m5.pasos.forEach((t, i) => pon("tierra", t, { db: -16, vel: 1.2 + i * 0.1, que: "pasos en la nieve" }));
pon("madera", m5.puerta, { db: -10, vel: 0.8, que: "el portón se cierra" });
// 6 · el muro
d6.forEach((t, i) => pon("estallido", t, { db: i % 2 ? -14 : -12, vel: 1.4 + (i % 3) * 0.1, lp: 1800, que: "fogonazo" }));
pon("aire", f(6).t("hombres"), { db: -16, vel: 0.6, que: "la cámara recorre la fila" });
// 7 · Florida
pon("aire", m7.olas, { db: -15, vel: 0.5, que: "el mar" });
pon("aire", m7.sombra, { db: -13, vel: 0.6, que: "la nube tapa el sol" });
pon("aire", f(7).t("ordeno") - 0.3, { db: -15, vel: 0.7, que: "la cámara se acerca a su cara" });
// 8 · los periódicos
llegadas.forEach((t, i) => pon("papel", t, { db: -12 - (i % 3), vel: 1 + (i % 4) * 0.1, que: "llega un periódico" }));
pon("golpe", f(8).t("capone") + 0.05, { db: -11, vel: 0.9, que: "la portada de Capone cae" });
// 9 · las esposas
pon("metal", m9.cierra, { db: -10, vel: 1.1, que: "las esposas se cierran" });
pon("metal", m9.abre, { db: -12, vel: 1.3, que: "se abren solas" });
pon("metal", m9.cae, { db: -15, vel: 0.9, que: "caen" });
// 10 · los impuestos
pon("desliza", m10.papel, { db: -12, vel: 1.0, que: "llega la declaración" });
pon("golpe-hondo", m10.mazo, { db: -8, que: "el mazo cae en la mesa" });
pon("desliza", m10.billetes, { db: -13, vel: 1.2, que: "entran los billetes" });
pon("cristal", m10.botellas + 0.3, { db: -15, vel: 1.1, que: "las botellas se paran" });
pon("papel", m10.posa, { db: -14, que: "la declaración se posa encima" });
// 11 · el tablero
m11.sumadora.forEach((t, i) => pon("tic", t, { db: -15, vel: 1 + (i % 2) * 0.2, lp: 6000, que: "la sumadora" }));
pon("aire", f(11).t("ganancias"), { db: -14, vel: 0.7, que: "la cámara sube al tablero" });
m11.chinchetas.forEach((t, i) => pon("clic", t + 0.08, { db: -13, vel: 0.9 + i * 0.08, que: "se clava una prueba" }));
pon("desliza", m11.hilos, { db: -14, vel: 1.4, que: "los hilos rojos" });
// 12 · el juicio
pon("aire", f(12).inicio + 0.2, { db: -15, vel: 0.6, que: "la cámara se acerca al estrado" });
pon("golpe-hondo", m12.mazo, { db: -7, que: "el mazo: culpable" });
m12.barrotes.forEach((t, i) => { if (i % 2 === 0) pon("metal", t + 0.15, { db: -12 - (i % 4), vel: 0.8 + i * 0.04, que: "baja un barrote" }); });
// 13 · Alcatraz
pon("aire", m13.sirena, { db: -13, vel: 0.5, que: "el viento sobre la bahía" });
pon("aire", m13.olas, { db: -14, vel: 0.6, que: "las olas" });
pon("aire", f(13).t("prisiones") - 0.3, { db: -15, vel: 0.7, que: "la cámara se acerca a la isla" });
// 14 · la celda
pon("aire", f(14).t("sifilis"), { db: -15, vel: 0.6, que: "la luz de la ventana" });
pon("sube", f(14).t("avanzo"), { db: -14, vel: 0.6, reves: true, que: "la imagen se desdobla" });
m14.tiza.forEach((t, i) => pon("roca", t + 0.1, { db: -16 - (i % 2), vel: 1.4, lp: 3000, que: "un recuerdo se deshace" }));
// 15 · la salida
pon("metal", m15.puerta, { db: -9, vel: 0.6, que: "se abre la puerta de hierro" });
m15.pasos.forEach((t, i) => pon("tierra", t, { db: -16, vel: 1.1 + (i % 2) * 0.1, que: "pasos lentos" }));
pon("aire", f(15).t("confundido"), { db: -15, vel: 0.7, que: "mira a los lados" });
pon("aire", f(15).t("nunca") - 0.1, { db: -12, vel: 0.5, que: "la cámara se aleja" });
// 16 · Miami
pon("aire", m16.olas, { db: -14, vel: 0.5, que: "el mar al atardecer" });
pon("aire", f(16).t("48") - 0.5, { db: -15, vel: 0.6, que: "la cámara se acerca a la silla" });
// 17 · el final
pon("aire", f(17).inicio + 0.15, { db: -14, vel: 0.6, que: "la lluvia en la calle" });
pon("canon", m17.rayo, { db: -8, vel: 0.9, que: "el trueno" });
pon("aire", m17.papel, { db: -13, vel: 0.8, que: "el papel cae girando" });
pon("papel", m17.posa, { db: -10, vel: 0.9, que: "el papel se posa en el asfalto" });
pon("aire", f(18).t("amigo"), { db: -16, vel: 0.5, que: "la lluvia" });

// huecos: lo que se mueve ahí
pon("golpe-hondo", f(3).t("catedral") + 0.75, { db: -15, vel: 0.65, que: "la campana otra vez" });
pon("aire", f(4).inicio + 0.25, { db: -15, vel: 0.6, que: "la ciudad detrás de Capone" });
pon("aire", f(6).t("banda"), { db: -16, vel: 0.5, que: "el humo sube" });
pon("clic", f(8).t("nacional") + 0.1, { db: -14, vel: 0.8, que: "el golpe de luz en la portada" });
pon("aire", f(9).inicio + 0.05, { db: -13, vel: 0.8, que: "bajan las esposas" });
pon("aire", f(10).t("1927") + 0.6, { db: -15, vel: 0.8, que: "el mazo vuelve a subir" });
pon("aire", f(10).t("justicia"), { db: -16, vel: 0.6, que: "la cámara se acerca a la mesa" });
pon("papel", f(10).t("impuestos") + 0.1, { db: -17, vel: 1.3, que: "la declaración se mueve" });
pon("aire", f(12).t("1931"), { db: -15, vel: 0.6, que: "los ventiladores" });
pon("aire", f(12).t("culpable") - 0.35, { db: -13, vel: 1.0, que: "el juez levanta el mazo" });
pon("aire", f(12).t("evasion") + 0.3, { db: -15, vel: 0.6, que: "la cámara se acerca" });
pon("aire", f(12).t("once") - 0.4, { db: -14, vel: 0.9, que: "empiezan a bajar los barrotes" });
pon("aire", f(16).t("anos") - 0.2, { db: -15, vel: 0.5, que: "el sol se hunde en el mar" });

export default e;
