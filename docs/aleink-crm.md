# CRM Aleink (sistema separado)

- **Endereço:** https://aleink-crm.vercel.app (projeto Vercel `aleink-crm`)
- **Publicar:** `npx --yes vercel@latest deploy --prod --yes` dentro da pasta do CRM
- **Banco:** o mesmo Upstash Redis do site (`KV_REST_API_URL` / `KV_REST_API_TOKEN`). Leads do formulário `/orcamento` e as vendas pagas do site caem aqui.

## Dados no Redis
- Contas: `crm:user:`, `crm:users`, `crm:email:`
- Sessão: `crm:sess:` (cookie `crm_s`, 30 dias)
- Convite: `crm:invite:` (7 dias)
- Configurações: `crm:config` (tela `/config`)
- Marca da última rodada WhatsApp: `crm:wa-rodada:ultima`

## Papéis
- **dona:** vê tudo, equipe, configurações, exclui, distribui
- **vendedora:** vê os dela + sem vendedora; pega cliente sem dona

## Etapas do funil
`novo`, `andamento` (Em atendimento), `orcamento`, `negociando`, `retorno` (Agendado retorno), `ganho` (Fechado), `perdido`, `contato` (Base de contatos, fora do funil)

## Configurações (`/config`)
Impressoras e preços do orçamento, "o que está incluso", prazo, mensagens prontas, rodízio, metas, dias do pós-venda.

## Automações
- **Rodada WhatsApp → CRM:** tarefa agendada `whatsapp-para-crm-aleink`, todo dia às 20h (precisa do PC ligado, Chrome com WhatsApp Web e o app do Claude aberto).
- **Resumo das 8h:** cron do site `/api/recuperar?resumo=1` — e-mail para a dona + um para cada vendedora.

## Para terminar (parou em 19/10/2026)
- [ ] Configurações: conferir preços (WF-C5390 6.490/6.100 · WF-C5890 6.980/6.200 · WF 5810 6.900 · WF 5890 7.290) e incluir Canon iX6810 e Plotter T3170 com o preço que a loja passa.
- [ ] Equipe: criar o acesso das 3 vendedoras (link de convite pelo WhatsApp).
- [ ] Configurações: ligar o rodízio e marcar a ordem das vendedoras (só entra quem já criou a senha).
- [ ] Configurações: metas do mês de cada vendedora (opcional).
- [ ] Conferir o resumo da rodada das 20h (aparece em "Agendadas" no app do Claude).
- [ ] Corrigir o modelo de orçamento da loja no WhatsApp (título WF-C5390, mas "incluso" diz WF-C5890) — ou usar o botão "Gerar orçamento" do CRM.
- [ ] Confirmar no Mercado Pago se a Maria Cláudia (12) 99260-4212 pagou (está em Negociando).
