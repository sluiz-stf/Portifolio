import type { PublicCertificationItem, PublicEngineeringDecision, SiteSettings } from "../src/shared/types.js";

export const publicSettings: SiteSettings = {
  "publicEmail": "steniasantos@gmail.com",
  "linkedinUrl": "https://www.linkedin.com/in/stluisa/",
  "githubUrl": "https://github.com/sluiz-stf",
  "ragRepoUrl": "https://github.com/sluiz-stf/rag-genai-poc",
  "resumeUrlPt": "/cv/Stenia_Luiz_Santos_CV_Public_PT.pdf",
  "resumeUrlEn": "/cv/Stenia_Luiz_Santos_CV_Public_EN.pdf",
  "mbaCapstone": {
    "program": {
      "pt": "MBA em Data Science and Analytics",
      "en": "MBA in Data Science and Analytics"
    },
    "institution": {
      "pt": "USP/ESALQ",
      "en": "USP/ESALQ"
    },
    "period": "2022–2024",
    "summary": {
      "pt": "Tema do TCC do MBA: Centro de Controle Operacional e manutenção preditiva de equipamentos pesados, incluindo autoria da metodologia e liderança técnica da primeira torre (manutenção), colocada em produção.",
      "en": "MBA capstone project: Operations Control Center and predictive maintenance for heavy equipment, including methodology design and technical leadership of the first workstream (maintenance), deployed to production."
    },
    "officialTitle": "",
    "abstractText": {
      "pt": "",
      "en": ""
    },
    "year": "",
    "publicUrl": ""
  },
  "research": {
    "title": {
      "pt": "Apoio à decisão sobre o uso de IA por atividade",
      "en": "Decision Support for AI Use at the Task Level"
    },
    "statusBadge": {
      "pt": "Pesquisa independente em desenvolvimento",
      "en": "Independent research in progress"
    },
    "summary": {
      "pt": "Investigo quando vale a pena usar IA, automação convencional ou trabalho humano e se o esforço de decidir compensa os benefícios obtidos.",
      "en": "I study when to use AI, conventional automation, or human work, and whether the benefits of a structured decision outweigh its cost."
    },
    "problem": {
      "pt": "Avaliar, por atividade, em quais condições escolher trabalho humano, automação convencional ou IA — e se o custo de estruturar essa decisão compensa os benefícios obtidos.",
      "en": "Evaluating, at the task level, when to choose human work, conventional automation, or AI — and whether the cost of structuring that decision outweighs its benefits."
    },
    "objectives": [
      {
        "pt": "Estruturar critérios contextuais para comparar trabalho humano, automação convencional e IA.",
        "en": "Structure contextual criteria comparing human work, conventional automation, and AI."
      },
      {
        "pt": "Avaliar benefícios, custos, riscos e impactos humanos considerando também o esforço de decidir.",
        "en": "Evaluate benefits, costs, risks, and human impacts while accounting for the effort of deciding."
      },
      {
        "pt": "Organizar o aprendizado de forma clara e reutilizável para futuras avaliações.",
        "en": "Organize findings clearly for potential reuse in future assessments."
      }
    ],
    "motivation": {
      "pt": "Conecta minha formação em Gestão Financeira, Engenharia de Dados, o TCC do MBA na USP/ESALQ (manutenção preditiva) e o trabalho com IA aplicada.",
      "en": "Connects my background in Financial Management, Data Engineering, the USP/ESALQ MBA capstone (predictive maintenance), and applied AI work."
    },
    "researchLines": [
      {
        "pt": "Sistemas de apoio à decisão",
        "en": "Decision Support Systems"
      },
      {
        "pt": "Colaboração entre pessoas e IA",
        "en": "Human-AI collaboration"
      },
      {
        "pt": "Avaliação de benefícios, custos e riscos",
        "en": "Benefit, cost, and risk evaluation"
      },
      {
        "pt": "Governança e responsabilidade humana",
        "en": "AI governance and human accountability"
      },
      {
        "pt": "Adequação entre tecnologia e atividade",
        "en": "Fit between technology and task"
      },
      {
        "pt": "Transferência de conhecimento entre equipes",
        "en": "Knowledge transfer across teams"
      }
    ],
    "decisionAlternatives": [
      {
        "pt": "Trabalho humano",
        "en": "Human work"
      },
      {
        "pt": "Automação convencional",
        "en": "Conventional automation"
      },
      {
        "pt": "IA assistiva",
        "en": "AI-assisted work"
      },
      {
        "pt": "Agente especializado",
        "en": "Specialized agent"
      },
      {
        "pt": "Sistemas multiagentes",
        "en": "Multi-agent systems"
      }
    ],
    "principle": {
      "pt": "A escolha entre trabalho humano, automação convencional ou IA deve ser contextual, justificável e revisável — considerando também se o esforço de decidir compensa os benefícios.",
      "en": "Choosing between human work, conventional automation, or AI should be contextual, justifiable, and revisable — including whether the effort of deciding outweighs the benefits."
    },
    "currentStatus": {
      "pt": "Pesquisa independente em desenvolvimento. Piloto de busca bibliográfica realizado. Avaliação da matriz em campo ainda planejada.",
      "en": "Independent research in progress. Literature-search pilot completed. Field evaluation of the matrix is still planned."
    }
  }
};

