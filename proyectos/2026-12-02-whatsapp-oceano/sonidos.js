// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-luz.js";
import { momentos as m3 } from "./video/planos/03-cable.js";
import { momentos as m4 } from "./video/planos/04-tierra.js";
import { momentos as m5 } from "./video/planos/05-roturas.js";
import { momentos as m6 } from "./video/planos/06-bucea.js";
import { momentos as m7 } from "./video/planos/07-llega.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f2 = v.frase(2), f4 = v.frase(4), f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8), f9 = v.frase(9), f10 = v.frase(10), f11 = v.frase(11);

// el hook: la persecución sobre el mar, el satélite, la zambullida
pon("aire", 0, { ancla: "empieza", db: -10, vel: 1.1, que: "la burbuja corre sobre las olas" });
pon("aviso", m1.whatsapp, { db: -14, que: "WhatsApp" });
pon("aire", m1.oceano - 0.2, { ancla: "empieza", db: -13, vel: 0.6, que: "la cámara sube y ve el mar" });
pon("aire", v.t("segundo") - 0.3, { ancla: "empieza", db: -15, vel: 0.7, que: "la burbuja se aleja" });
pon("aire", f2.t("cielo") - 0.3, { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara mira al cielo" });
pon("clic", m1.satelite, { db: -13, que: "el satélite" });
pon("aire", f2.t("va", 2), { ancla: "empieza", db: -12, vel: 0.7, que: "la cámara baja hacia la burbuja" });
pon("golpe", m1.zambullida, { db: -10, que: "la burbuja se clava en el agua" });
pon("empujon", m1.zambullida + 0.55, { db: -9, que: "la cámara se hunde" });
// la luz
pon("sube", f2.fin + 0.6, { db: -15, que: "burbujitas" });
pon("cristal", m2.convierte + 0.15, { db: -11, que: "la burbuja se deshace" });
[0, 0.18, 0.36].forEach((d, i) => pon("tic", m2.pulsos + d, { db: -16, vel: 1 + i * 0.1, que: "los pulsos" }));
pon("sube", m2.luz, { db: -12, que: "brillan" });
pon("empujon", m2.dentro, { db: -8, que: "la cámara entra en la luz" });
// el hilo, el pelo, el cable, la manguera, el fondo
pon("aire", f4.inicio + 0.15, { ancla: "empieza", db: -15, vel: 0.6, que: "la luz por el hilo" });
for (let t = f4.inicio + 0.9; t < m3.pelo - 0.6; t += 0.7) pon("tic", t, { db: -18, vel: 1.2, que: "pulsos por el hilo" });
pon("desliza", m3.pelo - 0.1, { db: -13, que: "llega el pelo" });
pon("aire", f5.inicio + 0.1, { ancla: "empieza", db: -12, vel: 0.5, que: "la cámara se aleja" });
pon("metal", m3.cierra + 0.1, { db: -12, que: "se cierra la primera capa" });
[0.3, 0.46, 0.62].forEach((d, i) => pon("enganche", m3.cierra + d, { db: -14, vel: 1 - i * 0.08, que: "se cierran las capas" }));
pon("golpe", m3.manguera + 0.15, { db: -13, vel: 1.2, que: "llega la manguera" });
pon("aire", f5.t("tirado"), { ancla: "empieza", db: -13, vel: 0.5, que: "la cámara se aleja al fondo" });
pon("tierra", m3.fondo + 0.1, { db: -15, que: "el fondo" });
// la Tierra
pon("aire", f6.inicio + 0.12, { ancla: "empieza", db: -14, vel: 0.6, que: "la Tierra" });
pon("clic", f6.inicio + 0.45, { db: -13, que: "600 cables" });
[0.75, 1.05, 1.35, 1.65].forEach((d) => pon("tic", f6.inicio + d, { db: -17, que: "se encienden los cables" }));
pon("aire", f6.t("juntos") + 0.25, { ancla: "empieza", db: -14, vel: 0.4, que: "la espiral se enrolla" });
[0.25, 0.5, 0.75].forEach((u) => pon("tic", f6.t("juntos") + 0.3 + u * (f6.t("tierra") - f6.t("juntos") - 0.2), { db: -17, que: "la cuenta" }));
pon("clic", f6.t("tierra") + 0.12, { db: -12, que: "×30" });
pon("aire", f7.inicio + 0.3, { ancla: "empieza", db: -16, vel: 0.5, que: "la luz corre por los cables" });
pon("clic", f7.inicio + 0.7, { db: -16, vel: 1.2, que: "el satélite" });
pon("sube", f7.t("continentes"), { db: -15, que: "la luz corre" });
pon("clic", m4.noventa, { db: -11, que: "99 %" });
pon("golpe", m4.noventa + 0.02, { db: -15, que: "99 %" });
pon("aire", f8.inicio + 0.1, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara baja al Atlántico" });
pon("empujon", m4.cruza + 0.3, { db: -9, que: "el pulso cruza" });
for (let n = 1; n < 6; n++) { const t0 = m4.cruza + n * 0.5; if (t0 > v.frase(9).inicio - 0.75) break; pon("aire", t0, { ancla: "empieza", db: -17, vel: 1.5, que: "otro pulso" }); }
pon("clic", m4.decima, { db: -11, que: "0,05 s" });
// el fondo: el tiburón, el ancla, la red
pon("aire", f9.inicio + 0.15, { ancla: "empieza", db: -16, vel: 0.5, que: "el fondo" });
pon("aire", m5.tiburon - 0.5, { ancla: "empieza", db: -12, vel: 0.45, que: "pasa el tiburón" });
pon("desliza", f9.t("mayoria") + 0.2, { db: -14, vel: 0.8, que: "la cadena del ancla baja" });
pon("golpe-hondo", m5.clava, { db: -8, que: "el ancla se clava" });
pon("cruje", m5.parte - 0.15, { db: -11, que: "el ancla arrastra el cable" });
pon("estallido", m5.parte, { db: -12, lp: 1400, que: "el cable se parte" });
pon("aire", m5.red - 0.25, { ancla: "empieza", db: -12, vel: 0.6, que: "la red barre el fondo" });
pon("tierra", m5.red + 0.5, { db: -16, que: "la red levanta arena" });
// bucea
pon("aire", f10.inicio + 0.1, { ancla: "empieza", db: -14, vel: 0.6, que: "la burbuja nada" });
pon("aire", f10.t("vuela"), { ancla: "empieza", db: -16, vel: 1.3, que: "no vuela" });
pon("empujon", m6.bucea + 0.2, { db: -10, que: "se zambulle" });
pon("sube", m6.sube + 0.15, { db: -11, que: "sube disparada" });
// llega
pon("aire", f11.inicio + 0.12, { ancla: "empieza", db: -13, vel: 1.1, que: "la burbuja baja al chat" });
pon("aviso", m7.llega, { db: -9, que: "llega el mensaje" });
pon("clic", m7.leido + 0.05, { db: -11, que: "doble check azul" });
pon("aire", m7.leido + 0.6, { ancla: "empieza", db: -18, vel: 0.4, que: "la cámara se acerca" });

export default e;
