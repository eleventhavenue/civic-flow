export interface Citation {
  id: string;
  text: string;
  url: string;
  pageNumber?: number;
}

export interface ReportContent {
  summary: string;
  negativeInformation: string;
  strategicAnalysis: string;
  financialAnalysis: string;
  citations: Citation[];
  metadata: {
    modelUsed: string;
    processingTimeMs: number;
    sourceDocuments: string[];
  };
}

export interface GovernmentReport {
  id: string;
  query: string;
  type: string;
  applicantName: string;
  createdAt: string;
  status: "PROCESSING" | "COMPLETED" | "FAILED";
  content: ReportContent;
}
