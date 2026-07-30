import express from 'express'
import { ReturnMiddlewre } from './middlewere.js'
import {postBudet} from './schema.js'
import { getrepo } from '../servers/serversSupabase.js'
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