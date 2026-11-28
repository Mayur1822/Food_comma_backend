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
module.exports={createOrder};