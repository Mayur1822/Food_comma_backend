const mongoose=require("mongoose");
const Cart=require("../schema/cartsSchema");
const badRequestError=require("../utils/badRequestError.js");
const invalidIdError=require("../utils/invalidIdError.js");
const internalServerError=require("../utils/internalServerError.js")
async function createCart(userId){
    try{
     const response=await Cart.create({user:userId}) 
    }catch(error){
     console.log(error);
     if(error.name==='ValidationError'){
        const invalidParams=Object.keys(error.errors).map(parameter=>'${error.errors[property].message} ');
        throw new badRequestError(invalidParams);

     }
     throw new internalServerError();
    }
}
async function getCartByUserId(id){
    try{
         const response=await Cart.findOne({user:id}) ;
         await response.populate('items.product');
         return response;
    }catch(error){
      console.log(error)
      if(!mongoose.Schema.Types.ObjectId)
      {
        throw new invalidIdError();

      }
      throw new internalServerError();
    }
}

module.exports={createCart,getCartByUserId};