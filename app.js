import express from 'express'
import {soldier} from './routes/soldiers.js'
import { budget } from './routes/budget.js'






const server = express()
server.use(express.json())

server.use('/soldiers',soldier)
server.use('/budget',budget)






server.listen(process.env.PORT,()=>{
    console.log(`I listen on port ${process.env.PORT}`)
})
