import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('es-419');

const quoted = (names: readonly string[]) => names.map((name) => `“${name}”`).join(', ');

const tracks = (count: number) =>
  `${String(count)} ${plural(count, { one: 'pista', other: 'pistas' })}`;

/** Spanish (Latin America). Speaks to the user as "tú". */
export const es419: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'Cancelar',
    close: 'Cerrar',
    done: 'Listo',
    tryAgain: 'Reintentar',
    settings: 'Configuración',
  },

  shell: {
    freeSoftware: (license) => `mdconnect es software libre bajo la licencia ${license}.`,
    sourceCode: 'Código fuente',
  },

  unsupported: {
    title: 'Este navegador no puede acceder a dispositivos USB',
    explanation:
      'mdconnect se comunica con los dispositivos MiniDisc mediante WebUSB, que este navegador no ofrece. Abre esta página por HTTPS en uno de estos navegadores, en una computadora o un dispositivo Android (los navegadores de iPhone y iPad no ofrecen WebUSB):',
    otherBrowsers: 'otros navegadores basados en Chromium',
    desktopApp: 'O usa la <link>app de escritorio</link>.',
  },

  about: {
    title: 'Acerca de mdconnect',
    description:
      'Administra desde tu computadora los discos de los dispositivos MiniDisc NetMD de Sony.',
    version: (version) => `Versión ${version}`,
    build: (commit) => `Compilación ${commit}`,
    developmentBuild: 'Compilación de desarrollo',
    credits:
      'Una adaptación de <webminidisc>webminidisc</webminidisc>, de Stefano Brilli y Asivery, que usa una adaptación de <netmd>netmd-js</netmd>, de los mismos autores, ambos bajo GPL-2.0.',
    independent:
      'mdconnect es un proyecto independiente de código abierto y no está afiliado, respaldado ni patrocinado por Sony Corporation. MiniDisc, NetMD y Hi-MD son marcas comerciales de Sony.',
  },

  changelog: {
    title: 'Registro de cambios',
    whatsNew: 'Novedades',
    description: 'Qué cambió en cada versión de mdconnect, de la más nueva a la más antigua.',
  },

  connect: {
    title: 'Conecta tu MiniDisc',
    connect: 'Conectar dispositivo',
    connectAnother: 'Conectar otro dispositivo',
    connecting: 'Conectando',
    connected: (device) => `${device} se conectó.`,
    disconnected: (device) => `${device} se desconectó.`,
    promptAll: 'Conecta un dispositivo NetMD o Hi-MD por USB y luego enlázalo aquí.',
    promptNetMd:
      'Conecta un dispositivo NetMD (o uno Hi-MD en modo NetMD) por USB y luego enlázalo aquí.',
    toPlay: 'Conecta un dispositivo para reproducir.',
    toEdit: 'Conecta un dispositivo para ver y editar sus pistas.',
    noDevice: 'Ningún dispositivo conectado',
    unpluggedTitle: 'Dispositivo desconectado',
    unplugged: (device) =>
      `Se desconectó ${device}. Cuando lo vuelvas a conectar, haz clic en Conectar dispositivo y elígelo otra vez en la lista del navegador: este dispositivo no tiene número de serie USB, así que el navegador solo lo recuerda mientras sigue conectado.`,
  },

  chooser: {
    title: 'Elige un dispositivo',
    description: 'Hay varios dispositivos MiniDisc conectados.',
    serial: (serial) => `serie ${serial}`,
    lookIdentical:
      'Algunos dispositivos se ven iguales. Para estar seguro, desconecta el otro, cancela y vuelve a conectar.',
  },

  guidance: {
    reconnect: 'Desconecta el dispositivo, vuelve a conectarlo e inténtalo de nuevo.',
    driverTitle: 'Falta un controlador',
    driver:
      'Windows necesita un controlador USB para este dispositivo antes de que mdconnect pueda abrirlo. Instálalo una vez y vuelve a conectar el dispositivo.',
    windowsSteps: 'Pasos para configurar Windows',
    permissionTitle: 'Falta un permiso',
    permission:
      'Tu usuario no tiene permiso para abrir este dispositivo. Instala la regla udev de mdconnect y vuelve a conectar el dispositivo.',
    linuxSteps: 'Pasos para configurar Linux',
    busyTitle: 'Dispositivo ocupado',
    busy: 'Cierra otras apps que puedan estar usando el dispositivo y vuelve a conectarlo.',
    notOpenedTitle: 'No se pudo abrir el dispositivo',
    noDeviceTitle: 'No se encontró ningún dispositivo',
    noDevice: 'No se encontró ningún dispositivo MiniDisc compatible.',
    checkCable: 'Revisa el cable USB.',
    checkCableAndList: 'Revisa el cable USB y elige el dispositivo en la lista del navegador.',
    checkMode: 'Asegúrate de que el dispositivo esté en modo NetMD o Hi-MD.',
    noHiMdYet:
      'mdconnect todavía no es compatible con el modo Hi-MD; cambia el dispositivo al modo NetMD si lo tiene.',
    cancelledTitle: 'Cancelado',
    cancelled: 'No se eligió ningún dispositivo.',
    unknownTitle: 'Algo salió mal',
  },

  blocked: {
    recording: 'Espera a que termine la grabación.',
    identifying: 'Espera a que termine la identificación.',
    saving: 'Espera a que termine el cambio en curso.',
    changing: 'Espera a que termine el cambio o la transferencia en curso.',
    protectedEdit: 'El disco está protegido contra escritura. Desliza su pestaña para editarlo.',
  },

  disc: {
    region: 'Disco',
    untitled: 'Disco sin título',
    writeProtected: 'Protegido contra escritura',
    space: 'Espacio del disco',
    capacity: (used, free, total) => `${used} usados · ${free} libres · ${total} en total`,
    capacityText: (used, total) => `${used} usados de ${total}`,
    rename: 'Renombrar disco',
    blank: 'Este disco está vacío.',
    refresh: 'Actualizar',
    retry: 'Reintentar',
    reading: 'Leyendo el disco…',
    noDiscTitle: 'No hay disco',
    noDisc: 'Inserta un MiniDisc y luego actualiza.',
    inUseTitle: 'Dispositivo en uso',
    inUse:
      'mdconnect no pudo abrir el dispositivo. Si otra app o pestaña del navegador lo está usando, ciérrala primero y reintenta.',
    hiMdTitle: 'No se puede leer este dispositivo',
    hiMd: 'El dispositivo está en modo Hi-MD. mdconnect todavía no puede leer discos en modo Hi-MD; cambia el dispositivo al modo NetMD si lo tiene y reintenta.',
    readFailedTitle: 'No se pudo leer el disco',
    readFailed:
      'El dispositivo dejó de responder mientras se leía el disco. Revisa el disco y el cable y reintenta.',
  },

  tracks: {
    region: 'Pistas',
    listLabel: 'Lista de pistas',
    actionsLabel: 'Acciones de pistas',
    actions: {
      rename: 'Renombrar',
      moveUp: 'Subir',
      moveDown: 'Bajar',
      group: 'Agrupar',
      delete: 'Eliminar',
      record: 'Grabar',
      identify: 'Identificar',
    },
    clearSelection: 'Quitar selección',
    selected: (count) =>
      count === 0
        ? 'Ninguna pista seleccionada'
        : plural(count, {
            one: `${String(count)} pista seleccionada`,
            other: `${String(count)} pistas seleccionadas`,
          }),
    hint: 'Selecciona pistas para editarlas o arrastra una pista para moverla.',
    columns: {
      selected: 'Selección',
      play: 'Reproducir',
      title: 'Título',
      duration: 'Duración',
      mode: 'Modo',
    },
    untitled: 'Sin título',
    unknownMode: 'Modo desconocido',
    mono: (mode) => `${mode} mono`,
    name: (track) => `Pista ${String(track)}`,
    progress: (position, total, title) =>
      `Pista ${String(position)} de ${String(total)}: “${title}”`,
    row: (track, title) => `Pista ${String(track)}: ${title}`,
    select: (track) => `Seleccionar la pista ${String(track)}`,
    play: (track) => `Reproducir la pista ${String(track)}`,
    pause: (track) => `Pausar la pista ${String(track)}, en reproducción`,
    resume: (track) => `Reanudar la pista ${String(track)}, en pausa`,
    renameGroup: 'Renombrar grupo',
    ungroup: 'Desagrupar',
    first: 'Esta es la primera pista.',
    last: 'Esta es la última pista.',
  },

  player: {
    label: 'Reproductor',
    previous: 'Pista anterior',
    play: 'Reproducir',
    pause: 'Pausar',
    stop: 'Detener',
    next: 'Pista siguiente',
    states: {
      ready: 'Detenido',
      playing: 'Reproduciendo',
      paused: 'En pausa',
      fastForward: 'Avance rápido',
      rewind: 'Retroceso',
      readingTOC: 'Leyendo el disco',
      noDisc: 'Sin disco',
      discBlank: 'Disco vacío',
      readyForTransfer: 'Listo para transferir',
      unknown: 'Estado desconocido',
    },
    noStatus: 'El dispositivo no informa su estado',
    announcement: (state, track, title) => `${state}: pista ${String(track)}, ${title}`,
    waitForRead: 'Espera a que se lea el disco.',
    notReadable: 'No se puede leer el dispositivo, así que no puede reproducir.',
    insertDisc: 'Inserta un disco para reproducirlo.',
    refused: 'El dispositivo no aceptó el comando.',
    noAnswer: 'El dispositivo dejó de responder. Revisa el cable e inténtalo de nuevo.',
  },

  editing: {
    groupEmpty: 'Selecciona las pistas que quieres agrupar.',
    groupNotConsecutive: 'Selecciona pistas consecutivas para agruparlas.',
    groupAlready: 'Algunas de las pistas seleccionadas ya están en un grupo.',
    saving: 'Guardando los cambios…',
    saved:
      'Guardado. El dispositivo escribe los cambios en el disco cuando se detiene o cuando se expulsa el disco.',
    notSavedTitle: 'Cambio no guardado',
    refused:
      'El dispositivo rechazó el cambio, así que no se pudo guardar. El disco se muestra como lo informa el dispositivo.',
    unsupportedTitle:
      'El título tiene caracteres que el disco no puede guardar, así que no se guardó nada. Edita el título e inténtalo de nuevo.',
    failed:
      'El dispositivo dejó de responder mientras se guardaba el cambio. El disco se muestra como lo informa el dispositivo; revísalo antes de intentarlo de nuevo.',
    noRoom:
      'En el disco no hay espacio para estos títulos y grupos, así que no se cambió nada. Acorta algunos títulos e inténtalo de nuevo.',
  },

  titles: {
    renameTrack: (track) => `Renombrar la pista ${String(track)}`,
    groupTracks: (count) => `Agrupar ${tracks(count)}`,
    stores: 'El disco guarda letras sin acentos, números y katakana de medio ancho.',
    storesFullWidth: 'Un título de ancho completo puede contener texto en japonés.',
    title: 'Título',
    fullWidth: 'Título de ancho completo (opcional)',
    savedAs: 'Se guarda como “<stored></stored>”.',
    left: (characters) =>
      plural(characters, {
        one: `Queda ${String(characters)} carácter en el disco.`,
        other: `Quedan ${String(characters)} caracteres en el disco.`,
      }),
    fullWidthLeft: (characters) =>
      plural(characters, {
        one: `Queda ${String(characters)} carácter de ancho completo en el disco.`,
        other: `Quedan ${String(characters)} caracteres de ancho completo en el disco.`,
      }),
    groupNeedsTitle: 'Un grupo necesita un título.',
    doesNotFit: 'Este título no cabe en el espacio que queda en el disco. Acórtalo para guardarlo.',
  },

  erase: {
    deleteTitle: (count) => `¿Eliminar ${tracks(count)}?`,
    deleteWarning: (count) =>
      plural(count, {
        one: `Se borrará ${String(count)} pista del disco. Esta acción no se puede deshacer.`,
        other: `Se borrarán ${String(count)} pistas del disco. Esta acción no se puede deshacer.`,
      }),
    deleteConfirm: (count) => `Eliminar ${tracks(count)}`,
    wipe: 'Borrar todo el disco',
    wipeTitle: (disc) => `¿Borrar todo “${disc}”?`,
    wipeWarning:
      'Se borrarán todas las pistas y todos los títulos de este disco. Esta acción no se puede deshacer.',
  },

  menu: {
    more: 'Más',
    exportCsv: 'Exportar títulos a CSV',
    importCsv: 'Importar títulos desde CSV',
    about: 'Acerca de',
    exit: 'Salir',
    support: 'Ayuda y preguntas frecuentes',
    source: 'Código fuente en GitHub',
    donate: 'Donar',
    noDiscRead: 'No se ha leído ningún disco.',
    writeProtected: 'El disco está protegido contra escritura.',
  },

  import: {
    title: 'Importar títulos',
    from: (file) => `Desde “${file}”. No se escribe nada hasta que importes.`,
    counts: (file, disc) => `El archivo describe ${tracks(file)}; el disco tiene ${tracks(disc)}.`,
    ignored: (numbers) =>
      plural(numbers.length, {
        one: `Se ignorará la pista ${list(numbers.map(String))} del archivo.`,
        other: `Se ignorarán las pistas ${list(numbers.map(String))} del archivo.`,
      }),
    allMatch: 'Todas las pistas del archivo coinciden con el disco.',
    mismatches: 'Estas pistas no coinciden. Marca las que quieras titular de todos modos.',
    mismatch: (track, file, disc) =>
      `Pista ${String(track)}: el archivo dice ${file}, el disco tiene ${disc}.`,
    noDuration: 'sin duración',
    failedTitle: 'Archivo no importado',
    notATitleList: (file) =>
      `“${file}” no es una lista de títulos que mdconnect pueda leer: necesita las columnas del CSV de webminidisc.`,
    unreadable: (file) => `No se pudo leer “${file}”. Elige el archivo de nuevo.`,
  },

  upload: {
    addTracks: 'Agregar pistas',
    description:
      'No se escribe nada hasta que las transfieras. Las pistas nuevas van después de la última del disco.',
    writeProtected:
      'El disco está protegido contra escritura. Desliza su pestaña para agregar pistas.',
    notAddedTitle: 'Archivos no agregados',
    notAudio: (files) => `No son de audio, así que no se agregaron: ${quoted(files)}.`,
    recordingMode: 'Modo de grabación',
    lpEncoder: 'Codificador LP',
    encoders: {
      'built-in': 'Integrado, sin conexión',
      online: 'El de Sony, en línea',
    },
    builtInHint:
      'El codificador integrado funciona sin conexión, pero su calidad es menor que la del de Sony.',
    onlineHint: (host) => `Tus archivos de audio se envían a ${host} para codificarlos.`,
    titlesFrom: 'Tomar los títulos de',
    titleSources: {
      file: 'Nombre del archivo',
      title: 'Título',
      'album-title': 'Álbum – Título',
      'artist-title': 'Artista – Título',
      'title-artist': 'Título – Artista',
      'artist-album-title': 'Artista – Álbum – Título',
    },
    fullWidthTitles: 'Títulos de ancho completo',
    replayGain: 'Usar ReplayGain',
    listLabel: 'Pistas por transferir',
    titleOf: (track) => `Título de la pista ${String(track)}`,
    fullWidthTitleOf: (track) => `Título de ancho completo de la pista ${String(track)}`,
    moveUp: (track) => `Subir la pista ${String(track)}`,
    moveDown: (track) => `Bajar la pista ${String(track)}`,
    remove: (track) => `Quitar la pista ${String(track)}`,
    reading: 'Leyendo…',
    already: (mode) => `Ya está en ${mode}`,
    willBeSkipped: (reason) => `Se omitirá: ${reason}`,
    skipped: (title, reason) => `Se omitió “${title}”: ${reason}.`,
    skipReasons: {
      unreadable: 'no se pudo leer el archivo',
      'not-decodable': 'no se pudo decodificar',
      'not-supported': 'este tipo de archivo no se puede transferir',
      'online-encoder-unavailable': 'el codificador en línea no está disponible',
      'encoder-failed': 'no se pudo codificar',
      empty: 'no tiene audio',
    },
    addMore: 'Agregar más archivos',
    timeNeeded: 'Tiempo necesario en el disco',
    time: (needed, free) => `${needed} necesarios de ${free} libres`,
    inSpTime: (time) => `${time} (en tiempo SP)`,
    titlesShortened:
      'Algunos títulos no caben en el espacio para títulos del disco y se acortarán.',
    needsTrack: 'Agrega al menos una pista que se pueda transferir.',
    readingFiles: 'Leyendo los archivos…',
    doesNotFit:
      'Las pistas no caben en el tiempo libre. Elige un modo de larga duración o quita pistas.',
    consentTitle: (host) => `¿Enviar tus archivos a ${host}?`,
    consent: (host, count) =>
      `El codificador de Sony funciona en ${host}, un servicio de aficionados al MiniDisc. ${plural(
        count,
        {
          one: 'Tu archivo se sube ahí, se codifica y se devuelve.',
          other: `Tus ${String(count)} archivos se suben ahí, se codifican y se devuelven.`,
        },
      )} Nada más sale de tu computadora.`,
    sendAndUpload: 'Enviar y transferir',
    useBuiltIn: 'Usar el codificador integrado',
    upload: (count) =>
      plural(count, { one: 'Transferir pista', other: `Transferir ${tracks(count)}` }),
    uploading: 'Transfiriendo',
    finishedTitle: 'Transferencia terminada',
    cancel: 'Cancelar transferencia',
    keepConnected: (progress) => `${progress}. No desconectes el dispositivo.`,
    converting: (percent) => `Convirtiendo ${percent}`,
    conversion: 'Conversión',
    writing: 'Escribiendo en el disco',
    writingShare: (percent) => `Escribiendo en el disco ${percent}`,
    stopping: 'Se detendrá al terminar la pista actual…',
    saved:
      'El dispositivo escribe las pistas nuevas en el disco cuando se detiene o cuando se expulsa el disco.',
    uploaded: (count) =>
      plural(count, {
        one: `${String(count)} pista transferida.`,
        other: `${String(count)} pistas transferidas.`,
      }),
    cancelledBefore: (title) => `Se canceló antes de “${title}”.`,
    notUploaded: (titles) =>
      `No se transfirieron porque el dispositivo dejó de responder o rechazó la pista: ${quoted(titles)}.`,
    unreachable: 'No se transfirió nada: no se pudo acceder al dispositivo.',
    unexpected:
      'La transferencia se detuvo inesperadamente. Actualiza para ver qué llegó al disco.',
  },

  recording: {
    selectTracks: 'Selecciona pistas para grabarlas.',
    title: (count) => plural(count, { one: 'Grabar pista', other: `Grabar ${tracks(count)}` }),
    description:
      'La grabadora reproduce cada pista mientras mdconnect la graba, así que tarda lo que duran las pistas.',
    stepConnect:
      'Conecta la salida de línea o de audífonos de la grabadora a la entrada de audio de la computadora.',
    stepChoose: 'Elige esa entrada abajo.',
    stepLevel:
      'Reproduce una pista en la grabadora y ajusta su volumen y la ganancia de entrada para que el nivel no llegue al máximo.',
    longTrack:
      'Una de las pistas seleccionadas dura más de una hora. Grabarla necesita varios cientos de megabytes de memoria.',
    start: 'Iniciar grabación',
    input: 'Entrada de audio',
    lookingForInputs: 'Buscando entradas…',
    noInput: 'No hay entradas disponibles',
    level: 'Nivel de entrada',
    chooseFolder: 'Elige una carpeta para las grabaciones',
    problemTitle: 'No se puede usar la entrada',
    problems: {
      refused:
        'mdconnect no puede oír la entrada porque se rechazó la captura de audio. Permite que mdconnect use el micrófono: en macOS, en Configuración del Sistema → Privacidad y seguridad → Micrófono; en Windows, en Configuración → Privacidad → Micrófono (con “Permitir que las aplicaciones de escritorio accedan al micrófono” activado); o, en el navegador, en la configuración del sitio.',
      stopped: 'La entrada se detuvo. Comprueba que siga conectada y elígela de nuevo.',
      processing:
        'Esta entrada sigue limpiando el sonido (cancelación de eco, supresión de ruido o ganancia automática), lo que alteraría la música. Elige una entrada de línea o una interfaz de audio USB.',
      missing:
        'Esta computadora no tiene entrada de audio. Conecta la grabadora a una entrada de línea o de micrófono, o mediante una interfaz de audio USB.',
      'not-opened':
        'No se pudo abrir la entrada. Cierra otras apps que puedan estar usándola e inténtalo de nuevo.',
      folder:
        'No se pudo abrir la carpeta para las grabaciones. Inténtalo de nuevo o elige otra carpeta.',
    },
    recording: 'Grabando',
    finishedTitle: 'Grabación terminada',
    stoppedTitle: 'Grabación detenida',
    cancel: 'Cancelar grabación',
    starting: 'Iniciando la grabadora',
    keepPlaying: (progress) => `${progress}. Deja la grabadora conectada y reproduciendo.`,
    recorded: (percent) => `Grabado ${percent}`,
    trackRecorded: 'Pista grabada',
    stopping: 'Deteniendo…',
    savedTo: (count, folder) =>
      plural(count, {
        one: `${String(count)} archivo guardado en “${folder}”`,
        other: `${String(count)} archivos guardados en “${folder}”`,
      }),
    downloads: (count) =>
      plural(count, {
        one: `${String(count)} descarga solicitada al navegador`,
        other: `${String(count)} descargas solicitadas al navegador`,
      }),
    ending: {
      done: (where) => `${where}.`,
      cancelled: (where) => `Grabación cancelada. ${where}.`,
      disconnected: (where) =>
        `Se desconectó el dispositivo. ${where}; la pista en curso no se conservó.`,
      'input-lost': (where) =>
        `La entrada de audio se detuvo, así que la grabación también. ${where}; la pista en curso no se conservó. Revisa el cable o la interfaz de audio y graba el resto de nuevo.`,
      refused: (where) =>
        `El dispositivo rechazó un comando de reproducción, así que la grabación se detuvo. ${where}.`,
      failed: (where) =>
        `La grabación se detuvo por un error inesperado. ${where}; la pista en curso no se conservó. Revisa el dispositivo y graba el resto de nuevo.`,
      'save-failed': (where) =>
        `La grabación se detuvo porque no se pudo guardar un archivo. ${where}. Revisa la carpeta y el espacio libre y graba el resto de nuevo.`,
    },
    tooLoud: (files) =>
      `La entrada tenía demasiado volumen en ${files.join(', ')}. Baja el volumen de la grabadora o la ganancia de entrada y vuelve a grabar.`,
  },

  identify: {
    selectTracks: 'Selecciona pistas para identificarlas.',
    title: (count) =>
      plural(count, { one: 'Identificar pista', other: `Identificar ${tracks(count)}` }),
    description:
      'Encuentra la canción de cada pista, revisa los títulos nuevos y aplica los que quieras conservar.',
    method: 'Cómo encontrar las canciones',
    searchByName: 'Buscar por nombre',
    desktopOnly: 'Shazam solo funciona en la app de escritorio.',
    connect:
      'Conecta la salida de línea o de audífonos de la grabadora a la entrada de audio de la computadora y elígela abajo. La grabadora reproduce cada pista desde el inicio mientras mdconnect escucha.',
    about: (minutes) =>
      plural(minutes, {
        one: `Alrededor de ${String(minutes)} minuto.`,
        other: `Alrededor de ${String(minutes)} minutos.`,
      }),
    upToAbout: (minutes) =>
      plural(minutes, {
        one: `Hasta ${String(minutes)} minuto, aproximadamente.`,
        other: `Hasta ${String(minutes)} minutos, aproximadamente.`,
      }),
    format: 'Formato de los títulos nuevos',
    consentTitle: (service) => `¿Enviar datos a ${service}?`,
    consent: {
      shazam:
        'mdconnect envía a Shazam una firma de cada fragmento de 12 segundos que escucha, creada en esta computadora, y la duración del fragmento. Este servicio de Shazam no es oficial: puede dejar de responder en cualquier momento. No se envía audio.',
      acoustid:
        'mdconnect envía a AcoustID (acoustid.org) una huella del audio que escucha, creada en esta computadora, y la duración de cada pista. No se envía audio.',
      musicbrainz:
        'mdconnect envía a MusicBrainz (musicbrainz.org) el texto de búsqueda que escribes y nada más. No se envía audio.',
    },
    agree: 'Aceptar y continuar',
    decline: 'No enviar',
    tableCaption: 'Las pistas y sus títulos nuevos',
    apply: 'Aplicar',
    currentTitle: 'Título actual',
    newTitle: 'Título nuevo',
    applyTo: (track) => `Aplicar un título nuevo a la pista ${String(track)}`,
    newTitleFor: (track) => `Título nuevo de la pista ${String(track)}`,
    savedAs: (title) => `Se guarda como “${title}”`,
    savedAsBoth: (title, fullWidth) => `Se guarda como “${title}” y “${fullWidth}”`,
    notFound: 'No reconocida',
    tooShort: 'Demasiado corta para identificarla',
    unreachable: 'No se pudo acceder al servicio',
    searchTextFor: (track) => `Texto de búsqueda de la pista ${String(track)}`,
    needsSearchText: 'Escribe un título o un artista para buscar.',
    search: 'Buscar',
    searching: 'Buscando…',
    searchFailed: 'No se pudo acceder al servicio.',
    noResults: 'No se encontró ninguna grabación.',
    resultsFor: (track) => `Resultados de la pista ${String(track)}`,
    starting: 'Iniciando…',
    listening: (progress) => `${progress} — escuchando`,
    asking: (progress, service) => `${progress} — consultando a ${service}`,
    stopping: 'Deteniendo…',
    finished: (found, total) =>
      `La escucha terminó. Canciones encontradas: ${String(found)} de ${String(total)}.`,
    stoppedTitle: 'Identificación detenida',
    notApplied: 'Los títulos nuevos no se aplicaron.',
    ending: {
      cancelled: 'Identificación cancelada. Se conservan los resultados encontrados hasta ahora.',
      disconnected: 'Se desconectó el dispositivo, así que la identificación se detuvo.',
      'input-lost':
        'La entrada de audio se detuvo, así que la identificación también. Revisa el cable o la interfaz de audio e intenta el resto de nuevo.',
      refused:
        'El dispositivo rechazó un comando de reproducción, así que la identificación se detuvo.',
      failed:
        'La identificación se detuvo por un error inesperado. Se conservan los resultados encontrados hasta ahora.',
    },
    listen: 'Identificar escuchando',
    listenRemaining: (count) =>
      plural(count, {
        one: `Identificar ${String(count)} restante escuchando`,
        other: `Identificar ${String(count)} restantes escuchando`,
      }),
    applyTitles: 'Aplicar títulos nuevos',
    nothingTicked: 'Marca una pista que tenga un título nuevo.',
    notStorable: (track) =>
      `El título nuevo de la pista ${String(track)} no tiene ningún carácter que el disco pueda guardar.`,
    alreadyApplied: 'El disco ya tiene estos títulos.',
    doesNotFit: 'Los títulos nuevos no caben en el espacio para títulos del disco.',
  },

  settings: {
    description: 'Los cambios se aplican de inmediato y se recuerdan en este dispositivo.',
    sections: {
      language: 'Idioma (Language)',
      appearance: 'Apariencia',
      titles: 'Títulos',
      uploads: 'Transferencias',
      recognition: 'Reconocimiento de canciones',
    },
    language: {
      label: 'Idioma de la app',
      system: (language) => `El mismo del sistema (${language})`,
      loadFailed: (language) =>
        `No se pudo cargar ${language}, así que el idioma no cambió. Revisa la conexión e inténtalo de nuevo, o recarga la app.`,
      unreviewed:
        'Esta traducción es automática y ningún hablante la ha revisado todavía. <link>Sugiere una corrección</link>.',
    },
    fullWidthHint:
      'Muestra los campos de título de ancho completo (japonés) al renombrar y al agregar pistas. Los títulos de ancho completo que ya están en un disco se conservan en ambos casos.',
    uploadsHint: 'La ventana Agregar pistas empieza con estas opciones.',
    modeHint: 'Las grabadoras que no pueden grabar en SP mono usan SP.',
    onlineEncoder: 'Codificador en línea',
    encoderAgreed: (host) => `Aceptaste enviar audio a ${host} para la codificación LP.`,
    encoderNotAgreed: (host) =>
      `No has aceptado enviar audio a ${host}. La ventana Agregar pistas pregunta antes de enviar archivos por primera vez.`,
    withdraw: 'Retirar consentimiento',
    withdrawFrom: (service) => `Retirar el consentimiento para ${service}`,
    recognitionHint:
      'Identificar pregunta antes de enviar datos por primera vez a cada uno de estos servicios.',
    recognitionAgreed: {
      shazam: 'Shazam: aceptaste enviarle firmas de lo que mdconnect escucha.',
      acoustid: 'AcoustID: aceptaste enviarle huellas de lo que mdconnect escucha.',
      musicbrainz: 'MusicBrainz: aceptaste enviarle el texto que buscas.',
    },
    recognitionNotAgreed: {
      shazam:
        'Shazam: no has dado tu consentimiento. Identificar pregunta antes de usar Shazam por primera vez.',
      acoustid:
        'AcoustID: no has dado tu consentimiento. Identificar pregunta antes de usar AcoustID por primera vez.',
      musicbrainz:
        'MusicBrainz: no has dado tu consentimiento. Identificar pregunta antes de la primera búsqueda.',
    },
    notSaved:
      'Este navegador no permitió que mdconnect guardara el cambio, así que solo dura hasta que se recargue o se cierre la app. Para retirar definitivamente el consentimiento al codificador en línea, borra los datos guardados de este sitio antes de recargar.',
    recognitionNotSaved:
      'Este navegador no permitió que mdconnect guardara el cambio en el reconocimiento de canciones, así que solo dura hasta que se recargue o se cierre la app. Para retirar definitivamente el consentimiento a un servicio de reconocimiento, borra los datos guardados de este sitio antes de recargar.',
  },

  appearance: {
    theme: 'Tema',
    transparency: 'Transparencia',
    system: 'Sistema',
    themeSystemHint: 'Sigue el modo claro u oscuro de tu sistema.',
    light: 'Claro',
    dark: 'Oscuro',
    transparencySystemHint: 'Sigue el ajuste de reducir transparencia de tu sistema.',
    reduced: 'Reducida',
    reducedHint: 'Paneles opacos, sin desenfoque.',
    glass: 'Vidrio',
    glassHint: 'Paneles translúcidos de vidrio.',
  },
};
