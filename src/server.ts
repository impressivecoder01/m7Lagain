import express, { type Application, type Request, type Response } from "express"

const app: Application = express()
const port = 3000
app.get('/', (req: Request, res: Response)=> {
    // res.send("first")
    res.status(200).json({
        "message" : "response send",
        "author" : "me"
    })
})

app.listen(port,()=> {
    console.log(`running app on ${port}`) 
}) 