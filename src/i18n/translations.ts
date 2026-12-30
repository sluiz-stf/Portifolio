import type {
  CredentialType,
  CredentialValidity,
  DecisionCategory,
  EvidenceType,
  Language,
  ProjectDomain,
  ProjectStage,
} from '../shared/types';

export function detectInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang')?.toLowerCase();
    if (paramLang === 'en' || paramLang === 'pt') return paramLang;
    if (window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')) {
      return 'en';
    }
    if (window.location.pathname === '/pt' || window.location.pathname.startsWith('/pt/')) {
      return 'pt';
    }
  } catch {
    // ignore URL errors
  }
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'pt') return saved;
  } catch {
    // ignore storage errors
  }
  const browserLang = (navigator.language || 'en').toLowerCase();
  return browserLang.startsWith('pt') ? 'pt' : 'en';
}

export function persistLanguage(lang: Language): void {
  try {
    localStorage.setItem('portfolio_lang', lang);
  } catch {
    // ignore storage errors
  }
}

export const STAGE_LABELS: Record<ProjectStage, { pt: string; en: string }> = {
  production: { pt: 'Produção', en: 'Production' },
  mvp: { pt: 'MVP', en: 'MVP' },
  poc: { pt: 'Prova de Conceito', en: 'Proof of Concept' },
  research: { pt: 'Pesquisa', en: 'Research' },
  in_progress: { pt: 'Em Andamento', en: 'In Progress' },
  completed: { pt: 'Concluído', en: 'Completed' },
};

export const EVIDENCE_LABELS: Record<EvidenceType, { pt: string; en: string }> = {
  measured: { pt: 'Medido', en: 'Measured' },
  estimated: { pt: 'Estimado', en: 'Estimated' },
  reported: { pt: 'Declarado', en: 'Reported' },
  projected: { pt: 'Projetado', en: 'Projected' },
  under_evaluation: { pt: 'Em avaliação', en: 'Under Evaluation' },
};

export const DOMAIN_LABELS: Record<ProjectDomain, { pt: string; en: string }> = {
  data_engineering: { pt: 'Engenharia de Dados', en: 'Data Engineering' },
  data_science_ml: { pt: 'Ciência de Dados e ML', en: 'Data Science & ML' },
  genai_agents: { pt: 'IA Generativa e Agentes', en: 'Generative AI & Agents' },
  architecture_cloud: { pt: 'Arquitetura e Cloud', en: 'Architecture & Cloud' },
  governance_sap: { pt: 'Governança, Finanças e SAP', en: 'Governance, Finance & SAP' },
  leadership_business: { pt: 'Liderança e Negócios', en: 'Leadership & Business' },
  research_innovation: { pt: 'Pesquisa e Inovação', en: 'Research & Innovation' },
};

export const DECISION_CATEGORY_LABELS: Record<DecisionCategory, { pt: string; en: string }> = {
  non_adoption: { pt: 'Decisão de Não Adoção', en: 'Non-Adoption Decision' },
  architecture: { pt: 'Arquitetura', en: 'Architecture' },
  methodology: { pt: 'Metodologia & Reuso', en: 'Methodology & Reuse' },
  finops: { pt: 'FinOps & Custos', en: 'FinOps & Cost' },
};

export const CREDENTIAL_TYPE_LABELS: Record<CredentialType, { pt: string; en: string }> = {
  certification: { pt: 'Certificação', en: 'Certification' },
  exam: { pt: 'Exame', en: 'Exam' },
  training: { pt: 'Treinamento', en: 'Training' },
};

export const VALIDITY_LABELS: Record<CredentialValidity, { pt: string; en: string }> = {
  active: { pt: 'Ativa', en: 'Active' },
  expired: { pt: 'Expirada', en: 'Expired' },
  completed: { pt: 'Concluído', en: 'Completed' },
};

