import type { Offering } from "@prisma/client";
import { categoryByKey } from "@/lib/categories";
import { gbpPackages } from "@/lib/gbp-packages";
import { asStringArray } from "@/lib/format";
import { Badge, Button } from "@/components/ui";

export function OfferingDetail({ offering }: { offering: Offering }) {
  const features = asStringArray(offering.features);
  const category = offering.serviceCategory ? categoryByKey[offering.serviceCategory] : null;
  const isGbp = offering.slug === "google-business-profile-management";
  const problem = offering.problemSolved;
  const whatWeDo = offering.whatWeDo;

  return (
    <article className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm text-muted">
        <a href="/services" className="hover:underline">
          Services
        </a>
        {category ? (
          <>
            <span className="mx-2">/</span>
            <a href={`/services/${category.slug}`} className="hover:underline">
              {category.name}
            </a>
          </>
        ) : null}
        <span className="mx-2">/</span>
        {offering.name}
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            {category ? <Badge tone="copper">{category.name}</Badge> : null}
          </div>
          {isGbp ? (
            <>
              <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted">{offering.name}</p>
              <h1 className="mt-2 text-4xl md:text-5xl">{offering.tagline}</h1>
            </>
          ) : (
            <>
              <h1 className="mt-4 text-4xl md:text-5xl">{offering.name}</h1>
              <p className="mt-4 text-xl text-muted">{offering.tagline}</p>
            </>
          )}
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink/80">{offering.description}</p>

          <h2 className="mt-10 text-2xl">What&apos;s included</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="rounded-lg border border-line bg-white px-4 py-3 text-sm">
                {feature}
              </li>
            ))}
          </ul>

          {problem ? (
            <>
              <h2 className="mt-10 text-2xl">The problem this solves</h2>
              <p className="mt-3 max-w-2xl leading-7 text-ink/80">{problem}</p>
            </>
          ) : null}

          {whatWeDo ? (
            <>
              <h2 className="mt-10 text-2xl">How we help</h2>
              <p className="mt-3 max-w-2xl leading-7 text-ink/80">{whatWeDo}</p>
            </>
          ) : null}

          <h2 className="mt-10 text-2xl">Who it&apos;s for</h2>
          <p className="mt-3 max-w-2xl leading-7 text-ink/80">{offering.targetCustomer}</p>

          <p className="mt-10 max-w-2xl text-sm leading-6 text-muted">
            We work with the tools you already have whenever they will do the job. We build or
            connect something custom only when that is the practical way to solve the problem — and
            we stay available to keep it working.
          </p>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-6">
          {isGbp ? (
            <>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Monthly packages</p>
              <p className="serif text-2xl leading-snug">Starting at $99/month</p>
              <p className="text-sm leading-6 text-muted">
                Hands-on management of your existing Google Business Profile. We do the work each
                month — this is not a dashboard we hand you.
              </p>
              <div className="space-y-4">
                {gbpPackages.map((pkg) => (
                  <div key={pkg.name} className="rounded-xl border border-line bg-cream/50 p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-medium text-ink">{pkg.name}</p>
                      <p className="text-sm font-medium text-copper">{pkg.price}</p>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-muted">{pkg.summary}</p>
                    <ul className="mt-3 space-y-1 text-sm text-ink/80">
                      {pkg.deliverables.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-5 text-muted">
                Packages describe the work we do. They are not a promise of rankings, call volume,
                or booked jobs.
              </p>
            </>
          ) : (
            <>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Next step</p>
              <p className="serif text-2xl leading-snug">Tell us what is getting in the way</p>
              <p className="text-sm leading-6 text-muted">
                Fit and pricing depend on the business, the tools you already use, and the problem
                you want solved. We will recommend a practical path — not a catalog SKU.
              </p>
            </>
          )}
          <Button href={`/interest?offering=${offering.slug}`} className="w-full">
            Let&apos;s Talk About Your Business
          </Button>
          {category ? (
            <a
              href={`/services/${category.slug}`}
              className="block text-center text-sm text-forest hover:underline"
            >
              More {category.name.toLowerCase()}
            </a>
          ) : (
            <a href="/services" className="block text-center text-sm text-forest hover:underline">
              Explore services
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
