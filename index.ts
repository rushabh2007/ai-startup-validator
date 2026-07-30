export interface MarketSizeData {
  tam: string;
  sam: string;
  som: string;
  growthRate: string;
  rationale: string;
}

export interface Competitor {
  name: string;
  marketShare: string;
  strength: string;
  weakness: string;
  threatLevel: number;
}

export interface CompetitorBarData {
  label: string;
  heightPercent: number;
  isFocus?: boolean;
}

export interface CompetitorAnalysisData {
  keyCompetitors: Competitor[];
  competitorHeat: number;
  marketGap: string;
  barData: CompetitorBarData[];
}

export interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface PricingTier {
  name: string;
  price: string;
  features: string[];
}

export interface UnitEconomics {
  cacEstimate: string;
  ltvEstimate: string;
  marginEstimate: string;
}

export interface RevenueModelData {
  monetizationStrategy: string;
  pricingTiers: PricingTier[];
  unitEconomics: UnitEconomics;
}

export interface TargetAudienceData {
  summary: string;
  idealCustomerPersona: string;
  keyPainPoints: string[];
}

export interface MarketingStrategyData {
  channels: string[];
  cacStrategy: string;
  launchPlan: string[];
}

export interface RiskFactor {
  risk: string;
  severity: 'Low' | 'Medium' | 'High';
  mitigation: string;
}

export interface ScoreBreakdown {
  marketTiming: number;
  executionFeasibility: number;
  defensibility: number;
  financialViability: number;
}

export interface StartupScoreData {
  overallScore: number;
  verdict: string;
  recommendation: string;
  breakdown: ScoreBreakdown;
}

export interface ValidationReportMeta {
  modelUsed: string;
  latencyMs: number;
  confidenceScore: number;
}

export interface ValidationReport {
  id: string;
  timestamp: string;
  idea: string;
  industry: string;
  region: string;
  targetStage: string;
  executiveSummary: string;
  problemStatement: string;
  solution: string;
  targetAudience: TargetAudienceData;
  marketSize: MarketSizeData;
  competitorAnalysis: CompetitorAnalysisData;
  swotAnalysis: SwotData;
  revenueModel: RevenueModelData;
  marketingStrategy: MarketingStrategyData;
  riskAnalysis: RiskFactor[];
  startupScore: StartupScoreData;
  meta?: ValidationReportMeta;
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

export interface UserProfile {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  created_at: string;
}
