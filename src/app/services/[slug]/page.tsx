import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingDetail } from "@/components/OfferingDetail";
import { PublicShell } from "@/components/PublicShell";
import { categorySlugs } from "@/lib/categories";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offering = await prisma.offering.findFirst({
    where: { slug, isPublic: true },
  });
  if (!offering) return { title: "Not found" };
  return {
    title: offering.name,
    description: offering.tagline,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if ((categorySlugs as string[]).includes(slug)) notFound();

  const offering = await prisma.offering.findFirst({
    where: { slug, isPublic: true },
  });
  if (!offering) notFound();

  return (
    <PublicShell>
      <OfferingDetail offering={offering} />
    </PublicShell>
  );
}
