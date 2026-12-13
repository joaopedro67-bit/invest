# Estratégia de conteúdo

O modelo editorial está implementado desde a etapa 4.1. A produção do catálogo ocorre nas etapas autorizadas. O recorte sugerido começa com temas perenes e tarefas do leitor.

| Intenção | Formato candidato |
| --- | --- |
| Entender um termo | Definição breve, exemplo aplicado e links de glossário |
| Resolver uma tarefa | Guia com contexto, passos, limites, fontes e checklist |
| Aprender progressivamente | Trilha com objetivos, pré-requisitos, sequência de guias e próximos passos |
| Explorar cenários | Calculadora acompanhada de metodologia, explicação e material relacionado |

## Fluxo editorial

1. Definir a pergunta do leitor e verificar lacunas, relevância, escopo brasileiro e voz em pt-BR.
2. Pesquisar fontes primárias. Para câmbio e dados monetários, consultar o Banco Central. Para preços e produtos de negociação, verificar fontes autorizadas como a B3. Para títulos públicos, Tesouro Direto. Para regulação e preços oficiais, conforme o caso CVM, legislação, Receita Federal ou IBGE.
3. Redigir conteúdo original, com definição dos termos, exemplo prático e condições de aplicação. Identificar simulações. Seguir a política de [licenciamento](CONTENT-LICENSING.md).
4. Revisar afirmações, matemática, links e direitos. Registrar autoria, revisor, datas e resultado. O fluxo de [conformidade](EDITORIAL-COMPLIANCE.md) vale para qualquer colaboração com IA.
5. Reavaliar quando regras ou premissas mudarem. Manter notas de correções substantivas e encaminhar conteúdo desatualizado para atualização ou arquivamento.

