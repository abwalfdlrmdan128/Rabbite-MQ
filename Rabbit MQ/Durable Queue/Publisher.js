
const amqp = require("amqplib");

async function publish() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue1 = "durable-queue1";
    const queue2 = "durable-queue2";

    // Create Durable Queues
    await channel.assertQueue(queue1, {
        durable: true
    });

    await channel.assertQueue(queue2, {
        durable: true
    });

    const message = "Hello from Durable Default Exchange!";

    // Send persistent messages
    channel.sendToQueue(queue1, Buffer.from(message), {
        persistent: true
    });

    channel.sendToQueue(queue2, Buffer.from(message), {
        persistent: true
    });

    console.log("Messages sent!");

    await channel.close();
    await connection.close();
}

publish().catch(console.error);
