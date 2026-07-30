import express from 'express'
import {soldier} from './routes/soldiers.js'
import { budget } from './routes/budget.js'






const server = express()
server.use(express.json())

server.use('/soldiers',soldier)
server.use('/budget',budget)




function hendleError(err,req,res,next){
    const status = err.status || 500
    res.status(status).json({success:false,message:err.message|| 'Intrenal server error'})

}

server.use(hendleError)


server.listen(process.env.PORT,()=>{
    console.log(`I listen on port ${process.env.PORT}`)
})
