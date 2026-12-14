"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { postJson } from "@/app/lib/api"
import { markVerified } from "@/app/lib/authSession"
import Message from "./Message"
import { buttonClass, cardClass, inputClass, labelClass, linkClass, logoClass, pageClass } from "./formStyles"

// Sign in: step 1 checks email + password and emails an OTP, step 2 checks the OTP.
const AuthForm = () => {
    const router = useRouter()
    const [step, setStep] = useState<1 | 2>(1)
    const [form, setForm] = useState({ email: '', password: '', otp: '' })
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ ok: true, text: '' })

    // Checks the email and password; if they're right the server emails an OTP.
    const signIn = async () => {
        setLoading(true)
        const result = await postJson("/api/auth/login", { email: form.email, password: form.password })
        setLoading(false)
        setMessage({ ok: result.ok, text: result.message })
        return result.ok
    }

    const handleSignIn = async (e: FormEvent) => {
        e.preventDefault()
        if (await signIn()) setStep(2)
    }

    const handleVerifyOTP = async (e: FormEvent) => {
        e.preventDefault()
        setLoading(true)
        const result = await postJson("/api/otp/verify", { email: form.email, otp: form.otp })
        setLoading(false)
        setMessage({ ok: result.ok, text: result.message })

        if (result.ok) {
            markVerified(form.email.trim().toLowerCase())
            router.push("/admin")
        }
    }

    const goBack = () => {
        setStep(1)
        setForm({ ...form, otp: '' })
        setMessage({ ok: true, text: '' })
    }

    return (
        <div className={pageClass}>
            <div className={cardClass}>
                <div className="mb-8 text-center">
                    <div className={logoClass}>OTP</div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-zinc-500">Step {step} of 2</p>
                    <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {step === 1 ? "Sign in to OTPAuth" : "Check your email"}
                    </h1>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        {step === 1 ? "Enter your email and password." : `We sent a 6-digit code to ${form.email}.`}
                    </p>
                </div>

                {step === 1 ? (
                    <form className="flex flex-col gap-5" onSubmit={handleSignIn}>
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
                                placeholder="Password"
                                className={inputClass}
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                            />
                        </div>

                        {message.text && <Message ok={message.ok} text={message.text} />}

                        <button type="submit" disabled={loading} className={buttonClass}>
                            {loading ? "Checking..." : "Sign in"}
                        </button>

                        <p className="text-center text-sm text-zinc-500">
                            Not registered? <Link href="/register" className={linkClass}>Create an account</Link>
                        </p>
                    </form>
                ) : (
                    <form className="flex flex-col gap-5" onSubmit={handleVerifyOTP}>
                        <div>
                            <label htmlFor="otp" className={labelClass}>OTP</label>
                            <input
                                id="otp"
                                type="text"
                                required
                                autoFocus
                                placeholder="6-digit code"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                className={`${inputClass} text-center font-mono text-lg tracking-[0.5em] placeholder:tracking-normal`}
                                value={form.otp}
                                onChange={(e) => setForm({ ...form, otp: e.target.value.replace(/\D/g, '') })}
                            />
                        </div>

                        {message.text && <Message ok={message.ok} text={message.text} />}

                        <button type="submit" disabled={loading || form.otp.length !== 6} className={buttonClass}>
                            {loading ? "Verifying..." : "Verify OTP"}
                        </button>

                        <div className="flex justify-between">
                            <button type="button" onClick={goBack} disabled={loading} className={linkClass}>
                                ← Back
                            </button>
                            <button type="button" onClick={signIn} disabled={loading} className={linkClass}>
                                Resend OTP
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    )
}

export default AuthForm
