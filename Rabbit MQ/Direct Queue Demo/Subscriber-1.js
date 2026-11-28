
const amqp = require("amqplib");

async function subscribe() {
    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();

    const exchange = "events-direct";
    const queue = "math-queue";

    await channel.assertExchange(exchange, "direct");

    await channel.assertQueue(queue);

    await channel.bindQueue(queue, exchange, "math");

    console.log("Waiting for Math messages...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log("Math:", message.content.toString());

            channel.ack(message);
        }
    });
}

subscribe().catch(console.error);