export const DIFFERENTIATORS = [
  {
    title: { pt: 'Visão técnica e financeira', en: 'Technical and financial expertise' },
    desc: {
      pt: 'Formação em Gestão Financeira e especialização em Ciência de Dados, conectando decisões tecnológicas ao impacto econômico.',
      en: 'An academic background in Financial Management and Data Science, connecting technology decisions to economic impact.',
    },
  },
  {
    title: { pt: 'Engenharia de ponta a ponta', en: 'End-to-end engineering' },
    desc: {
      pt: 'Experiência desde a descoberta do problema até a sustentação de soluções em produção.',
      en: 'Experience spanning problem discovery, solution design, implementation and production support.',
    },
  },
  {
    title: { pt: 'Liderança técnica', en: 'Technical leadership' },
    desc: {
      pt: 'Orientação de equipes multidisciplinares, definição de padrões e condução de decisões arquiteturais.',
      en: 'Mentoring multidisciplinary teams, establishing engineering standards and guiding architectural decisions.',
    },
  },
  {
    title: { pt: 'Inteligência de decisão', en: 'Decision intelligence' },
    desc: {
      pt: 'Utilização de dados e evidências para avaliar alternativas e orientar decisões de negócio.',
      en: 'Using data and evidence to evaluate alternatives and guide business decisions.',
    },
  },
  {
    title: { pt: 'Desenvolvimento de negócios', en: 'Business development' },
    desc: {
      pt: 'Colaboração com equipes comerciais na identificação de oportunidades, elaboração de propostas e expansão de contratos.',
      en: 'Partnering with sales teams to identify opportunities, develop technical proposals and support contract expansion.',
    },
  },
  {
    title: { pt: 'Inovação e reutilização', en: 'Innovation and reusability' },
    desc: {
      pt: 'Criação de metodologias, frameworks e aceleradores aplicáveis a diferentes projetos.',
      en: 'Designing methodologies, frameworks and accelerators applicable across multiple projects.',
    },
  },
];

export const LIFECYCLE_STEPS = [
  { pt: 'Descoberta', en: 'Discovery' },
  { pt: 'Arquitetura', en: 'Architecture' },
  { pt: 'Implementação', en: 'Implementation' },
  { pt: 'Deploy', en: 'Deployment' },
  { pt: 'Operações', en: 'Operations' },
  { pt: 'Impacto no Negócio', en: 'Business Impact' },
  { pt: 'Melhoria Contínua', en: 'Continuous Improvement' },
];

export const LEADERSHIP_ITEMS = {
  pt: [
    'Liderança técnica de equipe multidisciplinar de até oito profissionais na plataforma de telemetria em produção.',
    'Liderança de aproximadamente dez profissionais em programa nacional de inventário industrial integrado ao SAP FI-AA.',
    'Definição de escopo, arquitetura, estimativas, composição de equipe e riscos em propostas técnicas e comerciais.',
    'Contribuição para expansão contratual e aprovação de projetos de estruturação de ciência de dados.',
    'Desenvolvimento de metodologias próprias e frameworks reutilizáveis de engenharia.',
    'Condução de provas de conceito para fundamentar decisões de investimento e recomendação de não adoção.',
    'Priorização de mais de 20 iniciativas junto a lideranças executivas.',
  ],
  en: [
    'Technical leadership of a multidisciplinary team of up to eight on the production telemetry platform.',
    'Leadership of about ten professionals on a nationwide industrial inventory program integrated with SAP FI-AA.',
    'Defining scope, architecture, estimates, staffing, and risks in technical and commercial proposals.',
    'Contributions to contract expansion and approval of initiatives building internal data science capabilities.',
    'Development of custom methodologies and reusable engineering frameworks.',
    'Running proofs of concept to inform investment and non-adoption decisions.',
    'Prioritizing more than 20 initiatives alongside executive stakeholders.',
  ],
};

