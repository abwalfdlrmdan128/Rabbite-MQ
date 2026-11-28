
const amqp = require("amqplib");

async function publish() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue1 = "queue1";
    const queue2 = "queue2";

    await channel.assertQueue(queue1);
    await channel.assertQueue(queue2);

    const message = "Hello from Default Exchange!";

    channel.sendToQueue(queue1, Buffer.from(message));
    channel.sendToQueue(queue2, Buffer.from(message));

    console.log("Messages sent!");

    await channel.close();
    await connection.close();
}

publish().catch(console.error);
