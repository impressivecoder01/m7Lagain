import express, { type Application, type Request, type Response } from "express"
import {Pool} from "pg"

const app: Application = express()
const port = 3000;
app.use(express.json())
// app.use(express.urlencoded({extended: true}))
const pool = new Pool({
    connectionString : "postgresql://neondb_owner:npg_C4Sn8IlLqZrW@ep-broad-lake-ayh2blsk-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
})

const  initDB = async()=> {
    try {
        await pool.query(`
                CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(30),
                email VARCHAR(30) NOT NULL,
                password VARCHAR(20) NOT NULL,
                is_active BOOLEAN DEFAULT true,
                age INT,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_At TIMESTAMP DEFAULT NOW()
                )
            `)
            console.log('Database connected successfully');
    } catch (error) {
        console.log(error);
    }
}
initDB();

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