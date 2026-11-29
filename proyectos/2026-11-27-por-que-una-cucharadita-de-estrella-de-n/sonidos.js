// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { Ti, aterriza } from "./video/planos/01-hook.js";
import { Tcae, Tboom } from "./video/planos/02-estrella.js";
import { tapa, caidas } from "./video/planos/06-canicas.js";
import { entra as solDentro } from "./video/planos/07-sol.js";
import { Tlista } from "./video/planos/10-tierra.js";
import { Taprieta } from "./video/planos/11-final.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// 1 · el hook: la cucharita cae, el balancín da la vuelta, la montaña vuela; la cifra corre
pon("aire", 0.02, { ancla: "empieza", db: -10, vel: 1.2, que: "la cucharita cae" });
pon("empujon", Ti, { db: -7, que: "golpea el plato" });
pon("golpe-hondo", Ti + 0.01, { db: -8, que: "el balancín da la vuelta" });
pon("metal", Ti + 0.03, { db: -13, que: "el brazo de metal" });
pon("sube", Ti + 0.15, { db: -13, que: "la montaña sale volando" });
pon("roca", aterriza[0], { db: -10, vel: 0.8, que: "la montaña cae en su plato" });
pon("golpe", aterriza[1], { db: -16, que: "segundo bote" });
pon("late", f(1).t("estrella") + 0.1, { db: -16, que: "la cucharita late" });
pon("late", f(1).t("neutrones") + 0.1, { db: -16, que: "la cucharita late" });
pon("late", f(1).t("pesaria") + 0.1, { db: -17, que: "la cucharita late" });
pon("aprieta", f(1).t("mas") + 0.05, { db: -17, vel: 0.9, que: "el plato cruje bajo la cucharita" });
pon("roca", f(1).t("montana") + 0.12, { db: -17, vel: 1.2, que: "la montaña tiembla" });
pon("aire", f(2).inicio, { ancla: "empieza", db: -14, vel: 0.6, que: "la cámara entra hasta la cucharita" });
[0, 0.25, 0.5, 0.75].forEach((u, i) => pon("tic", f(2).t("mil") - 0.1 + u * (f(2).t("toneladas") - f(2).t("mil") + 0.2), { db: -16 + (i % 2), que: "corre la cifra" }));
pon("late", f(2).t("cucharadita") + 0.2, { db: -15, que: "la cucharita late de cerca" });
pon("late", f(2).t("toneladas") + 0.15, { db: -12, que: "la cucharita late fuerte" });

// 2 · la estrella gigante
pon("aire", f(3).inicio + 0.1, { ancla: "empieza", db: -13, vel: 0.5, que: "la cámara se aleja de la gigante" });
pon("aire", f(3).t("gigante"), { ancla: "empieza", db: -15, vel: 0.5, que: "la cámara sigue alejándose" });
pon("aire", f(3).t("sol") - 0.45, { ancla: "empieza", db: -15, vel: 1.1, que: "el Sol llega" });
pon("clic", f(3).t("sol") + 0.1, { db: -14, que: "el Sol se para a su lado" });
pon("sube", f(3).t("combustible"), { db: -16, reves: true, vel: 0.7, que: "la gigante se apaga" });
pon("late", f(4).t("centro") + 0.3, { db: -15, que: "se enciende el núcleo" });
pon("aprieta", f(4).t("aguanta"), { db: -14, vel: 0.8, que: "empieza a temblar" });
pon("cruje", f(4).t("peso"), { db: -15, que: "se encoge" });
pon("late", f(4).t("segundo"), { db: -15, que: "el núcleo late" });
pon("empujon", Tboom, { db: -7, que: "se desploma" });
pon("estallido", Tboom + 0.03, { db: -8, lp: 1400, corta: f(5).t("aplasta") - 0.05, que: "el fogonazo" });

// 3 · los átomos y el estadio
pon("aire", f(5).t("aplasta") + 0.12, { ancla: "empieza", db: -11, vel: 0.9, que: "la cámara vuela entre los átomos" });
pon("aire", f(5).t("mismo"), { ancla: "empieza", db: -14, vel: 0.7, que: "entre los átomos" });
pon("aprieta", f(5).t("hecho"), { db: -16, que: "los átomos se aprietan" });
pon("clic", f(5).t("atomos"), { db: -14, que: "frena delante de uno" });
pon("aire", f(6).inicio, { ancla: "empieza", db: -14, vel: 0.5, que: "la cámara entra en el átomo" });
pon("clic", f(6).t("vacio") + 0.08, { db: -12, que: "el anillo marca el núcleo" });
pon("aire", f(6).t("nucleo") - 0.1, { ancla: "empieza", db: -14, vel: 0.6, que: "la cámara baja al campo" });
pon("clic", f(6).t("hormiga") + 0.12, { db: -12, que: "el anillo marca la hormiga" });

