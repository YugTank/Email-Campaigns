import nodemailer from "nodemailer";
import dotenv from "dotenv";

// This module is loaded by the scheduler during application startup, before
// server.js reaches its dotenv.config() call. Load the environment here so the
// transporter is never created with undefined SMTP credentials.
dotenv.config();

const transporter= nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export default transporter;
