// «Dejó los estudios después del sexto grado, hacia los catorce años, y creció entre pandillas.
//  Entre sus primeros contactos criminales estuvo Johnny Torrio, un hombre que terminaría convirtiéndose en su mentor.»
// Corte en «Dejó»: un aula con luz de tarde; una mano se lleva la gorra del pupitre y la silla queda vacía; en la
// pizarra, «6.º grado». «creció»: la cámara va a la ventana y entra por ella al callejón: chicos con gorra tirando
// dados («pandillas»). «Johnny Torrio»: entra por la derecha un hombre de traje gris; primero su sombra larga. «mentor»:
// le da un sobre al chico, que lo toma.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, chico, capone, fuente } from "../mundo.js";

const f4 = v.frase(4), f5 = v.frase(5);
export const desde = f4.inicio - 0.08;
const T0 = desde, Tdej = f4.t("dejo"), Tsex = f4.t("sexto"), Tcre = f4.t("crecio"), Tpan = f4.t("pandillas");
const Tjoh = f5.t("johnny"), Tmen = f5.t("mentor"), Thom = f5.t("hombre"), Fin = v.frase(6).inicio;

// la ventana del aula (en pantalla, con zoom 1): por ella se entra al callejón
const VW = { x: 690, y: 600, w: 330, h: 520 };
const entrar = (t) => k.suave(k.tramo(t, Tcre - 0.35, Tpan + 0.05));
const callejon = k.lienzo(1080, 1920);

const azD = k.azar(4);
const LADRILLOS = Array.from({ length: 160 }, () => ({ x: azD(), y: azD(), w: azD() }));

