const Product=require("../schema/productSchema.js");
const internalServerError=require("../utils/internalServerError.js");
const badRequestError=require("../utils/badRequestError.js")
const invalidIdError=require("../utils/invalidIdError.js")
const mongoose =require("mongoose");

async function createProduct(productDetails)
{
    try{
        const product =await Product.create({...productDetails})
         
        return product;
    }catch(error){
       console.log(error);


       if(error.name==='ValidationError'){
            const invalidParamsMessage=Object.keys(error.errors).map(property=>{
             return error.errors[property].message
            })
            throw new badRequestError(invalidParamsMessage);
        }
                throw new internalServerError();
                      
    }
}
async function updateProductById(productId,productDetails){
    try{
        const product=await Product.findByIdAndUpdate(productId,{$set:productDetails},{new:true,runValidators:true})
    return product;
    }catch(error){
        console.log( "Error Name :",error.name,"\nError Message",error.message,"\n Error Stack",error.stack);
        console.log(Object.entries(error))
        if(!mongoose.isValidObjectId(productId))
        {
          throw new invalidIdError();
        }

        else if(!productDetails)
        { 
            throw new badRequestError(["Parameter not provided for update"]);
        }
        else if(error.name==="ValidationError")
        {
        const invalidParams =Object.keys(error.errors).map(property=>{
              return error.errors[property].message 
            })
            throw new badRequestError(invalidParams);
        }
        throw new internalServerError();
    }
}
async function findProductById(productId){
try{
    
    const product=await Product.findById(productId);
    
    return product;
}catch(error){
    console.log(error)
    if(!mongoose.isValidObjectId(productId))
       {
        throw new invalidIdError();
       }    
     throw new internalServerError();

    
}0
}
async function deleteProductById(productId){
    try{
         
        const product=await Product.findByIdAndDelete(productId);
        console.log(product);
        return product;
            
    }catch(error){
        console.log(error);
        if(!mongoose.isValidObjectId(productId)){
            throw new invalidIdError();
        }
        throw new internalServerError();
    }
}

async function findAllProduct(){
    try{
     const product=await Product.find();
     return product;
    }catch(error){
    console.log(error);

    throw new internalServerError();
    }
}
module.exports={
createProduct,
updateProductById,
findProductById,
deleteProductById,
findAllProduct
};