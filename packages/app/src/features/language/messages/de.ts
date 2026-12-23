import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('de');

const quoted = (names: readonly string[]) => names.map((name) => `„${name}“`).join(', ');

/** "Titel" is both the track and its name in German; a track is called "Track" to tell them apart. */
const tracks = (count: number) =>
  `${String(count)} ${plural(count, { one: 'Track', other: 'Tracks' })}`;

/** German. Speaks to the user as "du". */
export const de: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'Abbrechen',
    close: 'Schließen',
    done: 'Fertig',
    tryAgain: 'Erneut versuchen',
    settings: 'Einstellungen',
  },

  shell: {
    freeSoftware: (license) => `mdconnect ist freie Software unter der Lizenz ${license}.`,
    sourceCode: 'Quellcode',
  },

  unsupported: {
    title: 'Dieser Browser kann nicht auf USB-Geräte zugreifen',
    explanation:
      'mdconnect kommuniziert über WebUSB mit MiniDisc-Geräten, und dieser Browser bietet kein WebUSB. Öffne diese Seite über HTTPS in einem dieser Browser, auf einem Computer oder Android-Gerät (Browser auf iPhone und iPad bieten kein WebUSB):',
    otherBrowsers: 'andere Chromium-basierte Browser',
    desktopApp: 'Oder verwende die <link>Desktop-App</link>.',
  },

  about: {
    title: 'Über mdconnect',
    description: 'Verwalte am Computer die Discs von MiniDisc-Geräten mit NetMD von Sony.',
    version: (version) => `Version ${version}`,
    build: (commit) => `Build ${commit}`,
    developmentBuild: 'Entwicklungs-Build',
    credits:
      'Eine Portierung von <webminidisc>webminidisc</webminidisc> von Stefano Brilli und Asivery, mit einer Portierung von <netmd>netmd-js</netmd> derselben Autoren, beide unter GPL-2.0.',
    independent:
      'mdconnect ist ein unabhängiges Open-Source-Projekt. Es ist nicht mit der Sony Corporation verbunden und wird von ihr weder unterstützt noch gesponsert. MiniDisc, NetMD und Hi-MD sind Marken von Sony.',
  },

  changelog: {
    title: 'Änderungsprotokoll',
    whatsNew: 'Neuigkeiten',
    description: 'Was sich in jeder Version von mdconnect geändert hat, die neueste zuerst.',
  },

  connect: {
    title: 'Verbinde deine MiniDisc',
    connect: 'Gerät verbinden',
    connectAnother: 'Anderes Gerät verbinden',
    connecting: 'Verbindung wird hergestellt',
    connected: (device) => `${device} verbunden.`,
    disconnected: (device) => `${device} getrennt.`,
    promptAll: 'Schließe ein NetMD- oder Hi-MD-Gerät über USB an und verbinde dich dann damit.',
    promptNetMd:
      'Schließe ein NetMD-Gerät (oder ein Hi-MD-Gerät im NetMD-Modus) über USB an und verbinde dich dann damit.',
    toPlay: 'Verbinde ein Gerät, um etwas abzuspielen.',
    toEdit: 'Verbinde ein Gerät, um seine Tracks zu sehen und zu bearbeiten.',
    noDevice: 'Kein Gerät verbunden',
    unpluggedTitle: 'Gerät getrennt',
    unplugged: (device) =>
      `${device} wurde getrennt. Klicke nach dem erneuten Anschließen auf „Gerät verbinden“ und wähle es wieder in der Liste des Browsers aus: Dieses Gerät hat keine USB-Seriennummer, deshalb merkt sich der Browser es nur, solange es angeschlossen ist.`,
  },

  chooser: {
    title: 'Gerät auswählen',
    description: 'Mehrere MiniDisc-Geräte sind angeschlossen.',
    serial: (serial) => `Seriennummer ${serial}`,
    lookIdentical:
      'Einige Geräte sehen gleich aus. Um sicherzugehen, trenne das andere Gerät, brich ab und verbinde dich erneut.',
  },

  guidance: {
    reconnect: 'Trenne das Gerät, schließe es wieder an und versuche es erneut.',
    driverTitle: 'Treiber erforderlich',
    driver:
      'Windows braucht einen USB-Treiber für dieses Gerät, bevor mdconnect es öffnen kann. Installiere ihn einmalig und schließe das Gerät dann erneut an.',
    windowsSteps: 'Schritte zur Einrichtung unter Windows',
    permissionTitle: 'Berechtigung erforderlich',
    permission:
      'Dein Benutzer hat keine Berechtigung, dieses Gerät zu öffnen. Installiere die udev-Regel von mdconnect und schließe das Gerät dann erneut an.',
    linuxSteps: 'Schritte zur Einrichtung unter Linux',
    busyTitle: 'Gerät belegt',
    busy: 'Schließe andere Apps, die das Gerät verwenden könnten, und schließe es dann erneut an.',
    notOpenedTitle: 'Das Gerät konnte nicht geöffnet werden',
    noDeviceTitle: 'Kein Gerät gefunden',
    noDevice: 'Es wurde kein unterstütztes MiniDisc-Gerät gefunden.',
    checkCable: 'Prüfe das USB-Kabel.',
    checkCableAndList: 'Prüfe das USB-Kabel und wähle das Gerät in der Liste des Browsers aus.',
    checkMode: 'Stelle sicher, dass das Gerät im NetMD- oder Hi-MD-Modus ist.',
    noHiMdYet:
      'mdconnect unterstützt den Hi-MD-Modus noch nicht; stelle das Gerät auf den NetMD-Modus um, falls es ihn hat.',
    cancelledTitle: 'Abgebrochen',
    cancelled: 'Es wurde kein Gerät ausgewählt.',
    unknownTitle: 'Etwas ist schiefgelaufen',
  },

  blocked: {
    recording: 'Warte, bis die Aufnahme fertig ist.',
    identifying: 'Warte, bis die Erkennung fertig ist.',
    saving: 'Warte, bis die laufende Änderung fertig ist.',
    changing: 'Warte, bis die laufende Änderung oder Übertragung fertig ist.',
    protectedEdit:
      'Die Disc ist schreibgeschützt. Verschiebe ihren Schieber, um sie zu bearbeiten.',
  },

  disc: {
    region: 'Disc',
    untitled: 'Disc ohne Titel',
    writeProtected: 'Schreibgeschützt',
    space: 'Speicherplatz der Disc',
    capacity: (used, free, total) => `${used} belegt · ${free} frei · ${total} insgesamt`,
    capacityText: (used, total) => `${used} von ${total} belegt`,
    rename: 'Disc umbenennen',
    blank: 'Diese Disc ist leer.',
    refresh: 'Aktualisieren',
    retry: 'Erneut versuchen',
    reading: 'Disc wird gelesen…',
    noDiscTitle: 'Keine Disc eingelegt',
    noDisc: 'Lege eine MiniDisc ein und aktualisiere dann.',
    inUseTitle: 'Gerät wird verwendet',
    inUse:
      'mdconnect konnte das Gerät nicht öffnen. Falls eine andere App oder ein anderer Browser-Tab es verwendet, schließe dies zuerst und versuche es dann erneut.',
    hiMdTitle: 'Dieses Gerät kann nicht gelesen werden',
    hiMd: 'Das Gerät ist im Hi-MD-Modus. mdconnect kann Discs im Hi-MD-Modus noch nicht lesen; stelle das Gerät auf den NetMD-Modus um, falls es ihn hat, und versuche es dann erneut.',
    readFailedTitle: 'Die Disc konnte nicht gelesen werden',
    readFailed:
      'Das Gerät hat beim Lesen der Disc nicht mehr geantwortet. Prüfe Disc und Kabel und versuche es dann erneut.',
  },

  tracks: {
    region: 'Tracks',
    listLabel: 'Trackliste',
    actionsLabel: 'Track-Aktionen',
    actions: {
      rename: 'Umbenennen',
      moveUp: 'Nach oben',
      moveDown: 'Nach unten',
      group: 'Gruppieren',
      delete: 'Löschen',
      record: 'Aufnehmen',
      identify: 'Erkennen',
    },
    clearSelection: 'Auswahl aufheben',
    selected: (count) =>
      count === 0
        ? 'Kein Track ausgewählt'
        : plural(count, {
            one: `${String(count)} Track ausgewählt`,
            other: `${String(count)} Tracks ausgewählt`,
          }),
    hint: 'Wähle Tracks aus, um sie zu bearbeiten, oder ziehe einen Track, um ihn zu verschieben.',
    columns: {
      selected: 'Auswahl',
      play: 'Wiedergabe',
      title: 'Titel',
      duration: 'Dauer',
      mode: 'Modus',
    },
    untitled: 'Ohne Titel',
    unknownMode: 'Unbekannter Modus',
    mono: (mode) => `${mode} mono`,
    name: (track) => `Track ${String(track)}`,
    progress: (position, total, title) =>
      `Track ${String(position)} von ${String(total)}: „${title}“`,
    row: (track, title) => `Track ${String(track)}: ${title}`,
    select: (track) => `Track ${String(track)} auswählen`,
    play: (track) => `Track ${String(track)} abspielen`,
    pause: (track) => `Track ${String(track)} pausieren, wird abgespielt`,
    resume: (track) => `Track ${String(track)} fortsetzen, pausiert`,
    renameGroup: 'Gruppe umbenennen',
    ungroup: 'Gruppierung aufheben',
    first: 'Das ist der erste Track.',
    last: 'Das ist der letzte Track.',
  },

  player: {
    label: 'Player',
    previous: 'Vorheriger Track',
    play: 'Abspielen',
    pause: 'Pause',
    stop: 'Stopp',
    next: 'Nächster Track',
    states: {
      ready: 'Gestoppt',
      playing: 'Wiedergabe',
      paused: 'Pausiert',
      fastForward: 'Vorspulen',
      rewind: 'Zurückspulen',
      readingTOC: 'Disc wird gelesen',
      noDisc: 'Keine Disc',
      discBlank: 'Leere Disc',
      readyForTransfer: 'Bereit zur Übertragung',
      unknown: 'Unbekannter Status',
    },
    noStatus: 'Das Gerät meldet keinen Status',
    announcement: (state, track, title) => `${state}: Track ${String(track)}, ${title}`,
    waitForRead: 'Warte, bis die Disc gelesen ist.',
    notReadable: 'Das Gerät kann nicht gelesen werden und daher nichts abspielen.',
    insertDisc: 'Lege eine Disc ein, um sie abzuspielen.',
    refused: 'Das Gerät hat den Befehl nicht angenommen.',
    noAnswer: 'Das Gerät antwortet nicht mehr. Prüfe das Kabel und versuche es dann erneut.',
  },

  editing: {
    groupEmpty: 'Wähle die Tracks aus, die du gruppieren möchtest.',
    groupNotConsecutive: 'Wähle aufeinanderfolgende Tracks aus, um sie zu gruppieren.',
    groupAlready: 'Einige der ausgewählten Tracks sind bereits in einer Gruppe.',
    saving: 'Änderungen werden gespeichert…',
    saved:
      'Gespeichert. Das Gerät schreibt die Änderungen auf die Disc, wenn es stoppt oder die Disc ausgeworfen wird.',
    notSavedTitle: 'Änderung nicht gespeichert',
    refused:
      'Das Gerät hat die Änderung abgelehnt, sie konnte also nicht gespeichert werden. Die Disc wird so angezeigt, wie das Gerät sie meldet.',
    unsupportedTitle:
      'Der Titel enthält Zeichen, die die Disc nicht speichern kann, deshalb wurde nichts gespeichert. Bearbeite den Titel und versuche es erneut.',
    failed:
      'Das Gerät hat beim Speichern der Änderung nicht mehr geantwortet. Die Disc wird so angezeigt, wie das Gerät sie meldet; prüfe sie, bevor du es erneut versuchst.',
    noRoom:
      'Auf der Disc ist kein Platz für diese Titel und Gruppen, deshalb wurde nichts geändert. Kürze einige Titel und versuche es erneut.',
  },

  titles: {
    renameTrack: (track) => `Track ${String(track)} umbenennen`,
    groupTracks: (count) => `${tracks(count)} gruppieren`,
    stores: 'Die Disc speichert Buchstaben ohne Akzente, Ziffern und halbbreite Katakana.',
    storesFullWidth: 'Ein vollbreiter Titel kann japanischen Text enthalten.',
    title: 'Titel',
    fullWidth: 'Vollbreiter Titel (optional)',
    savedAs: 'Wird als „<stored></stored>“ gespeichert.',
    left: (characters) => `Noch ${String(characters)} Zeichen auf der Disc frei.`,
    fullWidthLeft: (characters) =>
      plural(characters, {
        one: `Noch ${String(characters)} vollbreites Zeichen auf der Disc frei.`,
        other: `Noch ${String(characters)} vollbreite Zeichen auf der Disc frei.`,
      }),
    groupNeedsTitle: 'Eine Gruppe braucht einen Titel.',
    doesNotFit:
      'Dieser Titel passt nicht in den Platz, der auf der Disc noch frei ist. Kürze ihn, um ihn zu speichern.',
  },

  erase: {
    deleteTitle: (count) => `${tracks(count)} löschen?`,
    deleteWarning: (count) =>
      plural(count, {
        one: `${String(count)} Track wird von der Disc gelöscht. Das kann nicht rückgängig gemacht werden.`,
        other: `${String(count)} Tracks werden von der Disc gelöscht. Das kann nicht rückgängig gemacht werden.`,
      }),
    deleteConfirm: (count) => `${tracks(count)} löschen`,
    wipe: 'Gesamte Disc löschen',
    wipeTitle: (disc) => `Alles auf „${disc}“ löschen?`,
    wipeWarning:
      'Alle Tracks und alle Namen (von Disc, Gruppen und Tracks) werden von dieser Disc gelöscht. Das kann nicht rückgängig gemacht werden.',
  },

  menu: {
    more: 'Mehr',
    exportCsv: 'Titel als CSV exportieren',
    importCsv: 'Titel aus CSV importieren',
    about: 'Über',
    exit: 'Beenden',
    support: 'Hilfe und häufige Fragen',
    source: 'Quellcode auf GitHub',
    donate: 'Spenden',
    noDiscRead: 'Es wurde keine Disc gelesen.',
    writeProtected: 'Die Disc ist schreibgeschützt.',
  },

  import: {
    title: 'Titel importieren',
    from: (file) => `Aus „${file}“. Es wird nichts geschrieben, bis du importierst.`,
    counts: (file, disc) => `Die Datei beschreibt ${tracks(file)}; die Disc hat ${tracks(disc)}.`,
    ignored: (numbers) =>
      plural(numbers.length, {
        one: `Track ${list(numbers.map(String))} aus der Datei wird ignoriert.`,
        other: `Die Tracks ${list(numbers.map(String))} aus der Datei werden ignoriert.`,
      }),
    allMatch: 'Alle Tracks der Datei stimmen mit der Disc überein.',
    mismatches:
      'Diese Tracks stimmen nicht überein. Kreuze die an, die trotzdem einen Titel bekommen sollen.',
    mismatch: (track, file, disc) =>
      `Track ${String(track)}: Die Datei nennt ${file}, die Disc hat ${disc}.`,
    noDuration: 'keine Dauer',
    failedTitle: 'Datei nicht importiert',
    notATitleList: (file) =>
      `„${file}“ ist keine Titelliste, die mdconnect lesen kann: Sie braucht die Spalten der CSV-Datei von webminidisc.`,
    unreadable: (file) => `„${file}“ konnte nicht gelesen werden. Wähle die Datei erneut aus.`,
  },

  upload: {
    addTracks: 'Tracks hinzufügen',
    description:
      'Es wird nichts geschrieben, bis du überträgst. Neue Tracks kommen hinter den letzten Track der Disc.',
    writeProtected:
      'Die Disc ist schreibgeschützt. Verschiebe ihren Schieber, um Tracks hinzuzufügen.',
    notAddedTitle: 'Dateien nicht hinzugefügt',
    notAudio: (files) => `Keine Audiodateien, daher nicht hinzugefügt: ${quoted(files)}.`,
    recordingMode: 'Aufnahmemodus',
    lpEncoder: 'LP-Encoder',
    encoders: {
      'built-in': 'Integriert, offline',
      online: 'Von Sony, online',
    },
    builtInHint:
      'Der integrierte Encoder arbeitet offline, seine Qualität ist aber geringer als die des Encoders von Sony.',
    onlineHint: (host) => `Deine Audiodateien werden zum Encodieren an ${host} gesendet.`,
    titlesFrom: 'Titel übernehmen aus',
    titleSources: {
      file: 'Dateiname',
      title: 'Titel',
      'album-title': 'Album – Titel',
      'artist-title': 'Interpret – Titel',
      'title-artist': 'Titel – Interpret',
      'artist-album-title': 'Interpret – Album – Titel',
    },
    fullWidthTitles: 'Vollbreite Titel',
    replayGain: 'ReplayGain verwenden',
    listLabel: 'Tracks zum Übertragen',
    titleOf: (track) => `Titel von Track ${String(track)}`,
    fullWidthTitleOf: (track) => `Vollbreiter Titel von Track ${String(track)}`,
    moveUp: (track) => `Track ${String(track)} nach oben`,
    moveDown: (track) => `Track ${String(track)} nach unten`,
    remove: (track) => `Track ${String(track)} entfernen`,
    reading: 'Wird gelesen…',
    already: (mode) => `Bereits ${mode}`,
    willBeSkipped: (reason) => `Wird übersprungen: ${reason}`,
    skipped: (title, reason) => `„${title}“ übersprungen: ${reason}.`,
    skipReasons: {
      unreadable: 'die Datei konnte nicht gelesen werden',
      'not-decodable': 'die Datei konnte nicht decodiert werden',
      'not-supported': 'dieser Dateityp kann nicht übertragen werden',
      'online-encoder-unavailable': 'der Online-Encoder ist nicht verfügbar',
      'encoder-failed': 'die Datei konnte nicht encodiert werden',
      empty: 'die Datei enthält keinen Ton',
    },
    addMore: 'Weitere Dateien hinzufügen',
    timeNeeded: 'Benötigte Zeit auf der Disc',
    time: (needed, free) => `${needed} benötigt, ${free} frei`,
    inSpTime: (time) => `${time} (in SP-Zeit)`,
    titlesShortened:
      'Einige Titel passen nicht in den Platz der Disc für Titel und werden gekürzt.',
    needsTrack: 'Füge mindestens einen Track hinzu, der übertragen werden kann.',
    readingFiles: 'Dateien werden gelesen…',
    doesNotFit:
      'Die Tracks passen nicht in die freie Zeit. Wähle einen Langspielmodus oder entferne Tracks.',
    consentTitle: (host) => `Deine Dateien an ${host} senden?`,
    consent: (host, count) =>
      `Der Encoder von Sony läuft auf ${host}, einem Dienst von MiniDisc-Fans. ${
        count === 1
          ? 'Deine Datei wird dorthin hochgeladen, encodiert und zurückgeschickt.'
          : `Deine ${String(count)} Dateien werden dorthin hochgeladen, encodiert und zurückgeschickt.`
      } Sonst verlässt nichts deinen Computer.`,
    sendAndUpload: 'Senden und übertragen',
    useBuiltIn: 'Integrierten Encoder verwenden',
    upload: (count) => (count === 1 ? 'Track übertragen' : `${tracks(count)} übertragen`),
    uploading: 'Übertragung läuft',
    finishedTitle: 'Übertragung beendet',
    cancel: 'Übertragung abbrechen',
    keepConnected: (progress) => `${progress}. Lass das Gerät angeschlossen.`,
    converting: (percent) => `Umwandlung ${percent}`,
    conversion: 'Umwandlung',
    writing: 'Schreiben auf die Disc',
    writingShare: (percent) => `Schreiben auf die Disc ${percent}`,
    stopping: 'Stoppt nach dem aktuellen Track…',
    saved:
      'Das Gerät schreibt die neuen Tracks auf die Disc, wenn es stoppt oder die Disc ausgeworfen wird.',
    uploaded: (count) => `${tracks(count)} übertragen.`,
    cancelledBefore: (title) => `Vor „${title}“ abgebrochen.`,
    notUploaded: (titles) =>
      `Nicht übertragen, weil das Gerät nicht mehr geantwortet oder den Track abgelehnt hat: ${quoted(titles)}.`,
    unreachable: 'Es wurde nichts übertragen: Das Gerät war nicht erreichbar.',
    unexpected:
      'Die Übertragung wurde unerwartet beendet. Aktualisiere, um zu sehen, was auf der Disc angekommen ist.',
  },

  recording: {
    selectTracks: 'Wähle Tracks aus, um sie aufzunehmen.',
    title: (count) => (count === 1 ? 'Track aufnehmen' : `${tracks(count)} aufnehmen`),
    description:
      'Der Rekorder spielt jeden Track ab, während mdconnect ihn aufnimmt. Das dauert also so lange wie die Tracks selbst.',
    stepConnect:
      'Verbinde den Line- oder Kopfhörerausgang des Rekorders mit dem Audioeingang des Computers.',
    stepChoose: 'Wähle diesen Eingang unten aus.',
    stepLevel:
      'Spiele einen Track auf dem Rekorder ab und stelle Lautstärke und Eingangsverstärkung so ein, dass der Pegel unter dem Maximum bleibt.',
    longTrack:
      'Ein ausgewählter Track ist länger als eine Stunde. Seine Aufnahme braucht mehrere Hundert Megabyte Arbeitsspeicher.',
    start: 'Aufnahme starten',
    input: 'Audioeingang',
    lookingForInputs: 'Eingänge werden gesucht…',
    noInput: 'Kein Eingang verfügbar',
    level: 'Eingangspegel',
    chooseFolder: 'Ordner für die Aufnahmen auswählen',
    problemTitle: 'Der Eingang kann nicht verwendet werden',
    problems: {
      refused:
        'mdconnect kann den Eingang nicht hören, weil die Audioaufnahme abgelehnt wurde. Erlaube mdconnect den Zugriff auf das Mikrofon: unter macOS in Systemeinstellungen → Datenschutz & Sicherheit → Mikrofon; unter Windows in Einstellungen → Datenschutz → Mikrofon (mit aktiviertem „Desktop-Apps den Zugriff auf Ihr Mikrofon erlauben“); oder im Browser in den Einstellungen der Website.',
      stopped:
        'Der Eingang liefert nichts mehr. Prüfe, ob er noch angeschlossen ist, und wähle ihn erneut aus.',
      processing:
        'Dieser Eingang bearbeitet den Ton weiterhin (Echounterdrückung, Rauschunterdrückung oder automatische Verstärkung), was die Musik verändern würde. Wähle stattdessen einen Line-Eingang oder ein USB-Audiointerface.',
      missing:
        'Dieser Computer hat keinen Audioeingang. Schließe den Rekorder an einen Line- oder Mikrofoneingang oder über ein USB-Audiointerface an.',
      'not-opened':
        'Der Eingang konnte nicht geöffnet werden. Schließe andere Apps, die ihn verwenden könnten, und versuche es dann erneut.',
      folder:
        'Der Ordner für die Aufnahmen konnte nicht geöffnet werden. Versuche es erneut oder wähle einen anderen Ordner.',
    },
    recording: 'Aufnahme läuft',
    finishedTitle: 'Aufnahme beendet',
    stoppedTitle: 'Aufnahme gestoppt',
    cancel: 'Aufnahme abbrechen',
    starting: 'Rekorder wird gestartet',
    keepPlaying: (progress) => `${progress}. Lass den Rekorder angeschlossen und weiter abspielen.`,
    recorded: (percent) => `Aufgenommen ${percent}`,
    trackRecorded: 'Aufgenommener Anteil des Tracks',
    stopping: 'Wird gestoppt…',
    savedTo: (count, folder) =>
      plural(count, {
        one: `${String(count)} Datei in „${folder}“ gespeichert`,
        other: `${String(count)} Dateien in „${folder}“ gespeichert`,
      }),
    downloads: (count) =>
      plural(count, {
        one: `${String(count)} Download beim Browser angefordert`,
        other: `${String(count)} Downloads beim Browser angefordert`,
      }),
    ending: {
      done: (where) => `${where}.`,
      cancelled: (where) => `Aufnahme abgebrochen. ${where}.`,
      disconnected: (where) =>
        `Das Gerät wurde getrennt. ${where}; der laufende Track wurde nicht gespeichert.`,
      'input-lost': (where) =>
        `Der Audioeingang liefert nichts mehr, deshalb wurde die Aufnahme gestoppt. ${where}; der laufende Track wurde nicht gespeichert. Prüfe das Kabel oder das Audiointerface und nimm den Rest erneut auf.`,
      refused: (where) =>
        `Das Gerät hat einen Wiedergabebefehl abgelehnt, deshalb wurde die Aufnahme gestoppt. ${where}.`,
      failed: (where) =>
        `Die Aufnahme wurde wegen eines unerwarteten Fehlers gestoppt. ${where}; der laufende Track wurde nicht gespeichert. Prüfe das Gerät und nimm den Rest erneut auf.`,
      'save-failed': (where) =>
        `Die Aufnahme wurde gestoppt, weil eine Datei nicht gespeichert werden konnte. ${where}. Prüfe den Ordner und den freien Speicherplatz und nimm den Rest erneut auf.`,
    },
    tooLoud: (files) =>
      `Der Eingang war zu laut in ${files.join(', ')}. Verringere die Lautstärke des Rekorders oder die Eingangsverstärkung und nimm erneut auf.`,
  },

  identify: {
    selectTracks: 'Wähle Tracks aus, um sie zu erkennen.',
    title: (count) => (count === 1 ? 'Track erkennen' : `${tracks(count)} erkennen`),
    description:
      'Finde den Song jedes Tracks, prüfe die neuen Titel und übernimm die, die du behalten möchtest.',
    method: 'So werden die Songs gefunden',
    searchByName: 'Nach Namen suchen',
    desktopOnly: 'Shazam funktioniert nur in der Desktop-App.',
    connect:
      'Verbinde den Line- oder Kopfhörerausgang des Rekorders mit dem Audioeingang des Computers und wähle ihn unten aus. Der Rekorder spielt jeden Track von Anfang an ab, während mdconnect zuhört.',
    about: (minutes) =>
      plural(minutes, {
        one: `Etwa ${String(minutes)} Minute.`,
        other: `Etwa ${String(minutes)} Minuten.`,
      }),
    upToAbout: (minutes) =>
      plural(minutes, {
        one: `Bis zu etwa ${String(minutes)} Minute.`,
        other: `Bis zu etwa ${String(minutes)} Minuten.`,
      }),
    format: 'Format der neuen Titel',
    consentTitle: (service) => `Daten an ${service} senden?`,
    consent: {
      shazam:
        'mdconnect sendet Shazam eine auf diesem Computer erstellte Signatur jedes gehörten 12-Sekunden-Ausschnitts und dessen Länge. Dieser Shazam-Dienst ist inoffiziell: Er kann jederzeit aufhören zu antworten. Es werden keine Audiodaten gesendet.',
      acoustid:
        'mdconnect sendet AcoustID (acoustid.org) einen auf diesem Computer erstellten Fingerabdruck der gehörten Audiodaten und die Länge jedes Tracks. Es werden keine Audiodaten gesendet.',
      musicbrainz:
        'mdconnect sendet MusicBrainz (musicbrainz.org) den Suchtext, den du eingibst, und sonst nichts. Es werden keine Audiodaten gesendet.',
    },
    agree: 'Zustimmen und fortfahren',
    decline: 'Nicht senden',
    tableCaption: 'Die Tracks und ihre neuen Titel',
    apply: 'Übernehmen',
    currentTitle: 'Aktueller Titel',
    newTitle: 'Neuer Titel',
    applyTo: (track) => `Neuen Titel für Track ${String(track)} übernehmen`,
    newTitleFor: (track) => `Neuer Titel für Track ${String(track)}`,
    savedAs: (title) => `Wird als „${title}“ gespeichert`,
    savedAsBoth: (title, fullWidth) => `Wird als „${title}“ und „${fullWidth}“ gespeichert`,
    notFound: 'Nicht erkannt',
    tooShort: 'Zu kurz zum Erkennen',
    unreachable: 'Der Dienst war nicht erreichbar',
    searchTextFor: (track) => `Suchtext für Track ${String(track)}`,
    needsSearchText: 'Gib einen Titel oder Interpreten ein, um zu suchen.',
    search: 'Suchen',
    searching: 'Suche läuft…',
    searchFailed: 'Der Dienst war nicht erreichbar.',
    noResults: 'Keine Aufnahmen gefunden.',
    resultsFor: (track) => `Ergebnisse für Track ${String(track)}`,
    starting: 'Wird gestartet…',
    listening: (progress) => `${progress} — hört zu`,
    asking: (progress, service) => `${progress} — Anfrage an ${service}`,
    stopping: 'Wird gestoppt…',
    finished: (found, total) =>
      `Anhören beendet. Gefundene Titel: ${String(found)} von ${String(total)}.`,
    stoppedTitle: 'Erkennung gestoppt',
    notApplied: 'Die neuen Titel wurden nicht übernommen.',
    ending: {
      cancelled: 'Erkennung abgebrochen. Die bisher gefundenen Ergebnisse bleiben erhalten.',
      disconnected: 'Das Gerät wurde getrennt, deshalb wurde die Erkennung gestoppt.',
      'input-lost':
        'Der Audioeingang liefert nichts mehr, deshalb wurde die Erkennung gestoppt. Prüfe das Kabel oder das Audiointerface und versuche es mit dem Rest erneut.',
      refused:
        'Das Gerät hat einen Wiedergabebefehl abgelehnt, deshalb wurde die Erkennung gestoppt.',
      failed:
        'Die Erkennung wurde wegen eines unerwarteten Fehlers gestoppt. Die bisher gefundenen Ergebnisse bleiben erhalten.',
    },
    listen: 'Durch Zuhören erkennen',
    listenRemaining: (count) =>
      plural(count, {
        one: `${String(count)} übrigen Track durch Zuhören erkennen`,
        other: `${String(count)} übrige Tracks durch Zuhören erkennen`,
      }),
    applyTitles: 'Neue Titel übernehmen',
    nothingTicked: 'Kreuze einen Track an, der einen neuen Titel hat.',
    notStorable: (track) =>
      `Der neue Titel für Track ${String(track)} enthält kein Zeichen, das die Disc speichern kann.`,
    alreadyApplied: 'Die Disc hat diese Titel bereits.',
    doesNotFit: 'Die neuen Titel passen nicht in den Platz der Disc für Titel.',
  },

  settings: {
    description: 'Änderungen gelten sofort und werden auf diesem Gerät gespeichert.',
    sections: {
      language: 'Sprache (Language)',
      appearance: 'Darstellung',
      titles: 'Titel',
      uploads: 'Übertragungen',
      recognition: 'Musikerkennung',
    },
    language: {
      label: 'Sprache der App',
      system: (language) => `Wie das System (${language})`,
      loadFailed: (language) =>
        `${language} konnte nicht geladen werden, deshalb hat sich die Sprache nicht geändert. Prüfe die Verbindung und versuche es erneut oder lade die App neu.`,
      unreviewed:
        'Diese Übersetzung wurde automatisch erstellt und noch von niemandem geprüft, der die Sprache spricht. <link>Korrektur vorschlagen</link>.',
    },
    fullWidthHint:
      'Zeigt die Felder für vollbreite (japanische) Titel beim Umbenennen und beim Hinzufügen von Tracks. Vollbreite Titel, die schon auf einer Disc sind, bleiben in jedem Fall erhalten.',
    uploadsHint: 'Das Fenster „Tracks hinzufügen“ öffnet sich mit dieser Auswahl.',
    modeHint: 'Rekorder, die kein SP mono aufnehmen können, verwenden SP.',
    onlineEncoder: 'Online-Encoder',
    encoderAgreed: (host) =>
      `Du hast zugestimmt, Audiodaten für das LP-Encodieren an ${host} zu senden.`,
    encoderNotAgreed: (host) =>
      `Du hast nicht zugestimmt, Audiodaten an ${host} zu senden. Das Fenster „Tracks hinzufügen“ fragt, bevor zum ersten Mal Dateien gesendet werden.`,
    withdraw: 'Zustimmung widerrufen',
    withdrawFrom: (service) => `Zustimmung für ${service} widerrufen`,
    recognitionHint:
      '„Erkennen“ fragt, bevor zum ersten Mal Daten an einen dieser Dienste gesendet werden.',
    recognitionAgreed: {
      shazam: 'Shazam: Du hast zugestimmt, Signaturen von dem zu senden, was mdconnect hört.',
      acoustid:
        'AcoustID: Du hast zugestimmt, Fingerabdrücke von dem zu senden, was mdconnect hört.',
      musicbrainz: 'MusicBrainz: Du hast zugestimmt, deinen Suchtext zu senden.',
    },
    recognitionNotAgreed: {
      shazam:
        'Shazam: Du hast nicht zugestimmt. „Erkennen“ fragt, bevor Shazam zum ersten Mal verwendet wird.',
      acoustid:
        'AcoustID: Du hast nicht zugestimmt. „Erkennen“ fragt, bevor AcoustID zum ersten Mal verwendet wird.',
      musicbrainz: 'MusicBrainz: Du hast nicht zugestimmt. „Erkennen“ fragt vor der ersten Suche.',
    },
    notSaved:
      'Dieser Browser hat mdconnect die Änderung nicht speichern lassen, sie gilt also nur, bis die App neu geladen oder geschlossen wird. Um die Zustimmung für den Online-Encoder dauerhaft zu widerrufen, lösche vor dem Neuladen die gespeicherten Daten dieser Website.',
    recognitionNotSaved:
      'Dieser Browser hat mdconnect die Änderung an der Musikerkennung nicht speichern lassen, sie gilt also nur, bis die App neu geladen oder geschlossen wird. Um die Zustimmung für einen Erkennungsdienst dauerhaft zu widerrufen, lösche vor dem Neuladen die gespeicherten Daten dieser Website.',
  },

  appearance: {
    theme: 'Design',
    transparency: 'Transparenz',
    system: 'System',
    themeSystemHint: 'Folgt dem hellen oder dunklen Modus deines Systems.',
    light: 'Hell',
    dark: 'Dunkel',
    transparencySystemHint: 'Folgt der Systemeinstellung zum Reduzieren der Transparenz.',
    reduced: 'Reduziert',
    reducedHint: 'Undurchsichtige Flächen ohne Unschärfe.',
    glass: 'Glas',
    glassHint: 'Durchscheinende Glasflächen.',
  },
};
