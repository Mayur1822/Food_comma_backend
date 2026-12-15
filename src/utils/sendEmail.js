
const {Resend}=require("resend");
const {RESEND_API_KEY,RESEND_USER}=require("../config/serverConfig.js")
const resend=new Resend(RESEND_API_KEY);
async function sendEmail(to,subject,text){
   const{data,error}= await resend.emails.send({
        from:"onboarding@resend.dev",
        to,
        subject,
        html:`<p>${text}</p>`
    }
    )
    if(error){
        console.log(error);
         
        }
        else {
            return data;
        }
}
module.exports={sendEmail}

