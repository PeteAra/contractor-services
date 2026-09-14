"use server";

import { OpportunityStage } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { formCentsFromDollars, formDate, formString } from "@/lib/format";

export async function createOpportunity(formData: FormData) {
  const offeringIds = formData.getAll("offeringIds").map(String).filter(Boolean);
  const created = await prisma.opportunity.create({
    data: {
      contractorId: formString(formData, "contractorId"),
      name: formString(formData, "name"),
      stage: formString(formData, "stage") as OpportunityStage,
      estimatedValueCents: formCentsFromDollars(formData, "estimatedValue"),
      nextAction: formString(formData, "nextAction"),
      nextActionAt: formDate(formData, "nextActionAt"),
      notes: formString(formData, "notes"),
      offerings: {
        create: offeringIds.map((offeringId) => ({ offeringId })),
      },
    },
  });
  redirect(`/admin/opportunities/${created.id}`);
}

export async function updateOpportunity(formData: FormData) {
  const id = formString(formData, "id");
  const offeringIds = formData.getAll("offeringIds").map(String).filter(Boolean);
  await prisma.opportunityOffering.deleteMany({ where: { opportunityId: id } });
  await prisma.opportunity.update({
    where: { id },
    data: {
      name: formString(formData, "name"),
      stage: formString(formData, "stage") as OpportunityStage,
      estimatedValueCents: formCentsFromDollars(formData, "estimatedValue"),
      nextAction: formString(formData, "nextAction"),
      nextActionAt: formDate(formData, "nextActionAt"),
      notes: formString(formData, "notes"),
      offerings: {
        create: offeringIds.map((offeringId) => ({ offeringId })),
      },
    },
  });
  revalidatePath("/admin/opportunities");
  redirect(`/admin/opportunities/${id}`);
}
