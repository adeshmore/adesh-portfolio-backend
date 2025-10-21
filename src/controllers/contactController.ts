import { Request, Response } from "express";
import nodemailer from "nodemailer";
import { EMAIL_CONFIG } from "../config/config";

export const contact = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, message } = req.body;
    const transporter = nodemailer.createTransport({
      host: EMAIL_CONFIG.host,
      port: EMAIL_CONFIG.port,
      secure: EMAIL_CONFIG.port === 465,
      auth: { user: EMAIL_CONFIG.user, pass: EMAIL_CONFIG.pass },
    });

    const emailContent = `
Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Message: ${message}
    `;

    await transporter.sendMail({
      from: `${name} <${email}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `Portfolio message from ${name}`,
      text: emailContent,
    });

    res.json({ message: "Message sent" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send message" });
  }
};
