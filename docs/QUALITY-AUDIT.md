# Auditoria de qualidade da etapa 10.1

Em 13/12/2026, a auditoria cobriu os motores de cálculo, a integração PTAX, a edição do catálogo, o tratamento local de dados e as dependências. A versão pública consultada inicialmente era `5a8a650`. As correções de juros compostos foram publicadas no commit `5803a11` e conferidas na interface pública. [Publicação](https://github.com/joaopedro67-bit/invest/actions/runs/49077849874).

| Área | Método | Resultado |
| --- | --- | --- |
| Juros compostos | 1.608 projeções comparadas com evolução mensal em `Decimal` de 60 dígitos e casos de fronteira conhecidos. Para anos inteiros sem aportes, a referência usa a potência anual direta. | Dois erros de centavos reproduzidos e corrigidos. As 1.608 projeções concordaram após a correção. |
| Meta financeira | 1.600 cenários testados nos dois modos, comparando com divisão e arredondamento em centavos inteiros. | 3.200 resultados conferidos, incluindo aporte zero, meta atingida e limites. |
| Câmbio | Consulta real aos dois pares com origem do site, leitura do fechamento e verificação do status e do cabeçalho CORS. | USD e EUR retornaram HTTP 200. O fechamento selecionado nos dois casos foi de 11/12/2026. Os testes de integração também cobrem boletins inválidos, cache e falhas. |
| Catálogo | Conferência dos nove registros publicados e das fontes institucionais distintas, leitura do sitemap e comparação das canônicas públicas. | Os nove registros têm autoria, revisão, data, origem e condição de uso. As três fontes e as 18 URLs canônicas responderam HTTP 200. |
| Privacidade | Inspeção dos formulários, do código de rede e das chaves de persistência, além das verificações do artefato e dos testes de histórico. | A única consulta de dados do cliente é da PTAX, com moeda e período. Favoritos e parâmetros salvos dependem de ação explícita e ficam no navegador. |
| Dependências | `npm audit` e revisão do modo de execução da aplicação. | Quatro pacotes sinalizados em severidade moderada, sem alertas altos ou críticos. Os avisos transitivos continuam na cadeia do otimizador SVG. A correção sugerida pelo npm rebaixaria o Astro para outra versão principal. O build servido é estático e a aplicação atual não passa SVG pelo otimizador. |

## Correções verificadas

- Arredondamento próximo a meio centavo. Com R$ 900.499.999,99 a 0,000001% em um mês, o valor decimal de R$ 900.500.008,9949999999 deve sair como R$ 900.500.008,99. O motor antes exibia R$ 900.500.009,00. Para taxas representáveis com até seis casas decimais, o cálculo resolve o arredondamento próximo do empate com aritmética racional quando a taxa é mensal ou quando o prazo corresponde a anos inteiros sem aportes.
- Conversão de taxas próximas de −100%. Com R$ 735.943.447,73, aporte inicial de R$ 4.573,36, taxa anual de −99,999999% e um mês, o valor passou de R$ 158.555.194,59 para R$ 158.555.194,67, que coincide com a referência decimal. O cálculo usa a unidade decimal da taxa para formar o fator positivo pequeno antes da conversão para ponto flutuante.

Os exemplos são dados de teste. A maioria das projeções ainda usa precisão dupla. A auditoria cobre os cenários declarados. A auditoria de navegação móvel e acessibilidade está na etapa 10.2. [Metodologia](DATA-MODEL.md#juros-compostos) · [Acessibilidade](ACCESSIBILITY.md) · [Privacidade](PRIVACY.md) · [Segurança](../SECURITY.md).

Fontes consultadas para a conferência. [Metodologia de depósitos regulares do Banco Central](https://www3.bcb.gov.br/CALCIDADAO/publico/exibirMetodologiaAplicacaoDepositosRegulares.do?method=exibirMetodologiaAplicacaoDepositosRegulares) · [Série PTAX](https://dadosabertos.bcb.gov.br/dataset/taxas-de-cambio-todos-os-boletins-diarios) · [Aviso 1](https://github.com/advisories/GHSA-4x64-245j-54h4) · [Aviso 2](https://github.com/advisories/GHSA-2xp8-p559-r942) · [Aviso 3](https://github.com/advisories/GHSA-9j36-46c5-8qff).