export const EXPERIENCE_TIMELINE: Array<{
  company: string;
  period: { pt: string; en: string };
}> = [
  {
    company: 'Stefanini Group',
    period: { pt: 'desde 2022', en: 'since 2022' },
  },
  {
    company: 'Workana',
    period: { pt: '2018–2022', en: '2018–2022' },
  },
  {
    company: 'Vale',
    period: { pt: '2011–2018', en: '2011–2018' },
  },
  {
    company: 'L’Oréal',
    period: { pt: '2007–2011', en: '2007–2011' },
  },
];

export const ADDITIONAL_EVIDENCE = {
  title: {
    pt: 'Outras evidências de desenvolvimento e operação',
    en: 'Additional Development & Operations Evidence',
  },
  items: [
    {
      title: {
        pt: 'Aplicação de acompanhamento de projetos',
        en: 'Internal Project Tracking Application',
      },
      desc: {
        pt: 'Desenvolvi o backend e a interface de uma aplicação interna para acompanhar projetos de uma iniciativa de IA. Usei NestJS, CSS e Docker.',
        en: 'I built the backend and user interface of an internal application for tracking AI projects using NestJS, CSS, and Docker.',
      },
      stack: 'NestJS · CSS · Docker',
    },
    {
      title: {
        pt: 'Diagnóstico de desempenho no Spark',
        en: 'Spark Performance Troubleshooting',
      },
      desc: {
        pt: 'Um processamento no Azure Databricks já passava de 20 horas e ainda estava no lote 13 de 20. Usei o Spark UI para diagnosticar recomputações e materializei resultados intermediários em Delta Lake. Depois da mudança, a execução completa levou cerca de duas horas.',
        en: 'An Azure Databricks workload was still on batch 13 of 20 after more than 20 hours. I used the Spark UI to diagnose repeated computation and materialized intermediate results in Delta Lake. After the change, the full workload finished in about two hours.',
      },
      stack: 'Azure Databricks · Spark UI · Delta Lake',
    },
  ],
};