function dibujaCallejon(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  // zoom del callejón: se abre un poco en la frase 5 para que entren los dos
  const z = k.claves([[Tpan, 1.12], [Tjoh - 0.8, 1.34], [Thom, 0.94], [Fin, 1.2]])(t), ox = k.claves([[Tpan, 0], [Tjoh - 0.8, 0], [Thom, 60], [Fin, -90]])(t);
  c.save(); c.translate(540, 1050); c.scale(z, z); c.translate(-540 + ox, -1050);
  const fondo = c.createLinearGradient(0, 0, 0, 1920);
  fondo.addColorStop(0, "#2b2622"); fondo.addColorStop(0.55, "#5a4636"); fondo.addColorStop(1, "#130f0c");
  c.fillStyle = fondo; c.fillRect(-200, -200, 1480, 2320);
  // la salida del callejón, al fondo: luz de la calle
  k.brillo(c, 560, 1000, 900, "255,200,140", 0.8);
  c.fillStyle = "#c79a68"; c.fillRect(470, 760, 180, 360);
  // paredes en perspectiva
  for (const lado of [-1, 1]) {
    c.beginPath();
    if (lado < 0) { c.moveTo(-200, -200); c.lineTo(470, 700); c.lineTo(470, 1130); c.lineTo(-200, 2100); }
    else { c.moveTo(1280, -200); c.lineTo(650, 700); c.lineTo(650, 1130); c.lineTo(1280, 2100); }
    c.closePath();
    const pg = c.createLinearGradient(lado < 0 ? -200 : 1280, 0, lado < 0 ? 470 : 650, 0);
    pg.addColorStop(0, "#1c120d"); pg.addColorStop(1, "#5a3a2a");
    c.fillStyle = pg; c.fill();
    c.save(); c.clip(); c.globalCompositeOperation = "multiply"; c.globalAlpha = 0.35; c.drawImage(k.manchas, -200, -200, 1480, 2400); c.restore();
  }
  // el suelo
  c.beginPath(); c.moveTo(470, 1130); c.lineTo(650, 1130); c.lineTo(1280, 2100); c.lineTo(-200, 2100); c.closePath();
  const sg = c.createLinearGradient(0, 1130, 0, 2000); sg.addColorStop(0, "#6a5240"); sg.addColorStop(1, "#1a130e");
  c.fillStyle = sg; c.fill();
  // la sombra de Torrio, que llega antes que él
  const sombra = k.suave(k.tramo(t, Tjoh - 0.9, Tjoh));
  if (sombra > 0.01) {
    c.save(); c.globalAlpha = 0.55 * sombra; c.fillStyle = "#050302";
    c.beginPath(); c.moveTo(1300, 1700); c.lineTo(k.mez(1300, 520, sombra), 1560); c.lineTo(k.mez(1300, 560, sombra), 1520); c.lineTo(1300, 1620); c.fill(); c.restore();
  }
  // los chicos y los dados
  const dados = t < Tpan + 1.2 ? k.tramo(t, Tpan - 0.5, Tpan + 0.2) : k.tramo(t, Tpan + 1.6, Tpan + 2.3);
  chico(c, 290, 1700 + Math.sin(t * 3) * 6, 520, { agachado: 1, color: "#4a3426", luz: 0.4 });
  chico(c, 840, 1690 + Math.sin(t * 3 + 2) * 6, 500, { agachado: 1, color: "#2f3a40", luz: 0.4 });
  chico(c, 120, 1900, 600, { agachado: 0, color: "#3a2c24", luz: 0.3 });
  // el chico del centro: Capone de joven (de pie, se gira hacia Torrio)
  chico(c, 560, 1850, 620, { agachado: 0, color: "#5a3a2a", luz: 0.6, brazo: k.suave(k.tramo(t, Tmen - 0.9, Tmen)) });
  for (let i = 0; i < 2; i++) {
    const dx = 560 + (i ? 50 : -40) + (1 - k.entra(dados)) * (i ? 120 : -100), dy = 1730 - Math.abs(Math.sin(dados * 9 + i)) * 60 * (1 - dados);
    c.save(); c.translate(dx, dy); c.rotate((1 - dados) * 8 + i);
    c.fillStyle = "#f2ead8"; k.redondo(c, -16, -16, 32, 32, 6); c.fill();
    c.fillStyle = "#111"; c.beginPath(); c.arc(-6, -6, 4, 0, 6.283); c.arc(6, 6, 4, 0, 6.283); c.fill();
    c.restore();
  }
  // Johnny Torrio: traje gris, sombrero oscuro, sin cicatrices
  const llega = k.entra(k.tramo(t, Tjoh - 0.25, Tjoh + 0.6));
  if (llega > 0) {
    capone(c, k.mez(1400, 880, llega), 1960, 640, {
      ropa: { sombrero: ["#2a221c", "#55463a", "#2a221c"], traje: ["#3a3c40", "#7d8086", "#3f4146"], corbata: "#1e2a4a", cinta: "#16110d" },
      cicatrices: 0, luz: 0.55, cicatriz: 0, giro: -0.6,
    });
    // el sobre que pasa de su mano a la del chico
    const so = k.suave(k.tramo(t, Tmen - 1.0, Tmen + 0.1));
    if (t > Tmen - 1.1) {
      const sx = k.mez(780, 690, so), sy = k.mez(1240, 1300, so);
      c.save(); c.translate(sx, sy); c.rotate(-0.2);
      c.fillStyle = "#e9dcc0"; c.fillRect(-55, -32, 110, 64);
      c.strokeStyle = "rgba(90,70,50,0.8)"; c.lineWidth = 3; c.beginPath(); c.moveTo(-55, -32); c.lineTo(0, 5); c.lineTo(55, -32); c.stroke();
      c.fillStyle = "#4e7a4a"; c.fillRect(-40, -44, 70, 14);
      c.restore();
      k.brillo(c, sx, sy, 260, "255,220,160", 0.35 * k.pulso(t, Tmen, 0.3));
    }
  }
  c.restore();
}

