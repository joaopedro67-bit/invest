# Inventário de paridade pt-BR e en-US

Auditoria de 21/12/2026. A edição brasileira é a referência. O inventário considera rotas, componentes de interface, fluxos locais e catálogo comercial. Uma rota que aponta para a edição brasileira permite acesso ao original e continua pendente de localização.

| Área | Disponível em português | Situação em inglês na prévia local |
| --- | --- | --- |
| Interface global | Marca, cabeçalho, busca, atalhos por teclado, navegação das centrais, rodapé, aviso de privacidade, preferências de leitura, modos claro e escuro, animação e movimento reduzido | Componentes compartilhados. Busca no catálogo e navegação traduzida. Busca editorial e de categorias ainda aponta para português onde aplicável. |
| Home | Hero interativo, centrais em destaque, loja, afiliados, destaques agro, catálogo, filtros, favoritos e recentes, objetivos, categorias, glossário, PTAX e conversor | Mesmo componente. Loja localizada. Parte dos cards e dos atalhos ainda encaminha ao original. Widget PTAX compartilhado, com textos em português. |
| Ferramentas | 70 calculadoras, comparadores e simuladores de finanças, trabalho, agro, construção, custos, impostos e conversões | 17 calculadoras com entrada e resultado localizados. Inclui hipoteca, 401(k), Roth IRA, empréstimo estudantil, refinanciamento, APY e quitação de cartão. As demais ferramentas universais e seus materiais editoriais continuam pendentes. Ferramentas dependentes de regras brasileiras permanecem em português. |
| Experiência de cálculo | Exemplos, fontes, metodologia, campos de moeda e validação. Conforme a ferramenta: resultados em tabela ou gráfico, copiar, histórico, compartilhar imagem ou link, favoritos, comparação, sensibilidade e envio para central | Estimativas, exemplos, validação, resultados e recomendações pertinentes na edição americana. Os demais controles de resultados e gráficos ainda requerem integração com as páginas localizadas. |
| Simula, Poupa e Investe | Calculadoras, laboratório e projeções, cenários, carteira virtual, patrimônio, lançamentos, orçamento, dívidas, metas, calendário e importação CSV/OFX | Diretório traduzido. Páginas individuais e painel continuam em português. |
| Agro, Negócios e Economia | Registros de produção, rebanhos, safras, custos, estoques, sanidade, vendas, precificação, caixa, sazonalidade, indicadores oficiais, cotações e observações | Diretório traduzido. Centrais, relatórios e indicadores continuam em português. |
| Fitness, Casa, Veículos e Imóveis | Treino, recuperação, compras, inventário, manutenção, consumo, garagem, viagens, propriedades e aluguéis | Diretório traduzido. Fluxos locais das centrais continuam em português. |
| Studio, Produtividade e Documentos | Planilhas, fórmulas, ferramentas personalizadas, arquivos locais, notas, tarefas, Kanban, documentos, modelos e impressão | Diretório traduzido. Fluxos locais das centrais continuam em português. |
| Dados locais | Perfis, histórico, desfazer/refazer, lixeira, importação, exportação e backups opcionais, além de recursos offline | Infraestrutura compartilhada. As interfaces de gestão seguem a situação da central correspondente. |
| Conteúdo e navegação | Objetivos, modelos, favoritos, busca, páginas institucionais, categorias, glossário e guias | Objetivos, modelos com quatro CSVs em inglês, favoritos e páginas institucionais disponíveis. Busca editorial, categorias, glossário e a maior parte dos guias ainda precisam de tradução. |
| Loja | Catálogo, cinco produtos, pacote completo, prévias, recomendações e seis checkouts Kiwify | Mesmo catálogo e página de produto. Oito ofertas com preços em dólar, demo CSV disponível, prévias identificadas como dashboards brasileiros e recomendações nas calculadoras pertinentes. Produtos pagos em inglês e checkouts USD precisam ser fornecidos. |
| Cursos, afiliação e publicidade | Links contextuais de afiliados e configuração atual do AdSense. Cursos externos conforme as ofertas existentes. | Configuração de ofertas e cursos pronta. Nenhum link internacional foi fornecido. AdSense preservado conforme o comportamento atual do site. |
| Indexação | HTML estático, canonical, sitemap e URLs brasileiras existentes | Rotas localizadas no sitemap automaticamente a partir dos catálogos. Alternativas recíprocas apenas para pares equivalentes existentes. |

