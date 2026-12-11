const Razorpay=require("razorpay");
const {RAZOR_API_KEY,RAZOR_API_SECRET}=require("../config/serverConfig.js")
const razorpay=new Razorpay({
    key_id:RAZOR_API_KEY,
    key_secret:RAZOR_API_SECRET
});
module .exports=razorpay;
