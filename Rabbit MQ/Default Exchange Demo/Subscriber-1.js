
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "queue1";

    await channel.assertQueue(queue);

    console.log("Waiting for messages in queue1...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log("Subscriber 1:", message.content.toString());

            channel.ack(message);
        }
    });
}

consume().catch(console.error);
