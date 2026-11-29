const jwt =require("jsonwebtoken");
const crypto=require("crypto");
const {ACCESS_TOKEN_SECRET,ACCESS_TOKEN_EXPIRE,
    REFRESH_TOKEN_SECRET,REFRESH_TOKEN_EXPIRE}=require("../config/serverConfig.js")
const {findUser,createUser,updateUser}=require("../repository/usersRepository.js")

const {createCart}=require("../repository/cartRepository.js");    
const badRequestError=require("../utils/badRequestError.js");
const internalServerError=require("../utils/internalServerError.js");

async function registerUser(userDetails)
        {
            const user=await  findUser({
                email:userDetails.email,
                mobileNumber:userDetails.mobileNumber
            });
            if(user)
            {
                throw new badRequestError(["user already registered try with different email and mobileNumber"])
            }
            const response=await  createUser(userDetails);
            if(!response)
            {
                throw new internalServerError();
            }
            const accessToken=jwt.sign({id:response._id,email:response.email,role:response.role},
                ACCESS_TOKEN_SECRET,{expiresIn:ACCESS_TOKEN_EXPIRE}
            )
            const refreshToken=jwt.sign({id:response._id,email:response.email,role:response.role},
                REFRESH_TOKEN_SECRET,{expiresIn:REFRESH_TOKEN_EXPIRE}
            )
            const hashedRefreshToken=crypto.createHash("sha256")
                                            .update(refreshToken)
                                            .digest("hex");
           const updatedUser= await updateUser(response._id,{refreshToken:hashedRefreshToken});
           await createCart(response._id); 
     
      
              
            
            return{response,accessToken,refreshToken};

         }    


module.exports=registerUser;