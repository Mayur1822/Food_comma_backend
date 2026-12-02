const mongoose =require("mongoose");
const productSchema=new mongoose.Schema({
    productName:{
        type:String,
        required:[true,"ProductName is required"],
        minLength:[5,"ProductName atleast have 5 character"],
        trim:true,
        
    },
    description:{
        type:String,
        minLength:[5,"description atleast have 5 character"]
    },
    productImage:{
        type:String,
        default:null
    },
    imageStatus:{
        type:String,
        enum:['SUCCESSFULL','FAILED','IN_PROCESSING','NOT_GIVEN'],
        default:'IN_PROCESSING'
    },
    
    price:{
        type:Number,
        required:[true,"Price must be provided"]
    },
    category:{
        type:String,
        enum:["veg","non veg","drinks","sides"],
        default:"veg"
    },

    inStock:{
        type:Boolean,
        required:[true,"InStock must be provided"],
        default:true
    },
    quantity:{
        type:Number,
        required:true,
        default:10
    }


},{timeStamps:true});
const Product=mongoose.model("Product",productSchema);
module.exports=Product;
