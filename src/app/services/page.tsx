import { OfferingCard } from "@/components/OfferingCard";
import { PublicShell } from "@/components/PublicShell";
import { PageHeader } from "@/components/ui";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Managed services" };

export default async function ServicesPage() {
  const services = await prisma.offering.findMany({
    where: { type: "MANAGED_SERVICE", isPublic: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <PageHeader
          title="Managed services"
          description="Work our team does with existing tools. Tracked like products: interest, trials, subscriptions, and whether contractors will pay."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((offering) => (
            <OfferingCard key={offering.id} offering={offering} />
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
