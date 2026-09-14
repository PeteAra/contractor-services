import { ContractorStatus } from "@prisma/client";
import { Button, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { contractorStatusLabels } from "@/lib/labels";
import { createContractor } from "../actions";

export default function NewContractorPage() {
  return (
    <div>
      <PageHeader title="New contractor" />
      <form action={createContractor} className="max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <Field label="Company">
          <TextInput name="companyName" required />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Contact">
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
          <Field label="Trade">
            <TextInput name="trade" />
          </Field>
        </div>
        <Field label="Service area">
          <TextInput name="serviceArea" />
        </Field>
        <Field label="Website">
          <TextInput name="website" />
        </Field>
        <Field label="Status">
          <Select name="status" defaultValue={ContractorStatus.PROSPECT}>
            {Object.entries(contractorStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Notes">
          <TextArea name="notes" />
        </Field>
        <Button type="submit">Create</Button>
      </form>
    </div>
  );
}
