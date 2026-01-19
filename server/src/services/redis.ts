const {createClient} = require("redis");
const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379"

export const redis = createClient({
    url: REDIS_URL
});

redis.on("connect", () =>{
    console.log("Redis Connected")
})

redis.on('error', (err:any)=>{
    console.error("Redis error:", err);
});

export async function connectRedis(){
    if(!redis.isOpen){
        await redis.connect();
    }
}