// «Pero el Mary Celeste seguía a flote. Y de los diez, nunca se encontró ni uno.»
// Amanece gris sobre el mar en calma: el Mary Celeste navega solo, entero, con sus velas rotas (sigue a flote). «diez»:
// la cámara sube y se aleja hasta ver el mar inmenso y vacío; abajo, un bote diminuto en el reflejo de la luna. «nunca»:
// la niebla se lo traga.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, bote, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(23).inicio;
const f = v.frase(23);
const Tflo = f.t("flote"), Tdie = f.t("diez"), Tnun = f.t("nunca"), Fin = v.frase(24).inicio;
export const momentos = { sube: Tdie - 0.4, niebla: Tnun };

export function dibuja(g, t) {
  const sube = k.suave(k.tramo(t, Tdie - 0.6, Tnun + 0.4));
  const horiz = k.mez(1150, 520, sube);
  const s = k.mez(24, 5, sube);
  const opM = { horiz, mueve: -t * 50, bravo: 0.35 };
  cielo(g, t, { horiz, luna: [760, horiz - 380], nubes: 0.8, desliza: t * 15 });
  const uS = Math.sqrt(Math.max(0.001, k.mez(0.28, 0.1, sube) ));
  mar(g, t, { ...opM, lunaX: 760, luz: 1, objetos: [
    { u: uS, dibuja: () => { const x = k.mez(560, -260, sube) - (t - f.inicio) * 6; barco(g, x, nivel(x, uS, t, opM) + 0.5 * s, s, t, { roto: 0.8, flamea: 0.3, luzLuna: 0.8, linterna: 0.9, bote: false }); } },
    { u: 0.8, dibuja: () => {
      const al = k.suave(k.tramo(t, Tdie - 0.2, Tdie + 0.6)) * (1 - k.suave(k.tramo(t, Tnun + 0.5, Fin - 0.1)));
      if (al < 0.01) return;
      g.save(); g.globalAlpha = al; const bx = 700, by = nivel(bx, 0.8, t, opM) - 6; bote(g, bx, by, 130, { gente: 10, rol: 0.08 * Math.sin(t * 1.4), luz: 0.9 }); g.restore();
    } },
  ] });
  niebla(g, t, { y: horiz + 300, al: 0.3 + 1.3 * k.suave(k.tramo(t, Tnun + 0.3, Fin)), vel: 30, esc: 1.5 });
  niebla(g, t, { y: horiz + 900, al: 0.2 + 1.2 * k.suave(k.tramo(t, Tnun + 0.5, Fin)), vel: 45, esc: 1.8, desfase: 700 });
  acabado(g, t, { frio: 0.2 });
}
