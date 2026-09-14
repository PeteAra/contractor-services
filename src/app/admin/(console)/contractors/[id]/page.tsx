import { notFound } from "next/navigation";
import { ActivityType, InterestSource } from "@prisma/client";
import { Badge, Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { dateLabel, money } from "@/lib/format";
import {
  activityTypeLabels,
  contractorStatusLabels,
  interestSourceLabels,
  subscriptionStatusLabels,
  trialStatusLabels,
} from "@/lib/labels";
import { prisma } from "@/lib/db";
import { addActivity, addInterest, updateContractor } from "../actions";

export const dynamic = "force-dynamic";

export default async function ContractorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [contractor, offerings] = await Promise.all([
    prisma.contractor.findUnique({
      where: { id },
      include: {
        interests: { include: { offering: true }, orderBy: { createdAt: "desc" } },
        opportunities: { orderBy: { updatedAt: "desc" } },
        trials: { include: { offering: true }, orderBy: { startedAt: "desc" } },
        subscriptions: { include: { offering: true }, orderBy: { startedAt: "desc" } },
        feedback: { include: { offering: true }, orderBy: { createdAt: "desc" } },
        activities: { orderBy: { occurredAt: "desc" }, take: 20 },
      },
    }),
    prisma.offering.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!contractor) notFound();

  return (
    <div className="space-y-8">
      <PageHeader
        title={contractor.companyName}
        description={`${contractor.contactName} · ${contractor.email}`}
        actions={
          <>
            <Button href={`/admin/trials/new?contractorId=${contractor.id}`} variant="secondary">
              Start trial
            </Button>
            <Button href={`/admin/subscriptions/new?contractorId=${contractor.id}`}>Add subscription</Button>
          </>
        }
      />

      <form action={updateContractor} className="grid gap-4 rounded-2xl border border-line bg-white p-6 md:grid-cols-2">
        <input type="hidden" name="id" value={contractor.id} />
        <Field label="Company">
          <TextInput name="companyName" defaultValue={contractor.companyName} required />
        </Field>
        <Field label="Contact">
          <TextInput name="contactName" defaultValue={contractor.contactName} required />
        </Field>
        <Field label="Email">
          <TextInput name="email" type="email" defaultValue={contractor.email} required />
        </Field>
        <Field label="Phone">
          <TextInput name="phone" defaultValue={contractor.phone} />
        </Field>
        <Field label="Trade">
          <TextInput name="trade" defaultValue={contractor.trade} />
        </Field>
        <Field label="Service area">
          <TextInput name="serviceArea" defaultValue={contractor.serviceArea} />
        </Field>
        <Field label="Website">
          <TextInput name="website" defaultValue={contractor.website} />
        </Field>
        <Field label="Status">
          <Select name="status" defaultValue={contractor.status}>
            {Object.entries(contractorStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <div className="md:col-span-2">
          <Field label="Notes">
            <TextArea name="notes" defaultValue={contractor.notes} />
          </Field>
        </div>
        <div>
          <Button type="submit">Save contractor</Button>
        </div>
      </form>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="text-xl">Interest</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {contractor.interests.map((item) => (
              <li key={item.id}>
                <a href={`/admin/offerings/${item.offeringId}`} className="font-medium hover:underline">
                  {item.offering.name}
                </a>
                <span className="text-muted">
                  {" "}
                  · {interestSourceLabels[item.source]} · {dateLabel(item.createdAt)}
                </span>
                {item.notes ? <p className="text-muted">{item.notes}</p> : null}
              </li>
            ))}
          </ul>
          <form action={addInterest} className="mt-4 space-y-3 border-t border-line pt-4">
            <input type="hidden" name="contractorId" value={contractor.id} />
            <Field label="Add offering interest">
              <Select name="offeringId" required>
                {offerings.map((offering) => (
                  <option key={offering.id} value={offering.id}>
                    {offering.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Source">
              <Select name="source" defaultValue={InterestSource.SALES_CALL}>
                {Object.entries(interestSourceLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Notes">
              <TextInput name="notes" />
            </Field>
            <Button type="submit" variant="ghost">
              Record interest
            </Button>
          </form>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="text-xl">Activity</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {contractor.activities.map((item) => (
              <li key={item.id}>
                <Badge tone="muted">{activityTypeLabels[item.type]}</Badge>{" "}
                <span className="text-muted">{dateLabel(item.occurredAt)}</span>
                <p className="mt-1">{item.body}</p>
              </li>
            ))}
          </ul>
          <form action={addActivity} className="mt-4 space-y-3 border-t border-line pt-4">
            <input type="hidden" name="contractorId" value={contractor.id} />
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
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="text-xl">Opportunities</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {contractor.opportunities.map((item) => (
              <li key={item.id}>
                <a href={`/admin/opportunities/${item.id}`} className="hover:underline">
                  {item.name}
                </a>
                <span className="text-muted"> · {item.stage}</span>
              </li>
            ))}
          </ul>
          <Button
            href={`/admin/opportunities/new?contractorId=${contractor.id}`}
            variant="ghost"
            className="mt-4"
          >
            New opportunity
          </Button>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="text-xl">Trials</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {contractor.trials.map((item) => (
              <li key={item.id}>
                <a href={`/admin/trials/${item.id}`} className="hover:underline">
                  {item.offering.name}
                </a>
                <span className="text-muted"> · {trialStatusLabels[item.status]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="text-xl">Subscriptions</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {contractor.subscriptions.map((item) => (
              <li key={item.id}>
                <a href={`/admin/subscriptions/${item.id}`} className="hover:underline">
                  {item.offering.name}
                </a>
                <span className="text-muted">
                  {" "}
                  · {subscriptionStatusLabels[item.status]} · {money(item.mrrCents)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl">Feedback</h2>
          <Button href={`/admin/feedback/new?contractorId=${contractor.id}`} variant="ghost">
            Add feedback
          </Button>
        </div>
        <ul className="mt-3 space-y-3 text-sm">
          {contractor.feedback.map((item) => (
            <li key={item.id}>
              <span className="font-medium">{item.rating}/5</span>
              {item.offering ? ` · ${item.offering.name}` : null}
              <p className="text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
