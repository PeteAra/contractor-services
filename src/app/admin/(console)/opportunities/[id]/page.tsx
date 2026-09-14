import { notFound } from "next/navigation";
import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { dollarsFromCents, inputDate } from "@/lib/format";
import { opportunityStageLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { updateOpportunity } from "../actions";
import { addActivity } from "../../contractors/actions";
import { ActivityType } from "@prisma/client";
import { activityTypeLabels } from "@/lib/labels";

export const dynamic = "force-dynamic";

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [opportunity, offerings] = await Promise.all([
    prisma.opportunity.findUnique({
      where: { id },
      include: {
        contractor: true,
        offerings: true,
        activities: { orderBy: { occurredAt: "desc" } },
      },
    }),
    prisma.offering.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!opportunity) notFound();
  const selected = new Set(opportunity.offerings.map((link) => link.offeringId));

  return (
    <div className="space-y-8">
      <PageHeader
        title={opportunity.name}
        description={opportunity.contractor.companyName}
      />
      <form action={updateOpportunity} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <input type="hidden" name="id" value={opportunity.id} />
        <Field label="Name">
          <TextInput name="name" required defaultValue={opportunity.name} />
        </Field>
        <Field label="Stage">
          <Select name="stage" defaultValue={opportunity.stage}>
            {Object.entries(opportunityStageLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Estimated monthly value $">
          <TextInput
            name="estimatedValue"
            type="number"
            step="0.01"
            defaultValue={dollarsFromCents(opportunity.estimatedValueCents)}
          />
        </Field>
        <Field label="Offerings">
          <div className="grid gap-2 rounded-md border border-line p-3">
            {offerings.map((offering) => (
              <label key={offering.id} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="offeringIds"
                  value={offering.id}
                  defaultChecked={selected.has(offering.id)}
                />
                {offering.name}
              </label>
            ))}
          </div>
        </Field>
        <Field label="Next action">
          <TextInput name="nextAction" defaultValue={opportunity.nextAction} />
        </Field>
        <Field label="Next action date">
          <TextInput name="nextActionAt" type="date" defaultValue={inputDate(opportunity.nextActionAt)} />
        </Field>
        <Field label="Notes">
          <TextArea name="notes" defaultValue={opportunity.notes} />
        </Field>
        <Button type="submit">Save</Button>
      </form>

      <div className="max-w-xl rounded-2xl border border-line bg-white p-6">
        <h2 className="text-xl">Activity</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {opportunity.activities.map((item) => (
            <li key={item.id}>{item.body}</li>
          ))}
        </ul>
        <form action={addActivity} className="mt-4 space-y-3">
          <input type="hidden" name="contractorId" value={opportunity.contractorId} />
          <input type="hidden" name="opportunityId" value={opportunity.id} />
          <Field label="Type">
            <Select name="type" defaultValue={ActivityType.NOTE}>
              {Object.entries(activityTypeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Note">
            <TextArea name="body" required />
          </Field>
          <Button type="submit" variant="ghost">
            Log activity
          </Button>
        </form>
      </div>
    </div>
  );
}
