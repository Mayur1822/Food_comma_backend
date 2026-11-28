const AppError=require("./AppError");
class BadRequestError extends AppError{
    constructor(invalidParams){
       let invalidParamsStr="";
       invalidParams.forEach(params=>invalidParamsStr+=`${params}, 
        `);

       super(`${invalidParamsStr}`,400);
    }
    

}
module.exports=BadRequestError;
