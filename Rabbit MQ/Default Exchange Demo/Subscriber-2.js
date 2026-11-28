
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "queue2";

    await channel.assertQueue(queue);

    console.log("Waiting for messages in queue2...");

    channel.consume(queue, (message) => {
        if (message !== null) {
            console.log("Subscriber 2:", message.content.toString());

            channel.ack(message);
        }
    });
}

consume().catch(console.error);
