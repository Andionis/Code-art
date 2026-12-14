// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
// La música de suspenso va aparte (musica/musica.wav) y se mezcla al final, por debajo de la voz.
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-puerto.js";
import { momentos as m3 } from "./video/planos/03-bodega.js";
import { llegadas } from "./video/planos/04-gente.js";
import { momentos as m5 } from "./video/planos/05-avista.js";
import { momentos as m6 } from "./video/planos/06-bote.js";
import { momentos as m7 } from "./video/planos/07-cubierta.js";
import { momentos as m8 } from "./video/planos/08-camarote.js";
import { momentos as m9 } from "./video/planos/09-falta.js";
import { momentos as m10 } from "./video/planos/10-prisa.js";
import { momentos as m11 } from "./video/planos/11-diario.js";
import { ticks } from "./video/planos/12-dias.js";
import { momentos as m13 } from "./video/planos/13-fiscal.js";
import { momentos as m14 } from "./video/planos/14-sospechas.js";
import { momentos as m15 } from "./video/planos/15-pruebas.js";
import { momentos as m16 } from "./video/planos/16-alcohol.js";
import { momentos as m17 } from "./video/planos/17-cuerda.js";
import { momentos as m18 } from "./video/planos/18-bomba.js";
import { momentos as m19 } from "./video/planos/19-tromba.js";
import { momentos as m20 } from "./video/planos/20-flote.js";
import { momentos as m21 } from "./video/planos/21-pregunta.js";
import { momentos as m22 } from "./video/planos/22-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1 · el hook
pon("empujon", 0.02, { ancla: "empieza", db: -10, vel: 0.7, que: "la cámara se aleja del barco" });
pon("canon", m1.rayo + 0.05, { db: -7, lp: 2500, que: "el trueno del relámpago" });
pon("canon", m1.rayo2 + 0.1, { db: -13, vel: 0.85, lp: 2000, que: "otro trueno, lejos" });
pon("aire", 3.0, { db: -16, vel: 0.5, que: "el viento en las velas" });
pon("empujon", m1.lanza + 0.6, { db: -11, vel: 0.9, que: "la cámara se lanza a la cubierta" });
pon("sube", m1.aparecen + 0.15, { db: -12, vel: 0.7, reves: true, que: "aparecen los fantasmas" });
pon("aire", m1.esfuman + 0.25, { db: -10, vel: 0.6, que: "se deshacen en niebla" });
pon("aire", m1.aleja + 0.2, { db: -13, vel: 0.5, que: "la cámara se aleja a la niebla" });
// 2 · Nueva York
pon("aire", m2.velas + 0.25, { db: -11, vel: 0.7, que: "se sueltan las velas" });
pon("madera", m2.zarpa + 0.5, { db: -17, vel: 0.7, que: "cruje el casco al arrancar" });
pon("aire", m2.zarpa + 1.6, { db: -15, vel: 0.6, que: "el barco se va" });
// 3 · la bodega
pon("aire", v.frase(4).inicio + 0.15, { db: -16, vel: 0.7, que: "la cámara avanza por la bodega" });
for (let i = 0; i < 4; i++) pon("tic", m3.cifra + 0.05 + i * 0.27, { db: -15, vel: 1 + i * 0.05, que: i ? undefined : "la cifra corre" });
pon("clic", m3.sello + 0.05, { db: -12, que: "se enciende el sello ALCOHOL" });
// 4 · la gente
llegadas.forEach((tt, i) => pon("madera", tt + 0.08, { db: i > 6 ? -13 : -18, vel: 1.1 + (i % 3) * 0.08, lp: 5000, que: i === 7 ? "llega el capitán" : undefined }));
// 5 · el Dei Gratia
pon("aire", v.frase(6).inicio + 0.2, { db: -15, vel: 0.5, que: "el mar y el viento" });
pon("desliza", m5.catalejo + 0.05, { db: -11, que: "se abre el catalejo" });
pon("aire", m5.bandazos, { db: -12, vel: 0.6, que: "da un bandazo" });
pon("aire", m5.bandazos + 0.9, { db: -13, vel: 0.65, que: "otro bandazo" });
pon("hueco", m5.gritan + 0.1, { db: -17, vel: 0.6, lp: 3000, que: "tiembla la lente" });
pon("aire", m5.nadie + 0.1, { db: -13, vel: 0.55, que: "la lente se acerca" });
// 6 · el bote
pon("madera", m6.remo + 0.15, { db: -16, vel: 0.9, que: "los remos" });
pon("madera", m6.remo + 0.65, { db: -17, vel: 0.95 });
for (let i = 0; i < 3; i++) pon("madera", m6.suben + 0.15 + i * 0.25, { db: -15, vel: 1.15 + i * 0.05, que: i ? undefined : "trepan por la escala" });
// 7 · la cubierta
pon("aire", m7.cubierta, { db: -15, vel: 0.6, que: "la cámara avanza por la cubierta" });
pon("madera", m7.puerta + 0.2, { db: -11, vel: 0.6, que: "la puerta se abre" });
// 8 · el camarote
pon("clic", m8.comida + 0.05, { db: -16, que: "la mesa" });
pon("madera", m8.agua + 0.1, { db: -16, vel: 0.8, que: "los barriles de agua" });
pon("clic", m8.meses, { db: -13, que: "la cifra" });
pon("aire", m8.cosas, { db: -16, vel: 0.6, que: "la cámara pasa por las cosas" });
// 9 · lo que falta
pon("sube", m9.bote + 0.15, { db: -11, vel: 0.8, que: "desaparece el bote" });
pon("sube", m9.sextante + 0.15, { db: -12, vel: 0.9, que: "desaparece el sextante" });
pon("sube", m9.papeles + 0.15, { db: -12, vel: 1.0, que: "desaparecen los papeles" });
// 10 · la cuerda
pon("aire", m10.cuerda + 0.25, { db: -12, vel: 1.2, que: "la cuerda se sacude" });
pon("aire", v.frase(12).inicio + 0.2, { db: -16, vel: 0.5, que: "la cámara baja" });
// 11 · el diario
pon("papel", m11.pagina + 0.05, { db: -13, que: "el diario" });
pon("clic", m11.nota + 0.15, { db: -12, que: "se marca la última nota" });
// 12 · diez días
ticks.forEach((tt, i) => pon("tic", tt, { db: -15, vel: 0.95 + i * 0.02, que: i ? undefined : "pasan los días" }));
pon("aire", v.frase(14).inicio + 0.15, { db: -16, vel: 0.5, que: "el timón gira" });
// 13 · el fiscal
pon("aire", m13.retrocede, { db: -13, vel: 0.6, que: "la cámara cruza la ventana" });
pon("golpe-hondo", m13.crimen + 0.1, { db: -9, que: "crimen" });
// 14 · las sospechas
pon("golpe", m14.motin + 0.05, { db: -12, vel: 0.9, que: "el motín" });
pon("aire", m14.cuchillo - 0.25, { db: -11, vel: 1.4, que: "baja el cuchillo" });
pon("golpe", m14.cuchillo + 0.4, { db: -10, vel: 0.8, que: "cae el capitán" });
pon("aire", m14.barco + 0.05, { db: -14, vel: 0.7, que: "la sombra del otro barco" });
pon("cash", m14.monedas + 0.45, { db: -12, que: "las monedas" });
// 15 · las pruebas
pon("desliza", m15.lupa + 0.1, { db: -15, vel: 0.8, que: "la lupa recorre la cubierta" });
pon("desliza", v.t("pelea") + 0.1, { db: -16, vel: 0.9 });
pon("madera", m15.cofre + 0.1, { db: -12, vel: 0.8, que: "se abre el cofre" });
pon("clic", m15.cofre + 0.55, { db: -14, que: "brilla el oro" });
// 16 · el alcohol
pon("clic", m16.ve + 0.05, { db: -14, que: "se ven por dentro" });
pon("hueco", m16.vacios + 0.05, { db: -12, vel: 0.7, que: "se vacían" });
pon("sube", m16.vapores, { db: -11, vel: 0.5, que: "sube el vaho" });
pon("estallido", m16.llama + 0.15, { db: -8, lp: 1400, que: "la llamarada azul" });
// 17 · la cuerda
pon("madera", m17.bote + 0.05, { db: -15, que: "suben al bote" });
pon("cruje", m17.tensa + 0.2, { db: -14, vel: 0.8, que: "se tensa la cuerda" });
pon("golpe", m17.rompe + 0.03, { db: -9, vel: 1.1, que: "se rompe la cuerda" });
pon("aire", m17.rompe + 0.25, { db: -13, vel: 0.6, que: "el barco se aleja" });
// 18 · la bomba
pon("metal", m18.palanca, { db: -10, que: "cae la palanca" });
pon("empujon", m18.agua + 0.3, { db: -11, vel: 0.6, que: "sube el agua" });
// 19 · la tromba
pon("aire", m19.tromba - 0.3, { db: -10, vel: 0.5, que: "baja la tromba" });
pon("canon", m19.rayo + 0.1, { db: -8, lp: 2500, que: "el relámpago" });
// 20 · a flote
pon("aire", v.frase(23).inicio + 0.3, { db: -16, vel: 0.5, que: "el viento" });
pon("aire", m20.sube + 0.3, { db: -13, vel: 0.5, que: "la cámara sube" });
pon("aire", m20.niebla + 0.3, { db: -15, vel: 0.45, que: "la niebla se traga el bote" });
// 21 · la pregunta
pon("aire", v.frase(24).inicio + 0.2, { db: -17, vel: 0.5, que: "el viento en el bote" });
pon("canon", m21.barco + 0.1, { db: -17, vel: 0.8, lp: 1500, que: "un trueno lejos" });
pon("aire", m21.aleja + 0.1, { db: -14, vel: 0.55, que: "la cámara se aleja" });
pon("sube", m21.hija + 0.1, { db: -16, vel: 0.6, que: "la luz sobre la niña" });
// 22 · el cierre
pon("canon", m22.aparece + 0.15, { db: -13, vel: 0.85, lp: 2000, que: "trueno lejano" });
pon("aire", v.t("amigo") + 0.3, { db: -15, vel: 0.45, que: "la niebla lo cubre" });

