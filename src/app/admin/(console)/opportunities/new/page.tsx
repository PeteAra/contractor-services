import { OpportunityStage } from "@prisma/client";
import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { opportunityStageLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { createOpportunity } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewOpportunityPage({
  searchParams,
}: {
  searchParams: Promise<{ contractorId?: string }>;
}) {
  const params = await searchParams;
  const [contractors, offerings] = await Promise.all([
    prisma.contractor.findMany({ orderBy: { companyName: "asc" } }),
    prisma.offering.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div>
      <PageHeader title="New opportunity" />
      <form action={createOpportunity} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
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
        <Field label="Name">
          <TextInput name="name" required />
        </Field>
        <Field label="Stage">
          <Select name="stage" defaultValue={OpportunityStage.NEW}>
            {Object.entries(opportunityStageLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Estimated monthly value $">
          <TextInput name="estimatedValue" type="number" step="0.01" />
        </Field>
        <Field label="Offerings">
          <div className="grid gap-2 rounded-md border border-line p-3">
            {offerings.map((offering) => (
              <label key={offering.id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="offeringIds" value={offering.id} />
                {offering.name}
              </label>
            ))}
          </div>
        </Field>
        <Field label="Next action">
          <TextInput name="nextAction" />
        </Field>
        <Field label="Next action date">
          <TextInput name="nextActionAt" type="date" />
        </Field>
        <Field label="Notes">
          <TextArea name="notes" />
        </Field>
        <Button type="submit">Create</Button>
      </form>
    </div>
  );
}
