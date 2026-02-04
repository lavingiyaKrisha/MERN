const mailer = require("nodemailer")

const mailSend = async(to,subject,text)=>{

    const transport = mailer.createTransport({
        service:"gmail",
        auth:{
            user:"vidphoto36@gmail.com",
            pass:"yxyf tbkp unaw curn"
        }
    })


    const mailOption = {
        from:"vidphoto36@gmail.com",
        to:to,
        subject:subject,
        text:text
    }

    const mailResponce = await transport.sendMail(mailOption)
    console.log(mailResponce)
}

module.exports = {
    mailSend
};

// mailSend("vidphoto36@gmail.com","test","hi this is testing....")