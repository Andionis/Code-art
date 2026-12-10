// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-ondas.js";
import { momentos as m3 } from "./video/planos/03-agua.js";
import { momentos as m4 } from "./video/planos/04-manos.js";
import { momentos as m5 } from "./video/planos/05-calor.js";
import { momentos as m6 } from "./video/planos/06-vidrio.js";
import { momentos as m7 } from "./video/planos/07-papa.js";
import { momentos as m8 } from "./video/planos/08-chocolate.js";
import { momentos as m10 } from "./video/planos/10-baile.js";
import { momentos as m11 } from "./video/planos/11-final.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// 1. el hook: el vuelo hasta la puerta, la llama que se apaga, las paredes frías y la sopa que hierve
pon("aire", 0.0, { ancla: "empieza", db: -9, vel: 1.0, que: "la cámara vuela hacia el microondas" });
pon("empujon", m1.cruza, { db: -8, que: "cruza la rejilla de la puerta" });
pon("aire", m1.cruza + 0.5, { ancla: "empieza", db: -16, vel: 0.5, que: "frena dentro" });
pon("clic", f(1).t("microondas") + 0.1, { db: -17, que: "el plato gira" });
pon("sube", m1.llama - 0.15, { db: -12, vel: 0.9, que: "se enciende la llama" });
pon("aire", m1.soplo - 0.15, { ancla: "empieza", db: -11, vel: 1.2, que: "el soplido apaga la llama" });
pon("cristal", f(2).t("no") + 0.1, { db: -16, vel: 0.9, que: "las paredes se ven frías" });
pon("aire", f(2).t("hace"), { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara baja hacia la sopa" });
[0, 0.18, 0.33, 0.5].forEach((d, i) => pon("aprieta", m1.hierve - 0.1 + d, { db: -14 + (i % 2), vel: 1.4 + 0.1 * i, que: "burbujas" }));

// 2. el magnetrón y las ondas que rebotan
pon("aire", f(3).inicio + 0.15, { ancla: "empieza", db: -15, vel: 0.6, que: "la carcasa se vuelve fantasma" });
pon("aire", f(3).t("tubo"), { ancla: "empieza", db: -14, vel: 0.7, que: "la cámara va al tubo" });
pon("metal", m2.enciende + 0.05, { db: -14, vel: 0.8, que: "se enciende el magnetrón" });
pon("sube", m2.dispara, { db: -12, vel: 1.2, que: "dispara las ondas" });
[0.5, 1.0, 1.5].forEach((d, i) => pon("sube", m2.dispara + d, { db: -17, vel: 1.3 + 0.1 * i, que: "más ondas" }));
pon("pitido", m2.radio, { db: -19, que: "los anillos de radio" });
pon("aire", f(4).t("rebotan") - 0.1, { ancla: "empieza", db: -13, vel: 0.7, que: "la cámara sube a verlo desde arriba" });
for (let t = f(4).t("rebotan") + 0.1, i = 0; t < m2.traga - 0.5; t += 0.42, i++) pon("pelota", t, { db: -19 + (i % 2) * 2, vel: 1.3 + 0.1 * (i % 3), que: "una onda rebota" });
pon("empujon", m2.traga, { db: -9, que: "la sopa se traga las ondas" });

// 3. dentro de la sopa: las cargas, la onda que las gira, la cifra, los choques; las manos; el calor
pon("empujon", f(5).inicio + 0.12, { db: -11, vel: 1.1, que: "la cámara entra en la sopa" });
pon("aire", f(5).t("agua"), { ancla: "empieza", db: -15, vel: 0.5, que: "avanza entre las moléculas" });
pon("aire", f(5).t("millones") - 0.1, { ancla: "empieza", db: -15, vel: 0.7, que: "llega a la molécula" });
pon("clic", f(5).t("moleculas") + 0.25, { db: -17, vel: 1.2, que: "la molécula, grande" });
pon("clic", m3.pos, { db: -13, que: "se enciende el lado +" });
pon("clic", m3.neg, { db: -13, vel: 0.85, que: "se enciende el lado −" });
pon("aire", m3.iman, { ancla: "empieza", db: -14, vel: 0.6, que: "todas se marcan; la cámara se aleja" });
pon("desliza", m3.jala, { db: -13, vel: 1.0, que: "giran a un lado" });
pon("desliza", m3.otro, { db: -13, vel: 0.9, que: "giran al otro" });
[0, 0.25, 0.45, 0.6, 0.72, 0.82].forEach((d, i) => pon("tic", f(6).t("mas") + d, { db: -17 + (i % 2), lp: 6000, que: "vibran cada vez más rápido" }));
pon("clic", m3.cifra, { db: -12, que: "la cifra" });
[0.5, 0.9, 1.3, 1.7].forEach((d, i) => pon("tic", m3.cifra + d, { db: -18 + (i % 2), lp: 6000, que: "siguen vibrando" }));
pon("aire", f(7).inicio - 0.5, { ancla: "empieza", db: -17, vel: 0.8, que: "las ondas se van" });
[0, 0.22, 0.4, 0.6, 0.85, 1.05, 1.3].forEach((d, i) => pon("golpe", m3.chocan - 0.1 + d, { db: -17 + (i % 2) * 2, vel: 1.4 + 0.1 * (i % 3), que: "chocan" }));
[0, 0.38, 0.77, 1.15, 1.54].forEach((d, i) => pon("desliza", m4.frota + 0.1 + d, { db: -15, vel: 1.4 + 0.08 * (i % 2), que: "se frotan las manos" }));
pon("empujon", f(8).inicio + 0.15, { db: -12, vel: 1.1, que: "vuelve a las moléculas al rojo" });
pon("estallido", m5.calor, { db: -12, lp: 1400, vel: 1.2, corta: f(8).fin + 0.02, que: "todo se enciende" });

// 4. el plato y el centro frío
pon("aire", f(9).inicio + 0.12, { ancla: "empieza", db: -15, vel: 0.6, que: "la sopa humea" });
pon("pitido", m6.termica, { db: -15, que: "la vista de calor" });
pon("clic", m6.termica + 0.5, { db: -17, que: "aparece la escala" });
pon("aire", f(9).t("tiene") - 0.35, { ancla: "empieza", db: -15, vel: 0.8, que: "las ondas cruzan el vidrio" });
pon("aire", f(9).t("tiene") + 0.3, { ancla: "empieza", db: -17, vel: 0.9, que: "otra onda" });
pon("madera", m7.corte, { db: -12, vel: 1.1, que: "se parte la papa" });
pon("clic", m7.frio + 0.1, { db: -15, vel: 0.8, que: "el centro frío late" });
[0, 0.45, 0.9, 1.35].forEach((d, i) => pon("aire", m7.entran - 0.3 + d, { ancla: "empieza", db: -17, vel: 1.3, que: "entran las ondas" }));
pon("clic", f(10).t("centimetros"), { db: -15, que: "la medida" });
pon("aire", m7.avanza, { ancla: "empieza", db: -13, vel: 0.4, que: "el calor avanza" });
pon("sube", f(10).t("adentro"), { db: -14, vel: 0.8, que: "el calor llega al centro" });

// 5. el chocolate, el baile y el cierre
pon("aire", f(11).inicio + 0.12, { ancla: "empieza", db: -16, vel: 0.7, que: "llegan las ondas al bolsillo" });
pon("aprieta", m8.derrite + 0.1, { db: -11, vel: 0.8, que: "el chocolate se ablanda" });
[0, 0.35, 0.7, 1.05].forEach((d, i) => pon("aprieta", m8.gotea + d, { db: -16 + (i % 2), vel: 1.3 + 0.1 * i, que: "chorrea" }));
pon("aire", m8.radar - 0.5, { ancla: "empieza", db: -11, vel: 0.6, que: "la cámara se aleja hasta el radar" });
pon("aire", f(12).inicio + 0.12, { ancla: "empieza", db: -15, vel: 0.6, que: "dentro del microondas" });
pon("aprieta", f(12).t("cocina") + 0.1, { db: -16, vel: 1.4, que: "burbujas" });
[0, 0.45, 0.9, 1.35].forEach((d, i) => pon("pelota", m10.baile + 0.1 + d, { db: -16 + (i % 2), vel: 1.1 + 0.1 * (i % 2), que: "bailan" }));
pon("empujon", m11.hierve + 0.05, { db: -9, que: "rompe a hervir" });
[0.25, 0.45, 0.6].forEach((d, i) => pon("aprieta", m11.hierve + d, { db: -14, vel: 1.5 + 0.1 * i, que: "burbujas" }));
pon("aire", m11.sale, { ancla: "empieza", db: -10, vel: 0.6, que: "la cámara sale por la puerta" });
[0, 0.3, 0.6].forEach((d) => pon("pitido", f(13).fin + 0.1 + d * 0.8, { db: -15, que: "el microondas termina: bip" }));

export default e;
