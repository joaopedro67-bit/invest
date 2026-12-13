# Desempenho

**Estado em 13/12/2026.** Linha de base móvel medida no site público e correção de estabilidade visual preparada localmente na etapa 9.2.

## Metas propostas

Nos templates representativos, mirar LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75, separando móvel e desktop quando houver dados de campo. Usar Lighthouse e DevTools para laboratório sem equiparar suas métricas a resultados de campo. Documentar versão, rota, ambiente, configuração e mediana de execuções comparáveis. [Web Vitals](https://web.dev/articles/vitals).

## Linha de base móvel

Três navegações por rota pública, no mesmo computador, com Lighthouse 13.8.0, Chrome headless 158, perfil móvel padrão com throttling simulado e cache reiniciado. Valores medianos por rota, exceto a coluna de maior CLS observado. Bytes representam a transferência na navegação, sem interação. [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview).

| Rota | Nota | LCP | FCP | TBT | CLS mediano / máximo | Bytes transferidos |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Home](https://joaopedro67-bit.github.io/invest/) | 100 | 1,668 s | 1,257 s | 0 ms | 0 / 0 | 76.225 |
| [Guia de reserva](https://joaopedro67-bit.github.io/invest/guias/montar-reserva-de-emergencia/) | 100 | 0,937 s | 0,937 s | 0 ms | 0 / 0,042 | 23.902 |
| [Calculadora de meta](https://joaopedro67-bit.github.io/invest/ferramentas/meta-financeira/) | 100 | 0,945 s | 0,945 s | 0 ms | 0 / 0 | 31.742 |

O PageSpeed Insights respondeu HTTP 429 à consulta de dados de campo. INP, percentil 75 e resultados de desktop em campo seguem sem confirmação. TBT é métrica de laboratório. [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) · [Web Vitals](https://web.dev/articles/vitals).

Para repetir, execute na URL desejada três vezes e compare as medianas usando a mesma máquina e configuração.

```sh
npx --yes lighthouse@13.8.0 <URL> --only-categories=performance --output=json --output-path=./lighthouse.json --chrome-flags=--headless --quiet
```

## Deslocamento no guia

Uma execução pública registrou CLS de 0,042 no aviso educacional abaixo de Favoritos. O controle era inserido no fluxo após o script ler o armazenamento. A correção reserva o espaço do botão desde o HTML inicial e o mantém invisível até a inicialização. As três execuções móveis no guia corrigido, servido pela prévia local, registraram CLS zero. A comparação usa origens diferentes e a nova medição pública depende da publicação autorizada.

## Orçamentos iniciais propostos

Para a navegação móvel acima, adotar como referência de revisão 100.000 bytes na home, 35.000 bytes no guia e 45.000 bytes na calculadora. Comparar antes de ampliar os templates e tratar o volume de busca separadamente, pois o índice cresce com o catálogo. Os valores são propostas para aceite. [Plano de testes](TESTING.md).
