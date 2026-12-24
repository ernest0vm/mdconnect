import { formatter } from '../formatter';
import type { Messages } from './en';

const { list } = formatter('ko');

const quoted = (names: readonly string[]) => names.map((name) => `“${name}”`).join(', ');

const tracks = (count: number) => `트랙 ${String(count)}개`;

/**
 * Korean, in the polite form. A particle that depends on the word before it is avoided after
 * inserted text, or written both ways: "을(를)".
 */
export const ko: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: '취소',
    close: '닫기',
    done: '완료',
    tryAgain: '다시 시도',
    settings: '설정',
  },

  shell: {
    freeSoftware: (license) => `mdconnect는 ${license} 라이선스로 배포되는 자유 소프트웨어입니다.`,
    sourceCode: '소스 코드',
  },

  unsupported: {
    title: '이 브라우저는 USB 기기에 접근할 수 없습니다',
    explanation:
      'mdconnect는 WebUSB로 MiniDisc 기기와 통신하는데, 이 브라우저는 WebUSB를 지원하지 않습니다. 컴퓨터나 Android 기기에서 다음 브라우저 중 하나로 이 페이지를 HTTPS로 여세요(iPhone과 iPad의 브라우저는 WebUSB를 지원하지 않습니다):',
    otherBrowsers: '기타 Chromium 기반 브라우저',
    desktopApp: '또는 <link>데스크톱 앱</link>을 사용하세요.',
  },

  about: {
    title: 'mdconnect 정보',
    description: '컴퓨터에서 Sony NetMD MiniDisc 기기의 디스크를 관리합니다.',
    version: (version) => `버전 ${version}`,
    build: (commit) => `빌드 ${commit}`,
    developmentBuild: '개발용 빌드',
    credits:
      'Stefano Brilli와 Asivery의 <webminidisc>webminidisc</webminidisc>를 이식한 앱으로, 같은 제작자의 <netmd>netmd-js</netmd>를 이식한 코드를 사용합니다. 둘 다 GPL-2.0으로 배포됩니다.',
    independent:
      'mdconnect는 독립적인 오픈 소스 프로젝트이며, Sony Corporation과 제휴 관계가 없고 Sony Corporation의 보증이나 후원을 받지 않습니다. MiniDisc, NetMD, Hi-MD는 Sony의 상표입니다.',
  },

  changelog: {
    title: '변경 기록',
    whatsNew: '새로운 기능',
    description: 'mdconnect의 버전별 변경 사항이며, 최신 버전부터 표시합니다.',
  },

  connect: {
    title: 'MiniDisc 연결',
    connect: '기기 연결',
    connectAnother: '다른 기기 연결',
    connecting: '연결 중',
    connected: (device) => `${device}이(가) 연결되었습니다.`,
    disconnected: (device) => `${device}의 연결이 끊어졌습니다.`,
    promptAll: 'NetMD 또는 Hi-MD 기기를 USB로 꽂은 다음 연결하세요.',
    promptNetMd: 'NetMD 기기(또는 NetMD 모드의 Hi-MD 기기)를 USB로 꽂은 다음 연결하세요.',
    toPlay: '재생하려면 기기를 연결하세요.',
    toEdit: '트랙을 보고 편집하려면 기기를 연결하세요.',
    noDevice: '연결된 기기 없음',
    unpluggedTitle: '기기가 분리됨',
    unplugged: (device) =>
      `기기가 분리되었습니다: ${device}. 다시 꽂은 후 “기기 연결”을 클릭하고 브라우저 목록에서 다시 선택하세요. 이 기기에는 USB 일련번호가 없어서 브라우저는 기기가 꽂혀 있는 동안에만 기억합니다.`,
  },

  chooser: {
    title: '기기 선택',
    description: 'MiniDisc 기기가 여러 대 연결되어 있습니다.',
    serial: (serial) => `일련번호 ${serial}`,
    lookIdentical:
      '똑같아 보이는 기기가 있습니다. 확실히 하려면 다른 기기를 분리하고 취소한 다음 다시 연결하세요.',
  },

  guidance: {
    reconnect: '기기를 분리했다가 다시 꽂은 후 다시 시도하세요.',
    driverTitle: '드라이버 필요',
    driver:
      'mdconnect가 이 기기를 열려면 Windows에 USB 드라이버가 필요합니다. 한 번만 설치한 다음 기기를 다시 꽂으세요.',
    windowsSteps: 'Windows 설정 단계',
    permissionTitle: '권한 필요',
    permission:
      '현재 사용자에게 이 기기를 열 권한이 없습니다. mdconnect의 udev 규칙을 설치한 다음 기기를 다시 꽂으세요.',
    linuxSteps: 'Linux 설정 단계',
    busyTitle: '기기 사용 중',
    busy: '기기를 사용 중일 수 있는 다른 앱을 닫은 다음 기기를 다시 꽂으세요.',
    notOpenedTitle: '기기를 열 수 없음',
    noDeviceTitle: '기기를 찾을 수 없음',
    noDevice: '지원되는 MiniDisc 기기를 찾을 수 없습니다.',
    checkCable: 'USB 케이블을 확인하세요.',
    checkCableAndList: 'USB 케이블을 확인하고 브라우저 목록에서 기기를 선택하세요.',
    checkMode: '기기가 NetMD 또는 Hi-MD 모드인지 확인하세요.',
    noHiMdYet:
      'mdconnect는 아직 Hi-MD 모드를 지원하지 않습니다. 기기에 NetMD 모드가 있으면 그 모드로 전환하세요.',
    cancelledTitle: '취소됨',
    cancelled: '선택한 기기가 없습니다.',
    unknownTitle: '문제가 발생함',
  },

  blocked: {
    recording: '녹음이 끝날 때까지 기다리세요.',
    identifying: '곡 인식이 끝날 때까지 기다리세요.',
    saving: '현재 변경이 끝날 때까지 기다리세요.',
    changing: '현재 변경 또는 전송이 끝날 때까지 기다리세요.',
    protectedEdit: '디스크가 쓰기 방지되어 있습니다. 편집하려면 디스크의 탭을 미세요.',
  },

  disc: {
    region: '디스크',
    untitled: '제목 없는 디스크',
    writeProtected: '쓰기 방지됨',
    space: '디스크 공간',
    capacity: (used, free, total) => `사용 ${used} · 남음 ${free} · 전체 ${total}`,
    capacityText: (used, total) => `${total} 중 ${used} 사용`,
    rename: '디스크 이름 변경',
    blank: '빈 디스크입니다.',
    refresh: '새로 고침',
    retry: '다시 시도',
    reading: '디스크를 읽는 중…',
    noDiscTitle: '디스크 없음',
    noDisc: 'MiniDisc를 넣은 다음 새로 고치세요.',
    inUseTitle: '기기 사용 중',
    inUse:
      'mdconnect가 기기를 열 수 없습니다. 다른 앱이나 브라우저 탭에서 사용 중이면 먼저 닫은 다음 다시 시도하세요.',
    hiMdTitle: '이 기기를 읽을 수 없음',
    hiMd: '기기가 Hi-MD 모드입니다. mdconnect는 아직 Hi-MD 모드의 디스크를 읽을 수 없습니다. 기기에 NetMD 모드가 있으면 그 모드로 전환한 다음 다시 시도하세요.',
    readFailedTitle: '디스크를 읽을 수 없음',
    readFailed:
      '디스크를 읽는 동안 기기가 응답하지 않게 되었습니다. 디스크와 케이블을 확인한 다음 다시 시도하세요.',
  },

  tracks: {
    region: '트랙',
    listLabel: '트랙 목록',
    actionsLabel: '트랙 작업',
    actions: {
      rename: '이름 변경',
      moveUp: '위로 이동',
      moveDown: '아래로 이동',
      group: '그룹으로 묶기',
      delete: '삭제',
      record: '녹음',
      identify: '곡 인식',
    },
    clearSelection: '선택 해제',
    selected: (count) => (count === 0 ? '선택한 트랙 없음' : `${tracks(count)} 선택됨`),
    hint: '트랙을 선택하면 편집할 수 있고, 끌면 옮길 수 있습니다.',
    columns: {
      selected: '선택',
      play: '재생',
      title: '제목',
      duration: '길이',
      mode: '모드',
    },
    untitled: '제목 없음',
    unknownMode: '알 수 없는 모드',
    mono: (mode) => `${mode} 모노`,
    name: (track) => `트랙 ${String(track)}`,
    progress: (position, total, title) => `트랙 ${String(position)}/${String(total)}: “${title}”`,
    row: (track, title) => `트랙 ${String(track)}: ${title}`,
    select: (track) => `트랙 ${String(track)} 선택`,
    play: (track) => `트랙 ${String(track)} 재생`,
    pause: (track) => `트랙 ${String(track)} 일시 정지, 재생 중`,
    resume: (track) => `트랙 ${String(track)} 이어서 재생, 일시 정지됨`,
    renameGroup: '그룹 이름 변경',
    ungroup: '그룹 해제',
    first: '첫 번째 트랙입니다.',
    last: '마지막 트랙입니다.',
  },

  player: {
    label: '플레이어',
    previous: '이전 트랙',
    play: '재생',
    pause: '일시 정지',
    stop: '정지',
    next: '다음 트랙',
    states: {
      ready: '정지됨',
      playing: '재생 중',
      paused: '일시 정지됨',
      fastForward: '빨리 감기',
      rewind: '되감기',
      readingTOC: '디스크를 읽는 중',
      noDisc: '디스크 없음',
      discBlank: '빈 디스크',
      readyForTransfer: '전송 준비됨',
      unknown: '알 수 없는 상태',
    },
    noStatus: '기기가 상태를 알려 주지 않습니다',
    announcement: (state, track, title) => `${state}: 트랙 ${String(track)}, ${title}`,
    waitForRead: '디스크를 읽을 때까지 기다리세요.',
    notReadable: '기기를 읽을 수 없어 재생할 수 없습니다.',
    insertDisc: '재생하려면 디스크를 넣으세요.',
    refused: '기기가 명령을 받아들이지 않았습니다.',
    noAnswer: '기기가 응답하지 않게 되었습니다. 케이블을 확인한 다음 다시 시도하세요.',
  },

  editing: {
    groupEmpty: '그룹으로 묶을 트랙을 선택하세요.',
    groupNotConsecutive: '그룹으로 묶으려면 연속된 트랙을 선택하세요.',
    groupAlready: '선택한 트랙 중 일부는 이미 그룹에 있습니다.',
    saving: '변경 사항을 저장하는 중…',
    saved: '저장했습니다. 기기는 정지하거나 디스크를 꺼낼 때 변경 사항을 디스크에 기록합니다.',
    notSavedTitle: '변경 사항이 저장되지 않음',
    refused:
      '기기가 변경을 거부하여 저장할 수 없었습니다. 디스크는 기기가 알려 준 대로 표시됩니다.',
    unsupportedTitle:
      '제목에 디스크가 저장할 수 없는 문자가 있어 아무것도 저장하지 않았습니다. 제목을 편집한 다음 다시 시도하세요.',
    failed:
      '변경 사항을 저장하는 동안 기기가 응답하지 않게 되었습니다. 디스크는 기기가 알려 준 대로 표시됩니다. 다시 시도하기 전에 확인하세요.',
    noRoom:
      '디스크에 이 제목과 그룹을 저장할 공간이 없어 아무것도 변경하지 않았습니다. 일부 제목을 줄인 다음 다시 시도하세요.',
  },

  titles: {
    renameTrack: (track) => `트랙 ${String(track)} 이름 변경`,
    groupTracks: (count) => `${tracks(count)}를 그룹으로 묶기`,
    stores: '디스크에는 악센트 없는 영문자, 숫자, 반각 가타카나를 저장할 수 있습니다.',
    storesFullWidth: '전각 제목에는 일본어를 넣을 수 있습니다.',
    title: '제목',
    fullWidth: '전각 제목(선택 사항)',
    savedAs: '“<stored></stored>”(으)로 저장됩니다.',
    left: (characters) => `디스크에 ${String(characters)}자를 더 저장할 수 있습니다.`,
    fullWidthLeft: (characters) =>
      `디스크에 전각 문자 ${String(characters)}자를 더 저장할 수 있습니다.`,
    groupNeedsTitle: '그룹에는 제목이 필요합니다.',
    doesNotFit: '이 제목은 디스크에 남은 공간에 들어가지 않습니다. 저장하려면 줄이세요.',
  },

  erase: {
    deleteTitle: (count) => `${tracks(count)}를 삭제할까요?`,
    deleteWarning: (count) =>
      `디스크에서 ${tracks(count)}가 지워집니다. 이 작업은 되돌릴 수 없습니다.`,
    deleteConfirm: (count) => `${tracks(count)} 삭제`,
    wipe: '디스크 전체 지우기',
    wipeTitle: (disc) => `“${disc}”의 모든 내용을 지울까요?`,
    wipeWarning: '이 디스크의 모든 트랙과 모든 제목이 지워집니다. 이 작업은 되돌릴 수 없습니다.',
  },

  menu: {
    more: '더 보기',
    exportCsv: '제목을 CSV로 내보내기',
    importCsv: 'CSV에서 제목 가져오기',
    about: '정보',
    exit: '종료',
    support: '지원 및 자주 묻는 질문',
    source: 'GitHub의 소스 코드',
    donate: '후원하기',
    noDiscRead: '읽은 디스크가 없습니다.',
    writeProtected: '디스크가 쓰기 방지되어 있습니다.',
  },

  import: {
    title: '제목 가져오기',
    from: (file) => `“${file}”에서 가져옵니다. 가져오기 전에는 아무것도 기록하지 않습니다.`,
    counts: (file, disc) => `파일에는 ${tracks(file)}, 디스크에는 ${tracks(disc)}가 있습니다.`,
    ignored: (numbers) => `파일의 다음 트랙은 무시됩니다: ${list(numbers.map(String))}.`,
    allMatch: '파일의 모든 트랙이 디스크와 일치합니다.',
    mismatches: '다음 트랙은 일치하지 않습니다. 그래도 제목을 붙일 트랙을 선택하세요.',
    mismatch: (track, file, disc) => `트랙 ${String(track)}: 파일 ${file}, 디스크 ${disc}.`,
    noDuration: '길이 없음',
    failedTitle: '파일을 가져오지 못함',
    notATitleList: (file) =>
      `“${file}” 파일은 mdconnect가 읽을 수 있는 제목 목록이 아닙니다. webminidisc의 CSV 열이 있어야 합니다.`,
    unreadable: (file) => `“${file}” 파일을 읽을 수 없습니다. 파일을 다시 선택하세요.`,
  },

  upload: {
    addTracks: '트랙 추가',
    description:
      '전송하기 전에는 아무것도 기록하지 않습니다. 새 트랙은 디스크의 마지막 트랙 뒤에 추가됩니다.',
    writeProtected: '디스크가 쓰기 방지되어 있습니다. 트랙을 추가하려면 디스크의 탭을 미세요.',
    notAddedTitle: '파일이 추가되지 않음',
    notAudio: (files) => `오디오 파일이 아니어서 추가하지 않았습니다: ${quoted(files)}.`,
    recordingMode: '녹음 모드',
    lpEncoder: 'LP 인코더',
    encoders: {
      'built-in': '내장, 오프라인',
      online: 'Sony 인코더, 온라인',
    },
    builtInHint: '내장 인코더는 오프라인에서 작동하지만 Sony 인코더보다 음질이 낮습니다.',
    onlineHint: (host) => `오디오 파일이 인코딩을 위해 ${host}에 전송됩니다.`,
    titlesFrom: '트랙 제목으로 사용할 정보',
    titleSources: {
      file: '파일 이름',
      title: '제목',
      'album-title': '앨범 – 제목',
      'artist-title': '아티스트 – 제목',
      'title-artist': '제목 – 아티스트',
      'artist-album-title': '아티스트 – 앨범 – 제목',
    },
    fullWidthTitles: '전각 제목',
    replayGain: 'ReplayGain 사용',
    listLabel: '전송할 트랙',
    titleOf: (track) => `트랙 ${String(track)} 제목`,
    fullWidthTitleOf: (track) => `트랙 ${String(track)} 전각 제목`,
    moveUp: (track) => `트랙 ${String(track)} 위로 이동`,
    moveDown: (track) => `트랙 ${String(track)} 아래로 이동`,
    remove: (track) => `트랙 ${String(track)} 제거`,
    reading: '읽는 중…',
    already: (mode) => `이미 ${mode} 형식`,
    willBeSkipped: (reason) => `건너뜁니다: ${reason}`,
    skipped: (title, reason) => `“${title}” 건너뜀: ${reason}.`,
    skipReasons: {
      unreadable: '파일을 읽을 수 없음',
      'not-decodable': '파일을 디코딩할 수 없음',
      'not-supported': '이 형식의 파일은 전송할 수 없음',
      'online-encoder-unavailable': '온라인 인코더를 사용할 수 없음',
      'encoder-failed': '파일을 인코딩할 수 없음',
      empty: '파일에 오디오가 없음',
    },
    addMore: '파일 더 추가',
    timeNeeded: '디스크에 필요한 시간',
    time: (needed, free) => `필요 ${needed}, 남음 ${free}`,
    inSpTime: (time) => `${time}(SP 시간 기준)`,
    titlesShortened: '일부 제목은 디스크의 제목 공간에 들어가지 않아 줄여서 저장합니다.',
    needsTrack: '전송할 수 있는 트랙을 하나 이상 추가하세요.',
    readingFiles: '파일을 읽는 중…',
    doesNotFit: '트랙이 남은 시간에 들어가지 않습니다. 장시간 모드를 선택하거나 트랙을 제거하세요.',
    consentTitle: (host) => `파일을 ${host}에 보낼까요?`,
    consent: (host, count) =>
      `Sony 인코더는 MiniDisc 애호가들이 운영하는 서비스인 ${host}에서 실행됩니다. 파일 ${String(count)}개가 그곳에 업로드되어 인코딩된 후 다시 돌아옵니다. 그 밖의 것은 컴퓨터 밖으로 나가지 않습니다.`,
    sendAndUpload: '보낸 후 기기로 전송',
    useBuiltIn: '내장 인코더 사용',
    upload: (count) => (count === 1 ? '트랙 전송' : `${tracks(count)} 전송`),
    uploading: '전송 중',
    finishedTitle: '전송 완료',
    cancel: '전송 취소',
    keepConnected: (progress) => `${progress}. 기기를 분리하지 마세요.`,
    converting: (percent) => `변환 중 ${percent}`,
    conversion: '변환',
    writing: '디스크에 기록 중',
    writingShare: (percent) => `디스크에 기록 중 ${percent}`,
    stopping: '현재 트랙이 끝나면 중지합니다…',
    saved: '기기는 정지하거나 디스크를 꺼낼 때 새 트랙을 디스크에 기록합니다.',
    uploaded: (count) => `${tracks(count)}를 전송했습니다.`,
    cancelledBefore: (title) => `“${title}” 전에 취소했습니다.`,
    notUploaded: (titles) =>
      `기기가 응답하지 않거나 트랙을 거부하여 전송하지 못했습니다: ${quoted(titles)}.`,
    unreachable: '아무것도 전송하지 못했습니다. 기기에 접근할 수 없습니다.',
    unexpected: '전송이 예기치 않게 중단되었습니다. 새로 고쳐서 디스크에 기록된 내용을 확인하세요.',
  },

  recording: {
    selectTracks: '녹음할 트랙을 선택하세요.',
    title: (count) => (count === 1 ? '트랙 녹음' : `${tracks(count)} 녹음`),
    description:
      '데크가 각 트랙을 재생하는 동안 mdconnect가 녹음하므로 트랙 길이만큼 시간이 걸립니다.',
    stepConnect: '데크의 라인 출력 또는 헤드폰 출력을 컴퓨터의 오디오 입력에 연결하세요.',
    stepChoose: '아래에서 그 입력을 선택하세요.',
    stepLevel:
      '데크에서 트랙을 재생하고 레벨이 최대에 이르지 않도록 볼륨과 입력 게인을 조절하세요.',
    longTrack:
      '선택한 트랙 중 하나가 한 시간을 넘습니다. 녹음하려면 수백 메가바이트의 메모리가 필요합니다.',
    start: '녹음 시작',
    input: '오디오 입력',
    lookingForInputs: '입력을 찾는 중…',
    noInput: '사용할 수 있는 입력 없음',
    level: '입력 레벨',
    chooseFolder: '녹음을 저장할 폴더 선택',
    problemTitle: '입력을 사용할 수 없음',
    problems: {
      refused:
        '오디오 캡처가 거부되어 mdconnect가 입력을 들을 수 없습니다. mdconnect가 마이크를 사용하도록 허용하세요. macOS에서는 시스템 설정 → 개인정보 보호 및 보안 → 마이크, Windows에서는 설정 → 개인 정보 → 마이크(“데스크톱 앱이 마이크에 액세스하도록 허용” 켜기), 브라우저에서는 사이트 설정에서 허용할 수 있습니다.',
      stopped: '입력이 중단되었습니다. 아직 꽂혀 있는지 확인한 다음 다시 선택하세요.',
      processing:
        '이 입력은 소리를 계속 보정하므로(에코 제거, 소음 억제 또는 자동 게인) 음악이 달라집니다. 대신 라인 입력이나 USB 오디오 인터페이스를 선택하세요.',
      missing:
        '이 컴퓨터에는 오디오 입력이 없습니다. 데크를 라인 입력이나 마이크 입력에 연결하거나 USB 오디오 인터페이스를 사용하세요.',
      'not-opened':
        '입력을 열 수 없습니다. 입력을 사용 중일 수 있는 다른 앱을 닫은 다음 다시 시도하세요.',
      folder: '녹음 폴더를 열 수 없습니다. 다시 시도하거나 다른 폴더를 선택하세요.',
    },
    recording: '녹음 중',
    finishedTitle: '녹음 완료',
    stoppedTitle: '녹음 중단됨',
    cancel: '녹음 취소',
    starting: '데크를 시작하는 중',
    keepPlaying: (progress) => `${progress}. 데크를 연결한 채로 계속 재생하세요.`,
    recorded: (percent) => `${percent} 녹음됨`,
    trackRecorded: '트랙에서 녹음된 부분',
    stopping: '중지하는 중…',
    savedTo: (count, folder) => `파일 ${String(count)}개를 “${folder}” 폴더에 저장했습니다`,
    downloads: (count) => `브라우저에 파일 ${String(count)}개의 다운로드를 요청했습니다`,
    ending: {
      done: (where) => `${where}.`,
      cancelled: (where) => `녹음을 취소했습니다. ${where}.`,
      disconnected: (where) =>
        `기기 연결이 끊겼습니다. ${where}. 녹음 중이던 트랙은 보관되지 않았습니다.`,
      'input-lost': (where) =>
        `오디오 입력이 중단되어 녹음도 중단되었습니다. ${where}. 녹음 중이던 트랙은 보관되지 않았습니다. 케이블이나 오디오 인터페이스를 확인한 다음 나머지를 다시 녹음하세요.`,
      refused: (where) => `기기가 재생 명령을 거부하여 녹음을 중단했습니다. ${where}.`,
      failed: (where) =>
        `예기치 않은 오류로 녹음이 중단되었습니다. ${where}. 녹음 중이던 트랙은 보관되지 않았습니다. 기기를 확인한 다음 나머지를 다시 녹음하세요.`,
      'save-failed': (where) =>
        `파일을 저장할 수 없어 녹음을 중단했습니다. ${where}. 폴더와 남은 공간을 확인한 다음 나머지를 다시 녹음하세요.`,
    },
    tooLoud: (files) =>
      `다음 파일에서 입력 소리가 너무 컸습니다: ${files.join(', ')}. 데크의 볼륨이나 입력 게인을 낮춘 다음 다시 녹음하세요.`,
  },

  identify: {
    selectTracks: '곡을 인식할 트랙을 선택하세요.',
    title: (count) => (count === 1 ? '트랙의 곡 인식' : `${tracks(count)}의 곡 인식`),
    description: '각 트랙의 곡을 찾고 새 제목을 확인한 다음 사용할 제목을 적용하세요.',
    method: '곡을 찾는 방법',
    searchByName: '이름으로 검색',
    desktopOnly: 'Shazam은 데스크톱 앱에서만 사용할 수 있습니다.',
    connect:
      '데크의 라인 출력 또는 헤드폰 출력을 컴퓨터의 오디오 입력에 연결하고 아래에서 선택하세요. 데크가 각 트랙을 처음부터 재생하는 동안 mdconnect가 듣습니다.',
    about: (minutes) => `약 ${String(minutes)}분.`,
    upToAbout: (minutes) => `최대 약 ${String(minutes)}분.`,
    format: '새 제목 형식',
    consentTitle: (service) => `데이터를 ${service}에 보낼까요?`,
    consent: {
      shazam:
        'mdconnect는 들은 12초 구간마다 이 컴퓨터에서 만든 시그니처와 구간의 길이를 Shazam에 보냅니다. 이 Shazam 서비스는 비공식이며 언제든지 응답하지 않게 될 수 있습니다. 오디오는 보내지 않습니다.',
      acoustid:
        'mdconnect는 들은 소리로 이 컴퓨터에서 만든 오디오 지문과 각 트랙의 길이를 AcoustID(acoustid.org)에 보냅니다. 오디오는 보내지 않습니다.',
      musicbrainz:
        'mdconnect는 입력한 검색어만 MusicBrainz(musicbrainz.org)에 보내고 다른 것은 보내지 않습니다. 오디오는 보내지 않습니다.',
    },
    agree: '동의하고 계속',
    decline: '보내지 않기',
    tableCaption: '트랙과 새 제목',
    apply: '적용',
    currentTitle: '현재 제목',
    newTitle: '새 제목',
    applyTo: (track) => `트랙 ${String(track)}에 새 제목 적용`,
    newTitleFor: (track) => `트랙 ${String(track)}의 새 제목`,
    savedAs: (title) => `“${title}”(으)로 저장됩니다`,
    savedAsBoth: (title, fullWidth) => `“${title}” 및 “${fullWidth}”(으)로 저장됩니다`,
    notFound: '인식하지 못함',
    tooShort: '너무 짧아 인식할 수 없음',
    unreachable: '서비스에 연결할 수 없음',
    searchTextFor: (track) => `트랙 ${String(track)}의 검색어`,
    needsSearchText: '검색할 제목이나 아티스트를 입력하세요.',
    search: '검색',
    searching: '검색 중…',
    searchFailed: '서비스에 연결할 수 없습니다.',
    noResults: '녹음을 찾지 못했습니다.',
    resultsFor: (track) => `트랙 ${String(track)}의 결과`,
    starting: '시작하는 중…',
    listening: (progress) => `${progress} — 듣는 중`,
    asking: (progress, service) => `${progress} — ${service}에 문의 중`,
    stopping: '중지하는 중…',
    finished: (found, total) =>
      `듣기가 끝났습니다. 찾은 곡: ${String(total)}곡 중 ${String(found)}곡.`,
    stoppedTitle: '곡 인식 중단됨',
    notApplied: '새 제목이 적용되지 않았습니다.',
    ending: {
      cancelled: '곡 인식을 취소했습니다. 지금까지 찾은 결과는 유지됩니다.',
      disconnected: '기기 연결이 끊겨 곡 인식이 중단되었습니다.',
      'input-lost':
        '오디오 입력이 중단되어 곡 인식도 중단되었습니다. 케이블이나 오디오 인터페이스를 확인한 다음 나머지를 다시 시도하세요.',
      refused: '기기가 재생 명령을 거부하여 곡 인식을 중단했습니다.',
      failed: '예기치 않은 오류로 곡 인식이 중단되었습니다. 지금까지 찾은 결과는 유지됩니다.',
    },
    listen: '들어서 인식하기',
    listenRemaining: (count) => `나머지 ${tracks(count)}를 들어서 인식하기`,
    applyTitles: '새 제목 적용',
    nothingTicked: '새 제목이 있는 트랙을 선택하세요.',
    notStorable: (track) =>
      `트랙 ${String(track)}의 새 제목에는 디스크에 저장할 수 있는 문자가 없습니다.`,
    alreadyApplied: '디스크에 이미 이 제목들이 있습니다.',
    doesNotFit: '새 제목이 디스크의 제목 공간에 들어가지 않습니다.',
  },

  settings: {
    description: '변경 사항은 바로 적용되고 이 기기에 저장됩니다.',
    sections: {
      language: '언어 (Language)',
      appearance: '화면 스타일',
      titles: '제목',
      uploads: '전송',
      recognition: '곡 인식',
    },
    language: {
      label: '앱 언어',
      system: (language) => `시스템과 동일(${language})`,
      loadFailed: (language) =>
        `언어를 불러올 수 없어 변경하지 않았습니다: ${language}. 연결을 확인하고 다시 시도하거나 앱을 새로 고치세요.`,
      unreviewed:
        '이 번역은 자동으로 만들어졌으며 아직 한국어 사용자의 검토를 받지 않았습니다. <link>수정 제안하기</link>.',
    },
    fullWidthHint:
      '이름을 변경하거나 트랙을 추가할 때 전각(일본어) 제목 입력란을 표시합니다. 디스크에 이미 있는 전각 제목은 어느 쪽이든 유지됩니다.',
    uploadsHint: '“트랙 추가” 창이 이 설정으로 열립니다.',
    modeHint: 'SP 모노로 녹음할 수 없는 데크는 SP를 사용합니다.',
    onlineEncoder: '온라인 인코더',
    encoderAgreed: (host) => `LP 인코딩을 위해 ${host}에 오디오를 보내는 데 동의했습니다.`,
    encoderNotAgreed: (host) =>
      `${host}에 오디오를 보내는 데 동의하지 않았습니다. 처음 파일을 보내기 전에 “트랙 추가” 창에서 묻습니다.`,
    withdraw: '동의 철회',
    withdrawFrom: (service) => `${service}에 대한 동의 철회`,
    recognitionHint: '다음 각 서비스에 처음 데이터를 보내기 전에 “곡 인식”에서 묻습니다.',
    recognitionAgreed: {
      shazam: 'Shazam: mdconnect가 들은 소리의 시그니처를 보내는 데 동의했습니다.',
      acoustid: 'AcoustID: mdconnect가 들은 소리의 오디오 지문을 보내는 데 동의했습니다.',
      musicbrainz: 'MusicBrainz: 검색어를 보내는 데 동의했습니다.',
    },
    recognitionNotAgreed: {
      shazam: 'Shazam: 동의하지 않았습니다. Shazam을 처음 사용하기 전에 “곡 인식”에서 묻습니다.',
      acoustid:
        'AcoustID: 동의하지 않았습니다. AcoustID를 처음 사용하기 전에 “곡 인식”에서 묻습니다.',
      musicbrainz: 'MusicBrainz: 동의하지 않았습니다. 처음 검색하기 전에 “곡 인식”에서 묻습니다.',
    },
    notSaved:
      '이 브라우저에서 mdconnect가 변경 사항을 저장할 수 없어, 앱을 새로 고치거나 닫을 때까지만 유지됩니다. 온라인 인코더에 대한 동의를 완전히 철회하려면 새로 고치기 전에 이 사이트에 저장된 데이터를 지우세요.',
    recognitionNotSaved:
      '이 브라우저에서 mdconnect가 곡 인식 변경 사항을 저장할 수 없어, 앱을 새로 고치거나 닫을 때까지만 유지됩니다. 곡 인식 서비스에 대한 동의를 완전히 철회하려면 새로 고치기 전에 이 사이트에 저장된 데이터를 지우세요.',
  },

  appearance: {
    theme: '테마',
    transparency: '투명도',
    system: '시스템',
    themeSystemHint: '시스템의 라이트 또는 다크 모드를 따릅니다.',
    light: '라이트',
    dark: '다크',
    transparencySystemHint: '시스템의 투명도 줄이기 설정을 따릅니다.',
    reduced: '줄임',
    reducedHint: '흐림 효과가 없는 불투명 패널.',
    glass: '유리',
    glassHint: '반투명 유리 패널.',
  },
};