// rellenos: lo que se mueve en los tramos tranquilos
pon("aire", 1.8, { db: -15, vel: 0.6, que: "el barco se asienta" });
pon("aire", 13.6, { db: -17, vel: 0.5, que: "brisa del puerto" });
pon("madera", 15.1, { db: -18, vel: 0.7, lp: 4000, que: "cruje el casco" });
pon("aire", 23.3, { db: -17, vel: 0.6, que: "la cámara se mueve" });
pon("aire", 32.6, { db: -15, vel: 0.7, que: "cabecea la proa" });
pon("aire", 36.2, { db: -16, vel: 0.5, que: "el viento en la lente" });
pon("aire", 47.4, { db: -17, vel: 0.5, que: "el camarote" });
pon("madera", 52.6, { db: -18, vel: 0.75, lp: 4000, que: "cruje el camarote" });
pon("aire", 60.2, { db: -16, vel: 0.6, que: "la cuerda en el viento" });
pon("aire", 84.0, { db: -16, vel: 0.6, que: "la bodega" });
pon("madera", 86.2, { db: -17, vel: 0.7, lp: 4000, que: "crujen los barriles" });
for (let i = 0; i < 3; i++) pon("tic", 87.9 + i * 0.45, { db: -18, lp: 3000, vel: 0.8, que: i ? undefined : "gotea el alcohol" });
pon("aire", 106.3, { db: -16, vel: 0.5, que: "el barco navega solo" });

export default e;
