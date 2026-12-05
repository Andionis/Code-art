// «…servidores de WhatsApp. Ahí lo guardan hasta que el celular de tu amigo lo pueda recibir.»
// Otro sitio: el pasillo de un centro de datos, con filas de servidores y sus lucecitas. Se entra con un corte en
// «servidores».
// - «servidores»: la cámara avanza por el pasillo; la burbuja llega volando desde el fondo.
// - «guardan»: un cajón de un servidor de la derecha se abre, la burbuja entra y el cajón se cierra; espera con su
//   ruedita girando.
// - «recibir»: el cajón se abre de golpe y la burbuja sale disparada hacia el fondo. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { burbuja, VERDE } from "#piezas/burbuja-chat.js";
import { velo } from "../mundo.js";

const f4 = v.frase(4), f5 = v.frase(5);
export const desde = (vz) => vz.frase(4).t("servidores");
const { suave: su, tramo: tr, mez, azar, proyecta, F, pulso } = k;
const Tserv = f4.t("servidores"), Tgua = f5.t("guardan"), Trec = f5.t("recibir"), Tfin = v.frase(6).inicio;
const Tabre = Tgua - 0.35, Tdentro = Tgua + 0.2, Tcierra = Tgua + 0.5, Tsale = Trec + 0.05;
export const momentos = { llega: Tserv + 0.3, abre: Tabre, cierra: Tcierra, sale: Tsale };

// la cámara: avanza por el pasillo y gira un poco hacia el cajón
const CAJ = [1.1, 1.15, -3.4]; // el cajón: en la fila de la derecha
const camP = k.claves; // (alias)
const PX = camP([[Tserv, 0], [Tabre - 0.2, -0.3], [Tfin, -0.3]]), PZ = camP([[Tserv, 3], [Tabre - 0.2, 0.2], [Tfin, -0.1]]);
const MX = camP([[Tserv, 0], [Tabre - 0.2, 0.95], [Trec + 0.1, 0.95], [Tfin - 0.3, 0.4], [Tfin, 0.4]]), MZ = camP([[Tserv, -40], [Tabre - 0.2, -3.4], [Trec + 0.1, -3.4], [Tfin - 0.3, -12], [Tfin, -12]]);
const cam = (t) => k.mira([PX(t), 1.25, PZ(t)], [MX(t), 1.2, MZ(t)]);

// los servidores: dos filas, cada una de racks de 1,2 de ancho y 2,4 de alto; cada rack con 10 unidades y sus luces
const az = azar(9090);
const RACKS = [];
for (const lado of [-1, 1]) for (let i = 0; i < 26; i++) RACKS.push({ x: lado * 1.1, z0: 1 - i * 1.25, z1: 1 - i * 1.25 - 1.2, luces: Array.from({ length: 22 }, () => ({ u: 0.1 + az() * 0.8, y: 0.15 + Math.floor(az() * 10) * 0.21 + 0.05, f: az() * 6, v: 2 + az() * 9, c: az() < 0.7 ? "60,230,120" : az() < 0.6 ? "80,170,255" : "255,190,60" })) });

function quad(g, cam, pts, fill) {
  const P = pts.map((p) => proyecta(cam, p)); if (P.some((p) => !p)) return null;
  g.fillStyle = fill; g.beginPath(); g.moveTo(P[0].x, P[0].y); for (const p of P) g.lineTo(p.x, p.y); g.closePath(); g.fill(); return P;
}