export const publicDecisions: PublicEngineeringDecision[] = [
  {
    "slug": "accounting-data-tool-non-adoption",
    "category": "non_adoption",
    "title": {
      "pt": "Avaliação de tecnologia para dados contábeis: recomendação de não adoção",
      "en": "Evaluating a tool for accounting data: recommending non-adoption"
    },
    "context": {
      "pt": "Avaliação prévia à contratação de ferramenta para movimentação de dados contábeis sujeitos a auditoria.",
      "en": "Pre-procurement evaluation of a tool for moving audit-sensitive accounting data."
    },
    "problem": {
      "pt": "Confirmar se a ferramenta atendia aos requisitos de desempenho e conciliação exata de saldos antes de uma decisão de contratação.",
      "en": "Verify whether the tool met performance and exact balance reconciliation requirements before a procurement decision."
    },
    "constraints": {
      "pt": "Conciliação exata de saldos como requisito obrigatório em contexto sujeito a auditoria e controles SOX.",
      "en": "Exact balance reconciliation as a mandatory requirement in an audit-sensitive SOX context."
    },
    "alternatives": [
      {
        "pt": "Contratar com base apenas em demonstrações comerciais",
        "en": "Procure based solely on vendor demonstrations"
      },
      {
        "pt": "Conduzir prova de conceito com testes de desempenho e conciliação de saldos",
        "en": "Run a proof of concept testing performance and balance reconciliation"
      }
    ],
    "evaluationCriteria": [
      {
        "pt": "Requisito obrigatório: conciliação exata de saldos",
        "en": "Mandatory requirement: exact balance reconciliation"
      },
      {
        "pt": "Desempenho sob condições de teste",
        "en": "Performance under test workloads"
      },
      {
        "pt": "Custo recorrente e adequação ao contexto contábil",
        "en": "Recurring cost and fit for accounting workflows"
      }
    ],
    "decision": {
      "pt": "Recomendação de não adotar a ferramenta avaliada.",
      "en": "Recommendation against adopting the evaluated tool."
    },
    "justification": {
      "pt": "A prova de conceito de desempenho e conciliação de saldos fundamentou tecnicamente a recomendação contrária à adoção.",
      "en": "Performance and balance reconciliation testing in the proof of concept provided the technical basis for recommending against adoption."
    },
    "consequences": {
      "pt": "Decisão de investimento apoiada em evidências técnicas coletadas antes da contratação.",
      "en": "Procurement decision grounded in technical evidence gathered prior to contracting."
    },
    "learnings": [
      {
        "pt": "Testar requisitos obrigatórios em prova de conceito reduz decisões baseadas apenas em demonstrações comerciais.",
        "en": "Testing mandatory requirements in a proof of concept reduces reliance on sales demos."
      },
      {
        "pt": "Em dados contábeis, conciliação exata de saldos é condição básica antes de avaliar velocidade.",
        "en": "For accounting records, exact balance reconciliation comes before speed."
      }
    ]
  },
  {
    "slug": "rationalize-before-migrating-legacy-bi",
    "category": "architecture",
    "title": {
      "pt": "Racionalizar antes de migrar: evitar lift-and-shift de BI legado",
      "en": "Rationalize before migrating: avoiding legacy BI lift-and-shift"
    },
    "context": {
      "pt": "Levantamento em andamento de ambiente de BI legado na indústria com proposta de modernização para lakehouse no Databricks.",
      "en": "Ongoing assessment of a legacy manufacturing BI environment with a proposed Databricks lakehouse modernization."
    },
    "problem": {
      "pt": "Replicar relatórios diretamente perpetuaria regras duplicadas, linhagem opaca e ativos sem uso efetivo.",
      "en": "Replicating reports directly would carry forward duplicated rules, opaque lineage, and unused assets."
    },
    "constraints": {
      "pt": "Manter continuidade operacional enquanto regras de negócio são recuperadas a partir do código e validadas com áreas de negócio.",
      "en": "Maintain operational continuity while tracing business rules in code and validating findings with business teams."
    },
    "alternatives": [
      {
        "pt": "Migração direta 1:1 de relatórios",
        "en": "Direct 1:1 report lift-and-shift"
      },
      {
        "pt": "Reconstruir estruturas OLAP rígidas",
        "en": "Rebuild rigid OLAP structures"
      },
      {
        "pt": "Levantamento, auditoria cruzada (IA + revisão humana) e arquitetura proposta Medalhão/Kimball",
        "en": "Assessment, cross-audit (AI + human review), and proposed Medallion/Kimball architecture"
      }
    ],
    "evaluationCriteria": [
      {
        "pt": "Clareza das regras de negócio e linhagem",
        "en": "Clarity of business rules and lineage"
      },
      {
        "pt": "Custo contínuo de manutenção",
        "en": "Ongoing maintenance effort"
      },
      {
        "pt": "Governança da camada analítica proposta",
        "en": "Governance of the proposed analytics layer"
      }
    ],
    "decision": {
      "pt": "Racionalizar ativos primeiro, validar regras com áreas de negócio e propor camada Gold (Kimball) em Delta Lake com Unity Catalog.",
      "en": "Rationalize assets first, validate rules with business teams, and propose a Gold (Kimball) layer on Delta Lake with Unity Catalog."
    },
    "justification": {
      "pt": "Reduz redundância estrutural e evita migrar regras não validadas. O projeto segue em andamento.",
      "en": "Reduces structural redundancy and avoids migrating unvalidated rules. The engagement remains in progress."
    },
    "consequences": {
      "pt": "Maior clareza na etapa de levantamento e base validada para o planejamento da migração.",
      "en": "Stronger clarity during assessment and a validated foundation for migration planning."
    },
    "learnings": [
      {
        "pt": "Combinar ferramentas de IA com revisão humana acelera o levantamento sem abrir mão de validação com o negócio.",
        "en": "Combining AI tools with human review speeds up code tracing without skipping business validation."
      }
    ]
  },
  {
    "slug": "preserve-sap-semantics-vs-raw-scraping",
    "category": "architecture",
    "title": {
      "pt": "Preservar regras do ERP com CDS Views e SAP Datasphere",
      "en": "Preserving ERP rules with CDS Views and SAP Datasphere"
    },
    "context": {
      "pt": "Migração para SAP S/4HANA e implantação do SAP Datasphere para consumo analítico por finanças e operações.",
      "en": "SAP S/4HANA migration and SAP Datasphere rollout for finance and operations analytics."
    },
    "problem": {
      "pt": "Extrair tabelas físicas cruas exige reescrever regras complexas de negócio, estorno e hierarquias financeiras.",
      "en": "Extracting raw physical tables forces teams to rewrite complex business rules, reversals, and financial hierarchies."
    },
    "constraints": {
      "pt": "Preservar fidelidade contábil e alinhar definições entre finanças e operações sem duplicação lógica desnecessária.",
      "en": "Preserve accounting fidelity and align definitions across finance and operations without unnecessary logical duplication."
    },
    "alternatives": [
      {
        "pt": "Extração bruta de tabelas físicas",
        "en": "Raw extraction of physical ERP tables"
      },
      {
        "pt": "CDS Views e camada semântica no SAP Datasphere organizada em Spaces por domínio",
        "en": "CDS Views and semantic layer in SAP Datasphere organized in domain Spaces"
      }
    ],
    "evaluationCriteria": [
      {
        "pt": "Preservação das regras e hierarquias financeiras do ERP",
        "en": "Preservation of ERP business rules and financial hierarchies"
      },
      {
        "pt": "Organização de governança por domínio",
        "en": "Domain-based governance structure"
      },
      {
        "pt": "Esforço contínuo de manutenção",
        "en": "Ongoing maintenance effort"
      }
    ],
    "decision": {
      "pt": "Estruturar a camada semântica no SAP Datasphere com espaços por domínio, preservando as regras do S/4HANA para o consumo analítico.",
      "en": "Structure the semantic layer in SAP Datasphere using domain-specific spaces, preserving S/4HANA rules for downstream analytics."
    },
    "justification": {
      "pt": "Reduz retrabalho lógico na integração com ferramentas analíticas e mantém alinhamento com finanças e operações.",
      "en": "Reduces logical rework in analytics integration and keeps finance and operations aligned."
    },
    "consequences": {
      "pt": "Camada semântica organizada em Spaces por domínio no SAP Datasphere, integrada ao SAP S/4HANA.",
      "en": "Semantic layer organized in domain Spaces in SAP Datasphere, integrated with SAP S/4HANA."
    },
    "learnings": [
      {
        "pt": "Preservar regras e hierarquias na camada semântica do ERP simplifica o consumo analítico.",
        "en": "Preserving rules and hierarchies in the ERP semantic layer simplifies downstream analytics."
      }
    ]
  },
  {
    "slug": "metadata-driven-framework-vs-hand-coding",
    "category": "methodology",
    "title": {
      "pt": "Framework orientado a metadados vs desenvolvimento manual por fonte",
      "en": "Metadata-driven framework vs hand-coded pipeline per source"
    },
    "context": {
      "pt": "Construção de um lakehouse no Databricks do zero para um cliente dos EUA, integrando mais de 20 fontes SQL e APIs REST.",
      "en": "Greenfield Databricks lakehouse built for a US customer, integrating over 20 SQL and REST API sources."
    },
    "problem": {
      "pt": "Antes do framework, desenvolver um pipeline completo levava cerca de duas semanas por causa de código repetitivo em cada integração.",
      "en": "Before the framework, building an entire pipeline took about two weeks due to repetitive code in each integration."
    },
    "constraints": {
      "pt": "Equipe enxuta, múltiplas fontes com esquemas diferentes e necessidade de qualidade e auditoria consistentes.",
      "en": "Lean team, multiple sources with varying schemas, and need for consistent quality and audit logging."
    },
    "alternatives": [
      {
        "pt": "Notebooks manuais por fonte",
        "en": "Standalone hand-coded notebooks per source"
      },
      {
        "pt": "Conectores proprietários no-code",
        "en": "Proprietary no-code connectors"
      },
      {
        "pt": "Framework compartilhado em Python/PySpark orientado a metadados",
        "en": "Shared metadata-driven Python/PySpark framework"
      }
    ],
    "evaluationCriteria": [
      {
        "pt": "Esforço para configurar novas fontes compatíveis",
        "en": "Effort to configure newly supported sources"
      },
      {
        "pt": "Padronização de validações, deduplicação e auditoria",
        "en": "Standardization of validation, deduplication, and audit logging"
      },
      {
        "pt": "Flexibilidade e custo recorrente",
        "en": "Flexibility and recurring cost"
      }
    ],
    "decision": {
      "pt": "Centralizar validações de esquema, deduplicação, auditoria e gravação em Delta Lake em um framework compartilhado em PySpark.",
      "en": "Centralize schema validation, deduplication, audit logging, and Delta Lake writes in a shared PySpark framework."
    },
    "justification": {
      "pt": "Permitiu configurar uma fonte compatível em minutos (excluindo testes, homologação e implantação) mantendo governança e CI/CD.",
      "en": "Allowed configuring a supported source in minutes (excluding testing, UAT, and deployment) while keeping governance and CI/CD."
    },
    "consequences": {
      "pt": "Mais de 20 fontes integradas com código compartilhado e base padronizada para instruções reutilizáveis em desenvolvimento assistido por IA.",
      "en": "Over 20 sources integrated through shared code and a standardized base for reusable AI-assisted development instructions."
    },
    "learnings": [
      {
        "pt": "Padronização declarativa reduz retrabalho sem exigir conectores proprietários.",
        "en": "Declarative standardization reduces rework without relying on proprietary connectors."
      }
    ]
  }
];

