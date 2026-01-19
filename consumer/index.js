const {Kafka} = require('kafkajs')
const {Pool} = require('pg')
const {createClient} = require('redis');

const BROKER_HOST = process.env.BROKER_HOST || 'localhost:9092'
const POSTGRES_DB = process.env.POSTGRES_DB || 'root'
const POSTGRES_USER = process.env.POSTGRES_USER || 'user'
const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD || 'password'
const POSTGRES_HOST = process.env.POSTGRES_DB_HOST || 'localhost'
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379'


const redis = createClient({url: REDIS_URL})
const kafka = new Kafka({
    clientId: 'node-consumer',
    brokers: [BROKER_HOST]
});

const consumer = kafka.consumer({groupId: 'consumer'})
const pool = new Pool({
    host: POSTGRES_HOST,
    post: 5432,
    database: POSTGRES_DB,
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    max: 2
})
const INSERT_SQL = `
INSERT INTO vehicle_telemetry
    (timestamp, vehicle_id, speed, latitude, longitude, temperature)
VALUES
    ($1, $2, $3, $4, $5, $6);
`;
async function run(){
    await consumer.connect();
    await consumer.subscribe({topic: 'manage-vehicle', fromBeginning: false});
    await redis.connect();

    await consumer.run({
        eachMessage: async({message}) =>{
            try {
                const data = JSON.parse(message.value.toString());
                const {vehicle_id} = data;
                const redisKey = `vehicle:${vehicle_id}`;

                await redis.set(redisKey, message.value.toString())

                await pool.query(INSERT_SQL, [
                    data.timestamp,
                    data.vehicle_id,
                    data.speed,
                    data.latitude,
                    data.longitude,
                    data.temperature
                ])
            } catch (error) {
                console.log(error)
            }
        }
    })
}

run().catch(console.error);