Use `rascunho` durante a preparação e `em-revisao` ao encaminhar a versão para conferência. Depois da revisão humana, `aprovado` registra o aceite editorial. Em uma publicação autorizada, registre a data e use `publicado`. Use `arquivado` para retirar uma entrada da listagem e verifique os vínculos de trilhas antes de salvar. [Campos e critérios do build](DATA-MODEL.md#artigos-guias-e-trilhas).

Rascunhos versionados ficam acessíveis a quem pode ler o repositório, mesmo quando ausentes do site. Mantenha material sensível, fontes privadas e notas internas em armazenamento autorizado fora do Git.

[Banco Central](https://www.bcb.gov.br/) · [B3](https://www.b3.com.br/) · [Tesouro Direto](https://www.tesourodireto.com.br/) · [CVM](https://www.gov.br/cvm/pt-br) · [Receita Federal](https://www.gov.br/receitafederal/pt-br) · [IBGE](https://www.ibge.gov.br/).

## Piloto de orçamento

O piloto reúne [Como montar seu primeiro orçamento mensal](../src/content/guias/montar-orcamento-mensal.md) e [Monte seu primeiro orçamento](../src/content/trilhas/primeiro-orcamento.md). Os textos têm elaboração original pelo Codex para o InvestProfit e citam fontes institucionais. O exemplo usa valores ilustrativos. A conferência técnica verificou totais de R$ 2.600 em despesas, saldo de R$ 200 e R$ 50 livres após a separação de R$ 150.

O proprietário confirmou a revisão em 12/12/2026. O registro usa o identificador público `joaopedro67-bit` para a revisão e o crédito InvestProfit, com redação do Codex. A condição registrada é uso editorial no site InvestProfit.

Abra `/objetivos/#organizar-financas` no servidor de desenvolvimento para ler o piloto aprovado em contexto. As páginas têm aviso de prévia. O build de produção gera apenas rotas no estado `publicado`. [Procedimento de publicação](DEPLOYMENT.md).

## Primeiro conjunto do glossário

Os verbetes [Orçamento pessoal](../src/content/glossario/orcamento-pessoal.md), [Receita](../src/content/glossario/receita.md), [Despesa](../src/content/glossario/despesa.md) e [Saldo do orçamento](../src/content/glossario/saldo-do-orcamento.md) usam conceitos presentes no guia. As definições são originais e os exemplos reutilizam os valores ilustrativos do piloto. Os verbetes foram aprovados por `joaopedro67-bit` em 12/12/2026 e podem ser lidos em `/glossario/` no servidor de desenvolvimento. [Modelo de entradas e vínculos](DATA-MODEL.md#glossário).

## Fila de revisão da etapa 8.1

O proprietário confirmou `joaopedro67-bit` como responsável pela revisão humana dos novos conteúdos. O crédito de redação permanece com InvestProfit, com redação do Codex. O campo de revisão em cada conteúdo recebe identificação e data após o aceite daquela versão.

| Prioridade | Conteúdo | Conferência técnica | Estado |
| --- | --- | --- | --- |
| 1 | [Guia de orçamento](../src/content/guias/montar-orcamento-mensal.md) e [trilha](../src/content/trilhas/primeiro-orcamento.md) | Fontes institucionais, exemplos, autoria e condição de uso constam no [piloto de orçamento](#piloto-de-orçamento). | Revisão humana registrada na etapa 4.2. Publicação pendente. |
| 2 | [Quatro verbetes do glossário](#primeiro-conjunto-do-glossário) | Definições em contexto de orçamento pessoal, referências institucionais e exemplos conciliados com o piloto. Redação original. | Aprovados pelo revisor em 12/12/2026. Publicação pendente. |
| 3 | [Como planejar despesas anuais no orçamento](../src/content/guias/planejar-despesas-anuais.md) | O Banco Central fundamenta a inclusão das despesas sazonais e a CVM fundamenta a projeção do orçamento. O cálculo ilustrativo foi conferido em centavos. Redação original para uso editorial no InvestProfit. | Aprovado pelo revisor em 12/12/2026. Publicação pendente. |

Na revisão, confira se as fontes sustentam as afirmações, se a linguagem e os exemplos são claros e se os créditos, o uso editorial e o aviso educacional estão corretos. Registre o parecer por item. Quando houver ajustes, registre a correção e encaminhe a versão atualizada para aceite. A publicação é uma ação posterior e depende de autorização própria.

Na checagem técnica, a extração automática da FAQ do Banco Central usada na trilha devolveu apenas o título do portal. O Caderno do mesmo órgão confirmou a definição de orçamento. O verbete em revisão passou a apontar diretamente para o Caderno. O link da trilha aprovada ficou registrado para conferência na revisão anterior à publicação. [Caderno do Banco Central](https://www.bcb.gov.br/content/cidadaniafinanceira/documentos_cidadania/cuidando_do_seu_dinheiro_gestao_de_Financas_Pessoais/caderno_cidadania_financeira.pdf#page=23).
## Expansão e calendário da etapa 8.2

O catálogo já responde como montar um orçamento e planejar contas anuais. O objetivo **Montar uma reserva** ganhou uma leitura prática e uma definição no glossário, reunidas em uma subcategoria de Planejamento financeiro. `joaopedro67-bit` confirmou a revisão e aprovou as duas entradas em 13/12/2026. A publicação segue pendente.

| Ordem | Conteúdo | Conexões | Conferência |
| --- | --- | --- | --- |
| 1 | [Como começar uma reserva de emergência](../src/content/guias/montar-reserva-de-emergencia.md) | Verbete e calculadora de meta financeira. | Banco Central e CVM. Exemplo ilustrativo de meta, saldo e prazo. |
| 2 | [Reserva de emergência](../src/content/glossario/reserva-de-emergencia.md) | Guia novo, guia de orçamento e verbetes Despesa e Orçamento pessoal. | Definição e exemplo de uso com base na CVM. |

O recorte mantém a fila compatível com um revisor. Os temas **Sair das dívidas** e **Começar a investir** ficam na fila futura. O calendário começa com a revisão humana antes de qualquer publicação autorizada. Na primeira semana após publicar, conferir navegação, fontes e links cruzados. Seis meses após publicar, conferir novamente a vigência das fontes, os exemplos e os destinos. Antecipar a revisão quando houver aviso de erro ou mudança de fonte. O registro de `reviewedAt` segue a data real do parecer. Usar `updatedAt` quando houver alteração editorial substantiva e documentar a correção no histórico.
