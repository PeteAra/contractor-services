import { CategoryCard } from "@/components/CategoryCard";
import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui";
import { categories } from "@/lib/categories";

export const metadata = {
  title: {
    absolute: "Turnkey — Technology partner for contractors and small businesses",
  },
  description:
    "We help contractors and small businesses attract more customers, streamline operations, and put technology to work.",
};

export default function HomePage() {
  return (
    <PublicShell>
      <section className="bg-forest-deep text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-28">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-copper">
              For contractors and small businesses
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] md:text-6xl">
              Better technology. More business. Less busywork.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream/75">
              We help contractors and small businesses attract more customers, streamline
              operations, and put technology to work. From local search visibility to practical
              automation and custom software, we build solutions that make running the business
              easier.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/interest">Let&apos;s Talk About Your Business</Button>
              <Button href="/services" variant="onDark">
                Explore Our Services
              </Button>
            </div>
          </div>
          <aside className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-cream/50">The idea</p>
            <p className="mt-2 serif text-2xl">More customers. Fewer dropped balls.</p>
            <p className="mt-3 text-sm leading-6 text-cream/70">
              We understand the grind of running a shop. We find where work is leaking — missed
              calls, a quiet Google listing, estimates that never get followed up — then we fix it
              with the tools you already have, or build what is missing.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-copper">How we help</p>
        <h2 className="mt-2 max-w-2xl text-3xl md:text-4xl">Three ways to put technology to work</h2>
        <p className="mt-4 max-w-2xl text-muted leading-7">
          Start where the pain is. Many businesses begin with getting found. The same relationship
          can later cover follow-up, scheduling, and the custom tools a growing shop actually needs.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </section>

      <section className="bg-cream/80">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs uppercase tracking-[0.2em] text-copper">How relationships start</p>
          <h2 className="mt-2 max-w-3xl text-3xl md:text-4xl">
            Get found first. Then fix what drops the ball.
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-2xl">A practical place to start</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Google Business Profile, a website that captures inquiries, local search, and
                reviews. If customers cannot find you or do not trust what they see, nothing else
                matters yet.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-2xl">Then the operations leak</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Once leads are coming in, we look at missed calls, slow estimate follow-up, messy
                inboxes, and tools that do not talk to each other. That is where automation and
                custom software earn their keep.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-copper">The approach</p>
        <h2 className="mt-2 text-3xl md:text-4xl">
          Understand the problem. Build the solution. Keep it working.
        </h2>
        <div className="mt-8 grid gap-8 rounded-3xl border border-line bg-white p-8 md:grid-cols-3 md:p-10">
          {[
            {
              title: "Discover",
              body: "Understand the business, the systems you already pay for, and the operational problems that cost customers or time.",
            },
            {
              title: "Implement",
              body: "Configure, integrate, or build the right solution. We use existing tools wherever they will do the job.",
            },
            {
              title: "Support",
              body: "Monitor, maintain, and improve what we put in place as the business grows.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/interest">Let&apos;s Talk About Your Business</Button>
          <Button href="/how-it-works" variant="ghost">
            See how we work
          </Button>
        </div>
      </section>
    </PublicShell>
  );
}
