import type { Complexity, Offering } from "@prisma/client";
import { prisma } from "./db";

const complexityWeight: Record<Complexity, number> = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
};

export type OfferingMetrics = {
  offering: Offering;
  interested: number;
  trials: number;
  convertedTrials: number;
  conversionRate: number | null;
  paying: number;
  mrrCents: number;
  feedbackCount: number;
  avgRating: number | null;
  buildScore: number;
};

export async function getOfferingMetrics(): Promise<OfferingMetrics[]> {
  const offerings = await prisma.offering.findMany({ orderBy: { sortOrder: "asc" } });
  const [interests, trials, subscriptions, feedback] = await Promise.all([
    prisma.interest.groupBy({ by: ["offeringId"], _count: { _all: true } }),
    prisma.trial.findMany({ select: { offeringId: true, status: true } }),
    prisma.subscription.groupBy({
      by: ["offeringId"],
      where: { status: { in: ["ACTIVE", "TRIALING", "PAST_DUE"] } },
      _count: { _all: true },
      _sum: { mrrCents: true },
    }),
    prisma.feedback.groupBy({
      by: ["offeringId"],
      where: { offeringId: { not: null } },
      _count: { _all: true },
      _avg: { rating: true },
    }),
  ]);

  const interestMap = new Map(interests.map((row) => [row.offeringId, row._count._all]));
  const subMap = new Map(
    subscriptions.map((row) => [
      row.offeringId,
      { paying: row._count._all, mrr: row._sum.mrrCents ?? 0 },
    ]),
  );
  const feedbackMap = new Map(
    feedback.map((row) => [
      row.offeringId,
      { count: row._count._all, avg: row._avg.rating },
    ]),
  );

  const trialStats = new Map<string, { total: number; converted: number }>();
  for (const trial of trials) {
    const current = trialStats.get(trial.offeringId) ?? { total: 0, converted: 0 };
    current.total += 1;
    if (trial.status === "CONVERTED") current.converted += 1;
    trialStats.set(trial.offeringId, current);
  }

  return offerings
    .map((offering) => {
      const interested = interestMap.get(offering.id) ?? 0;
      const trial = trialStats.get(offering.id) ?? { total: 0, converted: 0 };
      const sub = subMap.get(offering.id) ?? { paying: 0, mrr: 0 };
      const fb = feedbackMap.get(offering.id);
      const conversionRate =
        trial.total === 0 ? null : (trial.converted / trial.total) * 100;
      const importance = complexityWeight[offering.strategicImportance];
      const complexity = complexityWeight[offering.technicalComplexity];
      const buildScore =
        ((interested * 2 + trial.total * 3 + sub.paying * 5) * importance) / complexity;

      return {
        offering,
        interested,
        trials: trial.total,
        convertedTrials: trial.converted,
        conversionRate,
        paying: sub.paying,
        mrrCents: sub.mrr,
        feedbackCount: fb?.count ?? 0,
        avgRating: fb?.avg ?? null,
        buildScore,
      };
    })
    .sort((a, b) => b.buildScore - a.buildScore);
}

export async function getDashboardStats() {
  const [contractors, opportunities, trials, mrr, interests] = await Promise.all([
    prisma.contractor.count(),
    prisma.opportunity.count({ where: { stage: { notIn: ["WON", "LOST"] } } }),
    prisma.trial.count({ where: { status: { in: ["PLANNED", "ACTIVE"] } } }),
    prisma.subscription.aggregate({
      where: { status: { in: ["ACTIVE", "TRIALING"] } },
      _sum: { mrrCents: true },
    }),
    prisma.interest.count(),
  ]);

  return {
    contractors,
    openOpportunities: opportunities,
    openTrials: trials,
    mrrCents: mrr._sum.mrrCents ?? 0,
    interests,
  };
}
