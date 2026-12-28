# Roadmap do InvestProfit

O proprietário aprovou este roadmap na etapa 0.2, concluída após a fundação em 0.1. A execução de cada etapa exige autorização expressa. As dependências devem ser revisadas quando o escopo mudar.

## Fase 0 — Fundação, planejamento e arquitetura

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 0.1 | Estabelecer a base documental e pesquisar referências | Solicitação inicial e acesso ao diretório | Arquivos obrigatórios, links e dados sensíveis verificados. Estado do Git registrado | Documentação de fundação, pesquisa e primeiro commit quando possível |
| 0.2 | Revisar a fundação e decidir o recorte inicial | 0.1 e autorização expressa | Decisões de stack, roadmap e escopo da fase 1 registradas. Destino GitHub confirmado ou pendência explicitada | Decisões atualizadas e plano da infraestrutura |

## Fase 1 — Infraestrutura técnica e hospedagem

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 1.1 | Montar o projeto estático e padronizar o ambiente | 0.2 concluída, stack aprovada e autorização para iniciar | Instalação e build a partir de checkout limpo. Lint, tipos e formatação executáveis. Página técnica, 404 e recurso estático verificados localmente | Esqueleto, dependências travadas e comandos locais |
| 1.2 | Configurar CI e preparar a publicação | 1.1 e autorização para iniciar. GitHub real e acessos necessários para verificar o serviço remoto | Build e artefato verificados sob o caminho base. CI remoto verificado quando houver destino. Verificações públicas dependem de publicação autorizada | Workflows, critérios de deploy e procedimento de reversão |

