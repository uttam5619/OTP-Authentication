import { createUser, findUserByEmail } from "../repositories/user.repository";
import { checkPassword, hashPassword } from "../utils/password";
import { sendOtp } from "./otp.service";

export async function registerUser(name: string, email: string, password: string) {
    if (await findUserByEmail(email)) {
        return { ok: false, message: "An account with this email already exists." };
    }
    await createUser(name, email, hashPassword(password));
    return { ok: true, message: "Registered successfully. Please sign in." };
}

// Checks the email and password, then emails an OTP.
export async function loginUser(email: string, password: string) {
    const user = await findUserByEmail(email);
    if (!user || !checkPassword(password, user.password)) {
        return { ok: false, message: "Invalid email or password." };
    }
    await sendOtp(email);
    return { ok: true, message: `OTP sent to ${email}` };
}
