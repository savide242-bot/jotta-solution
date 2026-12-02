export const COMPANY_INFO = {
  name: "Jotta Solution Lda",
  shortName: "Jotta Solution",
  slogan: "Construindo sonhos, com qualidade e confiança.",
  area: "Arquitetura, construção civil e soluções técnicas",
  location: "Moçambique",
  address: "Av. Samora Machel, Q. 101, Nº 20 · Tsalala, Matola",
  phone: "848866254",
  phoneDisplay: "+258 84 886 6254",
  whatsappNumber: "258848866254",
  email: "jottasolution3@gmail.com",
  workingHours: "Atendimento 24 Horas",
  socials: {
    facebook: "",
    instagram: "",
  }
};

/**
 * 5 Ramos Principais com copywriting persuasivo e público-alvo explícito.
 */
export const SERVICE_BRANCHES = [
  {
    id: "arquitetura-e-projetos",
    number: "01",
    name: "Arquitetura e Projetos",
    tagline: "Planeie antes de gastar — evite erros caros e obras fora de medida.",
    summary:
      "Desenvolvemos plantas arquitetónicas mobiladas (térreas e duplex de 2 pisos), alçados completos e projetos técnicos prontos para construir com previsibilidade e aproveitamento máximo do terreno.",
    persuasiveCopy:
      "Construir sem uma planta rigorosa custa caro: gera divisões apertadas, pouca luz natural e desperdício de cimento, blocos e ferro. Com os nossos projetos cotados à escala 1:100, visualiza exatamente como ficará a sua moradia ou espaço comercial antes de abrir a primeira vala.",
    idealFor:
      "Ideal para famílias que vão construir moradia térrea ou duplex de raiz, investidores imobiliários, ampliações residenciais e espaços comerciais em todo Moçambique.",
    items: [
      "Desenho de plantas arquitetónicas mobiladas (Rés-do-chão, 1.º Piso e moradias térreas)",
      "Alçados principais, posteriores, laterais e cortes técnicos à escala 1:100",
      "Elaboração e execução integral de projetos residenciais e comerciais"
    ],
    icon: "Compass",
    hasRealPhotos: true,
    coverImage: "/images/planta-duplex-alcado-principal.jpg",
    gallery: [
      {
        src: "/images/planta-duplex-rc-mobilado.jpg",
        title: "Moradia Duplex — Planta Mobilada R/C (Escala 1:100)",
        caption: "Rés-do-chão completo com garagem para 2 viaturas, cozinha com varanda de serviços, sala de jantar, sala de estar e suite com closet."
      },
      {
        src: "/images/planta-duplex-piso1-mobilado.jpg",
        title: "Moradia Duplex — Planta Mobilada Piso 1 (Escala 1:100)",
        caption: "Piso superior distribuído com suite master e closet, dois quartos amplos, casa de banho comum, sala íntima e três varandas."
      },
      {
        src: "/images/planta-duplex-alcado-principal.jpg",
        title: "Moradia Duplex — Alçado Principal (Escala 1:100)",
        caption: "Elevação frontal completa da moradia de 2 pisos com garagem dupla e varanda superior contínua."
      },
      {
        src: "/images/planta-baixa-tipo4.jpg",
        title: "Residência Tipo 4 — Planta Cotada (12,00m x 12,00m)",
        caption: "Planta arquitetónica térrea com 4 quartos (1 suite), 3 casas de banho, cozinha, lavandaria, sala de jantar e sala de estar."
      },
      {
        src: "/images/planta-alcados-tipo4.jpg",
        title: "Residência Tipo 4 — Alçados Completos",
        caption: "Alçados Sul, Norte, Oeste e Este à escala 1:100 com cotas de altura, beiral e cumeeira."
      }
    ],
    works: [
      {
        projectId: "projeto-moradia-duplex-2pisos",
        title: "Projeto Arquitetónico: Moradia Duplex (R/C + 1.º Piso)",
        description:
          "Desenvolvimento completo de moradia moderna de dois pisos à escala 1:100, incluindo plantas mobiladas do rés-do-chão (garagem dupla, suite e área social), piso superior (3 quartos, sala e varandas) e alçado principal.",
        photos: [
          {
            src: "/images/planta-duplex-alcado-principal.jpg",
            label: "Alçado Principal — Moradia de 2 pisos com garagem dupla"
          },
          {
            src: "/images/planta-duplex-rc-mobilado.jpg",
            label: "Planta Mobilada R/C — Garagem 2 carros, cozinha, salas e suite"
          },
          {
            src: "/images/planta-duplex-piso1-mobilado.jpg",
            label: "Piso 1 Mobilado — Suite com closet, 2 quartos e 3 varandas"
          }
        ]
      },
      {
        projectId: "projeto-arquitetonico-residencia-tipo4",
        title: "Projeto de Arquitetura: Residência Tipo 4 (Escala 1:100)",
        description:
          "Planta baixa cotada de 12,00m x 12,00m e elevações completas dos quatro alçados.",
        photos: [
          {
            src: "/images/planta-baixa-tipo4.jpg",
            label: "Prancha 01 — Planta Baixa Cotada (12x12m)"
          },
          {
            src: "/images/planta-alcados-tipo4.jpg",
            label: "Prancha 02 — Alçados Frontal, Posterior e Laterais"
          }
        ]
      }
    ],
    category: "Projetos e desenho de plantas"
  },
  {
    id: "construcao-civil",
    number: "02",
    name: "Construção Civil e Acabamentos",
    tagline: "Da escavação do terreno à entrega de espaços sólidos e bem acabados.",
    summary:
      "Executamos obras residenciais, edifícios de escritórios, pinturas decorativas e comunicação visual de fachadas com equipa uniformizada e controlo rigoroso no estaleiro.",
    persuasiveCopy:
      "Uma obra de confiança começa com alicerces bem esquadrados, ferro armado corretamente e betão sem falhas — e termina com pinturas duráveis contra o sol e a humidade. Entregamos qualidade estrutural para que nunca tenha dores de cabeça depois de se mudar.",
    idealFor:
      "Ideal para famílias a construir casa própria em todo Moçambique, empresas a erguer ou renovar escritórios, lojas que precisam de fachadas atrativas e condomínios.",
    items: [
      "Construção civil de raiz (fundações, alicerces, lajes e alvenaria)",
      "Edifícios de escritórios e espaços corporativos",
      "Pintura residencial, impermeabilização e pintura decorativa",
      "Desenho e pintura de letras em fachadas, muros e armazéns"
    ],
    icon: "HardHat",
    hasRealPhotos: true,
    coverImage: "/images/obra-fase-3-pavimento-laje.jpg",
    gallery: [
      {
        src: "/images/obra-fase-1-alicerces.jpg",
        title: "Etapa 01 — Escavação e Alicerces",
        caption: "Escavação de valas, esquadria e assentamento das primeiras fiadas de alicerce."
      },
      {
        src: "/images/obra-fase-2-betonagem.jpg",
        title: "Etapa 02 — Betonagem Estrutural",
        caption: "Equipa uniformizada da Jotta Solution na preparação e betonagem estrutural."
      },
      {
        src: "/images/obra-fase-3-pavimento-laje.jpg",
        title: "Etapa 03 — Laje e Pavimento Concluído",
        caption: "Laje de pavimento nivelada com passagens de tubagem técnica embutidas."
      }
    ],
    works: [
      {
        projectId: "obra-construcao-civil-matola",
        title: "Obra Civil — Da Fundação à Laje Estrutural",
        description:
          "Evolução sequencial no terreno: abertura de valas e alicerces, betonagem com equipa uniformizada e laje concluída.",
        photos: [
          {
            src: "/images/obra-fase-1-alicerces.jpg",
            label: "Fase 1 — Escavação e assentamento dos alicerces"
          },
          {
            src: "/images/obra-fase-2-betonagem.jpg",
            label: "Fase 2 — Betonagem estrutural com equipa fardada"
          },
          {
            src: "/images/obra-fase-3-pavimento-laje.jpg",
            label: "Fase 3 — Pavimento nivelado com tubagens embutidas"
          }
        ]
      }
    ],
    category: "Construção civil"
  },
  {
    id: "engenharia-e-eletricidade",
    number: "03",
    name: "Engenharia e Eletricidade",
    tagline: "Energia fiável, quadros seguros e iluminação comercial que ajuda a vender.",
    summary:
      "Projetamos, montamos e mantemos infraestruturas elétricas residenciais, comerciais, industriais, iluminação LED encastrada em tecto falso e postos de transformação.",
    persuasiveCopy:
      "Numa loja, a iluminação certa valoriza os produtos e atrai clientes; numa casa ou fábrica, uma rede elétrica bem dimensionada evita quebras de corrente, avarias em equipamentos caros e riscos de curto-circuito. Entregamos segurança elétrica e eficiência energética.",
    idealFor:
      "Ideal para lojas de retalho e showrooms, escritórios empresariais, moradias novas, armazéns, fábricas e empreendimentos que exigem postos de transformação e manutenção elétrica.",
    items: [
      "Instalações elétricas residenciais",
      "Instalações elétricas comerciais e empresariais (incluindo iluminação LED em tecto falso)",
      "Instalações elétricas industriais e quadros de potência",
      "Postos de transformação",
      "Manutenção elétrica preventiva e corretiva"
    ],
    icon: "Zap",
    hasRealPhotos: true,
    coverImage: "/images/eletrica-loja-led-1.jpg",
    gallery: [
      {
        src: "/images/eletrica-loja-led-1.jpg",
        title: "Iluminação LED numa loja de electrodomésticos",
        caption: "Abertura do tecto falso e instalação de focos LED encastrados em toda a área de exposição da loja."
      },
      {
        src: "/images/eletrica-loja-led-2.jpg",
        title: "Iluminação LED numa loja de electrodomésticos",
        caption: "Distribuição uniforme de luminárias LED valorizando a zona de TVs, electrodomésticos e atendimento."
      }
    ],
    works: [
      {
        projectId: "iluminacao-led-loja-electrodomesticos",
        title: "Iluminação LED numa loja de electrodomésticos",
        description:
          "Abertura do tecto falso e instalação de focos LED encastrados em toda a área de exposição da loja.",
        photos: [
          {
            src: "/images/eletrica-loja-led-1.jpg",
            label: "Vista geral — Focos LED encastrados no tecto falso da loja"
          },
          {
            src: "/images/eletrica-loja-led-2.jpg",
            label: "Área de exposição — Iluminação uniforme sobre equipamentos"
          }
        ]
      }
    ],
    category: "Instalações elétricas"
  },
  {
    id: "seguranca-eletronica",
    number: "04",
    name: "Segurança Eletrónica, Controlo de Acesso e Conectividade",
    tagline: "Proteja o seu património, controle quem entra e tenha internet estável.",
    summary:
      "Implementamos sistemas de videovigilância (CFTV), controlo de acessos com ZKTeco, portões automáticos a controlo remoto, cercas elétricas, alarmes de emergência e Starlink.",
    persuasiveCopy:
      "Não deixe o seu espaço vulnerável a acessos não autorizados, furtos ou falhas de comunicação. Seja para controlar a entrada de sócios num ginásio, proteger colaboradores num escritório na Costa do Sol, vigiar alunos num colégio pelo telemóvel ou abrir o portão da sua casa sem sair do carro, entregamos tecnologia nivelada com rigor.",
    idealFor:
      "Ideal para ginásios (controlo de entrada e mensalidades), escritórios corporativos, colégios e escolas, clínicas, lojas, condomínios e residências que buscam portão automático e internet Starlink.",
    items: [
      "Controlo de acesso profissional (ZKTeco inBio460, cartões, códigos, fechaduras eletromagnéticas e botões de emergência)",
      "Instalação de CFTV (câmaras bullet exteriores, dome interiores e visualização no telemóvel)",
      "Montagem e configuração de portões automáticos a controlo remoto",
      "Montagem e configuração de Starlink e redes de conectividade",
      "Vedação elétrica (cerca elétrica) e sistemas de segurança de emergência"
    ],
    icon: "Camera",
    hasRealPhotos: true,
    coverImage: "/images/beth-mateque-cftv-4-bullet.jpg",
    gallery: [
      {
        src: "/images/beth-mateque-cftv-1-escadote.jpg",
        title: "Colégio Beth Mateque — Montagem em altura",
        caption: "Equipa da Jotta Solution na passagem de cabos e fixação das câmaras exteriores no Colégio Beth Mateque."
      },
      {
        src: "/images/beth-mateque-cftv-4-bullet.jpg",
        title: "Colégio Beth Mateque — Câmara Bullet exterior",
        caption: "Fixação de câmara bullet sob cobertura metálica para vigilância do perímetro do colégio."
      },
      {
        src: "/images/beth-mateque-cftv-2-dome.jpg",
        title: "Colégio Beth Mateque — Câmara Dome e caixa estanque",
        caption: "Câmara dome instalada com caixa de derivação estanque e tubo corrugado de proteção."
      },
      {
        src: "/images/beth-mateque-cftv-5-interior.jpg",
        title: "Colégio Beth Mateque — Câmara Dome interior",
        caption: "Instalação interior acima da porta com cablagem organizada em tubo corrugado e caixa estanque."
      },
      {
        src: "/images/beth-mateque-cftv-3-equipa.jpg",
        title: "Colégio Beth Mateque — Preparação em campo",
        caption: "Conferência de equipamentos e tubo corrugado pela equipa técnica uniformizada."
      },
      {
        src: "/images/portao-automatico-residencia-1.jpg",
        title: "Portão Automático a Controlo Remoto — Nivelamento e Soldadura",
        caption: "Técnico da Jotta Solution nivelando e soldando a base do motor elétrico de correr no portão residencial."
      },
      {
        src: "/images/portao-automatico-residencia-2.jpg",
        title: "Portão Automático a Controlo Remoto — Fixação da Cremalheira",
        caption: "Instalação e alinhamento preciso do motor e cremalheira para abertura suave e segura por controlo remoto."
      },
      {
        src: "/images/zkteco-controlo-acesso-costa-do-sol.jpg",
        title: "Controlo de Acesso ZKTeco inBio460 — Costa do Sol (Marés)",
        caption: "Instalação de fechadura eletromagnética, leitor e controlo de acesso para portas de escritório com central ZKTeco inBio460."
      },
      {
        src: "/images/vedacao-eletrica-cerca-perimetral.jpg",
        title: "Vedação Elétrica (Cerca Elétrica Perimetral)",
        caption: "Tensionamento de fios em aço inoxidável, molas e isoladores reforçados para proteção perimetral."
      },
      {
        src: "/images/cftv-montagem-camaras-sirene.jpg",
        title: "Escolinha — Câmaras e altifalante/sirene",
        caption: "Montagem combinada de câmaras exteriores e aviso sonoro de emergência no topo do edifício."
      },
      {
        src: "/images/cftv-central-monitoramento-dahua.jpg",
        title: "Central de Monitorização — 8 Canais Ativos",
        caption: "Sistema configurado em funcionamento contínuo com visualização simultânea em ecrã."
      }
    ],
    works: [
      {
        projectId: "cftv-colegio-beth-mateque",
        title: "Instalação do sistema de Videovigilância no Colégio Beth Mateque",
        description:
          "Instalação de câmaras bullet no exterior e dome no interior, altifalantes de aviso, cablagem de rede e passagem de cabo em tubo corrugado pelas fachadas, pilares e portão do colégio. No fim, cada câmara foi testada com a visualização da imagem no telemóvel.",
        photos: [
          {
            src: "/images/beth-mateque-cftv-1-escadote.jpg",
            label: "Equipa no escadote passando cablagem pelas fachadas"
          },
          {
            src: "/images/beth-mateque-cftv-4-bullet.jpg",
            label: "Câmara bullet instalada no exterior sob cobertura"
          },
          {
            src: "/images/beth-mateque-cftv-2-dome.jpg",
            label: "Câmara dome com caixa estanque e tubo corrugado"
          },
          {
            src: "/images/beth-mateque-cftv-5-interior.jpg",
            label: "Câmara dome interior com cablagem protegida"
          },
          {
            src: "/images/beth-mateque-cftv-3-equipa.jpg",
            label: "Equipa em campo preparando equipamentos e tubagem"
          }
        ]
      },
      {
        projectId: "portao-automatico-residencia",
        title: "Montagem e Configuração de Portão a Controlo Remoto numa Residência",
        description:
          "Instalação completa de automatismo para portão residencial de correr: fixação, nivelamento a laser/bolha e soldadura do motor e cremalheira, programação dos comandos remotos e testes de segurança de abertura e fecho.",
        photos: [
          {
            src: "/images/portao-automatico-residencia-1.jpg",
            label: "Nivelamento e soldadura da base e suporte do motor no portão"
          },
          {
            src: "/images/portao-automatico-residencia-2.jpg",
            label: "Alinhamento final do motor automático e barra cremalheira"
          }
        ]
      },
      {
        projectId: "controlo-acesso-zkteco-costa-do-sol",
        title: "Controlo de acesso com ZKTeco inBio460 na Costa do Sol (Marés)",
        description:
          "Sistema de controlo de acesso para várias portas de um escritório, gerido por uma central ZKTeco inBio460: leitores de cartão, teclados com código, fechaduras electromagnéticas, botões de saída com e sem contacto e botões verdes de emergência para abrir as portas em caso de incêndio. Cada equipamento foi instalado e nivelado com rigor. Ideal para ginásios, escritórios corporativos, clínicas, escolas, condomínios e empresas que precisam controlar entradas com segurança.",
        photos: [
          {
            src: "/images/zkteco-controlo-acesso-costa-do-sol.jpg",
            label: "Porta com fechadura eletromagnética e leitor ZKTeco — Costa do Sol (Marés)"
          }
        ]
      },
      {
        projectId: "vedacao-eletrica-perimetral",
        title: "Vedação Elétrica (Cerca Elétrica Perimetral)",
        description:
          "Montagem e tensionamento de cerca elétrica com fios de aço inoxidável, isoladores de alta resistência, molas de compensação e alarme perimetral para residências, escolas e empresas.",
        photos: [
          {
            src: "/images/vedacao-eletrica-cerca-perimetral.jpg",
            label: "Tensionamento de fios, molas e isoladores na vedação elétrica"
          }
        ]
      },
      {
        projectId: "cftv-seguranca-escolinha",
        title: "Sistema de Videovigilância (CFTV) e Alarme em Escolinha",
        description:
          "Montagem de câmaras de vigilância, sirene de alarme perimetral e central de monitorização com 8 canais em tempo real.",
        photos: [
          {
            src: "/images/cftv-montagem-camaras-sirene.jpg",
            label: "Câmaras e sirene/altifalante instalados no vértice"
          },
          {
            src: "/images/cftv-central-monitoramento-dahua.jpg",
            label: "Monitor central com 8 canais em funcionamento"
          }
        ]
      }
    ],
    category: "Outros trabalhos técnicos"
  },
  {
    id: "canalizacao-e-refrigeracao",
    number: "05",
    name: "Canalização e Refrigeração",
    tagline: "Redes hidráulicas sem fugas ocultas e climatização silenciosa e económica.",
    summary:
      "Executamos redes de água potável, esgotos e montagem sanitária, além de instalação e manutenção técnica de aparelhos de ar condicionado residenciais e comerciais.",
    persuasiveCopy:
      "Fugas escondidas dentro das paredes estragam a pintura e disparam a conta de água; já um ar condicionado mal montado consome energia a mais e goteja dentro da sala. Garantimos tubagens testadas à pressão e climatização montada com vácuo e isolamento corretos.",
    idealFor:
      "Ideal para residências novas, reabilitação de casas de banho e cozinhas, restaurantes, clínicas, escritórios e espaços comerciais que exigem conforto térmico.",
    items: [
      "Canalização de água potável (redes em PPR e sistemas de pressão)",
      "Redes de esgotos, drenagem e montagem de louças sanitárias",
      "Instalação, higienização e manutenção de ar condicionado (Refrigeração)"
    ],
    icon: "Droplets",
    hasRealPhotos: false,
    coverImage: null,
    gallery: [],
    works: [],
    category: "Canalização e Refrigeração"
  }
];

