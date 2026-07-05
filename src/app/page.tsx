import Link from "next/link";
import { GraduationCap, HeartPulse, ShieldCheck, UserCheck, Users } from "lucide-react";

export const AUTH_BYPASS_ENABLED = false; // เปลี่ยนเป็น true เพื่อข้าม login ตอนพัฒนา

const shortcuts = [
  {
    href: "/student/dashboard",
    label: "Student Dashboard",
    icon: GraduationCap,
    className: "from-teal-500 to-blue-500",
  },
  {
    href: "/advisor/dashboard",
    label: "Advisor Dashboard",
    icon: UserCheck,
    className: "from-blue-500 to-indigo-500",
  },
  {
    href: "/staff/dashboard",
    label: "Staff Dashboard",
    icon: Users,
    className: "from-purple-500 to-fuchsia-500",
  },
  {
    href: "/admin/dashboard",
    label: "Admin Dashboard",
    icon: ShieldCheck,
    className: "from-rose-500 to-orange-500",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.12),_transparent_35%),linear-gradient(135deg,_rgba(255,255,255,0.45),_rgba(248,250,252,0.9))] px-4 py-10 dark:bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.14),_transparent_35%),linear-gradient(135deg,_rgba(15,23,42,0.8),_rgba(15,23,42,1))]">
      <div className="mx-auto w-full max-w-4xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8" style={{ boxShadow: "var(--shadow)" }}>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-blue-500 shadow-lg">
          <HeartPulse className="h-8 w-8 text-white" />
        </div>

        <h1 className="mt-4 text-center text-3xl font-bold text-[var(--accent-strong)]">StressCare</h1>
        <p className="mt-2 text-center text-[var(--content-muted)]">
          โหมดพัฒนาเปิดอยู่ ตอนนี้คุณสามารถเปิดดูหน้าได้โดยไม่ต้อง login
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {shortcuts.map(({ href, label, icon: Icon, className }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-2xl bg-gradient-to-br ${className} p-4 font-semibold text-white shadow transition hover:-translate-y-0.5 hover:shadow-lg`}
            >
              <Icon className="h-6 w-6" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
