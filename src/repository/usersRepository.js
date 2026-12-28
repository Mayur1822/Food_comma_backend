const { id } = require("zod/v4/locales");
const User=require("../schema/usersSchema.js");
const internalServerError = require("../utils/internalServerError.js");
const badRequestError=require("../utils/badRequestError.js");

    async function  findUser(pararameter)
    {
        try{
        const response= await User.findOne({...pararameter});
            return response; 
}catch(error){
       console.log(error);
       
    throw new internalServerError();   
       
    }

}
async  function createUser(userDetails)
{
try{
    const response =await User.create(userDetails);
    return response;                                                                                        
}catch(error){
console.log(error);
if(error.name==='ValidationError'){
    let invalidParams=Object.keys(error.errors).map(params=>{
     return `${error.errors[params].message} `        
    })
    throw new badRequestError(invalidParams);
}
throw new internalServerError();
}
}
async function updateUser(id,updateuser)


{
    try{
        const response=await User.findByIdAndUpdate(id,{$set:updateuser},{new:true,runValidators:true});
        return response;
    }catch(error)
    {
        console.log(error);
        if(error.name==='ValidationError'){
    let invalidParams=Object.keys(error.errors).map(params=>{
     return `${error.errors[params].message}`        
    })
    throw new badRequestError(invalidParams);
}
throw new internalServerError();

    }

}


module.exports={
    findUser,createUser,updateUser
};
