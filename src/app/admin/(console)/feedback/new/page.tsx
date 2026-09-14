import { Button, Field, PageHeader, Select, TextArea } from "@/components/ui";
import { prisma } from "@/lib/db";
import { createFeedback } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewFeedbackPage({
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
      <PageHeader title="Record feedback" />
      <form action={createFeedback} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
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
        <Field label="Offering (optional)">
          <Select name="offeringId" defaultValue="">
            <option value="">General</option>
            {offerings.map((row) => (
              <option key={row.id} value={row.id}>
                {row.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Rating">
          <Select name="rating" defaultValue="5">
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="What they said">
          <TextArea name="body" required />
        </Field>
        <Button type="submit">Save</Button>
      </form>
    </div>
  );
}
