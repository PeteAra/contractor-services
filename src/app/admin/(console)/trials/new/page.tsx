import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { trialStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { createTrial } from "../actions";
import { TrialStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

export default async function NewTrialPage({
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
      <PageHeader title="New trial" description="A trial is a tracked experiment, not an automated product install." />
      <form action={createTrial} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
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
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Start">
            <TextInput name="startedAt" type="date" />
          </Field>
          <Field label="End">
            <TextInput name="endsAt" type="date" />
          </Field>
        </div>
        <Field label="Status">
          <Select name="status" defaultValue={TrialStatus.ACTIVE}>
            {Object.entries(trialStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Result / setup notes">
          <TextArea name="resultNotes" placeholder="How this trial is being fulfilled (vendor, spreadsheet, manual)…" />
        </Field>
        <Button type="submit">Create trial</Button>
      </form>
    </div>
  );
}
