const amqp = require('amqplib');

let channel;

const conectar = async () => {
    const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
    channel = await conn.createChannel();
    await channel.assertExchange('pacientes_events', 'fanout', { durable: true });
};

const publicar = async (evento, payload) => {
    if (!channel) await conectar();
    const mensaje = JSON.stringify({ evento, payload, timestamp: new Date().toISOString() });
    channel.publish('pacientes_events', '', Buffer.from(mensaje));
    console.log(`Evento publicado: ${evento}`);
};

module.exports = { publicar };