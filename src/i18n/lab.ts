export const projects = [
  {
    "title": "OnePage",
    "image": "onepage.png",
    "stack": "React · TypeScript · NestJS · Prisma · PostgreSQL",
    "type": {
      "pt": "Aplicação full-stack",
      "en": "Full-stack application"
    },
    "body": {
      "pt": "Quanto do esforço de uma equipe vai para retrabalho? Criei um painel que permite investigar essa pergunta por projeto, sprint e etapa. Cada indicador pode ser conferido nas tarefas que entram no cálculo.",
      "en": "How much team effort goes into rework? I built a dashboard that lets users investigate by project, sprint and delivery stage. Each metric can be checked against the underlying work items."
    },
    "decision": {
      "pt": "Usei uma chave por cliente e tarefa para que a reimportação de um CSV atualize as horas sem contá-las duas vezes.",
      "en": "I keyed each issue by client and issue ID so a repeated CSV import updates hours without double-counting them."
    },
    "evidence": {
      "pt": "Demonstração local com dados sintéticos.",
      "en": "Local demo with synthetic data."
    },
    "url": "https://github.com/sluiz-stf/onepage"
  },
  {
    "title": "Knowledge Desk",
    "image": "knowledge-desk.png",
    "stack": "Python · FastAPI · ChromaDB · Streamlit · OpenAI",
    "type": {
      "pt": "Prova de conceito de RAG",
      "en": "RAG proof of concept"
    },
    "decision": {
      "pt": "Separei a falta de evidência de uma falha no serviço. Se a API estiver indisponível, a avaliação registra um erro e não dá crédito ao sistema por ter recusado a pergunta.",
      "en": "I separated insufficient evidence from service failures. When the API is unavailable, the evaluator records an error and gives the system no credit for declining the question."
    },
    "evidence": {
      "pt": "Demonstração local testada. OpenAI e Cross-Encoder testados com simulações.",
      "en": "Local demo tested. OpenAI and Cross-Encoder tests used simulated outputs."
    },
    "url": "https://github.com/sluiz-stf/rag-genai-poc"
  },
  {
    "title": "Market Signals",
    "image": "market-signals.png",
    "stack": "Python · pandas · scikit-learn · PyTorch",
    "type": {
      "pt": "Experimento de séries temporais",
      "en": "Time-series experiment"
    },
    "body": {
      "pt": "Comparei modelos de classificação e regressão em quatro períodos de teste por cenário. Na previsão da máxima seguinte, a LSTM teve menor erro absoluto médio que a regressão Ridge na série diária e maior na horária.",
      "en": "I compared classification and regression models across four test windows per scenario. For the next high, the LSTM had lower mean absolute error than Ridge on the daily series and higher error on the hourly series."
    },
    "decision": {
      "pt": "Separei treino e teste no tempo e ajustei a normalização apenas com os dados de treino. O painel permite comparar cada período com uma referência simples.",
      "en": "I split observations chronologically and fitted scalers on training data only. The dashboard lets readers compare each window against a simple baseline."
    },
    "evidence": {
      "pt": "Duas simulações com 400 previsões cada. Sem validação em mercado real.",
      "en": "Two simulations with 400 forecasts each. No real-market validation."
    },
    "url": "https://github.com/sluiz-stf/machine_learning",
    "dashboard": "/lab/market-signals.html"
  }
];

