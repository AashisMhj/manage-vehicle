import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import {PrismaClient} from '../src/generated/prisma/client'

const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({connectionString})
const prisma = new PrismaClient({adapter})

const SeedVehicles = [
    {
        model: 'TS123',
        vehicle_number_plate: 'G1-671'
    },
    {
        model: 'VR45',
        vehicle_number_plate: 'G1-672'
    },
    {
        model: 'CB67',
        vehicle_number_plate: 'G1-673'
    },
    {
        model: 'GN',
        vehicle_number_plate: 'G1-674'
    }
]

async function main(){
    for(let i = 0; i < SeedVehicles.length; i++){
        const vehicles = await prisma.vehicle.upsert({
            where: {id: i +1},
            update: {},
            create: SeedVehicles[i]
        });
    }
}

main().then(async () =>{
    await prisma.$disconnect()
})
.catch(async (e) =>{
    console.error(e)
    await prisma.$disconnect();
    process.exit()
})