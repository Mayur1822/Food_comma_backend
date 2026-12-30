``
const {clearCartByUser:clearCartByUserRepository,getCartByUserId:getCartByUserRepository}=require("../repository/cartRepository.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
const badRequestError=require("../utils/badRequestError.js")
const AppError=require("../utils/AppError.js")
const {findProductById:findProductByIdRepository}=require("../repository/productRepository.js");
const mongoose = require("mongoose");
       
function findItemsInCart(cart,productId){
  
let index=cart.items.findIndex(item=>{
    return item.product._id ==productId   
    })
    return index;    
}
async function getCartByUser(userId){
    const cart=await getCartByUserRepository(userId);
    if(!cart){
        throw new resourceNotFoundError('Cart')
    }
    return cart;
}
async function modifyCart(userId,productId,shouldAdd){
    if(!(shouldAdd==='add'||shouldAdd==='remove')||!mongoose.isValidObjectId(productId)){
        throw new badRequestError(["send valid productId and operation"]);
    }
    const cart=await getCartByUserRepository(userId);
    if(!cart){
        throw new resourceNotFoundError('Cart');
    }
    const product=await findProductByIdRepository(productId);
    if(!product){
      throw new resourceNotFoundError('Product');
      
    }
    if(!product.inStock || product.quantity<=0){
      throw new badRequestError(["Product is out of stock"]);
    }
    const quantityValue=shouldAdd==="add"?1:-1;
    let index=findItemsInCart(cart,productId);
            
    if(shouldAdd==="add") 
         {
                          
            if(index!=-1)
                {
               if(product.quantity>cart.items[index].quantity){
                   cart.items[index].quantity+=quantityValue;
               }

                         
                  
                else{
                     
                  throw new badRequestError(["Product is out of stock"]);
                 }
                
                      
                             
                       }
            else{
                 
           
                cart.items.push({product:product});                 
            }  
            await cart.save()
           return cart;
           
             }
    else{

        if(index!=-1){
            
        if(cart.items[index].quantity>1){
            
            cart.items[index].quantity+=quantityValue
           
        }
        else{
             
            cart.items=cart.items.filter(item=>item.product._id!=productId);
        }
        }
        else{ 
            
           

              throw new badRequestError(["Product is not found for removal"]);
          }
         await cart.save()
          return cart;

    }
        }
        async function clearCartByUser(userId){
          
             const cart=await clearCartByUserRepository(userId)
              if(!cart){
              throw new resourceNotFoundError("Cart");  
              }
    
            return cart;
        }
        
     

module.exports={getCartByUser,modifyCart,clearCartByUser};
