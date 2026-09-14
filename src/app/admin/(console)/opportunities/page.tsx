import { Badge, Button, PageHeader } from "@/components/ui";
import { money } from "@/lib/format";
import { opportunityStageLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OpportunitiesPage() {
  const opportunities = await prisma.opportunity.findMany({
    orderBy: { updatedAt: "desc" },
    include: { contractor: true, offerings: { include: { offering: true } } },
  });

  return (
    <div>
      <PageHeader
        title="Sales opportunities"
        description="Our pipeline to sell Turnkey — not the Network Opportunities managed service."
        actions={<Button href="/admin/opportunities/new">New opportunity</Button>}
      />
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line bg-cream/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">Opportunity</th>
              <th className="px-3 py-3">Contractor</th>
              <th className="px-3 py-3">Stage</th>
              <th className="px-3 py-3">Value</th>
              <th className="px-3 py-3">Offerings</th>
            </tr>
          </thead>
          <tbody>
            {opportunities.map((row) => (
              <tr key={row.id} className="border-b border-line/70">
                <td className="px-3 py-3">
                  <a href={`/admin/opportunities/${row.id}`} className="font-medium hover:underline">
                    {row.name}
                  </a>
                </td>
                <td className="px-3 py-3">{row.contractor.companyName}</td>
                <td className="px-3 py-3">
                  <Badge>{opportunityStageLabels[row.stage]}</Badge>
                </td>
                <td className="px-3 py-3">{money(row.estimatedValueCents)}</td>
                <td className="px-3 py-3 text-muted">
                  {row.offerings.map((link) => link.offering.name).join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
