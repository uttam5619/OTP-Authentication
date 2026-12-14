// POST /api/auth/login   body: { email, password }  -> checks the password and emails an OTP
import { loginController } from "@/server/controllers/auth.controller";

export const POST = loginController;
