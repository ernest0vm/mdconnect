import { formatter } from '../formatter';

/*
 * Everything the app says, in English. Its type is what the other languages must provide, so a
 * message added here is asked of all of them by the type check.
 *
 * - A message is a whole sentence with its parameters: languages order words differently.
 * - A part between tags, such as `<link>…</link>`, is drawn by the component (see `rich`).
 * - A comment above a message says what its translations must not lose.
 * - docs/translations.md has the word each language uses for the MiniDisc terms.
 */
// British lists have no comma before "and": "11, 12 and 13".
const { plural, list } = formatter('en', 'en-GB');

/** Names between quotation marks: “a”, “b”. */
const quoted = (names: readonly string[]) => names.map((name) => `“${name}”`).join(', ');

const tracks = (count: number) =>
  `${String(count)} ${plural(count, { one: 'track', other: 'tracks' })}`;

export const en = {
  /** Sentences of one message, one after another. */
  sentences: (parts: readonly string[]) => parts.join(' '),

  common: {
    cancel: 'Cancel',
    close: 'Close',
    done: 'Done',
    tryAgain: 'Try again',
    settings: 'Settings',
  },

  shell: {
    freeSoftware: (license: string) => `mdconnect is free software under ${license}.`,
    sourceCode: 'Source code',
  },

  unsupported: {
    title: 'This browser cannot reach USB devices',
    explanation:
      'mdconnect talks to MiniDisc devices over WebUSB, which this browser does not provide. Open this page over HTTPS in one of these browsers, on a computer or an Android device (browsers on iPhone and iPad do not provide WebUSB):',
    otherBrowsers: 'other Chromium-based browsers',
    desktopApp: 'Or use the <link>desktop app</link>.',
  },

  about: {
    title: 'About mdconnect',
    description: 'Manage the discs in Sony NetMD MiniDisc devices from your computer.',
    version: (version: string) => `Version ${version}`,
    build: (commit: string) => `Build ${commit}`,
    developmentBuild: 'Development build',
    credits:
      'A port of <webminidisc>webminidisc</webminidisc> by Stefano Brilli and Asivery, using a port of <netmd>netmd-js</netmd> by the same authors, both under GPL-2.0.',
    independent:
      'mdconnect is an independent open source project. It is not affiliated with, endorsed or sponsored by Sony Corporation. MiniDisc, NetMD and Hi-MD are trademarks of Sony.',
  },

  changelog: {
    title: 'Changelog',
    whatsNew: "What's new",
    description: 'What changed in each version of mdconnect, newest first.',
  },

  connect: {
    title: 'Connect your MiniDisc',
    connect: 'Connect device',
    connectAnother: 'Connect another device',
    connecting: 'Connecting',
    connected: (device: string) => `${device} connected.`,
    disconnected: (device: string) => `${device} disconnected.`,
    promptAll: 'Plug in a NetMD or Hi-MD device over USB, then connect to it.',
    promptNetMd:
      'Plug in a NetMD device (or a Hi-MD device in NetMD mode) over USB, then connect to it.',
    toPlay: 'Connect a device to play.',
    toEdit: 'Connect a device to see and edit its tracks.',
    noDevice: 'No device connected',
    unpluggedTitle: 'Device unplugged',
    /** "Connect device" is the button's name, `connect` above. */
    unplugged: (device: string) =>
      `${device} was unplugged. After plugging it back in, click Connect device and pick it in the browser's list again: this device has no USB serial number, so the browser only remembers it while it stays connected.`,
  },

  chooser: {
    title: 'Choose a device',
    description: 'Several MiniDisc devices are connected.',
    serial: (serial: string) => `serial ${serial}`,
    lookIdentical:
      'Some devices look identical. To be sure, unplug the other device, then cancel and connect again.',
  },

  guidance: {
    reconnect: 'Unplug the device, reconnect it and try again.',
    driverTitle: 'Driver needed',
    driver:
      'Windows needs a USB driver for this device before mdconnect can open it. Install it once, then reconnect the device.',
    windowsSteps: 'Windows setup steps',
    permissionTitle: 'Permission needed',
    permission:
      'Your user does not have permission to open this device. Install the mdconnect udev rule, then reconnect the device.',
    linuxSteps: 'Linux setup steps',
    busyTitle: 'Device busy',
    busy: 'Close other apps that may be using the device, then reconnect it.',
    notOpenedTitle: 'Could not open the device',
    noDeviceTitle: 'No device found',
    noDevice: 'No supported MiniDisc device was found.',
    checkCable: 'Check the USB cable.',
    checkCableAndList: "Check the USB cable, and pick the device in the browser's list.",
    checkMode: 'Make sure the device is in NetMD or Hi-MD mode.',
    noHiMdYet:
      'mdconnect does not support Hi-MD mode yet; switch the device to NetMD mode if it offers one.',
    cancelledTitle: 'Cancelled',
    cancelled: 'No device was chosen.',
    unknownTitle: 'Something went wrong',
  },

  /** Why a control is unavailable, where several parts of the app say the same. */
  blocked: {
    recording: 'Wait for the recording to finish.',
    identifying: 'Wait for identification to finish.',
    saving: 'Wait for the current change to finish.',
    changing: 'Wait for the current change or upload to finish.',
    protectedEdit: 'The disc is write-protected. Slide its tab to edit it.',
  },

  disc: {
    region: 'Disc',
    untitled: 'Untitled disc',
    writeProtected: 'Write-protected',
    space: 'Disc space',
    /** Lengths of recording time, as m:ss. */
    capacity: (used: string, free: string, total: string) =>
      `${used} used · ${free} free · ${total} total`,
    capacityText: (used: string, total: string) => `${used} used of ${total}`,
    rename: 'Rename disc',
    blank: 'This disc is blank.',
    refresh: 'Refresh',
    retry: 'Retry',
    reading: 'Reading disc…',
    noDiscTitle: 'No disc inserted',
    noDisc: 'Insert a MiniDisc, then refresh.',
    inUseTitle: 'Device in use',
    inUse:
      'mdconnect could not open the device. If another app or browser tab is using it, close that first, then retry.',
    hiMdTitle: 'Cannot read this device',
    hiMd: 'The device is in Hi-MD mode. mdconnect cannot read discs in Hi-MD mode yet; switch the device to NetMD mode if it offers one, then retry.',
    readFailedTitle: 'Could not read the disc',
    readFailed:
      'The device stopped answering while the disc was read. Check the disc and the cable, then retry.',
  },

  tracks: {
    region: 'Tracks',
    listLabel: 'Track list',
    actionsLabel: 'Track actions',
    actions: {
      rename: 'Rename',
      moveUp: 'Move up',
      moveDown: 'Move down',
      group: 'Group',
      delete: 'Delete',
      record: 'Record',
      identify: 'Identify',
    },
    clearSelection: 'Clear',
    selected: (count: number) => (count === 0 ? 'No tracks selected' : `${tracks(count)} selected`),
    hint: 'Select tracks to edit them, or drag a track to move it.',
    /** The columns of the track table. */
    columns: {
      selected: 'Selected',
      play: 'Play',
      title: 'Title',
      duration: 'Duration',
      mode: 'Mode',
    },
    untitled: 'Untitled',
    unknownMode: 'Unknown mode',
    /** A recording mode in mono: "SP mono". */
    mono: (mode: string) => `${mode} mono`,
    name: (track: number) => `Track ${String(track)}`,
    /** The track being worked on: "Track 2 of 3: “Dawn”". */
    progress: (position: number, total: number, title: string) =>
      `Track ${String(position)} of ${String(total)}: “${title}”`,
    row: (track: number, title: string) => `Track ${String(track)}: ${title}`,
    select: (track: number) => `Select track ${String(track)}`,
    play: (track: number) => `Play track ${String(track)}`,
    pause: (track: number) => `Pause track ${String(track)}, playing`,
    resume: (track: number) => `Resume track ${String(track)}, paused`,
    renameGroup: 'Rename group',
    ungroup: 'Ungroup',
    first: 'This is the first track.',
    last: 'This is the last track.',
  },

  player: {
    label: 'Player',
    previous: 'Previous track',
    play: 'Play',
    pause: 'Pause',
    stop: 'Stop',
    next: 'Next track',
    states: {
      ready: 'Stopped',
      playing: 'Playing',
      paused: 'Paused',
      fastForward: 'Fast-forward',
      rewind: 'Rewind',
      readingTOC: 'Reading disc',
      noDisc: 'No disc',
      discBlank: 'Blank disc',
      readyForTransfer: 'Ready for transfer',
      unknown: 'Unknown state',
    },
    noStatus: 'No status from the device',
    /** Read aloud when the track or state changes: "Playing track 3, Title". */
    announcement: (state: string, track: number, title: string) =>
      `${state} track ${String(track)}, ${title}`,
    waitForRead: 'Wait until the disc is read.',
    notReadable: 'The device cannot be read, so it cannot play.',
    insertDisc: 'Insert a disc to play it.',
    refused: 'The device did not accept the command.',
    noAnswer: 'The device stopped answering. Check the cable, then try again.',
  },

  editing: {
    groupEmpty: 'Select the tracks to group.',
    groupNotConsecutive: 'Select consecutive tracks to group them.',
    groupAlready: 'Some selected tracks are already in a group.',
    saving: 'Saving changes…',
    saved: 'Saved. The device writes changes to the disc when it stops or the disc is ejected.',
    notSavedTitle: 'Change not saved',
    refused:
      'The device refused the change, so it could not be saved. The disc is shown as the device reports it.',
    unsupportedTitle:
      'The title has characters the disc cannot store, so nothing was saved. Edit the title and try again.',
    failed:
      'The device stopped answering while the change was saved. The disc is shown as the device reports it; check it before trying again.',
    noRoom:
      'There is no room on the disc for these titles and groups, so nothing was changed. Shorten some titles and try again.',
  },

  titles: {
    renameTrack: (track: number) => `Rename track ${String(track)}`,
    groupTracks: (count: number) => `Group ${tracks(count)}`,
    stores: 'The disc stores plain letters, numbers and half-width katakana.',
    /** Half-width and full-width are the disc's two title fields. */
    storesFullWidth: 'A full-width title can hold Japanese text.',
    title: 'Title',
    fullWidth: 'Full-width title (optional)',
    /** `<stored>` stands for the title as the disc will keep it. */
    savedAs: 'Saved as “<stored></stored>”.',
    left: (characters: number) => `${String(characters)} characters left on the disc.`,
    fullWidthLeft: (characters: number) =>
      `${String(characters)} full-width characters left on the disc.`,
    groupNeedsTitle: 'A group needs a title.',
    doesNotFit: 'This title does not fit in the space left on the disc. Shorten it to save.',
  },

  /** Erasing cannot be undone: a translation must say so as plainly as the English. */
  erase: {
    deleteTitle: (count: number) => `Delete ${tracks(count)}?`,
    deleteWarning: (count: number) =>
      `The ${tracks(count)} will be erased from the disc. This cannot be undone.`,
    deleteConfirm: (count: number) => `Delete ${tracks(count)}`,
    wipe: 'Wipe disc',
    wipeTitle: (disc: string) => `Wipe “${disc}”?`,
    wipeWarning: 'Every track and title on this disc will be erased. This cannot be undone.',
  },

  menu: {
    more: 'More',
    exportCsv: 'Export titles to CSV',
    importCsv: 'Import titles from CSV',
    about: 'About',
    exit: 'Exit',
    support: 'Support and FAQ',
    source: 'Source code on GitHub',
    donate: 'Donate',
    noDiscRead: 'No disc has been read.',
    writeProtected: 'The disc is write-protected.',
  },

  import: {
    title: 'Import titles',
    from: (file: string) => `From “${file}”. Nothing is written until you import.`,
    counts: (file: number, disc: number) =>
      `The file describes ${tracks(file)}; the disc has ${tracks(disc)}.`,
    ignored: (numbers: readonly number[]) =>
      `${plural(numbers.length, { one: 'Track', other: 'Tracks' })} ${list(numbers.map(String))} of the file will be ignored.`,
    allMatch: 'Every track in the file matches the disc.',
    mismatches: 'These tracks do not match. Tick the ones to label anyway.',
    /** `file` and `disc` are a length and a mode: "3:20 SP". */
    mismatch: (track: number, file: string, disc: string) =>
      `Track ${String(track)}: the file says ${file}, the disc has ${disc}.`,
    noDuration: 'no duration',
    failedTitle: 'File not imported',
    notATitleList: (file: string) =>
      `“${file}” is not a title list mdconnect can read: it needs webminidisc's CSV columns.`,
    unreadable: (file: string) => `“${file}” could not be read. Choose the file again.`,
  },

  upload: {
    addTracks: 'Add tracks',
    description:
      'Nothing is written until you upload. New tracks go after the last track on the disc.',
    writeProtected: 'The disc is write-protected. Slide its tab to add tracks.',
    notAddedTitle: 'Files not added',
    notAudio: (files: readonly string[]) => `Not audio, so not added: ${quoted(files)}.`,
    recordingMode: 'Recording mode',
    lpEncoder: 'LP encoder',
    encoders: {
      'built-in': 'Built-in, offline',
      online: "Sony's encoder, online",
    },
    builtInHint: "The built-in encoder works offline, but its quality is lower than Sony's.",
    onlineHint: (host: string) => `Your audio files are sent to ${host} to be encoded.`,
    titlesFrom: 'Track titles from',
    /** What a title is made of, from a file's tags or a song's data. */
    titleSources: {
      file: 'File name',
      title: 'Title',
      'album-title': 'Album – Title',
      'artist-title': 'Artist – Title',
      'title-artist': 'Title – Artist',
      'artist-album-title': 'Artist – Album – Title',
    },
    fullWidthTitles: 'Full-width titles',
    /** ReplayGain is the name of the volume standard. */
    replayGain: 'Use ReplayGain',
    listLabel: 'Tracks to upload',
    titleOf: (track: number) => `Title of track ${String(track)}`,
    fullWidthTitleOf: (track: number) => `Full-width title of track ${String(track)}`,
    moveUp: (track: number) => `Move track ${String(track)} up`,
    moveDown: (track: number) => `Move track ${String(track)} down`,
    remove: (track: number) => `Remove track ${String(track)}`,
    reading: 'Reading…',
    already: (mode: string) => `Already ${mode}`,
    willBeSkipped: (reason: string) => `Will be skipped: ${reason}`,
    skipped: (title: string, reason: string) => `Skipped “${title}”: ${reason}.`,
    /** Reasons that follow a colon, in the two messages above. */
    skipReasons: {
      unreadable: 'the file could not be read',
      'not-decodable': 'it could not be decoded',
      'not-supported': 'this kind of file cannot be uploaded',
      'online-encoder-unavailable': 'the online encoder is not available',
      'encoder-failed': 'it could not be encoded',
      empty: 'it has no audio',
    },
    addMore: 'Add more files',
    timeNeeded: 'Time needed on the disc',
    time: (needed: string, free: string) => `${needed} needed of ${free} free`,
    inSpTime: (time: string) => `${time} (in SP time)`,
    titlesShortened: "Some titles do not fit in the disc's title space and will be shortened.",
    needsTrack: 'Add at least one track that can be uploaded.',
    readingFiles: 'Reading the files…',
    doesNotFit: 'The tracks do not fit in the free time. Choose a long-play mode or remove tracks.',
    /** Consent: a translation must say where the files go and that nothing else is sent. */
    consentTitle: (host: string) => `Send your files to ${host}?`,
    consent: (host: string, count: number) =>
      `Sony's encoder runs on ${host}, a service run by MiniDisc enthusiasts. Your ${count === 1 ? 'file is' : `${String(count)} files are`} uploaded there, encoded and sent back. Nothing else leaves your computer.`,
    sendAndUpload: 'Send and upload',
    useBuiltIn: 'Use the built-in encoder',
    upload: (count: number) => `Upload ${count === 1 ? 'track' : tracks(count)}`,
    uploading: 'Uploading',
    finishedTitle: 'Upload finished',
    cancel: 'Cancel upload',
    keepConnected: (progress: string) => `${progress}. Keep the device connected.`,
    converting: (percent: string) => `Converting ${percent}`,
    conversion: 'Conversion',
    writing: 'Writing to the disc',
    writingShare: (percent: string) => `Writing to the disc ${percent}`,
    stopping: 'Stopping after the current track…',
    saved: 'The device writes the new tracks to the disc when it stops or the disc is ejected.',
    uploaded: (count: number) => `${tracks(count)} uploaded.`,
    cancelledBefore: (title: string) => `Cancelled before “${title}”.`,
    notUploaded: (titles: readonly string[]) =>
      `Not uploaded because the device stopped answering or refused the track: ${quoted(titles)}.`,
    unreachable: 'Nothing was uploaded: the device could not be reached.',
    unexpected: 'The upload stopped unexpectedly. Refresh to see what reached the disc.',
  },

  recording: {
    selectTracks: 'Select tracks to record them.',
    title: (count: number) => `Record ${count === 1 ? 'track' : tracks(count)}`,
    description:
      'The deck plays each track while mdconnect records it, so this takes as long as the tracks last.',
    stepConnect: 'Connect the deck’s line-out or headphone output to the computer’s audio input.',
    stepChoose: 'Choose that input below.',
    stepLevel:
      'Play a track on the deck and set its volume and the input gain so the level stays below full.',
    longTrack:
      'A selected track is longer than an hour. Recording it needs several hundred megabytes of memory.',
    start: 'Start recording',
    input: 'Audio input',
    lookingForInputs: 'Looking for inputs…',
    noInput: 'No input available',
    level: 'Input level',
    /** The title of the system dialog that asks for a folder. */
    chooseFolder: 'Choose a folder for the recordings',
    problemTitle: 'The input cannot be used',
    problems: {
      /** Name the menus as macOS and Windows show them in the language. */
      refused:
        'mdconnect cannot hear the input because audio capture was refused. Allow microphone access for mdconnect: on macOS in System Settings → Privacy & Security → Microphone, on Windows in Settings → Privacy → Microphone (with “Let desktop apps access your microphone” on), or in the browser through the site settings.',
      stopped: 'The input stopped. Check that it is still connected, then choose it again.',
      processing:
        'This input keeps cleaning up the sound (echo cancellation, noise suppression or automatic gain), which would change the music. Choose a line-in or a USB audio interface instead.',
      missing:
        'This computer has no audio input. Connect the deck to a line-in or microphone input, or through a USB audio interface.',
      'not-opened':
        'The input could not be opened. Close other apps that may be using it, then try again.',
      folder:
        'The folder for the recordings could not be opened. Try again, or choose another folder.',
    },
    recording: 'Recording',
    finishedTitle: 'Recording finished',
    stoppedTitle: 'Recording stopped',
    cancel: 'Cancel recording',
    starting: 'Starting the deck',
    keepPlaying: (progress: string) => `${progress}. Keep the deck connected and playing.`,
    recorded: (percent: string) => `Recorded ${percent}`,
    trackRecorded: 'Track recorded',
    stopping: 'Stopping…',
    /** Where the files went. It becomes `where` in the messages under `ending`. */
    savedTo: (count: number, folder: string) =>
      `${String(count)} ${plural(count, { one: 'file', other: 'files' })} saved to “${folder}”`,
    downloads: (count: number) =>
      `${String(count)} ${plural(count, { one: 'download', other: 'downloads' })} requested from the browser`,
    ending: {
      done: (where: string) => `${where}.`,
      cancelled: (where: string) => `Recording cancelled. ${where}.`,
      disconnected: (where: string) =>
        `The device was disconnected. ${where}; the track in progress was not kept.`,
      'input-lost': (where: string) =>
        `The audio input stopped, so recording stopped. ${where}; the track in progress was not kept. Check the cable or the audio interface, then record the rest again.`,
      refused: (where: string) =>
        `The device refused a playback command, so recording stopped. ${where}.`,
      failed: (where: string) =>
        `Recording stopped because of an unexpected error. ${where}; the track in progress was not kept. Check the device, then record the rest again.`,
      'save-failed': (where: string) =>
        `Recording stopped because a file could not be saved. ${where}. Check the folder and the free space, then record the rest again.`,
    },
    tooLoud: (files: readonly string[]) =>
      `The input was too loud in ${files.join(', ')}. Lower the deck’s volume or the input gain and record it again.`,
  },

  identify: {
    selectTracks: 'Select tracks to identify them.',
    title: (count: number) => `Identify ${count === 1 ? 'track' : tracks(count)}`,
    description: 'Find each track’s song, check the new titles, then apply the ones you keep.',
    method: 'How to find the songs',
    searchByName: 'Search by name',
    desktopOnly: 'Shazam works only in the desktop app.',
    connect:
      'Connect the deck’s line-out or headphone output to the computer’s audio input and choose it below. The deck plays each track from its start while mdconnect listens.',
    about: (minutes: number) =>
      `About ${String(minutes)} ${plural(minutes, { one: 'minute', other: 'minutes' })}.`,
    upToAbout: (minutes: number) =>
      `Up to about ${String(minutes)} ${plural(minutes, { one: 'minute', other: 'minutes' })}.`,
    format: 'New titles as',
    /** Consent: a translation must say what is sent, to whom, and that no audio is. */
    consentTitle: (service: string) => `Send data to ${service}?`,
    consent: {
      shazam:
        'mdconnect sends Shazam a signature of each 12-second excerpt it listens to, made on this computer, and its length. Shazam’s service is unofficial: it may stop answering at any time. No audio is sent.',
      acoustid:
        'mdconnect sends AcoustID (acoustid.org) a fingerprint of the audio it listens to, made on this computer, and each track’s length. No audio is sent.',
      musicbrainz:
        'mdconnect sends MusicBrainz (musicbrainz.org) the search text you type, and nothing else. No audio is sent.',
    },
    agree: 'Agree and continue',
    decline: 'Do not send',
    tableCaption: 'Tracks and their new titles',
    apply: 'Apply',
    currentTitle: 'Current title',
    newTitle: 'New title',
    applyTo: (track: number) => `Apply a new title to track ${String(track)}`,
    newTitleFor: (track: number) => `New title for track ${String(track)}`,
    savedAs: (title: string) => `Saved as “${title}”`,
    savedAsBoth: (title: string, fullWidth: string) => `Saved as “${title}” and “${fullWidth}”`,
    notFound: 'Not recognised',
    tooShort: 'Too short to identify',
    unreachable: 'The service could not be reached',
    searchTextFor: (track: number) => `Search text for track ${String(track)}`,
    needsSearchText: 'Type a title or an artist to search.',
    search: 'Search',
    searching: 'Searching…',
    searchFailed: 'The service could not be reached.',
    noResults: 'No recording was found.',
    resultsFor: (track: number) => `Results for track ${String(track)}`,
    starting: 'Starting…',
    listening: (progress: string) => `${progress} — listening`,
    asking: (progress: string, service: string) => `${progress} — asking ${service}`,
    stopping: 'Stopping…',
    finished: (found: number, total: number) =>
      `Finished listening. Songs found: ${String(found)} of ${String(total)}.`,
    stoppedTitle: 'Identification stopped',
    notApplied: 'The new titles were not applied.',
    ending: {
      cancelled: 'Identification cancelled. The results found so far are kept.',
      disconnected: 'The device was disconnected, so identification stopped.',
      'input-lost':
        'The audio input stopped, so identification stopped. Check the cable or the audio interface, then try the rest again.',
      refused: 'The device refused a playback command, so identification stopped.',
      failed:
        'Identification stopped because of an unexpected error. The results found so far are kept.',
    },
    listen: 'Identify by listening',
    listenRemaining: (count: number) => `Identify ${String(count)} remaining by listening`,
    applyTitles: 'Apply new titles',
    nothingTicked: 'Tick a track that has a new title.',
    notStorable: (track: number) =>
      `Track ${String(track)}’s new title has no character the disc can store.`,
    alreadyApplied: 'The disc already has these titles.',
    doesNotFit: 'The new titles do not fit in the disc’s title space.',
  },

  settings: {
    description: 'Changes apply right away and are remembered on this device.',
    sections: {
      /** Keep "Language" in the title in every language, so anyone can find the way back. */
      language: 'Language',
      appearance: 'Appearance',
      titles: 'Titles',
      uploads: 'Uploads',
      recognition: 'Song recognition',
    },
    language: {
      label: 'App language',
      /** `language` is the name of the system's language, in that language. */
      system: (language: string) => `Same as the system (${language})`,
      loadFailed: (language: string) =>
        `${language} could not be loaded, so the language has not changed. Check the connection and try again, or reload the app.`,
      unreviewed:
        'This translation was made automatically and no speaker has reviewed it yet. <link>Suggest a correction</link>.',
    },
    fullWidthHint:
      'Shows the full-width (Japanese) title fields when renaming and adding tracks. Full-width titles already on a disc are kept either way.',
    /** "Add tracks" is the dialog's name, `upload.addTracks`. */
    uploadsHint: 'The Add tracks dialog starts with these choices.',
    modeHint: 'Decks that cannot record SP mono use SP.',
    onlineEncoder: 'Online encoder',
    encoderAgreed: (host: string) => `You agreed to send audio to ${host} for LP encoding.`,
    encoderNotAgreed: (host: string) =>
      `You have not agreed to send audio to ${host}. The Add tracks dialog asks before the first online upload.`,
    withdraw: 'Withdraw consent',
    withdrawFrom: (service: string) => `Withdraw consent to ${service}`,
    /** "Identify" is the action's name, `tracks.actions.identify`. */
    recognitionHint: 'Identify asks before it first sends data to each of these services.',
    recognitionAgreed: {
      shazam: 'Shazam: you agreed to send it signatures of what mdconnect hears.',
      acoustid: 'AcoustID: you agreed to send it fingerprints of what mdconnect hears.',
      musicbrainz: 'MusicBrainz: you agreed to send it the text you search for.',
    },
    recognitionNotAgreed: {
      shazam: 'Shazam: no consent given. Identify asks before it first uses Shazam.',
      acoustid: 'AcoustID: no consent given. Identify asks before it first uses AcoustID.',
      musicbrainz: 'MusicBrainz: no consent given. Identify asks before the first search.',
    },
    notSaved:
      'This browser did not let mdconnect save the change, so it lasts only until the app is reloaded or closed. To withdraw consent to the online encoder for good, clear this site’s stored data before reloading.',
    recognitionNotSaved:
      'This browser did not let mdconnect save the change to song recognition, so it lasts only until the app is reloaded or closed. To withdraw consent to a recognition service for good, clear this site’s stored data before reloading.',
  },

  appearance: {
    theme: 'Theme',
    transparency: 'Transparency',
    system: 'System',
    themeSystemHint: 'Follows the light or dark setting of your system.',
    light: 'Light',
    dark: 'Dark',
    transparencySystemHint: 'Follows the reduce transparency setting of your system.',
    reduced: 'Reduced',
    reducedHint: 'Opaque panels, no blur.',
    glass: 'Glass',
    glassHint: 'Translucent glass panels.',
  },
};

export type Messages = typeof en;
