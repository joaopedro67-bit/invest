# Desempenho

**Estado: plano inicial.** Priorizar HTML estático útil, CSS enxuto e scripts restritos a interações. Adiar scripts e mídia fora da área inicial. Otimizar imagens por dimensões e formatos, reservar espaço para imagens e para o widget, usar poucas fontes licenciadas e testar o custo de gráficos e índices de busca.

## Metas propostas

Nos templates representativos, mirar LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75, separando móvel e desktop quando houver dados de campo. Usar Lighthouse e DevTools para laboratório sem equiparar suas métricas a resultados de campo. Documentar versão, rota, ambiente, configuração e mediana de execuções comparáveis. [Web Vitals](https://web.dev/articles/vitals).

Definir orçamento de bytes por template após a primeira linha de base e medir regressões em PRs quando o pipeline estiver disponível. A rota de busca carrega o índice no HTML da própria página. Falhas de cotações preservam o conteúdo e evitam mudanças bruscas de layout. [Plano de testes](TESTING.md).
