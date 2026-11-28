
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "durable-queue2";

    await channel.assertQueue(queue, {
        durable: true
    });

    console.log("Waiting for messages...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log(
                "Subscriber 2:",
                message.content.toString()
            );

            channel.ack(message);
        }
    });
}

consume().catch(console.error);
