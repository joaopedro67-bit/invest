# Privacidade

A política pública do Simula e Poupa está na rota `/privacidade/`. O contato informado é `simulaepoupa@gmail.com`. O AdSense permanece inativo na versão atual. [Política editorial de cookies e anúncios do Google](https://support.google.com/adsense/answer/1348695?hl=pt-BR).

As opções de leitura ficam no armazenamento local após escolha. Parcelas, reserva de emergência e corte de gastos calculam em memória, sem transmissão nem histórico.

## Diretrizes aprovadas

Os valores inseridos em calculadoras, simuladores e conversores devem permanecer no navegador. Não enviar campos, resultados personalizados ou identificadores de simulações por formulários, logs, URL, analytics ou parâmetros de APIs. Nenhum arquivo público de memória pode conter dados pessoais sensíveis.

## Política de favoritos locais

O proprietário aprovou o armazenamento local de favoritos na etapa 7.1. A ação **Salvar nos favoritos** grava a versão da lista e o identificador do conteúdo ou ferramenta no `localStorage`. A lista usa uma chave própria por caminho base, com até 100 itens.

A lista fica no perfil do navegador até a pessoa remover os favoritos ou apagar os dados do site. Outras pessoas que usam o mesmo perfil podem vê-la. A página de favoritos permite remover um item ou a lista inteira. Se o armazenamento falhar, a página informa o problema e preserva a lista gravada quando o navegador permitir.

O armazenamento pertence à origem do site. Uma troca de domínio, protocolo ou porta pode exigir recriar a lista. [Web Storage no navegador](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

## Histórico local de simulações

Com a etapa 7.2 autorizada, a ação **Salvar simulação** guarda os parâmetros numéricos e as opções selecionadas necessários ao recálculo, um identificador local aleatório e a data de salvamento. Os resultados são recalculados ao reabrir. Entradas, resultados e identificadores seguem restritos ao navegador e ficam fora de URLs. O recurso abrange juros compostos e meta financeira. [Campos e formato](DATA-MODEL.md#histórico-local-de-simulações).

Cada calculadora tem uma chave por caminho base e capacidade para 20 registros. Cada registro expira em 30 dias. A ferramenta oculta os expirados e tenta excluí-los no próximo acesso. O usuário pode excluir cada item ou apagar todo o histórico da calculadora. Pessoas com acesso ao mesmo perfil do navegador podem ver o histórico. A exclusão de dados do site pelo navegador também remove os registros. [Armazenamento por origem](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

## Controles propostos

- Em cotações, solicitar somente os pares necessários. Registrar as requisições externas no mapa de dados. Navegação e chamadas públicas podem expor metadados de rede, como IP, aos respectivos operadores. O GitHub informa que registra IPs de visitantes de Pages para segurança. [Coleta no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).
- Antes de adicionar analytics, formulários, cookies de terceiros ou novas integrações, identificar finalidade, necessidade, dados, fornecedor, acesso, retenção e base legal aplicável. Preferir minimização. Medir desempenho com ferramentas de auditoria sem introduzir coleta automática no site.
- Preparar inventário de tratamentos, revisão de fornecedores, procedimentos para direitos, segurança e incidentes, aviso de privacidade e contato responsável aplicáveis ao que o produto efetivamente operar. Verificar conformidade antes da coleta e da publicação. [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

O canal de atendimento é o e-mail divulgado na política pública. A identificação formal do responsável segue pendente. [Segurança do repositório](../SECURITY.md).

## Atendimento de pedidos

Ao receber um pedido sobre dados pessoais, registre a data, o canal, o direito solicitado e o encaminhamento necessário, com acesso restrito. Verifique a identidade apenas na medida necessária para evitar entregar dados a terceiros. Localize as informações nos serviços envolvidos, aplique o prazo legal correspondente e responda pelo canal validado. Para confirmação ou acesso, considere a resposta simplificada imediata ou a declaração completa em até 15 dias, conforme o art. 19. Explique os limites quando os registros pertencerem ao provedor de hospedagem ou existirem apenas no navegador do visitante. [LGPD, arts. 18 e 19](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

Antes de publicar a política revisada, confirme a identidade que deve constar como responsável pelo tratamento, os critérios reais de retenção do e-mail, os prestadores envolvidos e as bases legais aplicáveis. Refaça essa revisão se a hospedagem mudar ou se houver ativação de anúncios.

## Requisições do widget

Ao entrar na área visível ou receber um pedido de atualização, o widget consulta `olinda.bcb.gov.br` com a moeda e o período dos boletins. O navegador faz a chamada sem credenciais e sem cabeçalho de referência. A conexão fornece ao Banco Central metadados de rede necessários à consulta, como o endereço IP e a origem usada para CORS.

O cache da aba armazena somente o fechamento público, a variação e o horário da consulta. Valores digitados e resultados ficam na página, sem envio ou persistência. [Modelo de cotações](DATA-MODEL.md#cotações).

## Bolsa e cotações

O painel Bolsa e cotações consulta os provedores habilitados ao abrir. As consultas incluem somente códigos públicos e parâmetros de histórico. O valor pesquisado e os campos das calculadoras permanecem no navegador. O cache local guarda as últimas cotações públicas e o horário de consulta, e o painel deixa de reutilizá-lo após sete dias. O navegador pode remover esse armazenamento ao limpar os dados do site.

## Busca do catálogo

Os termos digitados e os filtros ficam na memória da página durante a consulta. A navegação para um resultado usa o endereço estático do catálogo, sem anexar a consulta. [Arquitetura da busca](ARCHITECTURE.md#busca-estática).

## Calculadoras de juros compostos e meta financeira

Os formulários executam as simulações no navegador. Os dados da simulação atual ficam na página até o usuário pedir o salvamento. A ação de limpar o formulário restaura os campos e apaga o resultado exibido. O histórico tem controles próprios de exclusão. [Juros compostos](DATA-MODEL.md#juros-compostos) · [Meta financeira](DATA-MODEL.md#meta-financeira).
