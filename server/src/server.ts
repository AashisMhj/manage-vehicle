import "dotenv/config"
import express from "express";
import cors from 'cors';
import morgan from 'morgan'

import {redis, connectRedis} from './services/redis'
import router from "./routes";

connectRedis();
const app = express();
app.use(morgan('short'))
app.use(cors())
app.use(express.json());

app.use('/api',router)

app.listen(5000, () => {
  console.log(`Server running on http://localhost:${5000}`);
});
