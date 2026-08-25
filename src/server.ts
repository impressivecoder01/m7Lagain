import express, { type Application, type Request, type Response } from "express"

const app: Application = express()
const port = 3000;
app.use(express.json())
// app.use(express.urlencoded({extended: true}))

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