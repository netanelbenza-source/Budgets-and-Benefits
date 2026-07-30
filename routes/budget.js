import express from 'express'
import { ReturnMiddlewre } from './middlewere.js'
import {postBudet,getBudet} from './schema.js'
import { getrepo} from '../servers/serversSupabase.js'
import {Repo} from '../repo/supabase.js'



export const budget = express.Router()



budget.post('/',ReturnMiddlewre(postBudet,'body'),async(req,res,next)=>{
    try{
    const repo = getrepo(Repo)
    const result = await repo.cretabudget(req.body)
     res.status(201).json({message:true})
    }catch(err){
        next(err)
    }
     
    


})




budget.get('/',async(req,res,next)=>{
    try{ 
    const repo = getrepo(Repo)
    const result = await repo.getbudget(req.query)
    res.status(200).json({message:true,result:result})
    }catch(err){
        next(err)
    }
     
    


})



budget.get('/:id/transactions',async (req,res,next)=>{
    try{    
    const repo = getrepo(Repo)
    const result = await repo.getbudgetSpend(req.params.id)
    res.status(200).json({message:true,result:result})
    }catch(err){
        next(err)
    }
})


























