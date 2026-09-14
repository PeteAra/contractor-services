import { PageHeader } from "@/components/ui";
import { OfferingForm } from "../OfferingForm";

export default function NewOfferingPage() {
  return (
    <div>
      <PageHeader title="New offering" description="Add a product module or managed service definition." />
      <OfferingForm />
    </div>
  );
}
