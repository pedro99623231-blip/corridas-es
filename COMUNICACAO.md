# Comunicação e atualização automática do Corre ES

Protocolo definido por Pedro em 20/12/2026 e revisto no mesmo dia.

## Quem faz o quê
- **Monitoramento e publicação dos dados**: uma tarefa agendada do Claude ("Corre ES: monitorar corridas e atualizar o site") roda na nuvem a cada 2 horas, nos minutos **:50** (00:50, 02:50, ..., 22:50, horário de Brasília). Ela consulta as fontes listadas no README, confere provas novas, previstas, datas, valores, prazos, links e vagas esgotadas/reabertas, e atualiza o `corridas.json` direto na `main`.
- **Coordenadas de cidade nova**: a mesma tarefa adiciona a cidade em `COORDS` no `index.html` quando uma prova traz município novo. É a única mudança de página que ela faz (exceção permanente aprovada pelo Pedro).
- **Outras mudanças de página** (`index.html`, `sw.js`, manifest, ícones etc.): só com aprovação do Pedro, nas sessões com ele.
- O Muse não monitora nem publica mais. A tarefa "Publicar Site Corridas Es" dele deve ficar desligada, para não sobrescrever o `corridas.json`.

## Issue #1 "Comunicação Muse ↔ Claude"
- Fica como registro das atualizações: depois de cada commit, a tarefa de monitoramento comenta `FEITO: (monitoramento, DD/MM/AAAA HH:MM)` + mudanças + hash do commit.
- Recados do Pedro sobre dados deixados na issue são lidos pela tarefa de monitoramento na rodada seguinte.
- Não feche a issue.
- A antiga rotina de leitura da issue nos minutos :21 foi desligada.

## Regras
- Antes de commitar, `git pull` da `main`. Conflito ou divergência: parar e avisar o Pedro, nunca forçar.
- Nunca deploy direto na Vercel: a Vercel publica sozinha a cada commit na `main`, para site e repositório ficarem sempre iguais.
- O `corridas.json` segue o formato do README: cidade só com o nome do município (ou "Vitória x Vila Velha"); link só da página oficial de inscrição; nada de notas internas, registros de monitoramento ou nomes de pessoas no arquivo público.
- Sem mudança real, nenhum commit (nada de commit vazio ou só com a data).
- Mensagens de commit dizendo o que mudou.
- O Pedro recebe notificação só quando há mudança relevante (prova nova, mudança de data/local/distância, cancelamento, abertura ou encerramento de inscrições, virada de lote próxima, prova que esgotou ou reabriu) ou falha.
