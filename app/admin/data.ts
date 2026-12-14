// Placeholder data for the admin dashboard.
// Replace with real queries once the OTP backend/database is wired up.

export type UserStatus = "active" | "pending" | "locked";

export type User = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  lastLogin: string;
};

export type OtpEvent = {
  id: string;
  email: string;
  channel: "email" | "sms";
  result: "verified" | "failed" | "expired";
  at: string;
};

export const users: User[] = [
  { id: "u_001", name: "Aarav Sharma", email: "aarav@example.com", status: "active", lastLogin: "2026-12-11 09:42" },
  { id: "u_002", name: "Priya Verma", email: "priya@example.com", status: "active", lastLogin: "2026-12-11 08:15" },
  { id: "u_003", name: "Rohan Gupta", email: "rohan@example.com", status: "pending", lastLogin: "—" },
  { id: "u_004", name: "Neha Singh", email: "neha@example.com", status: "locked", lastLogin: "2026-12-09 17:03" },
  { id: "u_005", name: "Karan Mehta", email: "karan@example.com", status: "active", lastLogin: "2026-12-10 21:27" },
  { id: "u_006", name: "Isha Patel", email: "isha@example.com", status: "active", lastLogin: "2026-12-10 13:50" },
];

export const otpEvents: OtpEvent[] = [
  { id: "e_101", email: "aarav@example.com", channel: "email", result: "verified", at: "09:42" },
  { id: "e_100", email: "neha@example.com", channel: "sms", result: "failed", at: "09:30" },
  { id: "e_099", email: "priya@example.com", channel: "email", result: "verified", at: "08:15" },
  { id: "e_098", email: "rohan@example.com", channel: "email", result: "expired", at: "07:58" },
  { id: "e_097", email: "karan@example.com", channel: "sms", result: "verified", at: "07:12" },
];
