"use server";

import { ActivityType, ContractorStatus, InterestSource } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { formString } from "@/lib/format";

export async function createContractor(formData: FormData) {
  const created = await prisma.contractor.create({
    data: {
      companyName: formString(formData, "companyName"),
      contactName: formString(formData, "contactName"),
      email: formString(formData, "email"),
      phone: formString(formData, "phone"),
      trade: formString(formData, "trade"),
      serviceArea: formString(formData, "serviceArea"),
      website: formString(formData, "website"),
      status: formString(formData, "status") as ContractorStatus,
      notes: formString(formData, "notes"),
    },
  });
  redirect(`/admin/contractors/${created.id}`);
}

export async function updateContractor(formData: FormData) {
  const id = formString(formData, "id");
  await prisma.contractor.update({
    where: { id },
    data: {
      companyName: formString(formData, "companyName"),
      contactName: formString(formData, "contactName"),
      email: formString(formData, "email"),
      phone: formString(formData, "phone"),
      trade: formString(formData, "trade"),
      serviceArea: formString(formData, "serviceArea"),
      website: formString(formData, "website"),
      status: formString(formData, "status") as ContractorStatus,
      notes: formString(formData, "notes"),
    },
  });
  revalidatePath(`/admin/contractors/${id}`);
  redirect(`/admin/contractors/${id}`);
}

export async function addInterest(formData: FormData) {
  const contractorId = formString(formData, "contractorId");
  await prisma.interest.create({
    data: {
      contractorId,
      offeringId: formString(formData, "offeringId"),
      source: formString(formData, "source") as InterestSource,
      notes: formString(formData, "notes"),
    },
  });
  revalidatePath(`/admin/contractors/${contractorId}`);
  revalidatePath("/admin");
}

export async function addActivity(formData: FormData) {
  const contractorId = formString(formData, "contractorId");
  const opportunityId = formString(formData, "opportunityId") || null;
  await prisma.activity.create({
    data: {
      contractorId,
      opportunityId,
      type: formString(formData, "type") as ActivityType,
      body: formString(formData, "body"),
    },
  });
  revalidatePath(`/admin/contractors/${contractorId}`);
  if (opportunityId) revalidatePath(`/admin/opportunities/${opportunityId}`);
  revalidatePath("/admin/activities");
}
