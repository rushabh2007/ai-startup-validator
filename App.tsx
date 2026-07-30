import React, { useState } from 'react';
import { BrowserRouter, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider, useToast } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/common/Footer';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { GlowingBackground } from './components/common/GlowingBackground';
import { CustomCursor } from './components/common/CustomCursor';
import { AppRoutes } from './routes/AppRoutes';
import { ValidationModal } from './components/ValidationModal';
import { PrintReportView } from './components/PrintReportView';
import { StartupChatbot } from './components/StartupChatbot';
import { useSupabaseData } from './hooks/useSupabaseData';
import { validateIdea } from './services/api';
import { ValidationReport, ValidationHistoryItem } from './types';
import { ROUTES } from './config/routes';

const INITIAL_REPORT: ValidationReport = {
  id: "88492-AX",
  timestamp: new Date().toISOString(),
  idea: "Peer-to-peer industrial tool and heavy equipment sharing platform for small to mid-sized construction firms with IoT tracking.",
  industry: "Logistics & Construction",
  region: "North America",
  targetStage: "Pre-Seed / Seed",
  executiveSummary: "The proposed venture addresses significant capital inefficiency in construction by leveraging underutilized assets. Market timing is optimal given current supply chain constraints for high-end equipment. High scalability potential with low initial CAC.",
  problemStatement: "Small contractors face $50k+ upfront capital expenditures for specialized machinery that sits idle 65% of the time, while tool rental giants charge exorbitant daily rates.",
  solution: "A trusted peer-to-peer marketplace with verified IoT telematics, instant automated liability insurance, and localized dispatch matching underutilized fleet tools.",
  targetAudience: {
    summary: "Independent subcontractors and 5-50 person general construction firms operating in dense metropolitan regions.",
    idealCustomerPersona: "Fleet Operations Manager handling 3+ active job sites looking to monetize idle equipment during project gaps.",
    keyPainPoints: [
      "High capital lockup in underutilized heavy machinery",
      "Expensive daily rates and rigid drop-off schedules from incumbents",
      "Lack of trust and insurance coverage in informal equipment peer lending",
    ],
  },
  marketSize: {
    tam: "$2.4B",
    sam: "$640M",
    som: "$85M",
    growthRate: "+12% YOY GROWTH",
    rationale: "Derived from $14B North American tool rental market with 18% addressable peer sharing conversion.",
  },
  competitorAnalysis: {
    keyCompetitors: [
      {
        name: "United Rentals Inc.",
        marketShare: "38%",
        strength: "Massive fleet availability and nationwide branch network",
        weakness: "Expensive pricing, slow digital booking, zero P2P flexibility",
        threatLevel: 9,
      },
      {
        name: "Sunbelt Rentals",
        marketShare: "24%",
        strength: "Enterprise relationships and long-term contracts",
        weakness: "High minimum rental terms and legacy booking software",
        threatLevel: 8,
      },
      {
        name: "Informal Peer Networks",
        marketShare: "38%",
        strength: "Zero direct commission fees",
        weakness: "No insurance protection, no telematics tracking, high dispute rate",
        threatLevel: 4,
      },
    ],
    competitorHeat: 82,
    marketGap: "Lack of a trusted P2P marketplace combining real-time IoT lock telematics with single-day liability micro-insurance policies.",
    barData: [
      { label: "Incumbent A", heightPercent: 90 },
      { label: "Incumbent B", heightPercent: 75 },
      { label: "Our Startup", heightPercent: 35, isFocus: true },
      { label: "Regional C", heightPercent: 60 },
      { label: "Local Peer", heightPercent: 45 },
    ],
  },
  swotAnalysis: {
    strengths: [
      "Hyper-local logistics dispatch model",
      "Built-in trust protocol with telematics",
      "Zero inventory balance sheet risk",
    ],
    weaknesses: [
      "High initial liability insurance underwriting costs",
      "Geographical density requirements per launch market",
      "Maintenance verification and dispute resolution",
    ],
    opportunities: [
      "Expansion into DIY residential rental sector",
      "Proprietary machinery usage & depreciation data sales",
      "Embedded contractor fintech & invoice factoring",
    ],
    threats: [
      "Rental giant incumbents launching P2P arms",
      "Macroeconomic downturn in commercial real estate",
      "Shifting state commercial insurance regulatory shifts",
    ],
  },
  revenueModel: {
    monetizationStrategy: "Two-sided marketplace model: 12% taker fee from borrower + 8% maker fee from tool owner + optional micro-insurance add-on.",
    pricingTiers: [
      {
        name: "Casual Lender",
        price: "8% Fee",
        features: ["Standard listing", "Up to $10,000 tool coverage", "Community support"],
      },
      {
        name: "Pro Fleet Operator",
        price: "12% Fee + $29/mo",
        features: ["Unlimited listings", "IoT telematics dashboard", "$100,000 instant insurance", "Dedicated account manager"],
      },
      {
        name: "Enterprise Contractor",
        price: "Custom %",
        features: ["API ERP integration", "Multi-site fleet management", "Custom liability policy"],
      },
    ],
    unitEconomics: {
      cacEstimate: "$320 per fleet owner",
      ltvEstimate: "$4,100 annualized",
      marginEstimate: "74% Gross Margin",
    },
  },
  marketingStrategy: {
    channels: [
      "Geo-targeted LinkedIn ads to General Contractors",
      "Direct trade association partnerships & job site visits",
      "Equipment owner referral incentives ($100 tool credit)",
    ],
    cacStrategy: "Offer free telematics tracking hardware for the first 50 verified machinery owners in target launch metro.",
    launchPlan: [
      "Launch Metro 1 (Austin, TX construction hub)",
      "Partner with 20 anchor contractors to seed $1M+ idle inventory",
      "Public launch with regional trade press & contractor influencer campaign",
    ],
  },
  riskAnalysis: [
    {
      risk: "Equipment damage or theft during rental period",
      severity: "High",
      mitigation: "Require IoT smart lock telematics, ID verification, and instant micro-insurance hold on credit card.",
    },
    {
      risk: "Low initial marketplace liquidity in new cities",
      severity: "Medium",
      mitigation: "Focus density strategy exclusively on 1 zip code at a time before expanding.",
    },
    {
      risk: "Disputes over pre-existing equipment wear-and-tear",
      severity: "Medium",
      mitigation: "Mandate timestamped 360-degree video inspection upload before unlocking machinery.",
    },
  ],
  startupScore: {
    overallScore: 84,
    verdict: "High Potential. Proceed to MVP development focusing on localized densification.",
    recommendation: "Focus initial launch exclusively on high-density construction corridors in Austin, TX before regional expansion.",
    breakdown: {
      marketTiming: 92,
      executionFeasibility: 81,
      defensibility: 78,
      financialViability: 85,
    },
  },
  meta: {
    modelUsed: "gemini-3.6-flash",
    latencyMs: 420,
    confidenceScore: 92,
  },
};

