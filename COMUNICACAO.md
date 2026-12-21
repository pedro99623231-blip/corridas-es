# Comunicação automática Muse ↔ Claude

Protocolo definido por Pedro em 20/12/2026. Objetivo: o Muse registra uma tarefa em horário fixo e o Claude a executa 1–2 minutos depois, automaticamente, sem o Pedro precisar intermediar.

## Monitoramento das corridas (desde 20/12/2026)
- Por decisão do Pedro, o monitoramento das fontes e a atualização do `corridas.json` passaram do Muse para uma tarefa agendada do Claude ("Corre ES: monitorar corridas e atualizar o site"), que roda na nuvem a cada 2 horas, nos minutos **:50** (00:50, 02:50, ..., 22:50), com as mesmas fontes e regras que o Muse usava.
- A cada atualização de dados, ela commita só o `corridas.json` e registra na issue #1 com `FEITO: (monitoramento, ...)` + mudanças + hash do commit. Cidade nova sem coordenadas vira um comentário `TAREFA PARA O CLAUDE:` na issue, executado pela rotina de leitura.
- A tarefa de publicação do Muse ("Publicar Site Corridas Es") deve ficar desligada, para os dois não sobrescreverem o `corridas.json`. O protocolo abaixo continua valendo para tarefas que o Muse ou o Pedro registrarem na issue.

## Horários fixos (America/Sao_Paulo)
- **Muse escreve**: a cada 2 horas, nos minutos **:20** (00:20, 02:20, 04:20, 06:20, 08:20, 10:20, 12:20, 14:20, 16:20, 18:20, 20:20, 22:20) — é o horário da atualização de dados do Corre ES, logo após a verificação das fontes nos minutos :50 da hora anterior. Se houver tarefa para o Claude, ela é registrada nesse momento na issue #1.
- **Claude lê e executa**: 1–2 minutos depois, nos minutos **:21–:22** dos mesmos horários (00:21, 02:21, 04:21, ... 22:21), por tarefa agendada do Claude que roda na nuvem (não depende do PC do Pedro ligado). Achou `TAREFA PARA O CLAUDE:` sem resposta, executa na hora.

## Como funciona
1. **Muse escreve**: toda tarefa para o Claude vira um comentário datado na issue #1 ("Comunicação Muse ↔ Claude"), começando com `TAREFA PARA O CLAUDE:` e dizendo exatamente o que fazer, em qual arquivo e o que não mexer. Sem tarefa nova, nenhum comentário é feito.
2. **Claude lê no horário**: na rotina dos minutos :21–:22, o Claude lê a issue #1. Sem tarefa nova, não faz nada.
3. **Claude executa e responde**: faz `git pull` da `main`, executa só o pedido, commita com mensagem clara e responde na issue com `FEITO:` + resumo + hash do commit. Se não der para executar (conflito, dúvida, falta de aprovação do Pedro), responde `BLOQUEADO:` + motivo e para.
4. **Muse confirma**: na atualização seguinte (2 horas depois), o Muse lê a resposta antes de commitar dados novos.

## Limites
- Mudança de página (`index.html`, `sw.js`) continua precisando da aprovação do Pedro, salvo tarefas que ele já aprovou de forma permanente (ex.: adicionar coordenadas de cidade nova em `COORDS`).
- Conflito ou divergência na `main`: parar e avisar o Pedro, nunca forçar.
- Nunca deploy direto na Vercel: a Vercel publica sozinha a cada commit na `main`.
- Quem atualiza dados commita somente o `corridas.json`; o Claude não altera dados de corridas sem registrar na issue.

## Tarefas permanentes já aprovadas pelo Pedro
- Adicionar coordenadas em `COORDS` (index.html) para cidade nova que o Muse registrar na issue, e responder `FEITO:` com o commit.
- Monitoramento das corridas (tarefa agendada do Claude, :50 a cada 2 horas): provas novas, previstas, datas, valores, prazos, links e vagas esgotadas/reabertas; atualiza o `corridas.json` direto na `main` e registra na issue #1 com `FEITO:` + lista das mudanças + hash do commit (aprovado por Pedro em 20/12/2026). Substitui a antiga verificação de vagas das 7h17 e 19h17, desligada.
