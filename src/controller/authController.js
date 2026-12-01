const {loginUser:loginUserService,logoutUser:logoutUserService,
  forgetPassword:forgetPasswordService,resetPassword:resetPasswordService}=require("../service/authService.js");
const {successResponse,errorResponse}=require("../utils/responses.js")
  async function loginUser(req,res)
{
  try{
    const response =await  loginUserService(req.body)
    res.cookie("refreshToken",response.refreshToken,{
      httpOnly:true,
      maxAge:7*24*60*60*1000,
      secure:false,
      sameSite:'lax'
     });
     res.cookie("accessToken",response.accessToken,
      {httpOnly:true,
        maxAge:15*60*1000,
        secure:false,
      sameSite:'lax'
      }
     )
    return successResponse(res,200,"user logged in successfully",{userRole:response.userRole,userData:response.userData});
  }catch(error){
     return errorResponse(res,error);
  }
}   
async function logoutUser(req,res)
{
 try{
  await logoutUserService(req.user.id);
  res.clearCookie("accessToken",{
    httpOnly:true,
    maxAge:15*60*1000,
    secure:false,
      sameSite:'lax'
  });
  res.clearCookie("refreshToken",{
    httpOnly:true,
    secure:false,
    maxAge:7*24*60*60*1000,
    sameSite:'lax'
  });
    return successResponse(res,200,"user logged out successfully",{});
 }catch(error){
  return errorResponse(res,error)
 }
}
async function forgetPassword(req,res){
  try{
    await forgetPasswordService(req.body.email)
    return successResponse(res,200,"email send successfully",{});
  }catch(error){
    
     return errorResponse(res,error)
  }
}
async function resetPassword(req,res){
  try{
    await resetPasswordService(req.body);
 return successResponse(res,200,"password reset successfully",{});

  }catch(error){
    return errorResponse(res,error);
  }
  
}
module.exports={loginUser,logoutUser,forgetPassword,resetPassword};
