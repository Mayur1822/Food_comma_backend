const express =require("express")
const {isloggedin}  =require("../validator/authValidator.js")
const router=express.Router();
const {getCartByUser,modifyCart,clearCartByUser}=require("../controller/cartController.js");
router.get("/",isloggedin,getCartByUser);
router.post("/:operation/:productId",isloggedin,modifyCart);
router.post ("/clearcart",isloggedin,clearCartByUser);
module.exports=router;
