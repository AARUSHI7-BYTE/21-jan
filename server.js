import express from "express"

const app = express()

app.use(express.json())

app.use("/",)


app.listen(300,()=>{
    console.log("server is runnning")
})