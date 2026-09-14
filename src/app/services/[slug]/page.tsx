import { notFound } from "next/navigation";
import { OfferingDetail } from "@/components/OfferingDetail";
import { PublicShell } from "@/components/PublicShell";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offering = await prisma.offering.findFirst({
    where: { slug, type: "MANAGED_SERVICE", isPublic: true },
  });
  if (!offering) notFound();

  return (
    <PublicShell>
      <OfferingDetail offering={offering} />
    </PublicShell>
  );
}
