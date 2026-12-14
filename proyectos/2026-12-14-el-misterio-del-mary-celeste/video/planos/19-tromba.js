// «O que una tromba marina los sorprendió.»
// Tormenta: de las nubes baja una tromba marina, un embudo de agua que gira, y avanza hacia el barco. «sorprendió»: un
// relámpago la ilumina entera, pegada al costado.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, nivel, acabado, rayoCae } from "../mundo.js";

export const desde = (v) => v.frase(22).inicio;
const f = v.frase(22);
const Ttro = f.t("tromba"), Tsor = f.t("sorprendio"), Fin = v.frase(23).inicio;
export const momentos = { tromba: Ttro, rayo: Tsor };

export function dibuja(g, t) {
  const horiz = 1150, opM = { horiz, mueve: -t * 150, bravo: 1 };
  const rayo = k.pulso(t, Tsor + 0.05, 0.08) + 0.6 * k.pulso(t, Tsor + 0.3, 0.05);
  const baja = k.entra(k.tramo(t, f.inicio - 0.3, Ttro + 0.4));
  const tx = k.mez(880, 760, k.suave(k.tramo(t, f.inicio, Fin)));
  cielo(g, t, { horiz, luna: null, nubes: 1.2, rayo, desliza: t * 80 });
  g.fillStyle = "rgba(10,14,20,0.4)"; g.fillRect(0, 0, 1080, horiz);
  if (rayo > 0.05) rayoCae(g, 200, horiz, rayo, 7);
  mar(g, t, { ...opM, lunaX: 540, luz: 0.3, rayo, objetos: [{ u: 0.3, dibuja: () => {
    barco(g, 300, nivel(300, 0.3, t, opM) + 3, 17, t, { rol: 0.12 * Math.sin(t * 2.2), roto: 1, flamea: 1, luzLuna: 0.4 + 0.6 * rayo, linterna: 0.5, bote: true });
    // la tromba: un embudo que gira, del cielo al mar
    const yb = nivel(tx, 0.3, t, opM);
    const bot = k.mez(300, yb, baja);
    g.save();
    for (let i = 0; i < 40; i++) {
      const u = i / 39, y = k.mez(150, bot, u), w = k.mez(220, 40, Math.pow(u, 0.6)), x = tx + Math.sin(u * 4 + t * 2) * 40 * u;
      const a = 0.42 + 0.12 * Math.sin(u * 30 - t * 14);
      const lg = g.createLinearGradient(x - w, 0, x + w, 0); lg.addColorStop(0, "rgba(120,140,150,0)"); lg.addColorStop(0.5, `rgba(${150 + 90 * rayo},${165 + 80 * rayo},${172 + 75 * rayo},${Math.min(0.95, a + 0.15 + 0.3 * rayo)})`); lg.addColorStop(1, "rgba(120,140,150,0)");
      g.fillStyle = lg; g.fillRect(x - w, y, 2 * w, (bot - 150) / 39 + 2);
    }
    // espuma en la base
    if (baja > 0.8) { const az = k.azar(Math.floor(t * 20)); for (let i = 0; i < 30; i++) { const a = az() * Math.PI * 2, r = 30 + az() * 120; g.fillStyle = `rgba(210,220,225,${0.3 * az()})`; g.beginPath(); g.arc(tx + Math.cos(a) * r, yb - 10 + Math.sin(a) * r * 0.3 - az() * 40, 6 + az() * 14, 0, Math.PI * 2); g.fill(); } }
    g.restore();
  } }] });
  niebla(g, t, { y: horiz, al: 0.4, vel: 80 });
  acabado(g, t, { frio: 0.15, destello: 0.3 * rayo });
}
