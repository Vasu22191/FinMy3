export const serviceContent = {
  "accounting-bookkeeping": {
    name: "Accounting and Bookkeeping",
    description:
      "Keep business transactions, reconciliations, and financial records organized with outsourced accounting and bookkeeping support from FinMy3.",
    problem:
      "When transactions are recorded inconsistently or balances go unreconciled, a business can struggle to tell what it owes, what customers owe, and whether its reports reflect what happened.",
    offerings: [
      "Organize transaction records and supporting documents.",
      "Reconcile account balances and flag differences for follow-up.",
      "Prepare organized records for financial reporting.",
    ],
    audience:
      "Small businesses and growing teams that need consistent financial records and clearer reporting inputs.",
    benefit:
      "A regular bookkeeping routine gives management a reliable starting point for reporting, planning, and discussions with tax advisers.",
    faq: [
      [
        "What is the difference between bookkeeping and accounting?",
        "Bookkeeping records and organizes transactions. Accounting uses those records to reconcile balances, prepare reports, and interpret the financial position of a business.",
      ],
      [
        "How does outsourced accounting work?",
        "Your team and the provider agree on responsibilities, share relevant records, and set a review schedule. The provider performs the agreed work and flags missing information or exceptions for your team.",
      ],
    ],
    related: ["financial-reporting", "tax-compliance-support"],
  },
  "virtual-cfo": {
    name: "Virtual CFO Services",
    description:
      "Get finance leadership for your startup or growing business through budgeting, forecasting, cash flow guidance, and performance reviews with FinMy3.",
    problem:
      "Founders often need to make decisions about hiring, growth, and spending before their business has a full-time finance leader. Historical accounts alone may leave questions about what the company can afford next.",
    offerings: [
      "Review financial performance and priorities with leadership.",
      "Build budgets, update forecasts, and compare actual results with the plan.",
      "Review upcoming receipts and payments to flag cash flow pressure.",
    ],
    audience:
      "Founders and leaders at startups and growing businesses who need ongoing financial direction.",
    benefit:
      "A recurring review gives leaders a way to revisit assumptions and identify decisions that need attention before cash or budget pressure builds.",
    faq: [
      [
        "What is a virtual CFO?",
        "A virtual CFO provides senior financial guidance through an outsourced arrangement. Typical work includes reviewing performance, planning budgets, and helping leaders understand cash flow and financial trade-offs.",
      ],
      [
        "Why do startups use financial consulting?",
        "Startups use financial consulting to understand their cash runway, test growth assumptions, and see how hiring or spending decisions could affect liquidity.",
      ],
    ],
    related: ["financial-modelling-strategy", "financial-reporting"],
  },
  "tax-compliance-support": {
    name: "Tax Compliance and Support",
    description:
      "Prepare for tax obligations with documentation, planning, and filing support from FinMy3. Discuss the requirements and scope for your business.",
    problem:
      "Incomplete records and unclear deadlines can make tax preparation harder, especially when a business starts operating in a new market or its reporting requirements change.",
    offerings: [
      "Organize supporting tax documents and financial records.",
      "Discuss planning questions and identify information gaps.",
      "Coordinate the agreed preparation and filing support.",
    ],
    audience:
      "Businesses that need help organizing their records and preparing for tax requirements.",
    benefit:
      "Organized documentation can reduce last-minute work and make it easier to resolve questions before filing deadlines.",
    faq: [
      [
        "What records are useful when preparing for a tax filing?",
        "Start with organized transaction records, invoices, bank statements, and details of relevant prior filings. The exact list depends on your business and jurisdiction.",
      ],
      [
        "How do I confirm the scope of tax support?",
        "Share the jurisdictions, deadlines, and help you need through the enquiry form. Confirm responsibilities and any local adviser requirements before work begins.",
      ],
    ],
    related: ["accounting-bookkeeping", "financial-reporting"],
  },
  "financial-reporting": {
    name: "Financial Reporting Services",
    description:
      "Understand revenue, costs, cash flow, and financial performance through management reports and clear financial summaries from FinMy3.",
    problem:
      "When reports come from different spreadsheets or use inconsistent periods, leaders spend time checking the numbers and have less time to investigate what changed.",
    offerings: [
      "Summarize financial performance, trends, and cash flow.",
      "Review key indicators and significant changes between periods.",
      "Build recurring MIS reports around the questions leadership needs to answer.",
    ],
    audience:
      "Business owners and finance teams who need a clear, repeatable view of financial results.",
    benefit:
      "Consistent financial reports help teams identify material changes and agree on which issues to investigate.",
    faq: [
      [
        "What should a financial management report include?",
        "A useful report summarizes results for the period, compares them with a prior period or plan, and explains material changes. Include the cash position and indicators relevant to the decision at hand.",
      ],
      [
        "How often should leaders review financial reports?",
        "Monthly reviews can help leadership follow results across periods. Cash or other critical indicators may need more frequent reviews when conditions change quickly.",
      ],
    ],
    related: ["accounting-bookkeeping", "virtual-cfo"],
  },
  "financial-modelling-strategy": {
    name: "Financial Modelling and Strategy",
    description:
      "Test assumptions, compare business scenarios, and evaluate growth or funding decisions with financial modelling support from FinMy3.",
    problem:
      "A single growth projection can hide how sensitive a decision is to changes in sales, costs, or the timing of customer payments.",
    offerings: [
      "Build projections from documented assumptions.",
      "Compare realistic scenarios for growth or funding decisions.",
      "Identify assumptions that have the largest effect on projected results.",
    ],
    audience:
      "Founders and leadership teams evaluating a funding question, expansion, or changes to their operating plan.",
    benefit:
      "A financial model shows how decisions and assumptions interact, making trade-offs easier to discuss before committing resources.",
    faq: [
      [
        "What are the benefits of financial modelling?",
        "Financial modelling lets you compare possible outcomes, measure the impact of changing assumptions, and see how decisions could affect cash, profit, or funding needs.",
      ],
      [
        "What should a business prepare before building a model?",
        "Gather recent financial results, known commitments, and your best estimates for the drivers that matter, such as prices, volumes, operating costs, and payment timing.",
      ],
    ],
    related: ["virtual-cfo", "financial-reporting"],
  },
} as const;

export type ServiceSlug = keyof typeof serviceContent;

export const serviceSlugs = Object.keys(serviceContent) as ServiceSlug[];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return Object.hasOwn(serviceContent, slug);
}
