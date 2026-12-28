---
name: sep-financeiro
description: "Atualizar sob demanda indicadores, câmbio, ativos ou bolsas do Simula e Poupa."
---

Leia docs/ATUALIZACAO-FINANCEIRA.md para a série pedida. Consulte manualmente as fontes primárias autorizadas, sem API financeira nem scraping. Confirme redistribuição comercial, data de referência, unidade, fuso, fechamento e atraso. Compare o último ponto com os dados locais. Edite apenas as séries confirmadas em public/data ou src/data/ptax-snapshot.json. Preserve histórico ordenado, valores anteriores e licenças. Documente revisões sem inventar pontos ausentes. Rode npm run financial:validate e npm run verify. Confira gráficos PT/EN e registre o que ficou indisponível. Não agende nem publique sem pedido.
