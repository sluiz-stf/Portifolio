import type { PublicProject } from "../src/shared/types.js";

export const publicFeaturedProjects: PublicProject[] = [
  {
    "slug": "operations-control-center-predictive-maintenance",
    "title": {
      "pt": "Centro de Controle Operacional e Manutenção Preditiva",
      "en": "Operations Control Center & Predictive Maintenance"
    },
    "sector": {
      "pt": "Gestão de frotas e equipamentos pesados",
      "en": "Fleet Management & Heavy Equipment"
    },
    "stage": "production",
    "domain": "data_engineering",
    "featured": true,
    "summary": {
      "pt": "Criei a metodologia do centro de controle e liderei a implantação da primeira torre, dedicada à manutenção preditiva de equipamentos pesados em Databricks.",
      "en": "I designed the control center methodology and led the production rollout of its first workstream, predictive maintenance for heavy equipment on Databricks."
    },
    "context": {
      "pt": "Operação de equipamentos pesados de alto valor utilizando dados de telemetria e sensores em múltiplos canteiros. A metodologia previu cinco frentes operacionais, com a primeira torre — manutenção — efetivamente colocada em produção. É uma entrega relacionada à plataforma de telemetria veicular em produção.",
      "en": "High-value heavy equipment operations using telemetry and sensor data across multiple work sites. The methodology outlined five operational workstreams, with the first workstream — maintenance — deployed to production. It is related to the production vehicle telemetry platform delivery."
    },
    "problem": {
      "pt": "Equipamentos de grande porte têm custos operacionais elevados e risco relevante quando ocorrem falhas inesperadas. O desafio era usar dados de telemetria e sensores para apoiar decisões de intervenção de manutenção e reduzir a exposição a paradas não programadas.",
      "en": "Heavy equipment carries high operating costs and significant exposure to unexpected failures. The challenge was to use telemetry and sensor data to support maintenance intervention decisions and reduce exposure to unplanned downtime."
    },
    "role": {
      "pt": "Autora da metodologia, desenvolvedora do MVP inicial e líder técnica da primeira torre (manutenção) em produção.",
      "en": "Methodology author, initial MVP developer, and technical lead for the first workstream (maintenance) in production."
    },
    "team": {
      "pt": "Atuação multidisciplinar integrando engenharia de dados, operações de manutenção e área comercial.",
      "en": "Multidisciplinary team spanning data engineering, maintenance operations, and commercial stakeholders."
    },
    "constraints": {
      "pt": "Necessidade de lidar com fontes heterogêneas de telemetria, validar viabilidade na torre de manutenção antes de expandir para as demais frentes e adaptar a interface às telas físicas da sala de controle.",
      "en": "Heterogeneous telemetry feeds, need to validate the maintenance workstream before expanding to additional workstreams, and display constraints on physical control room screens."
    },
    "architecture": {
      "pt": "Pipelines analíticos em Databricks sobre camada curada de telemetria e sensores, gerando indicadores e análises preditivas para apoiar a programação de manutenção. As métricas de escala da ingestão pertencem à plataforma de telemetria relacionada.",
      "en": "Databricks analytical pipelines over curated telemetry and sensor layers, generating indicators and predictive analyses to support maintenance scheduling. Ingestion scale metrics belong to the related telemetry platform delivery."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Solução SaaS fechada de prateleira",
          "en": "Closed off-the-shelf SaaS control center"
        },
        "description": {
          "pt": "Aquisição de plataforma proprietária para gestão de frotas.",
          "en": "Purchasing a proprietary fleet management platform."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Custo elevado e baixa flexibilidade para incorporar regras específicas de equipamentos pesados e múltiplos provedores de telemetria.",
          "en": "High licensing cost and limited flexibility to incorporate heavy-equipment rules across multiple telemetry providers."
        }
      },
      {
        "name": {
          "pt": "Implantação simultânea das cinco frentes",
          "en": "Simultaneous rollout of all five workstreams"
        },
        "description": {
          "pt": "Construir todas as frentes operacionais previstas ao mesmo tempo.",
          "en": "Building all five planned operational workstreams in parallel from day one."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Aumentaria risco de escopo e atrasaria a validação prática junto à operação.",
          "en": "Would increase scope risk and delay practical operational validation."
        }
      },
      {
        "name": {
          "pt": "Metodologia modular iniciando pela torre de manutenção",
          "en": "Modular methodology starting with the maintenance workstream"
        },
        "description": {
          "pt": "Estruturar cinco frentes previstas, validar o MVP em Databricks em cerca de quatro semanas e levar a primeira torre (manutenção) à produção.",
          "en": "Outline five planned workstreams, validate a Databricks MVP in about four weeks, and roll out the first workstream (maintenance) to production."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Conectou descoberta do problema, viabilidade técnica, operação real e proposta comercial de forma controlada.",
          "en": "Connected problem discovery, technical feasibility, production operation, and commercial proposal development in a controlled sequence."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Separação clara entre as cinco frentes operacionais previstas na metodologia e as cinco etapas analíticas de evolução.",
        "en": "Separated the five planned operational workstreams from the five analytical maturity stages."
      },
      {
        "pt": "Entrega de MVP funcional em Databricks em cerca de quatro semanas como marco anterior à entrada em produção da primeira torre.",
        "en": "Delivered a working Databricks MVP in about four weeks as an earlier milestone before rolling out the first workstream to production."
      },
      {
        "pt": "Priorização da telemetria direta de sensores após identificar distorções em apontamentos manuais de horímetro.",
        "en": "Prioritized direct sensor telemetry after manual engine-hour readings proved unreliable."
      },
      {
        "pt": "Adaptação do layout da interface às telas físicas da sala de controle para leitura pela equipe de operação.",
        "en": "Adapted the interface layout to the physical control room displays for operator readability."
      }
    ],
    "implementation": {
      "pt": "Primeira torre (manutenção) implantada em produção sobre Databricks, após validação do MVP inicial entregue em cerca de quatro semanas. As demais quatro frentes permanecem previstas na metodologia.",
      "en": "First workstream (maintenance) deployed to production on Databricks following the initial MVP built in about four weeks. The remaining four workstreams are planned within the methodology."
    },
    "technologies": [
      "Databricks",
      "PySpark",
      "Delta Lake",
      "SQL",
      "Power BI",
      "Predictive Analytics"
    ],
    "outcomes": {
      "pt": "Primeira torre (manutenção) em produção apoiando decisões de intervenção com dados de sensores e interface adaptada à sala de controle, além da proposta técnica e comercial de expansão.",
      "en": "First workstream (maintenance) running in production supporting intervention decisions with sensor data and control room displays, alongside the technical and commercial expansion proposal."
    },
    "measurementMethod": {
      "pt": "Acompanhamento qualitativo da entrega do MVP inicial, operação da primeira torre em produção e confiabilidade operacional das leituras de telemetria.",
      "en": "Qualitative tracking of the initial MVP milestone, production operation of the first workstream, and operational reliability of telemetry readings."
    },
    "limitations": {
      "pt": "Apenas a primeira torre (manutenção) está em produção; as outras quatro frentes permanecem previstas na metodologia.",
      "en": "Only the first workstream (maintenance) is in production; the remaining four workstreams remain planned within the methodology."
    },
    "lessonsLearned": [
      {
        "pt": "Leituras diretas dos sensores evitam distorções presentes em apontamentos manuais de horímetro.",
        "en": "Direct sensor readings avoid distortions introduced by manual engine-hour logging."
      },
      {
        "pt": "A operação real em sala de controle exige adaptar a interface às telas físicas utilizadas pela equipe.",
        "en": "Real control room operation requires adapting the interface to the physical displays used by operators."
      }
    ],
    "reusability": {
      "pt": "Metodologia modular aplicável às demais frentes previstas e a outros contextos intensivos em ativos.",
      "en": "Modular methodology applicable to the remaining planned workstreams and other asset-intensive contexts."
    },
    "indicators": [
      {
        "id": "ind-cco-workstreams",
        "label": {
          "pt": "frentes previstas (1 em produção)",
          "en": "planned workstreams (1 in production)"
        },
        "displayText": {
          "pt": "5",
          "en": "5"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Cinco frentes previstas na metodologia; somente a primeira torre (manutenção) entrou em produção.",
          "en": "Five workstreams outlined in the methodology; only the first workstream (maintenance) was deployed to production."
        }
      },
      {
        "id": "ind-cco-mvp",
        "label": {
          "pt": "para o primeiro MVP",
          "en": "to first MVP"
        },
        "displayText": {
          "pt": "~4 semanas",
          "en": "~4 weeks"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Tempo aproximado da descoberta ao primeiro MVP funcional em Databricks (marco anterior à produção).",
          "en": "Approximate time from discovery to the first working Databricks MVP (milestone prior to production rollout)."
        }
      }
    ],
    "tags": [
      "Databricks",
      "Predictive Maintenance",
      "Decision Intelligence",
      "Methodology",
      "USP/ESALQ",
      "Production"
    ],
    "featuredOrder": 1,
    "isAcademicHighlight": true,
    "myContribution": {
      "pt": "Em cerca de quatro semanas, entreguei o primeiro MVP funcional em Databricks. Depois, colocamos a torre de manutenção em produção. Quando identificamos distorções nos apontamentos manuais de horímetro, priorizamos a telemetria dos sensores. Adaptamos também a interface às telas físicas da sala de controle para facilitar a leitura pela equipe de operação. Apoiei a elaboração da proposta técnica e comercial de expansão.",
      "en": "I delivered the first working MVP on Databricks in about four weeks. We subsequently deployed the maintenance workstream to production. When manual engine-hour readings proved unreliable, we prioritized direct sensor telemetry. We also adapted the interface to the control room displays so operators could read it more easily. I contributed to the technical and commercial proposal for expansion."
    },
    "diagramConceptLocalized": {
      "pt": "[Telemetria e Sensores dos Equipamentos]\n  └──> [Camada Curada no Databricks (Horímetro de Sensores e Condições)]\n        └──> [5 Etapas Analíticas: Descritiva → Diagnóstica → Preditiva → Prescritiva → Melhoria Contínua]\n              └──> [Torre 1 em Produção: Manutenção Preditiva e Interface da Sala de Controle]",
      "en": "[Equipment Telemetry & Sensors]\n  └──> [Databricks Curated Layer (Sensor Engine Hours & Conditions)]\n        └──> [5 Analytical Stages: Descriptive → Diagnostic → Predictive → Prescriptive → Continuous Improvement]\n              └──> [Workstream 1 in Production: Predictive Maintenance & Control Room Displays]"
    },
    "methodologyStages": [
      {
        "stage": {
          "pt": "Descritiva",
          "en": "Descriptive"
        },
        "objective": {
          "pt": "Compreender o comportamento dos equipamentos.",
          "en": "Understand equipment behavior and operational performance."
        }
      },
      {
        "stage": {
          "pt": "Diagnóstica",
          "en": "Diagnostic"
        },
        "objective": {
          "pt": "Investigar fatores associados às falhas e ineficiências.",
          "en": "Investigate factors associated with failures and inefficiencies."
        }
      },
      {
        "stage": {
          "pt": "Preditiva",
          "en": "Predictive"
        },
        "objective": {
          "pt": "Antecipar possíveis necessidades de manutenção.",
          "en": "Anticipate potential maintenance requirements."
        }
      },
      {
        "stage": {
          "pt": "Prescritiva",
          "en": "Prescriptive"
        },
        "objective": {
          "pt": "Apoiar decisões de intervenção considerando riscos e condições operacionais.",
          "en": "Support intervention decisions based on risk and operating conditions."
        }
      },
      {
        "stage": {
          "pt": "Melhoria contínua",
          "en": "Continuous Improvement"
        },
        "objective": {
          "pt": "Monitorar resultados e aperfeiçoar os processos.",
          "en": "Monitor outcomes and refine operational processes."
        }
      }
    ],
    "decisionIntelligenceNote": {
      "pt": "O projeto apoia uma decisão operacional concreta: identificar quando uma intervenção de manutenção é justificável, equilibrando risco de falha, disponibilidade, custo e produtividade.",
      "en": "The project supports a concrete operational decision: determining when a maintenance intervention is justified by balancing failure risk, availability, cost, and productivity."
    },
    "academicHighlight": {
      "pt": "Tema do TCC do MBA • USP/ESALQ (2022–2024).",
      "en": "MBA capstone project • USP/ESALQ (2022–2024)."
    },
    "evidenceNote": {
      "pt": "Primeira torre em produção (manutenção). As cinco frentes previstas na metodologia são distintas das cinco etapas analíticas; apenas a primeira frente entrou em operação.",
      "en": "First workstream in production (maintenance). The five planned operational workstreams are distinct from the five analytical stages; only the first workstream is in production."
    },
    "relatedProjectSlug": "vehicle-telemetry-lakehouse-platform",
    "relatedProjectLabel": {
      "pt": "Ver entrega relacionada: Plataforma de telemetria em produção",
      "en": "See related delivery: Production Telemetry Platform"
    }
  },
  {
    "slug": "enterprise-data-platform-pipeline-framework",
    "title": {
      "pt": "Lakehouse em Databricks e framework de ingestão",
      "en": "Databricks Lakehouse & Reusable Ingestion Framework"
    },
    "sector": {
      "pt": "Serviços industriais (EUA)",
      "en": "Industrial Services (US)"
    },
    "stage": "completed",
    "domain": "architecture_cloud",
    "featured": true,
    "summary": {
      "pt": "Construí um framework em PySpark que padronizou a integração de mais de 20 fontes SQL e APIs REST em um lakehouse no Databricks para um cliente dos EUA.",
      "en": "I built a reusable PySpark framework that standardized ingestion from over 20 SQL and REST API sources into a Databricks lakehouse for a US customer."
    },
    "context": {
      "pt": "Organização de serviços industriais nos EUA sem plataforma consolidada de dados, precisando integrar fontes operacionais heterogêneas em um lakehouse governado.",
      "en": "US industrial services organization without a consolidated data platform, needing to integrate heterogeneous operational sources into a governed lakehouse."
    },
    "problem": {
      "pt": "Desenvolver um pipeline completo levava cerca de duas semanas por conta de código repetitivo para conexões, validações, deduplicação, auditoria e cargas em Delta Lake.",
      "en": "Building an entire pipeline previously took about two weeks due to repetitive code for connections, validation, deduplication, audit logging, and Delta Lake writes."
    },
    "role": {
      "pt": "Principal desenvolvedora da plataforma (atuação direta em inglês com o cliente).",
      "en": "Primary platform developer (direct collaboration with the customer in English)."
    },
    "team": {
      "pt": "Colaboração direta com engenharia e áreas de negócio do cliente internacional.",
      "en": "Direct collaboration with the customer’s engineering and business teams."
    },
    "constraints": {
      "pt": "Equipe enxuta, esquemas distintos entre bancos SQL e APIs REST e necessidade de manutenção sustentável.",
      "en": "Lean engineering team, varying schemas across SQL databases and REST APIs, and maintainability requirements."
    },
    "architecture": {
      "pt": "Framework orientado a metadados em Python/PySpark no Databricks: configurações declarativas (JSON/YAML) acionam ingestão, validação de esquema, deduplicação, auditoria e gravação em Delta Lake, com CI/CD, qualidade e governança. Exploração com Databricks Genie foi tratada como protótipo.",
      "en": "Metadata-driven Python/PySpark framework on Databricks: declarative JSON/YAML configurations trigger ingestion, schema validation, deduplication, audit logging, and Delta Lake writes with CI/CD, data quality, and governance. Databricks Genie exploration remained a prototype in this case."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Desenvolvimento manual por fonte",
          "en": "Hand-coded pipeline per source"
        },
        "description": {
          "pt": "Criar notebooks PySpark independentes para cada nova integração.",
          "en": "Writing standalone PySpark notebooks for each new integration."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Repetição elevada, baixa padronização e manutenção mais custosa para uma equipe enxuta.",
          "en": "High repetition, inconsistent standards, and heavier maintenance for a lean team."
        }
      },
      {
        "name": {
          "pt": "Conectores proprietários SaaS",
          "en": "Proprietary SaaS connectors"
        },
        "description": {
          "pt": "Contratar conectores no-code externos.",
          "en": "Adopting external no-code connector subscriptions."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Custo recorrente maior e menos flexibilidade para regras próprias de qualidade e governança.",
          "en": "Higher recurring cost and less flexibility for custom quality and governance rules."
        }
      },
      {
        "name": {
          "pt": "Framework orientado a metadados no Databricks",
          "en": "Metadata-driven framework on Databricks"
        },
        "description": {
          "pt": "Biblioteca compartilhada controlada por arquivos declarativos.",
          "en": "Shared library driven by declarative configuration files."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Padronizou o código comum e permitiu configurar novas fontes compatíveis em minutos, com suporte a instruções reutilizáveis para desenvolvimento assistido por IA.",
          "en": "Standardized shared logic and allowed supported sources to be configured in minutes, backed by reusable instructions for AI-assisted development."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Centralização de validações de esquema, deduplicação, auditoria e gravação em Delta Lake em código compartilhado Python/PySpark.",
        "en": "Centralized schema validation, deduplication, audit logging, and Delta Lake writes into shared Python/PySpark code."
      },
      {
        "pt": "Uso de CI/CD, verificações de qualidade, governança e instruções reutilizáveis para desenvolvimento assistido por IA.",
        "en": "Adopted CI/CD, data quality checks, governance, and reusable instructions for AI-assisted development."
      },
      {
        "pt": "Exploração inicial com Databricks Genie mantida claramente como protótipo.",
        "en": "Kept Databricks Genie exploration explicitly scoped as a prototype."
      }
    ],
    "implementation": {
      "pt": "Plataforma construída de ponta a ponta sobre Databricks, PySpark, Delta Lake e SQL, com CI/CD e framework reutilizável adotado na integração das fontes.",
      "en": "End-to-end platform built on Databricks, PySpark, Delta Lake, and SQL with CI/CD and a reusable framework powering source integration."
    },
    "technologies": [
      "Databricks",
      "PySpark",
      "Delta Lake",
      "Python",
      "SQL",
      "REST APIs",
      "CI/CD",
      "Databricks Genie"
    ],
    "outcomes": {
      "pt": "Mais de 20 fontes SQL e APIs REST padronizadas no lakehouse, com configuração declarativa em minutos para fontes compatíveis. As cerca de duas semanas referem-se ao ciclo histórico de desenvolvimento de um pipeline completo antes do framework.",
      "en": "Over 20 SQL and REST API sources standardized in the lakehouse, with declarative configuration taking minutes for supported sources. The historical two-week figure refers to building an entire pipeline before the framework existed."
    },
    "measurementMethod": {
      "pt": "Inventário de conectores entregues e comparação contextual entre o esforço histórico de desenvolvimento completo e a etapa de configuração declarativa no framework.",
      "en": "Connector inventory and contextual comparison between historical full-pipeline development and the framework’s declarative configuration step."
    },
    "limitations": {
      "pt": "A configuração em minutos aplica-se a fontes compatíveis com o framework e não inclui testes, homologação ou implantação em produção. A exploração com Databricks Genie permaneceu em estágio de protótipo.",
      "en": "Configuration in minutes applies to framework-compatible sources and excludes testing, UAT, and production deployment. Databricks Genie exploration remained at prototype stage."
    },
    "lessonsLearned": [
      {
        "pt": "Automatizar o código repetitivo de ingestão reduz retrabalho e sustenta padrões de qualidade e auditoria.",
        "en": "Automating repetitive ingestion boilerplate cuts rework and enforces quality and audit standards."
      },
      {
        "pt": "Instruções reutilizáveis e revisão humana tornam o desenvolvimento assistido por IA mais consistente em bases padronizadas.",
        "en": "Reusable instructions and human review make AI-assisted development more consistent on standardized codebases."
      }
    ],
    "reusability": {
      "pt": "Framework aplicável a plataformas greenfield e integrações recorrentes com múltiplas fontes SQL e APIs REST.",
      "en": "Reusable across greenfield platforms and recurring multi-source SQL and REST API integrations."
    },
    "indicators": [
      {
        "id": "ind-fw-sources",
        "label": {
          "pt": "fontes integradas",
          "en": "integrated data sources"
        },
        "displayText": {
          "pt": "Mais de 20",
          "en": "20+"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Contagem de fontes SQL e APIs REST padronizadas no framework.",
          "en": "Count of SQL and REST API sources standardized with the framework."
        }
      },
      {
        "id": "ind-fw-speed",
        "label": {
          "pt": "para configurar uma fonte compatível",
          "en": "to configure a supported source"
        },
        "displayText": {
          "pt": "Minutos",
          "en": "Minutes"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Etapa de configuração declarativa de uma fonte compatível (não inclui testes, homologação nem implantação). Contexto histórico: antes do framework, um pipeline completo levava cerca de duas semanas.",
          "en": "Declarative configuration step for a supported source (excludes testing, UAT, and deployment). Historical context: building an entire pipeline previously took about two weeks."
        }
      }
    ],
    "tags": [
      "Databricks",
      "PySpark",
      "Metadata-Driven",
      "Delta Lake",
      "Framework",
      "CI/CD",
      "International"
    ],
    "featuredOrder": 3,
    "myContribution": {
      "pt": "Fui a principal desenvolvedora da plataforma, criada do zero em contato direto com o cliente em inglês. Antes, desenvolver um pipeline completo levava cerca de duas semanas. Com o framework pronto, configurar uma nova fonte compatível passou a levar minutos. O código compartilhado trata validações de esquema, deduplicação, auditoria e gravação em Delta Lake.",
      "en": "As the platform’s primary developer, I worked directly with the customer in English to build the lakehouse from the ground up. Building an entire pipeline previously took about two weeks. Once the framework was in place, configuring a compatible source took minutes. Shared code handles schema validation, deduplication, audit logging, and Delta Lake writes."
    },
    "diagramConceptLocalized": {
      "pt": "[Configuração Declarativa / Metadados (Fonte, Destino, Chaves, Regras)]\n  └──> [Framework Reutilizável em PySpark]\n        └──> [Validação de Esquema, Deduplicação, Auditoria e Escrita em Delta Lake]\n              └──> [CI/CD, Qualidade e Governança + Protótipo com Databricks Genie]",
      "en": "[Declarative Config / Metadata (Source, Target, Keys, Rules)]\n  └──> [Reusable PySpark Framework]\n        └──> [Schema Validation, Deduplication, Audit Logging & Delta Lake Writes]\n              └──> [CI/CD, Quality & Governance + Databricks Genie Prototype]"
    }
  },
  {
    "slug": "recurring-incident-analytics-genai",
    "title": {
      "pt": "Databricks Genie em produção para análise de incidentes recorrentes",
      "en": "Databricks Genie in Production for Recurring Incident Analysis"
    },
    "sector": {
      "pt": "Varejo internacional",
      "en": "International Retail"
    },
    "stage": "production",
    "domain": "genai_agents",
    "featured": true,
    "featuredOrder": 4,
    "summary": {
      "pt": "Desenvolvi o cliente Python, as ferramentas de configuração e os testes automatizados do Genie. Nossa equipe implantou o framework e a aplicação em produção no varejo.",
      "en": "I built the Python client, configuration tools, and automated benchmarks for Genie. Our team deployed both the framework and the application for a retail customer."
    },
    "context": { "pt": "", "en": "" },
    "problem": { "pt": "", "en": "" },
    "role": { "pt": "", "en": "" },
    "team": { "pt": "", "en": "" },
    "constraints": { "pt": "", "en": "" },
    "architecture": { "pt": "", "en": "" },
    "evaluatedOptions": [],
    "technicalDecisions": [],
    "implementation": { "pt": "", "en": "" },
    "technologies": [
      "Databricks",
      "Databricks Genie",
      "Python",
      "SQL",
      "Data Modeling",
      "Generative AI"
    ],
    "outcomes": { "pt": "", "en": "" },
    "measurementMethod": { "pt": "", "en": "" },
    "limitations": { "pt": "", "en": "" },
    "lessonsLearned": [],
    "reusability": { "pt": "", "en": "" },
    "editorialSections": [
      {
        "id": "problem-delivery",
        "title": {
          "pt": "Problema e entrega",
          "en": "Problem and delivery"
        },
        "body": {
          "pt": "Para priorizar incidentes recorrentes, gestores precisavam solicitar análises e aguardar consultas manuais. Em uma equipe de cinco profissionais, desenvolvi uma solução com o Databricks Genie que permite investigar recorrência, estimar custos de remediação e selecionar problemas para análise de causa raiz. Dos 36.194 incidentes analisados, 97,8% eram recorrentes. Estimamos o custo de remediação desses casos em cerca de US$ 885 mil, com base em uma taxa padrão por incidente. Priorizamos três problemas para investigação.",
          "en": "Service managers relied on ticket requests and manual queries to prioritize recurring incidents. As part of a five-person team, I developed a Databricks Genie application that helps managers investigate recurring issues, estimate remediation costs, and select problems for root cause analysis. Of the 36,194 incidents we analyzed, 97.8% were recurring. Using a standard rate per incident, we estimated that these recurring incidents cost about US$885K to remediate. We prioritized three issues for investigation."
        }
      },
      {
        "id": "engineering-contribution",
        "highlight": true,
        "title": {
          "pt": "Minha contribuição em engenharia",
          "en": "My engineering contribution"
        },
        "body": {
          "pt": "Desenvolvi individualmente o cliente Python para a API de conversação do Genie e os scripts para exportar, versionar e aplicar configurações. Modelei os dados, escrevi SQL, configurei as instruções do agente e validei as respostas. Participei da apresentação da solução aos executivos.",
          "en": "I independently developed the Python client for the Genie Conversation API and the scripts to export, version, and apply configurations. I modeled the data, wrote SQL, configured the agent’s instructions, validated answers, and helped present the solution to executives."
        }
      },
      {
        "id": "architecture-decision",
        "title": {
          "pt": "Decisão de arquitetura",
          "en": "Architecture decision"
        },
        "body": {
          "pt": "Transferi regras de negócio das instruções do agente para views SQL. Assim, o Genie podia consultar cálculos definidos na camada de dados sem precisar reconstruí-los em cada resposta.",
          "en": "I moved business rules from the agent’s instructions into SQL views. Genie could then query calculations defined in the data layer without reconstructing them for every answer."
        }
      },
      {
        "id": "evaluation-operations",
        "title": {
          "pt": "Avaliação e operação",
          "en": "Evaluation and operations"
        },
        "body": {
          "pt": "Criei uma metodologia de avaliação que repete as mesmas perguntas e compara o SQL gerado e a variação dos resultados numéricos. Examinei também as respostas em relação às regras de negócio. O SQL pode mudar sem alterar o resultado, e a estabilidade sozinha não comprova que a resposta esteja correta. A equipe colocou em produção tanto o framework quanto a aplicação.",
          "en": "I designed an automated evaluation method that repeats questions and compares the generated SQL and numerical results across runs. I also checked answers against business rules. Different queries can produce the same result, and consistent answers can still be wrong. Our team deployed both the framework and the application to production."
        }
      }
    ],
    "dualFlowDiagram": {
      "flows": [
        {
          "id": "usage",
          "label": {
            "pt": "Uso",
            "en": "Usage"
          },
          "tracks": [
            {
              "nodes": [
                { "pt": "Gestor", "en": "Service manager" },
                { "pt": "pergunta em linguagem natural", "en": "natural language question" },
                { "pt": "Genie", "en": "Genie" },
                { "pt": "views SQL", "en": "SQL views" },
                { "pt": "resposta para apoiar a investigação", "en": "answer to support investigation" }
              ]
            }
          ]
        },
        {
          "id": "engineering",
          "label": {
            "pt": "Engenharia",
            "en": "Engineering"
          },
          "tracks": [
            {
              "bidirectional": true,
              "nodes": [
                { "pt": "Scripts de exportação e aplicação", "en": "Export and deployment scripts" },
                { "pt": "configurações versionadas", "en": "versioned configurations" }
              ]
            },
            {
              "nodes": [
                { "pt": "Cliente Python", "en": "Python client" },
                { "pt": "perguntas repetidas", "en": "repeated questions" },
                { "pt": "comparação de SQL e resultados", "en": "comparison of SQL and results" },
                { "pt": "revisão humana", "en": "human review" }
              ]
            }
          ]
        }
      ]
    },
    "indicators": [
      {
        "id": "ind-gen-volume",
        "label": {
          "pt": "incidentes na análise inicial",
          "en": "incidents in initial assessment"
        },
        "displayText": {
          "pt": "36.194",
          "en": "36,194"
        },
        "evidenceType": "measured",
        "isQualitative": false
      },
      {
        "id": "ind-gen-recurrence",
        "label": {
          "pt": "dos incidentes eram recorrentes",
          "en": "of incidents were recurring"
        },
        "displayText": {
          "pt": "97,8%",
          "en": "97.8%"
        },
        "evidenceType": "measured",
        "isQualitative": false
      },
      {
          "id": "ind-gen-cost",
        "label": {
          "pt": "custo estimado de remediação dos incidentes recorrentes",
          "en": "estimated remediation cost for recurring incidents"
        },
        "displayText": {
          "pt": "US$ 885 mil",
          "en": "US$885K"
        },
        "evidenceType": "estimated",
        "isQualitative": false
      },
      {
        "id": "ind-gen-candidates",
        "label": {
          "pt": "problemas priorizados para investigação",
          "en": "issues prioritized for investigation"
        },
        "displayText": {
          "pt": "3",
          "en": "3"
        },
        "evidenceType": "measured",
        "isQualitative": false
      }
    ],
    "tags": [
      "Databricks Genie",
      "Python",
      "SQL",
      "Production",
      "Evaluation",
      "Data Modeling"
    ]
  },
  {
    "slug": "establishing-data-science-practice",
    "title": {
      "pt": "Estruturação da área de Ciência de Dados",
      "en": "Building a Data Science Practice"
    },
    "sector": {
      "pt": "Educação superior",
      "en": "Higher Education"
    },
    "stage": "completed",
    "domain": "leadership_business",
    "featured": false,
    "summary": {
      "pt": "Identifiquei a oportunidade, apoiei a proposta aprovada e conduzi com a diretoria a priorização de mais de 20 iniciativas de ciência de dados.",
      "en": "I identified the opportunity, helped secure project approval, and worked with executives to prioritize more than 20 data science initiatives."
    },
    "context": {
      "pt": "Instituição de ensino superior buscando estruturar uma área interna de ciência de dados conectada às decisões da diretoria.",
      "en": "Higher education institution building an internal data science capability aligned with executive decisions."
    },
    "problem": {
      "pt": "Faltavam equipe dedicada, método padronizado para projetos de Machine Learning e critérios claros para priorizar iniciativas.",
      "en": "Lack of a dedicated team, standardized ML project method, and clear criteria for prioritizing initiatives."
    },
    "role": {
      "pt": "Liderança técnica, consultoria, desenho de método e apoio comercial.",
      "en": "Technical leadership, consulting, methodology design, and commercial support."
    },
    "team": {
      "pt": "Formação e mentoria técnica da equipe interna do cliente em conjunto com lideranças executivas.",
      "en": "Team enablement and technical mentoring alongside executive stakeholders."
    },
    "constraints": {
      "pt": "Equilibrar construção da equipe interna, alinhamento com a diretoria e primeiras entregas práticas de Machine Learning.",
      "en": "Balancing internal capability building, executive alignment, and early ML deliveries."
    },
    "architecture": {
      "pt": "Método reutilizável de descoberta, priorização e condução de projetos de Machine Learning, aplicado em frentes como previsão de evasão estudantil, qualificação de leads e recomendação de conteúdo.",
      "en": "Reusable ML discovery, prioritization, and delivery method applied to initiatives including student attrition prediction, lead scoring, and content recommendation."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Entregar modelos avulsos sem formar equipe",
          "en": "Deliver isolated models without team enablement"
        },
        "description": {
          "pt": "Atuar somente com entregas pontuais de consultoria.",
          "en": "Focusing solely on one-off consulting deliverables."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Criaria dependência contínua sem estruturar capacidade interna.",
          "en": "Would create ongoing dependency without building internal capability."
        }
      },
      {
        "name": {
          "pt": "Estruturar área, método e entregas prioritárias em paralelo",
          "en": "Build practice, method, and priority cases in parallel"
        },
        "description": {
          "pt": "Combinar governança, mentoria e desenvolvimento de casos selecionados.",
          "en": "Combining governance, mentoring, and prioritized ML deliveries."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Construiu autonomia técnica enquanto entregava aplicações priorizadas pela diretoria.",
          "en": "Built internal technical autonomy while delivering executive-prioritized applications."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Apoio comercial desde a identificação da oportunidade até a proposta aprovada.",
        "en": "Commercial collaboration from opportunity discovery through approved proposal."
      },
      {
        "pt": "Definição de perfis, mentoria técnica e método reutilizável para projetos de Machine Learning.",
        "en": "Defined team profiles, technical mentoring, and a reusable ML project method."
      },
      {
        "pt": "Priorização de mais de 20 iniciativas em conjunto com a diretoria.",
        "en": "Prioritized over 20 initiatives alongside executive stakeholders."
      }
    ],
    "implementation": {
      "pt": "A prática priorizou e orientou aplicações específicas, incluindo o estudo de previsão de evasão estudantil.",
      "en": "The practice prioritized and guided specific applications, including the student attrition prediction case."
    },
    "technologies": [
      "Python",
      "Machine Learning",
      "SQL",
      "Executive Prioritization",
      "Mentoring",
      "Pre-sales Support"
    ],
    "outcomes": {
      "pt": "Área interna estruturada com perfis definidos, método padronizado e carteira de mais de 20 iniciativas priorizadas junto à diretoria.",
      "en": "Internal practice established with defined profiles, a standardized method, and a portfolio of 20+ initiatives prioritized with executives."
    },
    "measurementMethod": {
      "pt": "Acompanhamento qualitativo da estruturação da equipe, método e carteira priorizada.",
      "en": "Qualitative tracking of team enablement, method adoption, and prioritized backlog."
    },
    "limitations": {
      "pt": "",
      "en": ""
    },
    "lessonsLearned": [
      {
        "pt": "Critérios explícitos de priorização junto à diretoria ajudam a direcionar energia técnica para problemas relevantes.",
        "en": "Explicit executive prioritization criteria help focus engineering effort on relevant problems."
      }
    ],
    "reusability": {
      "pt": "Método reutilizável para criar ou reorganizar capacidades internas de ciência de dados.",
      "en": "Reusable method for establishing or reorganizing internal data science capabilities."
    },
    "indicators": [
      {
        "id": "ind-ds-init",
        "label": {
          "pt": "iniciativas priorizadas com a diretoria",
          "en": "initiatives prioritized with executives"
        },
        "displayText": {
          "pt": "Mais de 20",
          "en": "20+"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Contagem das iniciativas priorizadas em conjunto com a diretoria.",
          "en": "Count of initiatives prioritized with executive stakeholders."
        }
      }
    ],
    "tags": [
      "Technical Leadership",
      "Data Science",
      "Business Development",
      "ML Method",
      "Mentoring"
    ],
    "myContribution": {
      "pt": "Identifiquei a oportunidade e apoiei a proposta aprovada, defini os perfis profissionais, orientei tecnicamente a formação do time do cliente, criei o método de projetos de ML e conduzi com a diretoria a priorização de mais de 20 iniciativas.",
      "en": "I identified the opportunity and supported the approved proposal, defined target profiles, mentored the client team, created the ML project method, and worked with executives to prioritize more than 20 initiatives."
    },
    "diagramConceptLocalized": {
      "pt": "[Identificação da Oportunidade e Proposta Aprovada]\n  └──> [Definição de Perfis e Mentoria Técnica]\n        └──> [Método de Projetos de ML + Priorização de 20+ Iniciativas com a Diretoria]\n              └──> [Aplicação Específica: Previsão de Evasão Estudantil e outras frentes]",
      "en": "[Opportunity Discovery & Approved Proposal]\n  └──> [Team Profiles & Technical Mentoring]\n        └──> [ML Project Method + Executive Prioritization of 20+ Initiatives]\n              └──> [Specific Application: Student Attrition Prediction & related efforts]"
    },
    "relatedProjectSlug": "higher-education-attrition-modeling",
    "relatedProjectLabel": {
      "pt": "Ver aplicação específica: Previsão de evasão estudantil",
      "en": "See specific application: Student Attrition Prediction"
    }
  },
  {
    "slug": "enterprise-knowledge-assistant-rag",
    "title": {
      "pt": "Knowledge Desk · Assistente de documentos com RAG",
      "en": "Knowledge Desk · Document Q&A with RAG"
    },
    "sector": {
      "pt": "Prova de conceito técnica",
      "en": "Technical Proof of Concept"
    },
    "stage": "poc",
    "domain": "genai_agents",
    "featured": true,
    "summary": {
      "pt": "Desenvolvi um assistente que mostra as fontes de cada resposta. A demonstração local retorna trechos de documentos. O modo opcional com OpenAI gera respostas com citações.",
      "en": "I built a document assistant that shows the evidence behind each answer. The local demo retrieves excerpts. The optional OpenAI mode generates answers with citations."
    },
    "context": {
      "pt": "Prova de conceito com código público para explorar ingestão documental, busca vetorial e respostas com exibição dos trechos de origem.",
      "en": "Proof of concept with public source code exploring document ingestion, vector retrieval, and answers that display supporting passages."
    },
    "problem": {
      "pt": "Consultar documentos extensos exige separar claramente ingestão, indexação vetorial, recuperação de trechos relevantes e geração da resposta com transparência sobre as fontes.",
      "en": "Querying long documents benefits from cleanly separating ingestion, vector indexing, passage retrieval, and response generation with transparent source references."
    },
    "role": {
      "pt": "Desenvolvimento individual da prova de conceito.",
      "en": "Solo development of the proof of concept."
    },
    "team": {
      "pt": "Projeto individual.",
      "en": "Individual project."
    },
    "constraints": {
      "pt": "Manter arquitetura modular, exibição clara dos trechos de apoio e execução reproduzível via containers.",
      "en": "Keep the architecture modular, display supporting passages clearly, and ensure reproducible container execution."
    },
    "architecture": {
      "pt": "A interface Streamlit envia a pergunta ao FastAPI. O ChromaDB recupera os trechos por similaridade de cosseno. O modo local usa palavras e o modo generativo usa embeddings da OpenAI. Um Cross-Encoder opcional reordena os resultados.",
      "en": "Streamlit sends the question to FastAPI. ChromaDB retrieves passages by cosine similarity using hashed words locally or OpenAI embeddings in generative mode. An optional Cross-Encoder reranks the results."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Script único em notebook",
          "en": "Single monolithic notebook script"
        },
        "description": {
          "pt": "Acoplar ingestão, busca e interface em um único arquivo.",
          "en": "Coupling ingestion, retrieval, and UI inside one file."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Dificulta manutenção e testes isolados das camadas.",
          "en": "Makes maintenance and isolated layer testing harder."
        }
      },
      {
        "name": {
          "pt": "Separação modular: FastAPI, ChromaDB, Streamlit e Docker Compose",
          "en": "Modular stack: FastAPI, ChromaDB, Streamlit & Docker Compose"
        },
        "description": {
          "pt": "Separar interface, API, banco vetorial e geração em componentes independentes.",
          "en": "Separate UI, API, vector store, and generation into distinct components."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Facilita demonstrar o fluxo completo e evoluir componentes individualmente.",
          "en": "Makes the end-to-end flow clear and lets individual components evolve cleanly."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Separação clara entre ingestão documental, recuperação vetorial, geração e exibição das fontes.",
        "en": "Clear separation across document ingestion, vector retrieval, generation, and source display."
      },
      {
        "pt": "Uma falha na API conta como erro no teste, mesmo quando a resposta esperada é uma recusa.",
        "en": "An API failure counts as an error even when the expected response is a refusal."
      }
    ],
    "implementation": {
      "pt": "Implementei a leitura de PDF, HTML, Markdown e TXT. A demonstração roda localmente em Python com documentos sintéticos e sem chave de API.",
      "en": "I implemented PDF, HTML, Markdown and TXT ingestion. The Python demo runs locally on synthetic documents without an API key."
    },
    "technologies": [
      "Python",
      "FastAPI",
      "ChromaDB",
      "OpenAI",
      "Streamlit",
      "Docker",
      "Docker Compose",
      "RAG"
    ],
    "outcomes": {
      "pt": "Prova de conceito funcional demonstrando o fluxo completo da pergunta às fontes usadas na resposta.",
      "en": "Working proof of concept demonstrating the complete flow from question to supporting source passages."
    },
    "measurementMethod": {
      "pt": "Verifiquei três perguntas com fonte esperada e uma pergunta sem evidência. Também testei a interface no Edge.",
      "en": "I checked three questions with expected sources and one unsupported question. I also tested the interface in Edge."
    },
    "limitations": {
      "pt": "A demonstração local não usa LLM. Testei OpenAI e Cross-Encoder com simulações. A execução em Docker e a qualidade dos modelos reais ainda precisam de validação.",
      "en": "The local demo uses no LLM. OpenAI and Cross-Encoder tests used simulated outputs. Docker execution and live model quality still need validation."
    },
    "lessonsLearned": [
      {
        "pt": "Exibir os trechos recuperados torna o comportamento do assistente mais transparente para quem consulta os documentos.",
        "en": "Showing retrieved passages makes assistant behavior more transparent to readers."
      }
    ],
    "reusability": {
      "pt": "Base modular para prototipar fluxos de perguntas e respostas sobre acervos documentais.",
      "en": "Modular baseline for prototyping document Q&A workflows."
    },
    "indicators": [],
    "tags": [
      "RAG",
      "Python",
      "FastAPI",
      "ChromaDB",
      "OpenAI",
      "Streamlit",
      "Docker",
      "Docker Compose"
    ],
    "featuredOrder": 6,
    "myContribution": {
      "pt": "Construí o índice, a API, a interface e os testes. Separei as recusas por falta de evidência dos erros técnicos na avaliação.",
      "en": "I built the index, API, interface and tests. The evaluator distinguishes insufficient evidence from technical failures."
    },
    "diagramConceptLocalized": {
      "pt": "Documentos → trechos → ChromaDB\nStreamlit → FastAPI → busca → reordenação opcional\nLocal → trecho original e fonte\nOpenAI → resposta com citações",
      "en": "Documents → passages → ChromaDB\nStreamlit → FastAPI → retrieval → optional reranking\nLocal → original passage and source\nOpenAI → answer with citations"
    },
    "repositoryUrl": "https://github.com/sluiz-stf/rag-genai-poc",
    "repositoryLabel": {
      "pt": "Código público",
      "en": "Public code"
    }
  },
  {
    "slug": "adaptive-decision-support-ai-adoption",
    "title": {
      "pt": "Apoio à decisão sobre o uso de IA por atividade",
      "en": "Decision Support for AI Use at the Task Level"
    },
    "sector": {
      "pt": "Pesquisa independente em desenvolvimento",
      "en": "Independent Research in Progress"
    },
    "stage": "research",
    "domain": "research_innovation",
    "featured": false,
    "summary": {
      "pt": "Investigo quando vale a pena usar IA, automação convencional ou trabalho humano e se o esforço de decidir compensa os benefícios obtidos.",
      "en": "I study when to use AI, conventional automation, or human work, and whether the benefits of a structured decision outweigh its cost."
    },
    "context": {
      "pt": "Pesquisa independente em desenvolvimento. Foi realizado um piloto de busca bibliográfica; a avaliação da matriz em campo ainda está planejada.",
      "en": "Independent research in progress. A literature-search pilot has been completed; field evaluation of the matrix is still planned."
    },
    "problem": {
      "pt": "Avaliar, no nível da atividade, em quais condições escolher trabalho humano, automação convencional ou IA — e se o esforço de estruturar essa decisão compensa os benefícios obtidos.",
      "en": "Evaluating, at the task level, when to choose human work, conventional automation, or AI — and whether the effort of structuring that decision outweighs its benefits."
    },
    "role": {
      "pt": "Autora da proposta de pesquisa independente.",
      "en": "Author of the independent research proposal."
    },
    "team": {
      "pt": "Iniciativa independente.",
      "en": "Independent initiative."
    },
    "constraints": {
      "pt": "Iniciativa conduzida de forma independente, em fase conceitual e exploratória.",
      "en": "Independently conducted initiative, currently in its conceptual and exploratory phase."
    },
    "architecture": {
      "pt": "Visão conceitual de alto nível comparando execução humana, automação convencional e IA (assistiva, agente especializado ou multiagentes) sob critérios de benefício, custo, risco e governança humana.",
      "en": "High-level conceptual view comparing human execution, conventional automation, and AI (assisted, specialized agent, or multi-agent) against benefit, cost, risk, and human governance."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Usar IA como padrão para qualquer atividade",
          "en": "Defaulting to AI for every task"
        },
        "description": {
          "pt": "Aplicar IA ou agentes sem comparação prévia com alternativas.",
          "en": "Applying AI or agents without comparing alternatives first."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Pode gerar custos, riscos ou complexidade acima do benefício obtido.",
          "en": "May introduce cost, risk, or complexity that outweighs actual benefits."
        }
      },
      {
        "name": {
          "pt": "Avaliação estruturada por atividade",
          "en": "Structured task-level evaluation"
        },
        "description": {
          "pt": "Comparar trabalho humano, automação convencional e IA considerando o próprio custo de decidir.",
          "en": "Comparing human work, conventional automation, and AI while factoring in the cost of the decision itself."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Foco central da investigação em desenvolvimento.",
          "en": "Core focus of the ongoing investigation."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Publicação focada na formulação do problema, objetivos gerais, linhas de investigação e estágio atual do estudo.",
        "en": "Public scope focused on problem framing, general objectives, research lines, and the current stage of the study."
      }
    ],
    "implementation": {
      "pt": "Piloto de busca bibliográfica realizado. Avaliação da matriz em campo ainda planejada.",
      "en": "Literature-search pilot completed. Field evaluation of the matrix is still planned."
    },
    "technologies": [
      "Decision Support Systems",
      "AI Governance",
      "Human-AI Collaboration",
      "Decision Intelligence"
    ],
    "outcomes": {
      "pt": "Em desenvolvimento. Piloto de busca bibliográfica concluído; avaliação empírica planejada.",
      "en": "In progress. Literature-search pilot completed; empirical field evaluation planned."
    },
    "measurementMethod": {
      "pt": "Critérios de avaliação em definição para a etapa planejada de campo.",
      "en": "Evaluation criteria under definition for the planned field stage."
    },
    "limitations": {
      "pt": "Estudo em andamento com piloto de busca bibliográfica concluído; a avaliação empírica da matriz em campo ainda está planejada.",
      "en": "Study in progress with a completed literature-search pilot; empirical field evaluation of the matrix is still planned."
    },
    "lessonsLearned": [
      {
        "pt": "O esforço de avaliar uma decisão tecnológica também precisa ser pesado contra o benefício esperado.",
        "en": "The effort of structuring a technology decision must itself be weighed against expected benefits."
      }
    ],
    "reusability": {
      "pt": "Potencial aplicação futura para apoiar escolhas entre trabalho humano, automação convencional e IA por atividade.",
      "en": "Potential future use supporting task-level choices between human work, conventional automation, and AI."
    },
    "indicators": [],
    "tags": [
      "Research",
      "Decision Intelligence",
      "AI Governance",
      "Human-AI Collaboration",
      "In Progress"
    ],
    "myContribution": {
      "pt": "Formulação do problema, objetivos gerais, linhas de investigação, execução de piloto de busca bibliográfica e planejamento da futura avaliação da matriz em campo.",
      "en": "Problem framing, general objectives, research lines, completion of a literature-search pilot, and planning of future field evaluation of the matrix."
    }
  }
];
