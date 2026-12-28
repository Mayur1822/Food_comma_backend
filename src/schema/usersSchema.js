
const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const usersSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:[true,"firstName must be provided"],
        minlength:[5,"first Name must have atleast 5 character"],
        maxlength:[20,"first Name must have less than or equals to  20 character"],
        lowercase:true,
        trim:true
    },
    lastName:{
        type :String,
        required:[true,"lastName must be provided"],
        minlength:[5, "last Name must have atleast 5 character"],
        maxlength:[20,"last Name must have less than or equals to  20 character"],
        lowercase:true,
        trim:true,

    },
    mobileNumber:{
    type:String,
    required:[true,"mobile number must be provided"],
    match:[/^(\d{10})$/,"all character must be number in mobileNumber and must have 10 character"],
    },
    email:{
        type:String,
        required:[true,"email must be provided"],
        unique:[true,"email is already in use"],
        lowercase:true,
        trim:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"please fill the valid email"]
    },
    password:{
        type:String,
        required:[true,"password must be provided"],
        minlength:[8,"password must have atleast 8 or more character"],
         
    },
    refreshToken:{
        type:String,
        default:null,
        required:false
    },
    resetPasswordToken:{
        type:String,
        default:null
    },
    resetPasswordTokenExpiry:{
        type:Date,
        default:null
    },
    role:{
        type :String,
        enum:['USER','ADMIN'],
        default:"USER"
    },
    address:{
        type:String,
        required:[true,"adress must be provided"],
        minlength:[10,"address should atleast be 10 character long"]
    }
},{timestamps:true});
usersSchema.pre('save',async function(){
    if(!this.isModified('password')){
        return;
    }
    const hashedPassword= await bcrypt.hash(this.password,10);
    this.password=hashedPassword;
});
usersSchema.set("toJSON",{
    transform:(doc,ret)=>{
        delete ret.password;
        delete ret.refreshToken;
        delete ret.resetPasswordToken;
        delete ret.resetPasswordTokenExpiry;
        return ret;
    }
});

const User= mongoose.model("User",usersSchema);
module.exports=User;

