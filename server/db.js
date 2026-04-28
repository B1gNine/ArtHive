require("dotenv").config()
const mongoose = require("mongoose")


const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI, {
            // useNewUrlPaser: true,
            // useUnifiedTopology: true,
        })
        console.log("Connected to Mongodb")
    }catch (error) {
        console.log("error connecting to mongodb", error)
    }
}

module.exports = connectDB