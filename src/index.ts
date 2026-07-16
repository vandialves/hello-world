import 'dotenv/config';
import { connectToWhatsApp } from './whatsapp';
import { startScheduler } from './scheduler';

connectToWhatsApp((sock) => {
  startScheduler(sock);
});
