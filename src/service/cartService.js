const {getCartByUserId:getCartByUserRepository}=require("../repository/cartRepository.js");
const resourceNotFoundError=require("../utils/resourceNotFoundError.js");
async function getCartByUser(id){
    const response=await getCartByUserRepository(id);
    if(!response){
        throw new resourceNotFoundError('Cart')
    }
    return response;
}
module.exports={getCartByUser};
