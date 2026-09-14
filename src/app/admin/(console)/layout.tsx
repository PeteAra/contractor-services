import type { ReactNode } from "react";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "../login/actions";

const links = [
  { href: "/admin", label: "Validation" },
  { href: "/admin/offerings", label: "Catalog" },
  { href: "/admin/contractors", label: "Contractors" },
  { href: "/admin/opportunities", label: "Opportunities" },
  { href: "/admin/trials", label: "Trials" },
  { href: "/admin/subscriptions", label: "Subscriptions" },
  { href: "/admin/feedback", label: "Feedback" },
  { href: "/admin/activities", label: "Activity" },
];

export default async function ConsoleLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();

  return (
    <div className="flex min-h-full bg-cream">
      <aside className="hidden w-56 shrink-0 flex-col bg-forest-deep text-cream md:flex">
        <a href="/admin" className="border-b border-white/10 px-5 py-5">
          <span className="serif text-xl">Turnkey</span>
          <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-cream/50">
            Validation desk
          </span>
        </a>
        <nav className="flex flex-1 flex-col gap-1 p-3 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-cream/80 hover:bg-white/10 hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4 text-xs text-cream/60">
          <p>{user.email}</p>
          <form action={logoutAction} className="mt-2">
            <button type="submit" className="hover:text-cream">
              Sign out
            </button>
          </form>
          <a href="/" className="mt-2 block hover:text-cream">
            Public site
          </a>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex gap-3 overflow-x-auto border-b border-line bg-paper px-3 py-3 text-sm md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="whitespace-nowrap text-forest">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex-1 px-4 py-8 md:px-8">{children}</div>
      </div>
    </div>
  );
}
