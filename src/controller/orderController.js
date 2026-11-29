const {createOrder:createOrderService,getAllOrderOfUser:getAllOrderOfUserService,
    getOrder:getOrderService,updateOrderStaus:updateOrderStausService
}=require("../service/orderService.js");
const AppError=require("../utils/AppError.js");
async function createOrder(req,res){
 try{
    const order=await createOrderService(req.user.id,req.body.paymentMethod)
     return res.status(201).json({
        success:true,
        message:"order placed successfully",
        data:order,
        error:{}
     });
 }catch(error){
console.log("Error Name : ",error.name);
    console.log("Error Message : ",error.message);
    console.log("Error Stack : ",error.stack);
    console.log("Whole Error",error);
    if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
    return res.status(500).json({
        success:false,
        message: "internal server error ",
        data:{},
        error:error

    })    

 }    
}

async function getAllOrderOfUser(req,res) {
 try{
    const order=await getAllOrderOfUserService(req.user.id)
     return res.status(201).json({
        success:true,
        message:"all order fetched successfully",
        data:order,
        error:{}
     });
 }catch(error){
console.log("Error Name : ",error.name);
    console.log("Error Message : ",error.message);
    console.log("Error Stack : ",error.stack);
    console.log("Whole Error",error);
    if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
    return res.status(500).json({
        success:false,
        message: "internal server error ",
        data:{},
        error:error

    })    

 }    
   
}
async function getOrder(req,res) {
 try{
    const order=await getOrderService(req.params.orderId)
     return res.status(201).json({
        success:true,
        message:"order fetched successfully",
        data:order,
        error:{}
     });
 }catch(error){
console.log("Error Name : ",error.name);
    console.log("Error Message : ",error.message);
    console.log("Error Stack : ",error.stack);
    console.log("Whole Error",error);
    if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
    return res.status(500).json({
        success:false,
        message: "internal server error ",
        data:{},
        error:error

    })    

 }    
   
}
async function updateOrderStaus(req,res) {
 try{
    const order=await updateOrderStausService(req.params.orderId,req.body.status);
     return res.status(201).json({
        success:true,
        message:"order updated successfully",
        data:order,
        error:{}
     });
 }catch(error){
console.log("Error Name : ",error.name);
    console.log("Error Message : ",error.message);
    console.log("Error Stack : ",error.stack);
    console.log("Whole Error",error);
    if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
    return res.status(500).json({
        success:false,
        message: "internal server error ",
        data:{},
        error:error

    })    

 }    
   
}
async function cancelOrder(req,res) {
 try{
    const order=await updateOrderStausService(req.params.orderId,'CANCELED');
     return res.status(201).json({
        success:true,
        message:"order cancelled successfully",
        data:order,
        error:{}
     });
 }catch(error){
console.log("Error Name : ",error.name);
    console.log("Error Message : ",error.message);
    console.log("Error Stack : ",error.stack);
    console.log("Whole Error",error);
    if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
    return res.status(500).json({
        success:false,
        message: "internal server error ",
        data:{},
        error:error

    })    

 }    
   
}

module.exports={createOrder,getAllOrderOfUser,getOrder,updateOrderStaus,cancelOrder};
