# Privacidade

## Diretrizes aprovadas

Os valores inseridos em calculadoras, simuladores e conversores devem permanecer no navegador. Não enviar campos, resultados personalizados ou identificadores de simulações por formulários, logs, URL, analytics ou parâmetros de APIs. Nenhum arquivo público de memória pode conter dados pessoais sensíveis.

## Controles propostos

- Em cotações, solicitar somente os pares necessários. Registrar as requisições externas no mapa de dados. Navegação e chamadas públicas podem expor metadados de rede, como IP, aos respectivos operadores. O GitHub informa que registra IPs de visitantes de Pages para segurança. [Coleta no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).
- Manter entradas em memória inicialmente. Se houver salvamento aprovado, usar `localStorage` apenas para dados não sensíveis mediante ação explícita de salvar, explicar risco de dispositivo compartilhado e disponibilizar exclusão individual e geral. Prever falha de persistência, limite de volume e troca de origem na migração de domínio.
- Antes de adicionar analytics, formulários, cookies de terceiros ou novas integrações, identificar finalidade, necessidade, dados, fornecedor, acesso, retenção e base legal aplicável. Preferir minimização. Medir desempenho com ferramentas de auditoria sem introduzir coleta automática no site.
- Preparar inventário de tratamentos, revisão de fornecedores, procedimentos para direitos, segurança e incidentes, aviso de privacidade e contato responsável aplicáveis ao que o produto efetivamente operar. Verificar conformidade antes da coleta e da publicação. [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

A identidade do responsável, o canal de atendimento e o aviso final ficam pendentes. [Segurança do repositório](../SECURITY.md).

## Requisições do widget

Ao entrar na área visível ou receber um pedido de atualização, o widget consulta `olinda.bcb.gov.br` com a moeda e o período dos boletins. O navegador faz a chamada sem credenciais e sem cabeçalho de referência. A conexão fornece ao Banco Central metadados de rede necessários à consulta, como o endereço IP e a origem usada para CORS.

O cache da aba armazena somente o fechamento público, a variação e o horário da consulta. Valores digitados e resultados ficam na página, sem envio ou persistência. [Modelo de cotações](DATA-MODEL.md#cotações).

## Busca do catálogo

Os termos digitados e os filtros ficam na memória da página durante a consulta. A navegação para um resultado usa o endereço estático do catálogo, sem anexar a consulta. [Arquitetura da busca](ARCHITECTURE.md#busca-estática).

## Calculadoras de juros compostos e meta financeira

Os valores digitados e os resultados ficam na memória da página. Os formulários executam as simulações no navegador, e a ação de limpar restaura os campos e apaga o resultado. [Juros compostos](DATA-MODEL.md#juros-compostos) · [Meta financeira](DATA-MODEL.md#meta-financeira).
