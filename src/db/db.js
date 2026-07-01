import mongoose from "mongoose"
import dns from "dns"
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async ()=>{
   
try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDB connected successfully")
}

catch(err){
    console.log("database connection error ==>",err)
}

}


export default connectDB

