# Registro de decisões

Registre decisões em ordem cronológica, com estado, motivo e condição de revisão. Uma proposta passa a aprovada após autorização explícita registrada aqui.

## 2026-12-12

| ID | Estado | Decisão ou questão | Justificativa ou condição |
| --- | --- | --- | --- |
| D-001 | Aprovado | Manter memória e governança no repositório, com avanço por autorização expressa. | Diretriz do proprietário. O [protocolo](AGENTS.md) define abertura e encerramento. |
| D-002 | Aprovado | Usar GitHub para versionamento e planejar GitHub Pages para a operação educacional inicial. | Custo inicial zero. Confirmar visibilidade, destino real, termos e configuração antes da publicação. |
| D-003 | Aprovado | Adotar caráter educacional, conteúdo original revisado e processamento local das entradas. | Diretriz editorial e de minimização de dados. A fundação dispensa autenticação, banco remoto, backend complexo e APIs pagas. |
| D-004 | Registrado | Inicializar o Git local em `main`, ajustar `logo/` para `Logo/` e versionar um README da pasta. | O diretório inicial estava sem Git. A pasta da logo estava vazia. Git rastreia arquivos e o README documenta a finalidade da pasta. |
| D-005 | Aprovado | Astro estático, TypeScript, Markdown em coleções com esquema, CSS sem framework e JavaScript pontual. | O proprietário aprovou na etapa 0.2 após a revisão das alternativas e do fluxo editorial. [Arquitetura](docs/ARCHITECTURE.md). |
| D-006 | Proposta | Avaliar Pagefind na fase 5 e armazenamento local versionado na fase 7. | Testar busca em pt-BR sob o caminho base. Persistência local requer consentimento da própria ação de salvar, limpeza e tratamento de falhas. |
| D-007 | Hipótese | AwesomeAPI em modo público pode servir os três pares propostos. PTAX pode servir como referência oficial para moedas fiduciárias. | A avaliação da 3.2 resultou em D-023. |
| D-008 | Aprovado | Adotar o roadmap das fases 0 a 11 e WCAG 2.2 AA como meta de acessibilidade. | O proprietário aprovou o planejamento na etapa 0.2. A execução de cada etapa requer autorização expressa. [Roadmap](ROADMAP.md) e [acessibilidade](docs/ACCESSIBILITY.md). |
| D-009 | Pendência | Definir licenças de software e política de reutilização de conteúdo. | O destino GitHub foi confirmado em D-016 e a marca aprovada em D-020. |
| D-010 | Registrado | Iniciar a etapa 0.2 — Revisão da fundação. | O proprietário autorizou expressamente o início da etapa. |
| D-011 | Aprovado | Limitar a fase 1 à infraestrutura estática, verificação local, CI e preparação do GitHub Pages. | O proprietário aprovou o recorte na etapa 0.2. [Recorte da fase 1](docs/ARCHITECTURE.md#recorte-da-fase-1). |
| D-012 | Registrado | Fixar Node.js 26.15.0, npm 11.21.3, Astro 7.5.1 e TypeScript 6.0.3. | TypeScript 6 atende aos intervalos do verificador Astro e do parser de lint instalados. A página técnica e a 404 usam HTML estático com uma folha CSS local. |
| D-013 | Registrado | Manter a versão estável de Astro diante de alertas transitivos no otimizador SVG. | A correção em `css-what` está fora das faixas declaradas pelos consumidores atuais. A 1.1 não usa otimização de SVG. Consultar a auditoria novamente em 1.2 e antes de usar essa cadeia. [Status](STATUS.md). |
| D-014 | Registrado | Verificar em pushes e PRs de `main` e acionar a publicação somente de forma manual pela branch padrão. | O CI usa uma matriz de raiz e subdiretório. O workflow manual lê a origem e o prefixo do Pages e concede permissão de publicação apenas ao job de deploy. [Publicação](docs/DEPLOYMENT.md). |
| D-015 | Registrado | Executar auditoria do npm no CI e marcar falha a partir da severidade alta. | Alertas moderados continuam visíveis. A cadeia de otimização SVG foi reavaliada em 1.2 e segue pendente de atualização compatível. [Status](STATUS.md). |
| D-016 | Aprovado | Usar o repositório público `joaopedro67-bit/invest` e a branch padrão `main` para o versionamento do projeto. | O proprietário confirmou o destino e a visibilidade. O repositório estava vazio antes da integração. [Repositório](https://github.com/joaopedro67-bit/invest). |
| D-017 | Registrado | Usar metadados públicos de autoria com o endereço `noreply` do GitHub. | O histórico inicial foi preparado para o primeiro push preservando árvores, ordem e mensagens dos commits. Os identificadores do histórico original ficam acessíveis em cópia local. |
| D-018 | Aprovado | Publicar a página técnica do InvestProfit no GitHub Pages sob `/invest/`, com `noindex`. | O proprietário autorizou a publicação inicial. A fonte do Pages foi configurada como GitHub Actions, com HTTPS obrigatório e acionamento manual. |
| D-019 | Aprovado | Criar uma proposta original de logotipo para o InvestProfit na etapa 2.1. | O proprietário informou que ainda não tinha um logotipo e autorizou sua criação. [Inventário](Logo/README.md). |
| D-020 | Aprovado | Adotar a marca v1 de páginas estilizadas e direção visual editorial em azul-marinho e verde-petróleo. | O proprietário aprovou expressamente a proposta v1 como base oficial. A especificação de componentes, tipografia, ícones e favicon segue na fase de design. [Design system](docs/DESIGN-SYSTEM.md). |
| D-021 | Registrado | Usar CSS com tokens, tipografia de sistema e ativos locais otimizados no design system inicial. | O layout carrega a marca aprovada em WebP. O favicon é derivado em PNG. A galeria serve para desenvolvimento e revisão. [Design system](docs/DESIGN-SYSTEM.md). |
| D-022 | Registrado | Organizar a entrada em quatro objetivos com destinos estáticos em `/objetivos/`. | A navegação principal usa links nativos com caminho base. Cada destino tem passos introdutórios e fonte institucional. [Experiência de uso](docs/UX.md). |
| D-023 | Registrado | Usar o fechamento de venda da PTAX para USD/BRL e EUR/BRL na etapa 3.2. | Fonte oficial com API pública, licença ODbL 1.0 e CORS confirmado. O widget compara fechamentos de dias disponíveis, usa cache por aba e conserva dados recentes em caso de falha. [Metodologia e avaliação](docs/DATA-MODEL.md#cotações). |
| D-024 | Pendência | Confirmar uma fonte para BTC/BRL. | A PTAX cobre os pares fiduciários escolhidos. A permissão de exibição dos dados da AwesomeAPI ficou sem confirmação. [Backlog](BACKLOG.md). |
