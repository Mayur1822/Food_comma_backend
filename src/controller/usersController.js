
const registerUser=require("../service/usersService.js");
const{successResponse,errorResponse}=require("../utils/responses.js");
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
        return successResponse(res,201,"user registered successfully",responseObj.response);


    }catch(error){
     return errorResponse(res,error);
 } 
}
module.exports=createUser;