import type { ServiceCategory } from "@prisma/client";

export type CategorySlug = "customer-acquisition" | "business-automation" | "custom-technology";

export type CategoryContent = {
  key: ServiceCategory;
  slug: CategorySlug;
  name: string;
  headline: string;
  short: string;
  description: string;
  emphasis: string;
  extrasTitle: string;
  extras: string[];
};

export const categories: CategoryContent[] = [
  {
    key: "CUSTOMER_ACQUISITION",
    slug: "customer-acquisition",
    name: "Customer Acquisition",
    headline: "Turn visibility into real inquiries.",
    short: "Help people find you, trust you, and actually get in touch.",
    description:
      "We help businesses attract customers and turn online visibility into inquiries and booked work — not just a prettier website.",
    emphasis:
      "The point is qualified leads, clearer visibility, and a path from search to contact.",
    extrasTitle: "Also part of this work",
    extras: [
      "Landing pages and conversion-focused site updates",
      "Digital marketing campaigns on existing ad platforms",
      "Lead tracking so you can see what actually turns into jobs",
    ],
  },
  {
    key: "BUSINESS_AUTOMATION",
    slug: "business-automation",
    name: "Business Automation",
    headline: "Stop losing work to slow follow-up.",
    short: "Cut the admin that steals evenings and drops leads.",
    description:
      "We help businesses reduce administrative overhead, tighten workflows, and stop losing opportunities because a message sat unanswered.",
    emphasis:
      "The point is saved time, faster response, and fewer missed jobs — using the tools you already have whenever they will do the job.",
    extrasTitle: "Also part of this work",
    extras: [
      "Automated lead intake and routing",
      "Email organization and workflow automation",
      "Integrations between the software you already pay for",
      "Custom workflow development when a spreadsheet is the bottleneck",
    ],
  },
  {
    key: "CUSTOM_TECHNOLOGY",
    slug: "custom-technology",
    name: "Custom Technology",
    headline: "Build what off-the-shelf software does not.",
    short: "Specialized tools for a specific operational problem.",
    description:
      "When existing software does not adequately address how the business actually runs, we design and build the missing piece.",
    emphasis:
      "The point is solving a specific operational problem — not building software for its own sake.",
    extrasTitle: "What this can include",
    extras: [
      "Custom internal dashboards",
      "Business management applications",
      "Custom web applications",
      "AI-powered business tools, when they earn their keep",
      "API integrations",
      "Data management and reporting systems",
      "Specialized customer-facing applications",
    ],
  },
];

export const categoryByKey = Object.fromEntries(categories.map((item) => [item.key, item])) as Record<
  ServiceCategory,
  CategoryContent
>;

export const categoryBySlug = Object.fromEntries(categories.map((item) => [item.slug, item])) as Record<
  CategorySlug,
  CategoryContent
>;

export const categorySlugs = categories.map((item) => item.slug);

export function offeringHref(slug: string) {
  return `/services/${slug}`;
}
