import { Badge, PageHeader } from "@/components/ui";
import { dateLabel } from "@/lib/format";
import { activityTypeLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ActivitiesPage() {
  const activities = await prisma.activity.findMany({
    orderBy: { occurredAt: "desc" },
    take: 80,
    include: { contractor: true, opportunity: true },
  });

  return (
    <div>
      <PageHeader
        title="Sales activity"
        description="Log calls, emails, demos, and notes from a contractor or opportunity record."
      />
      <ul className="space-y-3">
        {activities.map((item) => (
          <li key={item.id} className="rounded-xl border border-line bg-white px-5 py-4 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="muted">{activityTypeLabels[item.type]}</Badge>
              <a href={`/admin/contractors/${item.contractorId}`} className="font-medium hover:underline">
                {item.contractor.companyName}
              </a>
              <span className="text-muted">{dateLabel(item.occurredAt)}</span>
            </div>
            <p className="mt-2 leading-6">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
