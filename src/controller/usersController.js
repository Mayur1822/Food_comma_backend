const registerUser=require("../service/usersService.js");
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
       console.log("Error Name ",error.name)
console.log("Error Message ",error.message);
        
        return res.status(error.statusCode||500).json({
        success:false,
        message : error.reason||"something went wrong try again later",
        data:{},
        error:error


        })
    }
}
module.exports=createUser;