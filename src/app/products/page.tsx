import { OfferingCard } from "@/components/OfferingCard";
import { PublicShell } from "@/components/PublicShell";
import { PageHeader } from "@/components/ui";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Product modules" };

export default async function ProductsPage() {
  const products = await prisma.offering.findMany({
    where: { type: "PRODUCT", isPublic: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <PageHeader
          title="Product modules"
          description="Software we can sell, trial, and eventually operate. Each module is defined now. The engines behind them wait on evidence."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((offering) => (
            <OfferingCard key={offering.id} offering={offering} />
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
