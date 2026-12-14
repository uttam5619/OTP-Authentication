// POST /api/auth/register   body: { name, email, password, confirmPassword }
import { registerController } from "@/server/controllers/auth.controller";

export const POST = registerController;
