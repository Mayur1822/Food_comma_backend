const reGenratorTokensService=require("../service/refreshService.js");
const {successResponse,errorResponse}=require("../utils/responses.js");
async function reGenratorTokens(req,res)
{
    try{
          const response=await reGenratorTokensService(req.cookies.refreshToken); 
        res.cookie("refreshToken",response.refreshToken,
            {
            httpOnly:true,
            secure:false,
              maxAge:7*24*60*60*1000,
             sameSite:'lax'
            }
        )
        res.cookie("accessToken",response.accessToken,
            {
                httpOnly:true,
                secure:false,
                maxAge:15*60*1000,
                sameSite:'lax'
            }

        )
        return successResponse(res,201,"token created successfully",{})
    }catch(error){
      return errorResponse(res,error);
    }
}
module.exports=reGenratorTokens;