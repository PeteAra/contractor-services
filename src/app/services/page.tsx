import { CategoryCard } from "@/components/CategoryCard";
import { PublicShell } from "@/components/PublicShell";
import { Button, PageHeader } from "@/components/ui";
import { categories } from "@/lib/categories";

export const metadata = {
  title: "Services",
  description:
    "Customer acquisition, business automation, and custom technology for contractors and small businesses.",
};

export default function ServicesPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <PageHeader
          title="Services"
          description="We help businesses get more customers and operate more efficiently through better technology. Pick the problem, not a stack of tools."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
        <section className="mt-16 rounded-3xl border border-line bg-white p-8 md:p-10">
          <h2 className="text-2xl">We stay with the work</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Attract and convert more customers. Improve the online presence. Automate the
            repetitive admin. Organize communications and leads. Connect the software you already
            use. Build something custom only when off-the-shelf is not enough.
          </p>
          <Button href="/interest" className="mt-6">
            Let&apos;s Talk About Your Business
          </Button>
        </section>
      </div>
    </PublicShell>
  );
}
