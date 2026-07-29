import { MongoClient } from "mongodb";

const mongoUrI = process.env.MONGO_URI;

const client = new MongoClient(mongoUrI);

async function connectToMongo() {
    try {
        await client.connect();
        const db = client.db("test");
        console.log("Connect to MongoDB ...");
        return db;
    } catch (error) {
        console.error(error);
    }
}

export const db = await connectToMongo();
