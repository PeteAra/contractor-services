import { CategoryLanding } from "@/components/CategoryLanding";
import { categoryBySlug } from "@/lib/categories";

const category = categoryBySlug["business-automation"];

export const dynamic = "force-dynamic";
export const metadata = {
  title: category.name,
  description: category.description,
};

export default function BusinessAutomationPage() {
  return <CategoryLanding category={category} />;
}
