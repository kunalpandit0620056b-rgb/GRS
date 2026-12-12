const nodemailer=require('nodemailer')
const dotenv = require('dotenv')
dotenv.config();
const tranporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.USER_MAIL,
        pass:process.env.USER_PASS
    }
})

const sendEmail = async(to , subject , message)=>{
    try{
await transporter.sendMail({
    from:`LNMU Grievance Redrassal system ${process.env.USER_MAIL}`,
    to,
    subject,
    html:message
})
console.log('mail sended sussesfully')
return true;
    }
    catch(er){
        console.log(er)
        // return res.json({"msg":"mail not sended"})
        return false
    }
}