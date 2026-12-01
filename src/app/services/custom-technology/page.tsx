import { CategoryLanding } from "@/components/CategoryLanding";
import { categoryBySlug } from "@/lib/categories";

const category = categoryBySlug["custom-technology"];

export const dynamic = "force-dynamic";
export const metadata = {
  title: category.name,
  description: category.description,
};

export default function CustomTechnologyPage() {
  return <CategoryLanding category={category} />;
}
