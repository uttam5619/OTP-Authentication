"use client"

import sendOTP from "@/server/utils/sendOTP"
import { verifyOtp } from "@/app/lib/verifyOtp"
import { markVerified } from "@/app/lib/authSession"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

const inputClass =
    "h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"

const labelClass = "mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"

const primaryButtonClass =
    "mt-2 h-11 w-full rounded-lg bg-gradient-to-br from-zinc-800 to-gray-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 hover:shadow-indigo-500/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"

const linkButtonClass =
    "text-sm font-medium text-zinc-600 underline-offset-4 transition hover:text-zinc-900 hover:underline disabled:cursor-not-allowed disabled:opacity-60 dark:text-zinc-400 dark:hover:text-zinc-100"

type Step = "details" | "otp"
type Status = { ok: boolean; message: string } | null

const STEPS: { id: Step; label: string }[] = [
    { id: "details", label: "Your details" },
    { id: "otp", label: "Verify OTP" },
]

const AuthForm = () => {
    const router = useRouter()
    const [step, setStep] = useState<Step>("details")
    const [userDetails, setUserDetails] = useState({
        name: '',
        email: '',
        password: '',
        OTP: ''
    })
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState<Status>(null)

    const requestOTP = async () => {
        setLoading(true)
        setStatus(null)
        try {
            const result = await sendOTP(userDetails.email)
            setStatus(result)
            return result.ok
        } catch {
            setStatus({ ok: false, message: "Something went wrong. Please try again." })
            return false
        } finally {
            setLoading(false)
        }
    }

    // Step 1: send the OTP, and only move on if it was sent.
    const handleDetailsSubmit = async (e: FormEvent) => {
        e.preventDefault()
        if (await requestOTP()) {
            setUserDetails((d) => ({ ...d, OTP: '' }))
            setStep("otp")
        }
    }

    // Step 2: verify the OTP, and only then let the user into /admin.
    const handleOtpSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setStatus(null)
        try {
            const result = await verifyOtp(userDetails.email.trim(), userDetails.OTP.trim())
            setStatus(result)
            if (result.ok) {
                markVerified(userDetails.email.trim())
                router.push("/admin")
            }
        } catch {
            setStatus({ ok: false, message: "Something went wrong. Please try again." })
        } finally {
            setLoading(false)
        }
    }

    const goBack = () => {
        setStatus(null)
        setUserDetails((d) => ({ ...d, OTP: '' }))
        setStep("details")
    }

    const currentIndex = STEPS.findIndex((s) => s.id === step)

    return (
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-sky-50 px-4 py-16 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/40">
            <div className="relative w-full max-w-md rounded-2xl border border-black/5 bg-white/80 p-8 shadow-xl shadow-indigo-500/10 backdrop-blur dark:border-white/10 dark:bg-zinc-900/80">
                <div className="mb-6 text-center">
                    <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-zinc-800 to-gray-500 text-sm font-bold text-white shadow-lg shadow-indigo-500/30">
                        OTP
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {step === "details" ? "Welcome to OTPAuth" : "Check your email"}
                    </h1>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        {step === "details" ? (
                            "Enter your details and we'll email you a code."
                        ) : (
                            <>We sent a 6-digit code to <strong className="text-zinc-700 dark:text-zinc-200">{userDetails.email}</strong>.</>
                        )}
                    </p>
                </div>

                {/* Step indicator */}
                <ol className="mb-8 flex items-center gap-3" aria-label="Progress">
                    {STEPS.map((s, i) => {
                        const done = i < currentIndex
                        const active = i === currentIndex
                        return (
                            <li key={s.id} className="flex flex-1 items-center gap-2" aria-current={active ? "step" : undefined}>
                                <span
                                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                                        done || active
                                            ? "bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900"
                                            : "bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                                    }`}
                                >
                                    {done ? "✓" : i + 1}
                                </span>
                                <span className={`text-xs font-medium ${active ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>
                                    {s.label}
                                </span>
                                {i < STEPS.length - 1 && (
                                    <span className={`h-px flex-1 ${done ? "bg-zinc-800 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-800"}`} />
                                )}
                            </li>
                        )
                    })}
                </ol>

                {step === "details" ? (
                    <form className="flex flex-col gap-5" onSubmit={handleDetailsSubmit}>
                        <div>
                            <label htmlFor="name" className={labelClass}>Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Name"
                                autoComplete="name"
                                className={inputClass}
                                value={userDetails.name}
                                onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className={labelClass}>Email</label>
                            <input
                                id="email"
                                type="email"
                                required
                                placeholder="Email"
                                autoComplete="email"
                                className={inputClass}
                                value={userDetails.email}
                                onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className={labelClass}>Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Password"
                                autoComplete="current-password"
                                className={inputClass}
                                value={userDetails.password}
                                onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
                            />
                        </div>

                        <StatusMessage status={status} />

                        <button type="submit" disabled={loading} className={primaryButtonClass}>
                            {loading ? "Sending OTP..." : "Generate OTP"}
                        </button>
                    </form>
                ) : (
                    <form className="flex flex-col gap-5" onSubmit={handleOtpSubmit}>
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
                                pattern="\d{6}"
                                className={`${inputClass} text-center font-mono text-lg tracking-[0.5em] placeholder:tracking-normal`}
                                value={userDetails.OTP}
                                onChange={(e) => setUserDetails({ ...userDetails, OTP: e.target.value.replace(/\D/g, '') })}
                            />
                        </div>

                        <StatusMessage status={status} />

                        <button type="submit" disabled={loading || userDetails.OTP.length !== 6} className={primaryButtonClass}>
                            {loading ? "Please wait..." : "Verify OTP"}
                        </button>

                        <div className="flex items-center justify-between">
                            <button type="button" onClick={goBack} disabled={loading} className={linkButtonClass}>
                                ← Change email
                            </button>
                            <button type="button" onClick={requestOTP} disabled={loading} className={linkButtonClass}>
                                Resend OTP
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    )
}

function StatusMessage({ status }: { status: Status }) {
    if (!status) return null
    return (
        <p
            role="status"
            className={`text-sm ${status.ok ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
        >
            {status.message}
        </p>
    )
}

export default AuthForm
