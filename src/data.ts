export type Project = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: "Plataforma" | "Produto" | "Sistema" | "Open source";
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  role: string;
  duration: string;
  stack: string[];
  deliverables: string[];
  metrics: { value: string; label: string }[];
  accent: "lime" | "white" | "slate";
  visual: "nexo" | "vetor" | "cora" | "atomo" | "rastro" | "muta";
};

export const projects: Project[] = [
  {
    id: "nexo",
    number: "01",
    title: "NEXO",
    tagline: "Torre de controle para operações logísticas.",
    category: "Plataforma",
    year: "2026",
    summary:
      "Uma única superfície para acompanhar entregas, exceções e SLA sem alternar entre cinco planilhas.",
    challenge:
      "A operação recebia eventos de transportadoras em formatos diferentes. O time só descobria atrasos quando o cliente já havia reclamado, e cada analista mantinha uma versão própria da prioridade.",
    solution:
      "Normalizei o fluxo de eventos em uma fila idempotente e desenhei uma fila operacional orientada a exceções. O painel combina severidade, tempo restante de SLA e contexto da rota para sugerir a próxima ação — sem esconder a decisão do operador.",
    role: "Produto, front-end e arquitetura",
    duration: "16 semanas",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "MapLibre"],
    deliverables: [
      "Fluxo de triagem com estados otimistas e desfazer",
      "Mapa de rotas com 10 mil posições virtualizadas",
      "Trilha de auditoria por evento e exportação CSV",
      "Permissões por unidade, função e transportadora",
    ],
    metrics: [
      { value: "−38%", label: "tempo até a triagem" },
      { value: "5 → 1", label: "fontes de verdade" },
      { value: "99,95%", label: "eventos deduplicados" },
    ],
    accent: "lime",
    visual: "nexo",
  },
  {
    id: "vetor",
    number: "02",
    title: "VETOR",
    tagline: "Fluxo de caixa que cabe na cabeça de quem decide.",
    category: "Produto",
    year: "2025",
    summary:
      "Projeções financeiras navegáveis para pequenas empresas, com cenários comparáveis e premissas visíveis.",
    challenge:
      "Fundadores acompanhavam saldo, contas e projeções em telas separadas. Cenários otimistas e conservadores viravam cópias de planilhas sem rastreabilidade.",
    solution:
      "Criei um motor local de cenários com premissas versionadas e cálculo incremental. A interface permite alterar entradas, comparar três futuros e entender exatamente qual premissa moveu cada número.",
    role: "Front-end lead e modelagem de domínio",
    duration: "12 semanas",
    stack: ["React", "TypeScript", "Zustand", "D3", "Node.js", "DuckDB"],
    deliverables: [
      "Comparador de cenários com premissas versionadas",
      "Gráficos acessíveis por teclado e tabela equivalente",
      "Importação OFX com reconciliação manual",
      "Modo offline com sincronização ao reconectar",
    ],
    metrics: [
      { value: "<80 ms", label: "recalcular cenário" },
      { value: "3×", label: "futuros comparáveis" },
      { value: "AA", label: "contraste e teclado" },
    ],
    accent: "white",
    visual: "vetor",
  },
  {
    id: "cora",
    number: "03",
    title: "CORA",
    tagline: "Jornada de cuidado sem labirinto administrativo.",
    category: "Plataforma",
    year: "2025",
    summary:
      "Agendamento, preparo e acompanhamento em um fluxo responsivo para pacientes e equipes de clínicas.",
    challenge:
      "Instruções de preparo chegavam por mensagens soltas, remarcações geravam ligações repetidas e a equipe não tinha uma visão comum da jornada do paciente.",
    solution:
      "Estruturei uma jornada por etapas com conteúdo progressivo e lembretes configuráveis. Dados sensíveis ficam fora de analytics, o acesso é por escopo e toda alteração crítica gera registro auditável.",
    role: "Arquitetura full-stack e acessibilidade",
    duration: "20 semanas",
    stack: ["Next.js", "tRPC", "PostgreSQL", "React Hook Form", "Playwright"],
    deliverables: [
      "Agenda com fuso, antecedência e bloqueios",
      "Formulários salvos por etapa e retomáveis",
      "Componentes testados com leitor de tela",
      "Logs sem dados pessoais e consentimento explícito",
    ],
    metrics: [
      { value: "−27%", label: "faltas na simulação" },
      { value: "100%", label: "fluxos por teclado" },
      { value: "0", label: "PII em eventos analytics" },
    ],
    accent: "slate",
    visual: "cora",
  },
  {
    id: "atomo",
    number: "04",
    title: "ÁTOMO",
    tagline: "Design system para times que não falam a mesma linguagem.",
    category: "Sistema",
    year: "2024",
    summary:
      "Tokens, componentes e documentação viva conectando decisões de design a código versionado.",
    challenge:
      "Três produtos tinham botões visualmente iguais e comportamentos diferentes. Correções de acessibilidade precisavam ser repetidas em cada repositório.",
    solution:
      "Defini uma API enxuta de componentes, tokens semânticos e contratos de variante. A documentação é gerada dos próprios stories, com testes visuais e de interação no pipeline.",
    role: "Design engineering e DX",
    duration: "Contínuo · 8 meses",
    stack: ["React", "Storybook", "Style Dictionary", "Radix", "Vitest", "Changesets"],
    deliverables: [
      "42 componentes com API e estados documentados",
      "Tokens semânticos para temas claro e escuro",
      "Testes de regressão visual e axe no CI",
      "Versionamento semântico com guias de migração",
    ],
    metrics: [
      { value: "42", label: "componentes estáveis" },
      { value: "−61%", label: "CSS específico" },
      { value: "3", label: "produtos sincronizados" },
    ],
    accent: "lime",
    visual: "atomo",
  },
  {
    id: "rastro",
    number: "05",
    title: "RASTRO",
    tagline: "Debug distribuído sem caça ao log perdido.",
    category: "Open source",
    year: "2024",
    summary:
      "Explorador local de traces OpenTelemetry para inspecionar requisições sem subir uma stack pesada.",
    challenge:
      "Durante o desenvolvimento, entender uma requisição entre serviços exigia procurar IDs em vários terminais e reconstruir a ordem dos eventos manualmente.",
    solution:
      "Implementei um ingestor OTLP local e uma visualização de spans em canvas. O binário único guarda apenas a sessão escolhida e exporta um trace sanitizado para compartilhamento.",
    role: "Criador e mantenedor do estudo",
    duration: "10 semanas",
    stack: ["Go", "React", "OpenTelemetry", "SQLite", "Canvas API"],
    deliverables: [
      "Ingestão OTLP HTTP e gRPC",
      "Waterfall virtualizado para traces extensos",
      "Filtro por serviço, erro, duração e atributo",
      "Exportação JSON com redaction configurável",
    ],
    metrics: [
      { value: "1", label: "binário local" },
      { value: "50 mil", label: "spans navegáveis" },
      { value: "0", label: "dados enviados à nuvem" },
    ],
    accent: "white",
    visual: "rastro",
  },
  {
    id: "muta",
    number: "06",
    title: "MUTA",
    tagline: "E-commerce editorial para selos independentes.",
    category: "Produto",
    year: "2023",
    summary:
      "Catálogo headless em que descoberta musical, contexto editorial e compra ocupam a mesma experiência.",
    challenge:
      "O catálogo anterior tratava cada lançamento como um SKU. Selos perdiam o espaço para contar histórias e a navegação mobile tornava a descoberta cansativa.",
    solution:
      "Modelei lançamentos, artistas e ensaios como conteúdo conectado. O player usa uma fila persistente, enquanto a busca combina filtros de formato, gênero e disponibilidade sem recarregar a página.",
    role: "Front-end e integração headless",
    duration: "14 semanas",
    stack: ["Next.js", "Shopify", "Sanity", "Algolia", "Web Audio API"],
    deliverables: [
      "Player persistente com fila e pré-escuta",
      "Busca instantânea com filtros combináveis",
      "Páginas editoriais montadas por blocos",
      "Checkout internacional com estados de erro claros",
    ],
    metrics: [
      { value: "+24%", label: "descoberta por sessão" },
      { value: "1,4 s", label: "LCP no 4G de teste" },
      { value: "92", label: "Lighthouse mobile" },
    ],
    accent: "slate",
    visual: "muta",
  },
];

