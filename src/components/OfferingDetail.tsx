import type { Offering } from "@prisma/client";
import { Badge, Button } from "@/components/ui";
import {
  implementationLabels,
  investmentLabels,
  offeringTypeLabels,
  validationLabels,
} from "@/lib/labels";
import { asStringArray } from "@/lib/format";

export function OfferingDetail({ offering }: { offering: Offering }) {
  const features = asStringArray(offering.features);
  const roadmap = asStringArray(offering.featureRoadmap);
  const isProduct = offering.type === "PRODUCT";

  return (
    <article className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm text-muted">
        <a href={isProduct ? "/products" : "/services"} className="hover:underline">
          {isProduct ? "Products" : "Managed services"}
        </a>
        <span className="mx-2">/</span>
        {offering.name}
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge tone={isProduct ? "forest" : "copper"}>{offeringTypeLabels[offering.type]}</Badge>
            <Badge>{validationLabels[offering.validationStatus]}</Badge>
            <Badge tone="muted">{implementationLabels[offering.implementationStatus]}</Badge>
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl">{offering.name}</h1>
          <p className="mt-4 text-xl text-muted">{offering.tagline}</p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink/80">{offering.description}</p>

          <h2 className="mt-10 text-2xl">What&apos;s included</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="rounded-lg border border-line bg-white px-4 py-3 text-sm">
                {feature}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl">{isProduct ? "Problem this solves" : "What we would do"}</h2>
          <p className="mt-3 max-w-2xl leading-7 text-ink/80">
            {isProduct ? offering.problemSolved : offering.whatWeDo}
          </p>

          <h2 className="mt-10 text-2xl">Who it&apos;s for</h2>
          <p className="mt-3 max-w-2xl leading-7 text-ink/80">{offering.targetCustomer}</p>

          {roadmap.length ? (
            <>
              <h2 className="mt-10 text-2xl">If demand justifies it</h2>
              <ol className="mt-4 space-y-2 text-sm text-ink/80">
                {roadmap.map((item, index) => (
                  <li key={item}>
                    {index + 1}. {item}
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Pricing placeholder</p>
          <p className="serif text-2xl leading-snug">{offering.pricingPlaceholder}</p>
          {offering.pricingNotes ? (
            <p className="text-sm text-muted">{offering.pricingNotes}</p>
          ) : null}
          <p className="text-sm">
            Trial:{" "}
            {offering.trialCapable
              ? `${offering.trialDurationDays}-day trial available`
              : "Trial not offered"}
          </p>
          <p className="text-sm text-muted">{investmentLabels[offering.investmentStage]}</p>
          {offering.providerPlaceholder ? (
            <p className="rounded-lg bg-cream px-3 py-2 font-mono text-xs leading-5 text-forest">
              {offering.providerPlaceholder}
            </p>
          ) : null}
          <Button href={`/interest?offering=${offering.slug}`} className="w-full">
            I&apos;m interested
          </Button>
          <p className="text-xs text-muted">
            Expressing interest does not turn this module on. It tells us what to trial and what to
            build next.
          </p>
        </aside>
      </div>
    </article>
  );
}
