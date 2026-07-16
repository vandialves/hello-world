import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState,
  WASocket,
} from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import qrcode from 'qrcode-terminal';
import pino from 'pino';

const logger = pino({ level: 'silent' });

export async function connectToWhatsApp(
  onConnected: (sock: WASocket) => void,
): Promise<void> {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');

  const sock = makeWASocket({
    auth: state,
    logger,
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('Escaneie o QR code abaixo com o WhatsApp do celular:');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'close') {
      const statusCode = (lastDisconnect?.error as Boom | undefined)?.output
        ?.statusCode;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;

      console.log(
        `Conexão encerrada (status ${statusCode ?? 'desconhecido'}). Reconectar: ${shouldReconnect}`,
      );

      if (shouldReconnect) {
        connectToWhatsApp(onConnected);
      } else {
        console.log('Sessão desconectada (logout). Apague a pasta auth_info_baileys/ e escaneie o QR novamente.');
      }
    } else if (connection === 'open') {
      console.log('Conectado ao WhatsApp com sucesso.');
      onConnected(sock);
    }
  });
}
