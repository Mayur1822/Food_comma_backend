const Order=require("../schema/ordersSchema.js");
const badRequestError =require("../utils/badRequestError.js")
const internalServerError=require("../utils/internalServerError.js")
async function createOrder(orderDetails){
    try{
        const order=await Order.create({...orderDetails});
       return order;
    }catch(error){
        console.log(error);
        
        if (error.name==='ValidationError'){
            const invalidParams=Object.keys(error.errors).map(params=>error.errors[params].message);
            throw new badRequestError(invalidParams);

        }
        throw new internalServerError();
     
    }
     
    
}
async function getOrderByUserId(userId){
    try{
       const order=await Order.find({user:userId})
       console.log(order);
       
       return order;
    }catch(error){
     console.log(error);
     throw new internalServerError();
    }
}
async function getOrderById(orderId,userId){
    try{
       const order=await Order.findOne({_id:orderId,user:userId}).populate('items.product');
       return order;
    }catch(error){
     console.log(error);
     throw new internalServerError();
    }
}
async function updateOrderStaus(orderId,status){
try{
    const order =await Order.findByIdAndUpdate(orderId,{status:status},{new:true,runValidators:true}).populate('items.product');
     return order;
} catch(error){
  console.log(error);
     throw new internalServerError();
    
}   
}
async function updateOrder(filter,update){
    try{
        const order=await Order.findOneAndUpdate({...filter},{...update},{new:true}).populate("items.product");
        return order;

    }catch(error){
        console.log(error);
         throw new internalServerError();    
    }

}
async function findOrderUsingReferenceId(referenceId){
    try{
        const order=await Order.findOne({referenceId:referenceId});
        return order;
    }catch(error){
        console.log(error);
       throw new internalServerError(); 
    }
}

module.exports={createOrder,getOrderByUserId,getOrderById,updateOrderStaus,updateOrder,findOrderUsingReferenceId};