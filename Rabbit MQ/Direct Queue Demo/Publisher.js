
const amqp = require("amqplib");

async function publish() {
    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();

    const exchange = "events-direct";

    await channel.assertExchange(exchange, "direct");

    const mathMessage = "Hello from direct Exchange math events";
    const scienceMessage = "Hello from direct Exchange science events";

    channel.publish(exchange, "math", Buffer.from(mathMessage));

    channel.publish(exchange, "science", Buffer.from(scienceMessage));

    console.log("Messages sent!");

    await channel.close();
    await connection.close();
}

publish().catch(console.error);