export const skillGroups = [
  {
    id: "frontend",
    label: "Front-end",
    index: "A",
    description: "Interfaces densas sem perder clareza, velocidade ou acessibilidade.",
    skills: [
      { name: "React / Next.js", level: 94, note: "Apps, RSC e rendering híbrido" },
      { name: "TypeScript", level: 93, note: "Domínio tipado de ponta a ponta" },
      { name: "Design systems", level: 90, note: "Tokens, APIs e documentação" },
      { name: "Motion / WebGL", level: 82, note: "Cenas com propósito e fallback" },
    ],
  },
  {
    id: "backend",
    label: "Back-end",
    index: "B",
    description: "Serviços explícitos, observáveis e preparados para dados imperfeitos.",
    skills: [
      { name: "Node.js / NestJS", level: 89, note: "APIs REST, filas e workers" },
      { name: "PostgreSQL", level: 88, note: "Modelagem, índices e migrações" },
      { name: "Eventos / Integrações", level: 84, note: "Idempotência e conciliação" },
      { name: "Testes automatizados", level: 86, note: "Unidade, contrato e E2E" },
    ],
  },
  {
    id: "produto",
    label: "Produto",
    index: "C",
    description: "Decisões de interface conectadas a comportamento, negócio e restrição técnica.",
    skills: [
      { name: "Arquitetura de informação", level: 91, note: "Fluxos complexos e navegação" },
      { name: "Prototipação", level: 88, note: "Protótipos reais, não descartáveis" },
      { name: "Acessibilidade", level: 90, note: "Teclado, leitores e semântica" },
      { name: "Pesquisa aplicada", level: 78, note: "Entrevistas e testes de tarefa" },
    ],
  },
  {
    id: "infra",
    label: "Infra & DX",
    index: "D",
    description: "O caminho entre o commit e a produção também faz parte do produto.",
    skills: [
      { name: "CI/CD", level: 85, note: "Pipelines rápidos e reproduzíveis" },
      { name: "Docker / Cloud", level: 81, note: "Deploys enxutos e ambientes" },
      { name: "Observabilidade", level: 87, note: "Logs, traces e SLOs úteis" },
      { name: "Performance", level: 91, note: "Medição, orçamento e regressão" },
    ],
  },
];

