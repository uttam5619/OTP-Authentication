
import transporter from "../config/smtp.config";

export const sendMail = async (to = 'null', subject = 'null', message = 'null') => {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email Verification</title>
    </head>

    <body style="
        margin: 0;
        padding: 0;
        background-color: #f4f6f8;
        font-family: Arial, Helvetica, sans-serif;
    ">
        <table width="100%" cellpadding="0" cellspacing="0"
            style="background-color: #f4f6f8; padding: 40px 15px;">
            <tr>
                <td align="center">

                    <table width="100%" cellpadding="0" cellspacing="0"
                        style="
                            max-width: 500px;
                            background-color: #ffffff;
                            border-radius: 12px;
                            overflow: hidden;
                        ">

                        <!-- Header -->
                        <tr>
                            <td align="center" style="
                                background-color: #263238;
                                padding: 28px 20px;
                                color: #ffffff;
                            ">
                                <h2 style="margin: 0; font-size: 24px;">
                                    Email Verification
                                </h2>
                            </td>
                        </tr>

                        <!-- Content -->
                        <tr>
                            <td style="padding: 35px 30px; color: #333333;">

                                <h3 style="
                                    margin-top: 0;
                                    font-size: 20px;
                                    color: #263238;
                                ">
                                    Verify your email address
                                </h3>

                                <p style="
                                    font-size: 15px;
                                    line-height: 1.6;
                                    color: #555555;
                                ">
                                    Hello,
                                </p>

                                <p style="
                                    font-size: 15px;
                                    line-height: 1.6;
                                    color: #555555;
                                ">
                                    Use the following One-Time Password (OTP)
                                    to complete your email verification.
                                </p>

                                <!-- OTP -->
                                <div style="
                                    margin: 30px 0;
                                    padding: 20px;
                                    text-align: center;
                                    background-color: #f4f6f8;
                                    border: 1px dashed #263238;
                                    border-radius: 8px;
                                ">
                                    <p style="
                                        margin: 0 0 10px;
                                        font-size: 13px;
                                        color: #666666;
                                        letter-spacing: 1px;
                                    ">
                                        YOUR VERIFICATION CODE
                                    </p>

                                    <h1 style="
                                        margin: 0;
                                        font-size: 36px;
                                        letter-spacing: 10px;
                                        color: #263238;
                                    ">
                                        ${message}
                                    </h1>
                                </div>

                                <p style="
                                    font-size: 14px;
                                    line-height: 1.6;
                                    color: #555555;
                                ">
                                    This OTP is valid for
                                    <strong>10 minutes</strong>.
                                    Please do not share this code with anyone.
                                </p>

                                <p style="
                                    font-size: 14px;
                                    line-height: 1.6;
                                    color: #777777;
                                ">
                                    If you did not request this verification,
                                    you can safely ignore this email.
                                </p>

                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td align="center" style="
                                padding: 20px;
                                background-color: #f4f6f8;
                                color: #888888;
                                font-size: 12px;
                            ">
                                <p style="margin: 0;">
                                    This is an automated email.
                                    Please do not reply.
                                </p>
                            </td>
                        </tr>

                    </table>

                </td>
            </tr>
        </table>
    </body>
    </html>
    `;

    const info = await transporter.sendMail({
        from: `"Email Verification" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to,
        subject: subject || "Email Verification OTP",
        text: `Your verification OTP is ${message}. It is valid for 10 minutes. Do not share this code with anyone.`,
        html,
    });

    console.log("Mail sent:", info.messageId);
};
