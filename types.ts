export interface MarketSizeData {
  tam: string;
  sam: string;
  som: string;
  growthRate: string;
  rationale: string;
}

export interface CompetitorItem {
  name: string;
  marketShare: string;
  strength: string;
  weakness: string;
  threatLevel: number; // 1-10
}

export interface CompetitorAnalysisData {
  keyCompetitors: CompetitorItem[];
  competitorHeat: number; // 1-100
  marketGap: string;
  barData: { label: string; heightPercent: number; isFocus?: boolean }[];
}

export interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface RevenueTier {
  name: string;
  price: string;
  features: string[];
}

export interface RevenueModelData {
  monetizationStrategy: string;
  pricingTiers: RevenueTier[];
  unitEconomics: {
    cacEstimate: string;
    ltvEstimate: string;
    marginEstimate: string;
  };
}

export interface RiskItem {
  risk: string;
  severity: 'High' | 'Medium' | 'Low';
  mitigation: string;
}

export interface ScoreBreakdown {
  marketTiming: number; // 0-100
  executionFeasibility: number;
  defensibility: number;
  financialViability: number;
}

export interface ValidationReport {
  id: string;
  timestamp: string;
  idea: string;
  industry: string;
  region: string;
  targetStage: string;
  
  // 11 Core Report Sections
  executiveSummary: string;
  problemStatement: string;
  solution: string;
  targetAudience: {
    summary: string;
    idealCustomerPersona: string;
    keyPainPoints: string[];
  };
  marketSize: MarketSizeData;
  competitorAnalysis: CompetitorAnalysisData;
  swotAnalysis: SwotData;
  revenueModel: RevenueModelData;
  marketingStrategy: {
    channels: string[];
    cacStrategy: string;
    launchPlan: string[];
  };
  riskAnalysis: RiskItem[];
  startupScore: {
    overallScore: number;
    verdict: string;
    recommendation: string;
    breakdown: ScoreBreakdown;
  };
  
  // Metadata & Timings
  meta: {
    modelUsed: string;
    latencyMs: number;
    confidenceScore: number;
  };
}

export interface ValidationHistoryItem {
  id: string;
  timestamp: string;
  idea: string;
  industry: string;
  score: number;
  verdict: string;
  report: ValidationReport;
  isStarred?: boolean;
}

export interface TechArchitectureSpec {
  softwareArchitecture: string;
  folderStructure: string;
  pages: string[];
  components: string[];
  databaseTables: { tableName: string; description: string; columns: string[] }[];
  authFlow: string[];
  aiFlow: string[];
  userFlow: string[];
  recommendedLibraries: { name: string; purpose: string }[];
  roadmap: { phase: string; title: string; duration: string; milestones: string[] }[];
}
