const AppError=require("../utils/AppError.js");
class unauthorizedError extends AppError{
    constructor(){
        super("user not authorized for this action",401);
    }
}
module.exports=unauthorizedError;