function aula(g, t) {
  // la pared con luz de tarde
  const pg = g.createLinearGradient(0, 0, 1080, 0); pg.addColorStop(0, "#3a2c20"); pg.addColorStop(1, "#7a5c3e");
  g.fillStyle = pg; g.fillRect(-200, -200, 1500, 2400);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(k.manchas, -200, -200, 1500, 2400); g.restore();
  // la pizarra
  g.fillStyle = "#3b2618"; g.fillRect(50, 580, 580, 400);
  g.fillStyle = "#1f2a24"; g.fillRect(70, 600, 540, 360);
  fuente();
  const tiza = k.suave(k.tramo(t, Tsex - 0.3, Tsex + 0.3));
  g.save(); g.globalAlpha = 0.85 * tiza; g.font = "130px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#e9e6dc";
  g.fillText("6.º GRADO", 340, 780); g.restore();
  // la luz de la ventana en el suelo
  k.brillo(g, VW.x + VW.w / 2, VW.y + VW.h / 2, 1100, "255,190,120", 0.45);
  // el pupitre de madera, grande, delante
  g.fillStyle = "#4a2e1c"; g.fillRect(-60, 1330, 760, 60);
  const mg = g.createLinearGradient(0, 1250, 0, 1340); mg.addColorStop(0, "#9a6a40"); mg.addColorStop(1, "#5a3a22");
  g.fillStyle = mg; g.beginPath(); g.moveTo(-100, 1340); g.lineTo(740, 1340); g.lineTo(680, 1240); g.lineTo(-40, 1240); g.fill();
  g.fillStyle = "#2a1a10"; g.fillRect(-20, 1390, 40, 400); g.fillRect(620, 1390, 40, 400);
  // libros cerrados
  g.fillStyle = "#6a2420"; g.fillRect(60, 1205, 230, 40); g.fillStyle = "#2a3e5a"; g.fillRect(80, 1175, 200, 32);
  // la gorra: se la llevan en «Dejó»
  const sube = k.sale(k.tramo(t, Tdej - 0.1, Tdej + 0.5));
  g.save(); g.translate(470, 1225 - sube * 900); g.rotate(-sube * 0.6);
  g.fillStyle = "#2a2420"; g.beginPath(); g.ellipse(0, 0, 110, 46, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(40, 4, 100, 18, -0.08, 0, 6.283); g.fill();
  g.restore();
  // la silla, que se echa atrás
  const silla = k.entra(k.tramo(t, Tdej, Tdej + 0.6));
  g.save(); g.translate(300 + silla * 120, 1500); g.rotate(silla * 0.08);
  g.fillStyle = "#3a2414"; g.fillRect(-120, 0, 240, 34); g.fillRect(-110, 34, 24, 330); g.fillRect(86, 34, 24, 330); g.fillRect(-120, -300, 30, 300); g.fillRect(-120, -300, 240, 30);
  g.restore();
  // la ventana: marco, y el callejón dentro
  g.fillStyle = "#2a1a10"; g.fillRect(VW.x - 24, VW.y - 24, VW.w + 48, VW.h + 48);
  g.drawImage(callejon, 0, 0, 1080, 1920, VW.x, VW.y, VW.w, VW.h);
  g.fillStyle = "rgba(255,220,170,0.12)"; g.fillRect(VW.x, VW.y, VW.w, VW.h);
  g.fillStyle = "#2a1a10"; g.fillRect(VW.x + VW.w / 2 - 8, VW.y, 16, VW.h); g.fillRect(VW.x, VW.y + VW.h / 2 - 8, VW.w, 16);
}

export function dibuja(g, t) {
  const u = entrar(t);
  dibujaCallejon(callejon.getContext("2d"), t);
  if (u >= 0.999) {
    g.drawImage(callejon, 0, 0);
  } else {
    // zoom hacia la ventana: al final, la ventana llena la pantalla
    const d0 = k.suave(k.tramo(t, T0, Tcre - 0.35)), Z0 = k.mez(1, 1.12, d0);
    const zf = 1080 / VW.w, Z = Math.exp(k.mez(Math.log(Z0), Math.log(zf), u));
    const cx = k.mez(k.mez(540, 620, d0), VW.x + VW.w / 2, u), cy = k.mez(960, VW.y + VW.h / 2, u);
    g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
    aula(g, t);
    g.restore();
    // los travesaños de la ventana se abren al entrar (para no cruzar la imagen al final)
    if (u > 0.6) { g.save(); g.globalAlpha = k.tramo(u, 0.6, 1); g.drawImage(callejon, 0, 0); g.restore(); }
  }
  acabado(g, t, { vineta: 0.7 });
}
