import { PublicShell } from "@/components/PublicShell";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageHeader
          title="How Turnkey works"
          description="Define the offering. Sell or trial it. Measure demand. Only then invest in the operational software."
        />
        <ol className="space-y-8">
          {[
            {
              title: "Catalog",
              body: "Every product module and managed service is listed with the problem it solves, a feature list, a pricing placeholder, and a trial offer. That is enough to have a sales conversation.",
            },
            {
              title: "Interest and trials",
              body: "Contractors tell us what they want. We open trials — often fulfilled with existing third-party tools or a manual workflow — and record what happened.",
            },
            {
              title: "Subscriptions and feedback",
              body: "If they stay, we track a subscription and notes. If they leave, we record why. Conversion, revenue, effort, and margin sit next to each offering.",
            },
            {
              title: "Build only what earns it",
              body: "Stage 1 is manual or a vendor. Stage 2 is our integration. Stage 3 is owning the expensive pieces. Stage 4 is proprietary infrastructure — and only when volume and margin justify it.",
            },
          ].map((step, index) => (
            <li key={step.title} className="border-b border-line pb-8">
              <p className="text-xs uppercase tracking-[0.18em] text-copper">Step {index + 1}</p>
              <h2 className="mt-2 text-2xl">{step.title}</h2>
              <p className="mt-3 leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <a
          href="/interest"
          className="mt-10 inline-flex rounded-md bg-copper px-4 py-2.5 text-sm font-medium text-white hover:bg-copper-dark"
        >
          Request a trial
        </a>
      </div>
    </PublicShell>
  );
}
