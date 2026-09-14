import type { ReactNode } from "react";

const nav = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Managed Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/interest", label: "Get a trial" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-forest-deep text-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
        <a href="/" className="flex items-baseline gap-2">
          <span className="serif text-2xl tracking-tight">Turnkey</span>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-cream/60 sm:inline">
            Contractor platform
          </span>
        </a>
        <nav className="flex items-center gap-1 text-sm sm:gap-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 text-cream/80 hover:bg-white/10 hover:text-cream"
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
        <p>Turnkey is a catalog, sales, and validation system — not a finished field-service OS.</p>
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
