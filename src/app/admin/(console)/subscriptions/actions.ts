"use server";

import { SubscriptionStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { formCentsFromDollars, formDate, formString } from "@/lib/format";

export async function createSubscription(formData: FormData) {
  const startedAt = formDate(formData, "startedAt") ?? new Date();
  const created = await prisma.subscription.create({
    data: {
      contractorId: formString(formData, "contractorId"),
      offeringId: formString(formData, "offeringId"),
      status: formString(formData, "status") as SubscriptionStatus,
      mrrCents: formCentsFromDollars(formData, "mrr") ?? 0,
      startedAt,
      cancelledAt: formDate(formData, "cancelledAt"),
      notes: formString(formData, "notes"),
      trialId: formString(formData, "trialId") || null,
    },
  });
  redirect(`/admin/subscriptions/${created.id}`);
}

export async function updateSubscription(formData: FormData) {
  const id = formString(formData, "id");
  const startedAt = formDate(formData, "startedAt") ?? new Date();
  await prisma.subscription.update({
    where: { id },
    data: {
      status: formString(formData, "status") as SubscriptionStatus,
      mrrCents: formCentsFromDollars(formData, "mrr") ?? 0,
      startedAt,
      cancelledAt: formDate(formData, "cancelledAt"),
      notes: formString(formData, "notes"),
    },
  });
  revalidatePath("/admin/subscriptions");
  revalidatePath("/admin");
  redirect(`/admin/subscriptions/${id}`);
}
