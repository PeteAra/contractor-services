import { Badge, Button, PageHeader } from "@/components/ui";
import { money } from "@/lib/format";
import { subscriptionStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SubscriptionsPage() {
  const subscriptions = await prisma.subscription.findMany({
    orderBy: { startedAt: "desc" },
    include: { contractor: true, offering: true },
  });

  return (
    <div>
      <PageHeader
        title="Subscriptions"
        description="Placeholder MRR. No payment processor is connected."
        actions={<Button href="/admin/subscriptions/new">New subscription</Button>}
      />
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line bg-cream/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">Contractor</th>
              <th className="px-3 py-3">Offering</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">MRR</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((row) => (
              <tr key={row.id} className="border-b border-line/70">
                <td className="px-3 py-3">
                  <a href={`/admin/subscriptions/${row.id}`} className="font-medium hover:underline">
                    {row.contractor.companyName}
                  </a>
                </td>
                <td className="px-3 py-3">{row.offering.name}</td>
                <td className="px-3 py-3">
                  <Badge>{subscriptionStatusLabels[row.status]}</Badge>
                </td>
                <td className="px-3 py-3">{money(row.mrrCents)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
