import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('pt-BR');

const quoted = (names: readonly string[]) => names.map((name) => `“${name}”`).join(', ');

const tracks = (count: number) =>
  `${String(count)} ${plural(count, { one: 'faixa', other: 'faixas' })}`;

/** Portuguese (Brazil). Speaks to the user as "você". */
export const ptBR: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'Cancelar',
    close: 'Fechar',
    done: 'Concluir',
    tryAgain: 'Tentar novamente',
    settings: 'Configurações',
  },

  shell: {
    freeSoftware: (license) => `mdconnect é software livre sob a licença ${license}.`,
    sourceCode: 'Código-fonte',
  },

  unsupported: {
    title: 'Este navegador não consegue acessar dispositivos USB',
    explanation:
      'O mdconnect se comunica com dispositivos MiniDisc pelo WebUSB, que este navegador não oferece. Abra esta página por HTTPS em um destes navegadores, em um computador ou dispositivo Android (os navegadores do iPhone e do iPad não oferecem WebUSB):',
    otherBrowsers: 'outros navegadores baseados no Chromium',
    desktopApp: 'Ou use o <link>app para computador</link>.',
  },

  about: {
    title: 'Sobre o mdconnect',
    description: 'Gerencie pelo computador os discos dos dispositivos MiniDisc NetMD da Sony.',
    version: (version) => `Versão ${version}`,
    build: (commit) => `Compilação ${commit}`,
    developmentBuild: 'Compilação de desenvolvimento',
    credits:
      'Uma adaptação do <webminidisc>webminidisc</webminidisc>, de Stefano Brilli e Asivery, que usa uma adaptação do <netmd>netmd-js</netmd>, dos mesmos autores, ambos sob GPL-2.0.',
    independent:
      'O mdconnect é um projeto independente de código aberto e não é afiliado, endossado nem patrocinado pela Sony Corporation. MiniDisc, NetMD e Hi-MD são marcas comerciais da Sony.',
  },

  changelog: {
    title: 'Registro de alterações',
    whatsNew: 'Novidades',
    description: 'O que mudou em cada versão do mdconnect, da mais nova para a mais antiga.',
  },

  connect: {
    title: 'Conecte seu MiniDisc',
    connect: 'Conectar dispositivo',
    connectAnother: 'Conectar outro dispositivo',
    connecting: 'Conectando',
    connected: (device) => `${device} conectado.`,
    disconnected: (device) => `${device} desconectado.`,
    promptAll: 'Ligue um dispositivo NetMD ou Hi-MD por USB e depois conecte-se a ele.',
    promptNetMd:
      'Ligue um dispositivo NetMD (ou um Hi-MD no modo NetMD) por USB e depois conecte-se a ele.',
    toPlay: 'Conecte um dispositivo para reproduzir.',
    toEdit: 'Conecte um dispositivo para ver e editar suas faixas.',
    noDevice: 'Nenhum dispositivo conectado',
    unpluggedTitle: 'Dispositivo desconectado',
    unplugged: (device) =>
      `${device} foi desconectado. Depois de ligá-lo de novo, clique em Conectar dispositivo e escolha-o outra vez na lista do navegador: este dispositivo não tem número de série USB, então o navegador só se lembra dele enquanto está ligado.`,
  },

  chooser: {
    title: 'Escolha um dispositivo',
    description: 'Há vários dispositivos MiniDisc conectados.',
    serial: (serial) => `série ${serial}`,
    lookIdentical:
      'Alguns dispositivos parecem iguais. Para ter certeza, desligue o outro do USB, cancele e conecte de novo.',
  },

  guidance: {
    reconnect: 'Desconecte o dispositivo, conecte-o de novo e tente novamente.',
    driverTitle: 'Driver necessário',
    driver:
      'O Windows precisa de um driver USB para este dispositivo antes que o mdconnect possa abri-lo. Instale-o uma vez e reconecte o dispositivo.',
    windowsSteps: 'Passos para configurar o Windows',
    permissionTitle: 'Permissão necessária',
    permission:
      'Seu usuário não tem permissão para abrir este dispositivo. Instale a regra udev do mdconnect e reconecte o dispositivo.',
    linuxSteps: 'Passos para configurar o Linux',
    busyTitle: 'Dispositivo ocupado',
    busy: 'Feche outros apps que possam estar usando o dispositivo e reconecte-o.',
    notOpenedTitle: 'Não foi possível abrir o dispositivo',
    noDeviceTitle: 'Nenhum dispositivo encontrado',
    noDevice: 'Nenhum dispositivo MiniDisc compatível foi encontrado.',
    checkCable: 'Verifique o cabo USB.',
    checkCableAndList: 'Verifique o cabo USB e escolha o dispositivo na lista do navegador.',
    checkMode: 'Confira se o dispositivo está no modo NetMD ou Hi-MD.',
    noHiMdYet:
      'O mdconnect ainda não é compatível com o modo Hi-MD; mude o dispositivo para o modo NetMD, se ele tiver.',
    cancelledTitle: 'Cancelado',
    cancelled: 'Nenhum dispositivo foi escolhido.',
    unknownTitle: 'Algo deu errado',
  },

  blocked: {
    recording: 'Aguarde o fim da gravação.',
    identifying: 'Aguarde o fim da identificação.',
    saving: 'Aguarde o fim da alteração em andamento.',
    changing: 'Aguarde o fim da alteração ou transferência em andamento.',
    protectedEdit: 'O disco está protegido contra gravação. Deslize a trava dele para editar.',
  },

  disc: {
    region: 'Disco',
    untitled: 'Disco sem título',
    writeProtected: 'Protegido contra gravação',
    space: 'Espaço do disco',
    capacity: (used, free, total) => `${used} usados · ${free} livres · ${total} no total`,
    capacityText: (used, total) => `${used} usados de ${total}`,
    rename: 'Renomear disco',
    blank: 'Este disco está vazio.',
    refresh: 'Atualizar',
    retry: 'Tentar novamente',
    reading: 'Lendo o disco…',
    noDiscTitle: 'Nenhum disco inserido',
    noDisc: 'Insira um MiniDisc e depois atualize.',
    inUseTitle: 'Dispositivo em uso',
    inUse:
      'O mdconnect não conseguiu abrir o dispositivo. Se outro app ou aba do navegador estiver usando-o, feche-o primeiro e tente novamente.',
    hiMdTitle: 'Não é possível ler este dispositivo',
    hiMd: 'O dispositivo está no modo Hi-MD. O mdconnect ainda não consegue ler discos no modo Hi-MD; mude o dispositivo para o modo NetMD, se ele tiver, e tente novamente.',
    readFailedTitle: 'Não foi possível ler o disco',
    readFailed:
      'O dispositivo parou de responder durante a leitura do disco. Verifique o disco e o cabo e tente novamente.',
  },

  tracks: {
    region: 'Faixas',
    listLabel: 'Lista de faixas',
    actionsLabel: 'Ações das faixas',
    actions: {
      rename: 'Renomear',
      moveUp: 'Mover para cima',
      moveDown: 'Mover para baixo',
      group: 'Agrupar',
      delete: 'Excluir',
      record: 'Gravar',
      identify: 'Identificar',
    },
    clearSelection: 'Limpar seleção',
    selected: (count) =>
      count === 0
        ? 'Nenhuma faixa selecionada'
        : plural(count, {
            one: `${String(count)} faixa selecionada`,
            other: `${String(count)} faixas selecionadas`,
          }),
    hint: 'Selecione faixas para editá-las ou arraste uma faixa para movê-la.',
    columns: {
      selected: 'Seleção',
      play: 'Reproduzir',
      title: 'Título',
      duration: 'Duração',
      mode: 'Modo',
    },
    untitled: 'Sem título',
    unknownMode: 'Modo desconhecido',
    mono: (mode) => `${mode} mono`,
    name: (track) => `Faixa ${String(track)}`,
    progress: (position, total, title) =>
      `Faixa ${String(position)} de ${String(total)}: “${title}”`,
    row: (track, title) => `Faixa ${String(track)}: ${title}`,
    select: (track) => `Selecionar a faixa ${String(track)}`,
    play: (track) => `Reproduzir a faixa ${String(track)}`,
    pause: (track) => `Pausar a faixa ${String(track)}, em reprodução`,
    resume: (track) => `Retomar a faixa ${String(track)}, em pausa`,
    renameGroup: 'Renomear grupo',
    ungroup: 'Desagrupar',
    first: 'Esta é a primeira faixa.',
    last: 'Esta é a última faixa.',
  },

  player: {
    label: 'Player',
    previous: 'Faixa anterior',
    play: 'Reproduzir',
    pause: 'Pausar',
    stop: 'Parar',
    next: 'Próxima faixa',
    states: {
      ready: 'Parado',
      playing: 'Reproduzindo',
      paused: 'Em pausa',
      fastForward: 'Avanço rápido',
      rewind: 'Retrocesso',
      readingTOC: 'Lendo o disco',
      noDisc: 'Sem disco',
      discBlank: 'Disco vazio',
      readyForTransfer: 'Pronto para transferir',
      unknown: 'Estado desconhecido',
    },
    noStatus: 'O dispositivo não informa seu estado',
    announcement: (state, track, title) => `${state}: faixa ${String(track)}, ${title}`,
    waitForRead: 'Aguarde a leitura do disco.',
    notReadable: 'Não é possível ler o dispositivo, então ele não pode reproduzir.',
    insertDisc: 'Insira um disco para reproduzi-lo.',
    refused: 'O dispositivo não aceitou o comando.',
    noAnswer: 'O dispositivo parou de responder. Verifique o cabo e tente novamente.',
  },

  editing: {
    groupEmpty: 'Selecione as faixas que deseja agrupar.',
    groupNotConsecutive: 'Selecione faixas consecutivas para agrupá-las.',
    groupAlready: 'Algumas das faixas selecionadas já estão em um grupo.',
    saving: 'Salvando as alterações…',
    saved:
      'Salvo. O dispositivo grava as alterações no disco quando para ou quando o disco é ejetado.',
    notSavedTitle: 'Alteração não salva',
    refused:
      'O dispositivo recusou a alteração, então ela não pôde ser salva. O disco é mostrado como o dispositivo o informa.',
    unsupportedTitle:
      'O título tem caracteres que o disco não consegue armazenar, então nada foi salvo. Edite o título e tente novamente.',
    failed:
      'O dispositivo parou de responder enquanto a alteração era salva. O disco é mostrado como o dispositivo o informa; confira-o antes de tentar novamente.',
    noRoom:
      'Não há espaço no disco para estes títulos e grupos, então nada foi alterado. Encurte alguns títulos e tente novamente.',
  },

  titles: {
    renameTrack: (track) => `Renomear a faixa ${String(track)}`,
    groupTracks: (count) => `Agrupar ${tracks(count)}`,
    stores: 'O disco armazena letras sem acento, números e katakana de meia largura.',
    storesFullWidth: 'Um título de largura total pode conter texto em japonês.',
    title: 'Título',
    fullWidth: 'Título de largura total (opcional)',
    savedAs: 'Salvo como “<stored></stored>”.',
    left: (characters) =>
      plural(characters, {
        one: `Resta ${String(characters)} caractere no disco.`,
        other: `Restam ${String(characters)} caracteres no disco.`,
      }),
    fullWidthLeft: (characters) =>
      plural(characters, {
        one: `Resta ${String(characters)} caractere de largura total no disco.`,
        other: `Restam ${String(characters)} caracteres de largura total no disco.`,
      }),
    groupNeedsTitle: 'Um grupo precisa de um título.',
    doesNotFit: 'Este título não cabe no espaço que resta no disco. Encurte-o para salvar.',
  },

  erase: {
    deleteTitle: (count) => `Excluir ${tracks(count)}?`,
    deleteWarning: (count) =>
      plural(count, {
        one: `${String(count)} faixa será apagada do disco. Esta ação não pode ser desfeita.`,
        other: `${String(count)} faixas serão apagadas do disco. Esta ação não pode ser desfeita.`,
      }),
    deleteConfirm: (count) => `Excluir ${tracks(count)}`,
    wipe: 'Apagar o disco inteiro',
    wipeTitle: (disc) => `Apagar tudo em “${disc}”?`,
    wipeWarning:
      'Todas as faixas e todos os títulos deste disco serão apagados. Esta ação não pode ser desfeita.',
  },

  menu: {
    more: 'Mais',
    exportCsv: 'Exportar títulos para CSV',
    importCsv: 'Importar títulos de um CSV',
    about: 'Sobre',
    exit: 'Sair',
    support: 'Ajuda e perguntas frequentes',
    source: 'Código-fonte no GitHub',
    donate: 'Doar',
    noDiscRead: 'Nenhum disco foi lido.',
    writeProtected: 'O disco está protegido contra gravação.',
  },

  import: {
    title: 'Importar títulos',
    from: (file) => `De “${file}”. Nada é gravado até você importar.`,
    counts: (file, disc) => `O arquivo descreve ${tracks(file)}; o disco tem ${tracks(disc)}.`,
    ignored: (numbers) =>
      plural(numbers.length, {
        one: `A faixa ${list(numbers.map(String))} do arquivo será ignorada.`,
        other: `As faixas ${list(numbers.map(String))} do arquivo serão ignoradas.`,
      }),
    allMatch: 'Todas as faixas do arquivo correspondem ao disco.',
    mismatches: 'Estas faixas não correspondem. Marque as que devem receber título mesmo assim.',
    mismatch: (track, file, disc) =>
      `Faixa ${String(track)}: o arquivo diz ${file}, o disco tem ${disc}.`,
    noDuration: 'sem duração',
    failedTitle: 'Arquivo não importado',
    notATitleList: (file) =>
      `“${file}” não é uma lista de títulos que o mdconnect consiga ler: ela precisa das colunas do CSV do webminidisc.`,
    unreadable: (file) => `Não foi possível ler “${file}”. Escolha o arquivo de novo.`,
  },

  upload: {
    addTracks: 'Adicionar faixas',
    description:
      'Nada é gravado até você transferir. As faixas novas entram depois da última faixa do disco.',
    writeProtected:
      'O disco está protegido contra gravação. Deslize a trava dele para adicionar faixas.',
    notAddedTitle: 'Arquivos não adicionados',
    notAudio: (files) => `Não são de áudio, então não foram adicionados: ${quoted(files)}.`,
    recordingMode: 'Modo de gravação',
    lpEncoder: 'Codificador LP',
    encoders: {
      'built-in': 'Integrado, offline',
      online: 'O da Sony, online',
    },
    builtInHint:
      'O codificador integrado funciona offline, mas a qualidade é menor que a do codificador da Sony.',
    onlineHint: (host) => `Seus arquivos de áudio são enviados a ${host} para codificação.`,
    titlesFrom: 'Usar como título',
    titleSources: {
      file: 'Nome do arquivo',
      title: 'Título',
      'album-title': 'Álbum – Título',
      'artist-title': 'Artista – Título',
      'title-artist': 'Título – Artista',
      'artist-album-title': 'Artista – Álbum – Título',
    },
    fullWidthTitles: 'Títulos de largura total',
    replayGain: 'Usar ReplayGain',
    listLabel: 'Faixas a transferir',
    titleOf: (track) => `Título da faixa ${String(track)}`,
    fullWidthTitleOf: (track) => `Título de largura total da faixa ${String(track)}`,
    moveUp: (track) => `Mover a faixa ${String(track)} para cima`,
    moveDown: (track) => `Mover a faixa ${String(track)} para baixo`,
    remove: (track) => `Remover a faixa ${String(track)}`,
    reading: 'Lendo…',
    already: (mode) => `Já está em ${mode}`,
    willBeSkipped: (reason) => `Será ignorada: ${reason}`,
    skipped: (title, reason) => `“${title}” ignorada: ${reason}.`,
    skipReasons: {
      unreadable: 'não foi possível ler o arquivo',
      'not-decodable': 'não foi possível decodificar o arquivo',
      'not-supported': 'este tipo de arquivo não pode ser transferido',
      'online-encoder-unavailable': 'o codificador online não está disponível',
      'encoder-failed': 'não foi possível codificar o arquivo',
      empty: 'o arquivo não tem áudio',
    },
    addMore: 'Adicionar mais arquivos',
    timeNeeded: 'Tempo necessário no disco',
    time: (needed, free) => `${needed} necessários de ${free} livres`,
    inSpTime: (time) => `${time} (em tempo SP)`,
    titlesShortened: 'Alguns títulos não cabem no espaço do disco para títulos e serão encurtados.',
    needsTrack: 'Adicione pelo menos uma faixa que possa ser transferida.',
    readingFiles: 'Lendo os arquivos…',
    doesNotFit:
      'As faixas não cabem no tempo livre. Escolha um modo de longa duração ou remova faixas.',
    consentTitle: (host) => `Enviar seus arquivos a ${host}?`,
    consent: (host, count) =>
      `O codificador da Sony funciona em ${host}, um serviço mantido por entusiastas do MiniDisc. ${
        count === 1
          ? 'Seu arquivo é enviado para lá, codificado e devolvido.'
          : `Seus ${String(count)} arquivos são enviados para lá, codificados e devolvidos.`
      } Nada mais sai do seu computador.`,
    sendAndUpload: 'Enviar e transferir',
    useBuiltIn: 'Usar o codificador integrado',
    upload: (count) => (count === 1 ? 'Transferir faixa' : `Transferir ${tracks(count)}`),
    uploading: 'Transferindo',
    finishedTitle: 'Transferência concluída',
    cancel: 'Cancelar transferência',
    keepConnected: (progress) => `${progress}. Mantenha o dispositivo conectado.`,
    converting: (percent) => `Convertendo ${percent}`,
    conversion: 'Conversão',
    writing: 'Gravando no disco',
    writingShare: (percent) => `Gravando no disco ${percent}`,
    stopping: 'Vai parar depois da faixa atual…',
    saved: 'O dispositivo grava as faixas novas no disco quando para ou quando o disco é ejetado.',
    uploaded: (count) =>
      plural(count, {
        one: `${String(count)} faixa transferida.`,
        other: `${String(count)} faixas transferidas.`,
      }),
    cancelledBefore: (title) => `Cancelado antes de “${title}”.`,
    notUploaded: (titles) =>
      `Não transferidas, porque o dispositivo parou de responder ou recusou a faixa: ${quoted(titles)}.`,
    unreachable: 'Nada foi transferido: não foi possível acessar o dispositivo.',
    unexpected: 'A transferência parou inesperadamente. Atualize para ver o que chegou ao disco.',
  },

  recording: {
    selectTracks: 'Selecione faixas para gravá-las.',
    title: (count) => (count === 1 ? 'Gravar faixa' : `Gravar ${tracks(count)}`),
    description:
      'O gravador reproduz cada faixa enquanto o mdconnect a grava, então isso leva o mesmo tempo que as faixas.',
    stepConnect: 'Ligue a saída de linha ou de fones do gravador à entrada de áudio do computador.',
    stepChoose: 'Escolha essa entrada abaixo.',
    stepLevel:
      'Reproduza uma faixa no gravador e ajuste o volume dele e o ganho da entrada para que o nível fique abaixo do máximo.',
    longTrack:
      'Uma das faixas selecionadas tem mais de uma hora. Gravá-la exige várias centenas de megabytes de memória.',
    start: 'Iniciar gravação',
    input: 'Entrada de áudio',
    lookingForInputs: 'Procurando entradas…',
    noInput: 'Nenhuma entrada disponível',
    level: 'Nível de entrada',
    chooseFolder: 'Escolha uma pasta para as gravações',
    problemTitle: 'Não é possível usar a entrada',
    problems: {
      refused:
        'O mdconnect não consegue ouvir a entrada porque a captura de áudio foi recusada. Permita que o mdconnect use o microfone: no macOS, em Ajustes do Sistema → Privacidade e Segurança → Microfone; no Windows, em Configurações → Privacidade → Microfone (com “Permitir que aplicativos da área de trabalho acessem seu microfone” ativado); ou, no navegador, nas configurações do site.',
      stopped: 'A entrada parou. Verifique se ela ainda está conectada e escolha-a de novo.',
      processing:
        'Esta entrada continua tratando o som (cancelamento de eco, supressão de ruído ou ganho automático), o que alteraria a música. Escolha uma entrada de linha ou uma interface de áudio USB.',
      missing:
        'Este computador não tem entrada de áudio. Ligue o gravador a uma entrada de linha ou de microfone, ou use uma interface de áudio USB.',
      'not-opened':
        'Não foi possível abrir a entrada. Feche outros apps que possam estar usando-a e tente novamente.',
      folder:
        'Não foi possível abrir a pasta das gravações. Tente novamente ou escolha outra pasta.',
    },
    recording: 'Gravando',
    finishedTitle: 'Gravação concluída',
    stoppedTitle: 'Gravação interrompida',
    cancel: 'Cancelar gravação',
    starting: 'Iniciando o gravador',
    keepPlaying: (progress) => `${progress}. Mantenha o gravador conectado e reproduzindo.`,
    recorded: (percent) => `Gravado ${percent}`,
    trackRecorded: 'Faixa gravada',
    stopping: 'Parando…',
    savedTo: (count, folder) =>
      plural(count, {
        one: `${String(count)} arquivo salvo em “${folder}”`,
        other: `${String(count)} arquivos salvos em “${folder}”`,
      }),
    downloads: (count) =>
      plural(count, {
        one: `${String(count)} download solicitado ao navegador`,
        other: `${String(count)} downloads solicitados ao navegador`,
      }),
    ending: {
      done: (where) => `${where}.`,
      cancelled: (where) => `Gravação cancelada. ${where}.`,
      disconnected: (where) =>
        `O dispositivo foi desconectado. ${where}; a faixa em andamento não foi salva.`,
      'input-lost': (where) =>
        `A entrada de áudio parou, então a gravação também parou. ${where}; a faixa em andamento não foi salva. Verifique o cabo ou a interface de áudio e grave o restante de novo.`,
      refused: (where) =>
        `O dispositivo recusou um comando de reprodução, então a gravação parou. ${where}.`,
      failed: (where) =>
        `A gravação parou por um erro inesperado. ${where}; a faixa em andamento não foi salva. Verifique o dispositivo e grave o restante de novo.`,
      'save-failed': (where) =>
        `A gravação parou porque não foi possível salvar um arquivo. ${where}. Verifique a pasta e o espaço livre e grave o restante de novo.`,
    },
    tooLoud: (files) =>
      `A entrada estava alta demais em ${files.join(', ')}. Diminua o volume do gravador ou o ganho da entrada e grave de novo.`,
  },

  identify: {
    selectTracks: 'Selecione faixas para identificá-las.',
    title: (count) => (count === 1 ? 'Identificar faixa' : `Identificar ${tracks(count)}`),
    description:
      'Encontre a música de cada faixa, revise os títulos novos e aplique os que quiser manter.',
    method: 'Como encontrar as músicas',
    searchByName: 'Buscar por nome',
    desktopOnly: 'O Shazam só funciona no app para computador.',
    connect:
      'Ligue a saída de linha ou de fones do gravador à entrada de áudio do computador e escolha-a abaixo. O gravador reproduz cada faixa desde o início enquanto o mdconnect escuta.',
    about: (minutes) =>
      plural(minutes, {
        one: `Cerca de ${String(minutes)} minuto.`,
        other: `Cerca de ${String(minutes)} minutos.`,
      }),
    upToAbout: (minutes) =>
      plural(minutes, {
        one: `Até cerca de ${String(minutes)} minuto.`,
        other: `Até cerca de ${String(minutes)} minutos.`,
      }),
    format: 'Formato dos títulos novos',
    consentTitle: (service) => `Enviar dados ao ${service}?`,
    consent: {
      shazam:
        'O mdconnect envia ao Shazam uma assinatura de cada trecho de 12 segundos que escuta, criada neste computador, e a duração dele. Este serviço do Shazam não é oficial: ele pode parar de responder a qualquer momento. Nenhum áudio é enviado.',
      acoustid:
        'O mdconnect envia ao AcoustID (acoustid.org) uma impressão digital do áudio que escuta, criada neste computador, e a duração de cada faixa. Nenhum áudio é enviado.',
      musicbrainz:
        'O mdconnect envia ao MusicBrainz (musicbrainz.org) o texto de busca que você digita e nada mais. Nenhum áudio é enviado.',
    },
    agree: 'Concordar e continuar',
    decline: 'Não enviar',
    tableCaption: 'As faixas e seus títulos novos',
    apply: 'Aplicar',
    currentTitle: 'Título atual',
    newTitle: 'Título novo',
    applyTo: (track) => `Aplicar um título novo à faixa ${String(track)}`,
    newTitleFor: (track) => `Título novo da faixa ${String(track)}`,
    savedAs: (title) => `Salvo como “${title}”`,
    savedAsBoth: (title, fullWidth) => `Salvo como “${title}” e “${fullWidth}”`,
    notFound: 'Não reconhecida',
    tooShort: 'Curta demais para identificar',
    unreachable: 'Não foi possível acessar o serviço',
    searchTextFor: (track) => `Texto de busca da faixa ${String(track)}`,
    needsSearchText: 'Digite um título ou artista para buscar.',
    search: 'Buscar',
    searching: 'Buscando…',
    searchFailed: 'Não foi possível acessar o serviço.',
    noResults: 'Nenhuma gravação encontrada.',
    resultsFor: (track) => `Resultados da faixa ${String(track)}`,
    starting: 'Iniciando…',
    listening: (progress) => `${progress} — escutando`,
    asking: (progress, service) => `${progress} — consultando ${service}`,
    stopping: 'Parando…',
    finished: (found, total) =>
      `A escuta terminou. Músicas encontradas: ${String(found)} de ${String(total)}.`,
    stoppedTitle: 'Identificação interrompida',
    notApplied: 'Os títulos novos não foram aplicados.',
    ending: {
      cancelled: 'Identificação cancelada. Os resultados encontrados até agora são mantidos.',
      disconnected: 'O dispositivo foi desconectado, então a identificação parou.',
      'input-lost':
        'A entrada de áudio parou, então a identificação também parou. Verifique o cabo ou a interface de áudio e tente o restante de novo.',
      refused: 'O dispositivo recusou um comando de reprodução, então a identificação parou.',
      failed:
        'A identificação parou por um erro inesperado. Os resultados encontrados até agora são mantidos.',
    },
    listen: 'Identificar escutando',
    listenRemaining: (count) =>
      plural(count, {
        one: `Identificar ${String(count)} restante escutando`,
        other: `Identificar ${String(count)} restantes escutando`,
      }),
    applyTitles: 'Aplicar títulos novos',
    nothingTicked: 'Marque uma faixa que tenha um título novo.',
    notStorable: (track) =>
      `O título novo da faixa ${String(track)} não tem nenhum caractere que o disco consiga armazenar.`,
    alreadyApplied: 'O disco já tem estes títulos.',
    doesNotFit: 'Os títulos novos não cabem no espaço do disco para títulos.',
  },

  settings: {
    description: 'As alterações valem na hora e são lembradas neste dispositivo.',
    sections: {
      language: 'Idioma (Language)',
      appearance: 'Aparência',
      titles: 'Títulos',
      uploads: 'Transferências',
      recognition: 'Reconhecimento de músicas',
    },
    language: {
      label: 'Idioma do app',
      system: (language) => `Igual ao do sistema (${language})`,
      loadFailed: (language) =>
        `Não foi possível carregar ${language}, então o idioma não mudou. Verifique a conexão e tente novamente, ou recarregue o app.`,
      unreviewed:
        'Esta tradução é automática e nenhum falante a revisou ainda. <link>Sugira uma correção</link>.',
    },
    fullWidthHint:
      'Mostra os campos de título de largura total (japonês) ao renomear e adicionar faixas. Os títulos de largura total que já estão em um disco são mantidos de qualquer forma.',
    uploadsHint: 'A janela Adicionar faixas começa com estas opções.',
    modeHint: 'Gravadores que não gravam em SP mono usam SP.',
    onlineEncoder: 'Codificador online',
    encoderAgreed: (host) => `Você concordou em enviar áudio a ${host} para a codificação LP.`,
    encoderNotAgreed: (host) =>
      `Você não concordou em enviar áudio a ${host}. A janela Adicionar faixas pergunta antes do primeiro envio de arquivos.`,
    withdraw: 'Retirar consentimento',
    withdrawFrom: (service) => `Retirar o consentimento para o ${service}`,
    recognitionHint:
      'Identificar pergunta antes de enviar dados pela primeira vez a cada um destes serviços.',
    recognitionAgreed: {
      shazam: 'Shazam: você concordou em enviar assinaturas do que o mdconnect escuta.',
      acoustid: 'AcoustID: você concordou em enviar impressões digitais do que o mdconnect escuta.',
      musicbrainz: 'MusicBrainz: você concordou em enviar o texto que busca.',
    },
    recognitionNotAgreed: {
      shazam:
        'Shazam: você não deu consentimento. Identificar pergunta antes do primeiro uso do Shazam.',
      acoustid:
        'AcoustID: você não deu consentimento. Identificar pergunta antes do primeiro uso do AcoustID.',
      musicbrainz:
        'MusicBrainz: você não deu consentimento. Identificar pergunta antes da primeira busca.',
    },
    notSaved:
      'Este navegador não deixou o mdconnect salvar a alteração, então ela só vale até o app ser recarregado ou fechado. Para retirar de vez o consentimento para o codificador online, apague os dados salvos deste site antes de recarregar.',
    recognitionNotSaved:
      'Este navegador não deixou o mdconnect salvar a alteração no reconhecimento de músicas, então ela só vale até o app ser recarregado ou fechado. Para retirar de vez o consentimento para um serviço de reconhecimento, apague os dados salvos deste site antes de recarregar.',
  },

  appearance: {
    theme: 'Tema',
    transparency: 'Transparência',
    system: 'Sistema',
    themeSystemHint: 'Segue o modo claro ou escuro do sistema.',
    light: 'Claro',
    dark: 'Escuro',
    transparencySystemHint: 'Segue a opção de reduzir transparência do sistema.',
    reduced: 'Reduzida',
    reducedHint: 'Painéis opacos, sem desfoque.',
    glass: 'Vidro',
    glassHint: 'Painéis de vidro translúcidos.',
  },
};
