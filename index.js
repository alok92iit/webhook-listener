import express from "express"
import dotenv from 'dotenv'
import routes from "./routes/index.js"
dotenv.config()
import mongoose from "mongoose"
await mongoose.connect(process.env.DB).then(() => {
    console.log("Db is connected");
    // deleteReocrd("courses",{"courseId":new ObjectId("67b03f8fc5272f45bc5827de")})
  });

console.log("===",process.env.SECRET)
const app =express()

app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));
app.use("/",routes)




app.listen(process.env.PORT,async()=>{
    console.log(`server runing at ${process.env.PORT}`)
})


