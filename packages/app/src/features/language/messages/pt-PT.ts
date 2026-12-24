import { formatter } from '../formatter';
import type { Messages } from './en';

const { plural, list } = formatter('pt-PT');

const quoted = (names: readonly string[]) => names.map((name) => `«${name}»`).join(', ');

const tracks = (count: number) =>
  `${String(count)} ${plural(count, { one: 'faixa', other: 'faixas' })}`;

/** Portuguese (Portugal). Speaks to the user formally, without a pronoun. */
export const ptPT: Messages = {
  sentences: (parts) => parts.join(' '),

  common: {
    cancel: 'Cancelar',
    close: 'Fechar',
    done: 'Concluir',
    tryAgain: 'Tentar novamente',
    settings: 'Definições',
  },

  shell: {
    freeSoftware: (license) => `O mdconnect é software livre sob a licença ${license}.`,
    sourceCode: 'Código-fonte',
  },

  unsupported: {
    title: 'Este navegador não consegue aceder a dispositivos USB',
    explanation:
      'O mdconnect comunica com os dispositivos MiniDisc através do WebUSB, que este navegador não disponibiliza. Abra esta página por HTTPS num destes navegadores, num computador ou dispositivo Android (os navegadores do iPhone e do iPad não disponibilizam o WebUSB):',
    otherBrowsers: 'outros navegadores baseados no Chromium',
    desktopApp: 'Ou utilize a <link>aplicação para computador</link>.',
  },

  about: {
    title: 'Acerca do mdconnect',
    description:
      'Faça a gestão, a partir do computador, dos discos dos dispositivos MiniDisc NetMD da Sony.',
    version: (version) => `Versão ${version}`,
    build: (commit) => `Compilação ${commit}`,
    developmentBuild: 'Compilação de desenvolvimento',
    credits:
      'Uma adaptação do <webminidisc>webminidisc</webminidisc>, de Stefano Brilli e Asivery, que utiliza uma adaptação do <netmd>netmd-js</netmd>, dos mesmos autores, ambos sob GPL-2.0.',
    independent:
      'O mdconnect é um projeto independente de código aberto e não é afiliado, apoiado nem patrocinado pela Sony Corporation. MiniDisc, NetMD e Hi-MD são marcas comerciais da Sony.',
  },

  changelog: {
    title: 'Registo de alterações',
    whatsNew: 'Novidades',
    description: 'O que mudou em cada versão do mdconnect, da mais recente para a mais antiga.',
  },

  connect: {
    title: 'Ligue o seu MiniDisc',
    connect: 'Ligar dispositivo',
    connectAnother: 'Ligar outro dispositivo',
    connecting: 'A ligar',
    connected: (device) => `${device} ligado.`,
    disconnected: (device) => `${device} desligado.`,
    promptAll: 'Ligue um dispositivo NetMD ou Hi-MD por USB e, em seguida, escolha-o aqui.',
    promptNetMd:
      'Ligue um dispositivo NetMD (ou um Hi-MD no modo NetMD) por USB e, em seguida, escolha-o aqui.',
    toPlay: 'Ligue um dispositivo para reproduzir.',
    toEdit: 'Ligue um dispositivo para ver e editar as suas faixas.',
    noDevice: 'Nenhum dispositivo ligado',
    unpluggedTitle: 'Dispositivo desligado',
    unplugged: (device) =>
      `${device} foi desligado do USB. Depois de o voltar a ligar, clique em Ligar dispositivo e escolha-o de novo na lista do navegador: este dispositivo não tem número de série USB, pelo que o navegador só se lembra dele enquanto está ligado.`,
  },

  chooser: {
    title: 'Escolha um dispositivo',
    description: 'Há vários dispositivos MiniDisc ligados.',
    serial: (serial) => `n.º de série ${serial}`,
    lookIdentical:
      'Alguns dispositivos parecem iguais. Para ter a certeza, desligue o outro, cancele e volte a ligar.',
  },

  guidance: {
    reconnect: 'Desligue o dispositivo, volte a ligá-lo e tente novamente.',
    driverTitle: 'É necessário um controlador',
    driver:
      'O Windows precisa de um controlador USB para este dispositivo antes de o mdconnect o poder abrir. Instale-o uma vez e volte a ligar o dispositivo.',
    windowsSteps: 'Passos de configuração do Windows',
    permissionTitle: 'É necessária uma permissão',
    permission:
      'O seu utilizador não tem permissão para abrir este dispositivo. Instale a regra udev do mdconnect e volte a ligar o dispositivo.',
    linuxSteps: 'Passos de configuração do Linux',
    busyTitle: 'Dispositivo ocupado',
    busy: 'Feche outras aplicações que possam estar a utilizar o dispositivo e volte a ligá-lo.',
    notOpenedTitle: 'Não foi possível abrir o dispositivo',
    noDeviceTitle: 'Nenhum dispositivo encontrado',
    noDevice: 'Não foi encontrado nenhum dispositivo MiniDisc compatível.',
    checkCable: 'Verifique o cabo USB.',
    checkCableAndList: 'Verifique o cabo USB e escolha o dispositivo na lista do navegador.',
    checkMode: 'Confirme que o dispositivo está no modo NetMD ou Hi-MD.',
    noHiMdYet:
      'O mdconnect ainda não é compatível com o modo Hi-MD; mude o dispositivo para o modo NetMD, se o tiver.',
    cancelledTitle: 'Cancelado',
    cancelled: 'Não foi escolhido nenhum dispositivo.',
    unknownTitle: 'Ocorreu um problema',
  },

  blocked: {
    recording: 'Aguarde que a gravação termine.',
    identifying: 'Aguarde que a identificação termine.',
    saving: 'Aguarde que a alteração em curso termine.',
    changing: 'Aguarde que a alteração ou transferência em curso termine.',
    protectedEdit: 'O disco está protegido contra escrita. Deslize a patilha para o editar.',
  },

  disc: {
    region: 'Disco',
    untitled: 'Disco sem título',
    writeProtected: 'Protegido contra escrita',
    space: 'Espaço do disco',
    capacity: (used, free, total) => `${used} usados · ${free} livres · ${total} no total`,
    capacityText: (used, total) => `${used} usados de ${total}`,
    rename: 'Mudar o nome do disco',
    blank: 'Este disco está vazio.',
    refresh: 'Atualizar',
    retry: 'Tentar novamente',
    reading: 'A ler o disco…',
    noDiscTitle: 'Nenhum disco inserido',
    noDisc: 'Insira um MiniDisc e, em seguida, atualize.',
    inUseTitle: 'Dispositivo em utilização',
    inUse:
      'O mdconnect não conseguiu abrir o dispositivo. Se outra aplicação ou separador do navegador o estiver a utilizar, feche-o primeiro e tente novamente.',
    hiMdTitle: 'Não é possível ler este dispositivo',
    hiMd: 'O dispositivo está no modo Hi-MD. O mdconnect ainda não consegue ler discos no modo Hi-MD; mude o dispositivo para o modo NetMD, se o tiver, e tente novamente.',
    readFailedTitle: 'Não foi possível ler o disco',
    readFailed:
      'O dispositivo deixou de responder durante a leitura do disco. Verifique o disco e o cabo e tente novamente.',
  },

  tracks: {
    region: 'Faixas',
    listLabel: 'Lista de faixas',
    actionsLabel: 'Ações das faixas',
    actions: {
      rename: 'Mudar o nome',
      moveUp: 'Mover para cima',
      moveDown: 'Mover para baixo',
      group: 'Agrupar',
      delete: 'Eliminar',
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
    hint: 'Selecione faixas para as editar ou arraste uma faixa para a mover.',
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
      `Faixa ${String(position)} de ${String(total)}: «${title}»`,
    row: (track, title) => `Faixa ${String(track)}: ${title}`,
    select: (track) => `Selecionar a faixa ${String(track)}`,
    play: (track) => `Reproduzir a faixa ${String(track)}`,
    pause: (track) => `Colocar em pausa a faixa ${String(track)}, em reprodução`,
    resume: (track) => `Retomar a faixa ${String(track)}, em pausa`,
    renameGroup: 'Mudar o nome do grupo',
    ungroup: 'Desagrupar',
    first: 'Esta é a primeira faixa.',
    last: 'Esta é a última faixa.',
  },

  player: {
    label: 'Leitor',
    previous: 'Faixa anterior',
    play: 'Reproduzir',
    pause: 'Pausa',
    stop: 'Parar',
    next: 'Faixa seguinte',
    states: {
      ready: 'Parado',
      playing: 'A reproduzir',
      paused: 'Em pausa',
      fastForward: 'Avanço rápido',
      rewind: 'Recuo rápido',
      readingTOC: 'A ler o disco',
      noDisc: 'Sem disco',
      discBlank: 'Disco vazio',
      readyForTransfer: 'Pronto para transferir',
      unknown: 'Estado desconhecido',
    },
    noStatus: 'O dispositivo não comunica o seu estado',
    announcement: (state, track, title) => `${state}: faixa ${String(track)}, ${title}`,
    waitForRead: 'Aguarde que o disco seja lido.',
    notReadable: 'Não é possível ler o dispositivo, pelo que não pode reproduzir.',
    insertDisc: 'Insira um disco para o reproduzir.',
    refused: 'O dispositivo não aceitou o comando.',
    noAnswer: 'O dispositivo deixou de responder. Verifique o cabo e tente novamente.',
  },

  editing: {
    groupEmpty: 'Selecione as faixas que pretende agrupar.',
    groupNotConsecutive: 'Selecione faixas consecutivas para as agrupar.',
    groupAlready: 'Algumas das faixas selecionadas já estão num grupo.',
    saving: 'A guardar as alterações…',
    saved:
      'Guardado. O dispositivo escreve as alterações no disco quando para ou quando o disco é ejetado.',
    notSavedTitle: 'Alteração não guardada',
    refused:
      'O dispositivo recusou a alteração, pelo que não foi possível guardá-la. O disco é apresentado tal como o dispositivo o comunica.',
    unsupportedTitle:
      'O título tem caracteres que o disco não consegue guardar, pelo que nada foi guardado. Edite o título e tente novamente.',
    failed:
      'O dispositivo deixou de responder enquanto a alteração era guardada. O disco é apresentado tal como o dispositivo o comunica; verifique-o antes de tentar novamente.',
    noRoom:
      'Não há espaço no disco para estes títulos e grupos, pelo que nada foi alterado. Encurte alguns títulos e tente novamente.',
  },

  titles: {
    renameTrack: (track) => `Mudar o nome da faixa ${String(track)}`,
    groupTracks: (count) => `Agrupar ${tracks(count)}`,
    stores: 'O disco guarda letras sem acentos, números e katakana de meia largura.',
    storesFullWidth: 'Um título de largura total pode conter texto em japonês.',
    title: 'Título',
    fullWidth: 'Título de largura total (opcional)',
    savedAs: 'Guardado como «<stored></stored>».',
    left: (characters) =>
      plural(characters, {
        one: `Resta ${String(characters)} carácter no disco.`,
        other: `Restam ${String(characters)} caracteres no disco.`,
      }),
    fullWidthLeft: (characters) =>
      plural(characters, {
        one: `Resta ${String(characters)} carácter de largura total no disco.`,
        other: `Restam ${String(characters)} caracteres de largura total no disco.`,
      }),
    groupNeedsTitle: 'Um grupo precisa de um título.',
    doesNotFit: 'Este título não cabe no espaço que resta no disco. Encurte-o para o guardar.',
  },

  erase: {
    deleteTitle: (count) => `Eliminar ${tracks(count)}?`,
    deleteWarning: (count) =>
      plural(count, {
        one: `${String(count)} faixa será apagada do disco. Não é possível anular esta ação.`,
        other: `${String(count)} faixas serão apagadas do disco. Não é possível anular esta ação.`,
      }),
    deleteConfirm: (count) => `Eliminar ${tracks(count)}`,
    wipe: 'Apagar o disco inteiro',
    wipeTitle: (disc) => `Apagar tudo em «${disc}»?`,
    wipeWarning:
      'Todas as faixas e todos os títulos deste disco serão apagados. Não é possível anular esta ação.',
  },

  menu: {
    more: 'Mais',
    exportCsv: 'Exportar títulos para CSV',
    importCsv: 'Importar títulos de um CSV',
    about: 'Acerca de',
    exit: 'Sair',
    support: 'Ajuda e perguntas frequentes',
    source: 'Código-fonte no GitHub',
    donate: 'Fazer um donativo',
    noDiscRead: 'Não foi lido nenhum disco.',
    writeProtected: 'O disco está protegido contra escrita.',
  },

  import: {
    title: 'Importar títulos',
    from: (file) => `De «${file}». Nada é escrito até importar.`,
    counts: (file, disc) => `O ficheiro descreve ${tracks(file)}; o disco tem ${tracks(disc)}.`,
    ignored: (numbers) =>
      plural(numbers.length, {
        one: `A faixa ${list(numbers.map(String))} do ficheiro será ignorada.`,
        other: `As faixas ${list(numbers.map(String))} do ficheiro serão ignoradas.`,
      }),
    allMatch: 'Todas as faixas do ficheiro correspondem ao disco.',
    mismatches: 'Estas faixas não correspondem. Assinale as que devem receber título mesmo assim.',
    mismatch: (track, file, disc) =>
      `Faixa ${String(track)}: o ficheiro indica ${file}, o disco tem ${disc}.`,
    noDuration: 'sem duração',
    failedTitle: 'Ficheiro não importado',
    notATitleList: (file) =>
      `«${file}» não é uma lista de títulos que o mdconnect consiga ler: precisa das colunas do CSV do webminidisc.`,
    unreadable: (file) => `Não foi possível ler «${file}». Escolha o ficheiro novamente.`,
  },

  upload: {
    addTracks: 'Adicionar faixas',
    description:
      'Nada é escrito até transferir. As faixas novas ficam depois da última faixa do disco.',
    writeProtected:
      'O disco está protegido contra escrita. Deslize a patilha para adicionar faixas.',
    notAddedTitle: 'Ficheiros não adicionados',
    notAudio: (files) => `Não são de áudio, pelo que não foram adicionados: ${quoted(files)}.`,
    recordingMode: 'Modo de gravação',
    lpEncoder: 'Codificador LP',
    encoders: {
      'built-in': 'Integrado, sem ligação à Internet',
      online: 'O da Sony, online',
    },
    builtInHint:
      'O codificador integrado funciona sem ligação à Internet, mas a qualidade é inferior à do codificador da Sony.',
    onlineHint: (host) => `Os seus ficheiros de áudio são enviados para ${host} para codificação.`,
    titlesFrom: 'Usar como título',
    titleSources: {
      file: 'Nome do ficheiro',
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
    reading: 'A ler…',
    already: (mode) => `Já está em ${mode}`,
    willBeSkipped: (reason) => `Será ignorada: ${reason}`,
    skipped: (title, reason) => `«${title}» ignorada: ${reason}.`,
    skipReasons: {
      unreadable: 'não foi possível ler o ficheiro',
      'not-decodable': 'não foi possível descodificar o ficheiro',
      'not-supported': 'este tipo de ficheiro não pode ser transferido',
      'online-encoder-unavailable': 'o codificador online não está disponível',
      'encoder-failed': 'não foi possível codificar o ficheiro',
      empty: 'o ficheiro não tem áudio',
    },
    addMore: 'Adicionar mais ficheiros',
    timeNeeded: 'Tempo necessário no disco',
    time: (needed, free) => `${needed} necessários de ${free} livres`,
    inSpTime: (time) => `${time} (em tempo SP)`,
    titlesShortened: 'Alguns títulos não cabem no espaço do disco para títulos e serão encurtados.',
    needsTrack: 'Adicione pelo menos uma faixa que possa ser transferida.',
    readingFiles: 'A ler os ficheiros…',
    doesNotFit:
      'As faixas não cabem no tempo livre. Escolha um modo de longa duração ou remova faixas.',
    consentTitle: (host) => `Enviar os seus ficheiros para ${host}?`,
    consent: (host, count) =>
      `O codificador da Sony funciona em ${host}, um serviço mantido por entusiastas do MiniDisc. ${
        count === 1
          ? 'O seu ficheiro é enviado para lá, codificado e devolvido.'
          : `Os seus ${String(count)} ficheiros são enviados para lá, codificados e devolvidos.`
      } Nada mais sai do seu computador.`,
    sendAndUpload: 'Enviar e transferir',
    useBuiltIn: 'Usar o codificador integrado',
    upload: (count) => (count === 1 ? 'Transferir faixa' : `Transferir ${tracks(count)}`),
    uploading: 'A transferir',
    finishedTitle: 'Transferência concluída',
    cancel: 'Cancelar transferência',
    keepConnected: (progress) => `${progress}. Não desligue o cabo do dispositivo.`,
    converting: (percent) => `A converter ${percent}`,
    conversion: 'Conversão',
    writing: 'A escrever no disco',
    writingShare: (percent) => `A escrever no disco ${percent}`,
    stopping: 'Vai parar depois da faixa atual…',
    saved:
      'O dispositivo escreve as faixas novas no disco quando para ou quando o disco é ejetado.',
    uploaded: (count) =>
      plural(count, {
        one: `${String(count)} faixa transferida.`,
        other: `${String(count)} faixas transferidas.`,
      }),
    cancelledBefore: (title) => `Cancelado antes de «${title}».`,
    notUploaded: (titles) =>
      `Não transferidas, porque o dispositivo deixou de responder ou recusou a faixa: ${quoted(titles)}.`,
    unreachable: 'Nada foi transferido: não foi possível aceder ao dispositivo.',
    unexpected: 'A transferência parou inesperadamente. Atualize para ver o que chegou ao disco.',
  },

  recording: {
    selectTracks: 'Selecione faixas para as gravar.',
    title: (count) => (count === 1 ? 'Gravar faixa' : `Gravar ${tracks(count)}`),
    description:
      'O gravador reproduz cada faixa enquanto o mdconnect a grava, pelo que demora o mesmo tempo que as faixas.',
    stepConnect:
      'Ligue a saída de linha ou de auscultadores do gravador à entrada de áudio do computador.',
    stepChoose: 'Escolha essa entrada abaixo.',
    stepLevel:
      'Reproduza uma faixa no gravador e ajuste o volume e o ganho da entrada para que o nível fique abaixo do máximo.',
    longTrack:
      'Uma das faixas selecionadas tem mais de uma hora. Gravá-la exige várias centenas de megabytes de memória.',
    start: 'Iniciar gravação',
    input: 'Entrada de áudio',
    lookingForInputs: 'A procurar entradas…',
    noInput: 'Nenhuma entrada disponível',
    level: 'Nível de entrada',
    chooseFolder: 'Escolha uma pasta para as gravações',
    problemTitle: 'Não é possível utilizar a entrada',
    problems: {
      refused:
        'O mdconnect não consegue ouvir a entrada porque a captura de áudio foi recusada. Permita que o mdconnect utilize o microfone: no macOS, em Definições do Sistema → Privacidade e segurança → Microfone; no Windows, em Definições → Privacidade → Microfone (com «Permitir que as aplicações de ambiente de trabalho acedam ao microfone» ativado); ou, no navegador, nas definições do site.',
      stopped: 'A entrada parou. Verifique se ainda está ligada e escolha-a novamente.',
      processing:
        'Esta entrada continua a tratar o som (cancelamento de eco, supressão de ruído ou ganho automático), o que alteraria a música. Escolha uma entrada de linha ou uma interface de áudio USB.',
      missing:
        'Este computador não tem entrada de áudio. Ligue o gravador a uma entrada de linha ou de microfone, ou utilize uma interface de áudio USB.',
      'not-opened':
        'Não foi possível abrir a entrada. Feche outras aplicações que a possam estar a utilizar e tente novamente.',
      folder:
        'Não foi possível abrir a pasta das gravações. Tente novamente ou escolha outra pasta.',
    },
    recording: 'A gravar',
    finishedTitle: 'Gravação concluída',
    stoppedTitle: 'Gravação interrompida',
    cancel: 'Cancelar gravação',
    starting: 'A iniciar o gravador',
    keepPlaying: (progress) => `${progress}. Mantenha o gravador ligado e a reproduzir.`,
    recorded: (percent) => `Gravado ${percent}`,
    trackRecorded: 'Faixa gravada',
    stopping: 'A parar…',
    savedTo: (count, folder) =>
      plural(count, {
        one: `${String(count)} ficheiro guardado em «${folder}»`,
        other: `${String(count)} ficheiros guardados em «${folder}»`,
      }),
    downloads: (count) =>
      plural(count, {
        one: `${String(count)} transferência pedida ao navegador`,
        other: `${String(count)} transferências pedidas ao navegador`,
      }),
    ending: {
      done: (where) => `${where}.`,
      cancelled: (where) => `Gravação cancelada. ${where}.`,
      disconnected: (where) =>
        `Perdeu-se a ligação ao dispositivo. ${where}; a faixa em curso não foi guardada.`,
      'input-lost': (where) =>
        `A entrada de áudio parou, pelo que a gravação também parou. ${where}; a faixa em curso não foi guardada. Verifique o cabo ou a interface de áudio e grave o resto novamente.`,
      refused: (where) =>
        `O dispositivo recusou um comando de reprodução, pelo que a gravação parou. ${where}.`,
      failed: (where) =>
        `A gravação parou devido a um erro inesperado. ${where}; a faixa em curso não foi guardada. Verifique o dispositivo e grave o resto novamente.`,
      'save-failed': (where) =>
        `A gravação parou porque não foi possível guardar um ficheiro. ${where}. Verifique a pasta e o espaço livre e grave o resto novamente.`,
    },
    tooLoud: (files) =>
      `A entrada estava demasiado alta em ${files.join(', ')}. Baixe o volume do gravador ou o ganho da entrada e grave novamente.`,
  },

  identify: {
    selectTracks: 'Selecione faixas para as identificar.',
    title: (count) => (count === 1 ? 'Identificar faixa' : `Identificar ${tracks(count)}`),
    description:
      'Encontre a música de cada faixa, reveja os títulos novos e aplique os que quiser manter.',
    method: 'Como encontrar as músicas',
    searchByName: 'Procurar por nome',
    desktopOnly: 'O Shazam só funciona na aplicação para computador.',
    connect:
      'Ligue a saída de linha ou de auscultadores do gravador à entrada de áudio do computador e escolha-a abaixo. O gravador reproduz cada faixa desde o início enquanto o mdconnect escuta.',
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
    consentTitle: (service) => `Enviar dados para o ${service}?`,
    consent: {
      shazam:
        'O mdconnect envia ao Shazam uma assinatura de cada excerto de 12 segundos que escuta, criada neste computador, e a respetiva duração. Este serviço do Shazam não é oficial: pode deixar de responder a qualquer momento. Não é enviado áudio.',
      acoustid:
        'O mdconnect envia ao AcoustID (acoustid.org) uma impressão digital do áudio que escuta, criada neste computador, e a duração de cada faixa. Não é enviado áudio.',
      musicbrainz:
        'O mdconnect envia ao MusicBrainz (musicbrainz.org) o texto de pesquisa que escrever e nada mais. Não é enviado áudio.',
    },
    agree: 'Aceitar e continuar',
    decline: 'Não enviar',
    tableCaption: 'As faixas e os seus títulos novos',
    apply: 'Aplicar',
    currentTitle: 'Título atual',
    newTitle: 'Título novo',
    applyTo: (track) => `Aplicar um título novo à faixa ${String(track)}`,
    newTitleFor: (track) => `Título novo da faixa ${String(track)}`,
    savedAs: (title) => `Guardado como «${title}»`,
    savedAsBoth: (title, fullWidth) => `Guardado como «${title}» e «${fullWidth}»`,
    notFound: 'Não reconhecida',
    tooShort: 'Demasiado curta para identificar',
    unreachable: 'Não foi possível aceder ao serviço',
    searchTextFor: (track) => `Texto de pesquisa da faixa ${String(track)}`,
    needsSearchText: 'Escreva um título ou artista para procurar.',
    search: 'Procurar',
    searching: 'A procurar…',
    searchFailed: 'Não foi possível aceder ao serviço.',
    noResults: 'Nenhuma gravação encontrada.',
    resultsFor: (track) => `Resultados da faixa ${String(track)}`,
    starting: 'A iniciar…',
    listening: (progress) => `${progress} — a escutar`,
    asking: (progress, service) => `${progress} — a consultar ${service}`,
    stopping: 'A parar…',
    finished: (found, total) =>
      `A escuta terminou. Músicas encontradas: ${String(found)} de ${String(total)}.`,
    stoppedTitle: 'Identificação interrompida',
    notApplied: 'Os títulos novos não foram aplicados.',
    ending: {
      cancelled: 'Identificação cancelada. Os resultados encontrados até agora são mantidos.',
      disconnected: 'Perdeu-se a ligação ao dispositivo, pelo que a identificação parou.',
      'input-lost':
        'A entrada de áudio parou, pelo que a identificação também parou. Verifique o cabo ou a interface de áudio e tente o resto novamente.',
      refused: 'O dispositivo recusou um comando de reprodução, pelo que a identificação parou.',
      failed:
        'A identificação parou devido a um erro inesperado. Os resultados encontrados até agora são mantidos.',
    },
    listen: 'Identificar por escuta',
    listenRemaining: (count) =>
      plural(count, {
        one: `Identificar ${String(count)} restante por escuta`,
        other: `Identificar ${String(count)} restantes por escuta`,
      }),
    applyTitles: 'Aplicar títulos novos',
    nothingTicked: 'Assinale uma faixa que tenha um título novo.',
    notStorable: (track) =>
      `O título novo da faixa ${String(track)} não tem nenhum carácter que o disco consiga guardar.`,
    alreadyApplied: 'O disco já tem estes títulos.',
    doesNotFit: 'Os títulos novos não cabem no espaço do disco para títulos.',
  },

  settings: {
    description: 'As alterações aplicam-se de imediato e são memorizadas neste dispositivo.',
    sections: {
      language: 'Idioma (Language)',
      appearance: 'Aspeto',
      titles: 'Títulos',
      uploads: 'Transferências',
      recognition: 'Reconhecimento de músicas',
    },
    language: {
      label: 'Idioma da aplicação',
      system: (language) => `Igual ao do sistema (${language})`,
      loadFailed: (language) =>
        `Não foi possível carregar ${language}, pelo que o idioma não mudou. Verifique a ligação e tente novamente, ou recarregue a aplicação.`,
      unreviewed:
        'Esta tradução é automática e ainda não foi revista por nenhum falante. <link>Sugerir uma correção</link>.',
    },
    fullWidthHint:
      'Mostra os campos de título de largura total (japonês) ao mudar nomes e ao adicionar faixas. Os títulos de largura total que já estão num disco são mantidos em ambos os casos.',
    uploadsHint: 'A janela Adicionar faixas começa com estas opções.',
    modeHint: 'Os gravadores que não gravam em SP mono usam SP.',
    onlineEncoder: 'Codificador online',
    encoderAgreed: (host) => `Aceitou enviar áudio para ${host} para a codificação LP.`,
    encoderNotAgreed: (host) =>
      `Não aceitou enviar áudio para ${host}. A janela Adicionar faixas pergunta antes do primeiro envio de ficheiros.`,
    withdraw: 'Retirar consentimento',
    withdrawFrom: (service) => `Retirar o consentimento para o ${service}`,
    recognitionHint:
      'Identificar pergunta antes de enviar dados pela primeira vez a cada um destes serviços.',
    recognitionAgreed: {
      shazam: 'Shazam: aceitou enviar assinaturas do que o mdconnect escuta.',
      acoustid: 'AcoustID: aceitou enviar impressões digitais do que o mdconnect escuta.',
      musicbrainz: 'MusicBrainz: aceitou enviar o texto que procura.',
    },
    recognitionNotAgreed: {
      shazam:
        'Shazam: não deu consentimento. Identificar pergunta antes da primeira utilização do Shazam.',
      acoustid:
        'AcoustID: não deu consentimento. Identificar pergunta antes da primeira utilização do AcoustID.',
      musicbrainz:
        'MusicBrainz: não deu consentimento. Identificar pergunta antes da primeira pesquisa.',
    },
    notSaved:
      'Este navegador não deixou o mdconnect guardar a alteração, pelo que só dura até a aplicação ser recarregada ou fechada. Para retirar definitivamente o consentimento para o codificador online, apague os dados guardados deste site antes de recarregar.',
    recognitionNotSaved:
      'Este navegador não deixou o mdconnect guardar a alteração no reconhecimento de músicas, pelo que só dura até a aplicação ser recarregada ou fechada. Para retirar definitivamente o consentimento para um serviço de reconhecimento, apague os dados guardados deste site antes de recarregar.',
  },

  appearance: {
    theme: 'Tema',
    transparency: 'Transparência',
    system: 'Sistema',
    themeSystemHint: 'Segue o modo claro ou escuro do sistema.',
    light: 'Claro',
    dark: 'Escuro',
    transparencySystemHint: 'Segue a definição de reduzir a transparência do sistema.',
    reduced: 'Reduzida',
    reducedHint: 'Painéis opacos, sem desfocagem.',
    glass: 'Vidro',
    glassHint: 'Painéis de vidro translúcidos.',
  },
};
