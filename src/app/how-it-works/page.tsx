import { PublicShell } from "@/components/PublicShell";
import { Button, PageHeader } from "@/components/ui";

export const metadata = {
  title: "How we work",
  description:
    "Understand the problem. Build the solution. Keep it working — for contractors and small businesses.",
};

export default function HowItWorksPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageHeader
          title="How we work"
          description="Understand the problem. Build the solution. Keep it working."
        />
        <ol className="space-y-8">
          {[
            {
              title: "Discover",
              body: "We learn how the business actually runs: where customers come from, which tools you already pay for, and which operational problems cost you jobs or evenings. No stack lecture. We want the leak.",
            },
            {
              title: "Implement",
              body: "We configure, integrate, or build the right solution. Existing software first. Custom work only when off-the-shelf cannot do the job. You will know what we are doing and why before anything goes live.",
            },
            {
              title: "Support",
              body: "We stay available to monitor, maintain, and improve what we put in place. Listings go stale. Workflows drift. Tools change. The relationship is supposed to outlast the first project.",
            },
          ].map((step, index) => (
            <li key={step.title} className="border-b border-line pb-8">
              <p className="text-xs uppercase tracking-[0.18em] text-copper">Step {index + 1}</p>
              <h2 className="mt-2 text-2xl">{step.title}</h2>
              <p className="mt-3 leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 leading-7 text-muted">
          Many businesses start with getting found — Google, the website, reviews. Once inquiries
          are coming in, the same conversation often turns to missed calls, slow follow-up, and
          tools that do not talk to each other. That progression is the point, not a bait-and-switch.
        </p>
        <Button href="/interest" className="mt-8">
          Let&apos;s Talk About Your Business
        </Button>
      </div>
    </PublicShell>
  );
}
