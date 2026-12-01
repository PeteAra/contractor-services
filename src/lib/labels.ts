import type {
  ActivityType,
  Complexity,
  ContractorStatus,
  ImplementationStatus,
  InterestSource,
  InvestmentStage,
  OfferingType,
  OpportunityStage,
  ServiceCategory,
  SubscriptionStatus,
  TrialStatus,
  ValidationStatus,
} from "@prisma/client";

export const offeringTypeLabels: Record<OfferingType, string> = {
  PRODUCT: "Product module",
  MANAGED_SERVICE: "Managed service",
};

export const serviceCategoryLabels: Record<ServiceCategory, string> = {
  CUSTOMER_ACQUISITION: "Customer Acquisition",
  BUSINESS_AUTOMATION: "Business Automation",
  CUSTOM_TECHNOLOGY: "Custom Technology",
};

export const validationLabels: Record<ValidationStatus, string> = {
  IDEA: "Idea",
  DEFINED: "Defined",
  VALIDATING: "Validating",
  PILOT: "Pilot",
  ACTIVE: "Active",
  SCALING: "Scaling",
  RETIRING: "Retiring",
};

export const implementationLabels: Record<ImplementationStatus, string> = {
  NOT_STARTED: "Not started",
  PLACEHOLDER: "Placeholder",
  INTEGRATING: "Integrating",
  PARTIAL: "Partial ownership",
  PROPRIETARY: "Proprietary",
};

export const investmentLabels: Record<InvestmentStage, string> = {
  MANUAL_THIRD_PARTY: "Stage 1 · Manual / third party",
  INTEGRATION: "Stage 2 · Integration",
  PARTIAL_OWNERSHIP: "Stage 3 · Partial ownership",
  PROPRIETARY: "Stage 4 · Proprietary",
};

export const complexityLabels: Record<Complexity, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

export const contractorStatusLabels: Record<ContractorStatus, string> = {
  PROSPECT: "Prospect",
  TRIAL: "Trial",
  CUSTOMER: "Customer",
  CHURNED: "Churned",
  UNQUALIFIED: "Unqualified",
};

export const interestSourceLabels: Record<InterestSource, string> = {
  WEB_FORM: "Web form",
  SALES_CALL: "Sales call",
  EMAIL: "Email",
  REFERRAL: "Referral",
  OTHER: "Other",
};

export const opportunityStageLabels: Record<OpportunityStage, string> = {
  NEW: "New",
  QUALIFIED: "Qualified",
  TRIAL: "Trial",
  PROPOSAL: "Proposal",
  WON: "Won",
  LOST: "Lost",
};

export const activityTypeLabels: Record<ActivityType, string> = {
  CALL: "Call",
  EMAIL: "Email",
  MEETING: "Meeting",
  NOTE: "Note",
  DEMO: "Demo",
};

export const trialStatusLabels: Record<TrialStatus, string> = {
  PLANNED: "Planned",
  ACTIVE: "Active",
  COMPLETED: "Completed",
  CONVERTED: "Converted",
  CANCELLED: "Cancelled",
};

export const subscriptionStatusLabels: Record<SubscriptionStatus, string> = {
  TRIALING: "Trialing",
  ACTIVE: "Active",
  PAUSED: "Paused",
  CANCELLED: "Cancelled",
  PAST_DUE: "Past due",
};

export const validationOrder: ValidationStatus[] = [
  "IDEA",
  "DEFINED",
  "VALIDATING",
  "PILOT",
  "ACTIVE",
  "SCALING",
  "RETIRING",
];
