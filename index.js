const qrcode = require('qrcode-terminal');
const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ Bot conectado!');
});

client.on('message', async message => {

    const texto = message.body.toLowerCase();

    if(texto === 'oi') {

        await message.reply(
`Olá 👋

Digite:
1 - Serviços
2 - Orçamento
3 - Atendimento`
        );
    }

    if(texto === '1') {
        await message.reply(
`🛠 Serviços:

- Formatação
- Upgrade
- Limpeza
- Instalação`
        );
    }

    if(texto === '2') {
        await message.reply(
`💰 Envie o modelo do equipamento para orçamento.`
        );
    }

    if(texto === '3') {
        await message.reply(
`📞 Um atendente responderá em breve.`
        );
    }

});

client.initialize();