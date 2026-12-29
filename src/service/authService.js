const {findUser,updateUser} =require("../repository/usersRepository.js");
const bcrypt=require("bcrypt");
const jwt =require("jsonwebtoken");
const {ACCESS_TOKEN_EXPIRE,ACCESS_TOKEN_SECRET}=require("../config/serverConfig.js");
const {REFRESH_TOKEN_EXPIRE,REFRESH_TOKEN_SECRET}=require("../config/serverConfig.js");
const crypto =require("crypto");
const {sendEmail}=require("../utils/sendEmail.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
const unauthenticatedError=require("../utils/unauthenticatedError.js");
const unauthorizedError = require("../utils/unauthorizedError.js");
const mongoose=require('mongoose');
const badRequestError=require("../utils/badRequestError.js");
const internalServerError = require("../utils/internalServerError.js");
async function loginUser(userDetails)
{
    if(!userDetails.email||!userDetails.password){
        throw new badRequestError(["email and password must be provided"])
    }
    const user =await findUser({email:userDetails.email})
    if(!user){
        throw new resourceNotFoundError('User');
       
    }
    const userIsValid= await bcrypt.compare(userDetails.password,user.password);
    if(!userIsValid){
        throw new unauthenticatedError("wron password given please try again with right password")

    }
    const accessToken= jwt.sign({email:user.email,id:user._id,role:user.role},ACCESS_TOKEN_SECRET,
        {expiresIn:ACCESS_TOKEN_EXPIRE});
    const refreshToken=jwt.sign({email:user.email,id:user._id,role:user.role},REFRESH_TOKEN_SECRET,
        {expiresIn:REFRESH_TOKEN_EXPIRE})
    const hashedRefreshToken=crypto.createHash("sha256")
                                   .update(refreshToken)
                                   .digest("hex");
    const updatedUser=await updateUser(user._id,{refreshToken:hashedRefreshToken});

     const userRole=user.role;
     const userData={
        userId:user._id,
        email:user.email,

     }
return {accessToken,refreshToken,userRole,userData};




}
async function logoutUser(userId){
    if(!userId){
        throw new internalServerError();
    }
    const user =await findUser({_id:userId});
    if(!user){
        throw new resourceNotFoundError('User');
      
    } 
    
      const userUpdate=await updateUser(user._id,{refreshToken:null})
}
async function forgetPassword(userEmail){
if(!userEmail)
{
    throw new badRequestError(["email must be provided"]);
}
const user=await findUser({email:userEmail})
if(!user){
     throw new resourceNotFoundError('User');
      
}
    const resetPasswordToken=crypto.randomBytes(32).toString("hex");
    const hashedResetPasswordToken=crypto.createHash("sha256")
                                    .update(resetPasswordToken)
                                    .digest("hex");

  const resetPasswordExpiry=Date.now()+10*60*1000;
  const userUpdate=await updateUser(user._id,{resetPasswordToken:hashedResetPasswordToken,
    resetPasswordTokenExpiry:resetPasswordExpiry
  });
  await sendEmail(user.email,
    "passwordToken",
    `<p>your reset password token is ${resetPasswordToken}</p>`
  )
        
  
 
}
async function resetPassword(userDetails){
    const hashedResetPasswordToken= crypto.createHash("sha256")
                                          .update(userDetails.resetPasswordToken)
                                          .digest("hex");

    const user =await findUser({resetPasswordToken:hashedResetPasswordToken,
        resetPasswordTokenExpiry:{$gt:Date.now()}
    });
    if(!user){
        throw new unauthenticatedError("reset password token invalid")
         
    } 
    const newPassword= await bcrypt.hash(userDetails.password,10)
        const updatedUser=await updateUser(user._id,{
            password:newPassword,
            resetPasswordToken:null,
            resetPasswordTokenExpiry:null,
            refreshToken:null

        }) 
        

}
module.exports={loginUser,logoutUser,forgetPassword,resetPassword};