Visualmente, foram comparadas Home, loja e página de produto nas duas línguas em 360 e 1280 px no Chrome. A calculadora americana de cartão foi executada nas duas larguras. A cobertura visual não inclui todas as páginas nem todos os modos de leitura.

Os arquivos comerciais continuam fora do artefato público. Os preços USD são de catálogo, sem checkout ativo. A atribuição usada é US$ 4,99 para orçamento pessoal e US$ 7,99 para os quatro workbooks individuais premium. O pacote de três reúne as planilhas agro. O pacote completo reúne os cinco produtos.


## Checklist de implementação

- [x] Compartilhar a Home, marca, cabeçalho, rodapé, avisos de privacidade e controles de leitura.
- [x] Entregar Objetivos, Favoritos, diretório de Centrais e Modelos com rotas e navegação próprias.
- [x] Entregar as calculadoras americanas solicitadas, incluindo a quitação de cartão.
- [x] Compartilhar catálogo e página de oferta de planilhas. Validar os preços em USD e a demonstração aberta.
- [x] Localizar as calculadoras universais do motor brasileiro, com exemplos, metodologia e campos compatíveis.
- [x] Localizar os simuladores de criação, ração, perdas, conversão de unidades e financiamento com motores compartilhados. A equivalência de controles específicos segue em revisão.
- [x] Integrar componente de exportação, cenários, comparação, gráficos, histórico e envio a central nas calculadoras inglesas.
- [x] Auditar compartilhamento, transferência, exportação e controles específicos de juros compostos, meta e produção animal. Chrome confirmou aporte inicial, meta por prazo, perfil de postura, exportação CSV/PNG, impressão, link copiado, cenário e envio à central.
- [x] Localizar busca editorial, categorias, glossário, trilhas e quatro guias existentes. A coleção brasileira de artigos está vazia.
- [x] Criar rotas das 13 centrais com gestão compartilhada e localizar o calendário financeiro, separando USD/BRL.
- [x] Testar gravação, desfazer/refazer, CSV e impressão em cada uma das 13 centrais. Testar importação USD, backup criptografado e documentos na central Poupa.
- [x] Testar os fluxos complementares de importação OFX, backup, documento, Studio, cronômetro, planilha local, cálculo rápido e reabertura de link de cenário. Revisar textos de relatórios, filtros, exportação e mensagens principais.
- [x] Localizar conversor e indicadores, identificando claramente indicadores brasileiros e suas fontes.
- [x] Conferir o catálogo internacional, os preços e a demonstração CSV em inglês. Validar que artefatos comerciais não integram o site público.
- [x] Gerar e validar cinco XLSX em inglês e USD em armazenamento privado.
- [x] Validar os sete checkouts USD no catálogo e nas páginas individuais.
- [ ] Obter links de cursos e afiliados internacionais.
- [x] Auditar os links internos das 109 páginas inglesas no lote anterior: nenhum destino HTML inexistente e nenhum link HTML para português fora do seletor.
- [x] Repetir auditoria estática após o lote seguinte e testar link dinâmico de compartilhamento e transferência.
- [x] Testar reabertura do link compartilhado, importação OFX em USD, backup JSON, Studio, cronômetro e planilha local no navegador.
- [x] Validar sitemap, canonical, alternates, URLs brasileiras, compilação, testes e interface nos dois idiomas após a última etapa. Validado: 226 URLs, 94 pares recíprocos, 99 testes, 113 páginas EN e 115 páginas PT-BR em 360/1280 px.
- [x] Autorização expressa para publicação com catálogo internacional, demonstração gratuita e checkout USD indisponível.


