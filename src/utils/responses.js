const AppError=require("../utils/AppError.js");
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
        message: "internal server error ",
        data:{},
        error:error

    })    

}
module.exports={errorResponse,successResponse};