import nodemailer from "nodemailer"


export const sendEmail = async (to, subject, text) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  })
}

export const sendOTPEmail = async (email, otp) => {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Verify your account",
    text: `Your OTP is ${otp}. It expires in 5 minutes.`,
  });
};