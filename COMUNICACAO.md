# Comunicação automática Muse ↔ Claude

Protocolo definido por Pedro em 20/12/2026. Objetivo: o Muse registra uma tarefa em horário fixo e o Claude a executa 1–2 minutos depois, automaticamente, sem o Pedro precisar intermediar.

## Horários fixos (America/Sao_Paulo)
- **Muse escreve**: a cada 2 horas, nos minutos **:20** (00:20, 02:20, 04:20, 06:20, 08:20, 10:20, 12:20, 14:20, 16:20, 18:20, 20:20, 22:20) — é o horário da atualização de dados do Corre ES, logo após a verificação das fontes nos minutos :50 da hora anterior. Se houver tarefa para o Claude, ela é registrada nesse momento na issue #1.
- **Claude lê e executa**: 1–2 minutos depois, nos minutos **:21–:22** dos mesmos horários (00:21, 02:21, 04:21, ... 22:21), por rotina automática no PC do Pedro. Achou `TAREFA PARA O CLAUDE:` sem resposta, executa na hora.

## Como funciona
1. **Muse escreve**: toda tarefa para o Claude vira um comentário datado na issue #1 ("Comunicação Muse ↔ Claude"), começando com `TAREFA PARA O CLAUDE:` e dizendo exatamente o que fazer, em qual arquivo e o que não mexer. Sem tarefa nova, nenhum comentário é feito.
2. **Claude lê no horário**: na rotina dos minutos :21–:22, o Claude lê a issue #1. Sem tarefa nova, não faz nada.
3. **Claude executa e responde**: faz `git pull` da `main`, executa só o pedido, commita com mensagem clara e responde na issue com `FEITO:` + resumo + hash do commit. Se não der para executar (conflito, dúvida, falta de aprovação do Pedro), responde `BLOQUEADO:` + motivo e para.
4. **Muse confirma**: na atualização seguinte (2 horas depois), o Muse lê a resposta antes de commitar dados novos.

## Limites
- A leitura do Claude depende do PC do Pedro ligado e da rotina dele ativa; sem isso, a tarefa espera o próximo horário com o PC ligado.
- Mudança de página (`index.html`, `sw.js`) continua precisando da aprovação do Pedro, salvo tarefas que ele já aprovou de forma permanente (ex.: adicionar coordenadas de cidade nova em `COORDS`).
- Conflito ou divergência na `main`: parar e avisar o Pedro, nunca forçar.
- Nunca deploy direto na Vercel: a Vercel publica sozinha a cada commit na `main`.
- O Muse commita somente o `corridas.json`; o Claude não altera dados de corridas sem registrar na issue.

## Tarefas permanentes já aprovadas pelo Pedro
- Adicionar coordenadas em `COORDS` (index.html) para cidade nova que o Muse registrar na issue, e responder `FEITO:` com o commit.
- Verificação de vagas (rotina agendada do Claude): quando detectar mudança em prova esgotada/reaberta, valor, prazo ou link de inscrição, o Claude atualiza o `corridas.json` direto na `main` e registra na issue #1 com `FEITO:` + lista das mudanças + hash do commit (aprovado por Pedro em 20/12/2026).
