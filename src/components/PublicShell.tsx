import type { ReactNode } from "react";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How we work" },
  { href: "/interest", label: "Let’s Talk" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-forest-deep text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <a href="/" className="flex min-w-0 items-baseline gap-2">
          <span className="serif text-2xl tracking-tight">Turnkey</span>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-cream/60 md:inline">
            Technology partner
          </span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm sm:justify-end sm:gap-x-3">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 whitespace-nowrap text-cream/80 hover:bg-white/10 hover:text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Turnkey helps contractors and small businesses use technology to grow and run smoother.</p>
        <a href="/admin/login" className="text-forest hover:underline">
          Staff login
        </a>
      </div>
    </footer>
  );
}

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
