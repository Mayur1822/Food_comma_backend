const mongoose=require("mongoose");
const Cart=require("../schema/cartsSchema");
const badRequestError=require("../utils/badRequestError.js");
const invalidIdError=require("../utils/invalidIdError.js");
const internalServerError=require("../utils/internalServerError.js")
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
async function createCart(userId){
    try{
     const cart=await Cart.create({user:userId}) 
    }catch(error){
     console.log(error);
     if(error.name==='ValidationError'){
        const invalidParams=Object.keys(error.errors).map(parameter=>'${error.errors[property].message} ');
        throw new badRequestError(invalidParams);

     }
     throw new internalServerError();
    }
}
async function getCartByUserId(userId){
    try{
          if(!mongoose.isValidObjectId(userId)){
            throw new internalServerError();
         
          }
         const cart=await Cart.findOne({user:userId}) ;
         if(!cart){
           throw new resourceNotFoundError('Cart');
         }
         await cart.populate('items.product');
         return cart;
    }catch(error){
      console.log(error)
      if(!mongoose.Schema.Types.ObjectId)
      {
        throw new invalidIdError();

      }
      throw new internalServerError();
    }
}
 async function clearCartByUser(userId){
             try{
               
             const cart=await getCartByUserId(userId)
              if(!cart){
              throw new resourceNotFoundError("Cart");  
              }
            cart.items=[];
            await cart.save();
            return cart;
             }catch(error){
               console.log(error);
               if(error.statusCode===404)
               {
                 throw new resourceNotFoundError("Cart");  
                
               }
               throw new internalServerError();
          
             }
        }
       

module.exports={createCart,getCartByUserId,clearCartByUser};