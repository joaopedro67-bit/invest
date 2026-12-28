# Memória oficial

24/12/2026 — As rotinas sep-financeiro, sep-seo, sep-bilingue, sep-sitemap e sep-publicar ficam em .agents/skills. No Windows as skills gerais ficam em ~/.agents/skills e os programas auxiliares em ~/.agents/tools. Não há dependência deles no site.

24/12/2026 — Academia Financeira usa src/data/academy.json, academy-modules.ts e academy-paths.ts na mesma ordem. Chaves de progresso sep:academy:v1 por idioma guardam apenas rotas concluídas. Ao expandir, revisar índices de referências, ferramentas e resultados de tests/academy.test.mjs.

O catálogo de bolsas contém TAIEX e Formosa com dados licenciados pelo portal governamental de Taiwan; a atualização manual lê CSVs oficiais e preserva as séries diárias e mensais separadas.

As centrais de economia, investidor e bolsas utilizam dados locais. Consulte [ATUALIZACAO-FINANCEIRA.md](docs/ATUALIZACAO-FINANCEIRA.md) antes de atualizar qualquer valor. Nenhuma API financeira pode ser utilizada, inclusive durante o build.

A Central do Investidor compartilha componentes nos dois idiomas. A atualização de dados públicos SEC/CVM é manual, conforme docs/ATUALIZACAO-FINANCEIRA.md; preços e favoritos inseridos pelo visitante ficam no navegador.

Minhas Finanças e My Finances usam os painéis existentes e armazenamento separado por moeda. Os painéis têm noindex e bloqueiam o Analytics. A descoberta pelo Google usa somente as páginas públicas de apresentação.

O checklist I18N-PARITY.md é o registro obrigatório da internacionalização, com conclusão condicionada a implementação e teste.

A edição inglesa deve usar os mesmos componentes e fluxos da brasileira. Preços aprovados em USD: demo gratuita, individual básica 4,99, premium 7,99, pacote de três 12,99 e completo 19,99.

A edição americana deve acompanhar o layout e as funcionalidades da brasileira. Localizar texto, moeda e formatos conforme o contexto. Preços de planilhas e afiliados serão tratados separadamente.

As URLs brasileiras permanecem na raiz; a edição americana usa /en/ e USD. A preferência de idioma é local e não provoca redirecionamento automático.


## Diretrizes do proprietário

- Destacar em verde os ícones selecionados, preservando o contraste no modo de leitura.

- Usar ícones discretos no estilo do menu em todo o site, sem sobrecarregar a leitura.

- O “e” de Simula e Poupa deve seguir a mesma tipografia e peso de Simula. Manter ícones na navegação e busca geral visível.

- O nome atual é **Simula e Poupa**, o contato é `simulaepoupa@gmail.com` e o domínio público verificado é `simulaepoupa.com`. Identificadores anteriores de autoria e armazenamento são mantidos para compatibilidade.
- A revisão aparece ao público como **Equipe editorial do Simula e Poupa**.
- O domínio próprio está cadastrado no AdSense. O identificador público de editor está configurado para o build de produção.
- Produto brasileiro em português do Brasil, voltado a educação financeira, investimentos, organização das finanças e simulações educativas.
- Priorizar custo inicial zero, experiência móvel, acessibilidade, desempenho, SEO, precisão e manutenção simples. Evitar infraestrutura paga, backend complexo, banco remoto e autenticação na fundação.
- Adotar GitHub para versionamento e planejar GitHub Pages sob o endereço padrão real da conta e do repositório. Usar GitHub Actions na infraestrutura posterior, conforme a configuração aprovada.
- Pedir autorização expressa para avançar de etapa. Qualquer mudança em decisão aprovada exige justificativa e autorização.
- Publicar o site somente mediante pedido expresso do proprietário. As alterações podem ser preparadas e testadas entre publicações.
- Priorizar calculadoras e simuladores com busca instantânea. O proprietário retirou a Bolsa em 14/12/2026. Manter o conversor PTAX separado e ferramentas rurais sem afiliado financeiro.
- Trabalhar com marca e conteúdo próprios. Preservar a logo oficial em `Logo/` e obter autorização antes de alterá-la. Identidade completa é uma etapa independente.
- Usar dados reais com fonte e data, rotular exemplos ilustrativos e exigir revisão humana. Cálculos e conversões devem manter entradas no navegador.
- Os cenários educativos de criação animal usam referências técnicas editáveis. Identifique a unidade, o período e a base de peso de cada estimativa ao revisar os perfis.
- Manter o contexto duradouro no repositório. Excluir credenciais e dados pessoais sensíveis de toda a memória.



Histórico integral em [MEMORY](docs/archive/2026-12-15/MEMORY.md).

- Em futuras atualizações, manter as restrições de arquitetura local obrigatória descritas em AGENTS.md.

- Marca v2 aprovada para a prévia. Símbolo de anéis verdes e seta branca, escrita da opção 10, com Simula e em branco e Poupa em verde.

- Preferência visual: animações de entrada da Home e de revelação na rolagem devem ser perceptíveis e mais lentas, sem excesso e sempre respeitando movimento reduzido.

- Materiais baixáveis de orçamento e ficha de treino ficam em `/modelos/` e usam CSVs em branco. Exportar imagem de simulações é feito localmente; não enviar os valores do usuário a terceiros.
