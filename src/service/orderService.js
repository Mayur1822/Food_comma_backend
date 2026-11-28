const {createOrder:createOrderService}=require("../repository/orderRepository.js");
const {getCartByUserId:getCartByUserRepository}=require("../repository/cartRepository.js");
const {findUser}=require("../repository/usersRepository.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
const badRequestError = require("../utils/badRequestError.js");
const internalServerError = require("../utils/internalServerError.js");
const {clearCartByUser:clearCartByUserRepository}=require("../repository/cartRepository.js")
async function createOrder(userId,paymentMethod){
    const cart=await getCartByUserRepository(userId);
    if(!cart){
      throw new resourceNotFoundError('Cart');
    }
    const user=await findUser({_id:cart.user});
    if(cart.items.length===0){
        throw new  badRequestError(["add product to cart to place order"]);

    }
    const orderObject={};
    orderObject.user=cart.user;
    orderObject.items=cart.items.map(cartItem=>{
        return {product:cartItem.product._id,
            quantity:cartItem.quantity};
    });
    orderObject.totalPrice=0;
    cart.items.forEach(cartItem=>{
        orderObject.totalPrice+=cartItem.product.price*cartItem.quantity
    });
    orderObject.status="ORDERED";
    orderObject.address=user.address;
    orderObject.paymentMethod=paymentMethod;
    const order= await createOrderService(orderObject);
    if(!order){
        throw new internalServerError();
    }
    await clearCartByUserRepository(userId);
return order;


}
module.exports={createOrder};