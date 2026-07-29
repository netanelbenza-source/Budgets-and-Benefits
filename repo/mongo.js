import { db } from "../conection/mongoDb.js";
import { ObjectId } from "mongodb";

const collection = db.collection("welfare record");

export function REPO() {
  async function InsertToMongo(welfare) {
    await collection.insertOne(welfare);
    console.log("update success");
  }
  async function FindUserById(id) {
    const user = await collection.findOne({soldierid:id})
    return user
  }
  async function FindUsers() {
    const user = await collection.find().toArray();
    return user;
  }

  return { InsertToMongo, FindUserById, FindUsers }
}


const f = REPO() 
