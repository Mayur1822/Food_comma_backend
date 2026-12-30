const {createOrder:createOrderService,getAllOrderOfUser:getAllOrderOfUserService,
    getOrder:getOrderService,updateOrderStaus:updateOrderStausService,
    verifyPayment:verifyPaymentService,
    cancelOrder:cancelOrderService
}=require("../service/orderService.js");
const{successResponse,errorResponse}=require("../utils/responses.js");
async function createOrder(req,res){
 try{
    const order=await createOrderService(req.user.id,req.body?.paymentMethod);
     return successResponse(res,201,"order placed successfully",order);
 }catch(error){
    return errorResponse(res,error)
 }    
}

async function getAllOrderOfUser(req,res) {
try{
    const order=await getAllOrderOfUserService(req.user.id);
     return successResponse(res,200,"all order fetched successfully",order);
 }catch(error){
    return errorResponse(res,error)
 }   
}
async function getOrder(req,res) {
try{
    const order=await getOrderService(req.params.orderId,req.user.id)
     return successResponse(res,200,"order fetched successfully",order);
 }catch(error){
    return errorResponse(res,error)
 }   
}
async function updateOrderStaus(req,res) {
try{
    const order=await updateOrderStausService(req.params.orderId,req.body.status)
     return successResponse(res,200,"order updated successfully",order);
 }catch(error){
    return errorResponse(res,error)
 }
}
async function cancelOrder(req,res) {
try{
    const order=await cancelOrderService(req.params.orderId,req.user.id)
     return successResponse(res,200,"order cancelled successfully",order);
 }catch(error){
    return errorResponse(res,error)
 }
   
}
async function verifyPayment(req,res){
    try{
        
        const order=await verifyPaymentService(req.body,req.headers['x-razorpay-signature'],req.headers['x-razorpay-event-id']);
        return successResponse(res,200,"payment verified successfully",order||{});
    }
    catch(error){
        errorResponse(res,error);
    }
}
module.exports={createOrder,getAllOrderOfUser,getOrder,updateOrderStaus,cancelOrder,verifyPayment};
