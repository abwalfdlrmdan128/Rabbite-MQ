
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "durable-queue2";

    await channel.assertQueue(queue, { durable: true });

    await channel.consume(queue, (message) => {
        if (message !== null) {

            console.log("Received:", message.content.toString());

            console.log("Processing message...");

            // Manual Acknowledgement
            channel.ack(message);

            console.log("Message acknowledged!");
        }
    }, {
        noAck: false
    });

    console.log("Subscriber 2 waiting for messages...");
}

consume().catch(console.error);
