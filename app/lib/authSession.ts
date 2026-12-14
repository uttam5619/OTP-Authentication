// Remembers in the browser tab that the user passed OTP verification.
//
// This is a client-side gate only: it stops normal navigation to /admin, but
// anyone can set sessionStorage by hand. Real protection needs the server to
// set a signed, httpOnly cookie after verifying the OTP.

const KEY = "otpauth:verifiedEmail";

export function markVerified(email: string) {
  sessionStorage.setItem(KEY, email);
}

export function getVerifiedEmail(): string | null {
  return sessionStorage.getItem(KEY);
}

export function clearVerified() {
  sessionStorage.removeItem(KEY);
}
