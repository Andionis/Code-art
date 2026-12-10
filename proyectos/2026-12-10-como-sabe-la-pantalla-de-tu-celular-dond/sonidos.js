// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-celular.js";
import { momentos as m2 } from "./video/planos/02-cuerpo.js";
import { momentos as m3 } from "./video/planos/03-roba.js";
import { momentos as m4 } from "./video/planos/04-guante.js";
import { momentos as m5 } from "./video/planos/05-corea.js";
import { momentos as m6 } from "./video/planos/06-remate.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f2 = v.frase(2), f3 = v.frase(3), f4 = v.frase(4), f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8), f9 = v.frase(9), f10 = v.frase(10);

// el hook: el celular llega volando, el dedo toca, el vidrio y la red
pon("aire", 0.0, { ancla: "empieza", db: -9, vel: 1.1, que: "el celular llega volando" });
pon("empujon", 1.2, { db: -11, que: "el celular frena delante" });
pon("aire", 1.4, { ancla: "empieza", db: -16, vel: 0.6, que: "el dedo baja" });
pon("toque", m1.toca, { db: -7, que: "el dedo toca la pantalla" });
pon("cristal", f2.t("vidrio") + 0.15, { db: -14, que: "la pantalla se vuelve vidrio" });
pon("sube", m1.red - 0.3, { db: -12, que: "la red se enciende en ola" });
pon("clic", f2.t("invisible") + 0.15, { db: -16, que: "la red brilla entera" });
pon("aire", f2.fin - 0.2, { ancla: "empieza", db: -13, vel: 0.7, que: "la cámara entra en la red" });
pon("empujon", m1.lado + 0.08, { db: -13, vel: 1.1, que: "la cámara llega a la red" });
pon("desliza", m1.lado + 0.1, { db: -15, vel: 1.2, que: "la luz corre de lado a lado" });
pon("desliza", m1.arriba + 0.05, { db: -15, vel: 1.0, que: "la luz corre de arriba abajo" });
[0, 0.12, 0.24, 0.36, 0.5].forEach((d, i) => pon("tic", m1.cruce - 0.1 + d, { db: -16 + (i % 2), vel: 1.1 + 0.05 * i, que: "nacen las bolitas" }));
pon("late", f3.t("esperando") + 0.1, { db: -15, que: "las bolitas laten" });

// la mano de luz
pon("aire", f4.inicio + 0.12, { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara baja por el dedo" });
pon("sube", m2.entra + 0.25, { db: -12, vel: 0.9, que: "las bolitas entran en el dedo" });
pon("aire", f4.t("electricidad"), { ancla: "empieza", db: -16, vel: 0.5, que: "la luz llena el dedo" });
pon("aprieta", m2.agua + 0.05, { db: -14, vel: 0.8, que: "la luz ondula como agua" });

// el dedo se roba la electricidad, la barra que revisa y la app
pon("aire", f5.inicio + 0.15, { ancla: "empieza", db: -14, vel: 0.7, que: "el dedo baja a la red" });
pon("toque", m3.toca, { db: -9, que: "el dedo toca la red" });
pon("sube", m3.roba[0] + 0.1, { db: -11, que: "las bolitas vuelan a la yema" });
m3.roba.filter((_, i) => i % 2 === 0).forEach((t, i) => pon("tic", t + 0.3, { db: -17 + (i % 2), vel: 1.2 + 0.05 * i, que: "una bolita se mete" }));
pon("aire", f5.t("electricidad") - 0.1, { ancla: "empieza", db: -17, vel: 0.5, que: "la yema se llena de luz" });
pon("clic", f5.t("cruces") + 0.25, { db: -15, que: "se marcan los cruces oscuros" });
pon("aire", f6.inicio + 0.1, { ancla: "empieza", db: -15, vel: 0.7, que: "el dedo se levanta y se va" });
{ // la barra que revisa: cada vez más deprisa
  let t = m3.revisa, paso = 0.5, i = 0;
  while (t < m3.falta - 0.6) { pon("tic", t, { db: -18 + (i % 2), lp: 6000, vel: 1.1 + Math.min(0.4, i * 0.03), que: "la barra barre" }); t += paso; paso = Math.max(0.13, paso * 0.8); i++; }
}
pon("aire", m3.falta - 0.4, { ancla: "empieza", db: -16, vel: 0.9, que: "la última pasada" });
pon("pitido", m3.falta + 0.1, { db: -15, que: "encuentra dónde falta" });
pon("clic", m3.falta + 0.2, { db: -14, que: "el círculo lo marca" });
pon("toque", m3.toca2, { db: -9, que: "el dedo toca la app" });
pon("aire", m3.toca2 + 0.1, { ancla: "empieza", db: -13, vel: 0.7, que: "la cámara se aleja" });
pon("sube", m3.abre + 0.1, { db: -13, vel: 1.1, que: "se abre la app" });

// el guante
pon("aire", f7.inicio + 0.1, { ancla: "empieza", db: -15, vel: 0.8, que: "se va el dedo y llega el guante" });
pon("aprieta", m4.toca + 0.05, { db: -13, vel: 1.3, que: "el guante de lana toca" });
pon("pitido", f7.t("no") + 0.2, { db: -16, vel: 0.8, que: "no funciona" });
pon("aire", f7.t("no") + 0.45, { ancla: "empieza", db: -13, vel: 0.7, que: "la cámara entra" });
pon("late", f7.t("tela") + 0.2, { db: -16, que: "las bolitas siguen ahí" });
pon("clic", m4.nada, { db: -13, que: "el anillo rojo" });

// Corea: la nieve y la salchicha que escribe
pon("aire", f8.inicio + 0.15, { ancla: "empieza", db: -16, vel: 0.5, que: "la calle nevada" });
m5.toques.forEach((t, i) => {
  const fuerte = Math.abs(t - m5.fuerte) < 0.01;
  pon("toque", t, { db: fuerte ? -9 : -14 + (i % 2), vel: 0.95 + 0.06 * (i % 3), que: fuerte ? "el toque de la salchicha, fuerte" : "la salchicha toca una tecla" });
  if (fuerte) pon("aprieta", t + 0.03, { db: -13, que: "la salchicha se aplasta" });
});

// el remate y el cierre
pon("aire", m6.borra, { ancla: "empieza", db: -15, vel: 0.5, que: "el dedo se borra" });
pon("sube", m6.luz - 0.1, { db: -12, que: "queda la luz que se llevó" });
pon("late", m6.quitas + 0.1, { db: -10, que: "la luz late" });
[0, 0.12, 0.24].forEach((d, i) => pon("tic", m6.vuelve + 0.2 + d, { db: -16, vel: 1.1 + 0.05 * i, que: "la luz vuelve a sus cruces" }));
pon("aire", m6.aleja, { ancla: "empieza", db: -11, vel: 0.6, que: "la cámara se aleja" });
pon("cristal", m6.aleja + 0.8, { db: -15, que: "vuelve la pantalla de colores" });
pon("clic", f10.fin + 0.1, { db: -17, que: "el celular se queda quieto" });

export default e;
