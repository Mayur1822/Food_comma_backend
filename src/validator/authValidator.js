const jwt =require("jsonwebtoken");
const{ACCESS_TOKEN_SECRET}=require("../config/serverConfig.js");
const unauthorizedError=require("../utils/unauthorizedError.js");
const AppError = require("../utils/AppError.js");
async function isloggedin(req,res,next){
    const token =req.cookies.accessToken;
    if(!token)
    {
        return res .status(401).json({
            success:false,
            message:"user not logged in ",
            data:{},
            error:"user not authenticated"

        })
    }
    const decoded=jwt.verify(token,ACCESS_TOKEN_SECRET);
    if(!decoded){
        return res.status(401).json({
            success:false,
            message:"wrtong token provided",
            data:{},
            error:"token is tampered"
        })
    }
req.user={email:decoded.email,
         id:decoded.id,
         role:decoded.role
}




next()
}
async function isAdmin(req,res,next){
    try{
        if(req.user.role==='ADMIN'){
            next();
        }else{
         throw new unauthorizedError();   
        }
         
    }
    catch(error){
     if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error


        })
    }
     return res.status(500).json({
        success:false,
        message:"internal server error",
        data:{},
        error:error
     })
    
     }
    }

module.exports={isloggedin,isAdmin};