
// const nodemailer=require("nodemailer");
// const {SMTP_HOST,SMTP_PORT,
//     SMTP_USER,SMTP_PASSWORD
// }=require("../config/serverConfig.js");
// console.log(SMTP_HOST);                               

// const transporter=nodemailer.createTransport({
//     host:SMTP_HOST,
//     port:SMTP_PORT,
//     secure:true,
//     auth:{
//         user:SMTP_USER,
//         pass:SMTP_PASSWORD
//     }
// });
// async function sendEmail(to,subject,text){
//     const info=await transporter.sendMail({
//         from:SMTP_USER,
//         to,
//         subject,
//          text
//     });
//     console.log(info);
    
//     return info;

// }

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

