const {createOrder:createOrderRepository,getOrderByUserId:getAllOrderOfUserRepository,
getOrderById:getOrderRepository,updateOrderStaus:updateOrderStausRepository,
updateOrder:updateOrderRepository
,findOrderUsingReferenceId}=require("../repository/orderRepository.js");
const crypto=require("crypto");
const axios=require("axios");
const {RAZOR_API_KEY,RAZOR_API_SECRET}=require("../config/serverConfig.js");
const {getCartByUserId:getCartByUserRepository}=require("../repository/cartRepository.js");
const {findUser}=require("../repository/usersRepository.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
const badRequestError = require("../utils/badRequestError.js");
const internalServerError = require("../utils/internalServerError.js");
const {clearCartByUser:clearCartByUserRepository}=require("../repository/cartRepository.js")
const {updateProductById}=require("../repository/productRepository.js")
const razorpay=require("../config/razorpayConfig.js");
const {RAZOR_WEBHOOK_SECRET}=require("../config/serverConfig.js")
const{sendEmail}=require("../utils/sendEmail.js")
const {findUser:findUserRepository}=require("../repository/usersRepository.js")
async function createOrder(userId,paymentMethod){
      if(!paymentMethod||!(paymentMethod==='CASH'||paymentMethod==="ONLINE")){
        throw new badRequestError(["paymentMethod must be provided and it must have value either 'CASH'or 'ONLINE'"]);
      }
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
    orderObject.referenceId=Date.now().toString();
    orderObject.paymentMethod=paymentMethod;
    if(paymentMethod==='ONLINE'){
        const paymentLink=  await razorpay.paymentLink.create({
        amount:orderObject.totalPrice*100,
        currency:'INR',
        description:"for pizza order payment",
        reference_id:orderObject.referenceId,
        customer:{
            name:user.firstName+" "+user.lastName,
            email:user.email,
            contact:user.mobileNumber
        },
        notify:{
            email:true,
            sms:true
        }
    })
    
    const order= await createOrderRepository(orderObject);
    if(!order){
        throw new internalServerError();
    }

    order.razorpayPaymentLinkId=paymentLink.id
   await order.save();
   await clearCartByUserRepository(userId);
    return order;
    }
    else{
        orderObject.razorPayEventStatus=null;
        orderObject.referenceId=null;
        orderObject.razorpayPaymentStatus=null;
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
    }
     return order;
}

async function verifyPayment(webhookBody,webhookSignature,eventId){
const expectedSignature=crypto.createHmac('sha256',RAZOR_WEBHOOK_SECRET)
                         .update(webhookBody)
                         .digest("hex");
 
                         
                         
if(expectedSignature===webhookSignature){

    const webhook=JSON.parse(webhookBody.toString("utf-8"));
    const event=await findOrderUsingReferenceId(webhook.payload.payment_link.entity.reference_id)
    if(event.razorpayEventId!==eventId || event.razorPayEventStatus!=='PROCESSED')
        {  
    const order= await updateOrderRepository({referenceId:webhook.payload.payment_link.entity.reference_id},
    {
        razorpayPaymentId:webhook.payload.payment.entity.id,
        razorpayPaymentStatus:"CAPTURED",        
        razorpayEventType:webhook.event,
        razorpayEventId:eventId,
        razorPayEventStatus:'PROCESSED'
    });
          const productInUpdate= order.items.map(async(orderItem)=>{
   try{
        const remaningQuantity=orderItem.product.quantity-orderItem.quantity;
       if(remaningQuantity<=0){
      return await updateProductById(orderItem.product._id,{quantity:0,inStock:false});
  
       }
       else{
       
   return await updateProductById(orderItem.product._id,{quantity:remaningQuantity});
       }

   }catch(error){
    console.log(error);
    throw new internalServerError();
   }     
       })
       console.log(productInUpdate)
             await Promise.all(productInUpdate);
 

   await sendEmail(webhook.payload.payment_link.entity.customer.email,
    "Payment Paid",
    "<p>your payment has been successfully paid</p>"
) 
   return order;

}
else{
    console.log(webhook.event);
    
    return;
}  
}
else{
    throw new badRequestError(['signature is invalid']);
}
                               
}
async function cancelOrder(orderId,userId){
    const order=await getOrderRepository(orderId,userId)
    if(!order){
        throw resourceNotFoundError('Order')
    }
if(order.status===`CANCELED`){
    throw new badRequestError(["order is alredy canceled"]);
}    
if(order.paymentMethod==='ONLINE'&& order.razorpayPaymentStatus==='CAPTURED'){
     
    const user =await findUserRepository({_id:userId})
    await sendEmail(user.email,
        "Refund Info",
        "<p>Refund will be processed in upcoming 5 to 7 bussiness days</p>"
    );
}
  order.status='CANCELED'
  await order.save(); 

if(order.razorpayPaymentStatus==='CAPTURED'||order.paymentMethod==="CASH")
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

module.exports={createOrder,getAllOrderOfUser,getOrder,updateOrderStaus,verifyPayment,cancelOrder};
