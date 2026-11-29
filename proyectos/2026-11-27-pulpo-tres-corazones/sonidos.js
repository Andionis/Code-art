// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-mar.js";
import { momentos as m2 } from "./video/planos/02-sangre.js";
import { momentos as m3 } from "./video/planos/03-branquias.js";
import { momentos as m4 } from "./video/planos/04-manguera.js";
import { momentos as m5 } from "./video/planos/05-corazones.js";
import { momentos as m6 } from "./video/planos/06-camina.js";
import { momentos as m7 } from "./video/planos/07-final.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
// los latidos de mundo.js (latido): el pico llega a 0,12 de cada vuelta
const latidos = (bpm, desfase, a, b) => {
  const r = [];
  for (let k = 0; k < 200; k++) { const t = ((k - desfase + 0.12) * 60) / bpm; if (t >= a && t <= b) r.push(t); }
  return r;
};

// 1. el hook: la bajada, los corazones, el que se para, el pulpo que sale disparado
pon("aire", 0.0, { ancla: "empieza", db: -9, vel: 1.1, que: "la cámara baja por el agua" });
pon("sube", 0.25, { db: -15, que: "las burbujas suben" });
pon("empujon", m1.llega + 0.25, { db: -9, que: "la cámara llega al pulpo" });
pon("clic", m1.tres + 0.05, { db: -12, que: "el pulpo se vuelve transparente" });
for (const t of latidos(80, 0, m1.tres + 0.1, m1.detiene - 0.1)) pon("late", t, { db: -11, vel: 0.85, que: "late el corazón grande" });
pon("golpe", m1.detiene + 0.25, { db: -12, vel: 0.7, que: "el corazón grande se para" });
pon("empujon", m1.nada + 0.1, { db: -8, que: "el pulpo sale disparado" });
pon("sube", m1.nada + 0.3, { db: -13, que: "las burbujas del chorro" });

// 2. la gota de sangre, la moneda y el clavo
pon("aire", v.frase(3).inicio + 0.1, { ancla: "empieza", db: -13, vel: 0.8, que: "la gota cae" });
pon("aprieta", m2.posa, { db: -10, que: "la gota se posa y tiembla" });
pon("sube", m2.azul, { db: -13, que: "el azul llena la gota" });
pon("aire", m2.cobre - 0.5, { ancla: "empieza", db: -16, vel: 1.2, que: "la moneda entra girando" });
pon("enganche", m2.cobre, { db: -12, que: "la moneda se para" });
pon("metal", m2.hierro, { db: -12, vel: 1.1, que: "cae el clavo" });

// 3. las branquias, el oxígeno, la sangre que pierde fuerza; la manguera
pon("aire", v.frase(4).inicio + 0.1, { ancla: "empieza", db: -16, vel: 0.6, que: "dentro del pulpo" });
[0, 0.8, 1.6].forEach((d, i) => pon("sube", m3.oxigeno + d, { db: -16 + (i % 2), vel: 1.1 + 0.1 * i, que: "entra el oxígeno" }));
pon("aire", m3.branquias - 0.4, { ancla: "empieza", db: -16, vel: 0.7, que: "la cámara se acerca" });
pon("clic", m3.branquias + 0.1, { db: -13, que: "las branquias se encienden" });
pon("aire", m3.branquias + 0.7, { ancla: "empieza", db: -16, vel: 0.5, que: "el agua por las branquias" });
pon("sube", m3.fuerza, { db: -13, reves: true, vel: 0.8, que: "la sangre pierde fuerza" });
pon("aire", v.t("como") + 0.12, { ancla: "empieza", db: -13, vel: 0.6, que: "el chorro de la manguera" });
pon("aire", v.t("como") + 0.9, { ancla: "empieza", db: -15, vel: 0.6, que: "el chorro sigue" });
pon("aprieta", m4.pisa, { db: -9, que: "el zapato pisa la manguera" });
pon("golpe", m4.pisa, { db: -13, que: "el pisotón" });

// 4. los corazones pequeños, el grande, la sangre por los brazos; nadar y el corazón que se para
pon("aire", v.frase(6).inicio + 0.1, { ancla: "empieza", db: -17, vel: 0.5, que: "la sangre lenta" });
pon("clic", m5.propio + 0.1, { db: -11, que: "nacen los corazones pequeños" });
latidos(100, 0.4, m5.propio + 0.2, m5.tercero - 0.3).filter((_, i) => i % 2 === 0).forEach((t) => pon("late", t, { db: -14, vel: 1.2, que: "laten los corazones pequeños" }));
pon("sube", m5.empuja, { db: -13, que: "la sangre vuelve a correr" });
pon("aire", m5.tercero, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara se aleja" });
latidos(80, 0, m5.tercero + 0.8, m5.nada - 0.2).filter((_, i) => i % 2 === 0).forEach((t) => pon("late", t, { db: -11, vel: 0.85, que: "late el corazón grande" }));
pon("sube", v.frase(7).t("manda"), { db: -14, que: "la sangre baja por los brazos" });
pon("clic", m5.cuerpo + 0.1, { db: -12, que: "el pulpo brilla" });
pon("empujon", m5.nada + 0.1, { db: -8, que: "el pulpo sale nadando" });
pon("sube", m5.nada + 0.35, { db: -14, que: "sube" });
pon("aire", m5.nada + 1.0, { ancla: "empieza", db: -17, vel: 0.5, que: "nada hacia arriba" });
pon("golpe", m5.latir + 0.25, { db: -11, vel: 0.7, que: "el corazón grande se para" });

// 5. baja cansado, se posa y camina
pon("aire", v.frase(9).inicio + 0.1, { ancla: "empieza", db: -14, vel: 0.5, que: "el pulpo baja" });
pon("tierra", m6.posa, { db: -10, que: "se posa en la arena" });
[0, 0.4, 0.8, 1.2].forEach((d, i) => pon("tierra", m6.camina + d, { db: -18 + (i % 2), vel: 1.3 + 0.05 * i, que: "camina" }));

// 6. el remate y el cierre
pon("aire", v.frase(10).inicio + 0.1, { ancla: "empieza", db: -16, vel: 0.5, que: "el pulpo transparente" });
pon("late", m7.corazones + 0.15, { db: -9, vel: 0.85, que: "los tres corazones laten a la vez" });
pon("golpe", m7.apaga + 0.2, { db: -11, vel: 0.6, que: "se apagan los tres" });
pon("aire", m7.apaga + 0.6, { ancla: "empieza", db: -15, vel: 0.5, que: "la cámara se acerca a la sangre parada" });
pon("clic", v.frase(10).t("parte"), { db: -16, que: "ninguna parte" });
pon("sube", m7.enciende + 0.1, { db: -11, que: "se encienden y la sangre corre" });
pon("late", m7.enciende + 0.3, { db: -11, vel: 0.85, que: "late" });
pon("clic", v.frase(11).t("amigo") + 0.2, { db: -13, que: "la sangre llega a las puntas" });
pon("late", v.frase(11).t("amigo") + 0.9, { db: -13, vel: 0.85, que: "late" });
pon("clic", m7.boton + 0.1, { db: -10, que: "entra el botón" });
pon("toque", m7.aprieta, { db: -9, que: "se aprieta el botón" });
pon("aire", v.frase(11).t("mas") + 0.1, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara sube" });
pon("sube", v.frase(11).t("mas") + 0.7, { db: -15, que: "las burbujas" });

export default e;
