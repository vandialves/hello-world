import cron from 'node-cron';
import { WASocket } from '@whiskeysockets/baileys';
import { sendGroupMessage } from './sendMessage';

export function startScheduler(sock: WASocket): void {
  const groupId = process.env.WHATSAPP_GROUP_ID;
  const messageText = process.env.MESSAGE_TEXT;
  const cronSchedule = process.env.CRON_SCHEDULE || '0 9 * * 1-5';
  const timezone = process.env.TIMEZONE || 'America/Sao_Paulo';

  if (!groupId) {
    throw new Error('WHATSAPP_GROUP_ID não definido no .env');
  }
  if (!messageText) {
    throw new Error('MESSAGE_TEXT não definido no .env');
  }

  cron.schedule(
    cronSchedule,
    () => {
      sendGroupMessage(sock, groupId, messageText).catch((error) => {
        console.error('Falha ao enviar mensagem agendada:', error);
      });
    },
    { timezone },
  );

  console.log(
    `Agendamento ativo: "${cronSchedule}" (${timezone}) para o grupo ${groupId}`,
  );
}
