// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m4 } from "./video/planos/04-harvard.js";
import { momentos as m5 } from "./video/planos/05-tren.js";
import { sellos } from "./video/planos/06-prohibido.js";
import { momentos as m7 } from "./video/planos/07-bar.js";
import { momentos as m8 } from "./video/planos/08-sobornos.js";
import { disparos, momentos as m9 } from "./video/planos/09-torrio.js";
import { faros, momentos as m10 } from "./video/planos/10-jefe.js";
import { momentos as m11 } from "./video/planos/11-hawthorne.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// 1 · el hook: la carrera por la calle, el relámpago, el faro
pon("empujon", 0.05, { ancla: "empieza", db: -9, vel: 0.8, que: "la cámara corre por la calle" });
pon("aire", 1.3, { db: -13, vel: 0.9, que: "pasa un auto" });
pon("aire", 2.5, { db: -12, vel: 0.8, que: "pasa otro auto" });
pon("empujon", f(1).t("criminal") + 0.3, { db: -10, vel: 0.7, que: "la cámara frena ante él" });
pon("canon", m1.rayo, { db: -8, vel: 0.9, que: "el trueno del relámpago" });
pon("aire", f(1).t("estados"), { db: -15, vel: 0.6, que: "la cámara se acerca" });
pon("aire", m1.faro, { db: -12, vel: 0.7, que: "un faro le cruza la cara" });
pon("clic", f(2).t("capone") + 0.08, { db: -13, que: "brillan las cicatrices" });
// 2 · Brooklyn
pon("aire", f(3).t("1899") - 0.4, { db: -14, vel: 0.6, que: "la cámara baja por la fachada" });
pon("madera", f(3).t("1899") + 0.25, { db: -15, vel: 1.2, que: "el cochecito se para" });
pon("tierra", f(3).t("inmigrantes"), { db: -17, vel: 1.3, que: "pasos de la gente" });
pon("tierra", f(3).t("italianos") + 0.2, { db: -18, vel: 1.4, que: "pasos" });
// 3 · el aula y el callejón
pon("aire", f(4).t("dejo") + 0.05, { db: -13, vel: 1.1, que: "se llevan la gorra" });
pon("madera", f(4).t("dejo") + 0.45, { db: -13, que: "la silla se echa atrás" });
pon("papel", f(4).t("sexto"), { db: -16, vel: 1.2, que: "la tiza en la pizarra" });
pon("aire", f(4).t("crecio"), { db: -12, vel: 0.6, que: "la cámara entra por la ventana" });
pon("pelota", f(4).t("pandillas") + 0.05, { db: -15, vel: 1.6, lp: 5000, que: "los dados" });
pon("pelota", f(4).t("pandillas") + 1.9, { db: -16, vel: 1.7, lp: 5000, que: "los dados otra vez" });
pon("aire", f(5).t("johnny") - 0.3, { db: -12, vel: 0.7, que: "llega la sombra de Torrio" });
pon("tierra", f(5).t("johnny") + 0.4, { db: -15, vel: 1.1, que: "Torrio se para" });
pon("papel", f(5).t("mentor") - 0.1, { db: -14, vel: 1.3, que: "el sobre pasa de mano" });
// 4 · el Harvard Inn
pon("clic", m4.neon, { db: -12, vel: 0.8, que: "se enciende el neón" });
pon("aire", f(6).t("1917") + 0.6, { db: -14, vel: 0.6, que: "la cámara se acerca a la puerta" });
pon("aire", f(6).t("capone") + 0.15, { db: -15, vel: 0.8, que: "dentro" });
pon("aire", f(6).t("ofensivo"), { db: -15, vel: 1.0, que: "él se inclina" });
pon("aire", f(6).t("mujer"), { db: -15, vel: 1.1, que: "ella se aparta" });
pon("tierra", f(6).t("island"), { db: -17, vel: 1.0, que: "una silla" });
pon("empujon", f(7).t("hermano") + 0.2, { db: -12, vel: 0.9, que: "se levanta el hermano" });
pon("desliza", m4.navaja - 0.1, { db: -9, vel: 1.3, que: "la navaja" });
pon("aire", f(7).t("asi"), { db: -13, vel: 0.7, que: "la cámara va al espejo" });
pon("cristal", m4.cicatriz + 0.05, { db: -12, que: "las cicatrices en el espejo" });
// 5 · el tren y el periódico
pon("aire", m5.silbato, { db: -11, vel: 0.5, que: "el tren pasa" });
pon("tic", f(8).t("chicago"), { db: -16, lp: 3000, que: "traqueteo" });
pon("tic", f(8).t("1920") + 0.2, { db: -16, lp: 3000, que: "traqueteo" });
pon("aire", f(8).t("invito"), { db: -14, vel: 0.6, que: "el tren" });
pon("tic", f(9).t("momento"), { db: -16, lp: 3000, que: "traqueteo" });
pon("aire", m5.periodico, { db: -11, vel: 1.1, que: "el periódico gira" });
pon("papel", m5.golpe, { db: -8, que: "el periódico se para" });
// 6 · prohibido
for (const s of sellos) pon("golpe", s, { db: -9, vel: 1.1, que: "el sello PROHIBIDO" });
pon("aire", f(10).t("vender") - 0.3, { db: -15, vel: 1.2, que: "entra la barra" });
pon("aire", f(10).t("transportar") - 0.3, { db: -15, vel: 1.2, que: "entra el camión" });
pon("golpe-hondo", f(10).t("pais"), { db: -11, que: "todo se pone rojo" });
// 7 · el bar
pon("madera", m7.toc, { db: -9, que: "llaman a la puerta" });
pon("madera", m7.toc + 0.22, { db: -10, vel: 1.05, que: "otro golpe" });
pon("enganche", m7.mirilla, { db: -11, que: "se abre la mirilla" });
pon("aire", m7.puerta, { db: -11, vel: 0.6, que: "se abre la puerta" });
pon("tierra", m7.barriles + 0.3, { db: -12, vel: 0.8, que: "ruedan los barriles" });
pon("madera", m7.barriles + 0.9, { db: -15, vel: 0.9, que: "barriles" });
// 8 · los sobornos
pon("papel", m8.sobre1 + 0.1, { db: -12, vel: 1.2, que: "el sobre al policía" });
pon("cuadro", m8.sobre2 + 0.2, { db: -11, que: "el mazo del juez" });
pon("papel", f(12).t("elecciones"), { db: -14, vel: 1.4, que: "las papeletas" });
pon("madera", m8.golpe, { db: -8, vel: 0.8, que: "la tapa de la urna se cierra" });
// 9 · Torrio
pon("aire", f(13).t("1925") + 0.3, { db: -16, vel: 0.5, que: "el viento de la nieve" });
pon("enganche", f(13).t("torrio"), { db: -14, que: "baja la ventanilla" });
for (const d of disparos) pon("estallido", d, { db: -9, vel: 1.6, lp: 3000, que: "un disparo" });
pon("tierra", m9.cae, { db: -11, que: "Torrio cae en la nieve" });
pon("aire", m9.motor, { db: -11, vel: 0.6, que: "el auto se va" });
pon("tierra", f(13).t("retirarse") + 0.2, { db: -17, vel: 1.2, que: "pasos en la nieve" });
// 10 · el jefe
pon("aire", f(14).t("control"), { db: -15, vel: 0.5, que: "humo / la cámara" });
pon("cuadro", m10.sillon + 0.3, { db: -11, vel: 0.9, que: "el sillón se da la vuelta" });
pon("aire", f(14).t("apenas"), { db: -14, vel: 0.6, que: "la cámara se acerca" });
pon("clic", f(14).t("26"), { db: -14, que: "el brillo de la cicatriz" });
faros.forEach((t, i) => pon("clic", t + 0.05, { db: -13 - i, vel: 0.9 + i * 0.05, que: "se encienden unos faros" }));
pon("aire", f(15).t("gobernar"), { db: -15, vel: 0.5, que: "la cámara se aleja" });
// 11 · el hotel Hawthorne
pon("cristal", f(16).t("comia"), { db: -17, vel: 1.2, que: "los cubiertos" });
pon("aire", f(16).t("hawthorne"), { db: -15, vel: 0.6, que: "la cámara" });
pon("empujon", m11.motores, { ancla: "empieza", db: -10, vel: 0.6, que: "llegan los autos" });
m11.frenos.forEach((t, i) => pon("desliza", t, { db: -11 - i, vel: 0.7, que: "un auto frena" }));
pon("aire", f(17).inicio, { db: -12, vel: 0.5, que: "la cámara va a la ventanilla" });
pon("enganche", m11.ventanilla + 0.4, { db: -12, vel: 0.8, que: "la ventanilla baja" });
pon("aire", f(17).t("pelicula"), { db: -14, vel: 0.5, que: "la oscuridad" });
pon("empujon", f(18).t("lograron"), { db: -11, vel: 0.7, que: "la oscuridad lo llena" });
pon("estallido", m11.fogonazo, { db: -7, vel: 1.2, que: "el fogonazo" });
pon("golpe-hondo", f(18).t("segunda") - 0.15, { db: -9, que: "PARTE 2" });
pon("aire", f(18).t("sigueme"), { db: -16, vel: 0.5, que: "el final" });

// rellenos suaves, en lo que se mueve
pon("aire", f(3).t("barrio") - 0.3, { db: -17, vel: 0.5, que: "la ropa tendida ondea" });
pon("aire", f(4).t("catorce"), { db: -17, vel: 0.5, que: "la cámara se acerca a la ventana" });
pon("aire", f(5).t("primeros"), { db: -17, vel: 0.5, que: "la cámara se acerca al callejón" });
pon("tierra", f(5).t("hombre") - 0.2, { db: -17, vel: 1.2, que: "un paso de Torrio" });
pon("aire", f(5).t("terminaria") + 0.3, { db: -17, vel: 0.5, que: "la cámara se aleja" });
pon("aire", f(6).t("segun"), { db: -17, vel: 0.5, que: "la noria gira" });
pon("tic", f(6).t("conocidos"), { db: -18, lp: 4000, que: "zumbido del neón" });
pon("aire", f(9).t("enero") + 0.6, { db: -15, vel: 1.2, que: "el periódico sigue girando" });
pon("aire", f(16).t("cicero") + 0.3, { db: -17, vel: 0.5, que: "la cámara se acerca" });
export default e;
