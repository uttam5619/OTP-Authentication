import type { Metadata } from "next";
import { otpEvents, users, type OtpEvent } from "./data";
import UsersTable from "./users-table";
import AdminGate from "./admin-gate";

export const metadata: Metadata = {
  title: "Admin",
};

const resultStyles: Record<OtpEvent["result"], string> = {
  verified: "text-emerald-700 dark:text-emerald-400",
  failed: "text-red-700 dark:text-red-400",
  expired: "text-zinc-500",
};

export default function AdminPage() {
  const verified = otpEvents.filter((e) => e.result === "verified").length;
  const successRate = Math.round((verified / otpEvents.length) * 100);

  const stats = [
    { label: "Total users", value: users.length },
    { label: "Active users", value: users.filter((u) => u.status === "active").length },
    { label: "Locked accounts", value: users.filter((u) => u.status === "locked").length },
    { label: "OTP success rate", value: `${successRate}%` },
  ];

  return (
    <AdminGate>
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin dashboard</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Users and one-time passcode activity. Showing sample data.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-black/10 p-5 dark:border-white/10">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums">{s.value}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <UsersTable users={users} />
        </section>

        <section className="rounded-xl border border-black/10 dark:border-white/10">
          <h2 className="border-b border-black/10 p-4 font-medium dark:border-white/10">
            Recent OTP activity
          </h2>
          <ul>
            {otpEvents.map((e) => (
              <li
                key={e.id}
                className="flex items-center justify-between gap-3 border-t border-black/5 px-4 py-3 text-sm first:border-t-0 dark:border-white/5"
              >
                <div className="min-w-0">
                  <p className="truncate">{e.email}</p>
                  <p className="text-xs uppercase text-zinc-500">{e.channel}</p>
                </div>
                <div className="text-right">
                  <p className={`font-medium capitalize ${resultStyles[e.result]}`}>{e.result}</p>
                  <p className="text-xs tabular-nums text-zinc-500">{e.at}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
    </AdminGate>
  );
}
