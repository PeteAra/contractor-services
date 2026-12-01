import { PublicShell } from "@/components/PublicShell";
import { Button, PageHeader, Select, TextArea, TextInput, Field } from "@/components/ui";
import { categories } from "@/lib/categories";
import { prisma } from "@/lib/db";
import { submitInterest } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Let’s talk",
  description: "Tell us about the business and what is getting in the way. A person will follow up.",
};

export default async function InterestPage({
  searchParams,
}: {
  searchParams: Promise<{ offering?: string; sent?: string; error?: string }>;
}) {
  const params = await searchParams;
  const offerings = await prisma.offering.findMany({
    where: { isPublic: true, serviceCategory: { not: null } },
    orderBy: { sortOrder: "asc" },
  });
  const selected = offerings.find((item) => item.slug === params.offering)?.id ?? "";

  return (
    <PublicShell>
      <div className="mx-auto max-w-2xl px-4 py-14">
        <PageHeader
          title="Let’s talk about your business"
          description="Tell us what is getting in the way — customers, missed calls, follow-up, or tools that do not talk to each other. A person will follow up. This is a conversation, not a software install."
        />
        {params.sent ? (
          <div className="rounded-xl border border-forest/20 bg-forest/5 px-5 py-8 text-forest">
            <p className="serif text-2xl">We have it.</p>
            <p className="mt-2 text-sm leading-6">
              A person will follow up. Nothing is turned on automatically.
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
              <Field label="Trade or industry">
                <TextInput name="trade" placeholder="Plumbing, HVAC, electrical…" />
              </Field>
            </div>
            <Field label="Service area">
              <TextInput name="serviceArea" />
            </Field>
            <Field label="What should we talk about?" hint="Optional. Pick a starting point or leave this on not sure.">
              <Select name="offeringId" defaultValue={selected}>
                <option value="">Not sure yet</option>
                {categories.map((category) => (
                  <optgroup key={category.key} label={category.name}>
                    {offerings
                      .filter((offering) => offering.serviceCategory === category.key)
                      .map((offering) => (
                        <option key={offering.id} value={offering.id}>
                          {offering.name}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </Select>
            </Field>
            <Field label="What’s getting in the way?">
              <TextArea
                name="notes"
                placeholder="Customers, missed calls, slow follow-up, tools that don’t talk to each other…"
              />
            </Field>
            <Button type="submit">Send message</Button>
          </form>
        )}
      </div>
    </PublicShell>
  );
}
