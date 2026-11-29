const express =require("express");
const{createOrder,getAllOrderOfUser,getOrder,
    updateOrderStaus,cancelOrder
}=require("../controller/orderController.js");
const router=express.Router();
const {isloggedin,isAdmin}=require("../validator/authValidator.js")
router.post("/",isloggedin,createOrder);
router.get("/",isloggedin,getAllOrderOfUser);
router.get("/:orderId",isloggedin,getOrder);
router.put("/:orderId/cancel",isloggedin,cancelOrder);
router.put("/:orderId/status",isloggedin,isAdmin,updateOrderStaus);
module.exports=router;