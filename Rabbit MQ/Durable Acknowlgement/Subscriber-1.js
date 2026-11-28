
const amqp = require("amqplib");

async function consume() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "durable-queue1";

    await channel.assertQueue(queue, { durable: true });

    // Enable Manual Acknowledgement
    await channel.consume(queue, (message) => {
        if (message !== null) {

            console.log("Received:", message.content.toString());

            // Simulate message processing
            console.log("Processing message...");

            // Acknowledge after processing
            channel.ack(message);

            console.log("Message acknowledged!");
        }
    }, {
        noAck: false
    });

    console.log("Subscriber 1 waiting for messages...");
}

consume().catch(console.error);
