const mongoose  =  require ("mongoose")

const connectDB = async()=>{

    mongoose.connection.on("connected",()=>{
        console.log("database is connected")
    })
    
    await mongoose.connect(process.env.CONNECTION_STRING)
}

 module.exports = connectDB