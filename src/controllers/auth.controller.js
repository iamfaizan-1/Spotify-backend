import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser"
import bcrypt from "bcryptjs"


const registerUser =async (req,res)=>{

const {userName,email,password, role = "user"} = req.body


const isUserExists = await userModel.findOne(
    {
        $or: [
            {userName},
            {email}
        ]
    }
)

if(isUserExists){
    return res.status(409).json({
        message:"User already exists"
    })
}

const hash = await bcrypt.hash(password,10)

const user =  await userModel.create({
    userName,
    email,
    password:hash,
    role
})


const token = jwt.sign({
id:user._id,
role:user.role
},process.env.JWT_SECRET)


res.cookie('token',token)
res.status(201).json({
    message:"user registered successfully",
    user:{
        id:user._id,
        userName:user.userName,
        email:user.email,
        role:user.role
    }
})


}


const LoginUser = async (req,res)=>{

const {userName,email,password} = req.body

const user = await userModel.findOne({
    $or:[
        {userName},
        {email}
    ]
})

if(!user){
    return res.status(401).json({
        message:"User not Found"
    })
}

const isPasswordValid = await bcrypt.compare(password,user.password)

if(!isPasswordValid){
    return res.status(401).json({
        message:"Invalid Credentials"
    })
}


const token = jwt.sign({ 
    id:user._id,
    role:user.role
},process.env.JWT_SECRET)

res.cookie("token",token)

res.status(201).json({
    message:"User logged in successfully",
    user:{
        id:user._id,
        userName:user.userName,
        email:user.email,
        role:user.role 
    }
})

}

const LogoutUser = async (req,res)=>{
    res.clearCookie("token")
    res.status(201).json({message:"User logged out successfully"})
}


export default {registerUser, LoginUser, LogoutUser}