import { notFound } from "next/navigation";
import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { dollarsFromCents, inputDate } from "@/lib/format";
import { subscriptionStatusLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { updateSubscription } from "../actions";

export const dynamic = "force-dynamic";

export default async function SubscriptionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const subscription = await prisma.subscription.findUnique({
    where: { id },
    include: { contractor: true, offering: true, trial: true },
  });
  if (!subscription) notFound();

  return (
    <div>
      <PageHeader
        title={`${subscription.offering.name} subscription`}
        description={subscription.contractor.companyName}
      />
      <form action={updateSubscription} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <input type="hidden" name="id" value={subscription.id} />
        <Field label="Status">
          <Select name="status" defaultValue={subscription.status}>
            {Object.entries(subscriptionStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="MRR $">
          <TextInput
            name="mrr"
            type="number"
            step="0.01"
            defaultValue={dollarsFromCents(subscription.mrrCents)}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Started">
            <TextInput name="startedAt" type="date" defaultValue={inputDate(subscription.startedAt)} />
          </Field>
          <Field label="Cancelled">
            <TextInput name="cancelledAt" type="date" defaultValue={inputDate(subscription.cancelledAt)} />
          </Field>
        </div>
        <Field label="Notes">
          <TextArea name="notes" defaultValue={subscription.notes} />
        </Field>
        {subscription.trial ? (
          <p className="text-sm text-muted">
            Converted from{" "}
            <a href={`/admin/trials/${subscription.trial.id}`} className="text-forest hover:underline">
              trial
            </a>
            .
          </p>
        ) : null}
        <Button type="submit">Save</Button>
      </form>
    </div>
  );
}
