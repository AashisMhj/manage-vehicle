const {Kafka} = require('kafkajs');

const kafka = new Kafka({
    clientId: 'node-producer',
    brokers: ['localhost:9092']
});

const producer = kafka.producer();

async function run(){
    await producer.connect();

    const message = {
        key: 'user-1',
        value: JSON.stringify({
            id: 1,
            name: 'Aashis',
            timestamp: new Date().toISOString()
        })
    };

    console.log(message)

    await producer.send({
        topic: 'test-topic',
        messages: [message]
    })

    console.log('Message sent')

    await producer.disconnect()
}

run().catch(console.error);