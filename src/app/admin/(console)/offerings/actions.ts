"use server";

import {
  Complexity,
  ImplementationStatus,
  InvestmentStage,
  OfferingType,
  ValidationStatus,
} from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import {
  formCentsFromDollars,
  formFloat,
  formInt,
  formString,
  linesToArray,
} from "@/lib/format";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function offeringFromForm(form: FormData) {
  const name = formString(form, "name");
  const slug = slugify(formString(form, "slug") || name);
  return {
    type: formString(form, "type") as OfferingType,
    slug,
    name,
    tagline: formString(form, "tagline"),
    description: formString(form, "description"),
    targetCustomer: formString(form, "targetCustomer"),
    problemSolved: formString(form, "problemSolved") || null,
    whatWeDo: formString(form, "whatWeDo") || null,
    features: linesToArray(formString(form, "features")),
    featureRoadmap: linesToArray(formString(form, "featureRoadmap")),
    pricingPlaceholder: formString(form, "pricingPlaceholder"),
    pricingNotes: formString(form, "pricingNotes"),
    monthlyPriceCents: formCentsFromDollars(form, "monthlyPrice"),
    trialCapable: form.get("trialCapable") === "on",
    trialDurationDays: formInt(form, "trialDurationDays") ?? 14,
    dependencies: formString(form, "dependencies"),
    potentialIntegrations: formString(form, "potentialIntegrations"),
    providerPlaceholder: formString(form, "providerPlaceholder"),
    requiredTools: formString(form, "requiredTools"),
    humanLaborRequirements: formString(form, "humanLaborRequirements"),
    automationOpportunities: formString(form, "automationOpportunities"),
    implementationStatus: formString(form, "implementationStatus") as ImplementationStatus,
    validationStatus: formString(form, "validationStatus") as ValidationStatus,
    investmentStage: formString(form, "investmentStage") as InvestmentStage,
    technicalComplexity: formString(form, "technicalComplexity") as Complexity,
    strategicImportance: formString(form, "strategicImportance") as Complexity,
    estimatedGrossMarginPct: formInt(form, "estimatedGrossMarginPct"),
    thirdPartyCostNotes: formString(form, "thirdPartyCostNotes"),
    estimatedThirdPartyCostCents: formCentsFromDollars(form, "estimatedThirdPartyCost"),
    estimatedLaborHoursPerMonth: formFloat(form, "estimatedLaborHoursPerMonth"),
    manualEffortNotes: formString(form, "manualEffortNotes"),
    isPublic: form.get("isPublic") === "on",
    sortOrder: formInt(form, "sortOrder") ?? 0,
  };
}

export async function createOffering(formData: FormData) {
  const data = offeringFromForm(formData);
  const created = await prisma.offering.create({ data });
  revalidatePath("/");
  redirect(`/admin/offerings/${created.id}`);
}

export async function updateOffering(formData: FormData) {
  const id = formString(formData, "id");
  const data = offeringFromForm(formData);
  await prisma.offering.update({ where: { id }, data });
  revalidatePath("/");
  revalidatePath("/admin");
  redirect(`/admin/offerings/${id}`);
}

export async function deleteOffering(formData: FormData) {
  const id = formString(formData, "id");
  await prisma.offering.delete({ where: { id } });
  revalidatePath("/");
  redirect("/admin/offerings");
}
