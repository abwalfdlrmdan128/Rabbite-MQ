
const amqp = require("amqplib");

async function publish() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "logs";

    await channel.assertExchange(exchange, "fanout");

    const message = "Hello from Fanout Exchange!";

    channel.publish(
        exchange,
        "",
        Buffer.from(message)
    );

    console.log("Message sent!");

    await channel.close();
    await connection.close();
}

publish().catch(console.error);
