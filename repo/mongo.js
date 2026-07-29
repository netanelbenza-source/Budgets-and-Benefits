import { db } from "../conection/mongoDb.js";
import { ObjectId } from "mongodb";

const collection = db.collection("welfare record");

export function REPO() {
  async function InsertToMongo(welfare) {
    await collection.insertOne(welfare);
    console.log("update success");
  }
  async function FindUserById(id) {
    const user = await collection.findOne({_id:id})
    console.log(user)
    
  }

  return { InsertToMongo ,FindUserById};
}


const g = REPO()

