// Remembers (for this browser tab) which email passed OTP verification.
// Client-side only: it is not real security until the server sets a cookie.
const KEY = "verifiedEmail";

export const markVerified = (email: string) => sessionStorage.setItem(KEY, email);
export const getVerifiedEmail = () => sessionStorage.getItem(KEY);
export const clearVerified = () => sessionStorage.removeItem(KEY);
