require('dotenv').config();
const nodemailer = require('nodemailer');

const STMPserver = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendLoginMail = async (user) => {
    const mailOptions = {
        from: 'SagarShop@gmail.com',
        to: user.email,
        subject: `${user.email} login`,
        text: `Dear User ${user.email},

You have successfully logged in.

If you did not initiate this request, please ignore this email.

Regards,  
Sagar Shop Team`
    };

    try {
        await STMPserver.sendMail(mailOptions);
        console.log('Login email sent successfully to', user.email);
    } catch (err) {
        console.error('Failed to send email:', err);
    }
};

const resetPasswordmail = async (user) => {

    const mailoption = {
        from: 'SagarShop@gmail.com',
        to: user.email,
        subject: `${user.email} reset password`,
        text: `Dear User ${user.email}
        You have successfully reset password.

        If you did not initiate this request, please ignore this email. 

        Regards,  
        Sagar Shop Team`
            };
             await STMPserver.sendMail(mailoption);
     }
module.exports = { sendLoginMail ,resetPasswordmail};
