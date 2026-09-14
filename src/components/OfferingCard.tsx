import type { Offering } from "@prisma/client";
import { offeringTypeLabels, validationLabels } from "@/lib/labels";
import { asStringArray } from "@/lib/format";
import { Badge } from "./ui";

export function OfferingCard({ offering }: { offering: Offering }) {
  const features = asStringArray(offering.features).slice(0, 4);
  const href =
    offering.type === "PRODUCT" ? `/products/${offering.slug}` : `/services/${offering.slug}`;

  return (
    <a
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_1px_0_rgba(20,34,28,0.04)] transition hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <Badge tone={offering.type === "PRODUCT" ? "forest" : "copper"}>
          {offeringTypeLabels[offering.type]}
        </Badge>
        <span className="text-xs text-muted">{validationLabels[offering.validationStatus]}</span>
      </div>
      <h3 className="mt-4 text-2xl leading-tight text-ink group-hover:text-forest">
        {offering.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{offering.tagline}</p>
      <ul className="mt-4 space-y-1 text-sm text-ink/80">
        {features.map((feature) => (
          <li key={feature}>· {feature}</li>
        ))}
      </ul>
      <p className="mt-5 text-sm font-medium text-copper">
        {offering.pricingPlaceholder.split(" or ")[0]}
      </p>
    </a>
  );
}
