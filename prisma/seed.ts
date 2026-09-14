import {
  ActivityType,
  ContractorStatus,
  InterestSource,
  OpportunityStage,
  PrismaClient,
  SubscriptionStatus,
  TrialStatus,
} from "@prisma/client";
import { offeringSeeds } from "./catalog-data";
import { hashPassword } from "../src/lib/password";

const prisma = new PrismaClient();

function daysAgo(days: number) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

function daysFrom(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

async function main() {
  await prisma.feedback.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.trial.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.opportunityOffering.deleteMany();
  await prisma.opportunity.deleteMany();
  await prisma.interest.deleteMany();
  await prisma.contractor.deleteMany();
  await prisma.offering.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const email = process.env.ADMIN_EMAIL ?? "admin@turnkey.local";
  const password = process.env.ADMIN_PASSWORD ?? "turnkey-admin";

  await prisma.user.create({
    data: {
      email,
      name: "Turnkey Admin",
      passwordHash: hashPassword(password),
    },
  });

  await prisma.offering.createMany({ data: offeringSeeds });
  const offerings = await prisma.offering.findMany();
  const bySlug = Object.fromEntries(offerings.map((o) => [o.slug, o]));

  const need = (slug: string) => {
    const o = bySlug[slug];
    if (!o) throw new Error(`Missing offering ${slug}`);
    return o;
  };

  const apex = await prisma.contractor.create({
    data: {
      companyName: "Apex Plumbing",
      contactName: "Marcus Hale",
      email: "marcus@apexplumbing.example",
      phone: "512-555-0142",
      trade: "Plumbing",
      serviceArea: "Austin, TX metro",
      website: "https://apexplumbing.example",
      status: ContractorStatus.CUSTOMER,
      notes: "Strong after-hours pain. Converted AI Receptionist trial.",
    },
  });

  const northline = await prisma.contractor.create({
    data: {
      companyName: "Northline HVAC",
      contactName: "Priya Shah",
      email: "priya@northlinehvac.example",
      phone: "847-555-0190",
      trade: "HVAC",
      serviceArea: "North Shore Chicago",
      status: ContractorStatus.CUSTOMER,
      notes: "Paying for Website and Get Paid. Local SEO in conversation.",
    },
  });

  const harbor = await prisma.contractor.create({
    data: {
      companyName: "Harbor Electric",
      contactName: "Diego Alvarez",
      email: "diego@harborelectric.example",
      phone: "206-555-0118",
      trade: "Electrical",
      serviceArea: "Seattle / Eastside",
      status: ContractorStatus.TRIAL,
      notes: "Scheduling trial in progress. Dispatch is currently a whiteboard.",
    },
  });

  const ridge = await prisma.contractor.create({
    data: {
      companyName: "Ridge Roofing",
      contactName: "Ellen Cho",
      email: "ellen@ridgeroofing.example",
      phone: "303-555-0166",
      trade: "Roofing",
      serviceArea: "Denver Front Range",
      status: ContractorStatus.PROSPECT,
      notes: "High inbound interest. Has not committed to a trial.",
    },
  });

  const lakeside = await prisma.contractor.create({
    data: {
      companyName: "Lakeside Painting",
      contactName: "Jonah Briggs",
      email: "jonah@lakesidepainting.example",
      phone: "612-555-0133",
      trade: "Painting",
      serviceArea: "Minneapolis–St. Paul",
      status: ContractorStatus.TRIAL,
      notes: "Review Generation trial. Thin Google presence.",
    },
  });

  const summit = await prisma.contractor.create({
    data: {
      companyName: "Summit Landscaping",
      contactName: "Ava Nguyen",
      email: "ava@summitlandscape.example",
      phone: "503-555-0177",
      trade: "Landscaping",
      serviceArea: "Portland metro",
      status: ContractorStatus.PROSPECT,
      notes: "Interested in overflow/network work in the shoulder season.",
    },
  });

  const metro = await prisma.contractor.create({
    data: {
      companyName: "Metro Restoration",
      contactName: "Chris Bell",
      email: "chris@metrorestoration.example",
      phone: "404-555-0188",
      trade: "Water & fire restoration",
      serviceArea: "Atlanta",
      status: ContractorStatus.CUSTOMER,
      notes: "GBP + Website Management. Compliance docs are a future need.",
    },
  });

  const interestRows = [
    { contractorId: apex.id, offeringId: need("ai-receptionist").id, source: InterestSource.SALES_CALL, notes: "Missed-call follow-up is the buying trigger.", days: 40 },
    { contractorId: apex.id, offeringId: need("website").id, source: InterestSource.SALES_CALL, notes: "Site is a 2018 WordPress theme.", days: 38 },
    { contractorId: apex.id, offeringId: need("get-paid").id, source: InterestSource.EMAIL, notes: "Asked about deposits on quotes.", days: 12 },
    { contractorId: northline.id, offeringId: need("website").id, source: InterestSource.WEB_FORM, notes: "Wanted a real service-area site.", days: 70 },
    { contractorId: northline.id, offeringId: need("get-paid").id, source: InterestSource.SALES_CALL, notes: "ACH + card on invoices.", days: 62 },
    { contractorId: northline.id, offeringId: need("local-seo").id, source: InterestSource.SALES_CALL, notes: "Ranks on brand only.", days: 20 },
    { contractorId: northline.id, offeringId: need("google-business-profile-management").id, source: InterestSource.EMAIL, notes: "", days: 18 },
    { contractorId: harbor.id, offeringId: need("scheduling-and-jobs").id, source: InterestSource.WEB_FORM, notes: "Three crews, one shared Google Calendar.", days: 16 },
    { contractorId: harbor.id, offeringId: need("ai-receptionist").id, source: InterestSource.WEB_FORM, notes: "After-hours panel calls.", days: 16 },
    { contractorId: ridge.id, offeringId: need("ai-receptionist").id, source: InterestSource.WEB_FORM, notes: "Storm season overflow.", days: 9 },
    { contractorId: ridge.id, offeringId: need("quotes-and-sales").id, source: InterestSource.WEB_FORM, notes: "Estimates in email.", days: 9 },
    { contractorId: ridge.id, offeringId: need("lead-generation").id, source: InterestSource.WEB_FORM, notes: "Willing to spend on ads if ROI is tracked.", days: 8 },
    { contractorId: ridge.id, offeringId: need("website").id, source: InterestSource.REFERRAL, notes: "Referred by a supplier.", days: 6 },
    { contractorId: lakeside.id, offeringId: need("review-generation").id, source: InterestSource.SALES_CALL, notes: "14 Google reviews, 4.2 stars.", days: 22 },
    { contractorId: lakeside.id, offeringId: need("google-business-profile-management").id, source: InterestSource.SALES_CALL, notes: "", days: 22 },
    { contractorId: summit.id, offeringId: need("network-opportunities").id, source: InterestSource.WEB_FORM, notes: "Capacity in April–May.", days: 5 },
    { contractorId: summit.id, offeringId: need("customer-reactivation").id, source: InterestSource.WEB_FORM, notes: "Eight years of past lawn clients.", days: 5 },
    { contractorId: metro.id, offeringId: need("google-business-profile-management").id, source: InterestSource.SALES_CALL, notes: "", days: 90 },
    { contractorId: metro.id, offeringId: need("website-management").id, source: InterestSource.SALES_CALL, notes: "", days: 88 },
    { contractorId: metro.id, offeringId: need("compliance-and-documentation").id, source: InterestSource.EMAIL, notes: "COI requests from GCs weekly.", days: 14 },
    { contractorId: metro.id, offeringId: need("compliance-administration").id, source: InterestSource.EMAIL, notes: "Would pay someone to chase agents.", days: 14 },
  ];

  for (const row of interestRows) {
    await prisma.interest.create({
      data: {
        contractorId: row.contractorId,
        offeringId: row.offeringId,
        source: row.source,
        notes: row.notes,
        createdAt: daysAgo(row.days),
      },
    });
  }

  const apexAiOpp = await prisma.opportunity.create({
    data: {
      contractorId: apex.id,
      name: "Apex — AI Receptionist + site",
      stage: OpportunityStage.WON,
      estimatedValueCents: 59800,
      notes: "Won AI Receptionist. Website still open.",
      nextAction: "Quote Website module",
      nextActionAt: daysFrom(3),
      offerings: {
        create: [
          { offeringId: need("ai-receptionist").id },
          { offeringId: need("website").id },
        ],
      },
    },
  });

  const northlineBundle = await prisma.opportunity.create({
    data: {
      contractorId: northline.id,
      name: "Northline — ops bundle",
      stage: OpportunityStage.WON,
      estimatedValueCents: 33800,
      notes: "Website + Get Paid live.",
      offerings: {
        create: [
          { offeringId: need("website").id },
          { offeringId: need("get-paid").id },
        ],
      },
    },
  });

  const northlineSeo = await prisma.opportunity.create({
    data: {
      contractorId: northline.id,
      name: "Northline — Local SEO",
      stage: OpportunityStage.PROPOSAL,
      estimatedValueCents: 44900,
      nextAction: "Send 90-day pilot proposal",
      nextActionAt: daysFrom(2),
      notes: "Waiting on budget after a slow March.",
      offerings: {
        create: [{ offeringId: need("local-seo").id }],
      },
    },
  });

  const harborSched = await prisma.opportunity.create({
    data: {
      contractorId: harbor.id,
      name: "Harbor — Scheduling trial",
      stage: OpportunityStage.TRIAL,
      estimatedValueCents: 17900,
      nextAction: "Mid-trial check-in",
      nextActionAt: daysFrom(5),
      offerings: {
        create: [{ offeringId: need("scheduling-and-jobs").id }],
      },
    },
  });

  const ridgeInbound = await prisma.opportunity.create({
    data: {
      contractorId: ridge.id,
      name: "Ridge — inbound platform",
      stage: OpportunityStage.QUALIFIED,
      estimatedValueCents: 89700,
      nextAction: "Discovery call — storm season timing",
      nextActionAt: daysFrom(1),
      notes: "Interested in receptionist, quotes, ads, website.",
      offerings: {
        create: [
          { offeringId: need("ai-receptionist").id },
          { offeringId: need("quotes-and-sales").id },
          { offeringId: need("lead-generation").id },
          { offeringId: need("website").id },
        ],
      },
    },
  });

  await prisma.opportunity.create({
    data: {
      contractorId: lakeside.id,
      name: "Lakeside — reputation",
      stage: OpportunityStage.TRIAL,
      estimatedValueCents: 14900,
      nextAction: "Collect first 10 review asks",
      nextActionAt: daysFrom(4),
      offerings: {
        create: [{ offeringId: need("review-generation").id }],
      },
    },
  });

  await prisma.opportunity.create({
    data: {
      contractorId: summit.id,
      name: "Summit — network overflow",
      stage: OpportunityStage.NEW,
      estimatedValueCents: 29900,
      nextAction: "Confirm April capacity and trades",
      nextActionAt: daysFrom(6),
      offerings: {
        create: [{ offeringId: need("network-opportunities").id }],
      },
    },
  });

  await prisma.activity.createMany({
    data: [
      {
        contractorId: apex.id,
        opportunityId: apexAiOpp.id,
        type: ActivityType.DEMO,
        body: "Walked Marcus through a third-party AI phone demo. He forwarded a test line the same day.",
        occurredAt: daysAgo(36),
      },
      {
        contractorId: apex.id,
        type: ActivityType.CALL,
        body: "Trial week 2: 41 after-hours calls, 9 booked. Wants to keep it.",
        occurredAt: daysAgo(22),
      },
      {
        contractorId: northline.id,
        opportunityId: northlineBundle.id,
        type: ActivityType.MEETING,
        body: "Signed Website + Get Paid. Stripe integration explicitly later — tracking invoices conceptually for now.",
        occurredAt: daysAgo(58),
      },
      {
        contractorId: northline.id,
        opportunityId: northlineSeo.id,
        type: ActivityType.EMAIL,
        body: "Sent Local SEO scope. Priya asked about 90-day exit if rankings do not move.",
        occurredAt: daysAgo(7),
      },
      {
        contractorId: harbor.id,
        opportunityId: harborSched.id,
        type: ActivityType.NOTE,
        body: "Started scheduling trial using a shared spreadsheet stand-in. Goal is to prove they will pay before we build a calendar.",
        occurredAt: daysAgo(10),
      },
      {
        contractorId: ridge.id,
        opportunityId: ridgeInbound.id,
        type: ActivityType.CALL,
        body: "Ellen: 'I'll pay for the phone thing first if the rest can wait.'",
        occurredAt: daysAgo(4),
      },
      {
        contractorId: metro.id,
        type: ActivityType.NOTE,
        body: "Chris forwarded three GC COI requests in one week. Compliance admin is the next conversation.",
        occurredAt: daysAgo(3),
      },
    ],
  });

  const apexTrial = await prisma.trial.create({
    data: {
      contractorId: apex.id,
      offeringId: need("ai-receptionist").id,
      startedAt: daysAgo(35),
      endsAt: daysAgo(21),
      status: TrialStatus.CONVERTED,
      resultNotes:
        "Converted. After-hours booking was the proof. Provider: third-party AI phone. No custom telephony built.",
    },
  });

  const harborTrial = await prisma.trial.create({
    data: {
      contractorId: harbor.id,
      offeringId: need("scheduling-and-jobs").id,
      startedAt: daysAgo(10),
      endsAt: daysFrom(11),
      status: TrialStatus.ACTIVE,
      resultNotes: "Using a manual dispatch board to simulate the workflow. Mid-trial check-in scheduled.",
    },
  });

  const lakesideTrial = await prisma.trial.create({
    data: {
      contractorId: lakeside.id,
      offeringId: need("review-generation").id,
      startedAt: daysAgo(12),
      endsAt: daysFrom(18),
      status: TrialStatus.ACTIVE,
      resultNotes: "7 review requests sent, 2 new Google reviews.",
    },
  });

  await prisma.trial.create({
    data: {
      contractorId: northline.id,
      offeringId: need("website").id,
      startedAt: daysAgo(68),
      endsAt: daysAgo(54),
      status: TrialStatus.CONVERTED,
      resultNotes: "Approved a third-party site build. Now on Website Management conversation separately.",
    },
  });

  await prisma.trial.create({
    data: {
      contractorId: ridge.id,
      offeringId: need("ai-receptionist").id,
      startedAt: daysFrom(7),
      endsAt: daysFrom(21),
      status: TrialStatus.PLANNED,
      resultNotes: "Waiting on a spare number to forward.",
    },
  });

  await prisma.subscription.createMany({
    data: [
      {
        contractorId: apex.id,
        offeringId: need("ai-receptionist").id,
        status: SubscriptionStatus.ACTIVE,
        mrrCents: 34900,
        startedAt: daysAgo(21),
        trialId: apexTrial.id,
        notes: "Third-party AI phone. Usage billed conceptually; not metered here.",
      },
      {
        contractorId: northline.id,
        offeringId: need("website").id,
        status: SubscriptionStatus.ACTIVE,
        mrrCents: 24900,
        startedAt: daysAgo(54),
        notes: "Hosted on a standard host. We own the relationship, not the infra.",
      },
      {
        contractorId: northline.id,
        offeringId: need("get-paid").id,
        status: SubscriptionStatus.ACTIVE,
        mrrCents: 8900,
        startedAt: daysAgo(50),
        notes: "Invoices tracked; Stripe not connected.",
      },
      {
        contractorId: metro.id,
        offeringId: need("google-business-profile-management").id,
        status: SubscriptionStatus.ACTIVE,
        mrrCents: 14900,
        startedAt: daysAgo(80),
        notes: "Weekly posts + photo cadence.",
      },
      {
        contractorId: metro.id,
        offeringId: need("website-management").id,
        status: SubscriptionStatus.ACTIVE,
        mrrCents: 14900,
        startedAt: daysAgo(75),
        notes: "Two content updates per month.",
      },
    ],
  });

  await prisma.feedback.createMany({
    data: [
      {
        contractorId: apex.id,
        offeringId: need("ai-receptionist").id,
        rating: 5,
        body: "We were losing Saturday calls. If the AI books the water-heater jobs, I'll pay. Don't need you to own the phone company.",
        createdAt: daysAgo(20),
      },
      {
        contractorId: northline.id,
        offeringId: need("website").id,
        rating: 4,
        body: "Site looks like a real company. Form spam is still a problem — want better lead capture.",
        createdAt: daysAgo(40),
      },
      {
        contractorId: harbor.id,
        offeringId: need("scheduling-and-jobs").id,
        rating: 3,
        body: "The idea is right. A spreadsheet is not a calendar. We'll know in two weeks if the process is worth software.",
        createdAt: daysAgo(3),
      },
      {
        contractorId: lakeside.id,
        offeringId: need("review-generation").id,
        rating: 4,
        body: "Customers will leave a review if you text them the same day. I never remembered to ask.",
        createdAt: daysAgo(2),
      },
      {
        contractorId: ridge.id,
        offeringId: need("ai-receptionist").id,
        rating: 5,
        body: "Phone first. Quotes second. Ads only if the phone is covered.",
        createdAt: daysAgo(4),
      },
    ],
  });

  // silence unused var if harborTrial only used implicitly
  void harborTrial;
  void lakesideTrial;

  console.log(`Seeded ${offerings.length} offerings, 7 contractors, admin ${email}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
