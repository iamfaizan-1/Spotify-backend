import  "dotenv/config"
import app from "./src/app.js"
import connectDB from "./src/db/db.js"

const PORT = process.env.PORT || 3000




connectDB()
app.listen(PORT,(req,res)=>{
    console.log("The server is running on port 3000")
})