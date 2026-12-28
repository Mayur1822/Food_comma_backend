const AppError=require("./AppError");
class badRequestError extends AppError{
    constructor(invalidParams){
       let invalidParamsStr="";
       invalidParams.forEach(params=>invalidParamsStr+=`${params} `);

       super(`${invalidParamsStr}`,400);
    }
    

}
module.exports=badRequestError;
