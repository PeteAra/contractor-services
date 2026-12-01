"use server";

import { InterestSource } from "@prisma/client";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { formString } from "@/lib/format";

const schema = z.object({
  companyName: z.string().min(2),
  contactName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  trade: z.string().optional(),
  serviceArea: z.string().optional(),
  offeringId: z.string().optional(),
  notes: z.string().optional(),
});

export async function submitInterest(formData: FormData) {
  const parsed = schema.safeParse({
    companyName: formString(formData, "companyName"),
    contactName: formString(formData, "contactName"),
    email: formString(formData, "email"),
    phone: formString(formData, "phone"),
    trade: formString(formData, "trade"),
    serviceArea: formString(formData, "serviceArea"),
    offeringId: formString(formData, "offeringId") || undefined,
    notes: formString(formData, "notes"),
  });

  if (!parsed.success) {
    redirect("/interest?error=1");
  }

  const data = parsed.data;
  const offering = data.offeringId
    ? await prisma.offering.findUnique({ where: { id: data.offeringId } })
    : null;

  if (data.offeringId && (!offering || !offering.isPublic)) {
    redirect("/interest?error=1");
  }

  const existing = await prisma.contractor.findFirst({
    where: { email: { equals: data.email } },
  });

  const contractor =
    existing ??
    (await prisma.contractor.create({
      data: {
        companyName: data.companyName,
        contactName: data.contactName,
        email: data.email,
        phone: data.phone ?? "",
        trade: data.trade ?? "",
        serviceArea: data.serviceArea ?? "",
        status: "PROSPECT",
        notes: "Created from public contact form.",
      },
    }));

  if (existing) {
    await prisma.contractor.update({
      where: { id: existing.id },
      data: {
        companyName: data.companyName,
        contactName: data.contactName,
        phone: data.phone || existing.phone,
        trade: data.trade || existing.trade,
        serviceArea: data.serviceArea || existing.serviceArea,
      },
    });
  }

  if (offering) {
    await prisma.interest.create({
      data: {
        contractorId: contractor.id,
        offeringId: offering.id,
        source: InterestSource.WEB_FORM,
        notes: data.notes ?? "",
      },
    });
  }

  const topic = offering ? offering.name : "a general conversation";
  await prisma.activity.create({
    data: {
      contractorId: contractor.id,
      type: "NOTE",
      body: `Web inquiry about ${topic}${data.notes ? `: ${data.notes}` : ""}`,
    },
  });

  redirect("/interest?sent=1");
}
