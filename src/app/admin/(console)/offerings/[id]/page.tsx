import { notFound } from "next/navigation";
import { Badge, Button, PageHeader } from "@/components/ui";
import { money, percent } from "@/lib/format";
import { prisma } from "@/lib/db";
import { OfferingForm } from "../OfferingForm";
import { deleteOffering } from "../actions";
import { getOfferingMetrics } from "@/lib/metrics";

export const dynamic = "force-dynamic";

export default async function OfferingEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const offering = await prisma.offering.findUnique({
    where: { id },
    include: {
      _count: { select: { interests: true, trials: true, subscriptions: true, feedback: true } },
    },
  });
  if (!offering) notFound();
  const metrics = (await getOfferingMetrics()).find((row) => row.offering.id === id);

  return (
    <div>
      <PageHeader
        title={offering.name}
        description={offering.tagline}
        actions={
          <form action={deleteOffering}>
            <input type="hidden" name="id" value={offering.id} />
            <Button type="submit" variant="danger">
              Delete
            </Button>
          </form>
        }
      />
      <div className="mb-8 grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-line bg-white p-4 text-sm">
          Interest <strong className="ml-1">{offering._count.interests}</strong>
        </div>
        <div className="rounded-xl border border-line bg-white p-4 text-sm">
          Trials <strong className="ml-1">{offering._count.trials}</strong>
        </div>
        <div className="rounded-xl border border-line bg-white p-4 text-sm">
          Paying <strong className="ml-1">{metrics?.paying ?? 0}</strong>
        </div>
        <div className="rounded-xl border border-line bg-white p-4 text-sm">
          MRR <strong className="ml-1">{money(metrics?.mrrCents)}</strong>
          {metrics?.conversionRate != null ? (
            <span className="ml-2 text-muted">conv {percent(metrics.conversionRate)}</span>
          ) : null}
        </div>
      </div>
      <Badge>{offering.slug}</Badge>
      <div className="mt-6">
        <OfferingForm offering={offering} />
      </div>
    </div>
  );
}
