import { notFound } from "next/navigation";
import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { inputDate } from "@/lib/format";
import { trialStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { convertTrial, updateTrial } from "../actions";

export const dynamic = "force-dynamic";

export default async function TrialDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trial = await prisma.trial.findUnique({
    where: { id },
    include: { contractor: true, offering: true, subscription: true },
  });
  if (!trial) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${trial.offering.name} trial`}
        description={trial.contractor.companyName}
        actions={
          trial.status !== "CONVERTED" && !trial.subscription ? (
            <form action={convertTrial}>
              <input type="hidden" name="id" value={trial.id} />
              <Button type="submit">Convert to subscription</Button>
            </form>
          ) : trial.subscription ? (
            <Button href={`/admin/subscriptions/${trial.subscription.id}`} variant="secondary">
              View subscription
            </Button>
          ) : null
        }
      />
      <form action={updateTrial} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <input type="hidden" name="id" value={trial.id} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Start">
            <TextInput name="startedAt" type="date" defaultValue={inputDate(trial.startedAt)} />
          </Field>
          <Field label="End">
            <TextInput name="endsAt" type="date" defaultValue={inputDate(trial.endsAt)} />
          </Field>
        </div>
        <Field label="Status">
          <Select name="status" defaultValue={trial.status}>
            {Object.entries(trialStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Results">
          <TextArea name="resultNotes" defaultValue={trial.resultNotes} />
        </Field>
        <Button type="submit">Save trial</Button>
      </form>
    </div>
  );
}
