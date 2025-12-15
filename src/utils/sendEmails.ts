import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

interface sendEmailOTPtypo {
  toEmail: string;
  otpCode: String;
}

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: 2525, 
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});
export const sendEmails = async (toEmail: string, otpCode: string) => {
  console.log("process.env.MAIL_HOST", process.env.MAIL_HOST);
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: 587,
    secure: false,
    auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
    },
  });
  

    const mailOptions = {
        from: `"CCPI Bank" <${process.env.MAILTRAP_EMAIL}>`,
        to: toEmail,
        subject: 'Your One-Time Password (OTP)',
        html: `
            <p>Hello,</p>
            <p>Your one-time password (OTP) for verification is: 
               <strong style="font-size: 24px;">${otpCode}</strong>
               <strong>${toEmail}<strong>
            </p>
            <p>This code is valid for 10 minutes.</p>
            <p>Thank you.</p>
        `,
    };

    try {
        let info = await transporter.sendMail(mailOptions);
        console.log("Message sent: %s", info.messageId);
        return true; 
    } catch (error) {
        console.error("Error sending email:", error);
        return false; 
    }
};