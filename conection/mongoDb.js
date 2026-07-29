import { MongoClient } from "mongodb";
import env from 'dotenv'
env.config()

const mongoUrI = 'mongodb://netanelbenza_db_user:iLqo5XepMw5X5RYZ@ac-4pjzplw-shard-00-00.kyfbcmw.mongodb.net:27017,ac-4pjzplw-shard-00-01.kyfbcmw.mongodb.net:27017,ac-4pjzplw-shard-00-02.kyfbcmw.mongodb.net:27017/?ssl=true&replicaSet=atlas-e3h3g3-shard-0&authSource=admin&appName=MY-Cluster'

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





