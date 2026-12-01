import { OfferingCard } from "@/components/OfferingCard";
import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui";
import type { CategoryContent } from "@/lib/categories";
import { prisma } from "@/lib/db";

export async function CategoryLanding({ category }: { category: CategoryContent }) {
  const offerings = await prisma.offering.findMany({
    where: { serviceCategory: category.key, isPublic: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <PublicShell>
      <section className="bg-forest-deep text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <p className="text-xs uppercase tracking-[0.22em] text-copper">{category.name}</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] md:text-5xl">{category.headline}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/75">{category.description}</p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-cream/60">{category.emphasis}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14">
        {offerings.length ? (
          <>
            <div className="mb-8">
              <h2 className="text-3xl tracking-tight md:text-4xl">How we can help</h2>
              <p className="mt-2 max-w-2xl text-muted">
                Start with the work that matches the problem. We can combine these as the relationship
                grows.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {offerings.map((offering) => (
                <OfferingCard key={offering.id} offering={offering} />
              ))}
            </div>
          </>
        ) : null}

        <section className="mt-14 rounded-3xl border border-line bg-white p-8 md:p-10">
          <h2 className="text-2xl">{category.extrasTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {category.extras.map((item) => (
              <li key={item} className="rounded-lg border border-line bg-paper px-4 py-3 text-sm leading-6">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-muted">
            These are capabilities, not a menu of separate products. If this is the problem, we will
            say so on a call — and we will not invent a SKU to match.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/interest">Let&apos;s Talk About Your Business</Button>
            <Button href="/services" variant="ghost">
              All service areas
            </Button>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
