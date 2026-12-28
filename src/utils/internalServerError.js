const AppError=require("./AppError.js");
class internalServerError extends AppError{
    constructor(){
      super("something went wrong try again later",500);
    }
}
module.exports=internalServerError;