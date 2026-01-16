const {Kafka} = require('kafkajs');
const {faker} = require('@faker-js/faker')
const pmId = process.env.pm_id || 0;
const BROKER_HOST = process.env.BROKER_HOST || 'localhost:9092';

const kafka = new Kafka({
    clientId: 'node-producer',
    brokers: [BROKER_HOST]
});

const producer = kafka.producer();

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run(){
    await producer.connect();
    for(;;){
        try {
            await sleep(1000)
            const message = {
                key: 'user-1',
                value: JSON.stringify({
                    vehicle_id: pmId,
                    lat: faker.location.longitude(),
                    long: faker.location.longitude(),
                    speed: faker.number.int({max: 100, min: 10}),
                    temperature: faker.number.int({max: 120, min: 80}),
                    timestamp: new Date().toISOString()
                })
            };
            await producer.send({
                topic: 'manage-vehicle',
                messages: [message]
            })
        } catch (error) {
            console.log(error)
        }

    }
}

run()