export function dibuja(g, t) {
  const c = cam(t);
  // el fondo y el suelo
  g.fillStyle = "#05070d"; g.fillRect(0, 0, 1080, 1920);
  const fondo = proyecta(c, [0, 1.2, -36]); if (fondo) k.brillo(g, fondo.x, fondo.y, 900, "90,150,255", 0.5);
  quad(g, c, [[-1.1, 0, 1.5], [1.1, 0, 1.5], [1.1, 0, -36], [-1.1, 0, -36]], "#0d1424");
  g.save(); g.strokeStyle = "rgba(90,140,220,0.22)"; g.lineWidth = 2;
  for (let z = 1; z > -36; z -= 0.6) { const a = proyecta(c, [-1.1, 0, z]), b = proyecta(c, [1.1, 0, z]); if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
  for (const x of [-0.55, 0, 0.55]) { const a = proyecta(c, [x, 0, 1]), b = proyecta(c, [x, 0, -36]); if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
  g.restore();
  // el techo con sus tiras de luz
  quad(g, c, [[-1.1, 2.6, 1.5], [1.1, 2.6, 1.5], [1.1, 2.6, -36], [-1.1, 2.6, -36]], "#080b14");
  for (let z = -2; z > -36; z -= 2.5) { const P = quad(g, c, [[-0.15, 2.58, z], [0.15, 2.58, z], [0.15, 2.58, z - 1.2], [-0.15, 2.58, z - 1.2]], "rgba(200,225,255,0.85)"); if (P) k.brillo(g, (P[0].x + P[2].x) / 2, (P[0].y + P[2].y) / 2, 40 + 3000 / Math.max(1, -z + 3), "170,210,255", 0.35); }
  // los racks, de lejos a cerca
  const orden = RACKS.slice().sort((a, b) => a.z1 - b.z1);
  for (const r of orden) {
    const P = quad(g, c, [[r.x, 0, r.z0], [r.x, 2.4, r.z0], [r.x, 2.4, r.z1], [r.x, 0, r.z1]], "#141922");
    if (!P) continue;
    g.save(); g.strokeStyle = "rgba(150,165,185,0.35)"; g.lineWidth = 2;
    for (let j = 1; j < 11; j++) { const y = j * 0.22, a = proyecta(c, [r.x, y, r.z0 - 0.04]), b = proyecta(c, [r.x, y, r.z1 + 0.04]); if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
    g.strokeStyle = "rgba(60,66,78,1)"; g.lineWidth = Math.max(2, 18 / Math.max(1, P[0].x === P[0].x ? 1 : 1)); g.beginPath(); g.moveTo(P[0].x, P[0].y); g.lineTo(P[1].x, P[1].y); g.stroke();
    g.restore();
    for (const l of r.luces) {
      const p = proyecta(c, [r.x - Math.sign(r.x) * 0.01, l.y, mez(r.z0, r.z1, l.u)]); if (!p) continue;
      const on = 0.5 + 0.5 * Math.sin(t * l.v + l.f) > 0.35 ? 1 : 0.25, s = Math.max(1.5, (F * 0.018) / p.z);
      g.fillStyle = `rgba(${l.c},${on})`; g.fillRect(p.x - s, p.y - s * 0.6, s * 2, s * 1.2);
      if (on > 0.5 && p.z < 8) k.brillo(g, p.x, p.y, s * 10, l.c, 0.35);
    }
  }
  // el cajón: sale hacia el pasillo, se cierra, espera y salta
  const abre = su(tr(t, Tabre, Tabre + 0.3)) * (1 - su(tr(t, Tdentro + 0.05, Tcierra))) + pulso(t, Tsale, 0.12) * 0.9;
  const fuera = 0.55 * Math.min(1, abre);
  const [cx, cy, cz] = CAJ, x0 = cx, x1 = cx - fuera, y0 = cy - 0.1, y1 = cy + 0.1, z0 = cz + 0.5, z1 = cz - 0.5;
  if (fuera > 0.01) {
    quad(g, c, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], "#2a3140");
    quad(g, c, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], "#3a4354");
  }
  const C = proyecta(c, [x1 - 0.01, cy, cz]);
  // la luz del cajón: verde mientras guarda, con su ruedita
  const espera = tr(t, Tcierra, Trec) > 0 && t < Trec;
  if (C && t > Tcierra - 0.1 && t < Tsale + 0.2) {
    const R = (F * 0.12) / C.z;
    k.brillo(g, C.x, C.y, R * 7, VERDE, 0.7);
    if (espera) { g.save(); g.strokeStyle = `rgba(${VERDE},0.95)`; g.lineWidth = Math.max(3, R * 0.25); g.lineCap = "round"; const a = t * 7; g.beginPath(); g.arc(C.x, C.y - R * 2.6, R, a, a + 4.2); g.stroke(); g.restore(); }
  }
  // la burbuja: llega desde el fondo, entra en el cajón; en «recibir» sale disparada hacia el fondo
  const llega = k.entra(tr(t, Tserv, Tabre + 0.2)), mete = su(tr(t, Tabre + 0.25, Tdentro));
  const sale = k.sale(tr(t, Tsale, Tsale + 0.55));
  let B = null, w = 0;
  if (t < Tdentro) {
    const Pi = [mez(0, 0.3, llega), mez(1.6, 1.35, llega), mez(-30, cz + 1.2, llega)];
    const Pf = [x1 - 0.05, cy + 0.05, cz];
    const X = k.mezV(Pi, Pf, mete); B = proyecta(c, X); if (B) w = (F * 0.75 * (1 - 0.7 * mete)) / B.z;
  } else if (t >= Tsale) {
    const X = k.mezV([x1 - 0.1, cy + 0.1, cz], [-0.2, 1.8, -34], sale); B = proyecta(c, X); if (B) w = (F * 0.75 * (0.3 + 0.7 * Math.min(1, sale * 4))) / B.z;
  }
  if (B && w > 2 && (t < Tdentro || sale < 0.98)) burbuja(g, B.x, B.y, Math.min(w, 700), { brillo: 1.2, giro: 0.1 * Math.sin(t * 3) });
  velo(g, 0.45);
}
