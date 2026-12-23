import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('fr');

const quoted = (names: readonly string[]) => names.map((name) => `« ${name} »`).join(', ');

const tracks = (count: number) =>
  `${String(count)} ${plural(count, { one: 'piste', other: 'pistes' })}`;

/** French. Speaks to the user as "vous". */
export const fr: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'Annuler',
    close: 'Fermer',
    done: 'Terminé',
    tryAgain: 'Réessayer',
    settings: 'Réglages',
  },

  shell: {
    freeSoftware: (license) => `mdconnect est un logiciel libre sous licence ${license}.`,
    sourceCode: 'Code source',
  },

  unsupported: {
    title: 'Ce navigateur ne peut pas accéder aux appareils USB',
    explanation:
      'mdconnect communique avec les appareils MiniDisc par WebUSB, que ce navigateur ne propose pas. Ouvrez cette page en HTTPS dans l’un de ces navigateurs, sur un ordinateur ou un appareil Android (les navigateurs sur iPhone et iPad ne proposent pas WebUSB) :',
    otherBrowsers: 'autres navigateurs basés sur Chromium',
    desktopApp: 'Ou utilisez l’<link>application de bureau</link>.',
  },

  about: {
    title: 'À propos de mdconnect',
    description: 'Gérez depuis votre ordinateur les disques des appareils MiniDisc NetMD de Sony.',
    version: (version) => `Version ${version}`,
    build: (commit) => `Build ${commit}`,
    developmentBuild: 'Version de développement',
    credits:
      'Une adaptation de <webminidisc>webminidisc</webminidisc>, de Stefano Brilli et Asivery, qui utilise une adaptation de <netmd>netmd-js</netmd>, des mêmes auteurs, tous deux sous GPL-2.0.',
    independent:
      'mdconnect est un projet open source indépendant. Il n’est ni affilié à Sony Corporation, ni approuvé ou sponsorisé par elle. MiniDisc, NetMD et Hi-MD sont des marques de Sony.',
  },

  changelog: {
    title: 'Journal des modifications',
    whatsNew: 'Nouveautés',
    description:
      'Ce qui a changé dans chaque version de mdconnect, de la plus récente à la plus ancienne.',
  },

  connect: {
    title: 'Connectez votre MiniDisc',
    connect: 'Connecter un appareil',
    connectAnother: 'Connecter un autre appareil',
    connecting: 'Connexion',
    connected: (device) => `${device} : connecté.`,
    disconnected: (device) => `${device} : déconnecté.`,
    promptAll: 'Branchez un appareil NetMD ou Hi-MD en USB, puis connectez-vous-y.',
    promptNetMd:
      'Branchez un appareil NetMD (ou un appareil Hi-MD en mode NetMD) en USB, puis connectez-vous-y.',
    toPlay: 'Connectez un appareil pour lire un disque.',
    toEdit: 'Connectez un appareil pour voir et modifier ses pistes.',
    noDevice: 'Aucun appareil connecté',
    unpluggedTitle: 'Appareil débranché',
    unplugged: (device) =>
      `${device} a été débranché. Après l’avoir rebranché, cliquez sur Connecter un appareil et choisissez-le de nouveau dans la liste du navigateur : cet appareil n’a pas de numéro de série USB, le navigateur ne s’en souvient donc que tant qu’il reste branché.`,
  },

  chooser: {
    title: 'Choisissez un appareil',
    description: 'Plusieurs appareils MiniDisc sont connectés.',
    serial: (serial) => `n° de série ${serial}`,
    lookIdentical:
      'Certains appareils semblent identiques. Pour être sûr, débranchez l’autre appareil, puis annulez et reconnectez-vous.',
  },

  guidance: {
    reconnect: 'Débranchez l’appareil, rebranchez-le et réessayez.',
    driverTitle: 'Pilote nécessaire',
    driver:
      'Windows a besoin d’un pilote USB pour cet appareil avant que mdconnect puisse l’ouvrir. Installez-le une fois, puis rebranchez l’appareil.',
    windowsSteps: 'Étapes de configuration pour Windows',
    permissionTitle: 'Autorisation nécessaire',
    permission:
      'Votre utilisateur n’a pas l’autorisation d’ouvrir cet appareil. Installez la règle udev de mdconnect, puis rebranchez l’appareil.',
    linuxSteps: 'Étapes de configuration pour Linux',
    busyTitle: 'Appareil occupé',
    busy: 'Fermez les autres applications susceptibles d’utiliser l’appareil, puis rebranchez-le.',
    notOpenedTitle: 'Impossible d’ouvrir l’appareil',
    noDeviceTitle: 'Aucun appareil trouvé',
    noDevice: 'Aucun appareil MiniDisc compatible n’a été trouvé.',
    checkCable: 'Vérifiez le câble USB.',
    checkCableAndList:
      'Vérifiez le câble USB et choisissez l’appareil dans la liste du navigateur.',
    checkMode: 'Assurez-vous que l’appareil est en mode NetMD ou Hi-MD.',
    noHiMdYet:
      'mdconnect ne prend pas encore en charge le mode Hi-MD ; passez l’appareil en mode NetMD s’il le propose.',
    cancelledTitle: 'Annulé',
    cancelled: 'Aucun appareil n’a été choisi.',
    unknownTitle: 'Un problème est survenu',
  },

  blocked: {
    recording: 'Attendez la fin de l’enregistrement.',
    identifying: 'Attendez la fin de l’identification.',
    saving: 'Attendez la fin de la modification en cours.',
    changing: 'Attendez la fin de la modification ou du transfert en cours.',
    protectedEdit: 'Le disque est protégé en écriture. Faites glisser son taquet pour le modifier.',
  },

  disc: {
    region: 'Disque',
    untitled: 'Disque sans titre',
    writeProtected: 'Protégé en écriture',
    space: 'Espace du disque',
    capacity: (used, free, total) => `${used} utilisés · ${free} libres · ${total} au total`,
    capacityText: (used, total) => `${used} utilisés sur ${total}`,
    rename: 'Renommer le disque',
    blank: 'Ce disque est vierge.',
    refresh: 'Actualiser',
    retry: 'Réessayer',
    reading: 'Lecture du disque…',
    noDiscTitle: 'Aucun disque inséré',
    noDisc: 'Insérez un MiniDisc, puis actualisez.',
    inUseTitle: 'Appareil en cours d’utilisation',
    inUse:
      'mdconnect n’a pas pu ouvrir l’appareil. Si une autre application ou un autre onglet du navigateur l’utilise, fermez-le d’abord, puis réessayez.',
    hiMdTitle: 'Impossible de lire cet appareil',
    hiMd: 'L’appareil est en mode Hi-MD. mdconnect ne peut pas encore lire les disques en mode Hi-MD ; passez l’appareil en mode NetMD s’il le propose, puis réessayez.',
    readFailedTitle: 'Impossible de lire le disque',
    readFailed:
      'L’appareil a cessé de répondre pendant la lecture du disque. Vérifiez le disque et le câble, puis réessayez.',
  },

  tracks: {
    region: 'Pistes',
    listLabel: 'Liste des pistes',
    actionsLabel: 'Actions sur les pistes',
    actions: {
      rename: 'Renommer',
      moveUp: 'Monter',
      moveDown: 'Descendre',
      group: 'Grouper',
      delete: 'Supprimer',
      record: 'Enregistrer',
      identify: 'Identifier',
    },
    clearSelection: 'Désélectionner',
    selected: (count) =>
      count === 0
        ? 'Aucune piste sélectionnée'
        : plural(count, {
            one: `${String(count)} piste sélectionnée`,
            other: `${String(count)} pistes sélectionnées`,
          }),
    hint: 'Sélectionnez des pistes pour les modifier, ou faites glisser une piste pour la déplacer.',
    columns: {
      selected: 'Sélection',
      play: 'Lire',
      title: 'Titre',
      duration: 'Durée',
      mode: 'Mode',
    },
    untitled: 'Sans titre',
    unknownMode: 'Mode inconnu',
    mono: (mode) => `${mode} mono`,
    name: (track) => `Piste ${String(track)}`,
    progress: (position, total, title) =>
      `Piste ${String(position)} sur ${String(total)} : « ${title} »`,
    row: (track, title) => `Piste ${String(track)} : ${title}`,
    select: (track) => `Sélectionner la piste ${String(track)}`,
    play: (track) => `Lire la piste ${String(track)}`,
    pause: (track) => `Mettre en pause la piste ${String(track)}, en lecture`,
    resume: (track) => `Reprendre la piste ${String(track)}, en pause`,
    renameGroup: 'Renommer le groupe',
    ungroup: 'Dégrouper',
    first: 'C’est la première piste.',
    last: 'C’est la dernière piste.',
  },

  player: {
    label: 'Lecteur',
    previous: 'Piste précédente',
    play: 'Lire',
    pause: 'Pause',
    stop: 'Arrêter',
    next: 'Piste suivante',
    states: {
      ready: 'À l’arrêt',
      playing: 'Lecture',
      paused: 'En pause',
      fastForward: 'Avance rapide',
      rewind: 'Retour rapide',
      readingTOC: 'Lecture du sommaire du disque',
      noDisc: 'Aucun disque',
      discBlank: 'Disque vierge',
      readyForTransfer: 'Prêt pour le transfert',
      unknown: 'État inconnu',
    },
    noStatus: 'L’appareil n’indique pas son état',
    announcement: (state, track, title) => `${state} : piste ${String(track)}, ${title}`,
    waitForRead: 'Attendez que le disque soit lu.',
    notReadable: 'L’appareil ne peut pas être lu, il ne peut donc pas lire de disque.',
    insertDisc: 'Insérez un disque pour l’écouter.',
    refused: 'L’appareil n’a pas accepté la commande.',
    noAnswer: 'L’appareil a cessé de répondre. Vérifiez le câble, puis réessayez.',
  },

  editing: {
    groupEmpty: 'Sélectionnez les pistes à grouper.',
    groupNotConsecutive: 'Sélectionnez des pistes consécutives pour les grouper.',
    groupAlready: 'Certaines pistes sélectionnées sont déjà dans un groupe.',
    saving: 'Enregistrement des modifications…',
    saved:
      'Enregistré. L’appareil écrit les modifications sur le disque quand il s’arrête ou quand le disque est éjecté.',
    notSavedTitle: 'Modification non enregistrée',
    refused:
      'L’appareil a refusé la modification, elle n’a donc pas pu être enregistrée. Le disque est affiché tel que l’appareil le décrit.',
    unsupportedTitle:
      'Le titre contient des caractères que le disque ne peut pas stocker, rien n’a donc été enregistré. Modifiez le titre et réessayez.',
    failed:
      'L’appareil a cessé de répondre pendant l’enregistrement de la modification. Le disque est affiché tel que l’appareil le décrit ; vérifiez-le avant de réessayer.',
    noRoom:
      'Il n’y a pas de place sur le disque pour ces titres et ces groupes, rien n’a donc été modifié. Raccourcissez des titres et réessayez.',
  },

  titles: {
    renameTrack: (track) => `Renommer la piste ${String(track)}`,
    groupTracks: (count) => `Grouper ${tracks(count)}`,
    stores: 'Le disque stocke des lettres sans accent, des chiffres et des katakana demi-chasse.',
    storesFullWidth: 'Un titre pleine chasse peut contenir du texte japonais.',
    title: 'Titre',
    fullWidth: 'Titre pleine chasse (facultatif)',
    savedAs: 'Enregistré sous la forme « <stored></stored> ».',
    left: (characters) =>
      plural(characters, {
        one: `${String(characters)} caractère restant sur le disque.`,
        other: `${String(characters)} caractères restants sur le disque.`,
      }),
    fullWidthLeft: (characters) =>
      plural(characters, {
        one: `${String(characters)} caractère pleine chasse restant sur le disque.`,
        other: `${String(characters)} caractères pleine chasse restants sur le disque.`,
      }),
    groupNeedsTitle: 'Un groupe doit avoir un titre.',
    doesNotFit:
      'Ce titre ne tient pas dans l’espace restant sur le disque. Raccourcissez-le pour l’enregistrer.',
  },

  erase: {
    deleteTitle: (count) => `Supprimer ${tracks(count)} ?`,
    deleteWarning: (count) =>
      plural(count, {
        one: `${String(count)} piste sera effacée du disque. Cette action est irréversible.`,
        other: `${String(count)} pistes seront effacées du disque. Cette action est irréversible.`,
      }),
    deleteConfirm: (count) => `Supprimer ${tracks(count)}`,
    wipe: 'Effacer tout le disque',
    wipeTitle: (disc) => `Effacer tout « ${disc} » ?`,
    wipeWarning:
      'Toutes les pistes et tous les noms (disque, groupes et pistes) seront effacés de ce disque. Cette action est irréversible.',
  },

  menu: {
    more: 'Plus',
    exportCsv: 'Exporter les titres en CSV',
    importCsv: 'Importer des titres depuis un CSV',
    about: 'À propos',
    exit: 'Quitter',
    support: 'Aide et questions fréquentes',
    source: 'Code source sur GitHub',
    donate: 'Faire un don',
    noDiscRead: 'Aucun disque n’a été lu.',
    writeProtected: 'Le disque est protégé en écriture.',
  },

  import: {
    title: 'Importer des titres',
    from: (file) => `Depuis « ${file} ». Rien n’est écrit avant l’importation.`,
    counts: (file, disc) =>
      `Le fichier décrit ${tracks(file)} ; le disque contient ${tracks(disc)}.`,
    ignored: (numbers) =>
      plural(numbers.length, {
        one: `La piste ${list(numbers.map(String))} du fichier sera ignorée.`,
        other: `Les pistes ${list(numbers.map(String))} du fichier seront ignorées.`,
      }),
    allMatch: 'Toutes les pistes du fichier correspondent au disque.',
    mismatches: 'Ces pistes ne correspondent pas. Cochez celles à titrer quand même.',
    mismatch: (track, file, disc) =>
      `Piste ${String(track)} : le fichier indique ${file}, le disque ${disc}.`,
    noDuration: 'aucune durée',
    failedTitle: 'Fichier non importé',
    notATitleList: (file) =>
      `« ${file} » n’est pas une liste de titres que mdconnect peut lire : il faut les colonnes du CSV de webminidisc.`,
    unreadable: (file) => `« ${file} » n’a pas pu être lu. Choisissez de nouveau le fichier.`,
  },

  upload: {
    addTracks: 'Ajouter des pistes',
    description:
      'Rien n’est écrit avant le transfert. Les nouvelles pistes sont placées après la dernière piste du disque.',
    writeProtected:
      'Le disque est protégé en écriture. Faites glisser son taquet pour ajouter des pistes.',
    notAddedTitle: 'Fichiers non ajoutés',
    notAudio: (files) => `Pas des fichiers audio, donc non ajoutés : ${quoted(files)}.`,
    recordingMode: 'Mode d’enregistrement',
    lpEncoder: 'Encodeur LP',
    encoders: {
      'built-in': 'Intégré, hors ligne',
      online: 'Celui de Sony, en ligne',
    },
    builtInHint:
      'L’encodeur intégré fonctionne hors ligne, mais sa qualité est inférieure à celle de l’encodeur de Sony.',
    onlineHint: (host) => `Vos fichiers audio sont envoyés à ${host} pour être encodés.`,
    titlesFrom: 'Titres des pistes d’après',
    titleSources: {
      file: 'Nom du fichier',
      title: 'Titre',
      'album-title': 'Album – Titre',
      'artist-title': 'Artiste – Titre',
      'title-artist': 'Titre – Artiste',
      'artist-album-title': 'Artiste – Album – Titre',
    },
    fullWidthTitles: 'Titres pleine chasse',
    replayGain: 'Utiliser ReplayGain',
    listLabel: 'Pistes à transférer',
    titleOf: (track) => `Titre de la piste ${String(track)}`,
    fullWidthTitleOf: (track) => `Titre pleine chasse de la piste ${String(track)}`,
    moveUp: (track) => `Monter la piste ${String(track)}`,
    moveDown: (track) => `Descendre la piste ${String(track)}`,
    remove: (track) => `Retirer la piste ${String(track)}`,
    reading: 'Lecture…',
    already: (mode) => `Déjà en ${mode}`,
    willBeSkipped: (reason) => `Sera ignorée : ${reason}`,
    skipped: (title, reason) => `« ${title} » ignorée : ${reason}.`,
    skipReasons: {
      unreadable: 'le fichier n’a pas pu être lu',
      'not-decodable': 'le fichier n’a pas pu être décodé',
      'not-supported': 'ce type de fichier ne peut pas être transféré',
      'online-encoder-unavailable': 'l’encodeur en ligne n’est pas disponible',
      'encoder-failed': 'le fichier n’a pas pu être encodé',
      empty: 'le fichier ne contient pas de son',
    },
    addMore: 'Ajouter d’autres fichiers',
    timeNeeded: 'Temps nécessaire sur le disque',
    time: (needed, free) => `${needed} nécessaires sur ${free} libres`,
    inSpTime: (time) => `${time} (en temps SP)`,
    titlesShortened:
      'Certains titres ne tiennent pas dans l’espace du disque réservé aux titres et seront raccourcis.',
    needsTrack: 'Ajoutez au moins une piste qui peut être transférée.',
    readingFiles: 'Lecture des fichiers…',
    doesNotFit:
      'Les pistes ne tiennent pas dans le temps libre. Choisissez un mode longue durée ou retirez des pistes.',
    consentTitle: (host) => `Envoyer vos fichiers à ${host} ?`,
    consent: (host, count) =>
      `L’encodeur de Sony fonctionne sur ${host}, un service tenu par des passionnés de MiniDisc. ${
        count === 1
          ? 'Votre fichier y est envoyé, encodé, puis renvoyé.'
          : `Vos ${String(count)} fichiers y sont envoyés, encodés, puis renvoyés.`
      } Rien d’autre ne quitte votre ordinateur.`,
    sendAndUpload: 'Envoyer et transférer',
    useBuiltIn: 'Utiliser l’encodeur intégré',
    upload: (count) => (count === 1 ? 'Transférer la piste' : `Transférer ${tracks(count)}`),
    uploading: 'Transfert',
    finishedTitle: 'Transfert terminé',
    cancel: 'Annuler le transfert',
    keepConnected: (progress) => `${progress}. Laissez l’appareil branché.`,
    converting: (percent) => `Conversion ${percent}`,
    conversion: 'Conversion',
    writing: 'Écriture sur le disque',
    writingShare: (percent) => `Écriture sur le disque ${percent}`,
    stopping: 'Arrêt après la piste en cours…',
    saved:
      'L’appareil écrit les nouvelles pistes sur le disque quand il s’arrête ou quand le disque est éjecté.',
    uploaded: (count) =>
      plural(count, {
        one: `${String(count)} piste transférée.`,
        other: `${String(count)} pistes transférées.`,
      }),
    cancelledBefore: (title) => `Annulé avant « ${title} ».`,
    notUploaded: (titles) =>
      `Non transférées, car l’appareil a cessé de répondre ou a refusé la piste : ${quoted(titles)}.`,
    unreachable: 'Rien n’a été transféré : l’appareil est inaccessible.',
    unexpected:
      'Le transfert s’est arrêté de façon inattendue. Actualisez pour voir ce qui est arrivé sur le disque.',
  },

  recording: {
    selectTracks: 'Sélectionnez des pistes pour les enregistrer.',
    title: (count) => (count === 1 ? 'Enregistrer la piste' : `Enregistrer ${tracks(count)}`),
    description:
      'La platine lit chaque piste pendant que mdconnect l’enregistre ; l’opération dure donc aussi longtemps que les pistes.',
    stepConnect: 'Reliez la sortie ligne ou casque de la platine à l’entrée audio de l’ordinateur.',
    stepChoose: 'Choisissez cette entrée ci-dessous.',
    stepLevel:
      'Lisez une piste sur la platine et réglez son volume et le gain d’entrée pour que le niveau reste sous le maximum.',
    longTrack:
      'Une piste sélectionnée dure plus d’une heure. L’enregistrer demande plusieurs centaines de mégaoctets de mémoire.',
    start: 'Démarrer l’enregistrement',
    input: 'Entrée audio',
    lookingForInputs: 'Recherche des entrées…',
    noInput: 'Aucune entrée disponible',
    level: 'Niveau d’entrée',
    chooseFolder: 'Choisissez un dossier pour les enregistrements',
    problemTitle: 'L’entrée ne peut pas être utilisée',
    problems: {
      refused:
        'mdconnect n’entend pas l’entrée, car la capture audio a été refusée. Autorisez mdconnect à accéder au microphone : sur macOS, dans Réglages Système → Confidentialité et sécurité → Microphone ; sur Windows, dans Paramètres → Confidentialité → Microphone (avec « Autoriser les applications de bureau à accéder à votre microphone » activé) ; ou, dans le navigateur, dans les paramètres du site.',
      stopped:
        'L’entrée s’est arrêtée. Vérifiez qu’elle est toujours branchée, puis choisissez-la de nouveau.',
      processing:
        'Cette entrée continue de nettoyer le son (annulation d’écho, réduction du bruit ou gain automatique), ce qui altérerait la musique. Choisissez plutôt une entrée ligne ou une interface audio USB.',
      missing:
        'Cet ordinateur n’a pas d’entrée audio. Reliez la platine à une entrée ligne ou microphone, ou passez par une interface audio USB.',
      'not-opened':
        'L’entrée n’a pas pu être ouverte. Fermez les autres applications susceptibles de l’utiliser, puis réessayez.',
      folder:
        'Le dossier des enregistrements n’a pas pu être ouvert. Réessayez ou choisissez un autre dossier.',
    },
    recording: 'Enregistrement',
    finishedTitle: 'Enregistrement terminé',
    stoppedTitle: 'Enregistrement arrêté',
    cancel: 'Annuler l’enregistrement',
    starting: 'Démarrage de la platine',
    keepPlaying: (progress) => `${progress}. Laissez la platine branchée et en lecture.`,
    recorded: (percent) => `Enregistré ${percent}`,
    trackRecorded: 'Part enregistrée de la piste',
    stopping: 'Arrêt…',
    savedTo: (count, folder) =>
      plural(count, {
        one: `${String(count)} fichier enregistré dans « ${folder} »`,
        other: `${String(count)} fichiers enregistrés dans « ${folder} »`,
      }),
    downloads: (count) =>
      plural(count, {
        one: `${String(count)} téléchargement demandé au navigateur`,
        other: `${String(count)} téléchargements demandés au navigateur`,
      }),
    ending: {
      done: (where) => `${where}.`,
      cancelled: (where) => `Enregistrement annulé. ${where}.`,
      disconnected: (where) =>
        `L’appareil a été déconnecté. ${where} ; la piste en cours n’a pas été conservée.`,
      'input-lost': (where) =>
        `L’entrée audio s’est arrêtée, et l’enregistrement aussi. ${where} ; la piste en cours n’a pas été conservée. Vérifiez le câble ou l’interface audio, puis enregistrez le reste.`,
      refused: (where) =>
        `L’appareil a refusé une commande de lecture, l’enregistrement s’est donc arrêté. ${where}.`,
      failed: (where) =>
        `L’enregistrement s’est arrêté à cause d’une erreur inattendue. ${where} ; la piste en cours n’a pas été conservée. Vérifiez l’appareil, puis enregistrez le reste.`,
      'save-failed': (where) =>
        `L’enregistrement s’est arrêté, car un fichier n’a pas pu être enregistré. ${where}. Vérifiez le dossier et l’espace libre, puis enregistrez le reste.`,
    },
    tooLoud: (files) =>
      `L’entrée était trop forte dans ${files.join(', ')}. Baissez le volume de la platine ou le gain d’entrée et recommencez l’enregistrement.`,
  },

  identify: {
    selectTracks: 'Sélectionnez des pistes pour les identifier.',
    title: (count) => (count === 1 ? 'Identifier la piste' : `Identifier ${tracks(count)}`),
    description:
      'Trouvez la chanson de chaque piste, vérifiez les nouveaux titres, puis appliquez ceux que vous gardez.',
    method: 'Comment trouver les chansons',
    searchByName: 'Rechercher par nom',
    desktopOnly: 'Shazam ne fonctionne que dans l’application de bureau.',
    connect:
      'Reliez la sortie ligne ou casque de la platine à l’entrée audio de l’ordinateur et choisissez-la ci-dessous. La platine lit chaque piste depuis le début pendant que mdconnect écoute.',
    about: (minutes) =>
      plural(minutes, {
        one: `Environ ${String(minutes)} minute.`,
        other: `Environ ${String(minutes)} minutes.`,
      }),
    upToAbout: (minutes) =>
      plural(minutes, {
        one: `Jusqu’à ${String(minutes)} minute environ.`,
        other: `Jusqu’à ${String(minutes)} minutes environ.`,
      }),
    format: 'Format des nouveaux titres',
    consentTitle: (service) => `Envoyer des données à ${service} ?`,
    consent: {
      shazam:
        'mdconnect envoie à Shazam une signature de chaque extrait de 12 secondes qu’il écoute, créée sur cet ordinateur, et la durée de l’extrait. Ce service Shazam n’est pas officiel : il peut cesser de répondre à tout moment. Aucun audio n’est envoyé.',
      acoustid:
        'mdconnect envoie à AcoustID (acoustid.org) une empreinte de l’audio qu’il écoute, créée sur cet ordinateur, et la durée de chaque piste. Aucun audio n’est envoyé.',
      musicbrainz:
        'mdconnect envoie à MusicBrainz (musicbrainz.org) le texte de recherche que vous saisissez, et rien d’autre. Aucun audio n’est envoyé.',
    },
    agree: 'Accepter et continuer',
    decline: 'Ne pas envoyer',
    tableCaption: 'Les pistes et leurs nouveaux titres',
    apply: 'Appliquer',
    currentTitle: 'Titre actuel',
    newTitle: 'Nouveau titre',
    applyTo: (track) => `Appliquer un nouveau titre à la piste ${String(track)}`,
    newTitleFor: (track) => `Nouveau titre de la piste ${String(track)}`,
    savedAs: (title) => `Enregistré sous la forme « ${title} »`,
    savedAsBoth: (title, fullWidth) => `Enregistré sous la forme « ${title} » et « ${fullWidth} »`,
    notFound: 'Non reconnue',
    tooShort: 'Trop courte pour être identifiée',
    unreachable: 'Le service est inaccessible',
    searchTextFor: (track) => `Texte de recherche de la piste ${String(track)}`,
    needsSearchText: 'Saisissez un titre ou un artiste à rechercher.',
    search: 'Rechercher',
    searching: 'Recherche…',
    searchFailed: 'Le service est inaccessible.',
    noResults: 'Aucun enregistrement trouvé.',
    resultsFor: (track) => `Résultats pour la piste ${String(track)}`,
    starting: 'Démarrage…',
    listening: (progress) => `${progress} — écoute`,
    asking: (progress, service) => `${progress} — interrogation de ${service}`,
    stopping: 'Arrêt…',
    finished: (found, total) =>
      `Écoute terminée. Morceaux trouvés : ${String(found)} sur ${String(total)}.`,
    stoppedTitle: 'Identification arrêtée',
    notApplied: 'Les nouveaux titres n’ont pas été appliqués.',
    ending: {
      cancelled: 'Identification annulée. Les résultats déjà trouvés sont conservés.',
      disconnected: 'L’appareil a été déconnecté, l’identification s’est donc arrêtée.',
      'input-lost':
        'L’entrée audio s’est arrêtée, et l’identification aussi. Vérifiez le câble ou l’interface audio, puis réessayez pour le reste.',
      refused: 'L’appareil a refusé une commande de lecture, l’identification s’est donc arrêtée.',
      failed:
        'L’identification s’est arrêtée à cause d’une erreur inattendue. Les résultats déjà trouvés sont conservés.',
    },
    listen: 'Identifier par l’écoute',
    listenRemaining: (count) =>
      plural(count, {
        one: `Identifier par l’écoute ${String(count)} piste restante`,
        other: `Identifier par l’écoute ${String(count)} pistes restantes`,
      }),
    applyTitles: 'Appliquer les nouveaux titres',
    nothingTicked: 'Cochez une piste qui a un nouveau titre.',
    notStorable: (track) =>
      `Le nouveau titre de la piste ${String(track)} ne contient aucun caractère que le disque peut stocker.`,
    alreadyApplied: 'Le disque a déjà ces titres.',
    doesNotFit: 'Les nouveaux titres ne tiennent pas dans l’espace du disque réservé aux titres.',
  },

  settings: {
    description: 'Les modifications s’appliquent aussitôt et sont mémorisées sur cet appareil.',
    sections: {
      language: 'Langue (Language)',
      appearance: 'Apparence',
      titles: 'Titres',
      uploads: 'Transferts',
      recognition: 'Reconnaissance musicale',
    },
    language: {
      label: 'Langue de l’application',
      system: (language) => `Comme le système (${language})`,
      loadFailed: (language) =>
        `${language} n’a pas pu être chargé, la langue n’a donc pas changé. Vérifiez la connexion et réessayez, ou rechargez l’application.`,
      unreviewed:
        'Cette traduction est automatique et aucun francophone ne l’a encore relue. <link>Proposer une correction</link>.',
    },
    fullWidthHint:
      'Affiche les champs de titre pleine chasse (japonais) quand vous renommez ou ajoutez des pistes. Les titres pleine chasse déjà présents sur un disque sont conservés dans tous les cas.',
    uploadsHint: 'La fenêtre Ajouter des pistes s’ouvre avec ces choix.',
    modeHint: 'Les platines qui ne peuvent pas enregistrer en SP mono utilisent SP.',
    onlineEncoder: 'Encodeur en ligne',
    encoderAgreed: (host) => `Vous avez accepté d’envoyer de l’audio à ${host} pour l’encodage LP.`,
    encoderNotAgreed: (host) =>
      `Vous n’avez pas accepté d’envoyer de l’audio à ${host}. La fenêtre Ajouter des pistes demande votre accord avant le premier envoi de fichiers.`,
    withdraw: 'Retirer mon accord',
    withdrawFrom: (service) => `Retirer mon accord pour ${service}`,
    recognitionHint:
      'Identifier demande votre accord avant le premier envoi de données à chacun de ces services.',
    recognitionAgreed: {
      shazam:
        'Shazam : vous avez accepté de lui envoyer des signatures de ce que mdconnect entend.',
      acoustid:
        'AcoustID : vous avez accepté de lui envoyer des empreintes de ce que mdconnect entend.',
      musicbrainz: 'MusicBrainz : vous avez accepté de lui envoyer le texte de vos recherches.',
    },
    recognitionNotAgreed: {
      shazam:
        'Shazam : aucun accord donné. Identifier demande votre accord avant la première utilisation de Shazam.',
      acoustid:
        'AcoustID : aucun accord donné. Identifier demande votre accord avant la première utilisation d’AcoustID.',
      musicbrainz:
        'MusicBrainz : aucun accord donné. Identifier demande votre accord avant la première recherche.',
    },
    notSaved:
      'Ce navigateur n’a pas laissé mdconnect enregistrer la modification ; elle ne dure donc que jusqu’au rechargement ou à la fermeture de l’application. Pour retirer définitivement votre accord pour l’encodeur en ligne, effacez les données enregistrées de ce site avant de recharger.',
    recognitionNotSaved:
      'Ce navigateur n’a pas laissé mdconnect enregistrer la modification de la reconnaissance musicale ; elle ne dure donc que jusqu’au rechargement ou à la fermeture de l’application. Pour retirer définitivement votre accord pour un service de reconnaissance, effacez les données enregistrées de ce site avant de recharger.',
  },

  appearance: {
    theme: 'Thème',
    transparency: 'Transparence',
    system: 'Système',
    themeSystemHint: 'Suit le mode clair ou sombre de votre système.',
    light: 'Clair',
    dark: 'Sombre',
    transparencySystemHint: 'Suit le réglage de réduction de la transparence de votre système.',
    reduced: 'Réduite',
    reducedHint: 'Panneaux opaques, sans flou.',
    glass: 'Verre',
    glassHint: 'Panneaux de verre translucides.',
  },
};
