const {createProduct:createProductRepository,updateProductById:updateProductByIdRepository,
    findProductById:findProductByIdRepository,
deleteProductById:deleteProductByIdRepository,findAllProduct:findAllProductRepository}=require("../repository/productRepository.js");
const {cloudinaryUploader}=require("../middlewares/cloudinaryUploaderMiddleware.js")
const resourceNotFoundError =require("../utils/resourceNotFoundError");
async function createProduct(productDetails,imageFile){
    if(imageFile){
       var result=cloudinaryUploader(imageFile);
               const product= await createProductRepository({
        productName:productDetails.productName,
        description:productDetails.description,
        price:productDetails.price,
        
        productImage:null
    
        })
    

      result.then(async(result)=>{
            const productUpdate=await updateProductByIdRepository(product._id,{productImage:result.secure_url,imageStatus:'SUCCESSFULL'})
           return productUpdate;
        }).catch(async(error)=>{
            try{
                
              const productUpdate=await updateProductByIdRepository(product._id,{imageStatus:"FAILED"});
            return productUpdate;
            }
            catch(error){
                console.log("inner catch block error",error);
            }
            console.log(error);
        })
          return product;
       
        

    }
        else
        {

            const product= await createProductRepository({
        productName:productDetails.productName,
        description:productDetails.description,
        price:productDetails.price,
        productImage:null,
        imageStatus:"NOT_GIVEN"
    
        })
            return product;
        }

        

}
async function findProductById(productId){
const product=await findProductByIdRepository(productId)
if(!product){
    throw new resourceNotFoundError('Product');
}
return product;
}

async function deleteProductById(productId)
{
    const product=await deleteProductByIdRepository(productId);
        if(!product){
            throw new resourceNotFoundError('Product');           
            
        }
        return product;
    
}
async function updateProductById(productId,productDetails,imageFile){
    if(imageFile){
        var result=cloudinaryUploader(imageFile);
       const product= await updateProductByIdRepository(productId,{  
        productName:productDetails.productName,
        description:productDetails.description,
        price:productDetails.price,
        productImage:null
    
        })
          if(!product){
        throw new resourceNotFoundError('Product');
    }    

                result.then(async(result)=>{
            const productUpdate=await updateProductByIdRepository(productId,{productImage:result.secure_url,imageStatus:'SUCCESSFULL'})
           return productUpdate;
        }).catch(async(error)=>{
            try{
                
              const productUpdate=await updateProductByIdRepository(product._id,{imageStatus:"FAILED"});
            return productUpdate;
            }
            catch(error){
                console.log("inner catch block error",error);
            }
            console.log(error);
        })
        return product; 
    }
    else{

        const product= await updateProductByIdRepository(productId,{
        productName:productDetails.productName,
        description:productDetails.description,
        price:productDetails.price,
        productImage:null,
        imageStatus:"NOT_GIVEN"
    
      })
      if(!product){
        throw new resourceNotFoundError('Product');
    }
            return product;
    }
    
}
async function findAllProduct(){
    const product=await findAllProductRepository();
    if(!product){
        throw resourceNotFoundError('Product');
    }
    return product;

}
module.exports={
    createProduct,
    findProductById,
    deleteProductById,
    updateProductById,
    findAllProduct    
}
