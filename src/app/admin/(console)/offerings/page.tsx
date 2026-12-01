import { Badge, Button, PageHeader } from "@/components/ui";
import { money } from "@/lib/format";
import { offeringTypeLabels, serviceCategoryLabels, validationLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OfferingsPage() {
  const offerings = await prisma.offering.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div>
      <PageHeader
        title="Catalog"
        description="Definitions only. Changing a feature list here does not ship software."
        actions={<Button href="/admin/offerings/new">New offering</Button>}
      />
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line bg-cream/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">Name</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Category</th>
              <th className="px-3 py-3">Validation</th>
              <th className="px-3 py-3">Price</th>
              <th className="px-3 py-3">Public</th>
            </tr>
          </thead>
          <tbody>
            {offerings.map((offering) => (
              <tr key={offering.id} className="border-b border-line/70">
                <td className="px-3 py-3">
                  <a href={`/admin/offerings/${offering.id}`} className="font-medium hover:underline">
                    {offering.name}
                  </a>
                </td>
                <td className="px-3 py-3">{offeringTypeLabels[offering.type]}</td>
                <td className="px-3 py-3">
                  {offering.serviceCategory ? serviceCategoryLabels[offering.serviceCategory] : "—"}
                </td>
                <td className="px-3 py-3">
                  <Badge>{validationLabels[offering.validationStatus]}</Badge>
                </td>
                <td className="px-3 py-3">{money(offering.monthlyPriceCents)}</td>
                <td className="px-3 py-3">{offering.isPublic ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
