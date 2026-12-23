# Central econômica

As páginas públicas usam o arquivo `public/data/economy.json`, com observações históricas e a data da consulta. Para atualizar a partir das fontes oficiais, execute `npm run economy:update` na pasta do projeto e revise o diff de dados antes de publicar. O comando aceita apenas observações numéricas válidas e preserva a série anterior se a fonte falhar ou devolver dados mais antigos. A atualização é local e não requer credenciais. Uma atualização parcial retorna código de erro e mantém as demais séries válidas.

Os dados brasileiros são obtidos no SGS do Banco Central, com o código da série identificado. Os dados americanos são obtidos pelo FRED, com taxas do Federal Reserve e IPC e desemprego do Bureau of Labor Statistics. Consulte as condições de uso e as notas de cada série nas fontes exibidas.

- [Banco Central — dados abertos](https://dadosabertos.bcb.gov.br/)
- [FRED — condições de uso](https://fred.stlouisfed.org/legal/terms/)

As notícias são resumos editoriais em português e inglês, com data e link do comunicado original. O calendário usa datas anunciadas pelo BCB, Federal Reserve e BLS. Revise manualmente as notícias e os eventos nas fontes antes de atualizar as páginas. A agenda pode sofrer alterações.

O conversor de câmbio na central continua disponível e sua consulta externa é iniciada pelo visitante ao solicitar atualização. Os gráficos das nove séries usam o JSON gerado, sem consultas externas durante a visita.
\nAtualização vigente: seguir [ATUALIZACAO-FINANCEIRA.md](ATUALIZACAO-FINANCEIRA.md). O comando de coleta anterior foi desativado; utilize somente pesquisa manual e validação local.