export const SPECIALIZED_SERVICES = [
  { ...SERVICE_BRANCHES[0], id: "desenho-de-plantas", name: "Desenho de Plantas" },
  { ...SERVICE_BRANCHES[1], id: "construcao-civil", name: "Construção Civil" },
  { ...SERVICE_BRANCHES[1], id: "pintura-residencial", name: "Pintura Residencial e Decorativa", hasRealPhotos: false, coverImage: null, gallery: [], works: [] },
  { ...SERVICE_BRANCHES[4], id: "canalizacao", name: "Canalização" },
  { ...SERVICE_BRANCHES[4], id: "refrigeracao", name: "Refrigeração" },
  { ...SERVICE_BRANCHES[1], id: "desenho-e-pintura-de-letras", name: "Desenho e Pintura de Letras", hasRealPhotos: false, coverImage: null, gallery: [], works: [] }
];

export const OTHER_SERVICES = [
  { ...SERVICE_BRANCHES[2], id: "instalacoes-eletricas-comerciais", name: "Instalações Elétricas Comerciais" },
  { ...SERVICE_BRANCHES[2], id: "instalacoes-eletricas-industriais", name: "Instalações Elétricas Industriais" },
  { ...SERVICE_BRANCHES[2], id: "postos-de-transformacao", name: "Postos de Transformação" },
  { ...SERVICE_BRANCHES[3], id: "instalacao-de-cftv", name: "Instalação de CFTV (Câmaras)" },
  { ...SERVICE_BRANCHES[3], id: "controlo-de-acesso", name: "Controlo de Acesso (ZKTeco)" },
  { ...SERVICE_BRANCHES[3], id: "sistemas-de-seguranca-de-emergencia", name: "Sistemas de Segurança de Emergência" },
  { ...SERVICE_BRANCHES[3], id: "vedacao-eletrica", name: "Vedação Elétrica (Cerca Elétrica)" },
  { ...SERVICE_BRANCHES[3], id: "portoes-controlo-remoto", name: "Portões a Controlo Remoto" },
  { ...SERVICE_BRANCHES[3], id: "starlink-conectividade", name: "Montagem e Configuração de Starlink" },
  { ...SERVICE_BRANCHES[0], id: "elaboracao-e-execucao-de-projetos", name: "Elaboração e Execução de Projetos" },
  { ...SERVICE_BRANCHES[1], id: "edificios-de-escritorios", name: "Edifícios de Escritórios" }
];

