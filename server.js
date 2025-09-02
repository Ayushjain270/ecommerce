const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv").config()
const connectDB = require("./config/monogDB.js")
const connectCloudinary = require("./config/cloudinary.js")
const userRouter=require("./routes/userRoute.js")
const productRouter=require("./routes/productRoute.js")
//app config
const app = express()
const PORT= process.env.PORT || 4000
connectDB();
connectCloudinary()

//middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors())



//api endpoints 
app.use("/api/user",userRouter)
app.use("/api/product",productRouter)

app.get("/",(req,res)=>{
    res.send("api working")
})

app.listen(PORT,()=>{
    console.log("server is strted at the port",PORT)
})