
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "logs";
    const queue = "queue2";

    await channel.assertExchange(exchange, "fanout");

    await channel.assertQueue(queue);

    await channel.bindQueue(queue, exchange, "");

    console.log("Subscriber 2 waiting for messages...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log("Subscriber 2:", message.content.toString());

            channel.ack(message);
        }
    });
}

consume().catch(console.error);
