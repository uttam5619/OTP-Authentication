import { loginUser, registerUser } from "../services/auth.service";

const isEmail = (email: string) => /^\S+@\S+\.\S+$/.test(email);

export async function registerController(request: Request) {
    const body = await request.json().catch(() => ({}));
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const confirmPassword = String(body.confirmPassword ?? "");

    if (!isEmail(email)) return fail("Please enter a valid email address.");
    if (password.length < 6) return fail("Password must be at least 6 characters.");
    if (password !== confirmPassword) return fail("Passwords do not match.");

    try {
        const result = await registerUser(name, email, password);
        return Response.json(result, { status: result.ok ? 201 : 409 });
    } catch (error) {
        console.error("Register failed:", error);
        return fail("Could not register. Please try again.", 500);
    }
}

export async function loginController(request: Request) {
    const body = await request.json().catch(() => ({}));
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!isEmail(email) || !password) return fail("Please enter your email and password.");

    try {
        const result = await loginUser(email, password);
        return Response.json(result, { status: result.ok ? 200 : 401 });
    } catch (error) {
        console.error("Login failed:", error);
        return fail("Could not sign in. Please try again.", 500);
    }
}

function fail(message: string, status = 400) {
    return Response.json({ ok: false, message }, { status });
}