export const experience = [
  {
    period: "2024 — AGORA",
    role: "Product Engineer independente",
    company: "Próprio / Brasil",
    text: "Parcerias com times de produto para tirar plataformas complexas do zero ou destravar interfaces que cresceram sem sistema. Atuação da modelagem ao deploy.",
    tags: ["Estratégia técnica", "Full-stack", "Design engineering"],
  },
  {
    period: "2022 — 2024",
    role: "Senior Full-stack Developer",
    company: "Orbe Studio",
    text: "Liderança técnica de produtos B2B, criação de uma biblioteca compartilhada e redução do ciclo de release com previews, testes de contrato e feature flags.",
    tags: ["Liderança", "React", "Node.js"],
  },
  {
    period: "2020 — 2022",
    role: "Front-end Developer",
    company: "Carga Viva",
    text: "Construção de ferramentas para logística e operações. Consolidação de fluxos mobile, mapas de alta densidade e uma cultura de acessibilidade no front-end.",
    tags: ["Logística", "Dataviz", "Acessibilidade"],
  },
  {
    period: "2018 — 2020",
    role: "Designer & Developer",
    company: "Projetos independentes",
    text: "Sites editoriais, comércio e ferramentas internas para pequenas empresas. A dupla atuação formou a base do processo: prototipar cedo e medir no navegador.",
    tags: ["Web design", "E-commerce", "Prototipação"],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "ENQUADRAR",
    duration: "2–4 dias",
    text: "Mapeio usuários, restrições, eventos e o resultado que precisa mudar. A saída é um recorte de escopo com riscos explícitos — não uma lista infinita de telas.",
    output: "Mapa de contexto + critérios de sucesso",
  },
  {
    number: "02",
    title: "PROVAR",
    duration: "1–2 semanas",
    text: "Construo o fluxo mais arriscado com dados representativos. Testamos navegação, estados vazios e regras de negócio antes de investir na superfície inteira.",
    output: "Protótipo navegável + decisões técnicas",
  },
  {
    number: "03",
    title: "CONSTRUIR",
    duration: "Ciclos semanais",
    text: "Entregas verticais, pequenas e demonstráveis. Componentes, testes e observabilidade evoluem junto com a funcionalidade, sem fase escondida de acabamento.",
    output: "Releases semanais + documentação viva",
  },
  {
    number: "04",
    title: "SUSTENTAR",
    duration: "Pós-lançamento",
    text: "Acompanho erros, performance e uso real. O handoff inclui decisões, runbooks e próximos passos priorizados para o time continuar sem dependência.",
    output: "Runbook + backlog orientado por evidência",
  },
];

