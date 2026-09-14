import { PublicShell } from "@/components/PublicShell";
import { Button, PageHeader, Select, TextArea, TextInput, Field } from "@/components/ui";
import { prisma } from "@/lib/db";
import { submitInterest } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Get a trial" };

export default async function InterestPage({
  searchParams,
}: {
  searchParams: Promise<{ offering?: string; sent?: string; error?: string }>;
}) {
  const params = await searchParams;
  const offerings = await prisma.offering.findMany({
    where: { isPublic: true },
    orderBy: { sortOrder: "asc" },
  });
  const selected =
    offerings.find((item) => item.slug === params.offering)?.id ?? offerings[0]?.id ?? "";

  return (
    <PublicShell>
      <div className="mx-auto max-w-2xl px-4 py-14">
        <PageHeader
          title="Tell us what you want to try"
          description="This is a request, not a software install. We’ll follow up, open a trial if it’s a fit, and use the result to decide what to build."
        />
        {params.sent ? (
          <div className="rounded-xl border border-forest/20 bg-forest/5 px-5 py-8 text-forest">
            <p className="serif text-2xl">We have it.</p>
            <p className="mt-2 text-sm leading-6">
              Your interest is on the list. A person — not an automated onboarding flow — will take
              the next step.
            </p>
          </div>
        ) : (
          <form action={submitInterest} className="space-y-4 rounded-2xl border border-line bg-white p-6">
            {params.error ? (
              <p className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
                Check the required fields and try again.
              </p>
            ) : null}
            <Field label="Company">
              <TextInput name="companyName" required />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name">
                <TextInput name="contactName" required />
              </Field>
              <Field label="Email">
                <TextInput name="email" type="email" required />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone">
                <TextInput name="phone" />
              </Field>
              <Field label="Trade">
                <TextInput name="trade" placeholder="Plumbing, HVAC, electrical…" />
              </Field>
            </div>
            <Field label="Service area">
              <TextInput name="serviceArea" />
            </Field>
            <Field label="Offering">
              <Select name="offeringId" defaultValue={selected} required>
                {offerings.map((offering) => (
                  <option key={offering.id} value={offering.id}>
                    {offering.type === "PRODUCT" ? "Product" : "Service"} · {offering.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="What would make this worth paying for?">
              <TextArea name="notes" />
            </Field>
            <Button type="submit">Submit interest</Button>
          </form>
        )}
      </div>
    </PublicShell>
  );
}
