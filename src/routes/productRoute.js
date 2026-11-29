const express=require("express");
const {createProduct,findProductById,updateProductById,deleteProductById,findAllProduct}=require("../controller/productController.js")
const uploads=require("../config/multerConfig.js"); 
const {isloggedin,isAdmin}=require("../validator/authValidator.js");
const router=express.Router();
router.post("/",isloggedin,isAdmin,uploads.single('productImage'),createProduct)
router.get("/:id",findProductById);
router.put("/:id",updateProductById);
router.delete("/:id",deleteProductById);
router.get("/",findAllProduct);
module.exports=router;