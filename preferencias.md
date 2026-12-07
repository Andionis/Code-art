# Preferencias

## Público
- Español de Latinoamérica.

## Mi nicho
- «El nicho que yo te diga»: elige el tema en cada video. Sin ficha fija.

## Cierre
- «Envíaselo a un amigo que le pueda interesar».

## Sonido
- Efectos de sonido: sí.

## Marca
- «Marca por ahora no»: rojo de CODE ART (#FF3B30), estilo impacto.

## Descripciones
- Cuentas: sin @ por ahora.
- Palabra del CTA: no usa.
- CTA: enviar a un amigo (ligado al tema) y una pregunta para comentar.
- Pocos emojis, sin hashtag fijo.

## Marca de agua
- «Quiero hacer una marca de agua para los video que diga 2000 Lyrics que sea chiquita y un círculo giratorio en la
  esquinita derecha arriba», «que sean las letras que giren», «Apruebo, ponla en todos mis videos»: en todos los
  videos, `marcaDeAgua(g, { t })` de `#piezas/marca-agua.js` al final del `dibuja` de cada plano (no en las portadas).
  Sustituye a la de Michi Lyrics.

## Mis videos
- «Cómo puedo hacer para abrir otra sección y que todos mis video sean así»: todos sus videos son lyric videos como
  «Hombre» y «Dios Primero» (`plantillas.md`, «Lyric video Michi Lyrics»), salvo que pida otra cosa.
- «Quiero que cambies algo en las letras que no sean tan largas ponlas mínimos dos o tres líneas»: como mucho 3 filas
  de letra en pantalla.
- Al final, la letra termina y la música sigue sonando, sin letra, mientras imagen y música se desvanecen hasta acabar.
- Fondo de video en blanco y negro, letra a color.
- «Le digo que me haga un video de estilo ansiedad y no lo hace… Quiero que guarde todo esto en archivos para que
  solamente yo le diga y lo haga»: cuando diga «estilo Ansiedad» (o «como el de Ansiedad»), se hace con
  `plantillas.md`, «Lyric video estilo Ansiedad», sin preguntar nada más que lo que falte (fondo, canción y desde qué
  segundo, letra).
- «Quiero que las letras solo tengan mínimo 3 palabras por línea. Y que en cada pausa sea una sola palabra en el
  medio, que no se quede en un lado» y «Me gusta ahora como aparecen las letras»: en el estilo Ansiedad, como mucho 3
  palabras por línea, centradas en lo que ya salió; letra blanca; la vuelta del fondo, suave (hoy, la de Amanece:
  sin transparencias; `plantillas.md`).
- «Quiero guardarlo para que cuando yo pida hazme un video estilo ansiedad, me salga igualito como hice el último
  video»: el estilo Ansiedad es ahora el de Amanece (fondo más oscuro y opaco, bucle lento y suave sin tope ni imagen
  doble, marca 2000 LYRICS); ya está por defecto en `plantillas.md` y en `piezas/lyric/estilo-ansiedad.mjs`.
- «No deje que la música termine de golpe. Siempre déjala 3 segundos más»: en todos sus lyric videos, tras la última
  palabra la música sigue unos 3 s y luego se apaga suave. Si justo después entra otra frase, esos 3 s se sacan de un
  trozo instrumental de la misma canción (sin voz), empalmado a tempo (en R.H.L.M 2, lo que va tras el último «feliz»).
