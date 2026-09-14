"use server";

import { TrialStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { formDate, formString } from "@/lib/format";

export async function createTrial(formData: FormData) {
  const startedAt = formDate(formData, "startedAt") ?? new Date();
  const endsAt = formDate(formData, "endsAt") ?? new Date(startedAt.getTime() + 14 * 86400000);
  const created = await prisma.trial.create({
    data: {
      contractorId: formString(formData, "contractorId"),
      offeringId: formString(formData, "offeringId"),
      startedAt,
      endsAt,
      status: formString(formData, "status") as TrialStatus,
      resultNotes: formString(formData, "resultNotes"),
    },
  });
  redirect(`/admin/trials/${created.id}`);
}

export async function updateTrial(formData: FormData) {
  const id = formString(formData, "id");
  const startedAt = formDate(formData, "startedAt") ?? new Date();
  const endsAt = formDate(formData, "endsAt") ?? startedAt;
  await prisma.trial.update({
    where: { id },
    data: {
      startedAt,
      endsAt,
      status: formString(formData, "status") as TrialStatus,
      resultNotes: formString(formData, "resultNotes"),
    },
  });
  revalidatePath("/admin/trials");
  revalidatePath("/admin");
  redirect(`/admin/trials/${id}`);
}

export async function convertTrial(formData: FormData) {
  const id = formString(formData, "id");
  const trial = await prisma.trial.findUnique({ where: { id } });
  if (!trial) redirect("/admin/trials");
  const offering = await prisma.offering.findUnique({ where: { id: trial.offeringId } });
  const subscription = await prisma.subscription.create({
    data: {
      contractorId: trial.contractorId,
      offeringId: trial.offeringId,
      status: "ACTIVE",
      mrrCents: offering?.monthlyPriceCents ?? 0,
      startedAt: new Date(),
      trialId: trial.id,
      notes: "Converted from trial.",
    },
  });
  await prisma.trial.update({
    where: { id },
    data: { status: "CONVERTED" },
  });
  await prisma.contractor.update({
    where: { id: trial.contractorId },
    data: { status: "CUSTOMER" },
  });
  revalidatePath("/admin");
  redirect(`/admin/subscriptions/${subscription.id}`);
}
