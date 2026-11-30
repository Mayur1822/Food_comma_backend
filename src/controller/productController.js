
const{createProduct:createProductService,
   findProductById:findProductByIdService,
   updateProductById:updateProductByIdService,
   deleteProductById:deleteProductByIdService,
   findAllProduct:findAllProductService
}=require("../service/productService.js");
const{successResponse,errorResponse}=require("../utils/responses.js");

async function createProduct(req,res){
    try{
      
       const product=await createProductService(req.body,req.file?.buffer);
       return successResponse(res,201,"Product created successfully",product)
            
    }catch(error){
     
     return errorResponse(res,error)
    }
}
async function findProductById(req,res){
   try{
      
       const product=await findProductByIdService(req.params.productId);
       return successResponse(res,200,"Product found successfully",product)
            
    }catch(error){
     
     return errorResponse(res,error)
    }
   }
async function  updateProductById(req,res){
   try{
      
       const product=await updateProductByIdService(req.params.productId,req.body,req.file?.buffer);

       return successResponse(res,200,"Product updated successfully",product);
            
    }catch(error){
     
     return errorResponse(res,error)
    }
}
async function deleteProductById(req,res){
try{
      
       const product=await deleteProductByIdService(req.params.productId);
       return successResponse(res,200,"Product deleted successfully",product)
            
    }catch(error){
     
     return errorResponse(res,error)
    }
   }
async function findAllProduct(req,res){
try{
      
       const product=await findAllProductService();
       return successResponse(res,200," all product found successfully",product)
            
    }catch(error){
     
     return errorResponse(res,error)
    }}

module.exports={
createProduct,
findProductById,
updateProductById,
deleteProductById,
findAllProduct
}