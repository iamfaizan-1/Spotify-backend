import jwt from "jsonwebtoken"


const authArtist = async(req,res,next)=>{

    const token = req.cookies.token
if(!token){
    return res.status(401).json({message:"Unauthorized"})
}

try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)

    if(decoded.role !== "artist"){
          return res.status(403).json({message:"You dont have access of this "})
    }

    req.user = decoded;

    next();
}
catch(err){
    console.log("middle ware error")
return res.status(401).json({message:"unauthorized"})
  
}

}

const authUser = async(req,res,next)=>{

const token = req.cookies.token;

if(!token){
    return res.status(401).json({message:"Unauthorized"})

}

try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)

if(decoded.role !== "user"){

return res.status(403).json({message:"you dont have access "})

}
    req.user = decoded;
    next()
}

catch(err){
    console.log("use middle ware error")
}

}




export default {authArtist,authUser}