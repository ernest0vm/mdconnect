import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('ar');

/**
 * Keeps a name, a number with units or other inserted text from changing the order of the Arabic
 * around it: the direction of what is between these two characters is worked out on its own.
 */
const isolate = (text: string) => `\u2068${text}\u2069`;

const quoted = (names: readonly string[]) => names.map((name) => `«${isolate(name)}»`).join('، ');

const numbers = (values: readonly number[]) => list(values.map(String));

/** The number of tracks after a verb or preposition; Arabic says one and two without a number. */
const tracks = (count: number) =>
  plural(count, {
    zero: 'أي مقطع',
    one: 'مقطع واحد',
    two: 'مقطعين',
    few: `${String(count)} مقاطع`,
    many: `${String(count)} مقطعًا`,
    other: `${String(count)} مقطع`,
  });

/** Modern Standard Arabic, with the number formed for each count. */
export const ar: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'إلغاء',
    close: 'إغلاق',
    done: 'تم',
    tryAgain: 'إعادة المحاولة',
    settings: 'الإعدادات',
  },

  shell: {
    freeSoftware: (license) => `mdconnect برنامج حر بموجب ترخيص ${isolate(license)}.`,
    sourceCode: 'الشيفرة المصدرية',
  },

  unsupported: {
    title: 'لا يستطيع هذا المتصفح الوصول إلى أجهزة USB',
    explanation:
      'يتواصل mdconnect مع أجهزة MiniDisc عبر WebUSB، وهذا المتصفح لا يوفّره. افتح هذه الصفحة عبر HTTPS في أحد هذه المتصفحات، على حاسوب أو جهاز Android (متصفحات iPhone وiPad لا توفّر WebUSB):',
    otherBrowsers: 'متصفحات أخرى مبنية على Chromium',
    desktopApp: 'أو استخدم <link>تطبيق سطح المكتب</link>.',
  },

  about: {
    title: 'حول mdconnect',
    description: 'أدِر من حاسوبك أقراص أجهزة Sony NetMD MiniDisc.',
    version: (version) => `الإصدار ${isolate(version)}`,
    build: (commit) => `البنية ${isolate(commit)}`,
    developmentBuild: 'بنية للتطوير',
    credits:
      'نسخة معدّلة من <webminidisc>webminidisc</webminidisc> من Stefano Brilli وAsivery، تستخدم نسخة معدّلة من <netmd>netmd-js</netmd> من المؤلفين أنفسهم، وكلاهما بترخيص GPL-2.0.',
    independent:
      'mdconnect مشروع مستقل مفتوح المصدر، وهو غير تابع لشركة Sony Corporation ولا يحظى بتأييدها أو رعايتها. MiniDisc وNetMD وHi-MD علامات تجارية لشركة Sony.',
  },

  changelog: {
    title: 'سجل التغييرات',
    whatsNew: 'ما الجديد',
    description: 'ما تغيّر في كل إصدار من mdconnect، من الأحدث إلى الأقدم.',
  },

  connect: {
    title: 'وصّل جهاز MiniDisc',
    connect: 'توصيل جهاز',
    connectAnother: 'توصيل جهاز آخر',
    connecting: 'جارٍ التوصيل',
    connected: (device) => `تم توصيل ${isolate(device)}.`,
    disconnected: (device) => `انقطع اتصال ${isolate(device)}.`,
    promptAll: 'وصّل جهاز NetMD أو Hi-MD عبر USB، ثم اتصل به.',
    promptNetMd: 'وصّل جهاز NetMD (أو جهاز Hi-MD في وضع NetMD) عبر USB، ثم اتصل به.',
    toPlay: 'وصّل جهازًا للتشغيل.',
    toEdit: 'وصّل جهازًا لعرض مقاطعه وتعديلها.',
    noDevice: 'لا يوجد جهاز متصل',
    unpluggedTitle: 'فُصل الجهاز',
    unplugged: (device) =>
      `فُصل ${isolate(device)}. بعد إعادة توصيله، انقر على «توصيل جهاز» واختره مجددًا من قائمة المتصفح: ليس لهذا الجهاز رقم تسلسلي عبر USB، لذلك لا يتذكره المتصفح إلا ما دام موصولًا.`,
  },

  chooser: {
    title: 'اختر جهازًا',
    description: 'هناك عدة أجهزة MiniDisc متصلة.',
    serial: (serial) => `الرقم التسلسلي ${isolate(serial)}`,
    lookIdentical: 'تبدو بعض الأجهزة متطابقة. للتأكد، افصل الجهاز الآخر، ثم ألغِ وأعد الاتصال.',
  },

  guidance: {
    reconnect: 'افصل الجهاز، ثم أعد توصيله وحاول مرة أخرى.',
    driverTitle: 'يلزم برنامج تشغيل',
    driver:
      'يحتاج Windows إلى برنامج تشغيل USB لهذا الجهاز قبل أن يستطيع mdconnect فتحه. ثبّته مرة واحدة، ثم أعد توصيل الجهاز.',
    windowsSteps: 'خطوات الإعداد على Windows',
    permissionTitle: 'يلزم إذن',
    permission:
      'لا يملك حسابك إذنًا بفتح هذا الجهاز. ثبّت قاعدة udev الخاصة بـ mdconnect، ثم أعد توصيل الجهاز.',
    linuxSteps: 'خطوات الإعداد على Linux',
    busyTitle: 'الجهاز مشغول',
    busy: 'أغلق التطبيقات الأخرى التي قد تستخدم الجهاز، ثم أعد توصيله.',
    notOpenedTitle: 'تعذّر فتح الجهاز',
    noDeviceTitle: 'لم يُعثر على جهاز',
    noDevice: 'لم يُعثر على أي جهاز MiniDisc مدعوم.',
    checkCable: 'افحص كابل USB.',
    checkCableAndList: 'افحص كابل USB واختر الجهاز من قائمة المتصفح.',
    checkMode: 'تأكد من أن الجهاز في وضع NetMD أو Hi-MD.',
    noHiMdYet: 'لا يدعم mdconnect وضع Hi-MD بعد؛ حوّل الجهاز إلى وضع NetMD إن كان متاحًا فيه.',
    cancelledTitle: 'أُلغي',
    cancelled: 'لم يُختر أي جهاز.',
    unknownTitle: 'حدث خطأ ما',
  },

  blocked: {
    recording: 'انتظر حتى ينتهي التسجيل.',
    identifying: 'انتظر حتى ينتهي التعرّف.',
    saving: 'انتظر حتى ينتهي التغيير الجاري.',
    changing: 'انتظر حتى ينتهي التغيير أو النقل الجاري.',
    protectedEdit: 'القرص محمي من الكتابة. حرّك لسان الحماية فيه لتعديله.',
  },

  disc: {
    region: 'القرص',
    untitled: 'قرص بلا عنوان',
    writeProtected: 'محمي من الكتابة',
    space: 'مساحة القرص',
    capacity: (used, free, total) =>
      `المستخدم ${isolate(used)} · المتاح ${isolate(free)} · الإجمالي ${isolate(total)}`,
    capacityText: (used, total) => `استُخدم ${isolate(used)} من ${isolate(total)}`,
    rename: 'إعادة تسمية القرص',
    blank: 'هذا القرص فارغ.',
    refresh: 'تحديث',
    retry: 'إعادة المحاولة',
    reading: 'جارٍ قراءة القرص…',
    noDiscTitle: 'لا يوجد قرص',
    noDisc: 'أدخل قرص MiniDisc، ثم حدّث.',
    inUseTitle: 'الجهاز قيد الاستخدام',
    inUse:
      'تعذّر على mdconnect فتح الجهاز. إذا كان تطبيق آخر أو علامة تبويب أخرى في المتصفح يستخدمه، فأغلقه أولًا ثم أعد المحاولة.',
    hiMdTitle: 'لا يمكن قراءة هذا الجهاز',
    hiMd: 'الجهاز في وضع Hi-MD. لا يستطيع mdconnect قراءة الأقراص في وضع Hi-MD بعد؛ حوّل الجهاز إلى وضع NetMD إن كان متاحًا فيه، ثم أعد المحاولة.',
    readFailedTitle: 'تعذّرت قراءة القرص',
    readFailed: 'توقف الجهاز عن الاستجابة أثناء قراءة القرص. افحص القرص والكابل، ثم أعد المحاولة.',
  },

  tracks: {
    region: 'المقاطع',
    listLabel: 'قائمة المقاطع',
    actionsLabel: 'إجراءات المقاطع',
    actions: {
      rename: 'إعادة تسمية',
      moveUp: 'نقل لأعلى',
      moveDown: 'نقل لأسفل',
      group: 'تجميع',
      delete: 'حذف',
      record: 'تسجيل',
      identify: 'تعرّف',
    },
    clearSelection: 'مسح التحديد',
    selected: (count) =>
      plural(count, {
        zero: 'لم يُحدد أي مقطع',
        one: 'حُدد مقطع واحد',
        two: 'حُدد مقطعان',
        few: `حُددت ${String(count)} مقاطع`,
        many: `حُدد ${String(count)} مقطعًا`,
        other: `حُدد ${String(count)} مقطع`,
      }),
    hint: 'حدد مقاطع لتعديلها، أو اسحب مقطعًا لنقله.',
    columns: {
      selected: 'التحديد',
      play: 'تشغيل',
      title: 'العنوان',
      duration: 'المدة',
      mode: 'الوضع',
    },
    untitled: 'بلا عنوان',
    unknownMode: 'وضع غير معروف',
    mono: (mode) => `${isolate(mode)} أحادي`,
    name: (track) => `المقطع ${String(track)}`,
    progress: (position, total, title) =>
      `المقطع ${String(position)} من ${String(total)}: «${isolate(title)}»`,
    row: (track, title) => `المقطع ${String(track)}: ${isolate(title)}`,
    select: (track) => `تحديد المقطع ${String(track)}`,
    play: (track) => `تشغيل المقطع ${String(track)}`,
    pause: (track) => `إيقاف المقطع ${String(track)} مؤقتًا، قيد التشغيل`,
    resume: (track) => `استئناف المقطع ${String(track)}، متوقف مؤقتًا`,
    renameGroup: 'إعادة تسمية المجموعة',
    ungroup: 'فك التجميع',
    first: 'هذا هو المقطع الأول.',
    last: 'هذا هو المقطع الأخير.',
  },

  player: {
    label: 'المشغّل',
    previous: 'المقطع السابق',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    stop: 'إيقاف',
    next: 'المقطع التالي',
    states: {
      ready: 'متوقف',
      playing: 'قيد التشغيل',
      paused: 'متوقف مؤقتًا',
      fastForward: 'تقديم سريع',
      rewind: 'ترجيع',
      readingTOC: 'جارٍ قراءة القرص',
      noDisc: 'لا يوجد قرص',
      discBlank: 'قرص فارغ',
      readyForTransfer: 'جاهز للنقل',
      unknown: 'حالة غير معروفة',
    },
    noStatus: 'لا يبلّغ الجهاز عن حالته',
    announcement: (state, track, title) =>
      `${isolate(state)}: المقطع ${String(track)}، ${isolate(title)}`,
    waitForRead: 'انتظر حتى تنتهي قراءة القرص.',
    notReadable: 'لا يمكن قراءة الجهاز، لذلك لا يمكنه التشغيل.',
    insertDisc: 'أدخل قرصًا لتشغيله.',
    refused: 'لم يقبل الجهاز الأمر.',
    noAnswer: 'توقف الجهاز عن الاستجابة. افحص الكابل، ثم حاول مرة أخرى.',
  },

  editing: {
    groupEmpty: 'حدد المقاطع المراد تجميعها.',
    groupNotConsecutive: 'حدد مقاطع متتالية لتجميعها.',
    groupAlready: 'بعض المقاطع المحددة موجودة في مجموعة بالفعل.',
    saving: 'جارٍ حفظ التغييرات…',
    saved: 'تم الحفظ. يكتب الجهاز التغييرات على القرص عندما يتوقف أو عند إخراج القرص.',
    notSavedTitle: 'لم يُحفظ التغيير',
    refused: 'رفض الجهاز التغيير، لذلك تعذّر حفظه. يظهر القرص كما يبلّغ عنه الجهاز.',
    unsupportedTitle:
      'يحتوي العنوان على أحرف لا يستطيع القرص تخزينها، لذلك لم يُحفظ شيء. عدّل العنوان وحاول مرة أخرى.',
    failed:
      'توقف الجهاز عن الاستجابة أثناء حفظ التغيير. يظهر القرص كما يبلّغ عنه الجهاز؛ تحقق منه قبل المحاولة مرة أخرى.',
    noRoom:
      'لا توجد مساحة في القرص لهذه العناوين والمجموعات، لذلك لم يتغير شيء. قصّر بعض العناوين وحاول مرة أخرى.',
  },

  titles: {
    renameTrack: (track) => `إعادة تسمية المقطع ${String(track)}`,
    groupTracks: (count) => `تجميع ${tracks(count)}`,
    stores: 'يخزّن القرص الحروف اللاتينية بلا علامات تشكيل، والأرقام، والكاتاكانا بنصف عرض.',
    storesFullWidth: 'يمكن أن يحتوي العنوان كامل العرض على نص ياباني.',
    title: 'العنوان',
    fullWidth: 'عنوان كامل العرض (اختياري)',
    savedAs: 'يُحفظ بالشكل «<stored></stored>».',
    left: (characters) =>
      plural(characters, {
        zero: 'لم يتبقَّ في القرص أي حرف.',
        one: 'تبقّى في القرص حرف واحد.',
        two: 'تبقّى في القرص حرفان.',
        few: `تبقّت في القرص ${String(characters)} أحرف.`,
        many: `تبقّى في القرص ${String(characters)} حرفًا.`,
        other: `تبقّى في القرص ${String(characters)} حرف.`,
      }),
    fullWidthLeft: (characters) =>
      plural(characters, {
        zero: 'لم يتبقَّ في القرص أي حرف كامل العرض.',
        one: 'تبقّى في القرص حرف واحد كامل العرض.',
        two: 'تبقّى في القرص حرفان كاملا العرض.',
        few: `تبقّت في القرص ${String(characters)} أحرف كاملة العرض.`,
        many: `تبقّى في القرص ${String(characters)} حرفًا كامل العرض.`,
        other: `تبقّى في القرص ${String(characters)} حرف كامل العرض.`,
      }),
    groupNeedsTitle: 'تحتاج المجموعة إلى عنوان.',
    doesNotFit: 'لا يتسع ما تبقّى من القرص لهذا العنوان. قصّره لحفظه.',
  },

  erase: {
    deleteTitle: (count) => `هل تريد حذف ${tracks(count)}؟`,
    deleteWarning: (count) =>
      `${plural(count, {
        zero: 'لن يُمحى أي مقطع من القرص.',
        one: 'سيُمحى مقطع واحد من القرص.',
        two: 'سيُمحى مقطعان من القرص.',
        few: `ستُمحى ${String(count)} مقاطع من القرص.`,
        many: `سيُمحى ${String(count)} مقطعًا من القرص.`,
        other: `سيُمحى ${String(count)} مقطع من القرص.`,
      })} لا يمكن التراجع عن هذا الإجراء.`,
    deleteConfirm: (count) => `حذف ${tracks(count)}`,
    wipe: 'محو القرص بالكامل',
    wipeTitle: (disc) => `هل تريد محو كل ما في «${isolate(disc)}»؟`,
    wipeWarning: 'ستُمحى كل المقاطع وكل العناوين في هذا القرص. لا يمكن التراجع عن هذا الإجراء.',
  },

  menu: {
    more: 'المزيد',
    exportCsv: 'تصدير العناوين إلى CSV',
    importCsv: 'استيراد العناوين من CSV',
    about: 'حول',
    exit: 'خروج',
    support: 'المساعدة والأسئلة الشائعة',
    source: 'الشيفرة المصدرية على GitHub',
    donate: 'تبرّع',
    noDiscRead: 'لم يُقرأ أي قرص.',
    writeProtected: 'القرص محمي من الكتابة.',
  },

  import: {
    title: 'استيراد العناوين',
    from: (file) => `من «${isolate(file)}». لن يُكتب شيء حتى تستورد.`,
    counts: (file, disc) =>
      `عدد المقاطع في الملف: ${String(file)}؛ وعددها في القرص: ${String(disc)}.`,
    ignored: (ignored) =>
      plural(ignored.length, {
        zero: `سيُتجاهل المقطع ${numbers(ignored)} من الملف.`,
        one: `سيُتجاهل المقطع ${numbers(ignored)} من الملف.`,
        two: `سيُتجاهل المقطعان ${numbers(ignored)} من الملف.`,
        few: `ستُتجاهل المقاطع ${numbers(ignored)} من الملف.`,
        many: `ستُتجاهل المقاطع ${numbers(ignored)} من الملف.`,
        other: `ستُتجاهل المقاطع ${numbers(ignored)} من الملف.`,
      }),
    allMatch: 'كل المقاطع في الملف مطابقة للقرص.',
    mismatches: 'هذه المقاطع غير متطابقة. ضع علامة على ما تريد تسميته رغم ذلك.',
    mismatch: (track, file, disc) =>
      `المقطع ${String(track)}: في الملف ${isolate(file)}، وفي القرص ${isolate(disc)}.`,
    noDuration: 'بلا مدة',
    failedTitle: 'لم يُستورد الملف',
    notATitleList: (file) =>
      `«${isolate(file)}» ليس قائمة عناوين يستطيع mdconnect قراءتها: يجب أن يحتوي على أعمدة ملف CSV الخاص بـ webminidisc.`,
    unreadable: (file) => `تعذّرت قراءة «${isolate(file)}». اختر الملف مرة أخرى.`,
  },

  upload: {
    addTracks: 'إضافة مقاطع',
    description: 'لن يُكتب شيء حتى تبدأ النقل. توضع المقاطع الجديدة بعد آخر مقطع في القرص.',
    writeProtected: 'القرص محمي من الكتابة. حرّك لسان الحماية فيه لإضافة مقاطع.',
    notAddedTitle: 'لم تُضف الملفات',
    notAudio: (files) => `ليست ملفات صوتية، لذلك لم تُضف: ${quoted(files)}.`,
    recordingMode: 'وضع التسجيل',
    lpEncoder: 'مرمّز LP',
    encoders: {
      'built-in': 'مدمج، دون اتصال',
      online: 'مرمّز Sony، عبر الإنترنت',
    },
    builtInHint: 'يعمل المرمّز المدمج دون اتصال، لكن جودته أقل من جودة مرمّز Sony.',
    onlineHint: (host) => `تُرسل ملفاتك الصوتية إلى ${isolate(host)} لترميزها.`,
    titlesFrom: 'مصدر العناوين',
    titleSources: {
      file: 'اسم الملف',
      title: 'العنوان',
      'album-title': 'الألبوم – العنوان',
      'artist-title': 'الفنان – العنوان',
      'title-artist': 'العنوان – الفنان',
      'artist-album-title': 'الفنان – الألبوم – العنوان',
    },
    fullWidthTitles: 'عناوين كاملة العرض',
    replayGain: 'استخدام ReplayGain',
    listLabel: 'المقاطع المراد نقلها',
    titleOf: (track) => `عنوان المقطع ${String(track)}`,
    fullWidthTitleOf: (track) => `العنوان كامل العرض للمقطع ${String(track)}`,
    moveUp: (track) => `نقل المقطع ${String(track)} لأعلى`,
    moveDown: (track) => `نقل المقطع ${String(track)} لأسفل`,
    remove: (track) => `إزالة المقطع ${String(track)}`,
    reading: 'جارٍ القراءة…',
    already: (mode) => `بصيغة ${isolate(mode)} بالفعل`,
    willBeSkipped: (reason) => `سيُتخطى: ${isolate(reason)}`,
    skipped: (title, reason) => `تم تخطي «${isolate(title)}»: ${isolate(reason)}.`,
    skipReasons: {
      unreadable: 'تعذّرت قراءة الملف',
      'not-decodable': 'تعذّر فك ترميز الملف',
      'not-supported': 'لا يمكن نقل هذا النوع من الملفات',
      'online-encoder-unavailable': 'المرمّز عبر الإنترنت غير متاح',
      'encoder-failed': 'تعذّر ترميز الملف',
      empty: 'لا يحتوي الملف على صوت',
    },
    addMore: 'إضافة ملفات أخرى',
    timeNeeded: 'الوقت اللازم في القرص',
    time: (needed, free) => `يلزم ${isolate(needed)} من ${isolate(free)} متاحة`,
    inSpTime: (time) => `${isolate(time)} (بحساب وقت SP)`,
    titlesShortened: 'لا تتسع مساحة العناوين في القرص لبعض العناوين، لذلك ستُقصّر.',
    needsTrack: 'أضف مقطعًا واحدًا على الأقل يمكن نقله.',
    readingFiles: 'جارٍ قراءة الملفات…',
    doesNotFit: 'لا يتسع الوقت المتاح للمقاطع. اختر وضع تشغيل طويل أو أزل بعض المقاطع.',
    consentTitle: (host) => `هل تريد إرسال ملفاتك إلى ${isolate(host)}؟`,
    consent: (host, count) =>
      `يعمل مرمّز Sony على ${isolate(host)}، وهي خدمة يديرها هواة MiniDisc. ${
        count === 1
          ? 'يُرسل ملفك إليها ويُرمّز ثم يُعاد.'
          : `تُرسل ملفاتك (${String(count)}) إليها وتُرمّز ثم تُعاد.`
      } لا يغادر حاسوبك أي شيء آخر.`,
    sendAndUpload: 'إرسال ونقل',
    useBuiltIn: 'استخدام المرمّز المدمج',
    upload: (count) => (count === 1 ? 'نقل المقطع' : `نقل ${tracks(count)}`),
    uploading: 'جارٍ النقل',
    finishedTitle: 'انتهى النقل',
    cancel: 'إلغاء النقل',
    keepConnected: (progress) => `${isolate(progress)}. أبقِ الجهاز متصلًا.`,
    converting: (percent) => `جارٍ التحويل ${isolate(percent)}`,
    conversion: 'التحويل',
    writing: 'جارٍ الكتابة على القرص',
    writingShare: (percent) => `جارٍ الكتابة على القرص ${isolate(percent)}`,
    stopping: 'سيتوقف بعد المقطع الحالي…',
    saved: 'يكتب الجهاز المقاطع الجديدة على القرص عندما يتوقف أو عند إخراج القرص.',
    uploaded: (count) =>
      plural(count, {
        zero: 'لم يُنقل أي مقطع.',
        one: 'نُقل مقطع واحد.',
        two: 'نُقل مقطعان.',
        few: `نُقلت ${String(count)} مقاطع.`,
        many: `نُقل ${String(count)} مقطعًا.`,
        other: `نُقل ${String(count)} مقطع.`,
      }),
    cancelledBefore: (title) => `أُلغي قبل «${isolate(title)}».`,
    notUploaded: (titles) =>
      `لم تُنقل، لأن الجهاز توقف عن الاستجابة أو رفض المقطع: ${quoted(titles)}.`,
    unreachable: 'لم يُنقل شيء: تعذّر الوصول إلى الجهاز.',
    unexpected: 'توقف النقل بشكل غير متوقع. حدّث لمعرفة ما وصل إلى القرص.',
  },

  recording: {
    selectTracks: 'حدد مقاطع لتسجيلها.',
    title: (count) => (count === 1 ? 'تسجيل المقطع' : `تسجيل ${tracks(count)}`),
    description:
      'يشغّل المسجّل كل مقطع بينما يسجّله mdconnect، لذلك يستغرق الأمر مدة المقاطع نفسها.',
    stepConnect: 'وصّل مخرج الخط أو مخرج السماعات في المسجّل بمدخل الصوت في الحاسوب.',
    stepChoose: 'اختر ذلك المدخل أدناه.',
    stepLevel:
      'شغّل مقطعًا على المسجّل واضبط مستوى صوته وكسب المدخل بحيث يبقى المستوى دون الحد الأقصى.',
    longTrack:
      'أحد المقاطع المحددة أطول من ساعة. يحتاج تسجيله إلى عدة مئات من الميغابايت من الذاكرة.',
    start: 'بدء التسجيل',
    input: 'مدخل الصوت',
    lookingForInputs: 'جارٍ البحث عن المداخل…',
    noInput: 'لا يوجد مدخل متاح',
    level: 'مستوى المدخل',
    chooseFolder: 'اختر مجلدًا للتسجيلات',
    problemTitle: 'لا يمكن استخدام المدخل',
    problems: {
      refused:
        'لا يستطيع mdconnect سماع المدخل لأن التقاط الصوت رُفض. اسمح لـ mdconnect باستخدام الميكروفون: في macOS من إعدادات النظام ← الخصوصية والأمن ← الميكروفون؛ وفي Windows من الإعدادات ← الخصوصية ← الميكروفون (مع تفعيل «السماح لتطبيقات سطح المكتب بالوصول إلى الميكروفون»)؛ أو في المتصفح من إعدادات الموقع.',
      stopped: 'توقف المدخل. تأكد من أنه ما زال موصولًا، ثم اختره مرة أخرى.',
      processing:
        'يواصل هذا المدخل معالجة الصوت (إلغاء الصدى أو كبت الضوضاء أو الكسب التلقائي)، وهذا سيغيّر الموسيقى. اختر مدخل خط أو واجهة صوت USB بدلًا منه.',
      missing:
        'ليس في هذا الحاسوب مدخل صوت. وصّل المسجّل بمدخل خط أو ميكروفون، أو عبر واجهة صوت USB.',
      'not-opened': 'تعذّر فتح المدخل. أغلق التطبيقات الأخرى التي قد تستخدمه، ثم حاول مرة أخرى.',
      folder: 'تعذّر فتح مجلد التسجيلات. حاول مرة أخرى أو اختر مجلدًا آخر.',
    },
    recording: 'جارٍ التسجيل',
    finishedTitle: 'انتهى التسجيل',
    stoppedTitle: 'توقف التسجيل',
    cancel: 'إلغاء التسجيل',
    starting: 'جارٍ تشغيل المسجّل',
    keepPlaying: (progress) => `${isolate(progress)}. أبقِ المسجّل متصلًا وقيد التشغيل.`,
    recorded: (percent) => `سُجّل ${isolate(percent)}`,
    trackRecorded: 'ما سُجّل من المقطع',
    stopping: 'جارٍ الإيقاف…',
    savedTo: (count, folder) =>
      `${plural(count, {
        zero: 'لم يُحفظ أي ملف',
        one: 'حُفظ ملف واحد',
        two: 'حُفظ ملفان',
        few: `حُفظت ${String(count)} ملفات`,
        many: `حُفظ ${String(count)} ملفًا`,
        other: `حُفظ ${String(count)} ملف`,
      })} في «${isolate(folder)}»`,
    downloads: (count) =>
      plural(count, {
        zero: 'لم يُطلب من المتصفح أي تنزيل',
        one: 'طُلب من المتصفح تنزيل واحد',
        two: 'طُلب من المتصفح تنزيلان',
        few: `طُلبت من المتصفح ${String(count)} تنزيلات`,
        many: `طُلب من المتصفح ${String(count)} تنزيلًا`,
        other: `طُلب من المتصفح ${String(count)} تنزيل`,
      }),
    ending: {
      done: (where) => `${isolate(where)}.`,
      cancelled: (where) => `أُلغي التسجيل. ${isolate(where)}.`,
      disconnected: (where) =>
        `فُصل الجهاز. ${isolate(where)}؛ ولم يُحتفظ بالمقطع الذي كان قيد التسجيل.`,
      'input-lost': (where) =>
        `توقف مدخل الصوت، فتوقف التسجيل. ${isolate(where)}؛ ولم يُحتفظ بالمقطع الذي كان قيد التسجيل. افحص الكابل أو واجهة الصوت، ثم سجّل الباقي مرة أخرى.`,
      refused: (where) => `رفض الجهاز أمر تشغيل، فتوقف التسجيل. ${isolate(where)}.`,
      failed: (where) =>
        `توقف التسجيل بسبب خطأ غير متوقع. ${isolate(where)}؛ ولم يُحتفظ بالمقطع الذي كان قيد التسجيل. افحص الجهاز، ثم سجّل الباقي مرة أخرى.`,
      'save-failed': (where) =>
        `توقف التسجيل لأن أحد الملفات تعذّر حفظه. ${isolate(where)}. افحص المجلد والمساحة المتاحة، ثم سجّل الباقي مرة أخرى.`,
    },
    tooLoud: (files) =>
      `كان صوت المدخل عاليًا جدًا في ${files.map(isolate).join('، ')}. اخفض صوت المسجّل أو كسب المدخل وسجّل مرة أخرى.`,
  },

  identify: {
    selectTracks: 'حدد مقاطع للتعرّف عليها.',
    title: (count) => (count === 1 ? 'التعرّف على المقطع' : `التعرّف على ${tracks(count)}`),
    description: 'اعثر على أغنية كل مقطع، وراجع العناوين الجديدة، ثم طبّق ما تريد الاحتفاظ به.',
    method: 'طريقة العثور على الأغاني',
    searchByName: 'البحث بالاسم',
    desktopOnly: 'لا يعمل Shazam إلا في تطبيق سطح المكتب.',
    connect:
      'وصّل مخرج الخط أو مخرج السماعات في المسجّل بمدخل الصوت في الحاسوب، واختره أدناه. يشغّل المسجّل كل مقطع من بدايته بينما يستمع mdconnect.',
    about: (minutes) =>
      plural(minutes, {
        zero: 'أقل من دقيقة.',
        one: 'دقيقة واحدة تقريبًا.',
        two: 'دقيقتان تقريبًا.',
        few: `${String(minutes)} دقائق تقريبًا.`,
        many: `${String(minutes)} دقيقة تقريبًا.`,
        other: `${String(minutes)} دقيقة تقريبًا.`,
      }),
    upToAbout: (minutes) =>
      plural(minutes, {
        zero: 'أقل من دقيقة.',
        one: 'دقيقة واحدة تقريبًا على الأكثر.',
        two: 'دقيقتان تقريبًا على الأكثر.',
        few: `${String(minutes)} دقائق تقريبًا على الأكثر.`,
        many: `${String(minutes)} دقيقة تقريبًا على الأكثر.`,
        other: `${String(minutes)} دقيقة تقريبًا على الأكثر.`,
      }),
    format: 'تنسيق العناوين الجديدة',
    consentTitle: (service) => `هل تريد إرسال بيانات إلى ${isolate(service)}؟`,
    consent: {
      shazam:
        'يرسل mdconnect إلى Shazam بصمة مميّزة لكل مقتطف مدته 12 ثانية يسمعه، تُنشأ على هذا الحاسوب، مع مدة المقتطف. خدمة Shazam هذه غير رسمية: قد تتوقف عن الاستجابة في أي وقت. لا يُرسل أي صوت.',
      acoustid:
        'يرسل mdconnect إلى AcoustID (acoustid.org) بصمة للصوت الذي يسمعه، تُنشأ على هذا الحاسوب، مع مدة كل مقطع. لا يُرسل أي صوت.',
      musicbrainz:
        'يرسل mdconnect إلى MusicBrainz (musicbrainz.org) نص البحث الذي تكتبه ولا شيء غيره. لا يُرسل أي صوت.',
    },
    agree: 'موافقة ومتابعة',
    decline: 'عدم الإرسال',
    tableCaption: 'المقاطع وعناوينها الجديدة',
    apply: 'تطبيق',
    currentTitle: 'العنوان الحالي',
    newTitle: 'العنوان الجديد',
    applyTo: (track) => `تطبيق عنوان جديد على المقطع ${String(track)}`,
    newTitleFor: (track) => `العنوان الجديد للمقطع ${String(track)}`,
    savedAs: (title) => `يُحفظ بالشكل «${isolate(title)}»`,
    savedAsBoth: (title, fullWidth) => `يُحفظ بالشكل «${isolate(title)}» و«${isolate(fullWidth)}»`,
    notFound: 'لم يُتعرّف عليه',
    tooShort: 'أقصر من أن يُتعرّف عليه',
    unreachable: 'تعذّر الوصول إلى الخدمة',
    searchTextFor: (track) => `نص البحث للمقطع ${String(track)}`,
    needsSearchText: 'اكتب عنوانًا أو اسم فنان للبحث عنه.',
    search: 'بحث',
    searching: 'جارٍ البحث…',
    searchFailed: 'تعذّر الوصول إلى الخدمة.',
    noResults: 'لم يُعثر على تسجيلات.',
    resultsFor: (track) => `نتائج المقطع ${String(track)}`,
    starting: 'جارٍ البدء…',
    listening: (progress) => `${isolate(progress)} — جارٍ الاستماع`,
    asking: (progress, service) => `${isolate(progress)} — جارٍ سؤال ${isolate(service)}`,
    stopping: 'جارٍ الإيقاف…',
    finished: (found, total) =>
      `انتهى الاستماع. الأغاني التي عُثر عليها: ${String(found)} من ${String(total)}.`,
    stoppedTitle: 'توقف التعرّف',
    notApplied: 'لم تُطبّق العناوين الجديدة.',
    ending: {
      cancelled: 'أُلغي التعرّف. ستبقى النتائج التي عُثر عليها حتى الآن.',
      disconnected: 'فُصل الجهاز، فتوقف التعرّف.',
      'input-lost':
        'توقف مدخل الصوت، فتوقف التعرّف. افحص الكابل أو واجهة الصوت، ثم حاول مرة أخرى مع الباقي.',
      refused: 'رفض الجهاز أمر تشغيل، فتوقف التعرّف.',
      failed: 'توقف التعرّف بسبب خطأ غير متوقع. ستبقى النتائج التي عُثر عليها حتى الآن.',
    },
    listen: 'التعرّف بالاستماع',
    listenRemaining: (count) => `التعرّف بالاستماع على الباقي (${String(count)})`,
    applyTitles: 'تطبيق العناوين الجديدة',
    nothingTicked: 'ضع علامة على مقطع له عنوان جديد.',
    notStorable: (track) =>
      `لا يحتوي العنوان الجديد للمقطع ${String(track)} على أي حرف يستطيع القرص تخزينه.`,
    alreadyApplied: 'هذه العناوين موجودة في القرص بالفعل.',
    doesNotFit: 'لا تتسع مساحة العناوين في القرص للعناوين الجديدة.',
  },

  settings: {
    description: 'تُطبّق التغييرات فورًا وتُحفظ على هذا الجهاز.',
    sections: {
      language: 'اللغة (Language)',
      appearance: 'المظهر',
      titles: 'العناوين',
      uploads: 'النقل',
      recognition: 'التعرّف على الأغاني',
    },
    language: {
      label: 'لغة التطبيق',
      system: (language) => `مثل النظام (${isolate(language)})`,
      loadFailed: (language) =>
        `تعذّر تحميل ${isolate(language)}، لذلك لم تتغير اللغة. تحقق من الاتصال وحاول مرة أخرى، أو أعد تحميل التطبيق.`,
      unreviewed:
        'أُنجزت هذه الترجمة آليًا ولم يراجعها بعد أي متحدث باللغة. <link>اقترح تصحيحًا</link>.',
    },
    fullWidthHint:
      'يعرض حقول العناوين كاملة العرض (اليابانية) عند إعادة التسمية وإضافة المقاطع. تبقى العناوين كاملة العرض الموجودة في القرص في كلتا الحالتين.',
    uploadsHint: 'تبدأ نافذة «إضافة مقاطع» بهذه الخيارات.',
    modeHint: 'المسجّلات التي لا تستطيع التسجيل بوضع SP أحادي تستخدم SP.',
    onlineEncoder: 'المرمّز عبر الإنترنت',
    encoderAgreed: (host) => `وافقت على إرسال الصوت إلى ${isolate(host)} لترميز LP.`,
    encoderNotAgreed: (host) =>
      `لم توافق على إرسال الصوت إلى ${isolate(host)}. تسألك نافذة «إضافة مقاطع» قبل إرسال الملفات للمرة الأولى.`,
    withdraw: 'سحب الموافقة',
    withdrawFrom: (service) => `سحب الموافقة الخاصة بـ ${isolate(service)}`,
    recognitionHint: 'يسألك «تعرّف» قبل إرسال البيانات إلى أي من هذه الخدمات للمرة الأولى.',
    recognitionAgreed: {
      shazam: 'Shazam: وافقت على إرسال بصمات مميّزة لما يسمعه mdconnect.',
      acoustid: 'AcoustID: وافقت على إرسال بصمات لما يسمعه mdconnect.',
      musicbrainz: 'MusicBrainz: وافقت على إرسال نص بحثك.',
    },
    recognitionNotAgreed: {
      shazam: 'Shazam: لم تمنح موافقتك. يسألك «تعرّف» قبل استخدام Shazam للمرة الأولى.',
      acoustid: 'AcoustID: لم تمنح موافقتك. يسألك «تعرّف» قبل استخدام AcoustID للمرة الأولى.',
      musicbrainz: 'MusicBrainz: لم تمنح موافقتك. يسألك «تعرّف» قبل البحث الأول.',
    },
    notSaved:
      'لم يسمح هذا المتصفح لـ mdconnect بحفظ التغيير، لذلك يسري فقط حتى إعادة تحميل التطبيق أو إغلاقه. لسحب الموافقة على المرمّز عبر الإنترنت نهائيًا، امسح البيانات المحفوظة لهذا الموقع قبل إعادة التحميل.',
    recognitionNotSaved:
      'لم يسمح هذا المتصفح لـ mdconnect بحفظ التغيير في التعرّف على الأغاني، لذلك يسري فقط حتى إعادة تحميل التطبيق أو إغلاقه. لسحب الموافقة على إحدى خدمات التعرّف نهائيًا، امسح البيانات المحفوظة لهذا الموقع قبل إعادة التحميل.',
  },

  appearance: {
    theme: 'السمة',
    transparency: 'الشفافية',
    system: 'النظام',
    themeSystemHint: 'يتبع الوضع الفاتح أو الداكن في نظامك.',
    light: 'فاتحة',
    dark: 'داكنة',
    transparencySystemHint: 'يتبع إعداد تقليل الشفافية في نظامك.',
    reduced: 'مخفّضة',
    reducedHint: 'لوحات معتمة بلا تمويه.',
    glass: 'زجاج',
    glassHint: 'لوحات زجاجية شبه شفافة.',
  },
};
