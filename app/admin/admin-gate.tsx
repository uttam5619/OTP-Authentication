"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { clearVerified, getVerifiedEmail } from "@/app/lib/authSession";

// sessionStorage doesn't notify same-tab changes, so there is nothing to subscribe to.
const subscribe = () => () => {};
// On the server we can't know yet: `undefined` means "still checking".
const getServerSnapshot = () => undefined;

// Shows the admin page only after the user has verified their OTP on /auth.
export default function AdminGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const email = useSyncExternalStore(subscribe, getVerifiedEmail, getServerSnapshot);

  useEffect(() => {
    if (email === null) router.replace("/auth");
  }, [email, router]);

  if (!email) {
    return (
      <main className="flex flex-1 items-center justify-center p-10 text-sm text-zinc-500">
        {email === null ? "Redirecting to sign in..." : "Checking access..."}
      </main>
    );
  }

  return (
    <>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-end gap-3 px-6 pt-6 text-sm text-zinc-600 dark:text-zinc-400">
        <span>
          Signed in as <strong className="text-foreground">{email}</strong>
        </span>
        <button
          type="button"
          onClick={() => {
            clearVerified();
            router.replace("/auth");
          }}
          className="rounded-md border border-black/10 px-3 py-1.5 transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5"
        >
          Sign out
        </button>
      </div>
      {children}
    </>
  );
}
