import type { PublicProject } from "../src/shared/types.js";

export const publicCatalogProjects: PublicProject[] = [
  {
    "slug": "legacy-bi-modernization",
    "title": {
      "pt": "Modernização de BI legado",
      "en": "Legacy BI Modernization"
    },
    "sector": {
      "pt": "Indústria",
      "en": "Manufacturing"
    },
    "stage": "in_progress",
    "domain": "data_engineering",
    "featured": true,
    "summary": {
      "pt": "Lidero a análise de um ambiente de BI legado. Recupero regras de negócio e a origem dos indicadores a partir do código e valido as interpretações com as equipes responsáveis. Estruturei um método reutilizável de análise assistida por IA com revisão humana.",
      "en": "I lead a legacy BI assessment. I trace business rules and metric definitions back to source code and validate my findings with business teams. I developed a reusable approach to AI-assisted analysis with human review."
    },
    "context": {
      "pt": "Iniciativa em andamento na indústria para modernizar um ambiente de BI legado em direção a um lakehouse governado no Databricks.",
      "en": "Ongoing manufacturing engagement assessing a legacy BI environment for modernization toward a governed Databricks lakehouse."
    },
    "problem": {
      "pt": "Regras de negócio importantes estavam espalhadas em relatórios individuais e estruturas legadas, dificultando manutenção, rastreabilidade e evolução analítica.",
      "en": "Key business rules were spread across individual reports and legacy structures, making maintenance, traceability, and analytics evolution harder."
    },
    "role": {
      "pt": "Líder técnica do levantamento e arquiteta da proposta de modernização.",
      "en": "Technical lead for the assessment and architect of the proposed modernization."
    },
    "team": {
      "pt": "Atuação integrada com áreas de produção, logística, manutenção e controladoria.",
      "en": "Cross-functional work with production, logistics, maintenance, and controlling teams."
    },
    "constraints": {
      "pt": "Manter a continuidade operacional durante o levantamento e validar cada regra antes de planejar a migração.",
      "en": "Maintain operational continuity during assessment and validate each rule before planning migration."
    },
    "architecture": {
      "pt": "Arquitetura proposta (migração ainda não concluída): ingestão padronizada → Delta Lake em camadas Medalhão (Bronze, Silver e Gold) → modelagem dimensional Kimball → governança com Unity Catalog → Databricks SQL e BI corporativo.",
      "en": "Proposed architecture (migration not yet complete): standardized ingestion → Delta Lake Medallion layers (Bronze, Silver, and Gold) → Kimball dimensional modeling → Unity Catalog governance → Databricks SQL and corporate BI."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Migração direta 1:1 de relatórios",
          "en": "1:1 report lift-and-shift"
        },
        "description": {
          "pt": "Replicar cada relatório legado mantendo regras e duplicações existentes.",
          "en": "Recreating each legacy report while carrying existing rules and duplication forward."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Preservaria cálculos duplicados, linhagem opaca e relatórios sem uso.",
          "en": "Would preserve duplicated calculations, opaque lineage, and unused reports."
        }
      },
      {
        "name": {
          "pt": "Levantamento + auditoria cruzada + arquitetura Medalhão proposta",
          "en": "Assessment + cross-audit + proposed Medallion architecture"
        },
        "description": {
          "pt": "Rastrear regras no código, cruzar análises de IA com revisão humana e validar com áreas de negócio antes de migrar.",
          "en": "Trace rules in code, cross-check AI analysis with human review, and validate with business teams before migrating."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Reduz risco de interpretar regras incorretamente e prepara uma base dimensional governada.",
          "en": "Lowers the risk of misinterpreting business logic and sets up a governed dimensional foundation."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Auditoria cruzada entre ferramentas de IA e revisão humana para acelerar o rastreamento de código sem perder rigor técnico.",
        "en": "Cross-audit pairing AI tools with human review to speed up code tracing while preserving technical rigor."
      },
      {
        "pt": "Validação sistemática da interpretação das regras e linhagem junto às áreas de negócio.",
        "en": "Systematic validation of interpreted rules and lineage with business teams."
      },
      {
        "pt": "Desenho proposto em Medalhão, modelagem dimensional Kimball e Unity Catalog (migração não concluída).",
        "en": "Proposed Medallion, Kimball dimensional modeling, and Unity Catalog design (migration not complete)."
      }
    ],
    "implementation": {
      "pt": "Em andamento — etapa atual focada em inventário, recuperação de regras no código e validação com áreas de negócio.",
      "en": "In progress — current phase focused on inventory, code-level rule tracing, and validation with business teams."
    },
    "technologies": [
      "Databricks",
      "Delta Lake",
      "PySpark",
      "Databricks SQL",
      "Unity Catalog",
      "Power BI"
    ],
    "outcomes": {
      "pt": "Em andamento — levantamento estruturado, regras recuperadas e arquitetura proposta documentada. A migração ainda não foi concluída.",
      "en": "In progress — structured assessment, traced rules, and documented target architecture. The migration has not yet been completed."
    },
    "measurementMethod": {
      "pt": "Acompanhamento de ativos levantados, regras validadas e desenho arquitetural.",
      "en": "Tracking assessed assets, validated rules, and target architecture artifacts."
    },
    "limitations": {
      "pt": "Iniciativa em andamento. A arquitetura Medalhão, Kimball e Unity Catalog está em fase de proposta enquanto a migração segue em planejamento.",
      "en": "Active engagement. The Medallion, Kimball, and Unity Catalog design is currently proposed while migration remains in planning."
    },
    "lessonsLearned": [
      {
        "pt": "Ferramentas de IA apoiam o levantamento de código legado, mas a revisão humana e a validação com as áreas de negócio são indispensáveis.",
        "en": "AI tools help trace legacy code, but human review and validation with business teams remain essential."
      }
    ],
    "reusability": {
      "pt": "Roteiro de levantamento e auditoria cruzada reutilizável em outras modernizações de BI legado.",
      "en": "Assessment and cross-audit workflow reusable across other legacy BI modernizations."
    },
    "indicators": [],
    "tags": [
      "Databricks",
      "Medallion",
      "Legacy Modernization",
      "Unity Catalog",
      "Kimball",
      "In Progress"
    ],
    "featuredOrder": 5,
    "myContribution": {
      "pt": "Lidero a análise do ambiente legado, rastreio regras de negócio e a origem dos indicadores diretamente no código e valido as interpretações com as equipes responsáveis. Estruturei um método reutilizável de análise assistida por IA com revisão humana e desenhei a arquitetura proposta (Medalhão, Kimball e Unity Catalog).",
      "en": "I lead the legacy assessment, trace business rules and metric definitions back to source code, and validate findings with business teams. I developed a reusable approach to AI-assisted analysis with human review and drafted the proposed architecture (Medallion, Kimball, and Unity Catalog)."
    },
    "diagramConceptLocalized": {
      "pt": "[Arquitetura proposta — análise em andamento]\n\n[Fontes Corporativas]\n  └──> [Bronze: Delta Append-Only]\n        └──> [Silver: Regras Tratadas e Validadas]\n              └──> [Gold: Modelo Dimensional Kimball]\n                    └──> [Unity Catalog · Databricks SQL · BI Corporativo]",
      "en": "[Proposed architecture — assessment in progress]\n\n[Enterprise Sources]\n  └──> [Bronze: Append-Only Delta]\n        └──> [Silver: Cleansed & Validated Rules]\n              └──> [Gold: Kimball Dimensional Model]\n                    └──> [Unity Catalog · Databricks SQL · Corporate BI]"
    }
  },
  {
    "slug": "vehicle-telemetry-lakehouse-platform",
    "title": {
      "pt": "Plataforma de telemetria em produção",
      "en": "Production Telemetry Platform"
    },
    "sector": {
      "pt": "Gestão de frotas e telemetria",
      "en": "Fleet Management & Telemetry"
    },
    "stage": "production",
    "domain": "data_engineering",
    "featured": true,
    "summary": {
      "pt": "Liderei uma equipe de até oito profissionais na plataforma de telemetria em produção: 58 APIs · 5 fornecedores · 22 pipelines, processando 2,8 bilhões de registros por mês.",
      "en": "I led a team of up to eight professionals on a production telemetry platform: 58 APIs · 5 providers · 22 pipelines, processing 2.8 billion records per month."
    },
    "context": {
      "pt": "Ambiente de alta volumetria consolidando rastreadores heterogêneos de cinco fornecedores para atender operação e prevenção de fraudes. É uma entrega relacionada ao Centro de Controle Operacional (CCO).",
      "en": "High-volume environment consolidating heterogeneous trackers from five providers to serve operations and fraud prevention. It is related to the Operations Control Center (OCC) delivery."
    },
    "problem": {
      "pt": "Cada fornecedor enviava esquemas distintos e eventos atrasados ou fora de ordem, dificultando o consumo confiável pela operação e pelas rotinas de prevenção de fraudes.",
      "en": "Each provider sent different schemas alongside late or out-of-order events, making reliable consumption difficult for operations and fraud prevention."
    },
    "role": {
      "pt": "Líder técnica de engenharia de dados (equipe de até oito profissionais).",
      "en": "Technical lead for data engineering (team of up to eight)."
    },
    "team": {
      "pt": "Equipe multidisciplinar de até oito profissionais.",
      "en": "Multidisciplinary team of up to eight professionals."
    },
    "constraints": {
      "pt": "Eventos atrasados, esquemas distintos entre cinco fornecedores e contratos variáveis de APIs externas.",
      "en": "Late-arriving events, distinct schemas across five providers, and evolving external API contracts."
    },
    "architecture": {
      "pt": "Orquestração em Azure Data Factory → ADLS Gen2 (Bronze Delta) → Databricks PySpark (Silver harmonizada, deduplicada e idempotente) → Gold atendendo operação, prevenção de fraudes e a entrega relacionada do CCO.",
      "en": "Azure Data Factory orchestration → ADLS Gen2 (Bronze Delta) → Databricks PySpark (harmonized, deduplicated, idempotent Silver) → Gold serving operations, fraud prevention, and the related OCC delivery."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Bancos relacionais tradicionais",
          "en": "Traditional relational databases"
        },
        "description": {
          "pt": "Gravar eventos diretamente em banco relacional isolado.",
          "en": "Writing event streams directly into an isolated relational database."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Custo e gargalo de escrita sob ingestão contínua de alto volume.",
          "en": "Cost and write bottlenecks under continuous high-volume ingestion."
        }
      },
      {
        "name": {
          "pt": "Azure Data Factory + Databricks Delta Lake",
          "en": "Azure Data Factory + Databricks Delta Lake"
        },
        "description": {
          "pt": "Separação entre armazenamento e computação com harmonização e escrita idempotente.",
          "en": "Decoupled storage and compute with harmonization and idempotent writes."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Permitiu tratar eventos atrasados e esquemas distintos de forma resiliente para operação e prevenção de fraudes.",
          "en": "Handled late-arriving events and distinct schemas reliably for operations and fraud prevention."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Harmonização de esquemas distintos dos cinco fornecedores em um modelo comum na camada Silver.",
        "en": "Harmonized distinct schemas from five providers into a common Silver model."
      },
      {
        "pt": "Deduplicação e gravações idempotentes (MERGE) para lidar com eventos atrasados e fora de ordem.",
        "en": "Deduplication and idempotent writes (MERGE) to handle late and out-of-order events."
      },
      {
        "pt": "Monitoramento operacional dos pipelines e acompanhamento de entrega junto aos fornecedores.",
        "en": "Operational pipeline monitoring and delivery tracking with telemetry providers."
      }
    ],
    "implementation": {
      "pt": "Plataforma em produção com rotinas de monitoramento contínuo de execução e tratamento de incidentes em pipelines.",
      "en": "Platform running in production with continuous execution monitoring and pipeline incident handling."
    },
    "technologies": [
      "Azure Data Factory",
      "Databricks",
      "Delta Lake",
      "PySpark",
      "ADLS Gen2",
      "Python",
      "REST APIs"
    ],
    "outcomes": {
      "pt": "Plataforma em produção sustentando rotinas de operação e prevenção de fraudes, além de servir como base relacionada ao CCO.",
      "en": "Production platform supporting operations and fraud prevention workflows, and serving as the related foundation for the OCC."
    },
    "measurementMethod": {
      "pt": "Monitoramento operacional dos pipelines e acompanhamento do volume ingerido.",
      "en": "Operational pipeline monitoring and ingestion volume tracking."
    },
    "limitations": {
      "pt": "",
      "en": ""
    },
    "lessonsLearned": [
      {
        "pt": "Eventos atrasados e esquemas distintos exigem harmonização, deduplicação e gravações idempotentes para evitar métricas duplicadas.",
        "en": "Late-arriving events and distinct schemas require harmonization, deduplication, and idempotent writes to avoid duplicate metrics."
      }
    ],
    "reusability": {
      "pt": "Desenho reutilizável em integrações IoT e plataformas de ingestão multi-fornecedor.",
      "en": "Reusable pattern for IoT and multi-provider ingestion platforms."
    },
    "indicators": [
      {
        "id": "ind-tel-vol",
        "label": {
          "pt": "de registros por mês",
          "en": "records per month"
        },
        "displayText": {
          "pt": "2,8 bilhões",
          "en": "2.8 billion"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Volume mensal declarado de ingestão de eventos de telemetria.",
          "en": "Reported monthly telemetry event ingestion volume."
        }
      },
      {
        "id": "ind-tel-stack-scope",
        "label": {
          "pt": "em produção",
          "en": "in production"
        },
        "displayText": {
          "pt": "58 APIs · 5 fornecedores · 22 pipelines",
          "en": "58 APIs · 5 providers · 22 pipelines"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Contagens declaradas em produção (equipe de até oito profissionais).",
          "en": "Reported production counts (team of up to eight professionals)."
        }
      }
    ],
    "tags": [
      "Databricks",
      "Azure Data Factory",
      "Telemetry",
      "Delta Lake",
      "PySpark",
      "Technical Leadership",
      "Production"
    ],
    "featuredOrder": 2,
    "myContribution": {
      "pt": "Liderança técnica de uma equipe multidisciplinar de até oito profissionais, definição do esquema harmonizado na camada Silver, desenho dos padrões de deduplicação e gravações idempotentes para eventos atrasados e acompanhamento do monitoramento e dos SLAs com os cinco fornecedores.",
      "en": "Led a multidisciplinary team of up to eight, defined the harmonized Silver schema, designed deduplication and idempotent write patterns for late-arriving events, and oversaw monitoring and SLAs with the five providers."
    },
    "diagramConceptLocalized": {
      "pt": "[5 Fornecedores · 58 APIs de Telemetria]\n  └──> [Azure Data Factory · 22 Pipelines → ADLS Gen2 Bronze Delta]\n        └──> [Databricks PySpark Silver: Harmonização, Deduplicação e Escrita Idempotente]\n              └──> [Camada Gold: Operação, Prevenção de Fraudes e CCO (entrega relacionada)]",
      "en": "[5 Providers · 58 Telemetry APIs]\n  └──> [Azure Data Factory · 22 Pipelines → ADLS Gen2 Bronze Delta]\n        └──> [Databricks PySpark Silver: Harmonization, Deduplication & Idempotent Writes]\n              └──> [Gold Layer: Operations, Fraud Prevention & OCC (related delivery)]"
    },
    "relatedProjectSlug": "operations-control-center-predictive-maintenance",
    "relatedProjectLabel": {
      "pt": "Ver entrega relacionada: Centro de Controle Operacional (CCO)",
      "en": "See related delivery: Operations Control Center (OCC)"
    }
  },
  {
    "slug": "legacy-dwh-lakehouse-migration",
    "title": {
      "pt": "Migração para Databricks Lakehouse",
      "en": "Data Warehouse Migration to Databricks"
    },
    "sector": {
      "pt": "Serviços corporativos e financeiros",
      "en": "Corporate & Financial Services"
    },
    "stage": "completed",
    "domain": "data_engineering",
    "featured": false,
    "summary": {
      "pt": "Liderei a migração de 809 tabelas para Databricks em um ambiente com cerca de 20 TB por mês e 160 mil consultas mensais.",
      "en": "I led the migration of 809 tables to Databricks in an environment handling about 20 TB of data and 160,000 queries per month."
    },
    "context": {
      "pt": "Ambiente corporativo de Data Warehouses legados com elevado volume mensal de dados e consultas concorrentes.",
      "en": "Enterprise legacy data warehouse environment handling high monthly data and query volumes."
    },
    "problem": {
      "pt": "Licenciamento crescente, acoplamento entre armazenamento e computação e gargalos durante fechamentos analíticos.",
      "en": "Rising licensing costs, coupled storage and compute, and bottlenecks during analytical peaks."
    },
    "role": {
      "pt": "Líder técnica da migração.",
      "en": "Technical lead for the migration."
    },
    "team": {
      "pt": "Equipe multidisciplinar de engenharia e validação com áreas de negócio.",
      "en": "Multidisciplinary engineering team validating results alongside business teams."
    },
    "constraints": {
      "pt": "Preservar consistência entre ambiente legado e novo lakehouse antes da transição de cada onda.",
      "en": "Maintain consistency between legacy and target lakehouse before cutting over each wave."
    },
    "architecture": {
      "pt": "Migração em ondas por criticidade → Delta Lake → verificações de contagem de linhas, checksums e totais → Databricks SQL.",
      "en": "Criticality-based migration waves → Delta Lake → row-count, checksum, and total checks → Databricks SQL."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Expansão vertical do DWH legado",
          "en": "Vertical upgrade of legacy DWH"
        },
        "description": {
          "pt": "Aumentar nós e licenças do ambiente existente.",
          "en": "Adding hardware nodes and licenses to the legacy system."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Manteria o acoplamento entre armazenamento e computação com custo crescente.",
          "en": "Would keep storage and compute coupled with escalating costs."
        }
      },
      {
        "name": {
          "pt": "Migração em ondas para Databricks Lakehouse",
          "en": "Phased migration to Databricks Lakehouse"
        },
        "description": {
          "pt": "Migrar em ondas com verificações automáticas e validação das áreas de negócio.",
          "en": "Migrate in waves with automated reconciliation checks and business team validation."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Desacoplou armazenamento e computação com transição controlada.",
          "en": "Decoupled storage and compute with controlled cutover."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Planejamento em ondas por criticidade de negócio.",
        "en": "Wave planning ordered by business criticality."
      },
      {
        "pt": "Verificações de contagem de linhas, checksums e totais validadas com as áreas de negócio antes da transição.",
        "en": "Row-count, checksum, and total checks validated with business teams prior to cutover."
      },
      {
        "pt": "Organização de tabelas Delta com particionamento e Z-ORDER conforme padrão de consulta.",
        "en": "Delta table layout tuned with partitioning and Z-ORDER based on query patterns."
      }
    ],
    "implementation": {
      "pt": "Ondas executadas com validação paralela junto às áreas de negócio antes da virada.",
      "en": "Waves executed with parallel validation alongside business teams prior to cutover."
    },
    "technologies": [
      "Databricks",
      "Delta Lake",
      "PySpark",
      "Databricks SQL",
      "Data Reconciliation"
    ],
    "outcomes": {
      "pt": "809 tabelas migradas para Databricks em um ambiente com cerca de 20 TB por mês e 160 mil consultas mensais medidas durante o projeto.",
      "en": "809 tables migrated to Databricks in an environment handling about 20 TB per month and 160,000 monthly queries measured during the project."
    },
    "measurementMethod": {
      "pt": "Inventário de migração, reconciliação automatizada e medição de consultas durante o projeto.",
      "en": "Migration inventory, automated reconciliation, and query measurement during the project."
    },
    "limitations": {
      "pt": "Cerca de 20 TB/mês refere-se ao volume mensal do ambiente de origem; as 160 mil consultas/mês foram medidas durante a migração.",
      "en": "About 20 TB/month reflects the monthly scale of the source environment; 160,000 queries/month was measured during migration."
    },
    "lessonsLearned": [
      {
        "pt": "No Delta Lake, OPTIMIZE reorganiza e pode compactar arquivos; VACUUM remove arquivos não referenciados elegíveis conforme o período de retenção. Nenhum dos dois substitui avaliação caso a caso.",
        "en": "In Delta Lake, OPTIMIZE reorganizes and can compact files; VACUUM removes unreferenced files eligible under the retention window. Neither should be applied blindly to every migration."
      }
    ],
    "reusability": {
      "pt": "Estratégia de ondas e reconciliação reutilizável em outras migrações de Data Warehouse.",
      "en": "Wave and reconciliation approach reusable across other data warehouse migrations."
    },
    "indicators": [
      {
        "id": "ind-dwh-tables",
        "label": {
          "pt": "tabelas migradas",
          "en": "tables migrated"
        },
        "displayText": {
          "pt": "809",
          "en": "809"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Contagem declarada de tabelas migradas para Databricks.",
          "en": "Reported count of tables migrated to Databricks."
        }
      },
      {
        "id": "ind-dwh-tb",
        "label": {
          "pt": "no ambiente de origem",
          "en": "in source environment"
        },
        "displayText": {
          "pt": "~20 TB/mês",
          "en": "~20 TB/month"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Ordem de grandeza mensal do ambiente de origem.",
          "en": "Monthly order of magnitude of the source environment."
        }
      },
      {
        "id": "ind-dwh-queries",
        "label": {
          "pt": "consultas por mês",
          "en": "queries per month"
        },
        "displayText": {
          "pt": "160 mil",
          "en": "160,000"
        },
        "evidenceType": "measured",
        "isQualitative": false,
        "period": "Medido durante a migração / Measured during migration",
        "calculationMethod": {
          "pt": "Volume mensal de consultas medido durante a migração.",
          "en": "Monthly query volume measured during migration."
        }
      }
    ],
    "tags": [
      "Databricks",
      "DWH Migration",
      "Delta Lake",
      "Lakehouse",
      "SQL"
    ],
    "myContribution": {
      "pt": "Organizei a migração em ondas por criticidade e desenhei verificações de contagem de linhas, checksums e totais. A equipe validou os resultados com as áreas de negócio antes da transição.",
      "en": "I planned migration waves by business criticality and designed reconciliation checks for row counts, checksums, and totals. We validated results with business teams before cutover."
    },
    "diagramConceptLocalized": {
      "pt": "[Data Warehouses Legados]\n  └──> [Ondas por Criticidade]\n        └──> [Databricks Lakehouse (Delta Lake) + Reconciliação: Linhas, Checksums e Totais]\n              └──> [Validação com Áreas de Negócio → Databricks SQL]",
      "en": "[Legacy Data Warehouses]\n  └──> [Waves by Business Criticality]\n        └──> [Databricks Lakehouse (Delta Lake) + Reconciliation: Counts, Checksums & Totals]\n              └──> [Business Team Validation → Databricks SQL]"
    }
  },
  {
    "slug": "sap-travel-governance-controls",
    "title": {
      "pt": "Integração de despesas de viagem e controles SAP",
      "en": "SAP Travel Expense Integration & Controls"
    },
    "sector": {
      "pt": "Mineração e logística pesada",
      "en": "Mining & Heavy Logistics"
    },
    "stage": "completed",
    "domain": "governance_sap",
    "featured": false,
    "summary": {
      "pt": "Desenvolvi em ABAP a integração do SAP Travel Management com o SAP FI e conduzi o trabalho da especificação à implantação durante a migração do R/3 para o ECC.",
      "en": "I built the ABAP integration between SAP Travel Management and SAP FI and led the work from specification through deployment during the R/3-to-ECC migration."
    },
    "context": {
      "pt": "Operação multinacional com grande volume de colaboradores e despesas de viagem durante a migração do SAP R/3 para o SAP ECC.",
      "en": "Multinational operation with extensive employee travel expenses during the SAP R/3-to-ECC migration."
    },
    "problem": {
      "pt": "Processos manuais e descentralizados sem verificações automáticas de política nem conciliação estruturada alongavam o ciclo de prestação de contas e dificultavam controles SOX.",
      "en": "Manual, decentralized processes without automated policy checks or structured reconciliation slowed expense reporting and complicated SOX controls."
    },
    "role": {
      "pt": "Responsável pela integração ABAP do módulo SAP Travel Management com SAP FI (da especificação à implantação).",
      "en": "Owner of the ABAP integration between SAP Travel Management and SAP FI (specification through deployment)."
    },
    "team": {
      "pt": "Atuação conjunta com RH, auditoria interna e controladoria.",
      "en": "Cross-functional work with HR, internal audit, and controlling."
    },
    "constraints": {
      "pt": "Requisitos de auditoria interna/externa e controles SOX durante migração do ERP.",
      "en": "Internal/external audit requirements and SOX controls during the ERP migration."
    },
    "architecture": {
      "pt": "SAP Travel Management (TV) integrado via ABAP ao SAP FI (contabilização e conciliação) e fluxos de aprovação em SAP HR.",
      "en": "SAP Travel Management (TV) integrated via ABAP with SAP FI (posting and reconciliation) and SAP HR approval workflows."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Verificação manual posterior",
          "en": "Manual post-hoc checking"
        },
        "description": {
          "pt": "Conferência por amostragem após pagamento.",
          "en": "Sample-based checks after payment."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Cobertura limitada e ciclo mais longo de prestação de contas.",
          "en": "Limited coverage and slower expense reporting cycle."
        }
      },
      {
        "name": {
          "pt": "Integração ABAP entre SAP TV e SAP FI",
          "en": "ABAP integration between SAP TV and SAP FI"
        },
        "description": {
          "pt": "Automatizar verificações de política, conciliação e controles SOX no ERP.",
          "en": "Automate policy checks, reconciliation, and SOX controls inside the ERP."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Trouxe rastreabilidade e reduziu o ciclo de semanas para poucos dias.",
          "en": "Added traceability and brought the cycle from several weeks down to a few days."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Integração direta em ABAP conectando SAP Travel Management e SAP FI.",
        "en": "Direct ABAP integration connecting SAP Travel Management and SAP FI."
      },
      {
        "pt": "Automação de verificações de política, conciliação de despesas e controles SOX.",
        "en": "Automated policy checks, expense reconciliation, and SOX controls."
      }
    ],
    "implementation": {
      "pt": "Condução ponta a ponta da especificação à implantação durante a migração do R/3 para o ECC.",
      "en": "End-to-end delivery from specification through deployment during the R/3-to-ECC migration."
    },
    "technologies": [
      "SAP ABAP",
      "SAP Travel Management",
      "SAP FI",
      "SAP HR",
      "SOX Controls"
    ],
    "outcomes": {
      "pt": "Automatizamos verificações de política e conciliação de despesas. A prestação de contas de viagens, que antes levava semanas, passou a levar poucos dias.",
      "en": "We automated policy checks and expense reconciliation. The travel expense reporting cycle went from several weeks to a few days."
    },
    "measurementMethod": {
      "pt": "Comparação qualitativa do ciclo de prestação de contas antes e após a automação e validação dos controles SOX.",
      "en": "Qualitative before-and-after comparison of the expense reporting cycle and SOX control validation."
    },
    "limitations": {
      "pt": "",
      "en": ""
    },
    "lessonsLearned": [
      {
        "pt": "Integrar diretamente as aprovações de RH ao registro financeiro fecha brechas recorrentes em despesas de viagem.",
        "en": "Integrating HR approvals directly with financial postings closes common gaps in travel expenses."
      }
    ],
    "reusability": {
      "pt": "Padrões de verificação preventiva e conciliação aplicáveis a controles financeiros em ERP.",
      "en": "Preventive check and reconciliation patterns applicable to ERP financial controls."
    },
    "indicators": [],
    "tags": [
      "SAP ABAP",
      "SAP Travel",
      "SAP FI",
      "SOX",
      "R/3 to ECC"
    ],
    "myContribution": {
      "pt": "Desenvolvi em ABAP a integração entre SAP Travel Management e SAP FI, configurei verificações automáticas de política e conciliação de despesas, implementei controles SOX e conduzi a entrega da especificação à implantação durante a migração do R/3 para o ECC.",
      "en": "Built the ABAP integration between SAP Travel Management and SAP FI, configured automated policy checks and expense reconciliation, implemented SOX controls, and led delivery from specification through deployment during the R/3-to-ECC migration."
    },
    "diagramConceptLocalized": {
      "pt": "[Solicitação de Despesa de Viagem]\n  └──> [Aprovação e Alçadas (SAP HR)]\n        └──> [Integração ABAP: Verificações de Política e Conciliação]\n              └──> [Lançamento no SAP FI e Controles SOX]",
      "en": "[Travel Expense Request]\n  └──> [Approvals & Hierarchies (SAP HR)]\n        └──> [ABAP Integration: Policy Checks & Reconciliation]\n              └──> [SAP FI Posting & SOX Controls]"
    }
  },
  {
    "slug": "enterprise-asset-reconciliation-governance",
    "title": {
      "pt": "Inventário industrial e integração SAP",
      "en": "Industrial Asset Inventory & SAP Integration"
    },
    "sector": {
      "pt": "Mineração e logística pesada",
      "en": "Mining & Heavy Logistics"
    },
    "stage": "completed",
    "domain": "governance_sap",
    "featured": false,
    "summary": {
      "pt": "Liderei cerca de dez profissionais em um inventário nacional e integrei dispositivos de coleta ao SAP FI-AA para conciliar ativos físicos e registros contábeis.",
      "en": "I led a team of about ten on a nationwide inventory and integrated field devices with SAP FI-AA to reconcile physical assets with accounting records."
    },
    "context": {
      "pt": "Operação industrial com ativos distribuídos em unidades pelo país e necessidade de conciliar registros físicos e contábeis no SAP.",
      "en": "Industrial operation with assets spread across nationwide sites needing reconciliation between physical inventory and SAP accounting records."
    },
    "problem": {
      "pt": "Divergências históricas entre ativos em campo e registros contábeis aumentavam o esforço de auditoria e exigiam conciliação estruturada.",
      "en": "Historical discrepancies between field assets and accounting records increased audit effort and required structured reconciliation."
    },
    "role": {
      "pt": "Líder do programa de inventário nacional (cerca de dez profissionais) e responsável pela integração com SAP FI-AA.",
      "en": "Lead for the nationwide inventory program (about ten professionals) and SAP FI-AA integration."
    },
    "team": {
      "pt": "Equipe de aproximadamente dez profissionais, integrada com engenharia de campo e contabilidade.",
      "en": "Team of approximately ten professionals working with field engineering and accounting."
    },
    "constraints": {
      "pt": "Coleta distribuída em múltiplas unidades industriais e necessidade de rastreabilidade sob controles SOX.",
      "en": "Distributed collection across multiple industrial sites requiring traceability under SOX controls."
    },
    "architecture": {
      "pt": "Dispositivos de coleta em campo → validação e padronização → integração com SAP FI-AA, PM e PS → conciliação físico-contábil.",
      "en": "Field collection devices → validation & standardization → integration with SAP FI-AA, PM, and PS → physical-to-book reconciliation."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Amostragem estatística",
          "en": "Statistical sampling"
        },
        "description": {
          "pt": "Inspecionar apenas parte da base.",
          "en": "Inspecting only a subset of the asset base."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Não atendia à necessidade de conciliação direta entre físico e contábil.",
          "en": "Did not satisfy the need for direct physical-to-book reconciliation."
        }
      },
      {
        "name": {
          "pt": "Inventário nacional com dispositivos integrados ao SAP FI-AA",
          "en": "Nationwide inventory integrated with SAP FI-AA"
        },
        "description": {
          "pt": "Conectar coleta em campo diretamente aos registros patrimoniais no ERP.",
          "en": "Connect field data collection directly to ERP asset master records."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Apoiou conciliação rastreável sob controles SOX.",
          "en": "Supported traceable reconciliation under SOX controls."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Integração dos dispositivos de coleta em campo ao SAP FI-AA.",
        "en": "Integrated field collection devices with SAP FI-AA."
      },
      {
        "pt": "Organização de equipe de aproximadamente dez profissionais em escopo nacional.",
        "en": "Coordinated a team of roughly ten professionals across a nationwide scope."
      }
    ],
    "implementation": {
      "pt": "Execução do inventário nacional e integração com os registros patrimoniais no SAP.",
      "en": "Executed the nationwide inventory and integrated results with SAP asset records."
    },
    "technologies": [
      "SAP FI-AA",
      "SAP PM",
      "SAP PS",
      "Field Devices",
      "SOX Controls"
    ],
    "outcomes": {
      "pt": "Conciliação entre ativos físicos e registros contábeis fortalecida por integração direta e controles SOX.",
      "en": "Physical-to-book reconciliation strengthened through direct device integration and SOX controls."
    },
    "measurementMethod": {
      "pt": "Acompanhamento de execução do inventário e conciliação no SAP FI-AA.",
      "en": "Tracking inventory execution and SAP FI-AA reconciliation."
    },
    "limitations": {
      "pt": "",
      "en": ""
    },
    "lessonsLearned": [
      {
        "pt": "Conectar coleta de campo diretamente ao módulo patrimonial reduz erros de transcrição manual.",
        "en": "Connecting field capture directly to asset accounting reduces manual transcription errors."
      }
    ],
    "reusability": {
      "pt": "Abordagem aplicável a inventários industriais distribuídos.",
      "en": "Approach applicable to distributed industrial inventories."
    },
    "indicators": [],
    "tags": [
      "SAP FI-AA",
      "SOX",
      "Asset Inventory",
      "Technical Leadership",
      "Integration"
    ],
    "myContribution": {
      "pt": "Liderança de cerca de dez profissionais em campo e backoffice, integração de dispositivos de coleta ao SAP FI-AA, padronização da taxonomia patrimonial e aplicação de controles SOX na conciliação entre físico e contábil.",
      "en": "Led a team of about ten across field and backoffice work, integrated field collection devices with SAP FI-AA, standardized asset taxonomy, and applied SOX controls during physical-to-book reconciliation."
    },
    "diagramConceptLocalized": {
      "pt": "[Dispositivos de Coleta em Campo]\n  └──> [Padronização e Taxonomia Patrimonial]\n        └──> [Integração com SAP FI-AA · PM · PS]\n              └──> [Conciliação Físico-Contábil e Controles SOX]",
      "en": "[Field Collection Devices]\n  └──> [Standardization & Asset Taxonomy]\n        └──> [Integration with SAP FI-AA · PM · PS]\n              └──> [Physical-to-Book Reconciliation & SOX Controls]"
    }
  },
  {
    "slug": "automotive-warranty-survival-analysis",
    "title": {
      "pt": "Confiabilidade automotiva",
      "en": "Automotive Reliability"
    },
    "sector": {
      "pt": "Automotivo",
      "en": "Automotive"
    },
    "stage": "completed",
    "domain": "data_science_ml",
    "featured": false,
    "summary": {
      "pt": "Desenvolvi uma aplicação em R para analisar mais de 50 milhões de registros de garantia com modelos Weibull e riscos competitivos.",
      "en": "I built an R application to analyze over 50 million warranty records using Weibull models and competing risks."
    },
    "context": {
      "pt": "Análise de registros globais de garantia provenientes de rede de concessionárias para apoiar engenharia de produto.",
      "en": "Analysis of global warranty records from dealership networks supporting product engineering."
    },
    "problem": {
      "pt": "Registros de garantia apresentam censura à direita (unidades ainda sem falha observada) e exigem parâmetros interpretáveis para discussão com engenharia.",
      "en": "Warranty data involves right-censoring (units without observed failure yet) and requires interpretable parameters for engineering discussions."
    },
    "role": {
      "pt": "Desenvolvedora da aplicação estatística em R e das visualizações em Power BI.",
      "en": "Developer of the R statistical application and subsequent Power BI visualizations."
    },
    "team": {
      "pt": "Atuação em parceria com equipes de engenharia de produto e qualidade.",
      "en": "Collaboration with product and quality engineering teams."
    },
    "constraints": {
      "pt": "Interpretabilidade estatística necessária para apoiar conversas técnicas sobre componentes e modos de falha.",
      "en": "Statistical interpretability required to support technical reviews of components and failure modes."
    },
    "architecture": {
      "pt": "Preparação e tratamento de censura à direita → aplicação em R (Weibull e riscos competitivos) → posterior visualização em Power BI.",
      "en": "Right-censoring preparation → R application (Weibull and competing risks) → subsequent Power BI visualization."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Classificação binária simples",
          "en": "Simple binary classification"
        },
        "description": {
          "pt": "Tratar falha apenas como 0/1 ignorando tempo de exposição.",
          "en": "Modeling failure as static 0/1 while ignoring exposure time."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Desconsidera censura à direita e histórico de uso.",
          "en": "Ignores right-censoring and usage exposure."
        }
      },
      {
        "name": {
          "pt": "Weibull e riscos competitivos em R",
          "en": "Weibull and competing risks in R"
        },
        "description": {
          "pt": "Estimar curvas de sobrevivência e distinguir modos de falha.",
          "en": "Estimate survival curves and separate competing failure modes."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Lida com censura à direita e oferece parâmetros interpretáveis para engenharia.",
          "en": "Handles right-censoring and produces interpretable parameters for engineering reviews."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Tratamento explícito de censura à direita em toda a base de garantia.",
        "en": "Explicit right-censoring handling across the warranty dataset."
      },
      {
        "pt": "Separação de modos de falha por riscos competitivos e parâmetros Weibull discutidos com engenharia.",
        "en": "Competing-risks separation of failure modes and Weibull parameters reviewed with engineering."
      },
      {
        "pt": "Entrega posterior de visualizações em Power BI para ampliar o acesso às análises.",
        "en": "Subsequent Power BI visualizations to broaden access to the analysis."
      }
    ],
    "implementation": {
      "pt": "Aplicação analítica entregue inicialmente em R e posteriormente visualizada em Power BI.",
      "en": "Analytical application initially delivered in R and later visualized in Power BI."
    },
    "technologies": [
      "R",
      "Survival Analysis",
      "Weibull",
      "Competing Risks",
      "Power BI",
      "SQL"
    ],
    "outcomes": {
      "pt": "A análise apoiou a priorização de investigações de engenharia sobre modos de falha em garantia.",
      "en": "The analysis helped engineering teams prioritize investigations across warranty failure modes."
    },
    "measurementMethod": {
      "pt": "Revisão das curvas de falha e discussão técnica com engenharia.",
      "en": "Failure-curve review and technical discussion with engineering."
    },
    "limitations": {
      "pt": "Os modelos apoiam a análise de confiabilidade e priorização técnica junto à engenharia, considerando censura à direita para unidades ainda em garantia.",
      "en": "Models support reliability analysis and engineering prioritization, accounting for right-censoring in units still under warranty."
    },
    "lessonsLearned": [
      {
        "pt": "Parâmetros estatísticos claros facilitam o diálogo técnico entre ciência de dados e engenharia de produto.",
        "en": "Clear statistical parameters make dialogue easier between data science and product engineering."
      }
    ],
    "reusability": {
      "pt": "Abordagem aplicável a confiabilidade de componentes e equipamentos.",
      "en": "Approach applicable to component and equipment reliability."
    },
    "indicators": [
      {
        "id": "ind-wbr-vol",
        "label": {
          "pt": "de registros de garantia analisados",
          "en": "warranty records analyzed"
        },
        "displayText": {
          "pt": "Mais de 50 milhões",
          "en": "50M+"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Volume histórico declarado de registros de garantia analisados.",
          "en": "Reported historical volume of warranty records analyzed."
        }
      }
    ],
    "tags": [
      "R",
      "Survival Analysis",
      "Weibull",
      "Competing Risks",
      "Automotive",
      "Power BI"
    ],
    "myContribution": {
      "pt": "Tratamento de censura à direita sobre mais de 50 milhões de registros de garantia, modelagem Weibull e riscos competitivos em R, discussão técnica dos achados com engenharia e posterior visualização em Power BI.",
      "en": "Handled right-censoring across over 50 million warranty records, implemented Weibull and competing-risks modeling in R, discussed findings with engineering teams, and later delivered Power BI visualizations."
    },
    "diagramConceptLocalized": {
      "pt": "[50M+ Registros de Garantia]\n  └──> [Tratamento de Censura à Direita]\n        └──> [Aplicação em R: Modelos Weibull e Riscos Competitivos]\n              └──> [Discussão com Engenharia e Visualização em Power BI]",
      "en": "[50M+ Warranty Records]\n  └──> [Right-Censoring Handling]\n        └──> [R Application: Weibull & Competing Risks Models]\n              └──> [Engineering Review & Power BI Visualization]"
    }
  },
  {
    "slug": "higher-education-attrition-modeling",
    "title": {
      "pt": "Previsão de evasão estudantil",
      "en": "Student Attrition Prediction"
    },
    "sector": {
      "pt": "Educação superior",
      "en": "Higher Education"
    },
    "stage": "completed",
    "domain": "data_science_ml",
    "featured": false,
    "summary": {
      "pt": "Desenvolvi um modelo de evasão com dados de mais de 350 mil alunos para estimar receita em risco e apoiar a priorização de ações de retenção.",
      "en": "I developed a student attrition model using data from over 350,000 students to estimate revenue at risk and help prioritize retention efforts."
    },
    "context": {
      "pt": "Aplicação específica vinculada à iniciativa de estruturação da área de Ciência de Dados em instituição de ensino superior.",
      "en": "Specific application connected to the Data Science Practice initiative at a higher education institution."
    },
    "problem": {
      "pt": "Ações de retenção costumavam ocorrer após sinais tardios de inadimplência ou trancamento, sem priorização apoiada em dados.",
      "en": "Retention efforts typically started after late signals such as missed payments or withdrawal, without data-informed prioritization."
    },
    "role": {
      "pt": "Desenvolvedora do modelo de evasão e da camada de explicabilidade.",
      "en": "Developer of the attrition model and explainability layer."
    },
    "team": {
      "pt": "Colaboração com marketing, retenção e áreas pedagógicas.",
      "en": "Collaboration with marketing, retention, and academic teams."
    },
    "constraints": {
      "pt": "Cada alerta precisava apresentar fatores associados para orientar o contato humano.",
      "en": "Alerts needed to highlight associated factors to guide human outreach."
    },
    "architecture": {
      "pt": "Preparação de atributos em SQL/Python → LightGBM com validação temporal → explicabilidade SHAP → priorização de listas para retenção.",
      "en": "SQL/Python feature pipeline → LightGBM with temporal validation → SHAP explainability → prioritized lists for retention."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Regras apenas após atraso financeiro",
          "en": "Rules triggered only after delinquency"
        },
        "description": {
          "pt": "Acionar contato somente depois de inadimplência.",
          "en": "Triggering outreach only after missed payments."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Sinalização tardia para apoiar ações preventivas.",
          "en": "Too late to inform preventive outreach."
        }
      },
      {
        "name": {
          "pt": "LightGBM com validação temporal e SHAP",
          "en": "LightGBM with temporal validation and SHAP"
        },
        "description": {
          "pt": "Modelo tabular com fatores associados por aluno.",
          "en": "Tabular model showing associated factors per student."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Apoiou a priorização das listas de retenção com transparência sobre os sinais observados.",
          "en": "Helped prioritize retention lists with visibility into observed signals."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Validação temporal respeitando a ordem dos períodos acadêmicos.",
        "en": "Temporal validation preserving the chronological order of academic terms."
      },
      {
        "pt": "Explicabilidade com SHAP para mostrar fatores associados (sem inferir causalidade).",
        "en": "SHAP explainability surfacing associated factors (without claiming causality)."
      }
    ],
    "implementation": {
      "pt": "Listas priorizadas com os principais fatores associados disponibilizadas para o time de retenção.",
      "en": "Prioritized lists with top associated factors provided to the retention team."
    },
    "technologies": [
      "Python",
      "LightGBM",
      "Scikit-learn",
      "SHAP",
      "SQL",
      "Pandas"
    ],
    "outcomes": {
      "pt": "Estimativa de receita em risco e listas priorizadas para apoiar ações de retenção.",
      "en": "Revenue-at-risk estimate and prioritized lists supporting retention efforts."
    },
    "measurementMethod": {
      "pt": "Validação temporal do modelo e estimativa de exposição sobre a base analisada.",
      "en": "Temporal validation of the model and exposure sizing over the analyzed student base."
    },
    "limitations": {
      "pt": "Os valores SHAP expressam associações estatísticas aprendidas pelo modelo e não devem ser interpretados como relação de causalidade.",
      "en": "SHAP values capture statistical associations learned by the model and should not be interpreted as causal relationships."
    },
    "lessonsLearned": [
      {
        "pt": "Mudanças de engajamento no ambiente virtual ajudam a identificar risco antes de sinais administrativos mais tardios.",
        "en": "Changes in LMS engagement help flag risk before later administrative signals."
      }
    ],
    "reusability": {
      "pt": "Arquitetura LightGBM + SHAP + validação temporal adaptável a outros casos de retenção.",
      "en": "LightGBM + SHAP + temporal validation pattern adaptable to other retention cases."
    },
    "indicators": [
      {
        "id": "ind-edu-base",
        "label": {
          "pt": "alunos na base analisada",
          "en": "students in analyzed base"
        },
        "displayText": {
          "pt": "Mais de 350 mil",
          "en": "350,000+"
        },
        "evidenceType": "reported",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Base histórica declarada analisada pelo modelo (mais de 350 mil alunos).",
          "en": "Reported historical student base analyzed by the model (over 350,000 students)."
        }
      }
    ],
    "tags": [
      "LightGBM",
      "SHAP",
      "Churn",
      "Python",
      "Temporal Validation"
    ],
    "myContribution": {
      "pt": "Engenharia de atributos acadêmicos e financeiros, treinamento do modelo LightGBM com validação temporal, explicabilidade com SHAP e apoio à priorização das ações de retenção.",
      "en": "Engineered academic and financial features, trained the LightGBM model with temporal validation, implemented SHAP explainability, and supported retention prioritization."
    },
    "diagramConceptLocalized": {
      "pt": "[Engajamento Acadêmico · Notas · Dados Financeiros]\n  └──> [LightGBM com Validação Temporal]\n        └──> [Explicabilidade SHAP (fatores associados)]\n              └──> [Priorização de Ações de Retenção]",
      "en": "[Academic Engagement · Grades · Financial Signals]\n  └──> [LightGBM with Temporal Validation]\n        └──> [SHAP Explainability (associated drivers)]\n              └──> [Prioritized Retention Outreach]"
    },
    "relatedProjectSlug": "establishing-data-science-practice",
    "relatedProjectLabel": {
      "pt": "Ver iniciativa principal: Estruturação da área de Ciência de Dados",
      "en": "See parent initiative: Building a Data Science Practice"
    }
  },
  {
    "slug": "enterprise-mlops-platforms",
    "title": {
      "pt": "MLOps em produção em Azure e AWS",
      "en": "Production MLOps on Azure and AWS"
    },
    "sector": {
      "pt": "Financeiro e automotivo",
      "en": "Financial & Automotive"
    },
    "stage": "completed",
    "domain": "architecture_cloud",
    "featured": false,
    "summary": {
      "pt": "Implantei e operei modelos de machine learning em AWS e Azure, com esteiras de entrega, versionamento e monitoramento em produção.",
      "en": "I deployed and operated machine learning models in production on AWS and Azure, with automated delivery pipelines, versioning, and monitoring."
    },
    "context": {
      "pt": "Ambientes distintos em AWS e em Azure/Databricks demandando implantação e operação rastreável de modelos de Machine Learning em produção.",
      "en": "Distinct environments on AWS and Azure/Databricks requiring traceable production deployment and operation of ML models."
    },
    "problem": {
      "pt": "Entregas manuais dificultavam versionamento, repetibilidade de deploy e acompanhamento dos modelos em produção.",
      "en": "Manual handoffs hindered versioning, repeatable deployments, and production model monitoring."
    },
    "role": {
      "pt": "Engenheira de Machine Learning e MLOps.",
      "en": "Machine Learning & MLOps Engineer."
    },
    "team": {
      "pt": "Colaboração entre ciência de dados, engenharia e plataforma.",
      "en": "Collaboration across data science, engineering, and platform teams."
    },
    "constraints": {
      "pt": "Cada provedor possuía arquitetura e serviços próprios; separação de ambientes e rastreabilidade eram essenciais.",
      "en": "Each cloud provider had its own architecture and services; environment separation and traceability were essential."
    },
    "architecture": {
      "pt": "Fluxos separados por ambiente — AWS: Feature Store → SageMaker → CodePipeline (CI/CD) → CloudWatch. Azure e Databricks: Azure DevOps (CI/CD) → Databricks Model Serving → monitoramento com Azure ML, com rastreabilidade via MLflow onde documentada.",
      "en": "Separate flows per environment — AWS: Feature Store → SageMaker → CodePipeline (CI/CD) → CloudWatch. Azure and Databricks: Azure DevOps (CI/CD) → Databricks Model Serving → Azure ML monitoring, with MLflow tracking where documented."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Deploy manual sem esteira",
          "en": "Manual deployment without pipelines"
        },
        "description": {
          "pt": "Publicar modelos manualmente sem versionamento automatizado.",
          "en": "Deploying models manually without automated versioning."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Baixa rastreabilidade e maior risco em mudanças.",
          "en": "Weak traceability and higher risk during updates."
        }
      },
      {
        "name": {
          "pt": "Esteiras específicas em AWS e em Azure/Databricks",
          "en": "Dedicated pipelines on AWS and Azure/Databricks"
        },
        "description": {
          "pt": "Usar os serviços adequados a cada ambiente com versionamento e monitoramento.",
          "en": "Use the services fitted to each environment with versioning and monitoring."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Organizou implantação e operação em produção respeitando o contexto de cada nuvem.",
          "en": "Organized production deployment and operations according to each cloud context."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Separação clara dos serviços usados em AWS (SageMaker, Feature Store, CodePipeline, CloudWatch) e em Azure/Databricks (Databricks Model Serving, Azure DevOps, Azure ML).",
        "en": "Clear separation between AWS services (SageMaker, Feature Store, CodePipeline, CloudWatch) and Azure/Databricks services (Databricks Model Serving, Azure DevOps, Azure ML)."
      },
      {
        "pt": "Rastreabilidade de artefatos com MLflow onde documentada.",
        "en": "Artifact traceability with MLflow where documented."
      }
    ],
    "implementation": {
      "pt": "Modelos implantados e operados em produção nos respectivos ambientes de nuvem. Projeto concluído.",
      "en": "Models deployed and operated in production within their respective cloud environments. Engagement completed."
    },
    "technologies": [
      "AWS SageMaker",
      "Feature Store",
      "CodePipeline",
      "CloudWatch",
      "Databricks Model Serving",
      "Azure DevOps",
      "Azure ML",
      "MLflow"
    ],
    "outcomes": {
      "pt": "Implantação e operação de modelos em produção com esteiras de entrega, versionamento e monitoramento.",
      "en": "Production deployment and operation of ML models with delivery pipelines, versioning, and monitoring."
    },
    "measurementMethod": {
      "pt": "Avaliação qualitativa da padronização de entregas e monitoramento.",
      "en": "Qualitative assessment of delivery standardization and monitoring."
    },
    "limitations": {
      "pt": "As arquiteturas em AWS e Azure/Databricks correspondem a ambientes distintos, cada um utilizando seu próprio conjunto de serviços de MLOps.",
      "en": "The AWS and Azure/Databricks architectures belong to separate environments, each using its own set of MLOps services."
    },
    "lessonsLearned": [
      {
        "pt": "Respeitar os serviços nativos de cada provedor evita complexidade desnecessária nas esteiras de entrega.",
        "en": "Respecting each cloud provider’s native services avoids unnecessary complexity in delivery pipelines."
      }
    ],
    "reusability": {
      "pt": "Padrões reutilizáveis para entrega e monitoramento de modelos em AWS e Azure/Databricks.",
      "en": "Reusable patterns for deploying and monitoring models across AWS and Azure/Databricks."
    },
    "indicators": [],
    "tags": [
      "MLOps",
      "AWS",
      "SageMaker",
      "Azure ML",
      "Databricks Model Serving",
      "MLflow",
      "CI/CD"
    ],
    "myContribution": {
      "pt": "Na AWS, desenhei a arquitetura de ML, implantei modelos e acompanhei sua operação em produção. A arquitetura incluía SageMaker, Feature Store, CodePipeline e CloudWatch. Em Azure e Databricks, trabalhei com publicação de modelos no Databricks Model Serving, CI/CD no Azure DevOps e monitoramento com Azure ML.",
      "en": "On AWS, I designed the ML architecture, deployed models, and supported production operations. The architecture included SageMaker, Feature Store, CodePipeline, and CloudWatch. On Azure and Databricks, I deployed models using Databricks Model Serving, implemented CI/CD with Azure DevOps, and used Azure ML for monitoring."
    },
    "diagramConceptLocalized": {
      "pt": "[Fluxo AWS]\n  Feature Store → SageMaker → CodePipeline (CI/CD) → Produção & CloudWatch\n\n[Fluxo Azure e Databricks]\n  Azure DevOps (CI/CD) → Databricks Model Serving → Produção & Azure ML\n  (Rastreabilidade com MLflow onde documentada)",
      "en": "[AWS Flow]\n  Feature Store → SageMaker → CodePipeline (CI/CD) → Production & CloudWatch\n\n[Azure & Databricks Flow]\n  Azure DevOps (CI/CD) → Databricks Model Serving → Production & Azure ML\n  (MLflow tracking where documented)"
    }
  },
  {
    "slug": "accounting-data-tool-evaluation",
    "title": {
      "pt": "Avaliação de tecnologia para dados contábeis",
      "en": "Evaluating a Tool for Accounting Data"
    },
    "sector": {
      "pt": "Instituição financeira",
      "en": "Financial Institution"
    },
    "stage": "poc",
    "domain": "governance_sap",
    "featured": false,
    "summary": {
      "pt": "Conduzi uma prova de conceito de desempenho e conciliação de saldos que fundamentou a recomendação de não adotar a ferramenta.",
      "en": "I tested performance and balance reconciliation in a proof of concept that informed a recommendation against adopting the tool."
    },
    "context": {
      "pt": "Avaliação prévia à contratação de ferramenta para movimentação de dados contábeis sujeitos a auditoria.",
      "en": "Pre-procurement evaluation of a tool for moving audit-sensitive accounting data."
    },
    "problem": {
      "pt": "Verificar empiricamente se a ferramenta atendia aos requisitos de desempenho e conciliação exata de saldos antes de avançar para contratação.",
      "en": "Verify empirically whether the tool met performance and exact balance reconciliation requirements prior to procurement."
    },
    "role": {
      "pt": "Responsável técnica pela prova de conceito e parecer de recomendação.",
      "en": "Technical lead for the proof of concept and recommendation report."
    },
    "team": {
      "pt": "Atuação em conjunto com arquitetura corporativa, finanças e auditoria.",
      "en": "Collaboration with enterprise architecture, finance, and audit stakeholders."
    },
    "constraints": {
      "pt": "Conciliação exata de saldos como requisito obrigatório em contexto sujeito a auditoria e controles SOX.",
      "en": "Exact balance reconciliation as a mandatory requirement in an audit-sensitive SOX context."
    },
    "architecture": {
      "pt": "Ambiente isolado de prova de conceito com testes de desempenho e verificação automática de conciliação de saldos.",
      "en": "Isolated proof of concept environment running performance benchmarks and balance reconciliation checks."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Contratar apenas com base em demos comerciais",
          "en": "Procure based solely on sales demos"
        },
        "description": {
          "pt": "Avançar para contratação sem prova de conceito.",
          "en": "Moving to procurement without a proof of concept."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Não verificaria o requisito de conciliação exata nas condições reais.",
          "en": "Would not verify exact reconciliation under realistic conditions."
        }
      },
      {
        "name": {
          "pt": "Prova de conceito + recomendação de não adoção",
          "en": "Proof of concept + non-adoption recommendation"
        },
        "description": {
          "pt": "Testar desempenho e conciliação de saldos antes da contratação.",
          "en": "Test performance and balance reconciliation prior to procurement."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Fundamentou tecnicamente a recomendação contrária à adoção.",
          "en": "Provided the technical basis for recommending against adoption."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Definição da conciliação exata de saldos como requisito eliminatório.",
        "en": "Treated exact balance reconciliation as a mandatory requirement."
      },
      {
        "pt": "Formalização da recomendação de não adoção com base nos resultados da prova de conceito.",
        "en": "Formalized the non-adoption recommendation based on proof of concept findings."
      }
    ],
    "implementation": {
      "pt": "Parecer técnico entregue em etapa prévia à contratação.",
      "en": "Technical assessment delivered prior to procurement."
    },
    "technologies": [
      "Data Reconciliation",
      "Performance Testing",
      "SOX Controls",
      "Technical Evaluation"
    ],
    "outcomes": {
      "pt": "Recomendação fundamentada de não adotar a ferramenta avaliada.",
      "en": "Evidence-based recommendation against adopting the evaluated tool."
    },
    "measurementMethod": {
      "pt": "Testes de desempenho e verificação de conciliação de saldos na prova de conceito.",
      "en": "Performance testing and balance reconciliation verification during the PoC."
    },
    "limitations": {
      "pt": "Avaliação técnica prévia à contratação, focada em desempenho e conciliação de saldos no cenário de teste definido para a prova de conceito.",
      "en": "Pre-procurement technical evaluation focused on performance and balance reconciliation under the proof-of-concept test scope."
    },
    "lessonsLearned": [
      {
        "pt": "Provas de conceito focadas em requisitos eliminatórios ajudam a embasar decisões de não adoção antes do contrato.",
        "en": "PoCs focused on mandatory requirements support informed non-adoption decisions before contracting."
      }
    ],
    "reusability": {
      "pt": "Roteiro de avaliação técnica reutilizável em processos prévios à contratação.",
      "en": "Evaluation checklist reusable in pre-procurement reviews."
    },
    "indicators": [],
    "tags": [
      "PoC",
      "Decision Intelligence",
      "Non-Adoption",
      "SOX",
      "Financial Data"
    ],
    "myContribution": {
      "pt": "Planejei e conduzi os testes de desempenho e conciliação de saldos com massas realistas, tratando a conciliação exata como requisito obrigatório, e redigi a recomendação contrária à adoção.",
      "en": "Planned and executed performance and balance reconciliation tests with realistic data, treating exact reconciliation as a mandatory requirement, and authored the recommendation against adoption."
    },
    "diagramConceptLocalized": {
      "pt": "[Dados Contábeis de Teste]\n  └──> [Prova de Conceito: Desempenho e Conciliação de Saldos]\n        └──> [Requisito de Conciliação Exata]\n              └──> [Recomendação de Não Adoção]",
      "en": "[Accounting Test Data]\n  └──> [Proof of Concept: Performance & Balance Reconciliation]\n        └──> [Exact Reconciliation Requirement]\n              └──> [Recommendation Against Adoption]"
    }
  },
  {
    "slug": "monetary-policy-nlp-signals",
    "title": {
      "pt": "NLP para política monetária e sentimento de mercado",
      "en": "NLP for Monetary Policy and Market Sentiment"
    },
    "sector": {
      "pt": "Mercado de capitais e corretoras",
      "en": "Capital Markets & Brokerages"
    },
    "stage": "completed",
    "domain": "data_science_ml",
    "featured": false,
    "summary": {
      "pt": "Desenvolvi um fluxo de processamento de texto para comparar atas do Copom e analisar sinais de sentimento em notícias e redes sociais.",
      "en": "I built a text processing pipeline to compare Brazilian monetary policy committee minutes and analyze market sentiment in news and social media."
    },
    "context": {
      "pt": "Equipes de pesquisa e mercado precisando acompanhar de forma estruturada dois tipos distintos de fonte textual: atas oficiais do Copom e fluxo de notícias e redes sociais.",
      "en": "Research and market teams tracking two distinct text sources systematically: official Brazilian monetary policy committee (Copom) minutes, and news and social media feeds."
    },
    "problem": {
      "pt": "A leitura exclusivamente manual dificultava comparar alterações entre atas consecutivas e sintetizar sinais recorrentes em notícias e redes sociais.",
      "en": "Manual reading alone made comparing wording shifts across consecutive minutes and summarizing recurring signals from news and social media slow."
    },
    "role": {
      "pt": "Cientista de Dados.",
      "en": "Data Scientist."
    },
    "team": {
      "pt": "Colaboração com especialistas de mercado.",
      "en": "Collaboration with financial market specialists."
    },
    "constraints": {
      "pt": "Terminologia econômica específica em português e ruído em fontes públicas de notícias e redes sociais.",
      "en": "Domain-specific Portuguese economic terminology and noise in public news and social media feeds."
    },
    "architecture": {
      "pt": "Duas frentes de ingestão separadas — (1) Atas oficiais do Copom e (2) Notícias e redes sociais → limpeza e processamento textual (embeddings/NLP) → comparação semântica e sinais de sentimento → painéis consumidos pelos analistas.",
      "en": "Two separate ingestion streams — (1) Official Copom minutes and (2) News and social media → text cleaning and NLP/embeddings processing → semantic comparison and sentiment signals → analyst-facing dashboards."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Contagem estática de palavras",
          "en": "Static keyword counting"
        },
        "description": {
          "pt": "Usar apenas listas fixas de termos positivos/negativos.",
          "en": "Relying only on fixed positive/negative word lists."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Perde nuances de contexto econômico.",
          "en": "Misses economic context nuances."
        }
      },
      {
        "name": {
          "pt": "Processamento de texto contextual por tipo de fonte",
          "en": "Contextual text processing per source type"
        },
        "description": {
          "pt": "Tratar atas oficiais e notícias/redes sociais com fluxos adequados a cada texto.",
          "en": "Process official minutes and news/social media using flows tailored to each source."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Separou melhor ruído público de alterações de redação em documentos oficiais.",
          "en": "Better separated public noise from wording changes in official releases."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Separação explícita entre o fluxo de atas do Copom e o fluxo de notícias e redes sociais.",
        "en": "Explicit separation between the Copom minutes pipeline and the news/social media pipeline."
      },
      {
        "pt": "Comparação entre atas consecutivas destacando termos adicionados e removidos.",
        "en": "Comparison between consecutive minutes highlighting added and removed wording."
      }
    ],
    "implementation": {
      "pt": "Fluxo entregue com painéis analíticos para consulta pelos usuários de pesquisa.",
      "en": "Pipeline delivered with analytical views used by research analysts."
    },
    "technologies": [
      "Python",
      "NLP",
      "Transformers",
      "spaCy",
      "NLTK",
      "APIs"
    ],
    "outcomes": {
      "pt": "Sinais de mudança de redação nas atas e sinais de sentimento consolidados em painéis para consulta da equipe.",
      "en": "Wording-shift signals from minutes and sentiment signals consolidated in analyst dashboards."
    },
    "measurementMethod": {
      "pt": "Revisão qualitativa com especialistas de mercado.",
      "en": "Qualitative review with market specialists."
    },
    "limitations": {
      "pt": "A aplicação gera sinais analíticos para apoio à pesquisa e não realiza execução de ordens nem negociação automatizada de ativos.",
      "en": "The application generates analytical signals to support research and does not execute orders or perform automated asset trading."
    },
    "lessonsLearned": [
      {
        "pt": "A remoção de termos entre atas consecutivas pode ser tão relevante quanto a inclusão de novas expressões.",
        "en": "Removing terms across consecutive minutes can be as informative as adding new phrases."
      }
    ],
    "reusability": {
      "pt": "Padrão aplicável a comparação de documentos regulatórios e leitura estruturada de textos.",
      "en": "Pattern reusable for regulatory document comparison and structured text analysis."
    },
    "indicators": [],
    "tags": [
      "NLP",
      "Python",
      "Transformers",
      "Copom",
      "Sentiment Analysis"
    ],
    "myContribution": {
      "pt": "Construção do pipeline de processamento de texto para as duas fontes (atas do Copom e notícias/redes sociais), comparação semântica entre comunicados consecutivos e entrega de painéis analíticos para consumo pela equipe de pesquisa.",
      "en": "Built the text processing pipeline for both sources (Copom minutes and news/social media), implemented semantic comparison across consecutive minutes, and delivered analytical views for the research team."
    },
    "diagramConceptLocalized": {
      "pt": "[Fonte 1: Atas Oficiais do Copom] ──> [Comparação Semântica entre Atas]\n[Fonte 2: Notícias e Redes Sociais] ──> [Análise de Sinais de Sentimento]\n                                              └──> [Consumo por Analistas via Painéis]",
      "en": "[Source 1: Official Copom Minutes] ──> [Semantic Comparison Across Releases]\n[Source 2: News & Social Media] ──> [Sentiment Signal Analysis]\n                                        └──> [Analyst Consumption via Dashboards]"
    }
  },
  {
    "slug": "multi-cloud-infrastructure-optimization",
    "title": {
      "pt": "Otimização de custos de nuvem e CI/CD",
      "en": "Cloud Cost Optimization & CI/CD"
    },
    "sector": {
      "pt": "Plataforma corporativa multi-cloud",
      "en": "Multi-Cloud Enterprise Platform"
    },
    "stage": "completed",
    "domain": "architecture_cloud",
    "featured": false,
    "summary": {
      "pt": "Reduzi em 70% o tempo de implantação com automação de CI/CD. Também ajustei recursos de nuvem à demanda e automatizei o desligamento de capacidade ociosa.",
      "en": "I reduced deployment time by 70% through CI/CD automation. I also right-sized cloud resources and automated the shutdown of idle capacity."
    },
    "context": {
      "pt": "Ambientes analíticos em Azure e GCP com implantações manuais e recursos ociosos.",
      "en": "Analytics environments on Azure and GCP with manual deployments and idle resources."
    },
    "problem": {
      "pt": "Implantações lentas sujeitas a erro manual e capacidade ociosa elevando o consumo de nuvem.",
      "en": "Slow, error-prone manual deployments and idle capacity increasing cloud usage."
    },
    "role": {
      "pt": "Líder técnica / engenharia de plataforma.",
      "en": "Technical lead / platform engineering."
    },
    "team": {
      "pt": "Atuação conjunta com engenharia e áreas financeiras.",
      "en": "Joint work with engineering and finance teams."
    },
    "constraints": {
      "pt": "Ajustar recursos à demanda sem interromper cargas produtivas.",
      "en": "Align resources to demand without disrupting production workloads."
    },
    "architecture": {
      "pt": "Azure: esteiras CI/CD padronizadas com verificações pós-implantação. Custos de nuvem (incluindo GCP): acompanhamento de consumo → redimensionamento, escala automática e desligamento de capacidade ociosa.",
      "en": "Azure: standardized CI/CD pipelines with post-deployment checks. Cloud costs (including GCP): usage monitoring → rightsizing, autoscaling, and idle capacity shutdown."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Implantações e desligamentos manuais",
          "en": "Manual deployments and shutdowns"
        },
        "description": {
          "pt": "Depender de execução humana recorrente.",
          "en": "Relying on recurring manual operations."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Maior tempo de implantação e risco de esquecer recursos ligados.",
          "en": "Longer deployment time and risk of leaving idle resources running."
        }
      },
      {
        "name": {
          "pt": "CI/CD padronizado + redimensionamento e desligamento automático",
          "en": "Standardized CI/CD + rightsizing and automated shutdown"
        },
        "description": {
          "pt": "Automatizar entregas e ajustar capacidade à demanda real.",
          "en": "Automate delivery and align capacity with actual demand."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Reduziu em 70% o tempo de implantação medido durante o projeto e organizou o uso de capacidade ociosa.",
          "en": "Reduced deployment time by 70% as measured during the project and addressed idle capacity."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Padronização das esteiras de CI/CD em Azure com verificações após a implantação.",
        "en": "Standardized Azure CI/CD pipelines with post-deployment checks."
      },
      {
        "pt": "Redimensionamento, escala automática e desligamento de capacidade ociosa acompanhados por monitoramento de consumo (incluindo GCP).",
        "en": "Rightsizing, autoscaling, and idle shutdown backed by usage monitoring (including on GCP)."
      }
    ],
    "implementation": {
      "pt": "Esteiras de CI/CD em Azure e práticas de otimização de custos de nuvem, inclusive em GCP.",
      "en": "Azure CI/CD pipelines and cloud cost optimization practices, including on GCP."
    },
    "technologies": [
      "Azure",
      "GCP",
      "Azure DevOps",
      "CI/CD",
      "FinOps",
      "Rightsizing",
      "Autoscaling"
    ],
    "outcomes": {
      "pt": "Redução de 70% no tempo de implantação (medido durante o projeto) e ajustes contínuos de capacidade ociosa e consumo.",
      "en": "70% reduction in deployment time (measured during the project) alongside rightsizing and idle-capacity automation."
    },
    "measurementMethod": {
      "pt": "Comparação antes e depois do tempo de implantação registrada durante a automação de CI/CD em Azure (evidências mantidas pelo cliente).",
      "en": "Before-and-after deployment time comparison recorded during the Azure CI/CD automation (evidence retained by the customer)."
    },
    "limitations": {
      "pt": "A redução de 70% refere-se ao tempo de implantação na automação de CI/CD em Azure; as frentes de otimização de custos em GCP foram conduzidas separadamente.",
      "en": "The 70% reduction applies to deployment time in the Azure CI/CD automation; GCP cost optimization efforts were conducted separately."
    },
    "lessonsLearned": [
      {
        "pt": "Separar claramente métricas de velocidade de entrega de métricas de custo evita interpretações equivocadas.",
        "en": "Keeping delivery-speed metrics separate from cost metrics avoids misleading comparisons."
      }
    ],
    "reusability": {
      "pt": "Práticas replicáveis em ambientes analíticos em nuvem.",
      "en": "Practices applicable across cloud analytics environments."
    },
    "indicators": [
      {
        "id": "ind-fin-dep",
        "label": {
          "pt": "no tempo de implantação",
          "en": "in deployment time"
        },
        "displayText": {
          "pt": "Redução de 70%",
          "en": "70% reduction"
        },
        "evidenceType": "measured",
        "isQualitative": false,
        "calculationMethod": {
          "pt": "Redução medida no tempo de implantação em Azure; evidências mantidas pelo cliente.",
          "en": "Measured reduction in Azure deployment time; evidence retained by the customer."
        }
      }
    ],
    "tags": [
      "FinOps",
      "Azure",
      "GCP",
      "CI/CD",
      "Rightsizing",
      "Autoscaling"
    ],
    "myContribution": {
      "pt": "Padronizei as esteiras de CI/CD em Azure, incluindo verificações após a implantação. Na frente de custos de nuvem, trabalhei com redimensionamento, escala automática e acompanhamento de consumo, inclusive em GCP.",
      "en": "I standardized CI/CD pipelines on Azure and added post-deployment checks. My cloud cost optimization work included rightsizing, autoscaling, and usage monitoring, including on GCP."
    },
    "diagramConceptLocalized": {
      "pt": "[Azure CI/CD]\n  Padronização das Esteiras → Verificações Pós-Implantação → -70% no Tempo de Implantação (Medido)\n\n[Custos de Nuvem (incluindo GCP)]\n  Acompanhamento de Consumo → Redimensionamento · Escala Automática · Desligamento Ocioso",
      "en": "[Azure CI/CD]\n  Standardized Pipelines → Post-Deployment Checks → 70% Reduction in Deployment Time (Measured)\n\n[Cloud Costs (including GCP)]\n  Usage Monitoring → Rightsizing · Autoscaling · Idle Shutdown"
    }
  },
  {
    "slug": "sap-business-data-fabric-semantic-layer",
    "title": {
      "pt": "Integração SAP e camada semântica",
      "en": "SAP Integration & Semantic Modeling"
    },
    "sector": {
      "pt": "Finanças e operações",
      "en": "Finance & Operations"
    },
    "stage": "completed",
    "domain": "governance_sap",
    "featured": false,
    "summary": {
      "pt": "Participei da migração para SAP S/4HANA e da implantação do SAP Datasphere, preservando regras de negócio e hierarquias financeiras para uso analítico.",
      "en": "I contributed to the SAP S/4HANA migration and SAP Datasphere rollout, preserving business rules and financial hierarchies for analytics."
    },
    "context": {
      "pt": "Migração para SAP S/4HANA acompanhada da implantação do SAP Datasphere para apoiar consumo analítico de finanças e operações.",
      "en": "SAP S/4HANA migration paired with an SAP Datasphere rollout supporting finance and operations analytics."
    },
    "problem": {
      "pt": "Consumo direto de tabelas físicas cruas do ERP exigia reconstruir regras de negócio, lógicas de estorno e hierarquias financeiras.",
      "en": "Consuming raw physical ERP tables forced teams to rebuild business rules, reversal logic, and financial hierarchies."
    },
    "role": {
      "pt": "Especialista em dados e modelagem semântica SAP.",
      "en": "SAP data and semantic modeling specialist."
    },
    "team": {
      "pt": "Atuação integrada com equipes SAP, finanças e operações.",
      "en": "Joint work with SAP, finance, and operations teams."
    },
    "constraints": {
      "pt": "Preservar regras e hierarquias financeiras do ERP durante a integração com o consumo analítico.",
      "en": "Preserve ERP business rules and financial hierarchies when integrating downstream analytics."
    },
    "architecture": {
      "pt": "SAP S/4HANA (CDS Views) → SAP Datasphere (Spaces isolados por domínio e camada semântica) → consumo analítico por finanças e operações.",
      "en": "SAP S/4HANA (CDS Views) → SAP Datasphere (domain-specific Spaces and semantic layer) → analytics consumption for finance and operations."
    },
    "evaluatedOptions": [
      {
        "name": {
          "pt": "Extração direta de tabelas físicas",
          "en": "Direct extraction of physical tables"
        },
        "description": {
          "pt": "Ignorar CDS Views e reconstruir regras fora do ERP.",
          "en": "Bypassing CDS Views and rebuilding rules outside the ERP."
        },
        "verdict": "rejected",
        "reason": {
          "pt": "Quebrava hierarquias e aumentava o esforço de reconciliação.",
          "en": "Broke hierarchies and increased reconciliation effort."
        }
      },
      {
        "name": {
          "pt": "CDS Views e camada semântica no SAP Datasphere",
          "en": "CDS Views and semantic layer in SAP Datasphere"
        },
        "description": {
          "pt": "Organizar Spaces por domínio preservando regras e hierarquias do S/4HANA.",
          "en": "Organize domain Spaces preserving S/4HANA rules and hierarchies."
        },
        "verdict": "chosen",
        "reason": {
          "pt": "Preservou definições de negócio alinhadas com finanças e operações.",
          "en": "Preserved business definitions aligned across finance and operations."
        }
      }
    ],
    "technicalDecisions": [
      {
        "pt": "Uso de CDS Views do S/4HANA para preservar regras de negócio e hierarquias financeiras.",
        "en": "Used S/4HANA CDS Views to preserve business rules and financial hierarchies."
      },
      {
        "pt": "Organização de Spaces por domínio no SAP Datasphere com definições alinhadas junto a finanças e operações.",
        "en": "Structured domain-specific Spaces in SAP Datasphere aligned with finance and operations teams."
      }
    ],
    "implementation": {
      "pt": "Camada semântica implantada no SAP Datasphere sobre o SAP S/4HANA para consumo analítico.",
      "en": "Semantic layer implemented in SAP Datasphere over SAP S/4HANA for analytics consumption."
    },
    "technologies": [
      "SAP S/4HANA",
      "CDS Views",
      "SAP Datasphere",
      "Domain Spaces",
      "Semantic Modeling"
    ],
    "outcomes": {
      "pt": "Regras de negócio e hierarquias financeiras preservadas na camada semântica para uso analítico por finanças e operações.",
      "en": "Business rules and financial hierarchies preserved in the semantic layer for finance and operations analytics."
    },
    "measurementMethod": {
      "pt": "Alinhamento das definições semânticas com as áreas de finanças e operações.",
      "en": "Alignment of semantic definitions with finance and operations teams."
    },
    "limitations": {
      "pt": "Escopo concentrado em SAP S/4HANA, CDS Views, SAP Datasphere e Spaces por domínio para consumo analítico de finanças e operações.",
      "en": "Scope centered on SAP S/4HANA, CDS Views, SAP Datasphere, and domain Spaces for finance and operations analytics."
    },
    "lessonsLearned": [
      {
        "pt": "Alinhar cedo as hierarquias financeiras com as áreas de negócio reduz retrabalho na camada analítica.",
        "en": "Aligning financial hierarchies early with business teams cuts rework in the analytics layer."
      }
    ],
    "reusability": {
      "pt": "Modelo de organização em Spaces por domínio reutilizável em iniciativas SAP Datasphere.",
      "en": "Domain Space organization reusable in SAP Datasphere initiatives."
    },
    "indicators": [],
    "tags": [
      "SAP S/4HANA",
      "CDS Views",
      "SAP Datasphere",
      "Semantic Layer",
      "Finance"
    ],
    "myContribution": {
      "pt": "Estruturei a camada semântica no SAP Datasphere com espaços por domínio e alinhei definições com as áreas de finanças e operações. O desenho priorizou a preservação das regras do ERP na integração com as ferramentas de análise.",
      "en": "I structured the semantic layer in SAP Datasphere using domain-specific spaces and aligned definitions with finance and operations teams. The design preserved ERP business rules for downstream analytics."
    },
    "diagramConceptLocalized": {
      "pt": "[SAP S/4HANA · CDS Views]\n  └──> [SAP Datasphere · Spaces por Domínio]\n        └──> [Camada Semântica (Regras e Hierarquias Financeiras)]\n              └──> [Consumo Analítico · Finanças e Operações]",
      "en": "[SAP S/4HANA · CDS Views]\n  └──> [SAP Datasphere · Domain Spaces]\n        └──> [Semantic Layer (Business Rules & Financial Hierarchies)]\n              └──> [Analytics Consumption · Finance & Operations]"
    }
  }
];
