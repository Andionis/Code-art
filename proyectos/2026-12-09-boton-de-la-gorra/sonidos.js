// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (guia/sonido.md).
import { v } from "#voz";
import { momentos as m1, golpes } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-desarmar.js";
import { momentos as m3 } from "./video/planos/03-estadio.js";
import { momentos as m4 } from "./video/planos/04-paneles.js";
import { momentos as m5 } from "./video/planos/05-nudo.js";
import { momentos as m6 } from "./video/planos/06-1860.js";
import { momentos as m7 } from "./video/planos/07-arranca.js";
import { momentos as m8 } from "./video/planos/08-final.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f2 = v.frase(2), f3 = v.frase(3), f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7), f9 = v.frase(9), f10 = v.frase(10), f12 = v.frase(12), f14 = v.frase(14), f15 = v.frase(15), f16 = v.frase(16), f17 = v.frase(17);

// el hook: la caída en picada, el botón, la cámara se aleja y caen las gorras
pon("aire", 0.0, { ancla: "empieza", db: -10, vel: 0.8, que: "la gorra gira y la cámara cae" });
pon("empujon", m1.boton + 0.03, { db: -7, que: "frena encima del botón" });
pon("clic", m1.boton + 0.06, { db: -11, que: "destello del botón" });
pon("aire", f2.t("no") + 0.1, { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara se aparta" });
pon("aire", f2.t("mueve"), { ancla: "empieza", db: -16, vel: 0.7, que: "la gorra gira" });
pon("aire", f2.t("y"), { ancla: "empieza", db: -13, vel: 0.6, que: "la cámara se aleja" });
golpes.filter((t, i) => i % 2 === 0).forEach((t, i) => pon("tierra", t, { db: -15 - (i % 2) * 2, vel: 0.9 + (i % 3) * 0.08, que: "cae una gorra" }));
pon("clic", m1.todas + 0.05, { db: -12, que: "brillan todos los botones" });
// desarmar y la visera
pon("aire", f3.inicio + 0.2, { ancla: "empieza", db: -16, vel: 0.6, que: "la gorra gira" });
pon("estallido", m2.desarmar + 0.08, { db: -13, lp: 2500, que: "la gorra salta en piezas" });
pon("enganche", m2.junta, { db: -11, que: "se vuelve a juntar" });
pon("aire", m2.sale, { ancla: "empieza", db: -11, vel: 0.9, que: "sale la visera" });
pon("papel", m2.pela + 0.3, { db: -14, que: "se pela la tela" });
pon("desliza", m2.pela + 1.4, { db: -16, vel: 0.9, que: "sigue pelándose" });
pon("clic", f5.t("plastico"), { db: -13, que: "la lámina, entera" });
pon("cruje", m2.doble - 0.3, { db: -15, vel: 1.2, que: "la visera se dobla" });
pon("golpe", m2.doble + 0.04, { db: -10, que: "vuelve de golpe" });
// el estadio
pon("aire", f6.inicio + 0.12, { ancla: "empieza", db: -14, vel: 0.5, que: "el sol deslumbra" });
pon("empujon", m3.visera + 0.12, { db: -9, que: "baja la visera" });
pon("aire", m3.lanza, { ancla: "empieza", db: -13, vel: 0.8, que: "la pelota viene" });
pon("golpe", m3.atrapa + 0.02, { db: -8, vel: 1.1, que: "el guante la atrapa" });
// los seis triángulos y la naranja
pon("sube", m4.abre + 0.02, { db: -12, que: "sale el botón y se abre la copa" });
pon("aire", m4.abre + 0.1, { ancla: "empieza", db: -15, vel: 0.7, que: "la cámara sube" });
m4.petalos.forEach((t, i) => pon("clic", t + 0.05, { db: -14 - (i % 2), vel: 0.9 + i * 0.04, que: `pétalo ${i + 1}` }));
pon("aire", m4.cose, { ancla: "empieza", db: -14, vel: 0.6, que: "los triángulos se levantan" });
pon("enganche", m4.cose + 1.4, { db: -13, que: "se cierran" });
pon("aire", m4.naranja - 0.7, { ancla: "empieza", db: -15, vel: 0.8, que: "llega la naranja" });
pon("aprieta", m4.naranja + 0.1, { db: -12, que: "la naranja se abre en gajos" });
pon("aire", f9.inicio + 0.05, { ancla: "empieza", db: -15, vel: 0.9, que: "se va la naranja" });
pon("clic", m4.juntas, { db: -11, que: "las puntas se juntan" });
pon("aire", f9.t("arriba") - 0.5, { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara sube a la punta" });
// el nudo y el botón
pon("aire", f10.t("costuras"), { ancla: "empieza", db: -16, vel: 0.5, que: "las costuras se enredan" });
pon("cruje", m5.nudo + 0.2, { db: -15, vel: 1.1, que: "el nudo de hilo" });
pon("hueco", m5.agujero + 0.05, { db: -12, que: "se abre el agujerito" });
pon("aire", m5.tapa - 0.5, { ancla: "empieza", db: -14, vel: 1.0, que: "cae el botón" });
pon("golpe-hondo", m5.tapa + 0.03, { db: -7, que: "el botón tapa el nudo" });
// 1860
pon("papel", f12.inicio + 0.12, { db: -14, que: "la foto antigua" });
pon("clic", m6.ano, { db: -11, que: "1860" });
pon("aire", f12.t("ingles") - 0.2, { ancla: "empieza", db: -16, vel: 0.5, que: "la cámara se acerca al botón" });
pon("clic", m6.nombre, { db: -11, vel: 0.9, que: "squatchee" });
// arrancar el botón
pon("cruje", m7.arranca - 0.15, { db: -13, que: "tira del botón" });
pon("sube", m7.arranca + 0.02, { db: -10, que: "el botón sale disparado" });
pon("aire", m7.arranca + 0.5, { ancla: "empieza", db: -15, vel: 0.7, que: "la cámara baja a la punta" });
pon("hueco", m7.agujero + 0.05, { db: -12, que: "el agujero otra vez" });
// los ojales, el remate y el cierre
pon("aire", f14.t("agujeritos"), { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara baja al costado" });
m8.ojales.forEach((t, i) => pon("clic", t + 0.05, { db: -15 - (i % 2), vel: 0.95 + i * 0.03, que: "se enciende un ojal" }));
pon("sube", m8.respira - 0.2, { db: -13, vel: 0.8, que: "sale el aire caliente" });
pon("aire", f15.inicio + 0.05, { ancla: "empieza", db: -13, vel: 0.8, que: "la visera se aparta y la cámara se aleja" });
pon("aprieta", m8.naranja, { db: -13, que: "los gajos se abren" });
pon("golpe", m8.visera + 0.03, { db: -10, que: "la visera vuelve de golpe" });
pon("aire", f15.t("boton") - 0.1, { ancla: "empieza", db: -15, vel: 1.0, que: "cae el botón" });
pon("enganche", m8.cierra + 0.02, { db: -9, que: "el botón encaja" });
pon("aire", f16.inicio + 0.1, { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara sube al botón" });
pon("clic", m8.tapa + 0.05, { db: -11, que: "el botón brilla" });
pon("aire", f17.inicio, { ancla: "empieza", db: -13, vel: 0.6, que: "la cámara se aleja y la gorra gira" });

// sin huecos
pon("aire", f5.inicio, { ancla: "empieza", db: -16, vel: 0.5, que: "la visera viene hacia la cámara" });
pon("aire", m3.lanza + 1.1, { ancla: "empieza", db: -12, vel: 1.2, que: "la pelota se acerca" });
pon("aire", f7.inicio + 0.12, { ancla: "empieza", db: -15, vel: 0.7, que: "la copa sola" });
pon("aire", f7.t("arriba") + 0.3, { ancla: "empieza", db: -17, vel: 0.6, que: "la copa espera" });
pon("aire", f10.inicio + 0.05, { ancla: "empieza", db: -16, vel: 0.6, que: "la cámara baja a la punta" });
pon("clic", f10.t("cruzan"), { db: -15, que: "se cruzan las costuras" });
pon("late", v.frase(11).t("golpe"), { db: -12, que: "el botón brilla" });
pon("aire", f12.t("llevaban"), { ancla: "empieza", db: -16, vel: 0.5, que: "la gorra antigua gira" });
pon("aire", f14.t("tampoco") + 0.2, { ancla: "empieza", db: -16, vel: 0.6, que: "la gorra gira" });
pon("aire", f16.t("decoracion"), { ancla: "empieza", db: -17, vel: 0.5, que: "la cámara llega al botón" });

export default e;
