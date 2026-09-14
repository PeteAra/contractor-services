import { Button, PageHeader } from "@/components/ui";
import { dateLabel } from "@/lib/format";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function FeedbackPage() {
  const feedback = await prisma.feedback.findMany({
    orderBy: { createdAt: "desc" },
    include: { contractor: true, offering: true },
  });

  return (
    <div>
      <PageHeader
        title="Feedback"
        description="What contractors actually say — the other half of demand metrics."
        actions={<Button href="/admin/feedback/new">Add feedback</Button>}
      />
      <ul className="space-y-4">
        {feedback.map((item) => (
          <li key={item.id} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-sm text-muted">
              <a href={`/admin/contractors/${item.contractorId}`} className="font-medium text-ink hover:underline">
                {item.contractor.companyName}
              </a>
              {item.offering ? ` · ${item.offering.name}` : ""} · {item.rating}/5 ·{" "}
              {dateLabel(item.createdAt)}
            </p>
            <p className="mt-2 leading-6">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
