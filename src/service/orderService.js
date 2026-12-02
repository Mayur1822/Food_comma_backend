const {createOrder:createOrderRepository,getOrderByUserId:getAllOrderOfUserRepository,
getOrderById:getOrderRepository,updateOrderStaus:updateOrderStausRepository
}=require("../repository/orderRepository.js");
const {getCartByUserId:getCartByUserRepository}=require("../repository/cartRepository.js");
const {findUser}=require("../repository/usersRepository.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
const badRequestError = require("../utils/badRequestError.js");
const internalServerError = require("../utils/internalServerError.js");
const {clearCartByUser:clearCartByUserRepository}=require("../repository/cartRepository.js")
const {updateProductById}=require("../repository/productRepository.js")
async function createOrder(userId,paymentMethod){

    const cart=await getCartByUserRepository(userId);
    if(!cart){
      throw new resourceNotFoundError('Cart');
    }
    const user=await findUser({_id:cart.user});
    if(cart.items.length===0){
        throw new  badRequestError(["add product to cart to place order"]);

    }
    cart.items.forEach(cartItem=>{
        if(cartItem.product.quantity<cartItem.quantity){
            throw new badRequestError(["product is out of stock"]);
        }
    })
    const orderObject={};
    orderObject.user=cart.user;
    orderObject.items=cart.items.map(cartItem=>{
        return {product:cartItem.product._id,
            quantity:cartItem.quantity};
    });
    orderObject.totalPrice=0;
    cart.items.forEach(cartItem=>{
        orderObject.totalPrice+=cartItem.product.price*cartItem.quantity
    });
    orderObject.status="ORDERED";
    orderObject.address=user.address;
    orderObject.paymentMethod=paymentMethod;
    const order= await createOrderRepository(orderObject);
    if(!order){
        throw new internalServerError();
    }
   const productInUpdate= cart.items.map(async(cartItem)=>{
   try{
        const remaningQuantity=cartItem.product.quantity-cartItem.quantity;
       if(remaningQuantity<=0){
      return await updateProductById(cartItem.product._id,{quantity:0,inStock:false});
  
       }
       else{
       
   return await updateProductById(cartItem.product._id,{quantity:remaningQuantity});
       }

   }catch(error){
    console.log(error);
    throw new internalServerError();
   }     
       })
       console.log(productInUpdate)
    await Promise.all(productInUpdate);
    await clearCartByUserRepository(userId);
return order;


}
async function getAllOrderOfUser(userId){
    const order=await getAllOrderOfUserRepository(userId);
    if(!order){
        throw new resourceNotFoundError('Order');
    }
    return order;
    
}
async function getOrder(orderId,userId){
    const order=await getOrderRepository(orderId,userId);
    if(!order){
        throw new resourceNotFoundError('Order');
    }
    return order;
    
}
async function updateOrderStaus(orderId,status){
    const order=await updateOrderStausRepository(orderId,status);
    if(!order){
        throw new resourceNotFoundError('Order');

9    }
     if(status==='CANCELED')
     {
      const productInUpdate=order.items.map(async(orderItem)=>{
        try{
           
       const addedQuantity=orderItem.product.quantity+orderItem.quantity;
      return await updateProductById(orderItem.product._id,{quantity:addedQuantity,inStock:true});
      
        }catch(error){
          console.log(error);
          throw new internalServerError();
        }
    })
    await Promise.all(productInUpdate);
     }
    return order;
    
}


module.exports={createOrder,getAllOrderOfUser,getOrder,updateOrderStaus};
