const express =require("express")
const {isloggedin}  =require("../validator/authValidator.js")
const router=express.Router();
const {getCartByUser}=require("../controller/cartController.js");
router.get("/",isloggedin,getCartByUser);
module.exports=router;