const INITIAL_HISTORY: ValidationHistoryItem[] = [
  {
    id: INITIAL_REPORT.id,
    timestamp: INITIAL_REPORT.timestamp,
    idea: INITIAL_REPORT.idea,
    industry: INITIAL_REPORT.industry,
    score: INITIAL_REPORT.startupScore.overallScore,
    verdict: INITIAL_REPORT.startupScore.verdict,
    report: INITIAL_REPORT,
    isStarred: true,
  },
];

function MainAppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  const [activeReport, setActiveReport] = useState<ValidationReport>(INITIAL_REPORT);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const {
    history,
    addReport,
    deleteReport,
    toggleStar,
    clearHistory,
  } = useSupabaseData(INITIAL_HISTORY);

  // Active tab helper mapping routes
  const getActiveTabFromLocation = (): 'dashboard' | 'archive' | 'architecture' => {
    if (location.pathname === ROUTES.ARCHIVE) return 'archive';
    if (location.pathname === ROUTES.ARCHITECTURE) return 'architecture';
    return 'dashboard';
  };

  const handleTabChange = (tab: 'dashboard' | 'archive' | 'architecture') => {
    if (tab === 'archive') navigate(ROUTES.ARCHIVE);
    else if (tab === 'architecture') navigate(ROUTES.ARCHITECTURE);
    else navigate(ROUTES.DASHBOARD);
  };

  const handleRunValidation = async (idea: string, industry: string, region: string, targetStage: string) => {
    setIsLoading(true);
    showToast({
      type: 'info',
      title: 'Neural Synthesis Initiated',
      description: 'Gemini 3.6 Flash model is evaluating market metrics and SWOT...',
    });
    try {
      const report = await validateIdea({ idea, industry, region, targetStage });
      setActiveReport(report);
      await addReport(report);
      setIsModalOpen(false);
      navigate(ROUTES.DASHBOARD);
      showToast({
        type: 'success',
        title: 'Validation Complete',
        description: `Score: ${report.startupScore.overallScore}/100 — Report saved to persistent database.`,
      });
    } catch (err) {
      console.error('Validation error:', err);
      showToast({
        type: 'error',
        title: 'Synthesis Interrupted',
        description: 'Failed to complete validation pipeline. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    handleRunValidation(
      activeReport.idea,
      activeReport.industry,
      activeReport.region,
      activeReport.targetStage
    );
  };

  const handleExportPdf = () => {
    showToast({
      type: 'info',
      title: 'Preparing Dossier PDF',
      description: 'Formatting print engine layout for high-resolution export...',
    });
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 200);
  };

  const handleSelectHistoryItem = (item: ValidationHistoryItem) => {
    setActiveReport(item.report);
    navigate(ROUTES.DASHBOARD);
  };

  if (isPrinting) {
    return <PrintReportView report={activeReport} />;
  }

  return (
    <div className="bg-slate-950 dark:bg-slate-950 text-slate-100 dark:text-slate-100 light:bg-slate-50 light:text-slate-900 w-full min-h-screen flex flex-col font-sans select-none relative overflow-x-hidden transition-colors duration-300">
      <GlowingBackground />
      <CustomCursor />

      <Navbar
        activeTab={getActiveTabFromLocation()}
        setActiveTab={handleTabChange}
        onOpenNewModal={() => setIsModalOpen(true)}
        savedCount={history.length}
        history={history}
        onSelectReport={handleSelectHistoryItem}
      />

      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        <AppRoutes
          activeReport={activeReport}
          onRegenerate={handleRegenerate}
          onExportPdf={handleExportPdf}
          isLoading={isLoading}
          history={history}
          onSelectHistoryItem={handleSelectHistoryItem}
          onDeleteHistoryItem={deleteReport}
          onToggleStarHistoryItem={toggleStar}
          onClearAll={clearHistory}
        />
      </main>

      <Footer />

      <ValidationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitValidation={handleRunValidation}
        isLoading={isLoading}
      />

      <StartupChatbot reportContext={activeReport} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <BrowserRouter>
              <MainAppContent />
            </BrowserRouter>
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
