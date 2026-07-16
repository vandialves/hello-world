# hello-world
The first repository.  :D

My name is Vandi Alves. I am learning how to work with GitHub! 

## Bot de WhatsApp — Mensagem agendada para grupo

Bot em Node.js/TypeScript que envia uma mensagem de texto para um grupo específico do
WhatsApp, todos os dias úteis (segunda a sexta) em um horário fixo. Usa
[Baileys](https://github.com/WhiskeySockets/Baileys) para conectar via WhatsApp Web
(multi-device) e `node-cron` para o agendamento.

### Pré-requisitos

- Node.js 18+
- Um número de WhatsApp disponível para escanear o QR code (o bot usa a sessão desse
  número para enviar as mensagens)

### Instalação

```bash
npm install
cp .env.example .env
```

### 1. Descobrir o ID do grupo

Rode o script auxiliar e escaneie o QR code que aparecer no terminal com o WhatsApp do
celular (Aparelhos conectados → Conectar um aparelho):

```bash
npm run list-groups
```

O script lista todos os grupos em que o número participa, com nome e ID (formato
`1234567890-1234567890@g.us`). Copie o ID do grupo desejado.

### 2. Configurar o `.env`

```
WHATSAPP_GROUP_ID=1234567890-1234567890@g.us
MESSAGE_TEXT=Bom dia, pessoal!
CRON_SCHEDULE=0 9 * * 1-5
TIMEZONE=America/Sao_Paulo
```

- `CRON_SCHEDULE` usa a sintaxe padrão de cron (minuto hora dia mês dia-da-semana). O
  padrão `0 9 * * 1-5` envia às 9h de segunda a sexta.
- `TIMEZONE` deve ser um fuso horário IANA válido.

### 3. Rodar o bot

```bash
npm run dev
```

Na primeira execução, escaneie o QR code exibido no terminal (não é necessário repetir
isso depois — as credenciais ficam salvas em `auth_info_baileys/`).

Para produção, compile e rode com Node diretamente:

```bash
npm run build
npm start
```

### Manter o bot rodando continuamente

Como o agendamento depende de o processo ficar ativo, no seu servidor/VPS use um
gerenciador de processos como [PM2](https://pm2.keymetrics.io/) ou um serviço
`systemd`, por exemplo:

```bash
pm2 start dist/index.js --name whatsapp-bot
pm2 save
```

Preserve a pasta `auth_info_baileys/` entre deploys e reinícios — ela contém a sessão
autenticada do WhatsApp e evita ter que escanear o QR code novamente.