## Progresso da localização

A prévia de 109 páginas com 59 calculadoras foi validada em build indexável de 222 URLs e 94 pares de idiomas. Todos os destinos HTML internos ingleses existiam, sem destinos HTML em português fora do seletor. Chrome em 360 e 1280 px confirmou nove fluxos amostrados: Home, busca, ração, indicadores, categoria editorial, calendário, Poupa, Fitness e loja. Foram testados cálculo, cenário salvo e separação de registros USD/BRL. O lote seguinte adicionou quatro calculadoras americanas (salário líquido manual, horas extras, carcaça em libras e conversão de área). Auditoria final desse lote: 113 páginas inglesas, 63 calculadoras, 226 URLs de sitemap (111 inglesas), 94 pares recíprocos, zero links HTML ingleses inexistentes e zero links HTML para português fora do seletor. 97 testes passaram. Os testes adicionais das duas modalidades de meta financeira, juros mensais e anuais e aporte no início/fim elevaram o total para 98.

Juros compostos e meta financeira receberam modalidades de taxa, prazo, timing e cálculo do tempo, com testes matemáticos aprovados. A criação animal recebeu seleção de referências para gado, frango, postura e suíno, mantendo entradas editáveis. Pendência prioritária: validar no navegador os novos controles especializados de criação animal, juros e metas, e equiparar as unidades de prazo, custos separados e nome de animal personalizado. Depois revisar mensagens restantes nas centrais, testar importação, backups, exportação e transferência. Checkouts internacionais e arquivos comerciais localizados continuam dependentes de fornecimento.

Verificação final deste lote: 99 testes aprovados, incluindo teste persistente de todos os links HTML internos em inglês e build indexável. Nenhuma publicação realizada.


## Validação de continuidade

Chrome headless com rede externa desativada: 113 páginas e 63 calculadoras (todos os exemplos de entrada) em 360 e 1280 px, sem erros JavaScript. Foram exercitados também as três calculadoras especializadas, histórico, CSV, PNG, impressão, cópia de link e transferência para Poupa. Nas 13 centrais foram testados registros, desfazer, refazer, CSV e impressão. Em Poupa o navegador confirmou importação CSV em USD, exportação e restauração de backup criptografado e armazenamento de documento. O teste passou em 21/12/2026 com o build indexável e 99 testes automatizados.

Foram exercitados também reabertura de link compartilhado, OFX em USD, backup simples em USD, Studio, cálculo rápido, planilha local e cronômetro Fitness.

As planilhas XLSX privadas não foram encontradas nas pastas do projeto, Downloads e Documentos consultadas. A loja em inglês preserva demonstração CSV e catálogo com preços e checkouts indisponíveis. Os arquivos próprios localizados e checkouts reais não foram confirmados.

O proprietário autorizou a publicação da edição internacional com compras em USD indisponíveis até receber os links e os arquivos. A pendência comercial permanece registrada separadamente. A verificação final do sitemap confirmou 226 URLs, 111 inglesas indexáveis, 94 pares recíprocos e nenhum arquivo comercial no artefato.

## Publicação confirmada

Publicação concluída no commit cea993d, execução GitHub Pages 50769712689 com sucesso. Em produção, as 226 URLs do sitemap responderam HTTP 200, idioma e canonical corretos e sem noindex. /en/ respondeu HTTP 200 de Los Angeles (EUA) e Falkenstein (Alemanha). Loja internacional com demonstração grátis e compras indisponíveis até receber arquivos e links reais, conforme autorização do proprietário.

As cinco planilhas internacionais foram geradas a partir do gerador brasileiro e guardadas em privado/planilhas-loja/outputs/en-US. Cada arquivo tem cinco abas, dois gráficos, fórmulas recalculadas e instruções em inglês. A reabertura e edição em memória passaram. Nenhum arquivo foi publicado.
