import { verifyOtp } from "../services/otp.service";

export async function verifyOtpController(request: Request) {
    const body = await request.json().catch(() => ({}));
    const email = String(body.email ?? "").trim().toLowerCase();
    const otp = String(body.otp ?? "").trim();

    try {
        const result = await verifyOtp(email, otp);
        return Response.json(result, { status: result.ok ? 200 : 400 });
    } catch (error) {
        console.error("OTP verification failed:", error);
        return Response.json({ ok: false, message: "Could not verify the OTP. Please try again." }, { status: 500 });
    }
}
