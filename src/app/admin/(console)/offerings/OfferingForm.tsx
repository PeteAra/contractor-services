import type { Offering } from "@prisma/client";
import { Complexity, InvestmentStage, OfferingType } from "@prisma/client";
import { Button, Field, Select, TextArea, TextInput } from "@/components/ui";
import { arrayToLines, dollarsFromCents } from "@/lib/format";
import {
  complexityLabels,
  implementationLabels,
  investmentLabels,
  offeringTypeLabels,
  serviceCategoryLabels,
  validationLabels,
} from "@/lib/labels";
import { createOffering, updateOffering } from "./actions";

function options<T extends string>(record: Record<T, string>) {
  return (Object.keys(record) as T[]).map((key) => (
    <option key={key} value={key}>
      {record[key]}
    </option>
  ));
}

export function OfferingForm({ offering }: { offering?: Offering }) {
  const action = offering ? updateOffering : createOffering;

  return (
    <form action={action} className="space-y-6 rounded-2xl border border-line bg-white p-6">
      {offering ? <input type="hidden" name="id" value={offering.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Type">
          <Select name="type" defaultValue={offering?.type ?? OfferingType.PRODUCT}>
            {options(offeringTypeLabels)}
          </Select>
        </Field>
        <Field label="Public category">
          <Select name="serviceCategory" defaultValue={offering?.serviceCategory ?? ""}>
            <option value="">Uncategorized / hidden grouping</option>
            {options(serviceCategoryLabels)}
          </Select>
        </Field>
        <Field label="Slug">
          <TextInput name="slug" defaultValue={offering?.slug} placeholder="auto from name if empty" />
        </Field>
      </div>
      <Field label="Name">
        <TextInput name="name" required defaultValue={offering?.name} />
      </Field>
      <Field label="Tagline">
        <TextInput name="tagline" required defaultValue={offering?.tagline} />
      </Field>
      <Field label="Description">
        <TextArea name="description" required defaultValue={offering?.description} />
      </Field>
      <Field label="Target customer">
        <TextArea name="targetCustomer" required defaultValue={offering?.targetCustomer} />
      </Field>
      <Field label="Problem solved (products)">
        <TextArea name="problemSolved" defaultValue={offering?.problemSolved ?? ""} />
      </Field>
      <Field label="What we would do (services)">
        <TextArea name="whatWeDo" defaultValue={offering?.whatWeDo ?? ""} />
      </Field>
      <Field label="Features (one per line)" hint="Catalog copy. Not working software.">
        <TextArea name="features" defaultValue={arrayToLines(offering?.features)} />
      </Field>
      <Field label="Roadmap (one per line)">
        <TextArea name="featureRoadmap" defaultValue={arrayToLines(offering?.featureRoadmap)} />
      </Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Pricing placeholder">
          <TextInput name="pricingPlaceholder" required defaultValue={offering?.pricingPlaceholder} />
        </Field>
        <Field label="List price $/mo">
          <TextInput
            name="monthlyPrice"
            type="number"
            step="0.01"
            defaultValue={dollarsFromCents(offering?.monthlyPriceCents)}
          />
        </Field>
      </div>
      <Field label="Pricing notes">
        <TextArea name="pricingNotes" defaultValue={offering?.pricingNotes} />
      </Field>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="trialCapable" defaultChecked={offering?.trialCapable ?? true} />
          Trial capable
        </label>
        <Field label="Trial days">
          <TextInput
            name="trialDurationDays"
            type="number"
            defaultValue={offering?.trialDurationDays ?? 14}
          />
        </Field>
        <Field label="Sort order">
          <TextInput name="sortOrder" type="number" defaultValue={offering?.sortOrder ?? 0} />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Validation status">
          <Select name="validationStatus" defaultValue={offering?.validationStatus ?? "DEFINED"}>
            {options(validationLabels)}
          </Select>
        </Field>
        <Field label="Implementation">
          <Select
            name="implementationStatus"
            defaultValue={offering?.implementationStatus ?? "PLACEHOLDER"}
          >
            {options(implementationLabels)}
          </Select>
        </Field>
        <Field label="Investment stage">
          <Select
            name="investmentStage"
            defaultValue={offering?.investmentStage ?? InvestmentStage.MANUAL_THIRD_PARTY}
          >
            {options(investmentLabels)}
          </Select>
        </Field>
        <Field label="Technical complexity">
          <Select name="technicalComplexity" defaultValue={offering?.technicalComplexity ?? Complexity.MEDIUM}>
            {options(complexityLabels)}
          </Select>
        </Field>
        <Field label="Strategic importance">
          <Select name="strategicImportance" defaultValue={offering?.strategicImportance ?? Complexity.MEDIUM}>
            {options(complexityLabels)}
          </Select>
        </Field>
        <Field label="Est. gross margin %">
          <TextInput
            name="estimatedGrossMarginPct"
            type="number"
            defaultValue={offering?.estimatedGrossMarginPct ?? ""}
          />
        </Field>
      </div>
      <Field label="Dependencies">
        <TextArea name="dependencies" defaultValue={offering?.dependencies} />
      </Field>
      <Field label="Potential integrations">
        <TextArea name="potentialIntegrations" defaultValue={offering?.potentialIntegrations} />
      </Field>
      <Field label="Provider placeholder">
        <TextInput name="providerPlaceholder" defaultValue={offering?.providerPlaceholder} />
      </Field>
      <Field label="Required tools (services)">
        <TextArea name="requiredTools" defaultValue={offering?.requiredTools} />
      </Field>
      <Field label="Human labor">
        <TextArea name="humanLaborRequirements" defaultValue={offering?.humanLaborRequirements} />
      </Field>
      <Field label="Automation opportunities">
        <TextArea name="automationOpportunities" defaultValue={offering?.automationOpportunities} />
      </Field>
      <Field label="Third-party cost notes">
        <TextArea name="thirdPartyCostNotes" defaultValue={offering?.thirdPartyCostNotes} />
      </Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Est. third-party cost $/mo">
          <TextInput
            name="estimatedThirdPartyCost"
            type="number"
            step="0.01"
            defaultValue={dollarsFromCents(offering?.estimatedThirdPartyCostCents)}
          />
        </Field>
        <Field label="Labor hours / month">
          <TextInput
            name="estimatedLaborHoursPerMonth"
            type="number"
            step="0.1"
            defaultValue={offering?.estimatedLaborHoursPerMonth ?? ""}
          />
        </Field>
      </div>
      <Field label="Manual effort notes">
        <TextArea name="manualEffortNotes" defaultValue={offering?.manualEffortNotes} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isPublic" defaultChecked={offering?.isPublic ?? true} />
        Show in public catalog
      </label>
      <Button type="submit">{offering ? "Save offering" : "Create offering"}</Button>
    </form>
  );
}
