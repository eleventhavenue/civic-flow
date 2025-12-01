import { GovernmentReport } from "./types";

// Mission Control Mock Data
export const MOCK_ANALYSIS = {
  applicationId: "APP-2025-8821",
  applicant: "Oakville Community Housing Corp.",
  program: "Housing Accelerator Fund (Stream 2)",
  ask: "$12,500,000",
  riskScore: 15, // Low
  status: "Pending Review",
  submitted: "2 days ago",
  sla: "48h remaining",

  brief: {
    summary: "The applicant proposes a 120-unit mixed-use development replacing an existing low-density site. The proposal requests $12.5M to accelerate zoning changes and infrastructure upgrades. The project demonstrates strong alignment with federal density targets and is strategically located within 500m of transit infrastructure.",
    alignment: "Strong alignment with 2025 density targets. Project is located within 500m of a transit hub, qualifying for the 'Transit-Oriented' density bonus. Proposal includes 40% affordable housing units at 80% Average Market Rent (AMR), exceeding the 30% program minimum.",
    recommendation: "CONDITIONAL APPROVAL",
  },

  compliance: [
    { title: "Applicant Eligibility", status: "pass", detail: "Registered Non-Profit active > 2 years. Good standing with CRA." },
    { title: "Financial Viability", status: "pass", detail: "Debt coverage ratio (1.25) meets program minimums. Cash reserves verified." },
    { title: "Zoning Alignment", status: "flag", detail: "Current zoning (R4) does not support proposed 8-story height. Rezoning application pending municipal approval (Dec 15)." },
    { title: "Budget Validation", status: "flag", detail: "Construction costs ($250/sqft) are 15% below regional average ($295/sqft Q3 2025). Requires cost validation." },
  ],

  citations: [
    { id: 1, source: "HAF Program Guidelines 2025", page: "Sec 4.2", text: "Projects within 500m of rapid transit qualify for density bonus provisions." },
    { id: 2, source: "Oakville Municipal Bylaw 2014-014", page: "Schedule 4F", text: "Current site zoning designated Residential Low Density (R4). Max 4 stories." },
    { id: 3, source: "StatsCan Construction Cost Index", page: "Q3 2025 - Ontario", text: "Average regional residential construction cost: $295/sqft." },
  ],

  metrics: {
    totalUnits: 120,
    affordableUnits: 48,
    costPerUnit: 354000,
    projectTimelineMonths: 24,
    askAmount: 12500000,
  }
};

// Legacy mock data for backward compatibility
export const MOCK_GOVERNMENT_REPORT: GovernmentReport = {
  id: "gov-report-haf-2025-001",
  query: "Housing Accelerator Fund - Oakville Community Development Project",
  type: "decision_brief",
  applicantName: "Oakville Community Housing Corporation",
  createdAt: new Date().toISOString(),
  status: "COMPLETED",

  content: {
    summary: MOCK_ANALYSIS.brief.summary,
    negativeInformation: "See compliance matrix for risk flags.",
    strategicAnalysis: MOCK_ANALYSIS.brief.alignment,
    financialAnalysis: `Total project cost: $42.5M | Federal ask: $12.5M (29%)`,
    citations: MOCK_ANALYSIS.citations.map(c => ({
      id: c.id.toString(),
      text: c.source,
      url: "#",
      pageNumber: parseInt(c.page.replace(/\D/g, '')) || undefined
    })),
    metadata: {
      modelUsed: "CivicFlow Analysis Engine v1.0",
      processingTimeMs: 4237,
      sourceDocuments: ["HAF_Application_Form.pdf", "Budget_Q3_2025.xlsx", "Site_Plans_v2.pdf"]
    }
  }
};

export const MOCK_SOURCE_DOCUMENT = {
  filename: "OCHC_HAF_Application_2025.pdf",
  pageCount: 87,
  uploadedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  fileSize: "12.4 MB",
  documentType: "Grant Application Package",
};
