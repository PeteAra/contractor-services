import { Badge, Button, PageHeader } from "@/components/ui";
import { dateLabel } from "@/lib/format";
import { trialStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function TrialsPage() {
  const trials = await prisma.trial.findMany({
    orderBy: { startedAt: "desc" },
    include: { contractor: true, offering: true },
  });

  return (
    <div>
      <PageHeader
        title="Trials"
        description="Fulfill with existing tools. Record what happened. Convert only when they stay."
        actions={<Button href="/admin/trials/new">New trial</Button>}
      />
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line bg-cream/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">Contractor</th>
              <th className="px-3 py-3">Offering</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Window</th>
            </tr>
          </thead>
          <tbody>
            {trials.map((row) => (
              <tr key={row.id} className="border-b border-line/70">
                <td className="px-3 py-3">
                  <a href={`/admin/trials/${row.id}`} className="font-medium hover:underline">
                    {row.contractor.companyName}
                  </a>
                </td>
                <td className="px-3 py-3">{row.offering.name}</td>
                <td className="px-3 py-3">
                  <Badge>{trialStatusLabels[row.status]}</Badge>
                </td>
                <td className="px-3 py-3 text-muted">
                  {dateLabel(row.startedAt)} – {dateLabel(row.endsAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
