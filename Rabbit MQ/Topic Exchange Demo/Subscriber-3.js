
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "events-topic";
    const queue = "all-events-queue";

    await channel.assertExchange(exchange, "topic");
    await channel.assertQueue(queue);

    await channel.bindQueue(queue, exchange, "#");

    console.log("Waiting for all events...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log(
                "All Events:",
                message.fields.routingKey,
                message.content.toString()
            );

            channel.ack(message);
        }
    });
}

consume().catch(console.error);
