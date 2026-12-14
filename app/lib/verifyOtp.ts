// TEMPORARY placeholder until the server can verify OTPs.
//
// The server (server/utils/sendOTP.ts) does not store the OTP yet, so the
// browser has nothing real to compare against. Until a server function like
// `verifyOTP(email, otp)` exists, this accepts any 6-digit code in development
// only, so the multi-step flow can be tested. In production it always fails,
// so nobody gets into /admin with a made-up code.
//
// When the server function is ready, replace the body with a call to it.

export type VerifyOTPResult = { ok: boolean; message: string };

export async function verifyOtp(email: string, otp: string): Promise<VerifyOTPResult> {
  if (!/^\d{6}$/.test(otp)) {
    return { ok: false, message: "Enter the 6-digit code from your email." };
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(`[verifyOtp] DEV PLACEHOLDER: accepted ${otp} for ${email} without checking it.`);
    return { ok: true, message: "OTP verified." };
  }

  return { ok: false, message: "OTP verification is not available yet." };
}
