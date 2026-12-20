# Comunicação automática Muse ↔ Claude

Protocolo definido por Pedro em 20/12/2026. Objetivo: o Muse registra uma tarefa e o Claude a executa poucos minutos depois, sem o Pedro precisar intermediar.

## Como funciona
1. **Muse escreve**: toda tarefa para o Claude vira um comentário datado na issue #1 ("Comunicação Muse ↔ Claude"), começando com `TAREFA PARA O CLAUDE:` e dizendo exatamente o que fazer, em qual arquivo e o que não mexer.
2. **Claude lê em ciclo curto**: o Claude mantém uma rotina automática no PC do Pedro verificando a issue #1 a cada poucos minutos (ex.: `/loop` do Claude Code ou tarefa agendada equivalente). Ao encontrar `TAREFA PARA O CLAUDE:` ainda sem resposta, executa.
3. **Claude executa e responde**: faz `git pull` da `main`, executa só o pedido, commita com mensagem clara e responde na issue com `FEITO:` + resumo + hash do commit. Se não der para executar (conflito, dúvida, falta de aprovação do Pedro), responde `BLOQUEADO:` + motivo e para.
4. **Muse confirma**: na verificação seguinte (a cada 2 horas), o Muse lê a resposta antes de commitar dados novos.

## Limites
- O ciclo do Claude depende do PC do Pedro ligado e da rotina dele ativa; sem isso, a tarefa espera a próxima sessão.
- Mudança de página (`index.html`, `sw.js`) continua precisando da aprovação do Pedro, salvo tarefas que ele já aprovou de forma permanente (ex.: adicionar coordenadas de cidade nova em `COORDS`).
- Conflito ou divergência na `main`: parar e avisar o Pedro, nunca forçar.
- Nunca deploy direto na Vercel: a Vercel publica sozinha a cada commit na `main`.
- O Muse commita somente o `corridas.json`; o Claude não altera dados de corridas sem registrar na issue.

## Tarefas permanentes já aprovadas pelo Pedro
- Adicionar coordenadas em `COORDS` (index.html) para cidade nova que o Muse registrar na issue, e responder `FEITO:` com o commit.
