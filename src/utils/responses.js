const AppError=require("../utils/AppError.js");
const internalServerError=require("../utils/internalServerError.js")
function successResponse(res,statusCode,message,response)
{
    return res.status(statusCode).json({
        success:true,
        message:message,
        data:response,
        error:{}
    })
}
  function errorResponse (res,error){
console.log("Error Name : ",error.name);
    console.log("Error Message : ",error.message);
    console.log("Error Stack : ",error.stack);
    console.log("Whole Error",error);
    if(error.name==="JsonWebTokenError"&& error.message==="invalid signature")
    {
        return res.status(401).json({
            success:false,
            message:"Invalid auth token",
            data:{}
        })
    }
    if(error instanceof AppError && !(error instanceof internalServerError)){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
    return res.status(500).json({
        success:false,
        message: "something went wrong try again later",
        data:{},
        })    

}
module.exports={errorResponse,successResponse};