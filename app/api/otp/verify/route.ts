// POST /api/otp/verify   body: { email, otp }
import { verifyOtpController } from "@/server/controllers/otp.controller";

export const POST = verifyOtpController;