export const notes = [
  {
    slug: "estado-duplicado",
    number: "N.01",
    title: "O custo invisível do estado duplicado",
    date: "12 FEV 2026",
    readTime: "6 min",
    excerpt: "Quando cada componente guarda uma versão da verdade, a interface passa a negociar consigo mesma.",
    intro: "Duplicar estado raramente parece perigoso no primeiro commit. Uma lista chega por props, alguém copia para um useState para permitir edição e, a partir daí, duas fontes precisam concordar para sempre.",
    sections: [
      {
        heading: "Derive antes de sincronizar",
        body: "Se um valor pode ser calculado a partir de dados existentes, ele não precisa de um novo estado. Totais, itens selecionados e indicadores de alteração costumam caber em derivação. Isso elimina efeitos que existem apenas para copiar A em B.",
      },
      {
        heading: "Separe servidor, URL e interação",
        body: "Dados remotos pertencem ao cache de servidor; filtros compartilháveis pertencem à URL; abertura de um menu pertence ao componente. Quando esses domínios se misturam, um refresh apaga filtros e uma revalidação fecha diálogos sem motivo.",
      },
      {
        heading: "Um teste que revela o problema",
        body: "Monte o componente, altere a props de origem e verifique se a interface acompanha sem efeitos extras. Se o teste precisa esperar múltiplos ciclos para a tela convergir, provavelmente há estado derivado sendo sincronizado tarde demais.",
      },
    ],
  },
  {
    slug: "design-system-api",
    number: "N.02",
    title: "Design systems começam pela API",
    date: "28 JAN 2026",
    readTime: "5 min",
    excerpt: "O token certo não salva um componente cuja API obriga cada time a improvisar comportamento.",
    intro: "Um design system não é uma coleção de retângulos parecidos. Seu valor está em tornar decisões repetidas desnecessárias: foco, erro, loading, composição e responsividade precisam ser parte do contrato.",
    sections: [
      {
        heading: "Nomeie intenção, não aparência",
        body: "Variantes como primary e destructive comunicam decisões; blueButton e largeGray apenas descrevem pixels. Nomes semânticos deixam o tema evoluir sem transformar cada mudança visual em uma migração de produto.",
      },
      {
        heading: "Composição antes de configuração infinita",
        body: "Uma prop para cada exceção cria uma planilha disfarçada de componente. Prefira partes compostas quando o conteúdo varia e preserve uma API fechada quando o comportamento precisa ser rigorosamente consistente.",
      },
      {
        heading: "Documente o caminho infeliz",
        body: "O exemplo perfeito não mostra o que acontece com texto longo, erro assíncrono ou zoom de 200%. Stories devem incluir esses casos e testes precisam proteger o contrato de interação, não somente um snapshot visual.",
      },
    ],
  },
  {
    slug: "webgl-performance",
    number: "N.03",
    title: "WebGL sem transformar o site em um aquecedor",
    date: "09 DEZ 2025",
    readTime: "7 min",
    excerpt: "Uma cena impressionante ainda precisa respeitar bateria, leitura, dispositivo e preferência por movimento.",
    intro: "A pergunta útil não é se o navegador consegue renderizar sessenta quadros por segundo, mas se ele precisa. Muitas cenas podem pausar fora da viewport, reduzir densidade e continuar igualmente expressivas.",
    sections: [
      {
        heading: "Gaste pixels com intenção",
        body: "Limitar o devicePixelRatio e desenhar partículas em vez de malhas complexas produz ganho imediato. Em telas pequenas, uma composição mais esparsa costuma ser visualmente melhor e muito mais barata.",
      },
      {
        heading: "Pare o que ninguém vê",
        body: "IntersectionObserver deve controlar o loop de animação. A aba oculta também interrompe o trabalho via visibilitychange. Uma cena que continua calculando sob outras seções está desperdiçando recurso sem entregar experiência.",
      },
      {
        heading: "Fallback faz parte da arte",
        body: "Prefers-reduced-motion não significa apagar a identidade. Um quadro estático, uma textura ou a mesma composição sem deslocamento preserva a direção visual e mantém o conteúdo como protagonista.",
      },
    ],
  },
  {
    slug: "metricas-decisao",
    number: "N.04",
    title: "Métricas que ajudam a decidir",
    date: "17 OUT 2025",
    readTime: "4 min",
    excerpt: "Um dashboard pode estar cheio e ainda não responder nenhuma pergunta operacional.",
    intro: "Toda métrica deveria vir acompanhada de uma decisão possível. Se nenhum comportamento muda quando o número sobe ou desce, talvez ele pertença a um relatório periódico — não à tela principal.",
    sections: [
      {
        heading: "Comece pela pergunta",
        body: "‘Quais entregas exigem intervenção agora?’ produz uma interface diferente de ‘quantas entregas existem?’. A primeira exige prioridade, contexto e ação; a segunda produz apenas um contador.",
      },
      {
        heading: "Mostre denominador e janela",
        body: "Uma taxa sem volume esconde incerteza, e uma variação sem período impede comparação. Contexto mínimo não é rodapé burocrático: é o que permite interpretar o mesmo número da mesma forma.",
      },
      {
        heading: "Meça a interface também",
        body: "Erros de validação, abandono por etapa e latência percebida ajudam a localizar atrito. Eventos devem evitar dados pessoais e responder a hipóteses definidas antes da implementação.",
      },
    ],
  },
];
