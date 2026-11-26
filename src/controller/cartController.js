const {getCartByUser:getCartByUserService,addProductToCart:addProductToCartService}=require("../service/cartService.js");
const AppError=require("../utils/AppError.js");
async function getCartByUser(req,res){
    try{
      const response=await getCartByUserService(req.user.id);
      return res.status(200).json({
        success:true,
        message:"cart fetched successfully",
        data:response,
        error:{}
      })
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
async function addProductToCart(req,res){
    try{
        const cart=await addProductToCartService(req.user.id,req.params.productId);
        return res.status(200).json({
            success:true,
            message:"Product added to cart successfully",
            data:cart,
            error:{}
        })
    }catch(error){
        console.log("Error:Name : ",error.name);
        console.log("Error Message : ",error.message);
        console.log("Error Stack : ",error.stack);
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
            message:"internal server error",
            data:{},
            error:error
        })
    }

}
module.exports={getCartByUser,addProductToCart};