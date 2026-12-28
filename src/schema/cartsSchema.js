const mongoose =require("mongoose");
const cartsSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"userId must be provided"],
        ref:"User"
    },
    items:[
        {
        product: {
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:"Product"

            },
            quantity:{
                type:Number,
                required:true,
                default:1
            }
        }
    ]

},{timestamps:true})
const Cart=mongoose.model("Cart",cartsSchema);
module.exports=Cart;        