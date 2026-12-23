import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('hi');

const quoted = (names: readonly string[]) => names.map((name) => `“${name}”`).join(', ');

/** "ट्रैक" is the same in the singular and the plural. */
const tracks = (count: number) => `${String(count)} ट्रैक`;

/** Hindi. Speaks to the user as "आप". */
export const hi: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'रद्द करें',
    close: 'बंद करें',
    done: 'हो गया',
    tryAgain: 'फिर से कोशिश करें',
    settings: 'सेटिंग',
  },

  shell: {
    freeSoftware: (license) => `mdconnect ${license} लाइसेंस के तहत मुक्त सॉफ़्टवेयर है।`,
    sourceCode: 'सोर्स कोड',
  },

  unsupported: {
    title: 'यह ब्राउज़र USB डिवाइस का इस्तेमाल नहीं कर सकता',
    explanation:
      'mdconnect MiniDisc डिवाइस से WebUSB के ज़रिए बात करता है, जो इस ब्राउज़र में नहीं है। इस पेज को HTTPS पर इनमें से किसी ब्राउज़र में, कंप्यूटर या Android डिवाइस पर खोलें (iPhone और iPad के ब्राउज़र में WebUSB नहीं होता):',
    otherBrowsers: 'Chromium पर आधारित दूसरे ब्राउज़र',
    desktopApp: 'या <link>डेस्कटॉप ऐप</link> का इस्तेमाल करें।',
  },

  about: {
    title: 'mdconnect के बारे में',
    description: 'अपने कंप्यूटर से Sony NetMD MiniDisc डिवाइस की डिस्क संभालें।',
    version: (version) => `संस्करण ${version}`,
    build: (commit) => `बिल्ड ${commit}`,
    developmentBuild: 'डेवलपमेंट बिल्ड',
    credits:
      'Stefano Brilli और Asivery के <webminidisc>webminidisc</webminidisc> का पोर्ट, जो उन्हीं लेखकों के <netmd>netmd-js</netmd> के पोर्ट का इस्तेमाल करता है। दोनों GPL-2.0 के तहत हैं।',
    independent:
      'mdconnect एक स्वतंत्र ओपन सोर्स प्रोजेक्ट है। यह Sony Corporation से संबद्ध नहीं है और न ही उसके द्वारा समर्थित या प्रायोजित है। MiniDisc, NetMD और Hi-MD, Sony के ट्रेडमार्क हैं।',
  },

  changelog: {
    title: 'बदलावों की सूची',
    whatsNew: 'नया क्या है',
    description: 'mdconnect के हर संस्करण में क्या बदला, सबसे नया पहले।',
  },

  connect: {
    title: 'अपना MiniDisc कनेक्ट करें',
    connect: 'डिवाइस कनेक्ट करें',
    connectAnother: 'दूसरा डिवाइस कनेक्ट करें',
    connecting: 'कनेक्ट हो रहा है',
    connected: (device) => `${device} कनेक्ट हो गया।`,
    disconnected: (device) => `${device} डिस्कनेक्ट हो गया।`,
    promptAll: 'USB से कोई NetMD या Hi-MD डिवाइस लगाएँ, फिर उससे कनेक्ट करें।',
    promptNetMd:
      'USB से कोई NetMD डिवाइस (या NetMD मोड में Hi-MD डिवाइस) लगाएँ, फिर उससे कनेक्ट करें।',
    toPlay: 'चलाने के लिए डिवाइस कनेक्ट करें।',
    toEdit: 'ट्रैक देखने और बदलने के लिए डिवाइस कनेक्ट करें।',
    noDevice: 'कोई डिवाइस कनेक्ट नहीं है',
    unpluggedTitle: 'डिवाइस निकाल दिया गया',
    unplugged: (device) =>
      `${device} निकाल दिया गया। उसे वापस लगाने के बाद “डिवाइस कनेक्ट करें” पर क्लिक करें और ब्राउज़र की सूची में उसे फिर से चुनें: इस डिवाइस का USB सीरियल नंबर नहीं है, इसलिए ब्राउज़र इसे तभी तक याद रखता है जब तक यह लगा रहता है।`,
  },

  chooser: {
    title: 'डिवाइस चुनें',
    description: 'एक से ज़्यादा MiniDisc डिवाइस कनेक्ट हैं।',
    serial: (serial) => `सीरियल ${serial}`,
    lookIdentical:
      'कुछ डिवाइस एक जैसे दिखते हैं। पक्का करने के लिए दूसरा डिवाइस निकालें, रद्द करें और फिर से कनेक्ट करें।',
  },

  guidance: {
    reconnect: 'डिवाइस निकालें, वापस लगाएँ और फिर से कोशिश करें।',
    driverTitle: 'ड्राइवर चाहिए',
    driver:
      'mdconnect इस डिवाइस को खोल सके, इसके लिए Windows को एक USB ड्राइवर चाहिए। उसे एक बार इंस्टॉल करें, फिर डिवाइस दोबारा लगाएँ।',
    windowsSteps: 'Windows सेटअप के चरण',
    permissionTitle: 'अनुमति चाहिए',
    permission:
      'आपके यूज़र को यह डिवाइस खोलने की अनुमति नहीं है। mdconnect का udev नियम इंस्टॉल करें, फिर डिवाइस दोबारा लगाएँ।',
    linuxSteps: 'Linux सेटअप के चरण',
    busyTitle: 'डिवाइस व्यस्त है',
    busy: 'जो दूसरे ऐप डिवाइस का इस्तेमाल कर रहे हों उन्हें बंद करें, फिर उसे दोबारा लगाएँ।',
    notOpenedTitle: 'डिवाइस नहीं खुल सका',
    noDeviceTitle: 'कोई डिवाइस नहीं मिला',
    noDevice: 'कोई समर्थित MiniDisc डिवाइस नहीं मिला।',
    checkCable: 'USB केबल जाँचें।',
    checkCableAndList: 'USB केबल जाँचें और ब्राउज़र की सूची में डिवाइस चुनें।',
    checkMode: 'पक्का करें कि डिवाइस NetMD या Hi-MD मोड में है।',
    noHiMdYet:
      'mdconnect में अभी Hi-MD मोड का समर्थन नहीं है; अगर डिवाइस में NetMD मोड है, तो उसे उस मोड में लाएँ।',
    cancelledTitle: 'रद्द किया गया',
    cancelled: 'कोई डिवाइस नहीं चुना गया।',
    unknownTitle: 'कुछ गड़बड़ हुई',
  },

  blocked: {
    recording: 'रिकॉर्डिंग पूरी होने तक रुकें।',
    identifying: 'पहचान पूरी होने तक रुकें।',
    saving: 'चल रहा बदलाव पूरा होने तक रुकें।',
    changing: 'चल रहा बदलाव या ट्रांसफ़र पूरा होने तक रुकें।',
    protectedEdit: 'डिस्क राइट-प्रोटेक्टेड है। इसे बदलने के लिए डिस्क का टैब खिसकाएँ।',
  },

  disc: {
    region: 'डिस्क',
    untitled: 'बिना शीर्षक की डिस्क',
    writeProtected: 'राइट-प्रोटेक्टेड',
    space: 'डिस्क में जगह',
    capacity: (used, free, total) => `${used} इस्तेमाल · ${free} खाली · कुल ${total}`,
    capacityText: (used, total) => `${total} में से ${used} इस्तेमाल`,
    rename: 'डिस्क का नाम बदलें',
    blank: 'यह डिस्क खाली है।',
    refresh: 'रीफ़्रेश करें',
    retry: 'फिर से कोशिश करें',
    reading: 'डिस्क पढ़ी जा रही है…',
    noDiscTitle: 'कोई डिस्क नहीं लगी है',
    noDisc: 'MiniDisc लगाएँ, फिर रीफ़्रेश करें।',
    inUseTitle: 'डिवाइस इस्तेमाल में है',
    inUse:
      'mdconnect डिवाइस नहीं खोल सका। अगर कोई दूसरा ऐप या ब्राउज़र टैब इसका इस्तेमाल कर रहा है, तो पहले उसे बंद करें, फिर कोशिश करें।',
    hiMdTitle: 'यह डिवाइस नहीं पढ़ा जा सकता',
    hiMd: 'डिवाइस Hi-MD मोड में है। mdconnect अभी Hi-MD मोड की डिस्क नहीं पढ़ सकता; अगर डिवाइस में NetMD मोड है, तो उसे उस मोड में लाएँ और फिर से कोशिश करें।',
    readFailedTitle: 'डिस्क नहीं पढ़ी जा सकी',
    readFailed:
      'डिस्क पढ़ते समय डिवाइस ने जवाब देना बंद कर दिया। डिस्क और केबल जाँचें, फिर से कोशिश करें।',
  },

  tracks: {
    region: 'ट्रैक',
    listLabel: 'ट्रैक सूची',
    actionsLabel: 'ट्रैक की कार्रवाइयाँ',
    actions: {
      rename: 'नाम बदलें',
      moveUp: 'ऊपर ले जाएँ',
      moveDown: 'नीचे ले जाएँ',
      group: 'समूह बनाएँ',
      delete: 'मिटाएँ',
      record: 'रिकॉर्ड करें',
      identify: 'पहचानें',
    },
    clearSelection: 'चयन हटाएँ',
    selected: (count) =>
      count === 0
        ? 'कोई ट्रैक नहीं चुना गया'
        : `${tracks(count)} ${count === 1 ? 'चुना गया' : 'चुने गए'}`,
    hint: 'बदलने के लिए ट्रैक चुनें, या जगह बदलने के लिए ट्रैक को खींचें।',
    columns: {
      selected: 'चयन',
      play: 'चलाएँ',
      title: 'शीर्षक',
      duration: 'अवधि',
      mode: 'मोड',
    },
    untitled: 'बिना शीर्षक',
    unknownMode: 'अज्ञात मोड',
    mono: (mode) => `${mode} मोनो`,
    name: (track) => `ट्रैक ${String(track)}`,
    progress: (position, total, title) =>
      `ट्रैक ${String(position)}, कुल ${String(total)}: “${title}”`,
    row: (track, title) => `ट्रैक ${String(track)}: ${title}`,
    select: (track) => `ट्रैक ${String(track)} चुनें`,
    play: (track) => `ट्रैक ${String(track)} चलाएँ`,
    pause: (track) => `ट्रैक ${String(track)} रोकें, चल रहा है`,
    resume: (track) => `ट्रैक ${String(track)} फिर चलाएँ, रुका हुआ है`,
    renameGroup: 'समूह का नाम बदलें',
    ungroup: 'समूह हटाएँ',
    first: 'यह पहला ट्रैक है।',
    last: 'यह आख़िरी ट्रैक है।',
  },

  player: {
    label: 'प्लेयर',
    previous: 'पिछला ट्रैक',
    play: 'चलाएँ',
    pause: 'रोकें',
    stop: 'बंद करें',
    next: 'अगला ट्रैक',
    states: {
      ready: 'बंद है',
      playing: 'चल रहा है',
      paused: 'रुका हुआ है',
      fastForward: 'तेज़ी से आगे',
      rewind: 'तेज़ी से पीछे',
      readingTOC: 'डिस्क पढ़ी जा रही है',
      noDisc: 'कोई डिस्क नहीं',
      discBlank: 'खाली डिस्क',
      readyForTransfer: 'ट्रांसफ़र के लिए तैयार',
      unknown: 'स्थिति अज्ञात',
    },
    noStatus: 'डिवाइस अपनी स्थिति नहीं बताता',
    announcement: (state, track, title) => `${state}: ट्रैक ${String(track)}, ${title}`,
    waitForRead: 'डिस्क पढ़े जाने तक रुकें।',
    notReadable: 'डिवाइस को पढ़ा नहीं जा सकता, इसलिए वह कुछ चला नहीं सकता।',
    insertDisc: 'चलाने के लिए डिस्क लगाएँ।',
    refused: 'डिवाइस ने कमांड नहीं मानी।',
    noAnswer: 'डिवाइस ने जवाब देना बंद कर दिया। केबल जाँचें, फिर से कोशिश करें।',
  },

  editing: {
    groupEmpty: 'समूह बनाने के लिए ट्रैक चुनें।',
    groupNotConsecutive: 'समूह बनाने के लिए लगातार आने वाले ट्रैक चुनें।',
    groupAlready: 'चुने गए कुछ ट्रैक पहले से किसी समूह में हैं।',
    saving: 'बदलाव सहेजे जा रहे हैं…',
    saved:
      'सहेजा गया। डिवाइस बदलावों को डिस्क पर तब लिखता है जब वह बंद होता है या डिस्क निकाली जाती है।',
    notSavedTitle: 'बदलाव नहीं सहेजा गया',
    refused:
      'डिवाइस ने बदलाव स्वीकार नहीं किया, इसलिए वह सहेजा नहीं जा सका। डिस्क वैसी ही दिखाई गई है जैसी डिवाइस बताता है।',
    unsupportedTitle:
      'शीर्षक में ऐसे अक्षर हैं जिन्हें डिस्क नहीं रख सकती, इसलिए कुछ नहीं सहेजा गया। शीर्षक बदलें और फिर से कोशिश करें।',
    failed:
      'बदलाव सहेजते समय डिवाइस ने जवाब देना बंद कर दिया। डिस्क वैसी ही दिखाई गई है जैसी डिवाइस बताता है; फिर से कोशिश करने से पहले उसे जाँच लें।',
    noRoom:
      'डिस्क में इन शीर्षकों और समूहों के लिए जगह नहीं है, इसलिए कुछ नहीं बदला गया। कुछ शीर्षक छोटे करें और फिर से कोशिश करें।',
  },

  titles: {
    renameTrack: (track) => `ट्रैक ${String(track)} का नाम बदलें`,
    groupTracks: (count) => `${tracks(count)} का समूह बनाएँ`,
    stores:
      'डिस्क में बिना मात्रा-चिह्न वाले लैटिन अक्षर, अंक और आधी चौड़ाई वाले काताकाना रखे जाते हैं।',
    storesFullWidth: 'पूरी चौड़ाई वाले शीर्षक में जापानी पाठ हो सकता है।',
    title: 'शीर्षक',
    fullWidth: 'पूरी चौड़ाई वाला शीर्षक (वैकल्पिक)',
    savedAs: '“<stored></stored>” के रूप में सहेजा जाएगा।',
    left: (characters) =>
      plural(characters, {
        one: `डिस्क में ${String(characters)} अक्षर की जगह बची है।`,
        other: `डिस्क में ${String(characters)} अक्षरों की जगह बची है।`,
      }),
    fullWidthLeft: (characters) =>
      plural(characters, {
        one: `डिस्क में पूरी चौड़ाई वाले ${String(characters)} अक्षर की जगह बची है।`,
        other: `डिस्क में पूरी चौड़ाई वाले ${String(characters)} अक्षरों की जगह बची है।`,
      }),
    groupNeedsTitle: 'समूह का शीर्षक होना ज़रूरी है।',
    doesNotFit: 'यह शीर्षक डिस्क में बची जगह में नहीं आता। सहेजने के लिए इसे छोटा करें।',
  },

  erase: {
    deleteTitle: (count) => `${tracks(count)} मिटाएँ?`,
    deleteWarning: (count) =>
      plural(count, {
        one: `डिस्क से ${String(count)} ट्रैक मिट जाएगा। यह कार्रवाई वापस नहीं ली जा सकती।`,
        other: `डिस्क से ${String(count)} ट्रैक मिट जाएँगे। यह कार्रवाई वापस नहीं ली जा सकती।`,
      }),
    deleteConfirm: (count) => `${tracks(count)} मिटाएँ`,
    wipe: 'पूरी डिस्क मिटाएँ',
    wipeTitle: (disc) => `“${disc}” पर सब कुछ मिटाएँ?`,
    wipeWarning:
      'इस डिस्क के सभी ट्रैक और सभी शीर्षक मिट जाएँगे। यह कार्रवाई वापस नहीं ली जा सकती।',
  },

  menu: {
    more: 'और',
    exportCsv: 'शीर्षक CSV में निर्यात करें',
    importCsv: 'CSV से शीर्षक आयात करें',
    about: 'ऐप के बारे में',
    exit: 'बाहर निकलें',
    support: 'मदद और अक्सर पूछे जाने वाले सवाल',
    source: 'GitHub पर सोर्स कोड',
    donate: 'दान करें',
    noDiscRead: 'कोई डिस्क नहीं पढ़ी गई है।',
    writeProtected: 'डिस्क राइट-प्रोटेक्टेड है।',
  },

  import: {
    title: 'शीर्षक आयात करें',
    from: (file) => `“${file}” से। जब तक आप आयात नहीं करते, कुछ नहीं लिखा जाता।`,
    counts: (file, disc) => `फ़ाइल में ${tracks(file)} हैं; डिस्क में ${tracks(disc)} हैं।`,
    ignored: (numbers) => `फ़ाइल के ट्रैक ${list(numbers.map(String))} को छोड़ दिया जाएगा।`,
    allMatch: 'फ़ाइल के सभी ट्रैक डिस्क से मेल खाते हैं।',
    mismatches: 'ये ट्रैक मेल नहीं खाते। जिन्हें फिर भी शीर्षक देना है उन पर निशान लगाएँ।',
    mismatch: (track, file, disc) =>
      `ट्रैक ${String(track)}: फ़ाइल में ${file} है, डिस्क में ${disc} है।`,
    noDuration: 'कोई अवधि नहीं',
    failedTitle: 'फ़ाइल आयात नहीं हुई',
    notATitleList: (file) =>
      `“${file}” ऐसी शीर्षक सूची नहीं है जिसे mdconnect पढ़ सके: उसमें webminidisc की CSV वाले कॉलम होने चाहिए।`,
    unreadable: (file) => `“${file}” नहीं पढ़ी जा सकी। फ़ाइल फिर से चुनें।`,
  },

  upload: {
    addTracks: 'ट्रैक जोड़ें',
    description:
      'जब तक आप ट्रांसफ़र शुरू नहीं करते, कुछ नहीं लिखा जाता। नए ट्रैक डिस्क के आख़िरी ट्रैक के बाद जुड़ते हैं।',
    writeProtected: 'डिस्क राइट-प्रोटेक्टेड है। ट्रैक जोड़ने के लिए डिस्क का टैब खिसकाएँ।',
    notAddedTitle: 'फ़ाइलें नहीं जोड़ी गईं',
    notAudio: (files) => `ये ऑडियो नहीं हैं, इसलिए नहीं जोड़ी गईं: ${quoted(files)}।`,
    recordingMode: 'रिकॉर्डिंग मोड',
    lpEncoder: 'LP एन्कोडर',
    encoders: {
      'built-in': 'ऐप में मौजूद, ऑफ़लाइन',
      online: 'Sony का, ऑनलाइन',
    },
    builtInHint:
      'ऐप में मौजूद एन्कोडर ऑफ़लाइन काम करता है, पर उसकी गुणवत्ता Sony के एन्कोडर से कम है।',
    onlineHint: (host) => `आपकी ऑडियो फ़ाइलें एन्कोड होने के लिए ${host} को भेजी जाती हैं।`,
    titlesFrom: 'ट्रैक के शीर्षक यहाँ से लें',
    titleSources: {
      file: 'फ़ाइल का नाम',
      title: 'शीर्षक',
      'album-title': 'एल्बम – शीर्षक',
      'artist-title': 'कलाकार – शीर्षक',
      'title-artist': 'शीर्षक – कलाकार',
      'artist-album-title': 'कलाकार – एल्बम – शीर्षक',
    },
    fullWidthTitles: 'पूरी चौड़ाई वाले शीर्षक',
    replayGain: 'ReplayGain इस्तेमाल करें',
    listLabel: 'ट्रांसफ़र के लिए ट्रैक',
    titleOf: (track) => `ट्रैक ${String(track)} का शीर्षक`,
    fullWidthTitleOf: (track) => `ट्रैक ${String(track)} का पूरी चौड़ाई वाला शीर्षक`,
    moveUp: (track) => `ट्रैक ${String(track)} को ऊपर ले जाएँ`,
    moveDown: (track) => `ट्रैक ${String(track)} को नीचे ले जाएँ`,
    remove: (track) => `ट्रैक ${String(track)} हटाएँ`,
    reading: 'पढ़ा जा रहा है…',
    already: (mode) => `पहले से ${mode} में`,
    willBeSkipped: (reason) => `छोड़ दिया जाएगा: ${reason}`,
    skipped: (title, reason) => `“${title}” छोड़ दिया गया: ${reason}।`,
    skipReasons: {
      unreadable: 'फ़ाइल नहीं पढ़ी जा सकी',
      'not-decodable': 'फ़ाइल डीकोड नहीं हो सकी',
      'not-supported': 'इस तरह की फ़ाइल ट्रांसफ़र नहीं हो सकती',
      'online-encoder-unavailable': 'ऑनलाइन एन्कोडर उपलब्ध नहीं है',
      'encoder-failed': 'फ़ाइल एन्कोड नहीं हो सकी',
      empty: 'फ़ाइल में कोई ऑडियो नहीं है',
    },
    addMore: 'और फ़ाइलें जोड़ें',
    timeNeeded: 'डिस्क पर ज़रूरी समय',
    time: (needed, free) => `${needed} चाहिए, ${free} खाली`,
    inSpTime: (time) => `${time} (SP समय में)`,
    titlesShortened:
      'कुछ शीर्षक डिस्क में शीर्षकों की जगह में नहीं आते और उन्हें छोटा कर दिया जाएगा।',
    needsTrack: 'कम से कम एक ऐसा ट्रैक जोड़ें जिसे ट्रांसफ़र किया जा सके।',
    readingFiles: 'फ़ाइलें पढ़ी जा रही हैं…',
    doesNotFit: 'ट्रैक खाली समय में नहीं आते। लॉन्ग-प्ले मोड चुनें या कुछ ट्रैक हटाएँ।',
    consentTitle: (host) => `अपनी फ़ाइलें ${host} को भेजें?`,
    consent: (host, count) =>
      `Sony का एन्कोडर ${host} पर चलता है, जिसे MiniDisc के शौकीन चलाते हैं। ${
        count === 1
          ? 'आपकी फ़ाइल वहाँ भेजी जाती है, एन्कोड होती है और वापस आती है।'
          : `आपकी ${String(count)} फ़ाइलें वहाँ भेजी जाती हैं, एन्कोड होती हैं और वापस आती हैं।`
      } इसके अलावा आपके कंप्यूटर से कुछ नहीं जाता।`,
    sendAndUpload: 'भेजें और ट्रांसफ़र करें',
    useBuiltIn: 'ऐप में मौजूद एन्कोडर इस्तेमाल करें',
    upload: (count) => (count === 1 ? 'ट्रैक ट्रांसफ़र करें' : `${tracks(count)} ट्रांसफ़र करें`),
    uploading: 'ट्रांसफ़र हो रहा है',
    finishedTitle: 'ट्रांसफ़र पूरा हुआ',
    cancel: 'ट्रांसफ़र रद्द करें',
    keepConnected: (progress) => `${progress}। डिवाइस को लगा रहने दें।`,
    converting: (percent) => `बदला जा रहा है ${percent}`,
    conversion: 'रूपांतरण',
    writing: 'डिस्क पर लिखा जा रहा है',
    writingShare: (percent) => `डिस्क पर लिखा जा रहा है ${percent}`,
    stopping: 'मौजूदा ट्रैक के बाद रुकेगा…',
    saved: 'डिवाइस नए ट्रैक डिस्क पर तब लिखता है जब वह बंद होता है या डिस्क निकाली जाती है।',
    uploaded: (count) => `${tracks(count)} ट्रांसफ़र हुए।`,
    cancelledBefore: (title) => `“${title}” से पहले रद्द किया गया।`,
    notUploaded: (titles) =>
      `ये ट्रांसफ़र नहीं हुए, क्योंकि डिवाइस ने जवाब देना बंद कर दिया या ट्रैक नहीं लिया: ${quoted(titles)}।`,
    unreachable: 'कुछ ट्रांसफ़र नहीं हुआ: डिवाइस तक पहुँचा नहीं जा सका।',
    unexpected: 'ट्रांसफ़र अचानक रुक गया। डिस्क पर क्या पहुँचा, यह देखने के लिए रीफ़्रेश करें।',
  },

  recording: {
    selectTracks: 'रिकॉर्ड करने के लिए ट्रैक चुनें।',
    title: (count) => (count === 1 ? 'ट्रैक रिकॉर्ड करें' : `${tracks(count)} रिकॉर्ड करें`),
    description:
      'डेक हर ट्रैक चलाता है और mdconnect उसे रिकॉर्ड करता है, इसलिए इसमें उतना ही समय लगता है जितने लंबे ट्रैक हैं।',
    stepConnect: 'डेक के लाइन या हेडफ़ोन आउटपुट को कंप्यूटर के ऑडियो इनपुट से जोड़ें।',
    stepChoose: 'नीचे वही इनपुट चुनें।',
    stepLevel:
      'डेक पर कोई ट्रैक चलाएँ और उसकी आवाज़ तथा इनपुट गेन ऐसे रखें कि स्तर अधिकतम से नीचे रहे।',
    longTrack:
      'चुना गया एक ट्रैक एक घंटे से लंबा है। उसे रिकॉर्ड करने के लिए कई सौ मेगाबाइट मेमोरी चाहिए।',
    start: 'रिकॉर्डिंग शुरू करें',
    input: 'ऑडियो इनपुट',
    lookingForInputs: 'इनपुट ढूँढे जा रहे हैं…',
    noInput: 'कोई इनपुट उपलब्ध नहीं',
    level: 'इनपुट स्तर',
    chooseFolder: 'रिकॉर्डिंग के लिए फ़ोल्डर चुनें',
    problemTitle: 'इनपुट इस्तेमाल नहीं हो सकता',
    problems: {
      refused:
        'mdconnect इनपुट नहीं सुन सकता क्योंकि ऑडियो लेने की अनुमति नहीं मिली। mdconnect को माइक्रोफ़ोन इस्तेमाल करने दें: macOS में सिस्टम सेटिंग → गोपनीयता और सुरक्षा → माइक्रोफ़ोन; Windows में सेटिंग → गोपनीयता → माइक्रोफ़ोन (“डेस्कटॉप ऐप को माइक्रोफ़ोन इस्तेमाल करने दें” चालू हो); या ब्राउज़र में साइट की सेटिंग।',
      stopped: 'इनपुट बंद हो गया। देखें कि वह अब भी जुड़ा है, फिर उसे दोबारा चुनें।',
      processing:
        'यह इनपुट आवाज़ को साफ़ करता रहता है (इको हटाना, शोर घटाना या अपने आप गेन), जिससे संगीत बदल जाएगा। इसकी जगह लाइन इनपुट या USB ऑडियो इंटरफ़ेस चुनें।',
      missing:
        'इस कंप्यूटर में ऑडियो इनपुट नहीं है। डेक को लाइन या माइक्रोफ़ोन इनपुट से, या USB ऑडियो इंटरफ़ेस से जोड़ें।',
      'not-opened':
        'इनपुट नहीं खुल सका। जो दूसरे ऐप उसका इस्तेमाल कर रहे हों उन्हें बंद करें, फिर से कोशिश करें।',
      folder: 'रिकॉर्डिंग का फ़ोल्डर नहीं खुल सका। फिर से कोशिश करें या दूसरा फ़ोल्डर चुनें।',
    },
    recording: 'रिकॉर्ड हो रहा है',
    finishedTitle: 'रिकॉर्डिंग पूरी हुई',
    stoppedTitle: 'रिकॉर्डिंग रुक गई',
    cancel: 'रिकॉर्डिंग रद्द करें',
    starting: 'डेक शुरू हो रहा है',
    keepPlaying: (progress) => `${progress}। डेक को जुड़ा और चलता रहने दें।`,
    recorded: (percent) => `${percent} रिकॉर्ड हुआ`,
    trackRecorded: 'ट्रैक का रिकॉर्ड हुआ हिस्सा',
    stopping: 'रुक रहा है…',
    savedTo: (count, folder) =>
      plural(count, {
        one: `“${folder}” में ${String(count)} फ़ाइल सहेजी गई`,
        other: `“${folder}” में ${String(count)} फ़ाइलें सहेजी गईं`,
      }),
    downloads: (count) =>
      plural(count, {
        one: `ब्राउज़र से ${String(count)} डाउनलोड का अनुरोध किया गया`,
        other: `ब्राउज़र से ${String(count)} डाउनलोड का अनुरोध किया गया`,
      }),
    ending: {
      done: (where) => `${where}।`,
      cancelled: (where) => `रिकॉर्डिंग रद्द की गई। ${where}।`,
      disconnected: (where) =>
        `डिवाइस डिस्कनेक्ट हो गया। ${where}; जो ट्रैक रिकॉर्ड हो रहा था वह नहीं रखा गया।`,
      'input-lost': (where) =>
        `ऑडियो इनपुट बंद हो गया, इसलिए रिकॉर्डिंग रुक गई। ${where}; जो ट्रैक रिकॉर्ड हो रहा था वह नहीं रखा गया। केबल या ऑडियो इंटरफ़ेस जाँचें, फिर बाकी ट्रैक दोबारा रिकॉर्ड करें।`,
      refused: (where) => `डिवाइस ने चलाने की कमांड नहीं मानी, इसलिए रिकॉर्डिंग रुक गई। ${where}।`,
      failed: (where) =>
        `किसी अनपेक्षित त्रुटि से रिकॉर्डिंग रुक गई। ${where}; जो ट्रैक रिकॉर्ड हो रहा था वह नहीं रखा गया। डिवाइस जाँचें, फिर बाकी ट्रैक दोबारा रिकॉर्ड करें।`,
      'save-failed': (where) =>
        `रिकॉर्डिंग रुक गई क्योंकि एक फ़ाइल सहेजी नहीं जा सकी। ${where}। फ़ोल्डर और खाली जगह जाँचें, फिर बाकी ट्रैक दोबारा रिकॉर्ड करें।`,
    },
    tooLoud: (files) =>
      `इन फ़ाइलों में इनपुट बहुत तेज़ था: ${files.join(', ')}। डेक की आवाज़ या इनपुट गेन कम करें और फिर से रिकॉर्ड करें।`,
  },

  identify: {
    selectTracks: 'पहचानने के लिए ट्रैक चुनें।',
    title: (count) => (count === 1 ? 'ट्रैक पहचानें' : `${tracks(count)} पहचानें`),
    description: 'हर ट्रैक का गाना ढूँढें, नए शीर्षक जाँचें, फिर जो रखने हैं उन्हें लागू करें।',
    method: 'गाने कैसे ढूँढें',
    searchByName: 'नाम से खोजें',
    desktopOnly: 'Shazam सिर्फ़ डेस्कटॉप ऐप में काम करता है।',
    connect:
      'डेक के लाइन या हेडफ़ोन आउटपुट को कंप्यूटर के ऑडियो इनपुट से जोड़ें और नीचे उसे चुनें। डेक हर ट्रैक शुरू से चलाता है और mdconnect सुनता है।',
    about: (minutes) => `लगभग ${String(minutes)} मिनट।`,
    upToAbout: (minutes) => `ज़्यादा से ज़्यादा लगभग ${String(minutes)} मिनट।`,
    format: 'नए शीर्षकों का प्रारूप',
    consentTitle: (service) => `${service} को डेटा भेजें?`,
    consent: {
      shazam:
        'mdconnect जो भी 12 सेकंड का हिस्सा सुनता है, उसका इसी कंप्यूटर पर बना सिग्नेचर और उसकी अवधि Shazam को भेजता है। Shazam की यह सेवा आधिकारिक नहीं है: वह कभी भी जवाब देना बंद कर सकती है। कोई ऑडियो नहीं भेजा जाता।',
      acoustid:
        'mdconnect जो ऑडियो सुनता है, उसका इसी कंप्यूटर पर बना फ़िंगरप्रिंट और हर ट्रैक की अवधि AcoustID (acoustid.org) को भेजता है। कोई ऑडियो नहीं भेजा जाता।',
      musicbrainz:
        'mdconnect MusicBrainz (musicbrainz.org) को सिर्फ़ वे खोज शब्द भेजता है जो आप लिखते हैं, और कुछ नहीं। कोई ऑडियो नहीं भेजा जाता।',
    },
    agree: 'सहमत हूँ, आगे बढ़ें',
    decline: 'न भेजें',
    tableCaption: 'ट्रैक और उनके नए शीर्षक',
    apply: 'लागू करें',
    currentTitle: 'मौजूदा शीर्षक',
    newTitle: 'नया शीर्षक',
    applyTo: (track) => `ट्रैक ${String(track)} पर नया शीर्षक लागू करें`,
    newTitleFor: (track) => `ट्रैक ${String(track)} का नया शीर्षक`,
    savedAs: (title) => `“${title}” के रूप में सहेजा जाएगा`,
    savedAsBoth: (title, fullWidth) => `“${title}” और “${fullWidth}” के रूप में सहेजा जाएगा`,
    notFound: 'पहचाना नहीं गया',
    tooShort: 'पहचानने के लिए बहुत छोटा',
    unreachable: 'सेवा तक नहीं पहुँचा जा सका',
    searchTextFor: (track) => `ट्रैक ${String(track)} के लिए खोज शब्द`,
    needsSearchText: 'खोजने के लिए कोई शीर्षक या कलाकार लिखें।',
    search: 'खोजें',
    searching: 'खोजा जा रहा है…',
    searchFailed: 'सेवा तक नहीं पहुँचा जा सका।',
    noResults: 'कोई रिकॉर्डिंग नहीं मिली।',
    resultsFor: (track) => `ट्रैक ${String(track)} के नतीजे`,
    starting: 'शुरू हो रहा है…',
    listening: (progress) => `${progress} — सुना जा रहा है`,
    asking: (progress, service) => `${progress} — ${service} से पूछा जा रहा है`,
    stopping: 'रुक रहा है…',
    finished: (found, total) =>
      `सुनना पूरा हुआ। मिले गाने: ${String(total)} में से ${String(found)}।`,
    stoppedTitle: 'पहचान रुक गई',
    notApplied: 'नए शीर्षक लागू नहीं हुए।',
    ending: {
      cancelled: 'पहचान रद्द की गई। अब तक मिले नतीजे रखे गए हैं।',
      disconnected: 'डिवाइस डिस्कनेक्ट हो गया, इसलिए पहचान रुक गई।',
      'input-lost':
        'ऑडियो इनपुट बंद हो गया, इसलिए पहचान रुक गई। केबल या ऑडियो इंटरफ़ेस जाँचें, फिर बाकी के लिए दोबारा कोशिश करें।',
      refused: 'डिवाइस ने चलाने की कमांड नहीं मानी, इसलिए पहचान रुक गई।',
      failed: 'किसी अनपेक्षित त्रुटि से पहचान रुक गई। अब तक मिले नतीजे रखे गए हैं।',
    },
    listen: 'सुनकर पहचानें',
    listenRemaining: (count) => `बाकी ${String(count)} को सुनकर पहचानें`,
    applyTitles: 'नए शीर्षक लागू करें',
    nothingTicked: 'ऐसे ट्रैक पर निशान लगाएँ जिसका नया शीर्षक हो।',
    notStorable: (track) =>
      `ट्रैक ${String(track)} के नए शीर्षक में ऐसा कोई अक्षर नहीं है जिसे डिस्क रख सके।`,
    alreadyApplied: 'डिस्क में ये शीर्षक पहले से हैं।',
    doesNotFit: 'नए शीर्षक डिस्क में शीर्षकों की जगह में नहीं आते।',
  },

  settings: {
    description: 'बदलाव तुरंत लागू होते हैं और इस डिवाइस पर याद रखे जाते हैं।',
    sections: {
      language: 'भाषा (Language)',
      appearance: 'दिखावट',
      titles: 'शीर्षक',
      uploads: 'ट्रांसफ़र',
      recognition: 'गानों की पहचान',
    },
    language: {
      label: 'ऐप की भाषा',
      system: (language) => `सिस्टम जैसी (${language})`,
      loadFailed: (language) =>
        `${language} लोड नहीं हो सकी, इसलिए भाषा नहीं बदली। कनेक्शन जाँचें और फिर से कोशिश करें, या ऐप को रीलोड करें।`,
      unreviewed:
        'यह अनुवाद अपने आप किया गया है और अभी तक किसी हिंदी बोलने वाले ने इसे नहीं जाँचा है। <link>सुधार सुझाएँ</link>।',
    },
    fullWidthHint:
      'नाम बदलते और ट्रैक जोड़ते समय पूरी चौड़ाई वाले (जापानी) शीर्षक के फ़ील्ड दिखाता है। डिस्क पर पहले से मौजूद पूरी चौड़ाई वाले शीर्षक हर हाल में रखे जाते हैं।',
    uploadsHint: '“ट्रैक जोड़ें” विंडो इन्हीं विकल्पों के साथ खुलती है।',
    modeHint: 'जो डेक SP मोनो में रिकॉर्ड नहीं कर सकते, वे SP इस्तेमाल करते हैं।',
    onlineEncoder: 'ऑनलाइन एन्कोडर',
    encoderAgreed: (host) => `आपने LP एन्कोडिंग के लिए ${host} को ऑडियो भेजने की सहमति दी है।`,
    encoderNotAgreed: (host) =>
      `आपने ${host} को ऑडियो भेजने की सहमति नहीं दी है। पहली बार फ़ाइलें भेजने से पहले “ट्रैक जोड़ें” विंडो आपसे पूछेगी।`,
    withdraw: 'सहमति वापस लें',
    withdrawFrom: (service) => `${service} के लिए सहमति वापस लें`,
    recognitionHint: 'इनमें से किसी सेवा को पहली बार डेटा भेजने से पहले “पहचानें” आपसे पूछता है।',
    recognitionAgreed: {
      shazam: 'Shazam: आपने mdconnect जो सुनता है उसके सिग्नेचर भेजने की सहमति दी है।',
      acoustid: 'AcoustID: आपने mdconnect जो सुनता है उसके फ़िंगरप्रिंट भेजने की सहमति दी है।',
      musicbrainz: 'MusicBrainz: आपने अपने खोज शब्द भेजने की सहमति दी है।',
    },
    recognitionNotAgreed: {
      shazam:
        'Shazam: आपने सहमति नहीं दी है। Shazam के पहले इस्तेमाल से पहले “पहचानें” आपसे पूछता है।',
      acoustid:
        'AcoustID: आपने सहमति नहीं दी है। AcoustID के पहले इस्तेमाल से पहले “पहचानें” आपसे पूछता है।',
      musicbrainz: 'MusicBrainz: आपने सहमति नहीं दी है। पहली खोज से पहले “पहचानें” आपसे पूछता है।',
    },
    notSaved:
      'इस ब्राउज़र ने mdconnect को बदलाव सहेजने नहीं दिया, इसलिए यह ऐप के रीलोड या बंद होने तक ही रहेगा। ऑनलाइन एन्कोडर की सहमति हमेशा के लिए वापस लेने के लिए, रीलोड करने से पहले इस साइट का सहेजा गया डेटा मिटाएँ।',
    recognitionNotSaved:
      'इस ब्राउज़र ने mdconnect को गाने पहचानने की सेटिंग का बदलाव सहेजने नहीं दिया, इसलिए यह ऐप के रीलोड या बंद होने तक ही रहेगा। किसी पहचान सेवा की सहमति हमेशा के लिए वापस लेने के लिए, रीलोड करने से पहले इस साइट का सहेजा गया डेटा मिटाएँ।',
  },

  appearance: {
    theme: 'थीम',
    transparency: 'पारदर्शिता',
    system: 'सिस्टम',
    themeSystemHint: 'आपके सिस्टम के हल्के या गहरे मोड के अनुसार।',
    light: 'हल्की',
    dark: 'गहरी',
    transparencySystemHint: 'आपके सिस्टम की पारदर्शिता घटाने वाली सेटिंग के अनुसार।',
    reduced: 'कम',
    reducedHint: 'बिना धुंधलेपन के ठोस पैनल।',
    glass: 'काँच',
    glassHint: 'पारभासी काँच जैसे पैनल।',
  },
};
