import express, { type Application, type Request, type Response } from "express"
import {Pool} from "pg"

const app: Application = express()
const port = 3000;
app.use(express.json())
// app.use(express.urlencoded({extended: true}))
const pool = new Pool({
    connectionString : "postgresql://neondb_owner:npg_C4Sn8IlLqZrW@ep-broad-lake-ayh2blsk-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
})

app.get('/', (req: Request, res: Response)=> {
    // res.send("first")
    res.status(200).json({
        "message" : "response send",
        "author" : "me"
    })
})

app.post('/', async(req: Request,res: Response)=> {
    // console.log(req.body); 
    // const body = req.body
    const {name,email,password} = req.body;
    res.status(201).json({
        message :  "created post",
        data: {name,email,password}
    })
})

app.listen(port,()=> {
    console.log(`running app on ${port}`) 
}) 