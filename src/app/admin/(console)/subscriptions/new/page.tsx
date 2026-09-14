import { SubscriptionStatus } from "@prisma/client";
import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { subscriptionStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { createSubscription } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewSubscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ contractorId?: string; offeringId?: string }>;
}) {
  const params = await searchParams;
  const [contractors, offerings] = await Promise.all([
    prisma.contractor.findMany({ orderBy: { companyName: "asc" } }),
    prisma.offering.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div>
      <PageHeader title="New subscription" description="Record that they are paying — do not charge a card here." />
      <form action={createSubscription} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <Field label="Contractor">
          <Select name="contractorId" required defaultValue={params.contractorId}>
            <option value="">Select…</option>
            {contractors.map((row) => (
              <option key={row.id} value={row.id}>
                {row.companyName}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Offering">
          <Select name="offeringId" required defaultValue={params.offeringId}>
            <option value="">Select…</option>
            {offerings.map((row) => (
              <option key={row.id} value={row.id}>
                {row.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Status">
          <Select name="status" defaultValue={SubscriptionStatus.ACTIVE}>
            {Object.entries(subscriptionStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="MRR $">
          <TextInput name="mrr" type="number" step="0.01" defaultValue="0" />
        </Field>
        <Field label="Started">
          <TextInput name="startedAt" type="date" />
        </Field>
        <Field label="Notes">
          <TextArea name="notes" />
        </Field>
        <Button type="submit">Create</Button>
      </form>
    </div>
  );
}
