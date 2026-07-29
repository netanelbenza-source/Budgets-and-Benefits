import express from "express";
import { ReturnMiddlewre } from "./middlewere.js";
import { postBenefitBody, postBenefitparams ,patchBenefitBody} from "./schema.js";
import { GetRepo } from "../servers/serversMongo.js";
import { REPO } from "../repo/mongo.js";




export const soldier = express.Router();

soldier.post(
  "/:soldierid/benefits",
  ReturnMiddlewre(postBenefitBody,"body"),
//   ReturnMiddlewre(postBenefitparams, "params"),
  async(req, res, next) => {
    try{
    const record = {id:req.params.soldierid,body:req.body}
    console.log(record)
    const repo = GetRepo(REPO)
    await repo.postSolder(record)
    res.status(201).json({message:'Benefit record updated'})}
    catch(err){
        console.log(err.message)
    }


  },
);


soldier.get('/:soldierId/benefits',async(req,res,next)=>{
    try{
        const repo = GetRepo(REPO)
        const user = await repo.getListbyid(req.params.soldierId)
        console.log(user)
        res.status(200).json({message:"true",user:user})}
        catch(err){
        console.log(err.message)

    }
})


soldier.patch('/:soldierId/benefits',ReturnMiddlewre(patchBenefitBody,'body'),async (req,res,next)=>{
    try{
        const repo = GetRepo(REPO)
        res.status(200).json({message:"true",user:user})}
        catch(err){
        console.log(err.message)

    }

})