export const publicCertifications: PublicCertificationItem[] = [
  {
    "id": "cert-db-ml",
    "vendor": "Databricks",
    "name": {
      "pt": "Machine Learning Associate",
      "en": "Machine Learning Associate"
    },
    "credentialType": "certification",
    "highlighted": true
  },
  {
    "id": "cert-db-genai",
    "vendor": "Databricks",
    "name": {
      "pt": "Generative AI Engineer Associate",
      "en": "Generative AI Engineer Associate"
    },
    "credentialType": "certification",
    "highlighted": true
  },
  {
    "id": "cert-db-de",
    "vendor": "Databricks",
    "name": {
      "pt": "Data Engineer Associate",
      "en": "Data Engineer Associate"
    },
    "credentialType": "certification",
    "highlighted": true
  },
  {
    "id": "cert-aws-saa",
    "vendor": "AWS",
    "name": {
      "pt": "Solutions Architect Associate",
      "en": "Solutions Architect Associate"
    },
    "credentialType": "certification",
    "highlighted": true
  },
  {
    "id": "cert-aws-ccp",
    "vendor": "AWS",
    "name": {
      "pt": "Cloud Practitioner",
      "en": "Cloud Practitioner"
    },
    "credentialType": "certification",
    "highlighted": false
  },
  {
    "id": "cert-dp-203",
    "vendor": "Microsoft",
    "code": "DP-203",
    "name": {
      "pt": "DP-203 — Azure Data Engineer Associate",
      "en": "DP-203 — Azure Data Engineer Associate"
    },
    "credentialType": "exam",
    "highlighted": true
  },
  {
    "id": "cert-dp-700",
    "vendor": "Microsoft",
    "code": "DP-700",
    "name": {
      "pt": "DP-700 — Fabric Data Engineer Associate",
      "en": "DP-700 — Fabric Data Engineer Associate"
    },
    "credentialType": "exam",
    "highlighted": true
  },
  {
    "id": "cert-dp-900",
    "vendor": "Microsoft",
    "code": "DP-900",
    "name": {
      "pt": "DP-900 — Azure Data Fundamentals",
      "en": "DP-900 — Azure Data Fundamentals"
    },
    "credentialType": "exam",
    "highlighted": false
  },
  {
    "id": "cert-sf-de",
    "vendor": "Snowflake",
    "name": {
      "pt": "Data Engineering",
      "en": "Data Engineering"
    },
    "credentialType": "training",
    "highlighted": false
  },
  {
    "id": "cert-sf-dw",
    "vendor": "Snowflake",
    "name": {
      "pt": "Data Warehouse",
      "en": "Data Warehouse"
    },
    "credentialType": "training",
    "highlighted": false
  },
  {
    "id": "cert-sap-abap",
    "vendor": "SAP (Stefanini)",
    "name": {
      "pt": "Desenvolvedor ABAP",
      "en": "ABAP Developer"
    },
    "credentialType": "training",
    "highlighted": false
  }
];
