const {getCartByUserId:getCartByUserRepository}=require("../repository/cartRepository.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
const badRequestError=require("../utils/badRequestError.js")
const AppError=require("../utils/AppError.js")
const {findProductById:findProductByIdRepository}=require("../repository/productRepository.js")
async function getCartByUser(id){
    const response=await getCartByUserRepository(id);
    if(!response){
        throw new resourceNotFoundError('Cart')
    }
    return response;
}
async function addProductToCart(userId,productId){
    const cart=await getCartByUserRepository(userId);
    const product=await findProductByIdRepository(productId);
    if(!product){
      throw new badRequestError(["The Product is not Avalible"]);

    }
    if(!product.inStock && product.quantity<=0){
      throw new AppError("Product is out of stock",404);
    }
    let itemFound=false;
    cart.items.forEach(item=>{
        if(item.product.toString()===productId){
            item.quantity++;
            itemFound=true;
        }
    })
    if(!itemFound){
        cart.items.push({product:productId});
    }
    await cart.save()
    return cart;
}
module.exports={getCartByUser,addProductToCart};
