"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { clearVerified, getVerifiedEmail } from "@/app/lib/authSession";

// Reads the verified email from sessionStorage. On the server it is `undefined`
// (unknown); in the browser it is the email, or `null` if not verified.
const useVerifiedEmail = () =>
  useSyncExternalStore(() => () => {}, getVerifiedEmail, () => undefined);

// Only shows the admin page to users who verified their OTP on /auth.
export default function AdminGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const email = useVerifiedEmail();

  useEffect(() => {
    if (email === null) router.replace("/auth");
  }, [email, router]);

  if (!email) {
    return <main className="flex flex-1 items-center justify-center p-10 text-sm text-zinc-500">Loading...</main>;
  }

  const signOut = () => {
    clearVerified();
    router.replace("/auth");
  };

  return (
    <>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-end gap-3 px-6 pt-6 text-sm text-zinc-600 dark:text-zinc-400">
        <span>
          Signed in as <strong className="text-foreground">{email}</strong>
        </span>
        <button onClick={signOut} className="rounded-md border border-black/10 px-3 py-1.5 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5">
          Sign out
        </button>
      </div>
      {children}
    </>
  );
}
