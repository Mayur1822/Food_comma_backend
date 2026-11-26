const express =require("express")
const {isloggedin}  =require("../validator/authValidator.js")
const router=express.Router();
const {getCartByUser,addProductToCart}=require("../controller/cartController.js");
router.get("/",isloggedin,getCartByUser);
router.post("/add/:productId",isloggedin,addProductToCart);
module.exports=router;