// 4 · los neutrones y las canicas
pon("aire", f(7).inicio + 0.1, { ancla: "empieza", db: -15, vel: 0.6, que: "los átomos se aprietan" });
pon("aprieta", f(7).t("fuerte"), { db: -13, que: "se aprietan" });
pon("sube", f(7).t("mete"), { db: -14, reves: true, que: "los electrones caen" });
pon("aprieta", f(7).t("nucleo"), { db: -14, vel: 1.1, que: "entran en el núcleo" });
[0, 0.3, 0.6, 0.9].forEach((u, i) => pon("clic", f(7).t("todo") + u * (f(7).t("neutrones") + 0.35 - f(7).t("todo")), { db: -16 + (i % 2), vel: 1 + 0.05 * i, que: "un núcleo se vuelve neutrones" }));
pon("empujon", f(8).t("hueco") + 0.1, { db: -9, que: "los neutrones se juntan" });
pon("aprieta", f(8).t("pegados"), { db: -13, que: "se aprietan más" });
pon("aprieta", f(8).t("otros"), { db: -16, vel: 1.2, que: "se aprietan más" });
caidas.forEach((t, i) => i % 2 === 0 && pon("cristal", t, { db: -14 + (i % 4 ? 1 : 0), vel: 1 + 0.05 * i, que: "una canica cae dentro" }));
pon("metal", tapa + 0.2, { db: -10, que: "la tapa cierra" });

// 5 · el Sol, la ciudad, el azúcar y la Tierra
pon("aire", f(9).t("mas"), { ancla: "empieza", db: -13, vel: 0.5, que: "el Sol se aprieta" });
pon("empujon", solDentro, { db: -8, que: "el Sol entra en la bolita" });
pon("late", solDentro + 0.05, { db: -12, que: "la bolita destella" });
pon("aire", f(9).t("kilometros") + 0.1, { ancla: "empieza", db: -13, vel: 0.8, que: "la bola baja sobre la ciudad" });
pon("clic", f(9).t("kilometros") + 0.5, { db: -14, que: "la cota" });
[0, 0.2, 0.4].forEach((d, i) => pon("tic", f(9).t("ciudad") - 0.2 + d, { db: -17, vel: 1 + 0.1 * i, que: "se encienden las ventanas" }));
pon("aire", f(10).inicio + 0.15, { ancla: "empieza", db: -15, vel: 0.5, que: "el remolino de personitas" });
[0, 0.25, 0.5, 0.75].forEach((u, i) => pon("tic", f(10).t("humanidad") + u * (f(10).t("azucar") - f(10).t("humanidad")), { db: -16 + (i % 2), que: "corre la cifra" }));
pon("late", f(10).t("azucar") + 0.15, { db: -12, que: "el terrón destella" });
pon("aire", f(11).inicio + 0.1, { ancla: "empieza", db: -16, vel: 0.5, que: "la Tierra gira" });
pon("empujon", Tlista, { db: -7, que: "la Tierra se aprieta" });
pon("estallido", Tlista + 0.03, { db: -12, lp: 1400, corta: f(12).inicio - 0.05, que: "el fogonazo" });
pon("clic", f(11).t("trescientos"), { db: -14, que: "la cifra" });

// 6 · el remate y el cierre
pon("late", f(12).inicio + 0.3, { db: -15, que: "la cucharita late" });
pon("late", f(12).t("pesado") + 0.1, { db: -15, que: "la cucharita late" });
pon("aire", f(12).t("cucharadita") - 0.55, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara entra en la luz" });
pon("aprieta", f(12).t("nada"), { db: -12, que: "los neutrones apretados" });
pon("late", f(12).t("vacio") + 0.1, { db: -12, que: "late" });
pon("aire", f(13).inicio - 0.35, { ancla: "empieza", db: -13, vel: 0.8, que: "la cámara sale" });
pon("clic", f(13).inicio + 0.3, { db: -12, que: "sube el botón" });
pon("toque", Taprieta + 0.05, { db: -8, que: "el dedo aprieta" });
pon("clic", Taprieta + 0.1, { db: -12, que: "pasa a Siguiendo" });

export default e;
