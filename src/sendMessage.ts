import { WASocket } from '@whiskeysockets/baileys';

export async function sendGroupMessage(
  sock: WASocket,
  groupId: string,
  text: string,
): Promise<void> {
  await sock.sendMessage(groupId, { text });
  console.log(`Mensagem enviada para o grupo ${groupId}`);
}
