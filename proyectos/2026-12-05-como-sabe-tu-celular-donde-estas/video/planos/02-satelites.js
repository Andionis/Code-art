// «A veinte mil kilómetros sobre tu cabeza, unos treinta satélites dan vueltas a la Tierra sin parar. Cada uno lleva un
// reloj atómico y grita la hora todo el tiempo.»
// - Sigue del hook: los hilos se apagan; el mapa se aleja (subimos) y la pantalla crece hasta llenar la imagen. Un
//   contador de altura corre de 0 a 20.000 km. Al llegar, la Tierra entera en el centro.
// - «unos treinta satélites»: la cámara se aleja más y aparecen los satélites en sus órbitas, girando.
// - «Cada uno lleva un reloj atómico»: la cámara vuela hasta uno; en «reloj», su hora con las millonésimas corriendo.
// - «y grita la hora»: de su antena salen ondas de luz hacia la Tierra, una tras otra; paran antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { celularMapa, espacio, cielo, senal, satPos, orbita, satelite, relojAtomico, NSAT, LLENA } from "../mundo.js";
import { zoom as zoomHook, HILOS, CXC, CYC } from "./01-hook.js";

const f3 = v.frase(3), f4 = v.frase(4);
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "sigue";

const T0 = f3.inicio, TS = f3.t("unos") - 0.1, Tsat = f3.t("satelites"), Tcada = f4.inicio, Treloj = f4.t("reloj"), Tgrita = f4.t("grita"), Tfin = f4.fin;
const Lfin = 9.6, L0 = zoomHook(T0);
const L = (t) => k.mez(L0, Lfin, k.suave(k.tramo(t, T0, TS)));
const E = (t) => k.mez(1.0, LLENA * 1.03, k.suave(k.tramo(t, T0 + 0.1, T0 + 1.3)));

// ---------------------------------------------------------------- la cámara 3D
// En TS la Tierra 3D se pone justo donde estaba la del celular (mismo centro, mismo tamaño).
const Rcel = 380 * Math.exp(9 - Lfin) * LLENA * 1.03, D0 = k.F / Rcel, dy = ((CYC - 960) * D0) / k.F;
const camLejos = (t) => {
  const d = k.mez(D0, 12, k.suave(k.tramo(t, TS, f3.fin + 0.2))), a = 0.25 * k.suave(k.tramo(t, TS, Tcada + 0.5));
  const dir = [Math.sin(a), 0.12 * k.suave(k.tramo(t, TS, f3.fin)), Math.cos(a)];
  return { pos: k.por(k.uni(dir), d), mira: [0, dy * (1 - k.suave(k.tramo(t, TS, TS + 1))), 0] };
};
// el satélite que se visita: el que en «reloj» queda más cerca de la cámara y arriba
const camRef = camLejos(Treloj);
let elegido = 0, mejor = -1e9;
for (let i = 0; i < NSAT; i++) { const p = satPos(i, Treloj), sc = -k.largo(k.res(p, camRef.pos)) + p[1] * 0.6; if (sc > mejor) { mejor = sc; elegido = i; } }
export const ELEGIDO = elegido;
const camCerca = (t) => {
  const p = satPos(elegido, t), r = k.uni(p);
  return { pos: k.sum(p, k.por(r, 1.3)), mira: k.sum(k.sum(p, k.por(r, -0.25)), [0, -0.2, 0]) };
};
const camara = (t) => {
  const A = camLejos(t), u = k.suave(k.tramo(t, Tcada - 0.15, Treloj + 0.05));
  if (u <= 0) return k.mira(A.pos, A.mira);
  const B = camCerca(t);
  return k.mira(k.mezV(A.pos, B.pos, u), k.mezV(A.mira, B.mira, u));
};
const orbitas = [0, 1, 2, 3, 4, 5].map(orbita);

