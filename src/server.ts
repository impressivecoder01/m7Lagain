import express from "express"

const app = express()
const port = 3000
app.get('/', (req, res)=> {
    res.send("first")
})

app.listen(port,()=> {
    console.log(`running app on ${port}`)
})