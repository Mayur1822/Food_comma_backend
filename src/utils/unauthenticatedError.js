const AppError=require("../utils/AppError.js");
class unauthenticatedError extends AppError{
    constructor(message){
        super(message,401);
    }
}
module.exports=unauthenticatedError;