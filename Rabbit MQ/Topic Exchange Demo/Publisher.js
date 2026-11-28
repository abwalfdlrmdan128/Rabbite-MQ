
const amqp = require("amqplib");

async function publish() {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "events-topic";

    await channel.assertExchange(exchange, "topic");

    const messages = [
        {
            routingKey: "order.created",
            message: "New order created"
        },
        {
            routingKey: "order.updated",
            message: "Order updated"
        },
        {
            routingKey: "order.item.created",
            message: "New order item created"
        },
        {
            routingKey: "payment.success",
            message: "Payment completed successfully"
        },
        {
            routingKey: "payment.failed",
            message: "Payment failed"
        }
    ];

    messages.forEach(({ routingKey, message }) => {
        channel.publish(
            exchange,
            routingKey,
            Buffer.from(message)
        );

        console.log(`Sent: ${routingKey}`);
    });

    await channel.close();
    await connection.close();
}

publish().catch(console.error);
