const {Kafka} = require('kafkajs')

const kafka = new Kafka({
    clientId: 'node-consumer',
    brokers: ['localhost:9092']
});

const consumer = kafka.consumer({groupId: 'test-group'})

async function run(){
    await consumer.connect();
    await consumer.subscribe({topic: 'test-topic', fromBeginning: true});

    await consumer.run({
        eachMessage: async({topic, partition, message}) =>{
            console.log({
                topic,
                partition,
                key: message.key?.toString(),
                value: message.value.toString(),
                offset: message.offset
            })
        }
    })
}

run().catch(console.error);