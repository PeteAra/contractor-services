import { CategoryLanding } from "@/components/CategoryLanding";
import { categoryBySlug } from "@/lib/categories";

const category = categoryBySlug["customer-acquisition"];

export const dynamic = "force-dynamic";
export const metadata = {
  title: category.name,
  description: category.description,
};

export default function CustomerAcquisitionPage() {
  return <CategoryLanding category={category} />;
}
