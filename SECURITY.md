# Segurança

## Relato responsável

Use **Security → Report a vulnerability** quando o relato privado estiver habilitado no repositório GitHub confirmado. A ativação e um contato alternativo dedicado são pendências. Se a opção estiver indisponível e você já tiver um canal privado com o responsável, peça orientação por lá. Evite publicar detalhes, amostras sensíveis ou credenciais em issues abertas.

Inclua componente, versão ou commit, impacto observado e contexto mínimo para investigação, com os dados pessoais removidos. A manutenção deve confirmar o recebimento, avaliar a exposição, corrigir e coordenar a divulgação. Prazos de atendimento serão definidos quando houver canal operante. [Documentação do GitHub sobre relatos privados](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/configure-for-a-repository).

## Controles

- Mantenha credenciais fora de arquivos versionados, exemplos, logs, memória e artefatos estáticos. Use GitHub Secrets quando um workflow precisar de um segredo, com permissões mínimas. Evite que o build incorpore chaves ao frontend.
- Se um segredo for exposto, revogue e rotacione primeiro. Avalie artefatos, logs e histórico. Reescrita de histórico exige coordenação e autorização.
- Versione o arquivo de travamento de dependências quando houver aplicação. Em CI, execute auditoria de dependências e acompanhe alertas GitHub/Dependabot. Avalie impacto e teste atualizações antes de integrar.
- Valide dados remotos antes de renderizar, preserve escape de HTML e trate falhas de rede. Prefira navegação HTTPS e scripts de terceiros mínimos.
- Publique apenas a saída aprovada do build. Guarde material privado fora do Git e do diretório público. Um arquivo fora do build pode continuar acessível quando versionado em repositório público.
- Mantenha os valores digitados em calculadoras e conversores no navegador. Consulte a [política inicial de privacidade](docs/PRIVACY.md).
