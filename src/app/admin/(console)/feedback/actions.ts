"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { formInt, formString } from "@/lib/format";

export async function createFeedback(formData: FormData) {
  await prisma.feedback.create({
    data: {
      contractorId: formString(formData, "contractorId"),
      offeringId: formString(formData, "offeringId") || null,
      rating: formInt(formData, "rating") ?? 3,
      body: formString(formData, "body"),
    },
  });
  revalidatePath("/admin/feedback");
  revalidatePath("/admin");
  redirect("/admin/feedback");
}
