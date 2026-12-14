import Link from "next/link";

const features = [
  {
    title: "Passwordless sign-in",
    body: "Users get a short-lived one-time code by email or SMS. Nothing to remember, nothing to leak.",
  },
  {
    title: "Short-lived codes",
    body: "Every code expires after a few minutes and can be used only once.",
  },
  {
    title: "Rate limiting",
    body: "Repeated failed attempts are throttled to slow down brute-force guessing.",
  },
  {
    title: "Admin oversight",
    body: "See users, verification activity and failure rates from one dashboard.",
  },
];

const steps = [
  { n: "1", title: "Enter your email or phone", body: "We look up your account or create one." },
  { n: "2", title: "Receive a code", body: "A 6-digit code is sent and stays valid for 5 minutes." },
  { n: "3", title: "Verify and you're in", body: "Enter the code to start a secure session." },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="border-b border-black/10 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6 py-24">
          <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-white/15 dark:text-zinc-400">
            One-time passcode authentication
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Sign in securely, without a password.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            OTPAuth verifies who you are with a short-lived code sent to your email or phone.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#how-it-works"
              className="flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              How it works
            </a>
            <Link
              href="/admin"
              className="flex h-11 items-center justify-center rounded-full border border-black/15 px-6 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
            >
              Open admin dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold tracking-tight">Why OTPAuth</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-black/10 p-5 dark:border-white/10"
            >
              <h3 className="font-medium">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-t border-black/10 dark:border-white/10"
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-sm font-semibold text-background">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-medium">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="mt-auto border-t border-black/10 py-6 text-center text-xs text-zinc-500 dark:border-white/10">
        OTPAuth · Passwordless authentication
      </footer>
    </main>
  );
}
