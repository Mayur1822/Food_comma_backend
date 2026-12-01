const jwt =require("jsonwebtoken");
const{ACCESS_TOKEN_SECRET}=require("../config/serverConfig.js");
const unauthorizedError=require("../utils/unauthorizedError.js");
const unauthenticatedError=require("../utils/unauthenticatedError.js");
const {errorResponse}=require("../utils/responses.js");
async function isloggedin(req,res,next){
    try{
         const token =req.cookies.accessToken;
    if(!token)
    {
        throw new unauthenticatedError("token not provided");
    }
    const decoded=jwt.verify(token,ACCESS_TOKEN_SECRET);
    if(!decoded){
      throw new unauthenticatedError("token is invalid");
    }
req.user={email:decoded.email,
         id:decoded.id,
         role:decoded.role
}
next()
    }
    catch(error){
     errorResponse(res,error);
    }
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
    errorResponse(res,error);      
    }
    }

module.exports={isloggedin,isAdmin};