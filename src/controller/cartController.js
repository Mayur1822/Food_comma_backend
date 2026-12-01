const {getCartByUser:getCartByUserService,modifyCart:modifyCartService,clearCartByUser:clearCartByUserService}=require("../service/cartService.js");
const {successResponse,errorResponse}=require("../utils/responses.js");
async function getCartByUser(req,res){
    try{
      const cart=await getCartByUserService(req.user.id);
      return successResponse(res,200,"cart fetched successfully",cart);
}catch(error){
    errorResponse(res,error)    
}
}
async function modifyCart(req,res){
    try{
        const cart=await modifyCartService(req.user.id,req.params.productId,req.params.operation==='add');
        
return successResponse(res,200,"cart modified successfully",cart);
}catch(error){
    errorResponse(res,error)    
}
}
async function clearCartByUser(req,res){
    try{
      const cart=await clearCartByUserService(req.user.id);
      return successResponse(res,200,"cart cleared successfully",cart);
}catch(error){
    errorResponse(res,error)    
}
}
module.exports={getCartByUser,modifyCart,clearCartByUser};