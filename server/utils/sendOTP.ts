"use server";

// Server Function: the auth form (a client component) calls this, but it runs
// on the server, so the OTP and SMTP credentials never reach the browser.
import { generateOTP } from "./generateOtp";
import { sendMail } from "./sendMail";

export type SendOTPResult = { ok: true; message: string } | { ok: false; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendOTP(email: string): Promise<SendOTPResult> {
  const to = (email ?? "").trim();
  if (!EMAIL_RE.test(to)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const otp = generateOTP();

  try {
    await sendMail(to, "Your verification code", otp);
    // TODO: store `otp` (hashed, with an expiry) so it can be verified later.
    return { ok: true, message: `OTP sent to ${to}` };
  } catch (err) {
    console.error("Failed to send OTP:", err);
    return { ok: false, message: "Could not send the OTP. Please try again." };
  }
}

export default sendOTP;