export const SKILLS_BY_DOMAIN: Array<{ domain: string; items: string[] }> = [
  { domain: 'Data Engineering', items: ['Python', 'SQL', 'PySpark', 'Databricks', 'Delta Lake', 'Kafka', 'Airflow'] },
  { domain: 'Cloud & Infrastructure', items: ['Azure', 'AWS', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
  { domain: 'Cloud Cost Optimization', items: ['FinOps', 'Rightsizing', 'Autoscaling', 'Cost Monitoring', 'GCP Cost Optimization'] },
  { domain: 'Machine Learning', items: ['Statistical Modeling', 'Survival Analysis', 'Forecasting', 'Classification', 'NLP', 'LightGBM', 'SHAP'] },
  { domain: 'MLOps', items: ['MLflow', 'Azure ML', 'AWS SageMaker', 'Databricks Model Serving', 'Azure DevOps', 'CodePipeline', 'CloudWatch'] },
  { domain: 'Generative AI', items: ['RAG', 'Databricks Genie', 'OpenAI', 'ChromaDB', 'LangChain', 'LangGraph'] },
  { domain: 'AI-Assisted Engineering', items: ['Human Code & SQL Review', 'Reusable Instructions (authorized projects)', 'Context Engineering', 'AI Agents'] },
  { domain: 'Application Development', items: ['TypeScript', 'Node.js', 'NestJS', 'React', 'Express', 'FastAPI', 'Streamlit', 'REST APIs', 'Docker Compose'] },
  { domain: 'Business Intelligence', items: ['Power BI', 'Data Visualization', 'KPI Design'] },
  { domain: 'Business & Governance', items: ['Financial Management', 'SAP S/4HANA', 'SAP Datasphere', 'SAP FI', 'SAP ABAP', 'SOX Controls', 'Decision Intelligence'] },
  { domain: 'Technical Leadership', items: ['Solution Design', 'Technical Discovery', 'Mentoring', 'Pre-sales Support'] },
];

export const COPY = {
  pt: {
    nav: {
      featured: 'Projetos',
      decisions: 'Decisões',
      research: 'Pesquisa',
      credentials: 'Formação',
      contact: 'Contato',
    },
    hero: {
      eyebrow: 'Engenharia de Software, Dados e IA · Arquitetura · Liderança Técnica · Visão Financeira',
      name: 'Stênia Luiz Santos',
      role: 'Senior Data Engineer | Technical Leadership · AI & Solution Architecture',
      lead1:
        'Trabalho diretamente com clientes para entender problemas operacionais, projetar a arquitetura e desenvolver aplicações e plataformas de dados com IA. Acompanho as entregas em produção e ajusto a solução com quem a utiliza.',
      lead2:
        'Tenho mais de 13 anos em tecnologia e formação em Gestão Financeira. Em consultoria, combino desenvolvimento de software, liderança técnica e pré-vendas, da primeira conversa com o cliente à operação.',
      ctaProjects: 'Ver Projetos em Destaque',
      ctaContact: 'Conectar no LinkedIn',
      lifecycleTitle: 'Atuação ao longo do ciclo completo da solução',
    },
    philosophy: {
      label: 'Minha Filosofia de Engenharia',
      quote:
        'A tecnologia que escolhemos deve ser consequência do problema que precisamos resolver. Meu trabalho é transformar dados, conhecimento e engenharia em decisões melhores, considerando eficiência, custos, riscos e impacto real para as pessoas e organizações.',
    },
    differentiators: {
      title: 'Meus diferenciais',
      subtitle: 'Capacidades que conectam engenharia hands-on, critério econômico e colaboração estratégica.',
    },
    featured: {
      title: 'Projetos em destaque',
      subtitle: 'Seis entregas selecionadas cobrindo produção em Databricks, telemetria, lakehouse, IA generativa, modernização de BI e prova de conceito RAG.',
      openCase: 'Abrir estudo de caso',
      academicTag: 'Tema do TCC do MBA • USP/ESALQ',
    },
    catalog: {
      title: 'Demais estudos de caso e catálogo completo',
      subtitle: 'Os 18 estudos estão disponíveis para busca e filtros por domínio, estágio ou palavra-chave.',
      searchPlaceholder: 'Buscar por tecnologia, domínio ou desafio...',
      allDomains: 'Todos os domínios',
      allStages: 'Todos os estágios',
      showing: 'Exibindo',
      of: 'de',
      projects: 'estudos',
      showAll18: 'Mostrar todos os 18 estudos',
      hideFeatured: 'Ocultar os 6 destaques',
      empty: 'Nenhum projeto corresponde aos filtros atuais.',
      clearFilters: 'Limpar filtros',
    },
    decisions: {
      title: 'Decisões de Engenharia',
      subtitle: 'Como avalio alternativas técnicas e econômicas — inclusive quando a recomendação é não adotar uma tecnologia.',
      context: 'Contexto',
      problem: 'Problema',
      constraints: 'Restrições',
      alternatives: 'Alternativas consideradas',
      criteria: 'Critérios de avaliação',
      decision: 'Decisão tomada',
      justification: 'Justificativa',
      consequences: 'Consequências',
      learnings: 'Aprendizados',
    },
    research: {
      eyebrow: 'Pesquisa independente',
      note: 'Piloto de busca bibliográfica realizado; avaliação da matriz em campo ainda planejada.',
      problem: 'Problema investigado',
      objectives: 'Objetivos gerais',
      lines: 'Linhas de investigação',
      alternatives: 'Alternativas consideradas',
      principle: 'Princípio de pesquisa',
      motivation: 'Motivação profissional',
      status: 'Situação atual',
      openStudy: 'Abrir estudo completo',
    },
    leadership: {
      title: 'Liderança técnica e impacto nos negócios',
      subtitle: 'Minha atuação em consultoria envolve identificar oportunidades junto aos clientes, colaborar com equipes comerciais em escopo, arquitetura, estimativas, equipe e riscos, e apoiar a expansão contratual.',
      openPractice: 'Ver estudo: Estruturação da área de Ciência de Dados',
      timelineTitle: 'Trajetória profissional',
    },
    credentials: {
      title: 'Formação acadêmica, certificações e competências',
      educationTitle: 'Formação acadêmica',
      capstoneLabel: 'Tema do TCC do MBA (USP/ESALQ)',
      bachelorTitle: 'Graduação em Gestão Financeira',
      certsTitle: 'Certificações, exames e treinamentos',
      certsNote: 'Organizados por categoria e fornecedor.',
      groupCerts: 'Certificações Profissionais',
      groupExams: 'Exames Microsoft',
      groupTraining: 'Treinamentos Complementares',
      skillsTitle: 'Competências técnicas por domínio',
      verifyLink: 'Verificar credencial',
      otherVendor: 'Outras qualificações',
      highlighted: 'Destaque',
    },
    modal: {
      close: 'Fechar',
      copyLink: 'Copiar link',
      copied: 'Link copiado',
      viewRepo: 'Ver repositório no GitHub',
      businessContext: 'Contexto de negócio',
      challenge: 'Problema',
      myRole: 'Minha responsabilidade',
      myContribution: 'Minha contribuição individual',
      team: 'Equipe',
      constraints: 'Restrições',
      architecture: 'Arquitetura',
      diagram: 'Fluxo conceitual',
      alternatives: 'Alternativas avaliadas',
      chosen: 'Escolhida',
      rejected: 'Descartada',
      decisions: 'Decisões técnicas',
      implementation: 'Implementação',
      stack: 'Tecnologias',
      outcomes: 'Resultados',
      measurement: 'Como foi medido',
      limitations: 'Limitações',
      lessons: 'Lições aprendidas',
      reusability: 'Potencial de reutilização',
      methodology: 'Metodologia em cinco etapas',
      decisionIntelligence: 'Inteligência de decisão',
      indicators: 'Indicadores & natureza da evidência',
      qualitativeBadge: 'Descrição qualitativa',
    },
    footer: {
      heading: 'Contato e links profissionais',
      subtitle: 'Aberta a conversas sobre posições internacionais e arquitetura de dados e IA.',
      cvPt: 'Baixar currículo (português)',
      cvEn: 'Baixar currículo (inglês)',
      copyright: '© 2026 Stênia Luiz Santos',
      loadError: 'Não foi possível carregar os dados do portfólio no momento.',
      retry: 'Tentar novamente',
    },
  },
  en: {
    nav: {
      featured: 'Projects',
      decisions: 'Decisions',
      research: 'Research',
      credentials: 'Credentials',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Software, Data & AI Engineering · Architecture · Technical Leadership · Financial Background',
      name: 'Stênia Luiz Santos',
      role: 'Senior Data Engineer | Technical Leadership · AI & Solution Architecture',
      lead1:
        'I work directly with customers to understand operational problems, design the architecture, and build applications and data platforms that use AI. I support deployments and refine the solution with the people who use it.',
      lead2:
        'I bring over 13 years in technology and a background in finance. My consulting work combines software development, technical leadership, and pre-sales, from the first customer conversation through production support.',
      ctaProjects: 'Explore Featured Projects',
      ctaContact: 'Connect on LinkedIn',
      lifecycleTitle: 'End-to-end ownership across the solution lifecycle',
    },
    philosophy: {
      label: 'My Engineering Philosophy',
      quote:
        'Technology choices should follow the problem we need to solve. My work turns data, domain knowledge, and engineering into better decisions—balancing efficiency, cost, risk, and real-world impact on people and organizations.',
    },
    differentiators: {
      title: 'What I Bring',
      subtitle: 'Capabilities uniting hands-on engineering, economic judgment, and strategic collaboration.',
    },
    featured: {
      title: 'Featured Projects',
      subtitle: 'Six selected deliveries spanning production Databricks, telemetry, lakehouse engineering, generative AI, legacy BI modernization, and a RAG proof of concept.',
      openCase: 'Open case study',
      academicTag: 'MBA capstone project • USP/ESALQ',
    },
    catalog: {
      title: 'Additional Case Studies & Full Catalog',
      subtitle: 'All 18 case studies remain searchable and filterable by technical domain, stage, or keyword.',
      searchPlaceholder: 'Search by technology, domain, or challenge...',
      allDomains: 'All domains',
      allStages: 'All stages',
      showing: 'Showing',
      of: 'of',
      projects: 'case studies',
      showAll18: 'Show all 18 case studies',
      hideFeatured: 'Hide the 6 featured',
      empty: 'No projects match the current filters.',
      clearFilters: 'Clear filters',
    },
    decisions: {
      title: 'Engineering Decisions',
      subtitle: 'How I evaluate technical and economic trade-offs — including when the recommendation is not to adopt a technology.',
      context: 'Context',
      problem: 'Problem',
      constraints: 'Constraints',
      alternatives: 'Alternatives Considered',
      criteria: 'Evaluation Criteria',
      decision: 'Decision Taken',
      justification: 'Justification',
      consequences: 'Consequences',
      learnings: 'Key Learnings',
    },
    research: {
      eyebrow: 'Independent Research',
      note: 'Literature-search pilot completed; field evaluation of the matrix is still planned.',
      problem: 'Problem Investigated',
      objectives: 'General Objectives',
      lines: 'Research Areas',
      alternatives: 'Decision Alternatives',
      principle: 'Research Principle',
      motivation: 'Professional Motivation',
      status: 'Current Status',
      openStudy: 'Open full study',
    },
    leadership: {
      title: 'Technical Leadership & Business Impact',
      subtitle: 'My consulting work includes identifying customer opportunities, partnering with commercial teams on scope, architecture, estimates, staffing, and risks, and supporting contract expansion.',
      openPractice: 'View case study: Building a Data Science Practice',
      timelineTitle: 'Career timeline',
    },
    credentials: {
      title: 'Education, Certifications & Technical Skills',
      educationTitle: 'Education',
      capstoneLabel: 'MBA capstone project (USP/ESALQ)',
      bachelorTitle: 'Undergraduate Degree in Financial Management',
      certsTitle: 'Certifications, Exams & Training',
      certsNote: 'Grouped by credential category and vendor.',
      groupCerts: 'Professional Certifications',
      groupExams: 'Microsoft Exams',
      groupTraining: 'Additional Training',
      skillsTitle: 'Technical Skills by Domain',
      verifyLink: 'Verify Credential',
      otherVendor: 'Other Qualifications',
      highlighted: 'Highlighted',
    },
    modal: {
      close: 'Close',
      copyLink: 'Copy link',
      copied: 'Link copied',
      viewRepo: 'View GitHub Repository',
      businessContext: 'Business Context',
      challenge: 'Business Challenge',
      myRole: 'My Role',
      myContribution: 'My contribution',
      team: 'Team',
      constraints: 'Constraints',
      architecture: 'Solution Architecture',
      diagram: 'Conceptual Flow',
      alternatives: 'Alternatives Considered',
      chosen: 'Chosen',
      rejected: 'Rejected',
      decisions: 'Technical Decisions',
      implementation: 'Implementation',
      stack: 'Technology Stack',
      outcomes: 'Outcomes',
      measurement: 'Measurement Method',
      limitations: 'Limitations',
      lessons: 'Lessons Learned',
      reusability: 'Reusability',
      methodology: 'Five-Stage Methodology',
      decisionIntelligence: 'Decision Intelligence',
      indicators: 'Indicators & Evidence Type',
      qualitativeBadge: 'Qualitative summary',
    },
    footer: {
      heading: 'Contact & Professional Profiles',
      subtitle: 'Open to conversations about international roles and data & AI architecture.',
      cvPt: 'Download CV (Portuguese)',
      cvEn: 'Download CV (English)',
      copyright: '© 2026 Stênia Luiz Santos',
      loadError: 'Unable to load portfolio data right now.',
      retry: 'Try again',
    },
  },
};