O recorte, as evidências de aceite e o ambiente candidato estão em [ARCHITECTURE.md](docs/ARCHITECTURE.md#recorte-da-fase-1).

## Fase 2 — Identidade visual e design system

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 2.1 | Inventariar a marca e propor direção visual | 0.2 e logo fornecido ou criação autorizada pelo proprietário | Original preservado. Proposta responsiva com contraste demonstrado e aprovação registrada | Inventário de marca, paleta, tipografia, ícones e favicon propostos |
| 2.2 | Definir padrões reutilizáveis para leitura e dados | 2.1 aprovada e 1.1 | Estados, navegação por teclado, densidade móvel e legibilidade numérica verificados | Tokens, componentes iniciais, documentação e especificação visual |

## Fase 3 — Página inicial, widget de cotações e navegação

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 3.1 | Implementar entrada por objetivos e navegação principal | 1.1 e 2.2 | Tarefas prioritárias acessíveis em celular e teclado. Rotas reais e links válidos | Página inicial e navegação |
| 3.2 | Validar provedor e integrar widget e conversão, se aprovados | 3.1 e fontes candidatas documentadas | Termos, CORS, metodologia e limites verificados antes da integração. Fonte, par, horário e estados de falha validados. Conversão mantém entradas locais | Avaliação da fonte, widget com cache e conversor conforme recorte aprovado |

## Fase 4 — Estrutura de artigos, guias, trilhas e páginas individuais

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 4.1 | Implementar coleções e validação editorial no build | 1.1 e modelo aprovado | Esquema verifica referências e estados. Rascunhos ficam fora do artefato e do sitemap | Coleções, esquema e validações |
| 4.2 | Criar as páginas e testar o fluxo com um piloto revisado | 4.1, 2.2 e revisão editorial | Piloto navegável com autoria, fontes, aviso e vínculos de trilha. Publicação sujeita à autorização | Templates, breadcrumbs e piloto |

## Fase 5 — Pesquisa, categorias, glossário e filtros

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 5.1 | Estruturar taxonomia e glossário conectados aos guias | 4.2 e taxonomia aprovada | Termos com exemplo e relações válidas. Categorias úteis e sem páginas vazias publicadas | Taxonomia, páginas de categoria e glossário inicial |
| 5.2 | Testar e integrar busca estática e filtros | 5.1, catálogo suficiente e avaliação Pagefind/equivalente | Consultas acentuadas, teclas, caminho base, filtros e estados sem resultados verificados | Índice estático, busca e filtros definidos |

## Fase 6 — Calculadoras e simuladores financeiros interativos

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 6.1 | Entregar calculadora piloto de juros compostos | 1.1, 2.2 e fórmula aprovada | Revisão independente de fórmula, casos de limite, unidades e ausência de tráfego com entradas | Motor testado, interface e metodologia |
| 6.2 | Ampliar calculadoras e comparadores prioritários — lote de 44 pares PT/EN em src/data/expansion.ts, com cenários em tests/expansion.test.mjs | 6.1 e aprovação individual das ferramentas | Cada ferramenta tem limites, cenários de referência, avaliação editorial e saídas acessíveis | Ferramentas do recorte aprovado e documentação de cálculo |

## Fase 7 — Favoritos e salvamento local de simulações

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 7.1 | Implementar favoritos locais | 4.2 e política de armazenamento aprovada | Persistência, exclusão, erro de armazenamento e compatibilidade de versão verificados | Favoritos locais e gerenciamento |
| 7.2 | Implementar salvamento opcional e histórico local | 6.1 e 7.1 | Usuário controla o salvamento e a exclusão. Dados limitados, sem envio, e migração de registros testada | Histórico local e controles de privacidade |

## Fase 8 — Conteúdo editorial, fontes oficiais e expansão do catálogo

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 8.1 | Operar produção e revisão de conteúdos-piloto | 4.2 e responsáveis editoriais definidos | Fontes primárias, autoria, direitos e correções verificados por conteúdo | Fila editorial priorizada e guias revisados |
| 8.2 | Ampliar cobertura com curadoria | 8.1 e capacidade de manutenção | Lacunas prioritárias atendidas. Datas de revisão, atualização e links cruzados conferidos | Catálogo expandido e calendário de revisão |

## Fase 9 — SEO avançado e desempenho

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 9.1 | **Em andamento — crescimento orgânico.** Expansão encerrada em 600 URLs. Acompanhar posição, CTR e cliques por consulta, página, país e dispositivo em janelas iguais. Lote de 20 oportunidades PT/EN em src/data/practical-guides.ts com exemplos, links e conversões agrícolas. Divulgação editorial PT/EN com referências canônicas e cinco ferramentas incorporáveis por idioma com prévia e crédito opcional. Priorizar pautas de custo do leite, margem por hectare, lucro por cabeça e reajuste salarial. Aquisição externa em execução, com verificação de fichas públicas, separação entre agendamentos e backlinks e medição de tráfego de referência. Verificar referências editoriais conquistadas a cada 28 dias. Medir domínios de referência e tráfego por destino. Em 26/12/2026, revisão técnica das 600 URLs, comparação mensal de seis índices, exportação de séries com fonte, inflação em 12 meses, busca por indicadores e testes de margem agro em PT/EN. Comparar CTR do DJIA e das ferramentas rurais em janelas iguais após rastreamento, segmentando consulta, URL, posição, mercado e dispositivo. Validar LCP e INP com dados de campo quando disponíveis. | 1.2, 5.1 e 8.1 | Canônicas, sitemap, Search Console, dados estruturados e interligações validados | Auditoria SEO, correções e indicadores |
| 9.2 | Medir desempenho e remover gargalos | 9.1 e páginas representativas | Orçamentos aprovados e medições repetíveis. Métricas de campo registradas quando disponíveis | Relatório de desempenho e correções |

## Fase 10 — Auditoria geral, precisão matemática, qualidade e acessibilidade

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 10.1 | Auditar cálculos, dados, práticas editoriais, segurança e privacidade | 6.2, 7.2, 8.2 e 9.2 ou escopo equivalente aprovado | Resultados independentes documentados e problemas críticos resolvidos | Relatório de qualidade e evidências de correção |
| 10.2 | Auditar acessibilidade e experiência móvel | 10.1 e páginas representativas | Fluxos centrais verificados por teclado, leitor de tela e dispositivos móveis. Exceções registradas | Relatório de acessibilidade e decisão de lançamento |

## Fase 11 — Expansão, monetização responsável e avaliação de funcionalidades adicionais

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregáveis |
| --- | --- | --- | --- | --- |
| 11.1 | Avaliar novas funções e monetização responsável | 10.2 e objetivos de produto revisados | Custo, privacidade, conflitos editoriais, regulamentação e hospedagem avaliados | Propostas priorizadas e decisão do proprietário |
| 11.2 | Planejar migração e executar somente o recorte aprovado | 11.1 aprovada e provedor compatível | Orçamento, canônicas, redirecionamentos e reversão validados para a expansão autorizada | Plano de migração ou expansão e critérios operacionais |
