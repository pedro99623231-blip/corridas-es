# Corre ES

Calendário das corridas de rua do Espírito Santo — https://corridas-es.vercel.app

Site estático, sem etapa de build. Tudo fica na raiz do repositório:

| Arquivo | O que é |
|---|---|
| `index.html` | Página inteira (HTML, CSS e JavaScript) |
| `corridas.json` | Dados das provas (`atualizado` + lista `corridas`) |
| `sw.js` | Service worker (funcionar offline, avisos) |
| `manifest.webmanifest`, `icon-*.png` | Instalação como app |
| `robots.txt`, `sitemap.xml` | Indexação no Google |

## Como publicar

**Este repositório é a única fonte do site.** O projeto `corridas-es` da Vercel publica
automaticamente cada commit na branch `main`.

- Para mudar o site ou os dados, faça commit aqui (direto na `main` ou por pull request).
- Não publique com `vercel deploy` a partir de outra pasta: isso sobrescreve o que está
  aqui e as mudanças somem no próximo push.

## Formato de cada prova em `corridas.json`

```jsonc
{
  "nome": "Maratona de Vitória",
  "data": "2027-08-29",          // AAAA-MM-DD (último dia, se forem vários)
  "data_txt": "29/08",            // texto exibido
  "ano": 2027, "mes": 8,
  "cidade": "Vitória",            // só o município (ou "Vitória x Vila Velha")
  "hora": "",                     // largada, ex. "6h30"
  "distancias": ["5 km", "10 km"],
  "valor": "R$ 99,90",            // menor valor, "Gratuito ..." ou ""
  "prazo": "10/01/2027",          // texto do prazo de inscrição
  "prazo_iso": "2027-01-10",      // ou null
  "link": "https://...",          // página oficial de inscrição ("" se não houver)
  "tipo": "Rua",                  // Rua, Treinão, Trail ou Obstáculos
  "confirmar": false,             // dados ainda não confirmados na fonte oficial
  "prevista": false,              // data estimada pela edição anterior
  "esgotada": false,
  "aberta_sem_prazo": false       // inscrição aberta, mas sem prazo divulgado
}
```

Regras para os dados:

- `cidade` deve ser um município (o filtro e o mapa dependem disso). Cidades novas precisam
  de coordenadas em `COORDS`, no `index.html`, para aparecer no mapa.
- Não coloque no arquivo notas internas, nomes de pessoas ou registros de monitoramento:
  o `corridas.json` é público.
- Links de agregadores, Instagram ou PDF aparecem como "Ver informações", não como
  "Inscrever-se".

## Fontes de pesquisa

Use estas fontes para achar provas novas e conferir datas, valores e vagas. O link que
vai para o `corridas.json` é sempre o da página oficial de inscrição da prova, não o da
notícia nem o do agregador.

**Calendários e notícias (para descobrir provas)**
- Folha Vitória, blog Corrida de Rua: https://www.folhavitoria.com.br/esportes/blogs/corridaderua/
- A Gazeta, calendários mensais de corrida: https://www.agazeta.com.br/mais-esportes
- ES Hoje, esportes: https://eshoje.com.br/esportes/
- Tribuna Online (ES): https://tribunaonline.com.br
- Notícias do governo do ES: https://www.es.gov.br/Noticias
- Trail no ES: https://gotrail.run/calendario-trail-running/brasil/espirito-santo
- Agregadores já usados: corridasbr.com.br e worldracecalendar.com

**Plataformas de inscrição (para conferir valor, lote, prazo e vagas)**
- Ticket Sports: https://www.ticketsports.com.br
- Chiptiming: https://www.chiptiming.com.br
- Minhas Inscrições: https://mi.minhasinscricoes.com.br
- FL Eventos Vix: https://fleventosvix.com.br
- Pace5: https://pace5.com.br
- e-inscrição: https://e-inscricao.com
- Le Billet: https://www.lebillet.com.br
- Ticket Agora: https://www.ticketagora.com.br

**Sites próprios de provas grandes**
- Dez Milhas Garoto: https://www.dezmilhasgaroto.com.br
- Maratona de Vitória: https://www.maratonadevitoria.com.br
- Maratoninha Capixaba (infantil): https://maratoninhacapixaba.com.br
- Circuito Sesc de Corridas: https://www.sesc-es.com.br
