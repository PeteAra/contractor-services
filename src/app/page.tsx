import { OfferingCard } from "@/components/OfferingCard";
import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, services] = await Promise.all([
    prisma.offering.findMany({
      where: { type: "PRODUCT", isPublic: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.offering.findMany({
      where: { type: "MANAGED_SERVICE", isPublic: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return (
    <PublicShell>
      <section className="bg-forest-deep text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-28">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-copper">
              For trade contractors
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] md:text-6xl">
              The turnkey platform for running a contractor business — sold and proven before we over-build it.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream/75">
              Website, phones, quotes, scheduling, customers, payments, compliance, and the managed services around them. Every offering is defined, trialable, and tracked. We build the heavy machinery only when contractors actually pay.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/interest">Tell us what you need</Button>
              <Button href="/products" variant="ghost" className="border-white/20 bg-transparent text-cream hover:bg-white/10">
                Browse products
              </Button>
            </div>
          </div>
          <aside className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-cream/50">This is not</p>
            <p className="mt-2 serif text-2xl">A finished field-service OS.</p>
            <p className="mt-3 text-sm leading-6 text-cream/70">
              It is a catalog, a sales desk, and a validation system. Each module below is a product we can sell, trial, and measure — with a placeholder where the operational engine will go if demand shows up.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-copper">Eight modules</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Product modules</h2>
          </div>
          <a href="/products" className="text-sm font-medium text-forest hover:underline">
            View all
          </a>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((offering) => (
            <OfferingCard key={offering.id} offering={offering} />
          ))}
        </div>
      </section>

      <section className="bg-cream/80">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-copper">Done-for-you</p>
              <h2 className="mt-2 text-3xl md:text-4xl">Managed services</h2>
            </div>
            <a href="/services" className="text-sm font-medium text-forest hover:underline">
              View all
            </a>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((offering) => (
              <OfferingCard key={offering.id} offering={offering} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 rounded-3xl border border-line bg-white p-8 md:grid-cols-3 md:p-10">
          {[
            {
              title: "Define broadly",
              body: "Every product and service is described, priced as a placeholder, and ready to trial — including capabilities we have not engineered yet.",
            },
            {
              title: "Validate before building",
              body: "Interest, trials, conversion, revenue, and feedback tell us what to implement. Demand — not the roadmap list — drives investment.",
            },
            {
              title: "Third party first",
              body: "Phones, payments, SEO, and ads start on tools that already exist. We own the contractor relationship and add infrastructure only when the economics justify it.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