export const INITIAL_PROJECTS = [
  {
    id: "cftv-colegio-beth-mateque",
    title: "Instalação do sistema de Videovigilância no Colégio Beth Mateque",
    category: "Segurança Eletrónica",
    location: "Moçambique",
    clientType: "Instituição de Ensino",
    description:
      "Instalação de câmaras bullet no exterior e dome no interior, altifalantes de aviso, cablagem de rede e passagem de cabo em tubo corrugado pelas fachadas, pilares e portão do colégio. No fim, cada câmara foi testada com a visualização da imagem no telemóvel.",
    coverImage: "/images/beth-mateque-cftv-4-bullet.jpg",
    gallery: [
      "/images/beth-mateque-cftv-1-escadote.jpg",
      "/images/beth-mateque-cftv-4-bullet.jpg",
      "/images/beth-mateque-cftv-2-dome.jpg",
      "/images/beth-mateque-cftv-5-interior.jpg",
      "/images/beth-mateque-cftv-3-equipa.jpg"
    ],
    stages: [
      {
        stage: "Etapa 01 — Preparação em Campo",
        title: "Conferência de Câmaras e Tubagem Corrugada",
        image: "/images/beth-mateque-cftv-3-equipa.jpg",
        desc: "Preparação das câmaras e dos rolos de tubo corrugado para proteger toda a cablagem ao longo das fachadas, pilares e portão do colégio."
      },
      {
        stage: "Etapa 02 — Cablagem e Fachadas",
        title: "Passagem de Cabos em Altura pela Equipa Jotta Solution",
        image: "/images/beth-mateque-cftv-1-escadote.jpg",
        desc: "Operacionais uniformizados realizando a fixação da infraestrutura de cabos de rede ao longo dos corredores externos."
      },
      {
        stage: "Etapa 03 — Perímetro Exterior",
        title: "Montagem de Câmaras Bullet Exteriores",
        image: "/images/beth-mateque-cftv-4-bullet.jpg",
        desc: "Instalação de câmaras bullet protegidas sob a cobertura metálica para monitorização de entradas, pátio e zonas de circulação."
      },
      {
        stage: "Etapa 04 — Caixas Estanques & Dome",
        title: "Instalação de Câmaras Dome e Proteção Estanque",
        image: "/images/beth-mateque-cftv-2-dome.jpg",
        desc: "Fixação precisa com caixas de derivação estanques e abraçadeiras em tubo corrugado garantindo resistência à chuva e sol."
      },
      {
        stage: "Etapa 05 — Zonas Interiores",
        title: "Câmaras Dome Interiores e Teste no Telemóvel",
        image: "/images/beth-mateque-cftv-5-interior.jpg",
        desc: "Acabamento limpo nos acessos interiores e validação final de todas as câmaras com visualização em tempo real no telemóvel."
      }
    ]
  },
  {
    id: "portao-automatico-residencia",
    title: "Montagem e Configuração de Portão a Controlo Remoto numa Residência",
    category: "Segurança Eletrónica",
    location: "Moçambique",
    clientType: "Residencial / Automação",
    description:
      "Instalação de motor automatizado para portão residencial de correr com nivelamento preciso, soldadura da base e cremalheira, programação dos controlos remotos e testes completos de abertura segura.",
    coverImage: "/images/portao-automatico-residencia-1.jpg",
    gallery: [
      "/images/portao-automatico-residencia-1.jpg",
      "/images/portao-automatico-residencia-2.jpg"
    ],
    stages: [
      {
        stage: "Etapa 01 — Nivelamento & Base",
        title: "Fixação, Nivelamento e Soldadura do Suporte do Motor",
        image: "/images/portao-automatico-residencia-1.jpg",
        desc: "Posicionamento rigoroso com nível de bolha, ancoragem e soldadura do motor automatizado junto à folha do portão."
      },
      {
        stage: "Etapa 02 — Cremalheira & Programação",
        title: "Alinhamento da Cremalheira e Configuração dos Comandos",
        image: "/images/portao-automatico-residencia-2.jpg",
        desc: "Soldadura e alinhamento fino da barra cremalheira com programação dos comandos remotos para entrada rápida e segura em casa."
      }
    ]
  },
  {
    id: "controlo-acesso-zkteco-costa-do-sol",
    title: "Controlo de acesso com ZKTeco inBio460 na Costa do Sol (Marés)",
    category: "Segurança Eletrónica",
    location: "Costa do Sol (Marés), Maputo",
    clientType: "Escritório / Corporativo",
    description:
      "Sistema de controlo de acesso para várias portas de um escritório, gerido por uma central ZKTeco inBio460: leitores de cartão, teclados com código, fechaduras electromagnéticas, botões de saída com e sem contacto e botões verdes de emergência para abrir as portas em caso de incêndio. Cada equipamento foi instalado e nivelado com rigor. Ideal para ginásios, escritórios corporativos, clínicas, escolas, condomínios e empresas que precisam controlar entradas com segurança.",
    coverImage: "/images/zkteco-controlo-acesso-costa-do-sol.jpg",
    gallery: [
      "/images/zkteco-controlo-acesso-costa-do-sol.jpg"
    ],
    stages: [
      {
        stage: "Instalação & Nivelamento",
        title: "Fechadura Eletromagnética e Controlo de Acesso ZKTeco inBio460",
        image: "/images/zkteco-controlo-acesso-costa-do-sol.jpg",
        desc: "Montagem e afinação rigorosa da fechadura eletromagnética na porta e leitor de acesso com cablagem oculta e teste de abertura/emergência."
      }
    ]
  },
  {
    id: "vedacao-eletrica-perimetral",
    title: "Vedação Elétrica (Cerca Elétrica Perimetral)",
    category: "Segurança Eletrónica",
    location: "Moçambique",
    clientType: "Proteção Perimetral",
    description:
      "Instalação completa de vedação elétrica perimetral com hastes reforçadas, fios em aço inoxidável tensionados por molas e isoladores de alta durabilidade, garantindo dissuasão ativa contra intrusões em moradias, condomínios e empresas.",
    coverImage: "/images/vedacao-eletrica-cerca-perimetral.jpg",
    gallery: [
      "/images/vedacao-eletrica-cerca-perimetral.jpg"
    ],
    stages: [
      {
        stage: "Montagem & Tensionamento",
        title: "Cerca Elétrica Tensionada com Isoladores e Molas",
        image: "/images/vedacao-eletrica-cerca-perimetral.jpg",
        desc: "Tensionamento preciso dos fios em aço inoxidável com alicate técnico, garantindo tensão uniforme em todo o perímetro do muro."
      }
    ]
  },
  {
    id: "iluminacao-led-loja-electrodomesticos",
    title: "Iluminação LED numa loja de electrodomésticos",
    category: "Engenharia e Eletricidade",
    location: "Moçambique",
    clientType: "Comercial / Loja",
    description:
      "Abertura do tecto falso e instalação de focos LED encastrados em toda a área de exposição da loja.",
    coverImage: "/images/eletrica-loja-led-1.jpg",
    gallery: [
      "/images/eletrica-loja-led-1.jpg",
      "/images/eletrica-loja-led-2.jpg"
    ],
    stages: [
      {
        stage: "Vista 01 — Tecto Falso",
        title: "Abertura do Tecto Falso e Alinhamento dos Focos",
        image: "/images/eletrica-loja-led-1.jpg",
        desc: "Recorte preciso do tecto falso em gesso e instalação alinhada de dezenas de focos LED encastrados de alto rendimento."
      },
      {
        stage: "Vista 02 — Área de Exposição",
        title: "Iluminação Completa da Área de Vendas",
        image: "/images/eletrica-loja-led-2.jpg",
        desc: "Distribuição luminosa uniforme destacando expositores de TVs, electrodomésticos e balcões de atendimento ao público."
      }
    ]
  },
  {
    id: "projeto-moradia-duplex-2pisos",
    title: "Projeto Arquitetónico: Moradia Duplex (R/C + 1.º Piso)",
    category: "Projetos e desenho de plantas",
    location: "Moçambique",
    clientType: "Arquitetura Residencial",
    description:
      "Desenvolvimento arquitetónico completo de moradia de 2 pisos à escala 1:100: planta mobilada do rés-do-chão com garagem para dois carros, cozinha, salas e suite, piso superior com suite, closet, dois quartos e três varandas, e alçado principal.",
    coverImage: "/images/planta-duplex-alcado-principal.jpg",
    gallery: [
      "/images/planta-duplex-alcado-principal.jpg",
      "/images/planta-duplex-rc-mobilado.jpg",
      "/images/planta-duplex-piso1-mobilado.jpg"
    ],
    stages: [
      {
        stage: "Prancha 01 — Elevação",
        title: "Alçado Principal (Escala 1:100)",
        image: "/images/planta-duplex-alcado-principal.jpg",
        desc: "Fachada principal da residência de 2 pisos evidenciando a garagem dupla e a varanda corrida do piso superior."
      },
      {
        stage: "Prancha 02 — Rés-do-Chão",
        title: "Planta Mobilada R/C (Escala 1:100)",
        image: "/images/planta-duplex-rc-mobilado.jpg",
        desc: "Distribuição do piso térreo com garagem para 2 viaturas, cozinha com varanda de serviços, sala de jantar, sala de estar e suite com closet."
      },
      {
        stage: "Prancha 03 — 1.º Andar",
        title: "Piso 1 Mobilado (Escala 1:100)",
        image: "/images/planta-duplex-piso1-mobilado.jpg",
        desc: "Zona íntima superior com suite e closet, dois quartos adicionais, sala de estar íntima e três varandas."
      }
    ]
  },
  {
    id: "obra-construcao-civil-matola",
    title: "Construção Civil — Da Fundação à Laje Estrutural",
    category: "Construção civil",
    location: "Moçambique",
    clientType: "Obra Residencial",
    description:
      "Acompanhamento completo da evolução estrutural no terreno: abertura de valas e primeiras fiadas de alicerces, betonagem com equipa uniformizada da Jotta Solution e conclusão da laje de pavimento com passagens técnicas embutidas.",
    coverImage: "/images/obra-fase-3-pavimento-laje.jpg",
    gallery: [
      "/images/obra-fase-1-alicerces.jpg",
      "/images/obra-fase-2-betonagem.jpg",
      "/images/obra-fase-3-pavimento-laje.jpg"
    ],
    stages: [
      {
        stage: "Etapa 01 — Início",
        title: "Escavação e Assentamento de Alicerces",
        image: "/images/obra-fase-1-alicerces.jpg",
        desc: "Marcação do perímetro em esquadria, abertura de valas de fundação e assentamento das primeiras fiadas de blocos maciços com armadura de aço."
      },
      {
        stage: "Etapa 02 — Execução",
        title: "Betonagem Estrutural com Equipa Técnica",
        image: "/images/obra-fase-2-betonagem.jpg",
        desc: "Equipa identificada da Jotta Solution com equipamento de proteção individual a realizar a dosagem e lançamento do betão nos pontos estruturais."
      },
      {
        stage: "Etapa 03 — Consolidação",
        title: "Pavimento e Laje Estrutural Concluída",
        image: "/images/obra-fase-3-pavimento-laje.jpg",
        desc: "Laje de piso nivelada e curada, com tubagens técnicas de canalização e eletricidade já posicionadas para o levantamento das paredes."
      }
    ]
  },
  {
    id: "cftv-seguranca-escolinha",
    title: "Sistema de Videovigilância e Alarme em Escolinha",
    category: "Segurança Eletrónica",
    location: "Moçambique",
    clientType: "Instituição de Ensino",
    description:
      "Montagem integral de sistema de vigilância e alarme escolar com câmaras exteriores, sirene perimetral no topo do edifício e central de monitorização com 8 canais em tempo real.",
    coverImage: "/images/cftv-central-monitoramento-dahua.jpg",
    gallery: [
      "/images/cftv-montagem-camaras-sirene.jpg",
      "/images/cftv-central-monitoramento-dahua.jpg"
    ],
    stages: [
      {
        stage: "Etapa 01 — Cobertura e Alarme",
        title: "Câmaras e Sirene de Emergência Instaladas",
        image: "/images/cftv-montagem-camaras-sirene.jpg",
        desc: "Fixação estratégica no vértice superior do edifício para cobertura ampla do pátio e entradas, acompanhada de sirene de alarme."
      },
      {
        stage: "Etapa 02 — Central Ativa",
        title: "Central de Monitorização de 8 Canais Ativa",
        image: "/images/cftv-central-monitoramento-dahua.jpg",
        desc: "Sistema testado e entregue em funcionamento contínuo no monitor central com 8 canais de visualização simultânea."
      }
    ]
  },
  {
    id: "projeto-arquitetonico-residencia-tipo4",
    title: "Desenho de Plantas e Alçados — Residência Tipo 4",
    category: "Projetos e desenho de plantas",
    location: "Moçambique",
    clientType: "Projeto Arquitetónico",
    description:
      "Projeto técnico completo à escala 1:100 para moradia Tipo 4 (12,00m x 12,00m), incluindo planta baixa cotada com 4 quartos, sala de estar e jantar, cozinha e lavandaria, além dos quatro alçados arquitetónicos.",
    coverImage: "/images/planta-alcados-tipo4.jpg",
    gallery: [
      "/images/planta-baixa-tipo4.jpg",
      "/images/planta-alcados-tipo4.jpg"
    ],
    stages: [
      {
        stage: "Prancha 01",
        title: "Planta Arquitetónica Baixa (Escala 1:100)",
        image: "/images/planta-baixa-tipo4.jpg",
        desc: "Distribuição interna cotada com 4 quartos (incluindo suite), 3 casas de banho, cozinha, lavandaria, sala de jantar e sala de estar."
      },
      {
        stage: "Prancha 02",
        title: "Alçados Frontal, Posterior e Laterais",
        image: "/images/planta-alcados-tipo4.jpg",
        desc: "Elevações completas dos quatro lados da residência com cotas de piso, topo de parede, beiral e cumeeira do telhado de 4 águas."
      }
    ]
  }
];

export const CATEGORIES = [
  "Todos",
  "Segurança Eletrónica",
  "Engenharia e Eletricidade",
  "Construção civil",
  "Projetos e desenho de plantas"
];
