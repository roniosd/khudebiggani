import nodemailer from "nodemailer";
import { errormessage, response } from "./HelperFuncation";

export const sendMail = async (subject, to, html) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"BOOKMARK" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    text: html.replace(/<[^>]*>?/gm, ""),
    replyTo: process.env.EMAIL_USER,
  };
  try {
    await transporter.sendMail(mailOptions);
    return response(true, 201, "Email sent successfully!");
  } catch (error) {
    return errormessage(error);
  }
};
