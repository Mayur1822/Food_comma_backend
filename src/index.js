const express=require("express");
const cookieParser=require("cookie-parser")
const morgan =require("morgan");
const uploads=require("./config/multerConfig.js")
const productRouter=require("./routes/productRoute.js")
const usersRouter=require("./routes/usersRoute.js");
const authRouter=require("./routes/authRoute.js");
const cartsRouter=require("./routes/cartsRouter.js");
const {PORT}=require("./config/serverConfig.js");
const connectDb=require("./config/dbConfig.js");
const{isloggedin}=require("./validator/authValidator.js");
const orderRouter=require("./routes/orderRoute.js");
const app=express();
app.use(morgan("combined"));
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use("/users",usersRouter);
app.use("/carts",cartsRouter);
app.use("/auth",authRouter);
app.use("/orders",orderRouter);
app.use("/products",productRouter)
app.get("/ping",isloggedin,(req,res)=>{
    console.log(req.cookies);
    
    return res.status(200).json({
        message:"welcome to ping route"
    });
});
app.post("/photos",uploads.single("img1"),(req,res)=>{
    console.log(req.file.path);
    return res.status(200).json({
        message:"file uploaded success fully"
    });
    
})


app.all("/*splat",(req,res)=>{
    return res.status(404).json({
        message:"404 not found"
    })
});
app.listen(PORT,()=>{

      connectDb();
});
    