
const amqp = require("amqplib");

async function subscribe() {
    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();

    const exchange = "events-direct";
    const queue = "science-queue";

    await channel.assertExchange(exchange, "direct");

    await channel.assertQueue(queue);

    await channel.bindQueue(queue, exchange, "science");

    console.log("Waiting for Science messages...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log("Science:", message.content.toString());

            channel.ack(message);
        }
    });
}

subscribe().catch(console.error);
