const mongoose =require("mongoose");
const ordersSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    items:[
     { 
        product:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:"Product"
        },
        quantity:{
            type:Number,
            default:1
        }


        }
    ],
    totalPrice:{
        type:Number,
        required:true,

    },
     status:{
        type:String,
        enum:['ORDERED','CANCELED','ORDER_IN_PROCESSING','DELIVERED','ORDER_OUT_FOR_DELIVERY'],
        default:'ORDERED'
    },
    address:{
     type:String,
     minlength:[10,"Adress should be atleast 10 character long"]
    },
    razorpayOrderId:{
        type :String
    },
    razorpayPaymentId:{
   type:String
    },
    razorPayOrderStatus:{
        type:String,
        enum:["CREATED,ATTEMPTED","PAID"],
        default:"CREATED"
    }
},{timestamps:true});
const Order=mongoose.model('Order',ordersSchema);
module.exports=Order;