function espacio3D(g, t) {
  const cam = camara(t), antes = camara(t - 1 / 60);
  k.fondo(g, cam); k.estrellas(g, cam, antes, cielo);
  const cosas = [];
  // la Tierra
  const pt = k.proyecta(cam, [0, 0, 0]);
  if (pt) cosas.push({ z: pt.z, dibuja: () => { g.save(); g.filter = "blur(1.5px)"; k.tierra(g, pt.x, pt.y, k.F / pt.z, 0.18 + (t - TS) * 0.01, -0.7, -0.5); g.restore(); } });
  // las órbitas y los satélites, que aparecen en «satélites», uno tras otro
  const aparece = (i) => k.entra(k.tramo(t, Tsat - 0.5 + (i % 15) * 0.05, Tsat + (i % 15) * 0.05));
  const lineas = k.suave(k.tramo(t, Tsat - 0.3, Tsat + 0.6)) * (1 - 0.6 * k.suave(k.tramo(t, Tcada, Treloj)));
  if (lineas > 0) {
    g.save(); g.globalAlpha *= lineas * 0.4; g.strokeStyle = "rgb(120,200,255)"; g.lineWidth = 2;
    for (const o of orbitas) { g.beginPath(); let em = false; for (const P of o) { const q = k.proyecta(cam, P); if (!q) { em = false; continue; } em ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); em = true; } g.stroke(); }
    g.restore();
  }
  for (let i = 0; i < NSAT; i++) {
    const al = aparece(i); if (al <= 0) continue;
    const P = satPos(i, t), q = k.proyecta(cam, P); if (!q) continue;
    // la Tierra tapa lo que pasa por detrás
    const delante = k.pto(k.res(P, cam.p), k.res(P, cam.p)) < k.pto(cam.p, cam.p) || k.largo(k.cruz(k.uni(k.res(P, cam.p)), cam.p)) > 1;
    if (!delante) continue;
    cosas.push({ z: q.z, dibuja: () => {
      g.save(); g.globalAlpha *= al;
      const Lp = Math.max(9, (k.F * 0.16) / q.z);
      satelite(g, q.x, q.y, Lp, 0.3 * Math.sin(i), i === elegido ? k.suave(k.tramo(t, Tgrita - 0.2, Tgrita)) : 0);
      g.restore();
    } });
  }
  k.deLejosACerca(cosas);
  // el reloj y las ondas, pegados al satélite elegido
  const q = k.proyecta(cam, satPos(elegido, t));
  if (q) {
    const ar = k.entra(k.tramo(t, Treloj - 0.1, Treloj + 0.2));
    relojAtomico(g, 540, 1340, t, ar, 100);
    // las ondas: salen de la antena hacia abajo (hacia la Tierra), una cada 0,35 s; las últimas se apagan antes del final
    const Lp = (k.F * 0.16) / q.z, ax = q.x, ay = q.y + Lp * 0.75;
    for (let n = 0; n < 6; n++) {
      const t0 = Tgrita - 0.05 + n * 0.32, u = k.tramo(t, t0, t0 + 0.9);
      if (u <= 0 || u >= 1 || t0 > Tfin - 0.9) continue;
      g.save(); g.globalCompositeOperation = "lighter";
      for (const [w, a] of [[34, 0.25], [12, 1]]) {
        g.strokeStyle = `rgba(120,230,255,${a * (1 - u)})`; g.lineWidth = w * (1 - 0.5 * u);
        g.beginPath(); g.ellipse(ax, ay + u * 300, 90 + u * 620, 34 + u * 230, 0, 0.08 * Math.PI, 0.92 * Math.PI); g.stroke();
      }
      g.restore();
    }
  }
}

export function dibuja(g, t) {
  // la subida: el celular con el mapa que se aleja
  const mezcla = k.suave(k.tramo(t, TS - 0.3, TS));
  if (mezcla < 1) {
    espacio(g);
    celularMapa(g, CXC, CYC, E(t), L(t), t);
    HILOS.forEach(([x, y]) => senal(g, x, y, CXC, CYC, 1, 1 - k.suave(k.tramo(t, T0, T0 + 0.6))));
  }
  if (mezcla > 0) {
    if (mezcla < 1) { const l = k.lienzo(1080, 1920), c = l.getContext("2d"); espacio3D(c, t); g.save(); g.globalAlpha *= mezcla; g.drawImage(l, 0, 0); g.restore(); }
    else espacio3D(g, t);
  }
  // el contador de altura
  const alt = 20000 * k.sale(k.tramo(t, T0 + 0.05, TS));
  const al = k.entra(k.tramo(t, T0, T0 + 0.25)) * (1 - k.suave(k.tramo(t, Tsat - 0.3, Tsat + 0.2)));
  k.pastilla(g, 540, 1360, Math.round(alt / 100) * 100 >= 1000 ? (Math.round(alt / 100) * 100).toLocaleString("es-ES").replace(/,/g, ".") : String(Math.round(alt)), "km", "255,255,255", al, 104);
  marcaDeAgua(g, { t });
}
