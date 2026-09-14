import { Badge, PageHeader } from "@/components/ui";
import { dateLabel, money, percent } from "@/lib/format";
import {
  implementationLabels,
  investmentLabels,
  validationLabels,
} from "@/lib/labels";
import { getDashboardStats, getOfferingMetrics } from "@/lib/metrics";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, metrics, recentInterest] = await Promise.all([
    getDashboardStats(),
    getOfferingMetrics(),
    prisma.interest.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { contractor: true, offering: true },
    }),
  ]);

  const leader = metrics[0];

  return (
    <div>
      <PageHeader
        title="What should we build next?"
        description="Demand, trials, conversion, and placeholder revenue — not a feature backlog — decide engineering investment."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ["Contractors", String(stats.contractors)],
          ["Interest signals", String(stats.interests)],
          ["Open pipeline", String(stats.openOpportunities)],
          ["Open trials", String(stats.openTrials)],
          ["Placeholder MRR", money(stats.mrrCents)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-line bg-white px-4 py-4">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
            <p className="mt-2 serif text-3xl">{value}</p>
          </div>
        ))}
      </div>

      {leader ? (
        <p className="mt-6 rounded-xl border border-copper/30 bg-white px-4 py-3 text-sm">
          Highest build score right now:{" "}
          <a href={`/admin/offerings/${leader.offering.id}`} className="font-medium text-copper">
            {leader.offering.name}
          </a>{" "}
          ({leader.interested} interested · {leader.paying} paying · score{" "}
          {Math.round(leader.buildScore)}). Score weights interest, trials, paying customers, and
          strategic importance against technical complexity. Thresholds are not hardcoded.
        </p>
      ) : null}

      <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-line bg-cream/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">Offering</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Interested</th>
              <th className="px-3 py-3">Trials</th>
              <th className="px-3 py-3">Conv.</th>
              <th className="px-3 py-3">Paying</th>
              <th className="px-3 py-3">MRR</th>
              <th className="px-3 py-3">Margin</th>
              <th className="px-3 py-3">Score</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((row) => (
              <tr key={row.offering.id} className="border-b border-line/70 last:border-0">
                <td className="px-3 py-3">
                  <a href={`/admin/offerings/${row.offering.id}`} className="font-medium hover:underline">
                    {row.offering.name}
                  </a>
                  <p className="text-xs text-muted">
                    {row.offering.type === "PRODUCT" ? "Product" : "Service"}
                  </p>
                </td>
                <td className="px-3 py-3">
                  <Badge>{validationLabels[row.offering.validationStatus]}</Badge>
                  <p className="mt-1 text-xs text-muted">
                    {implementationLabels[row.offering.implementationStatus]}
                  </p>
                </td>
                <td className="px-3 py-3">{row.interested}</td>
                <td className="px-3 py-3">
                  {row.trials}
                  <span className="text-muted"> / {row.convertedTrials} conv</span>
                </td>
                <td className="px-3 py-3">{percent(row.conversionRate)}</td>
                <td className="px-3 py-3">{row.paying}</td>
                <td className="px-3 py-3">{money(row.mrrCents)}</td>
                <td className="px-3 py-3">
                  {row.offering.estimatedGrossMarginPct != null
                    ? `${row.offering.estimatedGrossMarginPct}%`
                    : "—"}
                </td>
                <td className="px-3 py-3 font-medium">{Math.round(row.buildScore)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-xl">Recent interest</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {recentInterest.map((item) => (
              <li key={item.id} className="border-b border-line/70 pb-3 last:border-0">
                <a href={`/admin/contractors/${item.contractorId}`} className="font-medium hover:underline">
                  {item.contractor.companyName}
                </a>{" "}
                → {item.offering.name}
                <p className="text-xs text-muted">{dateLabel(item.createdAt)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-xl">How to read this</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
            <li>Validation moves IDEA → DEFINED → VALIDATING → PILOT → ACTIVE → SCALING.</li>
            <li>Implementation stays PLACEHOLDER until a vendor integration is justified.</li>
            <li>
              Investment stage follows {investmentLabels.MANUAL_THIRD_PARTY.split(" · ")[0]} through
              proprietary — never skip ahead because the catalog lists a feature.
            </li>
            <li>MRR is a placeholder. There is no Stripe connection yet.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
