import type { CategoryContent } from "@/lib/categories";
import { Badge } from "@/components/ui";

export function CategoryCard({
  category,
  index,
}: {
  category: CategoryContent;
  index?: number;
}) {
  return (
    <a
      href={`/services/${category.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[0_1px_0_rgba(20,34,28,0.04)] transition hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-3">
        <Badge tone={index === 0 ? "copper" : "forest"}>
          {String((index ?? 0) + 1).padStart(2, "0")}
        </Badge>
        <span className="text-xs uppercase tracking-[0.18em] text-muted">Service area</span>
      </div>
      <h3 className="mt-5 text-2xl leading-tight group-hover:text-forest">{category.name}</h3>
      <p className="mt-2 text-sm font-medium text-ink/80">{category.headline}</p>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">{category.short}</p>
      <p className="mt-5 text-sm font-medium text-copper">Explore {category.name.toLowerCase()}</p>
    </a>
  );
}
