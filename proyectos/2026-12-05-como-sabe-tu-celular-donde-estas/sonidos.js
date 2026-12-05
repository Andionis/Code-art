// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { llegaHilo } from "./video/planos/01-hook.js";
import { golpes } from "./video/planos/03-escucha.js";
import { llegadas } from "./video/planos/04-cuatro.js";
import { llegan } from "./video/planos/08-relatividad.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// 1-2 el hook: la caída de la Tierra a la calle, la señal que se apaga, los hilos y el destello
pon("empujon", f(1).t("estas") + 0.2, { db: -7, que: "la caída desde la Tierra frena en la calle" });
pon("aire", 0.0, { ancla: "empieza", db: -10, vel: 1.1, que: "cayendo entre las nubes" });
pon("clic", f(1).t("aunque") - 0.05, { db: -13, que: "aparece la señal" });
pon("tic", f(1).t("no") + 0.1, { db: -16, que: "se apaga una barra" });
pon("tic", f(1).t("tengas") + 0.1, { db: -16, vel: 0.9, que: "se apaga otra barra" });
pon("pitido", f(1).t("datos") + 0.02, { db: -13, que: "SIN DATOS en rojo" });
[0, 1, 2, 3].forEach((i) => pon("aire", llegaHilo(i) + 0.05, { ancla: "empieza", db: -15, vel: 1.3, que: "baja un hilo de luz" }));
pon("late", f(2).t("einstein") + 0.05, { db: -9, que: "el punto destella" });
// 3 subimos: el contador de altura y los satélites
pon("sube", f(3).inicio + 0.1, { db: -10, que: "subimos desde la calle" });
pon("aire", f(3).t("kilometros"), { ancla: "empieza", db: -12, vel: 0.6, que: "atravesando las nubes" });
[0.25, 0.5, 0.75].forEach((u, i) => pon("tic", f(3).inicio + u * (f(3).t("unos") - f(3).inicio), { db: -17, vel: 1 + i * 0.05, que: "corre la altura" }));
pon("aire", f(3).t("unos") - 0.1, { ancla: "empieza", db: -13, vel: 0.5, que: "la cámara se aleja de la Tierra" });
pon("clic", f(3).t("satelites"), { db: -12, que: "aparecen los satélites" });
pon("aire", f(3).t("vueltas"), { ancla: "empieza", db: -16, vel: 0.6, que: "giran" });
pon("aire", f(3).t("tierra"), { ancla: "empieza", db: -15, vel: 0.5, que: "los satélites giran" });
pon("aire", f(4).inicio, { ancla: "empieza", db: -12, vel: 0.7, que: "la cámara vuela al satélite" });
// 4 el satélite, su reloj y sus ondas
pon("empujon", f(4).t("reloj") + 0.05, { db: -10, que: "la cámara llega al satélite" });
pon("clic", f(4).t("reloj") + 0.05, { db: -12, que: "aparece la hora" });
[0, 1, 2, 3].forEach((n) => pon("pitido", f(4).t("grita") - 0.05 + n * 0.32, { db: -17 - (n % 2), vel: 1.1, que: "una onda de la antena" }));
// 5 el celular escucha
pon("tic", golpes[0] + 0.12, { db: -16, que: "llega una onda" });
golpes.slice(1).filter((t) => t > f(5).inicio + 0.1).forEach((t, i) => pon("tic", t, { db: -16 - (i % 2), vel: 0.95 + (i % 3) * 0.05, que: "llega una onda" }));
pon("sube", f(5).inicio + 0.45, { db: -13, que: "la flecha sube" });
pon("golpe", f(5).t("contesta"), { db: -10, que: "la X roja" });
// 6-8 la señal tarda, la distancia, los cuatro
pon("aire", f(6).t("viaja"), { ancla: "empieza", db: -13, vel: 0.45, que: "la onda crece hacia la Tierra" });
[0.33, 0.66].forEach((u) => pon("tic", f(6).t("viaja") + u * (llegadas[0] - f(6).t("viaja")), { db: -17, que: "corre el cronómetro" }));
pon("late", llegadas[0], { db: -10, que: "la onda llega al punto" });
pon("tic", f(7).t("retraso"), { db: -15, que: "el cronómetro parado" });
pon("aire", f(7).t("calcula"), { ancla: "empieza", db: -15, vel: 0.7, que: "la línea va al punto" });
pon("clic", f(7).t("lejos"), { db: -12, que: "la distancia" });
pon("aire", f(7).t("cada") - 0.2, { ancla: "empieza", db: -14, vel: 0.8, que: "la cámara se aleja" });
llegadas.slice(1).forEach((t, i) => pon("late", t, { db: -11 + i, vel: 1 + i * 0.05, que: "llega otra onda" }));
pon("enganche", f(8).t("exactamente") + 0.15, { db: -10, que: "la mira se cierra" });
pon("late", f(8).t("estas") + 0.1, { db: -11, que: "el punto late" });
// 9-10 los relojes
pon("clic", f(9).t("hay"), { db: -14, que: "los dos relojes" });
pon("tic", f(9).t("alla"), { db: -15, que: "el reloj de arriba" });
pon("tic", f(9).t("tiempo"), { db: -16, que: "las agujas" });
pon("sube", f(9).t("rapido"), { db: -10, que: "la aguja de arriba acelera" });
pon("tic", f(10).t("relojes"), { db: -16, que: "las agujas" });
pon("pitido", f(10).t("treinta") + 0.05, { db: -12, que: "+0,000038 s" });
pon("tic", f(10).t("cada"), { db: -16, que: "las agujas" });
// 11 la ubicación se va
pon("aire", f(11).t("parece") + 0.2, { ancla: "empieza", db: -16, vel: 0.8, que: "la cifra se encoge" });
pon("golpe", f(11).t("sin") + 0.2, { db: -12, vel: 1.2, que: "cae el pin" });
pon("desliza", f(11).t("ubicacion"), { db: -12, que: "el punto se va por la ciudad" });
pon("aire", f(11).t("mas"), { ancla: "empieza", db: -13, vel: 0.5, que: "el mapa se aleja" });
[0.3, 0.6].forEach((u) => pon("tic", f(11).t("ubicacion") + u * (f(11).t("kilometros") - f(11).t("ubicacion")), { db: -17, que: "corren los km" }));
pon("clic", f(11).t("kilometros") + 0.3, { db: -12, que: "11 km" });
// 12 el ajuste
pon("clic", f(12).t("relojes"), { db: -15, que: "los relojes" });
pon("desliza", f(12).t("ajustados"), { db: -12, vel: 0.8, que: "la aguja de arriba frena" });
pon("enganche", f(12).t("lento") + 0.1, { db: -10, que: "las agujas se juntan" });
pon("late", f(12).t("proposito") + 0.05, { db: -12, que: "−0,000038 s en verde" });
// 13-14 el mapa, la relatividad y la subida final
pon("toque", f(13).t("abres") - 0.15, { db: -10, que: "toca el ícono del mapa" });
pon("aire", f(13).t("abres"), { ancla: "empieza", db: -14, vel: 1.2, que: "se abre el mapa" });
llegan.forEach((t, i) => pon("tic", t, { db: -15 - (i % 2), vel: 1 + i * 0.05, que: "llega un relojito" }));
pon("late", f(13).t("relatividad") + 0.15, { db: -8, que: "destello dorado" });
pon("sube", f(14).inicio + 0.1, { db: -10, que: "subimos" });
pon("aire", f(14).t("amigo"), { ancla: "empieza", db: -12, vel: 0.5, que: "atravesando las nubes hasta la Tierra" });
pon("clic", 56.5, { db: -15, que: "la Tierra entera" });

export default e;
