import type { Offering } from "@prisma/client";
import { categoryByKey, offeringHref } from "@/lib/categories";
import { asStringArray } from "@/lib/format";
import { Badge } from "./ui";

export function OfferingCard({ offering }: { offering: Offering }) {
  const features = asStringArray(offering.features).slice(0, 4);
  const category = offering.serviceCategory ? categoryByKey[offering.serviceCategory] : null;
  const isGbp = offering.slug === "google-business-profile-management";

  return (
    <a
      href={offeringHref(offering.slug)}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_1px_0_rgba(20,34,28,0.04)] transition hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-md"
    >
      {category ? (
        <Badge tone={offering.serviceCategory === "CUSTOMER_ACQUISITION" ? "copper" : "forest"}>
          {category.name}
        </Badge>
      ) : null}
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
        {isGbp ? "Starting at $99/month" : "Let’s talk about fit"}
      </p>
    </a>
  );
}
