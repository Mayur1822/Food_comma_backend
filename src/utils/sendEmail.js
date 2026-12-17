const AppError=require("../utils/AppError.js")


const {BREVO_API_KEY,BREVO_USER,BREVO_URL}=require("../config/serverConfig.js");
async function sendEmail(to,subject,htmlContent){
  const response =await fetch(BREVO_URL,{
    method:"POST",
    headers:{
       "api-key":BREVO_API_KEY,
      "content-type":"application/json"
    },
    body:JSON.stringify({
      sender:{
        name:"Pizza_Food_Corner",
        email:BREVO_USER
      },
      to:[{email:to}],
      subject,
      htmlContent
    })
  });
 if(!response.ok){
  console.log(BREVO_API_KEY);
  
  const error=await response.json();
   console.log(error);
   throw new AppError('Brevo error ',Number(response.status));
   
 }
 return  await response.json()
}
module.exports={sendEmail}