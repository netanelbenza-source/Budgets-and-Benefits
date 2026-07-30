import { MongoClient } from "mongodb";
import env from 'dotenv'
env.config()

const mongoUrI = process.env.MONGO_URI

const client = new MongoClient(mongoUrI);

async function connectToMongo() {
    try {
        await client.connect();
        const db = client.db("Test1");
        console.log("Connect to MongoDB ...");
        return db;
    } catch (error) {
        console.error(error);
    }
}

export const db = await connectToMongo();





