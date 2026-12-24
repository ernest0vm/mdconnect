import { formatter } from '../formatter';
import type { Messages } from './en';

const { list } = formatter('ja');

const quoted = (names: readonly string[]) => names.map((name) => `「${name}」`).join('、');

const tracks = (count: number) => `${String(count)}曲`;

/** Japanese, in the polite form. */
export const ja: Messages = {
  sentences: (parts) => parts.join(''),

  common: {
    cancel: 'キャンセル',
    close: '閉じる',
    done: '完了',
    tryAgain: 'もう一度試す',
    settings: '設定',
  },

  shell: {
    freeSoftware: (license) =>
      `mdconnectは${license}ライセンスで提供されるフリーソフトウェアです。`,
    sourceCode: 'ソースコード',
  },

  unsupported: {
    title: 'このブラウザーではUSB機器を使用できません',
    explanation:
      'mdconnectはWebUSBを使ってMiniDisc機器と通信しますが、このブラウザーはWebUSBに対応していません。パソコンまたはAndroid端末で、次のいずれかのブラウザーを使い、このページをHTTPSで開いてください（iPhoneとiPadのブラウザーはWebUSBに対応していません）：',
    otherBrowsers: 'その他のChromiumベースのブラウザー',
    desktopApp: 'または<link>デスクトップアプリ</link>をお使いください。',
  },

  about: {
    title: 'mdconnectについて',
    description: 'ソニーのNetMD対応MiniDisc機器のディスクをパソコンから管理します。',
    version: (version) => `バージョン${version}`,
    build: (commit) => `ビルド${commit}`,
    developmentBuild: '開発用ビルド',
    credits:
      'Stefano BrilliとAsiveryによる<webminidisc>webminidisc</webminidisc>の移植版で、同じ作者による<netmd>netmd-js</netmd>の移植版を使用しています。どちらもGPL-2.0で提供されています。',
    independent:
      'mdconnectは独立したオープンソースプロジェクトであり、Sony Corporationとの提携関係はなく、同社による承認や後援も受けていません。MiniDisc、NetMD、Hi-MDはSonyの商標です。',
  },

  changelog: {
    title: '変更履歴',
    whatsNew: '新着情報',
    description: 'mdconnectの各バージョンの変更点です。新しいものから順に表示しています。',
  },

  connect: {
    title: 'MiniDiscを接続',
    connect: '機器を接続',
    connectAnother: '別の機器を接続',
    connecting: '接続中',
    connected: (device) => `${device} を接続しました。`,
    disconnected: (device) => `${device} の接続が切れました。`,
    promptAll: 'NetMDまたはHi-MD機器をUSBでつなぎ、接続してください。',
    promptNetMd: 'NetMD機器（またはNetMDモードのHi-MD機器）をUSBでつなぎ、接続してください。',
    toPlay: '再生するには機器を接続してください。',
    toEdit: '曲の表示や編集をするには機器を接続してください。',
    noDevice: '機器が接続されていません',
    unpluggedTitle: '機器が取り外されました',
    unplugged: (device) =>
      `${device}が取り外されました。つなぎ直したら「機器を接続」をクリックし、ブラウザーの一覧でもう一度選んでください。この機器にはUSBのシリアル番号がないため、ブラウザーはつながっている間しか記憶しません。`,
  },

  chooser: {
    title: '機器を選択',
    description: '複数のMiniDisc機器が接続されています。',
    serial: (serial) => `シリアル番号 ${serial}`,
    lookIdentical:
      '同じように見える機器があります。確実に選ぶには、もう一方の機器を取り外し、キャンセルしてから接続し直してください。',
  },

  guidance: {
    reconnect: '機器を取り外してつなぎ直し、もう一度お試しください。',
    driverTitle: 'ドライバーが必要です',
    driver:
      'mdconnectがこの機器を開くには、Windows用のUSBドライバーが必要です。一度インストールしてから、機器をつなぎ直してください。',
    windowsSteps: 'Windowsの設定手順',
    permissionTitle: 'アクセス権が必要です',
    permission:
      'お使いのユーザーには、この機器を開く権限がありません。mdconnectのudevルールをインストールしてから、機器をつなぎ直してください。',
    linuxSteps: 'Linuxの設定手順',
    busyTitle: '機器が使用中です',
    busy: '機器を使用している可能性のあるほかのアプリを閉じてから、機器をつなぎ直してください。',
    notOpenedTitle: '機器を開けませんでした',
    noDeviceTitle: '機器が見つかりません',
    noDevice: '対応しているMiniDisc機器が見つかりませんでした。',
    checkCable: 'USBケーブルを確認してください。',
    checkCableAndList: 'USBケーブルを確認し、ブラウザーの一覧で機器を選んでください。',
    checkMode: '機器がNetMDモードまたはHi-MDモードになっているか確認してください。',
    noHiMdYet:
      'mdconnectはまだHi-MDモードに対応していません。NetMDモードがある機器では、NetMDモードに切り替えてください。',
    cancelledTitle: 'キャンセルしました',
    cancelled: '機器が選ばれませんでした。',
    unknownTitle: '問題が発生しました',
  },

  blocked: {
    recording: '録音が終わるまでお待ちください。',
    identifying: '曲の認識が終わるまでお待ちください。',
    saving: '現在の変更が終わるまでお待ちください。',
    changing: '現在の変更または転送が終わるまでお待ちください。',
    protectedEdit:
      'ディスクは書き込み禁止になっています。編集するには、ディスクの誤消去防止つまみを動かしてください。',
  },

  disc: {
    region: 'ディスク',
    untitled: '無題のディスク',
    writeProtected: '書き込み禁止',
    space: 'ディスクの容量',
    capacity: (used, free, total) => `使用 ${used} · 空き ${free} · 合計 ${total}`,
    capacityText: (used, total) => `${total}中${used}を使用`,
    rename: 'ディスク名を変更',
    blank: 'このディスクには何も録音されていません。',
    refresh: '更新',
    retry: '再試行',
    reading: 'ディスクを読み込み中…',
    noDiscTitle: 'ディスクが入っていません',
    noDisc: 'MiniDiscを入れてから、更新してください。',
    inUseTitle: '機器が使用中です',
    inUse:
      'mdconnectは機器を開けませんでした。ほかのアプリやブラウザーのタブが使用している場合は、先に閉じてから再試行してください。',
    hiMdTitle: 'この機器は読み込めません',
    hiMd: '機器がHi-MDモードになっています。mdconnectはまだHi-MDモードのディスクを読み込めません。NetMDモードがある機器では、NetMDモードに切り替えてから再試行してください。',
    readFailedTitle: 'ディスクを読み込めませんでした',
    readFailed:
      'ディスクの読み込み中に機器が応答しなくなりました。ディスクとケーブルを確認してから再試行してください。',
  },

  tracks: {
    region: '曲',
    listLabel: '曲の一覧',
    actionsLabel: '曲の操作',
    actions: {
      rename: '名前を変更',
      moveUp: '上へ移動',
      moveDown: '下へ移動',
      group: 'グループ化',
      delete: '削除',
      record: '録音',
      identify: '曲を認識',
    },
    clearSelection: '選択を解除',
    selected: (count) => (count === 0 ? '曲が選択されていません' : `${tracks(count)}を選択中`),
    hint: '曲を選択すると編集できます。ドラッグすると移動できます。',
    columns: {
      selected: '選択',
      play: '再生',
      title: 'タイトル',
      duration: '時間',
      mode: 'モード',
    },
    untitled: '無題',
    unknownMode: '不明なモード',
    mono: (mode) => `${mode} モノラル`,
    name: (track) => `${String(track)}曲目`,
    progress: (position, total, title) =>
      `${String(total)}曲中${String(position)}曲目：「${title}」`,
    row: (track, title) => `${String(track)}曲目：${title}`,
    select: (track) => `${String(track)}曲目を選択`,
    play: (track) => `${String(track)}曲目を再生`,
    pause: (track) => `${String(track)}曲目を一時停止（再生中）`,
    resume: (track) => `${String(track)}曲目の再生を再開（一時停止中）`,
    renameGroup: 'グループ名を変更',
    ungroup: 'グループを解除',
    first: 'これは最初の曲です。',
    last: 'これは最後の曲です。',
  },

  player: {
    label: 'プレーヤー',
    previous: '前の曲',
    play: '再生',
    pause: '一時停止',
    stop: '停止',
    next: '次の曲',
    states: {
      ready: '停止中',
      playing: '再生中',
      paused: '一時停止中',
      fastForward: '早送り',
      rewind: '早戻し',
      readingTOC: 'ディスクを読み込み中',
      noDisc: 'ディスクなし',
      discBlank: '空のディスク',
      readyForTransfer: '転送できます',
      unknown: '状態不明',
    },
    noStatus: '機器から状態が返されません',
    announcement: (state, track, title) => `${state}：${String(track)}曲目、${title}`,
    waitForRead: 'ディスクの読み込みが終わるまでお待ちください。',
    notReadable: '機器を読み込めないため、再生できません。',
    insertDisc: '再生するにはディスクを入れてください。',
    refused: '機器がコマンドを受け付けませんでした。',
    noAnswer: '機器が応答しなくなりました。ケーブルを確認してから、もう一度お試しください。',
  },

  editing: {
    groupEmpty: 'グループにする曲を選択してください。',
    groupNotConsecutive: 'グループにするには、連続した曲を選択してください。',
    groupAlready: '選択した曲の一部は、すでにグループに入っています。',
    saving: '変更を保存中…',
    saved:
      '保存しました。機器が停止したとき、またはディスクを取り出したときに、変更がディスクに書き込まれます。',
    notSavedTitle: '変更は保存されませんでした',
    refused:
      '機器が変更を拒否したため、保存できませんでした。ディスクの内容は、機器から返されたとおりに表示しています。',
    unsupportedTitle:
      'タイトルにディスクに保存できない文字が含まれているため、何も保存されませんでした。タイトルを編集して、もう一度お試しください。',
    failed:
      '変更の保存中に機器が応答しなくなりました。ディスクの内容は、機器から返されたとおりに表示しています。確認してから、もう一度お試しください。',
    noRoom:
      'これらのタイトルとグループを入れる空きがディスクにないため、何も変更されませんでした。タイトルを短くして、もう一度お試しください。',
  },

  titles: {
    renameTrack: (track) => `${String(track)}曲目の名前を変更`,
    groupTracks: (count) => `${tracks(count)}をグループ化`,
    stores: 'ディスクに保存できるのは、アクセント記号のない英字、数字、半角カタカナです。',
    storesFullWidth: '全角タイトルには日本語を入力できます。',
    title: 'タイトル',
    fullWidth: '全角タイトル（省略可）',
    savedAs: '「<stored></stored>」として保存されます。',
    left: (characters) => `ディスクの残りは${String(characters)}文字です。`,
    fullWidthLeft: (characters) => `ディスクの残りは全角${String(characters)}文字です。`,
    groupNeedsTitle: 'グループにはタイトルが必要です。',
    doesNotFit: 'このタイトルはディスクの空きに入りません。保存するには短くしてください。',
  },

  erase: {
    deleteTitle: (count) => `${tracks(count)}を削除しますか？`,
    deleteWarning: (count) =>
      `${tracks(count)}がディスクから消去されます。この操作は取り消せません。`,
    deleteConfirm: (count) => `${tracks(count)}を削除`,
    wipe: 'ディスク全体を消去',
    wipeTitle: (disc) => `「${disc}」の内容をすべて消去しますか？`,
    wipeWarning:
      'このディスクのすべての曲とすべてのタイトルが消去されます。この操作は取り消せません。',
  },

  menu: {
    more: 'その他',
    exportCsv: 'タイトルをCSVに書き出す',
    importCsv: 'CSVからタイトルを読み込む',
    about: 'このアプリについて',
    exit: '終了',
    support: 'サポートとよくある質問',
    source: 'GitHubのソースコード',
    donate: '寄付する',
    noDiscRead: 'ディスクが読み込まれていません。',
    writeProtected: 'ディスクは書き込み禁止になっています。',
  },

  import: {
    title: 'タイトルを読み込む',
    from: (file) => `「${file}」から読み込みます。読み込みを実行するまで何も書き込まれません。`,
    counts: (file, disc) => `ファイルには${tracks(file)}、ディスクには${tracks(disc)}あります。`,
    ignored: (numbers) => `ファイルの${list(numbers.map(String))}曲目は無視されます。`,
    allMatch: 'ファイルのすべての曲がディスクと一致しています。',
    mismatches: '次の曲は一致していません。それでもタイトルを付ける曲にチェックを入れてください。',
    mismatch: (track, file, disc) =>
      `${String(track)}曲目：ファイルでは${file}、ディスクでは${disc}です。`,
    noDuration: '時間なし',
    failedTitle: 'ファイルを読み込めませんでした',
    notATitleList: (file) =>
      `「${file}」は、mdconnectで読み込めるタイトル一覧ではありません。webminidiscのCSVと同じ列が必要です。`,
    unreadable: (file) => `「${file}」を読み込めませんでした。ファイルを選び直してください。`,
  },

  upload: {
    addTracks: '曲を追加',
    description:
      '転送を始めるまで何も書き込まれません。新しい曲は、ディスクの最後の曲の後に追加されます。',
    writeProtected:
      'ディスクは書き込み禁止になっています。曲を追加するには、ディスクの誤消去防止つまみを動かしてください。',
    notAddedTitle: 'ファイルは追加されませんでした',
    notAudio: (files) => `オーディオファイルではないため、追加されませんでした：${quoted(files)}。`,
    recordingMode: '録音モード',
    lpEncoder: 'LPエンコーダー',
    encoders: {
      'built-in': '内蔵（オフライン）',
      online: 'ソニー製（オンライン）',
    },
    builtInHint:
      '内蔵エンコーダーはオフラインで動作しますが、音質はソニー製のエンコーダーより劣ります。',
    onlineHint: (host) => `オーディオファイルはエンコードのため${host}に送信されます。`,
    titlesFrom: '曲のタイトルに使う情報',
    titleSources: {
      file: 'ファイル名',
      title: 'タイトル',
      'album-title': 'アルバム – タイトル',
      'artist-title': 'アーティスト – タイトル',
      'title-artist': 'タイトル – アーティスト',
      'artist-album-title': 'アーティスト – アルバム – タイトル',
    },
    fullWidthTitles: '全角タイトル',
    replayGain: 'ReplayGainを使用',
    listLabel: '転送する曲',
    titleOf: (track) => `${String(track)}曲目のタイトル`,
    fullWidthTitleOf: (track) => `${String(track)}曲目の全角タイトル`,
    moveUp: (track) => `${String(track)}曲目を上へ移動`,
    moveDown: (track) => `${String(track)}曲目を下へ移動`,
    remove: (track) => `${String(track)}曲目を取り除く`,
    reading: '読み込み中…',
    already: (mode) => `すでに${mode}です`,
    willBeSkipped: (reason) => `スキップされます：${reason}`,
    skipped: (title, reason) => `「${title}」をスキップしました：${reason}。`,
    skipReasons: {
      unreadable: 'ファイルを読み込めませんでした',
      'not-decodable': 'ファイルをデコードできませんでした',
      'not-supported': 'この種類のファイルは転送できません',
      'online-encoder-unavailable': 'オンラインエンコーダーを利用できません',
      'encoder-failed': 'ファイルをエンコードできませんでした',
      empty: 'ファイルに音声が含まれていません',
    },
    addMore: 'ファイルをさらに追加',
    timeNeeded: 'ディスクに必要な時間',
    time: (needed, free) => `必要 ${needed}／空き ${free}`,
    inSpTime: (time) => `${time}（SP換算）`,
    titlesShortened: '一部のタイトルはディスクのタイトル用の空きに入らないため、短縮されます。',
    needsTrack: '転送できる曲を1曲以上追加してください。',
    readingFiles: 'ファイルを読み込み中…',
    doesNotFit: '曲が空き時間に収まりません。長時間モードを選ぶか、曲を減らしてください。',
    consentTitle: (host) => `ファイルを${host}に送信しますか？`,
    consent: (host, count) =>
      `ソニー製のエンコーダーは、MiniDisc愛好家が運営するサービス${host}で動作しています。${String(count)}個のファイルがそこへアップロードされ、エンコードされて返されます。それ以外のものがお使いのパソコンから送信されることはありません。`,
    sendAndUpload: '送信して転送',
    useBuiltIn: '内蔵エンコーダーを使用',
    upload: (count) => (count === 1 ? '曲を転送' : `${tracks(count)}を転送`),
    uploading: '転送中',
    finishedTitle: '転送が終わりました',
    cancel: '転送をキャンセル',
    keepConnected: (progress) => `${progress}。機器を取り外さないでください。`,
    converting: (percent) => `変換中 ${percent}`,
    conversion: '変換',
    writing: 'ディスクに書き込み中',
    writingShare: (percent) => `ディスクに書き込み中 ${percent}`,
    stopping: '現在の曲が終わったら停止します…',
    saved:
      '機器が停止したとき、またはディスクを取り出したときに、新しい曲がディスクに書き込まれます。',
    uploaded: (count) => `${tracks(count)}を転送しました。`,
    cancelledBefore: (title) => `「${title}」の前でキャンセルしました。`,
    notUploaded: (titles) =>
      `機器が応答しなくなったか曲を拒否したため、転送されませんでした：${quoted(titles)}。`,
    unreachable: '何も転送されませんでした。機器にアクセスできませんでした。',
    unexpected:
      '転送が予期せず停止しました。更新して、ディスクに書き込まれた内容を確認してください。',
  },

  recording: {
    selectTracks: '録音する曲を選択してください。',
    title: (count) => (count === 1 ? '曲を録音' : `${tracks(count)}を録音`),
    description:
      'デッキが各曲を再生し、mdconnectがそれを録音します。そのため、曲の長さと同じだけ時間がかかります。',
    stepConnect:
      'デッキのライン出力またはヘッドホン出力を、パソコンのオーディオ入力につないでください。',
    stepChoose: '下でその入力を選んでください。',
    stepLevel:
      'デッキで曲を再生し、レベルが最大に達しないように音量と入力ゲインを調整してください。',
    longTrack:
      '選択した曲の中に1時間を超えるものがあります。録音には数百メガバイトのメモリが必要です。',
    start: '録音を開始',
    input: 'オーディオ入力',
    lookingForInputs: '入力を探しています…',
    noInput: '使用できる入力がありません',
    level: '入力レベル',
    chooseFolder: '録音を保存するフォルダーを選択',
    problemTitle: 'この入力は使用できません',
    problems: {
      refused:
        'オーディオの取り込みが拒否されたため、mdconnectは入力の音を聞けません。mdconnectにマイクの使用を許可してください。macOSでは「システム設定」→「プライバシーとセキュリティ」→「マイク」、Windowsでは「設定」→「プライバシー」→「マイク」（「デスクトップ アプリがマイクにアクセスできるようにする」をオン）、ブラウザーではサイトの設定で許可できます。',
      stopped: '入力が停止しました。つながっているか確認してから、選び直してください。',
      processing:
        'この入力は音の補正（エコー除去、ノイズ抑制、自動ゲイン）を続けるため、音楽が変わってしまいます。代わりにライン入力またはUSBオーディオインターフェイスを選んでください。',
      missing:
        'このパソコンにはオーディオ入力がありません。デッキをライン入力かマイク入力につなぐか、USBオーディオインターフェイスを使ってください。',
      'not-opened':
        '入力を開けませんでした。使用している可能性のあるほかのアプリを閉じてから、もう一度お試しください。',
      folder:
        '録音用のフォルダーを開けませんでした。もう一度試すか、別のフォルダーを選んでください。',
    },
    recording: '録音中',
    finishedTitle: '録音が終わりました',
    stoppedTitle: '録音が停止しました',
    cancel: '録音をキャンセル',
    starting: 'デッキを起動中',
    keepPlaying: (progress) => `${progress}。デッキを接続したまま、再生を続けてください。`,
    recorded: (percent) => `${percent}録音済み`,
    trackRecorded: '曲の録音済みの割合',
    stopping: '停止中…',
    savedTo: (count, folder) => `${String(count)}個のファイルを「${folder}」に保存しました`,
    downloads: (count) => `${String(count)}個のファイルのダウンロードをブラウザーに要求しました`,
    ending: {
      done: (where) => `${where}。`,
      cancelled: (where) => `録音をキャンセルしました。${where}。`,
      disconnected: (where) =>
        `機器の接続が切れました。${where}。録音中だった曲は保存されていません。`,
      'input-lost': (where) =>
        `オーディオ入力が停止したため、録音も停止しました。${where}。録音中だった曲は保存されていません。ケーブルまたはオーディオインターフェイスを確認してから、残りを録音し直してください。`,
      refused: (where) => `機器が再生コマンドを拒否したため、録音を停止しました。${where}。`,
      failed: (where) =>
        `予期しないエラーのため、録音が停止しました。${where}。録音中だった曲は保存されていません。機器を確認してから、残りを録音し直してください。`,
      'save-failed': (where) =>
        `ファイルを保存できなかったため、録音を停止しました。${where}。フォルダーと空き容量を確認してから、残りを録音し直してください。`,
    },
    tooLoud: (files) =>
      `次のファイルで入力の音量が大きすぎました：${files.join('、')}。デッキの音量または入力ゲインを下げて、録音し直してください。`,
  },

  identify: {
    selectTracks: '認識する曲を選択してください。',
    title: (count) => (count === 1 ? '曲を認識' : `${tracks(count)}を認識`),
    description: '各曲の曲名を探し、新しいタイトルを確認してから、使うものを適用します。',
    method: '曲の探し方',
    searchByName: '名前で検索',
    desktopOnly: 'Shazamはデスクトップアプリでのみ使用できます。',
    connect:
      'デッキのライン出力またはヘッドホン出力をパソコンのオーディオ入力につなぎ、下で選んでください。デッキが各曲を最初から再生し、mdconnectが聞き取ります。',
    about: (minutes) => `約${String(minutes)}分。`,
    upToAbout: (minutes) => `最長で約${String(minutes)}分。`,
    format: '新しいタイトルの形式',
    consentTitle: (service) => `${service}にデータを送信しますか？`,
    consent: {
      shazam:
        'mdconnectは、聞き取った12秒ごとの区間について、このパソコンで作成したシグネチャと区間の長さをShazamに送信します。このShazamのサービスは非公式で、いつでも応答しなくなる可能性があります。音声は送信されません。',
      acoustid:
        'mdconnectは、聞き取った音からこのパソコンで作成したフィンガープリントと、各曲の長さをAcoustID（acoustid.org）に送信します。音声は送信されません。',
      musicbrainz:
        'mdconnectは、入力した検索テキストだけをMusicBrainz（musicbrainz.org）に送信し、それ以外は何も送信しません。音声は送信されません。',
    },
    agree: '同意して続ける',
    decline: '送信しない',
    tableCaption: '曲と新しいタイトル',
    apply: '適用',
    currentTitle: '現在のタイトル',
    newTitle: '新しいタイトル',
    applyTo: (track) => `${String(track)}曲目に新しいタイトルを適用`,
    newTitleFor: (track) => `${String(track)}曲目の新しいタイトル`,
    savedAs: (title) => `「${title}」として保存されます`,
    savedAsBoth: (title, fullWidth) => `「${title}」と「${fullWidth}」として保存されます`,
    notFound: '見つかりませんでした',
    tooShort: '短すぎて認識できません',
    unreachable: 'サービスに接続できませんでした',
    searchTextFor: (track) => `${String(track)}曲目の検索テキスト`,
    needsSearchText: '検索するタイトルまたはアーティストを入力してください。',
    search: '検索',
    searching: '検索中…',
    searchFailed: 'サービスに接続できませんでした。',
    noResults: '録音が見つかりませんでした。',
    resultsFor: (track) => `${String(track)}曲目の結果`,
    starting: '開始中…',
    listening: (progress) => `${progress} — 聞き取り中`,
    asking: (progress, service) => `${progress} — ${service}に問い合わせ中`,
    stopping: '停止中…',
    finished: (found, total) =>
      `聞き取りが終わりました。見つかった曲：${String(total)} 曲中 ${String(found)} 曲。`,
    stoppedTitle: '認識が停止しました',
    notApplied: '新しいタイトルは適用されませんでした。',
    ending: {
      cancelled: '認識をキャンセルしました。これまでに見つかった結果は残っています。',
      disconnected: '機器の接続が切れたため、認識を停止しました。',
      'input-lost':
        'オーディオ入力が停止したため、認識も停止しました。ケーブルまたはオーディオインターフェイスを確認してから、残りをもう一度お試しください。',
      refused: '機器が再生コマンドを拒否したため、認識を停止しました。',
      failed:
        '予期しないエラーのため、認識が停止しました。これまでに見つかった結果は残っています。',
    },
    listen: '聞き取って認識',
    listenRemaining: (count) => `残りの${tracks(count)}を聞き取って認識`,
    applyTitles: '新しいタイトルを適用',
    nothingTicked: '新しいタイトルがある曲にチェックを入れてください。',
    notStorable: (track) =>
      `${String(track)}曲目の新しいタイトルには、ディスクに保存できる文字がありません。`,
    alreadyApplied: 'ディスクにはすでにこれらのタイトルが付いています。',
    doesNotFit: '新しいタイトルは、ディスクのタイトル用の空きに入りません。',
  },

  settings: {
    description: '変更はすぐに反映され、この端末に保存されます。',
    sections: {
      language: '言語 (Language)',
      appearance: '外観',
      titles: 'タイトル',
      uploads: '転送',
      recognition: '曲の認識',
    },
    language: {
      label: 'アプリの言語',
      system: (language) => `システムと同じ（${language}）`,
      loadFailed: (language) =>
        `${language}を読み込めなかったため、言語は変更されていません。接続を確認してもう一度試すか、アプリを再読み込みしてください。`,
      unreviewed:
        'この翻訳は自動で作成されたもので、まだ日本語話者による確認を受けていません。<link>修正を提案する</link>。',
    },
    fullWidthHint:
      '名前の変更や曲の追加のときに、全角（日本語）タイトルの入力欄を表示します。ディスクにすでにある全角タイトルは、どちらの場合も残ります。',
    uploadsHint: '「曲を追加」ウィンドウは、これらの設定で開きます。',
    modeHint: 'SPモノラルで録音できないデッキでは、SPを使用します。',
    onlineEncoder: 'オンラインエンコーダー',
    encoderAgreed: (host) => `LPエンコードのために${host}へ音声を送信することに同意済みです。`,
    encoderNotAgreed: (host) =>
      `${host}への音声の送信には同意していません。初めてファイルを送信する前に、「曲を追加」ウィンドウで確認します。`,
    withdraw: '同意を取り消す',
    withdrawFrom: (service) => `${service}への同意を取り消す`,
    recognitionHint: '次の各サービスに初めてデータを送信する前に、「曲を認識」で確認します。',
    recognitionAgreed: {
      shazam: 'Shazam：mdconnectが聞き取った音のシグネチャを送信することに同意済みです。',
      acoustid:
        'AcoustID：mdconnectが聞き取った音のフィンガープリントを送信することに同意済みです。',
      musicbrainz: 'MusicBrainz：検索テキストを送信することに同意済みです。',
    },
    recognitionNotAgreed: {
      shazam: 'Shazam：同意していません。初めてShazamを使う前に、「曲を認識」で確認します。',
      acoustid: 'AcoustID：同意していません。初めてAcoustIDを使う前に、「曲を認識」で確認します。',
      musicbrainz: 'MusicBrainz：同意していません。最初の検索の前に、「曲を認識」で確認します。',
    },
    notSaved:
      'このブラウザーではmdconnectが変更を保存できなかったため、変更はアプリを再読み込みするか閉じるまでの間だけ有効です。オンラインエンコーダーへの同意を完全に取り消すには、再読み込みの前に、このサイトの保存データを消去してください。',
    recognitionNotSaved:
      'このブラウザーではmdconnectが曲の認識に関する変更を保存できなかったため、変更はアプリを再読み込みするか閉じるまでの間だけ有効です。認識サービスへの同意を完全に取り消すには、再読み込みの前に、このサイトの保存データを消去してください。',
  },

  appearance: {
    theme: 'テーマ',
    transparency: '透明度',
    system: 'システム',
    themeSystemHint: 'システムのライトモードまたはダークモードに合わせます。',
    light: 'ライト',
    dark: 'ダーク',
    transparencySystemHint: 'システムの「透明度を下げる」設定に合わせます。',
    reduced: '低減',
    reducedHint: 'ぼかしのない不透明なパネル。',
    glass: 'ガラス',
    glassHint: '半透明のガラス風パネル。',
  },
};
