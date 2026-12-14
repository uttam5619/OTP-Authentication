"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { postJson } from "@/app/lib/api"
import Message from "./Message"
import { buttonClass, cardClass, inputClass, labelClass, linkClass, logoClass, pageClass } from "./formStyles"

const RegisterForm = () => {
    const router = useRouter()
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ ok: true, text: '' })

    const handleRegister = async (e: FormEvent) => {
        e.preventDefault()

        // Quick check in the browser; the server checks again.
        if (form.password !== form.confirmPassword) {
            setMessage({ ok: false, text: "Passwords do not match." })
            return
        }

        setLoading(true)
        const result = await postJson("/api/auth/register", form)
        setLoading(false)
        setMessage({ ok: result.ok, text: result.message })

        if (result.ok) router.push("/auth")
    }

    return (
        <div className={pageClass}>
            <div className={cardClass}>
                <div className="mb-8 text-center">
                    <div className={logoClass}>OTP</div>
                    <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Create an account</h1>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Register once, then sign in with an emailed code.</p>
                </div>

                <form className="flex flex-col gap-5" onSubmit={handleRegister}>
                    <div>
                        <label htmlFor="name" className={labelClass}>Name (optional)</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Name"
                            className={inputClass}
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input
                            id="email"
                            type="email"
                            required
                            placeholder="Email"
                            className={inputClass}
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className={labelClass}>Password</label>
                        <input
                            id="password"
                            type="password"
                            required
                            minLength={6}
                            placeholder="At least 6 characters"
                            className={inputClass}
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="confirmPassword" className={labelClass}>Confirm password</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            required
                            placeholder="Type the password again"
                            className={inputClass}
                            value={form.confirmPassword}
                            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                        />
                    </div>

                    {message.text && <Message ok={message.ok} text={message.text} />}

                    <button type="submit" disabled={loading} className={buttonClass}>
                        {loading ? "Registering..." : "Register"}
                    </button>

                    <p className="text-center text-sm text-zinc-500">
                        Already registered? <Link href="/auth" className={linkClass}>Sign in</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default RegisterForm
