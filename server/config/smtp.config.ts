import nodemailer from 'nodemailer';

// All SMTP settings come from .env so you can switch providers without code changes.
// Gmail:    SMTP_HOST=smtp.gmail.com  SMTP_PORT=465  (SMTP_PASSWORD must be a Gmail App Password)
// Ethereal: SMTP_HOST=smtp.ethereal.email SMTP_PORT=587 (test only: mail is captured, never delivered)
const host = process.env.SMTP_HOST || 'smtp.gmail.com';
const port = Number(process.env.SMTP_PORT || 465);

const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 = TLS from the start; 587 = STARTTLS
    auth: {
        user: process.env.SMTP_USER?.trim(),
        pass: process.env.SMTP_PASSWORD?.trim(),
    },
});

if (host.includes('ethereal.email')) {
    console.warn('[smtp] Using Ethereal: emails are captured at ethereal.email and NOT delivered to real inboxes.');
}

export default transporter;
