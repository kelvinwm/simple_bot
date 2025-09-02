
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
var request = require("request-promise");

// Create a new client instance
// const client = new Client({
//     authStrategy: new LocalAuth()
// });

const client = new Client({
    puppeteer: { headless: true },
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    authStrategy: new LocalAuth({}),
});


// When the client is ready, run this code (only once)
client.once('ready', () => {
    console.log('Client is ready!');
});

// When the client received QR-Code
client.on('qr', (qr) => {
    console.log('QR RECEIVED', qr);

    qrcode.generate(qr, { small: true });
});

client.on('authenticated', () => {
    console.log('AUTHENTICATED');
    // socket.emit('client_ready', "AUTHENTICATED successfully!");
});

client.on('message_create', async (message) => {
    // Only reply to messages that are not from the bot itself
    if (message.fromMe) return;

    const payload = {
        message: "success",
        status: true,
        data: message,
    };

    const options = {
        method: "POST",
        uri: "https://centron.co.ke/wa-client-v2/app/pamoja-message-notice",
        body: payload,
        json: true, // Auto-stringifies to JSON
        headers: {
            "Content-Type": "application/json",
            clientid: "40d312ab26bcaa687f81dbc22de26c73c314d4ad1105a726df94efc2dbc46b14",
            clientsecret: "7147f49e4abd3860d593a8777f90e553eb9193337d64871211418e5ca2ce220e09656d31d18d3e31c7e25c37ea70770fc14ee1b38f705a0b984b955aed5b1f0d",
            instanceid: "client-2-2",
        },
    };

    try {
        const response = await request(options);
        if (response.includes("status")) {
            // message.reply("Message sent successfully");
        } else {
            message.reply(response.slice(3).trim());
        }
        // return response;
    } catch (error) {
        console.error("Error sending callback:", error);
        // throw error;
    }
});

// Start your client
client.initialize();