export const tracks = [
  {
    "title": "LLM Engineering",
    "url": "https://github.com/ed-donner/llm_engineering",
    "items": [
      {
        "title": {
          "pt": "Perfis de empresas",
          "en": "Company profiles"
        },
        "description": {
          "pt": "Transformei conteúdo de sites em apresentações de empresas.",
          "en": "I turned website content into company brochures."
        }
      },
      {
        "title": {
          "pt": "Atendimento multimodal",
          "en": "Multimodal support"
        },
        "description": {
          "pt": "Conectei um assistente de atendimento aéreo a funções de consulta.",
          "en": "I connected an airline support assistant to lookup functions."
        }
      },
      {
        "title": {
          "pt": "Atas de reunião",
          "en": "Meeting notes"
        },
        "description": {
          "pt": "Extraí decisões e ações de gravações de reuniões.",
          "en": "I extracted decisions and action items from meeting recordings."
        }
      },
      {
        "title": {
          "pt": "Conversão de código",
          "en": "Code translation"
        },
        "description": {
          "pt": "Explorei a conversão de Python para C++ com apoio de LLMs.",
          "en": "I explored LLM-assisted translation from Python to C++."
        }
      },
      {
        "title": {
          "pt": "Busca em documentos",
          "en": "Document retrieval"
        },
        "description": {
          "pt": "Pratiquei recuperação de contexto para responder a perguntas sobre documentos.",
          "en": "I retrieved context to answer questions about documents."
        }
      },
      {
        "title": {
          "pt": "Estimativa de preços",
          "en": "Price estimation"
        },
        "description": {
          "pt": "Usei descrições de produtos para estimar preços com modelos de linguagem.",
          "en": "I estimated product prices from descriptions using language models."
        }
      },
      {
        "title": {
          "pt": "Ajuste fino",
          "en": "Fine-tuning"
        },
        "description": {
          "pt": "Ajustei um modelo de pesos abertos para a mesma tarefa de estimativa.",
          "en": "I fine-tuned an open-weight model for the same estimation task."
        }
      },
      {
        "title": {
          "pt": "Monitoramento de ofertas",
          "en": "Deal monitoring"
        },
        "description": {
          "pt": "Combinei agentes para identificar ofertas e gerar alertas.",
          "en": "I combined agents to identify offers and generate alerts."
        }
      }
    ]
  },
  {
    "title": "Agentic AI Engineering",
    "url": "https://github.com/ed-donner/agents",
    "items": [
      {
        "title": {
          "pt": "Assistente de carreira",
          "en": "Career assistant"
        },
        "description": {
          "pt": "Modelei um agente para responder a perguntas sobre um perfil profissional.",
          "en": "I built an agent to answer questions about a professional profile."
        }
      },
      {
        "title": {
          "pt": "Prospecção comercial",
          "en": "Sales outreach"
        },
        "description": {
          "pt": "Estruturei um fluxo de agentes para redigir mensagens comerciais.",
          "en": "I built an agent workflow for drafting sales emails."
        }
      },
      {
        "title": {
          "pt": "Pesquisa assistida",
          "en": "Research assistant"
        },
        "description": {
          "pt": "Distribuí a pesquisa e a síntese de informações entre agentes.",
          "en": "I split research and synthesis across agents."
        }
      },
      {
        "title": {
          "pt": "Análise de empresas",
          "en": "Company research"
        },
        "description": {
          "pt": "Usei CrewAI para coordenar uma pesquisa sobre empresas listadas.",
          "en": "I used CrewAI to coordinate research on listed companies."
        }
      },
      {
        "title": {
          "pt": "Equipe de engenharia",
          "en": "Engineering team"
        },
        "description": {
          "pt": "Distribuí responsabilidades de desenvolvimento e testes entre agentes.",
          "en": "I assigned development and testing responsibilities to different agents."
        }
      },
      {
        "title": {
          "pt": "Assistente de navegação",
          "en": "Browser assistant"
        },
        "description": {
          "pt": "Usei LangGraph para organizar etapas de navegação e uso de ferramentas.",
          "en": "I used LangGraph to coordinate browser actions and tool calls."
        }
      },
      {
        "title": {
          "pt": "Criação de agentes",
          "en": "Agent creation"
        },
        "description": {
          "pt": "Explorei como um agente pode criar e iniciar outros agentes.",
          "en": "I explored how an agent can create and start other agents."
        }
      },
      {
        "title": {
          "pt": "Simulação multiagente",
          "en": "Multi-agent simulation"
        },
        "description": {
          "pt": "Integrei agentes e ferramentas via MCP em uma simulação de mercado.",
          "en": "I connected agents and tools through MCP in a market simulation."
        }
      }
    ]
  }
];
