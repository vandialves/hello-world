import { connectToWhatsApp } from './whatsapp';

connectToWhatsApp(async (sock) => {
  const groups = await sock.groupFetchAllParticipating();
  const groupList = Object.values(groups);

  if (groupList.length === 0) {
    console.log('Nenhum grupo encontrado para este número.');
  } else {
    console.log('\nGrupos disponíveis:\n');
    for (const group of groupList) {
      console.log(`Nome: ${group.subject}`);
      console.log(`ID:   ${group.id}\n`);
    }
    console.log('Copie o ID do grupo desejado para WHATSAPP_GROUP_ID no seu .env');
  }

  process.exit(0);
});
