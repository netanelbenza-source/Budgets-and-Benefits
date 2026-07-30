import { date } from "zod";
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
  async function updateToUser(id,date,body){
    await collection.findOneAndUpdate(
      {soldierid:id,'history.endData':null},
      {$set:{'history.$.endData':date,currentType:body.benefitType},
      $push:{history:body}},
      {returnDocument:'after'}
     )
    
  }

  return { InsertToMongo, FindUserById, FindUsers,updateToUser }
}


const f = REPO() 
