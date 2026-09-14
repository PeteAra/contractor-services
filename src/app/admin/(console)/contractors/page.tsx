import { Badge, Button, PageHeader } from "@/components/ui";
import { contractorStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ContractorsPage() {
  const contractors = await prisma.contractor.findMany({
    orderBy: { updatedAt: "desc" },
    include: { _count: { select: { interests: true, trials: true, subscriptions: true } } },
  });

  return (
    <div>
      <PageHeader
        title="Contractors"
        description="Prospects, trial accounts, and customers. They do not log in — this is our book."
        actions={<Button href="/admin/contractors/new">New contractor</Button>}
      />
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line bg-cream/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">Company</th>
              <th className="px-3 py-3">Trade</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Interest</th>
              <th className="px-3 py-3">Trials</th>
              <th className="px-3 py-3">Subs</th>
            </tr>
          </thead>
          <tbody>
            {contractors.map((row) => (
              <tr key={row.id} className="border-b border-line/70">
                <td className="px-3 py-3">
                  <a href={`/admin/contractors/${row.id}`} className="font-medium hover:underline">
                    {row.companyName}
                  </a>
                  <p className="text-xs text-muted">{row.contactName}</p>
                </td>
                <td className="px-3 py-3">{row.trade || "—"}</td>
                <td className="px-3 py-3">
                  <Badge>{contractorStatusLabels[row.status]}</Badge>
                </td>
                <td className="px-3 py-3">{row._count.interests}</td>
                <td className="px-3 py-3">{row._count.trials}</td>
                <td className="px-3 py-3">{row._count.subscriptions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
