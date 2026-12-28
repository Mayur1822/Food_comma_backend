const express=require("express");
const cors =require("cors");
const {verifyPayment}=require("./controller/orderController.js")
const path=require("path")
const cookieParser=require("cookie-parser")
const morgan =require("morgan");
const productRouter=require("./routes/productRoute.js")
const usersRouter=require("./routes/usersRoute.js");
const authRouter=require("./routes/authRoute.js");
const cartsRouter=require("./routes/cartsRouter.js");
const {PORT}=require("./config/serverConfig.js");
const connectDb=require("./config/dbConfig.js");
const orderRouter=require("./routes/orderRoute.js");
const app=express();
app.use(morgan("combined"));
app.use("/",cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(cookieParser());
app.post("/orders/verifypayments",express.raw({type:"application/json"}),verifyPayment);
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname)));
app.use("/users",usersRouter);
app.use("/carts",cartsRouter);
app.use("/auth",authRouter);
app.use("/orders",orderRouter);
app.use("/products",productRouter);
app.get("/",(req,res)=>{
    return res.status(200).json({
    success:true,
    message:"Welcome to Food Comma Backend API",
    healthCheck:"/ping",
    documentation:"https://github.com/Mayur1822/Food_comma_backend"
    
           
    })
})
app.get("/ping",(req,res)=>{
    
    return res.status(200).json({
        message:"welcome to ping route"
    });
});


app.all("/*splat",(req,res)=>{
    return res.status(404).json({
        message:"404 not found"
    })
});
app.use((err,req,res,next)=>{
    if(err instanceof SyntaxError && "body" in err)
      {
        return res.status(400).json({
        success:false,
        message:"please send data in valid form",
        data:{}
    })
      }
    return res.status(500).json({
        success:false,
        message:"internal server error",
        data:{}
    })
})
app.listen(PORT,()=>{

    connectDb();
});
    