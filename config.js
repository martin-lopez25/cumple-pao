/* =========================================================================
   config.js  ·  "Tu nombre en luces"  ·  Birthday-Website V3
   -------------------------------------------------------------------------
   TODO lo que puedes cambiar vive en este único archivo: su nombre, tus
   fotos, la canción, tu mensaje y cada palabra de la pantalla. Nunca
   necesitas tocar ningún otro archivo.

   Cómo editar sin romper nada (no hace falta saber programar):
   1. Cambia solo las palabras que están entre comillas "así".
      Los apóstrofos y las comillas tipográficas dentro son válidos:
      "I'm here" funciona igual.
   2. Deja las comas al final de cada línea exactamente donde están.
   3. Tu mensaje (parte 7) va entre dos acentos graves  `  ...  `
      Escríbelo línea por línea. Deja UNA línea vacía para empezar otra
      tarjeta. Nunca escribas un acento grave dentro.
   4. Guarda y luego abre  index.html?preview  en tu navegador para saltarte
      la cuenta atrás. Los avisos de diagnóstico aparecen en la consola.
   5. Las líneas que empiezan por // son notas para ti. La página las ignora.
   ========================================================================= */
window.BDAY_CONFIG = {

  /* ---------- 1. Para quién es -------------------------------------------- */
  name: "Paola",         // su nombre, tal como lo escribirías en una frase
  nickname: "Baby",      // como la llamas. "" = usa su nombre en su lugar
  lights: "",            // lo que deletrea el cartel en el gran momento.
                         // "" = su nombre. Hasta 20 letras; se admiten espacios.
                         // Ejemplos: "BAABYY", "FELIZ CUMPLE". Dos palabras pueden
                         // ocupar dos líneas.
  portrait: "assets/images/person.jpeg",  // su foto para la diapositiva "Protagonista". "" = ninguna

  /* ---------- 2. De parte de quién ---------------------------------------- */
  from: "",              // tu nombre. "" = tu nombre no se muestra en ningún sitio
  replyLink: "",         // opcional: un enlace que ella puede tocar al final para escribirte,
                         // p. ej. "https://wa.me/6281234567890". "" = sin botón

  /* ---------- 3. Fechas y relojes ----------------------------------------- */
  birthdayDate: "",      // opcional, escrita "AAAA-MM-DD", p. ej. "2026-12-01".
                         // Antes de la medianoche de ese día la página queda bloqueada y
                         // muestra una cuenta atrás. "" = nunca se bloquea.
                         // ¿Probando? Abre index.html?preview para saltarte el bloqueo.
  locale: "es-ES",       // cómo se escriben las fechas: "es-ES", "es-MX", "es-CO", ...
  clock: "12h",          // "12h" muestra 12:03 a. m., "24h" muestra 00:03

  /* ---------- 4. El pastel ------------------------------------------------- */
  age: null,             // opcional. Un número como 24 pone las velas "2" y "4"
                         // en el pastel. null = velas normales en su lugar
  candles: 5,            // cuántas velas normales si age es null (de 1 a 9)

  /* ---------- 5. Fotos (de 1 a 12, cualquier forma) ------------------------ */
  // Cada foto se muestra entera, nunca recortada. "caption" es opcional: "" = ninguno.
  // Se muestran en este orden; cada foto se conserva entera, sin recortarse.
  photos: [
    { src: "assets/images/photo4.jpeg", caption: "" },
    { src: "assets/images/photo3.jpeg", caption: "" },
    { src: "assets/images/person.jpeg", caption: "" },
  ],

  /* ---------- 6. Música ---------------------------------------------------- */
  music: {
    src: "assets/audio/hbd.mp3",   // "" = sin música
    volume: 0.9,                   // de 0 (silencio) a 1 (volumen máximo)
    // En el gran momento la sala canta "happy birthday dear..." y su nombre
    // se ilumina justo en el nombre. Estos tres números solo encajan con hbd.mp3.
    // ¿Usas otra canción? Déjalos como están: cuando tu canción dura otra cosa,
    // la página lo nota y reinicia tu canción desde el principio.
    nameAt: 50.36,                 // el segundo en que hbd.mp3 canta el nombre
    beat: 0.673,                   // segundos por pulso (89 pulsos por minuto)
    songLength: 77.45              // cuánto dura hbd.mp3, en segundos
  },

  /* ---------- 7. Tu mensaje ------------------------------------------------ */
  // Una línea aquí = una línea en una tarjeta. Una línea VACÍA empieza la siguiente tarjeta.
  // En una tarjeta caben hasta 5 líneas; si es más larga se divide sola en tarjetas más pequeñas.
  // ¿Ninguna línea vacía? Entonces las líneas se agrupan en tarjetas de unas 3.
  // Cada palabra se muestra exactamente como la escribes.
  message: `
Hoy es...
un día tan hermoso como cualquier otro.

Pero, si te detienes un momento,
te darás cuenta de que otro año ha pasado
en un abrir y cerrar de ojos.

Sin embargo...
¿sabes algo, Pao?

Hoy no es un día cualquiera.
Hoy es un día especial,
porque celebramos que existes
y que tienes un año más de historias por vivir.

Por eso...
¡Hagamos que este día sea
una celebración inolvidable!

Quiero compartir contigo
un pequeño pedacito de felicidad.
Preparé todo esto con mucho cariño,
como un regalo de cumpleaños para ti.

Me alegra mucho que nuestros caminos
se hayan cruzado en el poderosisimo IMSS-BIENESTAR.
Gracias por la amistad que hemos construido,
por los momentos compartidos
y por cada sonrisa que, de alguna manera,
has dejado en mi vida.

De corazón, te deseo lo mejor.
Que tu vida esté llena de tranquilidad,
que nunca te falten motivos para sonreír
y que poco a poco se cumplan todos tus sueños.

Nunca olvides tus ambiciones,
tus ilusiones ni todo aquello
que te hace ser quien eres.

Sé como un pájaro libre,
que vuela sin miedo por el cielo azul,
siguiendo su propio camino
y descubriendo nuevos horizontes.

Quizá las cosas sean diferentes ahora...
quizá estés comenzando una nueva etapa,
una nueva historia llena de posibilidades.

Y aunque no siempre sepas
qué te espera más adelante,
no tengas miedo de descubrirlo.

Porque todavía quedan muchos momentos bonitos,
personas maravillosas por conocer,
lugares por descubrir
y sueños por cumplir.

Espero que este nuevo año de vida
sea mucho mejor que el anterior,
que encuentres felicidad en cada paso
y que, incluso en los días difíciles,
nunca pierdas esa luz que te hace especial.

Mantén siempre tu espíritu en alto,
disfruta cada pequeño instante,
abraza las nuevas experiencias
y llena tus días con tu sonrisa más hermosa.

Haz que cada momento valga la pena,
porque algún día serán esos recuerdos
los que te harán sonreír nuevamente.

Y por último, Pao...

Quiero desearte una vez más
un cumpleaños maravilloso.

Gracias por ser parte de esta pequeña historia
que hemos construido.

¡Feliz cumpleaños, Pao!
`,

  /* ---------- 8. Analítica (opcional) -------------------------------------- */
  googleAnalyticsId: "",   // "" = no se carga ningún script de seguimiento

  /* ---------- 9. Cada palabra de la pantalla ------------------------------- */
  // Reescribe o traduce lo que quieras aquí abajo. Las palabras entre {llaves}
  // se rellenan solas, así que déjalas tal cual:
  //   {name} {nickname} {from} {lights} {age} {time} {date} {n} {total}
  // Una línea que usa {from} simplemente no se muestra mientras "from" (parte 2) sea "".
  ui: {
    meta: {
      title: "Feliz cumpleaños, {name}"                   // la pestaña del navegador
    },
    chrome: {                                             // la barra fina de arriba
      slate: "Escena {n} de {total}",
      soundHint: "(Mejor con sonido)",
      pauseMusic: "Pausar música",
      playMusic: "Poner música"
    },
    countdown: {                                          // solo si birthdayDate está en el futuro
      slug: "INT. UNA HABITACIÓN A OSCURAS — TODAVÍA NO",
      lead: "Todavía no, {nickname}.",
      line: "Esta habitación se abre a medianoche, el día de tu cumpleaños.",
      oneDay: "{n} DÍA",                                  // se muestra antes del reloj: 1 DÍA 03:14:09
      manyDays: "{n} DÍAS",                               // 2 DÍAS 03:14:09
      hint: "(Déjalo abierto. Empieza sola.)",
      timerLabel: "Tiempo que falta para la medianoche"   // lo leen los lectores de pantalla
    },
    dark: {                                               // escena 1: la habitación a oscuras
      slug: "INT. UNA HABITACIÓN A OSCURAS — {time}",
      leadOfficial: "Ya es oficialmente tu cumpleaños, {name}.",   // primera hora del día
      leadToday: "Es tu cumpleaños, {name}.",                      // más tarde, el día del cumpleaños
      leadDefault: "Feliz cumpleaños, {name}.",                    // cualquier otro momento
      line: "Cada luz de aquí es tuya para encenderla.",
      cordLabel: "Tira para encender las luces",
      cordAria: "Tira de la cuerda para encender las luces",
      cordHint: "(Tocar también funciona.)",
      lightsUp: "(Luces encendidas. Todo esto es para ti.)",
      midnight: "(Viniste a medianoche. Claro que sí.)",
      playRecord: "Pon el disco"
    },
    record: {                                             // escena 2: el tocadiscos
      playing: "(Hoy la canción es tuya.)",
      blocked: "(¿Sin sonido? Toca Reproducir música, arriba.)",
      missing: "(El disco está callado esta noche. El espectáculo continúa.)",
      projectorOn: "Enciende el proyector"
    },
    projector: {                                          // escena 3: las fotos
      starring: "",
      portraitAlt: "{name}",
      next: "Siguiente foto",
      back: "Atrás",
      skip: "Saltar al pastel",
      counter: "Foto {n} / {total}",
      photoAlt: "Foto {n} de {total}",
      bringCake: "Saca el pastel"
    },
    cake: {                                               // escena 4: las velas y el deseo
      strike: "Toma los cerillos",
      strikeHint: "(Tócalo, o desliza el fósforo por la caja.)",
      light: "Enciende las velas",
      lightHint: "(Acerca la llama a cada mecha, o toca Enciende las velas.)",
      counter: "{n} de {total} encendidas",
      candleAria: "Enciende la vela {n} de {total}",
      wish: "Pide un deseo. Tómate tu tiempo.",
      hold: "Mantén pulsado para soplar las velas",
      holdLonger: "Un poquito más.",
      useMic: "o sopla por el micrófono",
      micNote: "(No se graba nada.)",
      listening: "Sopla ahora. Te escucho.",
      micFailed: "No te oí. Mejor mantén pulsado."
    },
    peak: {                                               // escena 5: tu nombre en luces
      title: "33\nFeliz cumpleaños,",
      wishMade: "(Deseo pedido a las {time}. No se lo cuentes a nadie.)",
      openCard: "Abre tu tarjeta (solo Pao)",
      encore: "Ilumina tu nombre otra vez",
      sr: "Feliz cumpleaños, {name}. Tu nombre está en luces.",
      srCustom: "Feliz cumpleaños, {name}. El cartel dice {lights}."
    },
    card: {                                               // escena 6: las tarjetas
      next: "Siguiente tarjeta",
      back: "Atrás",
      counter: "{n} / {total}",
      cardLabel: "Tarjeta {n} de {total}",
      lightsOff: "Apaga las luces",
      readAll: "Leerlo todo de una vez"
    },
    letter: {                                             // todo el mensaje en una página
      heading: "Para {nickname}",
      stamp: "({date} · {time})",
      signoff: "— {from}",
      save: "Guardar como imagen",
      saved: "(Guardado. Mira en tus descargas.)",
      savedIos: "(Mantén pulsada la imagen para guardarla.)",
      close: "Cerrar",
      fileName: "una-carta-para-{name}"
    },
    curtain: {                                            // escena 7: queda una luz encendida
      direction: "(El espectáculo terminó. Una luz queda encendida para ti.)",
      title: "Feliz cumpleaños, {name}.",
      playbill: "Noche de estreno · {date} · {time}",
      credit: "Luces, música y palabras de {from}.",
      replay: "Empezar desde el principio",
      invitation: "Invitación",
      invitationTitle: "¡Celebremos los 33 de Paola!",
      invitationOpen: "Abrir o cerrar la invitación",
      invitationExpand: "Abrir invitación",
      invitationFold: "Cerrar tarjeta",
      invitationMessage: "Les invitamos cordialmente a celebrar el cumpleaños de Paola el día de hoy. Acompáñennos a compartir un momento lleno de alegría, risas y buenos recuerdos. ¡Su presencia hará esta celebración aún más especial!",
      invitationDate: "Día: 9/12/2026",
      invitationTime: "Hora: 5:00 pm",
      invitationLocation: "Ubicación: piso 1",
      invitationSignoff: "¡Les esperamos con mucho cariño!",
      surprise: "Sorpresa",
      surpriseAlt: "Bodoque con un pastel de cumpleaños.",
      surpriseFinalTitle: "Felices 33\nJesucrista Jesucrita",
      surpriseFinalAlt: "Cartel que dice: Gracias por ser mi lesbiana favorita.",
      relight: "o vuelve a encender las velas",
      reply: "Escríbele a {from}",
      replyNoName: "Escribe una respuesta"
    },
    rehearsal: {                                          // notas para TI, solo con ?preview
      heading: "NOTAS DE ENSAYO",
      start: "(Toca en cualquier sitio para empezar.)",
      roll: "(Ensayo: {scene}. Toca en cualquier sitio para continuar.)",
      photoFailed: "{file} no cargó, así que se omite.",
      tooManyPhotos: "Solo se muestran las primeras 12 fotos.",
      portraitFailed: "{file} no cargó. La diapositiva Protagonista muestra solo el nombre.",
      musicFailed: "{file} no cargó. La función sigue sin música.",
      songSync: "Tu canción no dura {seconds} segundos, así que el gran momento la reinicia desde el principio.",
      signTrimmed: "El cartel admite 20 caracteres, así que muestra “{lights}”.",
      signEmoji: "El cartel no puede iluminar emojis (un corazón sí funciona), así que muestra “{lights}”.",
      signSmall: "En teléfonos el cartel sale pequeño. Una palabra más corta, o dos palabras, se lee más grande.",
      dateInvalid: "birthdayDate “{value}” no es una fecha como 2026-12-01, así que no hay cuenta atrás.",
      cardSplit: "Una tarjeta tenía más de 5 líneas, así que se dividió para que quepa.",
      replyRefused: "replyLink debe empezar por https://, así que el botón de respuesta está oculto.",
      missingText: "Faltan algunas palabras en config.js: {key}.",
      unknownWord: "{key} tiene {word}, que la página no conoce, así que se omite. Revisa la ortografía."
    }
  }
};
