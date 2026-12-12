// «En 1925, Torrio sobrevivió a un atentado y decidió retirarse.»
// Corte en «En»: una calle nevada de noche, frente a una casa con el porche encendido. Torrio (traje gris, sombrero
// oscuro) camina hacia ella. Un auto negro espera junto a la acera. «atentado»: fogonazos desde la ventanilla y Torrio
// cae en la nieve; el auto se va. «decidió retirarse»: se levanta despacio y se aleja, solo, entre la nieve.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, autoLado, capone } from "../mundo.js";

const f = v.frase(13);
export const desde = f.inicio - 0.06;
const T0 = desde, Ttor = f.t("torrio"), Tate = f.t("atentado"), Tdec = f.t("decidio"), Tret = f.t("retirarse"), Fin = v.frase(14).inicio;
export const disparos = [Tate - 0.12, Tate + 0.08, Tate + 0.28];
export const momentos = { cae: Tate + 0.45, motor: Tate + 0.5 };

const az = k.azar(88);
const COPOS = Array.from({ length: 220 }, () => ({ x: az() * 1200 - 60, y: az() * 2000, r: 2 + az() * 5, v: 60 + az() * 90, f: az() * 6 }));
const TORRIO = { sombrero: ["#2a221c", "#55463a", "#2a221c"], traje: ["#3a3c40", "#7d8086", "#3f4146"], corbata: "#1e2a4a", cinta: "#16110d" };

export function dibuja(g, t) {
  // cielo y casa
  const sk = g.createLinearGradient(0, 0, 0, 1920); sk.addColorStop(0, "#0a0f1a"); sk.addColorStop(0.6, "#1c2433"); sk.addColorStop(1, "#d8dce4");
  g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  const Z = k.mez(1, 1.08, k.suave(k.tramo(t, T0, Tate)));
  g.save(); g.translate(540, 1300); g.scale(Z, Z); g.translate(-540, -1300);
  // la casa de ladrillo con su porche
  g.fillStyle = "#3a2420"; g.fillRect(460, 560, 700, 900);
  g.fillStyle = "#1a100c"; g.beginPath(); g.moveTo(420, 580); g.lineTo(810, 380); g.lineTo(1200, 580); g.fill();
  g.fillStyle = "#f0c070"; g.fillRect(560, 700, 130, 180); g.fillRect(900, 700, 130, 180); k.brillo(g, 625, 790, 400, "255,190,110", 0.5); k.brillo(g, 965, 790, 400, "255,190,110", 0.5);
  g.fillStyle = "#2a1610"; g.fillRect(740, 1080, 170, 380); k.brillo(g, 825, 1050, 500, "255,210,140", 0.7);
  g.fillStyle = "#e8e2d8"; g.fillRect(420, 1400, 760, 40);
  // la nieve en el suelo
  const ng = g.createLinearGradient(0, 1430, 0, 1920); ng.addColorStop(0, "#c8cdd6"); ng.addColorStop(1, "#8a909c");
  g.fillStyle = ng; g.fillRect(-100, 1430, 1300, 600);
  // el auto que espera y luego se va
  const va = k.sale(k.tramo(t, Tate + 0.5, Tdec + 0.3));
  autoLado(g, 170 + va * 1400, 1700, 155, { faros: 0.8, ventanilla: k.suave(k.tramo(t, Tate - 0.9, Tate - 0.4)), rueda: va * 30 });
  // los fogonazos desde la ventanilla
  for (const d of disparos) { const u = k.pulso(t, d, 0.04); if (u > 0.02) { k.brillo(g, 170 + 0.25 * 155, 1700 - 1.5 * 155, 500 * u, "255,220,150", u); k.brillo(g, 170 + 0.25 * 155, 1700 - 1.5 * 155, 1600, "255,200,130", 0.25 * u); } }
  // Torrio: camina, cae en «atentado», se levanta y se va
  const anda = k.tramo(t, T0, Tate);
  const cae = k.entra(k.tramo(t, Tate + 0.05, Tate + 0.45));
  const sube = k.suave(k.tramo(t, Tdec - 0.2, Tret));
  const sevan = k.suave(k.tramo(t, Tret, Fin - 0.25));
  const x = k.mez(980, 720, anda) + sevan * 520, y = 1640;
  const baja = cae * (1 - sube);
  g.save(); g.translate(x, y); g.rotate(0.22 * baja); g.scale(1, 1 - 0.3 * baja);
  capone(g, 0, 0, 420, { ropa: TORRIO, cicatrices: 0, luz: 0.5, cicatriz: 0, giro: 0.6 });
  g.restore();
  g.restore();
  // la nieve que cae
  for (const c of COPOS) { const yy = (c.y + t * c.v) % 2000 - 40, xx = c.x + Math.sin(t + c.f) * 20; g.fillStyle = "rgba(240,244,250,0.8)"; g.beginPath(); g.arc(xx, yy, c.r, 0, 6.283); g.fill(); }
  acabado(g, t, { vineta: 0.65 });
}
