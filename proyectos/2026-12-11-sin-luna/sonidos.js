// Los efectos: cada uno en lo que se mueve, con los momentos que exporta cada plano.
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-mar.js";
import { momentos as m2 } from "./video/planos/02-costa.js";
import { momentos as m3 } from "./video/planos/03-arrecife.js";
import { momentos as m4 } from "./video/planos/04-espacio.js";
import { momentos as m5 } from "./video/planos/05-espejo.js";
import { momentos as m6 } from "./video/planos/06-una.js";
import { momentos as m7 } from "./video/planos/07-eclipse.js";
import { momentos as m8 } from "./video/planos/08-final.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// el hook
pon("aire", 0, { ancla: "empieza", db: -10, vel: 0.7, que: "la cámara se aleja de la Luna" });
pon("clic", m1.llega + 0.1, { db: -15, que: "la Luna se para sobre el mar" });
pon("estallido", m1.apaga + 0.55, { reves: true, db: -10, que: "la Luna se apaga y se va" });
pon("aire", m1.apaga + 1.4, { ancla: "empieza", db: -16, vel: 0.5, que: "sale la Vía Láctea" });
pon("aire", m1.baja, { ancla: "empieza", db: -13, vel: 0.6, que: "la cámara baja al mar" });
// la costa
pon("aire", m2.sube + 0.12, { ancla: "empieza", db: -13, vel: 0.55, que: "el agua sube por la arena" });
pon("clic", m2.alta + 0.05, { db: -14, que: "marca con Luna" });
pon("aire", m2.alta + 1.0, { ancla: "empieza", db: -15, vel: 0.6, que: "el agua baja" });
pon("sube", m2.sol, { db: -13, que: "sale el Sol" });
pon("clic", m2.mitad, { db: -13, que: "marca sin Luna" });
pon("aire", m2.mitad + 0.9, { ancla: "empieza", db: -14, vel: 0.8, que: "la cámara se acerca a las rocas" });
pon("tic", m2.cangrejo - 0.3, { db: -16, lp: 6000 }); pon("tic", m2.cangrejo - 0.15, { db: -16, lp: 6000 }); pon("tic", m2.cangrejo, { db: -15, lp: 6000, que: "el cangrejo llega" });
pon("clic", m2.caracoles, { db: -16, que: "asoman los caracoles" });
pon("clic", m2.caracoles + 0.15, { db: -17 }); pon("clic", m2.caracoles + 0.3, { db: -17 });
pon("aire", m2.ave - 1.1, { ancla: "empieza", db: -14, vel: 0.9, que: "llega el ave" });
pon("tierra", m2.ave, { db: -15, que: "el ave se posa" });
// el arrecife
pon("aire", v.frase(5).inicio + 0.15, { ancla: "empieza", db: -16, vel: 0.5, que: "bajo el agua" });
pon("sube", m3.sueltan + 0.1, { db: -10, que: "los corales sueltan los huevos" });
pon("sube", m3.sueltan + 1.2, { db: -15, vel: 0.8 });
pon("clic", m3.luna, { db: -14, que: "brilla la Luna" });
pon("estallido", m3.apaga + 0.7, { reves: true, db: -14, que: "se apaga la luz" });
pon("aire", m3.sueltan - 1.2, { ancla: "empieza", db: -17, vel: 0.7, que: "pasan los peces" });
// el espacio
pon("aire", v.frase(6).t("veria"), { ancla: "empieza", db: -16, vel: 0.6 });
pon("aire", v.frase(6).t("trompo") - 0.5, { ancla: "empieza", db: -14, vel: 0.6, que: "gira como un trompo" });
pon("tic", v.frase(7).t("estaciones") + 0.5, { db: -17, lp: 6000 }); pon("tic", v.frase(7).t("estaciones") + 1.4, { db: -17, lp: 6000 });
pon("aire", v.frase(8).inicio - 0.1, { ancla: "empieza", db: -14, vel: 0.7, que: "la Luna empieza a irse" });
pon("clic", v.frase(10).t("imaginarlo"), { db: -16 });
pon("aire", v.frase(6).inicio + 0.1, { ancla: "empieza", db: -14, vel: 0.6, que: "la Tierra gira" });
pon("late", m4.luna + 0.15, { db: -12, que: "brilla la Luna" });
pon("clic", m4.eje, { db: -12, que: "el eje" });
pon("aire", m4.eje + 1.2, { ancla: "empieza", db: -16, vel: 0.5 });
pon("clic", v.frase(7).t("inclinacion"), { db: -13, que: "el ángulo" });
pon("aire", v.frase(7).t("estaciones") - 0.4, { ancla: "empieza", db: -15, vel: 0.5, que: "los hielos crecen y menguan" });
pon("empujon", m4.sale + 0.9, { db: -10, que: "la Luna sale disparada" });
pon("aire", m4.bambolea - 0.4, { ancla: "empieza", db: -12, vel: 0.6, que: "el eje cabecea" });
pon("aire", m4.bambolea + 1.2, { ancla: "empieza", db: -12, vel: 0.6 });
pon("aire", m4.bambolea + 2.4, { ancla: "empieza", db: -13, vel: 0.6 });
pon("estallido", m4.atras + 0.5, { reves: true, db: -10, que: "vuelve atrás" });
pon("aire", m4.choque - 1.6, { ancla: "empieza", db: -13, vel: 0.7, que: "llega el planeta" });
pon("estallido", m4.choque, { db: -6, lp: 1400, que: "el choque" });
pon("roca", m4.choque + 0.35, { db: -12, vel: 0.9 });
pon("roca", m4.choque + 0.7, { db: -14, vel: 1.1 });
pon("empujon", m4.junta + 0.2, { db: -11, que: "se junta la Luna" });
pon("aire", v.frase(10).inicio + 0.4, { ancla: "empieza", db: -16, vel: 0.5 });
pon("aire", m4.yendo - 0.8, { ancla: "empieza", db: -13, vel: 0.5, que: "la Luna se aleja" });
// el espejo
pon("aire", v.frase(11).inicio + 0.12, { ancla: "empieza", db: -17, vel: 0.5 });
pon("clic", m5.apolo + 0.05, { db: -13, que: "Apolo 11" });
pon("pitido", m5.laser, { db: -14, que: "el láser" });
pon("cristal", m5.golpe, { db: -11, que: "da en los espejos" });
pon("clic", m5.cifra, { db: -12, que: "3,8 cm" });
// la uña
for (let i = 0; i < 4; i++) pon("tic", m6.marca - 0.9 + i * 0.22, { db: -16, que: i ? undefined : "la uña crece" });
pon("clic", m6.marca, { db: -12, que: "la marca de 3,8 cm" });
// el eclipse
for (let i = 0; i < 4; i++) pon("tic", m7.cuenta + 0.1 + i * 0.3, { db: -15, que: i ? undefined : "la cifra corre" });
pon("aire", m7.encoge, { ancla: "empieza", db: -12, vel: 0.6, que: "la Luna se encoge" });
pon("clic", m7.anillo + 0.1, { db: -12, que: "el anillo" });
pon("aire", m7.anillo + 1.2, { ancla: "empieza", db: -17, vel: 0.5 });
// el final
pon("aire", v.frase(13).t("mirala") - 0.1, { ancla: "empieza", db: -14, vel: 0.5, que: "sube hacia la Luna" });
pon("late", m8.late, { db: -11, que: "la Luna late" });
pon("aire", v.frase(14).inicio, { ancla: "empieza", db: -12, vel: 0.5, que: "se acerca a la Luna" });
pon("estallido", m8.apaga + 0.55, { reves: true, db: -10, que: "la Luna se apaga otra vez" });

// huecos
pon("aire", v.frase(9).t("teoria") - 0.3, { ancla: "empieza", db: -15, vel: 0.6, que: "la Tierra joven gira" });
pon("aire", v.frase(12).t("eclipses"), { ancla: "empieza", db: -17, vel: 0.5, que: "el anillo brilla" });
pon("aire", v.frase(14).t("humanidad"), { ancla: "empieza", db: -14, vel: 0.5, que: "sigue acercándose" });

export default e;
