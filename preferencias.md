# Preferencias

## Público
- Español de Latinoamérica.

## Mi nicho
- «El nicho que yo te diga»: elige el tema en cada video. Sin ficha fija.

## Voz
- «Sí, pon a Liam como voz por defecto»: en cada `guion.json`, `"voz": { "id": "TX3LPaxmHKxFdv7VOQHJ" }` (Liam). Su
  cuenta de ElevenLabs es gratuita y no deja usar por la API la voz latina de siempre (Antonio).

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
  esquinita derecha arriba», «que sean las letras que giren»: `marcaDeAgua(g, { t })` de `#piezas/marca-agua.js`.
- «Quítala en todos los videos» y luego «Los lyrics si»: **los lyric videos sí llevan la marca de agua**; los videos
  explicativos (`METODO.md`), **no** (ni en las portadas).

## Mis videos
- «El mismo proceso de elaboración que existe con este video, hazlo con todos. Cuando yo abro una nueva sección, haz
  el proceso de elaboración a sí mismo. No me envíe tantos borradores. Solo el video renderizado, el video final
  completo» (y antes: «no me mande el borrador avanza con la siguiente de una vez»): en los videos explicativos se
  sigue `METODO.md` igual (el guion se le enseña y lo aprueba antes de la voz), pero **sin borradores**: ni de cada
  escena ni del video completo. Todas las escenas se hacen y se revisan seguidas, y se le entrega directamente el
  video final en alta calidad, con su miniatura y sus descripciones. Si pide cambios, se rehace y se entrega otra
  vez el final.
- «Guárdame el formato del video para cuando te mande otro del formato que sea lo pongas como ansiedad»: **el estilo
  Ansiedad es su estilo por defecto.** Cuando mande un video (vertical, horizontal o cuadrado) para hacer un lyric, se
  hace estilo Ansiedad (`plantillas.md`) aunque no lo diga, sin preguntar el estilo; el video final queda en el formato
  del fondo que mandó. Solo si pide otro estilo (p. ej. «como Hombre» o «Michi Lyrics»), se hace ese.
  «Pero solo que sean los videos de estilo ansiedad los explicativos no»: esto es **solo para los lyric videos**. Los
  videos explicativos («hazme un video sobre…») siguen como siempre: `METODO.md`, estilo 2D de CODE ART.
- (Antes) «Cómo puedo hacer para abrir otra sección y que todos mis video sean así»: lyric videos como «Hombre» y
  «Dios Primero» (`plantillas.md`, «Lyric video Michi Lyrics»); ahora solo si lo pide.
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
