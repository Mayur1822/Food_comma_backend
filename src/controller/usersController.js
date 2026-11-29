const registerUser=require("../service/usersService.js");
const AppError=require("../utils/AppError.js");
async function createUser (req,res){
    try{
        const responseObj=await registerUser(req.body);
        res.cookie("refreshToken",responseObj.refreshToken,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            secure:false,
            sameSite:'lax'
        
        })
        res.cookie("accessToken",responseObj.accessToken,
            {
            httpOnly:true,
            maxAge:15*60*1000 ,
            secure:false,
            sameSite:'lax'
             }
        )
        return res.status(201).json({
            success:true,
            message:"user registered successfully",
            data:responseObj.response,
            error:{}
            
        })


    }catch(error){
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
}
module.exports=createUser;