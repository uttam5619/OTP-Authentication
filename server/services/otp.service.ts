import { deleteOtp, findOtp, saveOtp } from "../repositories/otp.repository";
import { generateOTP, hashOTP } from "../utils/generateOtp";
import { sendMail } from "../utils/sendMail";

const TEN_MINUTES = 10 * 60 * 1000;

export async function sendOtp(email: string) {
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + TEN_MINUTES);

    await saveOtp(email, hashOTP(otp), expiresAt); // store only the hash
    await sendMail(email, "Your verification code", otp);
}

export async function verifyOtp(email: string, otp: string) {
    const saved = await findOtp(email);
    const isValid = saved && saved.expiresAt > new Date() && saved.otpHash === hashOTP(otp);

    if (!isValid) {
        return { ok: false, message: "OTP is not verified." };
    }
    await deleteOtp(email); // an OTP works only once
    return { ok: true, message: "OTP verified." };
}
