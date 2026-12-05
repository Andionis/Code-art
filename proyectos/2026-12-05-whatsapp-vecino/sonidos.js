// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-calle.js";
import { momentos as m2 } from "./video/planos/02-cable.js";
import { momentos as m3 } from "./video/planos/03-servidores.js";
import { momentos as m4 } from "./video/planos/04-mapa.js";
import { momentos as m5 } from "./video/planos/05-vuelta.js";
import { momentos as m6 } from "./video/planos/06-lazo.js";
import { momentos as m7 } from "./video/planos/07-amigo.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// la calle: la burbuja sale, se va al cielo; la cota, la tachadura; el wifi y la antena
pon("toque", m1.sale, { db: -12, que: "sale la burbuja" });
pon("aire", 0.3, { ancla: "empieza", db: -18, vel: 0.4, que: "la burbuja va hacia la ventana" });
pon("desliza", 1.9, { db: -19, vel: 0.8, que: "la burbuja se acerca a la ventana de al lado" });
pon("desliza", v.frase(2).inicio + 0.05, { db: -17, que: "el comentario se va, la cámara se acerca" });
pon("aire", m1.vuelta - 0.1, { ancla: "empieza", db: -10, vel: 1.2, que: "se va al cielo" });
pon("clic", m1.tres, { db: -13, que: "3 m" });
pon("pitido", m1.directo, { db: -16, que: "la X" });
pon("aire", m1.sale2, { ancla: "empieza", db: -14, vel: 0.7, que: "la burbuja vuela con el wifi" });
[0, 0.22, 0.44].forEach((d) => pon("tic", m1.sale2 + 0.1 + d, { db: -18, vel: 1.2, que: "las ondas del wifi" }));
pon("sube", v.frase(3).t("aire"), { db: -17, que: "vuela por el aire" });
pon("aviso", m1.antena, { db: -14, que: "la antena la atrapa" });
// el cable
pon("sube", m2.baja, { db: -15, que: "baja por la antena" });
pon("aire", m2.corre, { ancla: "empieza", db: -10, vel: 1.4, que: "la luz corre por el cable" });
// los servidores
pon("aire", m3.llega, { ancla: "empieza", db: -15, vel: 0.6, que: "el pasillo" });
pon("desliza", m3.abre, { db: -12, que: "se abre el cajón" });
pon("metal", m3.cierra, { db: -12, que: "se cierra el cajón" });
[0.4, 0.9, 1.4].forEach((d) => pon("tic", m3.cierra + d, { db: -18, que: "espera" }));
pon("golpe", m3.sale, { db: -12, que: "el cajón salta" });
pon("aire", m3.sale + 0.05, { ancla: "empieza", db: -12, vel: 1.3, que: "la burbuja sale disparada" });
// el mapa
pon("aire", v.frase(6).inicio + 0.12, { ancla: "empieza", db: -16, vel: 0.5, que: "el mapa" });
pon("aire", v.frase(6).inicio + 1.6, { ancla: "empieza", db: -18, vel: 0.4, que: "la cámara se aleja" });
[0, 0.2, 0.4].forEach((d) => pon("tic", m4.eeuu + d, { db: -15, que: "centros de Estados Unidos" }));
pon("tic", m4.europa, { db: -14, que: "Europa" });
pon("tic", m4.asia, { db: -13, que: "Asia" });
pon("aire", m4.ninguno - 0.2, { ancla: "empieza", db: -13, vel: 0.7, que: "la cámara baja a Latinoamérica" });
pon("golpe-hondo", m4.ninguno + 0.05, { db: -12, que: "Latinoamérica en rojo" });
pon("clic", m4.cero, { db: -11, que: "0" });
pon("toque", m4.sale, { db: -13, que: "sale la burbuja" });
pon("aire", m4.sale + 0.05, { ancla: "empieza", db: -14, vel: 0.8, que: "sube el arco" });
pon("aviso", m4.llega, { db: -15, que: "llega a Estados Unidos" });
pon("aire", m4.vuelve, { ancla: "empieza", db: -14, vel: 0.8, que: "vuelve" });
// la calle otra vez
pon("aire", m5.cae, { ancla: "empieza", db: -11, vel: 1.2, que: "cae del cielo" });
pon("golpe", m5.llega, { db: -12, que: "entra por la ventana" });
pon("aire", m5.camino, { ancla: "empieza", db: -14, vel: 0.6, que: "el camino entero" });
pon("clic", m5.segundo - 0.2, { db: -11, que: "menos de 1 s" });
// la Tierra
pon("aire", m6.sube, { ancla: "empieza", db: -12, vel: 0.5, que: "la cámara se aleja, el lazo" });
pon("sube", m6.arriba, { db: -15, que: "el lazo arriba" });
pon("aviso", m6.cierra, { db: -12, que: "se cierra el lazo" });
// el celular
pon("clic", m7.azul + 0.05, { db: -11, que: "doble check azul" });
pon("toque", m7.escribe, { db: -16, que: "escribiendo…" });

export default e;
