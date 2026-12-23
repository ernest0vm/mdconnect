import type { Messages } from './en';
import { es419 } from './es-419';

const { common, unsupported, about, upload, recording, identify, settings, appearance } = es419;

/** Spanish (Spain): the Latin American text with the words Spain says differently. */
export const esES: Messages = {
  ...es419,
  common: { ...common, settings: 'Ajustes' },
  unsupported: {
    ...unsupported,
    explanation:
      'mdconnect se comunica con los dispositivos MiniDisc mediante WebUSB, que este navegador no ofrece. Abre esta página por HTTPS en uno de estos navegadores, en un ordenador o un dispositivo Android (los navegadores de iPhone y iPad no ofrecen WebUSB):',
    desktopApp: 'O usa la <link>aplicación de escritorio</link>.',
  },
  about: {
    ...about,
    description:
      'Gestiona desde tu ordenador los discos de los dispositivos MiniDisc NetMD de Sony.',
  },
  guidance: {
    ...es419.guidance,
    busy: 'Cierra otras aplicaciones que puedan estar usando el dispositivo y vuelve a conectarlo.',
    unknownTitle: 'Algo ha ido mal',
  },
  disc: {
    ...es419.disc,
    inUse:
      'mdconnect no ha podido abrir el dispositivo. Si otra aplicación o pestaña del navegador lo está usando, ciérrala primero y reintenta.',
  },
  upload: {
    ...upload,
    addTracks: 'Añadir pistas',
    writeProtected:
      'El disco está protegido contra escritura. Desliza su pestaña para añadir pistas.',
    notAddedTitle: 'Archivos no añadidos',
    notAudio: (files) =>
      `No son de audio, así que no se han añadido: ${files.map((name) => `“${name}”`).join(', ')}.`,
    addMore: 'Añadir más archivos',
    needsTrack: 'Añade al menos una pista que se pueda transferir.',
    consent: (host, count) =>
      `El codificador de Sony funciona en ${host}, un servicio de aficionados al MiniDisc. ${
        count === 1
          ? 'Tu archivo se sube ahí, se codifica y se devuelve.'
          : `Tus ${String(count)} archivos se suben ahí, se codifican y se devuelven.`
      } Nada más sale de tu ordenador.`,
  },
  recording: {
    ...recording,
    stepConnect:
      'Conecta la salida de línea o de auriculares de la grabadora a la entrada de audio del ordenador.',
    problems: {
      ...recording.problems,
      refused:
        'mdconnect no puede oír la entrada porque se rechazó la captura de audio. Permite que mdconnect use el micrófono: en macOS, en Ajustes del Sistema → Privacidad y seguridad → Micrófono; en Windows, en Configuración → Privacidad → Micrófono (con “Permitir que las aplicaciones de escritorio accedan al micrófono” activado); o, en el navegador, en la configuración del sitio.',
      missing:
        'Este ordenador no tiene entrada de audio. Conecta la grabadora a una entrada de línea o de micrófono, o mediante una interfaz de audio USB.',
      'not-opened':
        'No se pudo abrir la entrada. Cierra otras aplicaciones que puedan estar usándola e inténtalo de nuevo.',
    },
  },
  identify: {
    ...identify,
    desktopOnly: 'Shazam solo funciona en la aplicación de escritorio.',
    connect:
      'Conecta la salida de línea o de auriculares de la grabadora a la entrada de audio del ordenador y elígela abajo. La grabadora reproduce cada pista desde el inicio mientras mdconnect escucha.',
    consent: {
      ...identify.consent,
      shazam:
        'mdconnect envía a Shazam una firma de cada fragmento de 12 segundos que escucha, creada en este ordenador, y la duración del fragmento. Este servicio de Shazam no es oficial: puede dejar de responder en cualquier momento. No se envía audio.',
      acoustid:
        'mdconnect envía a AcoustID (acoustid.org) una huella del audio que escucha, creada en este ordenador, y la duración de cada pista. No se envía audio.',
    },
  },
  settings: {
    ...settings,
    language: {
      ...settings.language,
      label: 'Idioma de la aplicación',
      loadFailed: (language) =>
        `No se ha podido cargar ${language}, así que el idioma no ha cambiado. Revisa la conexión e inténtalo de nuevo, o recarga la aplicación.`,
    },
    fullWidthHint:
      'Muestra los campos de título de ancho completo (japonés) al renombrar y al añadir pistas. Los títulos de ancho completo que ya están en un disco se conservan en ambos casos.',
    uploadsHint: 'La ventana Añadir pistas empieza con estas opciones.',
    encoderNotAgreed: (host) =>
      `No has aceptado enviar audio a ${host}. La ventana Añadir pistas pregunta antes de enviar archivos por primera vez.`,
    notSaved:
      'Este navegador no ha permitido que mdconnect guarde el cambio, así que solo dura hasta que se recargue o se cierre la aplicación. Para retirar definitivamente el consentimiento al codificador en línea, borra los datos guardados de este sitio antes de recargar.',
    recognitionNotSaved:
      'Este navegador no ha permitido que mdconnect guarde el cambio en el reconocimiento de canciones, así que solo dura hasta que se recargue o se cierre la aplicación. Para retirar definitivamente el consentimiento a un servicio de reconocimiento, borra los datos guardados de este sitio antes de recargar.',
  },
  appearance: {
    ...appearance,
    glass: 'Cristal',
    glassHint: 'Paneles translúcidos de cristal.',
  },
};
