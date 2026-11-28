const express =require("express");
const{createOrder}=require("../controller/orderController.js");
const router=express.Router();
const {isloggedin}=require("../validator/authValidator.js")
router.post("/",isloggedin,createOrder);
module.exports=router;