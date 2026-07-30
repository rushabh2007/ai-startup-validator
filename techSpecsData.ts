import { TechArchitectureSpec } from '../types';

export const SYSTEM_ARCHITECTURE_SPEC: TechArchitectureSpec = {
  softwareArchitecture: `Multi-tenant cloud-native SaaS architecture following a decoupled full-stack pattern. 

Frontend (React 19 + TypeScript + Vite) serves an interactive client application styled with Tailwind CSS (Geometric Balance design language) and motion-driven layout transitions.

Backend (Express on Node.js / Cloud Run) exposes secure REST API proxies (\`/api/validate\`), ensuring complete API key isolation for the Gemini API.

Data & Auth Layer (Supabase + PostgreSQL + Row Level Security) handles user identity, multi-tenant workspace partitioning, and report versioning. Relational schema utilizes Postgres JSONB columns for flexible SWOT and market metric payloads with fast indexing.`,

  folderStructure: `ai-startup-validator/
├── server.ts                  # Express backend proxy & Vite dev middleware
├── dist/                      # Production CJS bundle (esbuild)
├── public/                    # Static assets & icons
├── src/
│   ├── main.tsx               # React application entrypoint
│   ├── App.tsx                # Master state controller & routing layout
│   ├── index.css              # Tailwind CSS directives & theme variables
│   ├── types.ts               # Shared TypeScript schemas & validation interfaces
│   ├── components/
│   │   ├── Navbar.tsx         # Header navigation with Geometric theme
│   │   ├── Sidebar.tsx        # Active validation summary & actions
│   │   ├── ExecutiveSummary.tsx # High-contrast summary box
│   │   ├── ScoreGauge.tsx     # SVG score gauge & breakdown metrics
│   │   ├── SwotGrid.tsx       # Bento box SWOT analysis
│   │   ├── MarketMetrics.tsx  # TAM/SAM/SOM financial cards
│   │   ├── CompetitorHeat.tsx # Competitor intensity heat chart
│   │   ├── VerdictCard.tsx    # High-impact decision verdict banner
│   │   ├── DetailedReport.tsx # Comprehensive deep-dive tabs
│   │   ├── ValidationModal.tsx# Startup idea entry dialog
│   │   ├── ArchiveDrawer.tsx  # Saved history drawer with search/filter
│   │   ├── ArchitectureModal.tsx # System Architecture specification
│   │   └── PrintReportView.tsx# Clean print/PDF export layout
│   ├── data/
│   │   ├── sampleIdeas.ts     # Curated test startup prompts
│   │   └── techSpecsData.ts   # System Architecture documentation
│   └── lib/
│       └── geminiService.ts   # API fetch client & mock generator fallback
├── package.json
├── tsconfig.json
└── vite.config.ts`,

  pages: [
    "Dashboard (`/`): Main interactive workspace with active validation report.",
    "Archive (`/archive`): Historical validation repository with search & filtering.",
    "System Specs (`/architecture`): Interactive technical architecture documentation.",
    "Print Export (`/print`): Minimalist high-contrast PDF print layout."
  ],

  components: [
    "Navbar: Geometric theme brand header with route switcher",
    "Sidebar: Active validation context, confidence interval badge & action controls",
    "ExecutiveSummaryCard: Left-bordered accent box for top-level insights",
    "StartupScoreGauge: Interactive circular score indicator (0-100) + breakdown metrics",
    "SwotBentoGrid: 4-quadrant high-contrast SWOT card container",
    "MarketSizeCard: Financial metrics (TAM, SAM, SOM) & YOY growth indicator",
    "CompetitorHeatMap: Visual bar chart displaying rival threat density",
    "VerdictBanner: Bold decision callout with strategic next steps",
    "DetailedSections: Problem, Solution, Target ICP, Revenue Model, GTM, Risk Matrix",
    "ValidationFormModal: Input dialog with industry tags and sample ideas selector",
    "ArchiveDrawer: Filterable historical validation list stored with local persistence"
  ],

  databaseTables: [
    {
      tableName: "users",
      description: "User profiles linked to Supabase Auth UUID",
      columns: ["id UUID PRIMARY KEY", "email VARCHAR(255) UNIQUE", "full_name TEXT", "subscription_tier VARCHAR(50)", "created_at TIMESTAMPTZ"]
    },
    {
      tableName: "validations",
      description: "Validated startup reports with structured JSON payloads",
      columns: ["id UUID PRIMARY KEY DEFAULT gen_random_uuid()", "user_id UUID REFERENCES users(id)", "idea_title TEXT NOT NULL", "industry VARCHAR(100)", "target_region VARCHAR(100)", "overall_score INT CHECK (overall_score BETWEEN 0 AND 100)", "report_payload JSONB NOT NULL", "created_at TIMESTAMPTZ DEFAULT now()"]
    },
    {
      tableName: "swot_records",
      description: "Indexed SWOT vectors for comparative market querying",
      columns: ["id UUID PRIMARY KEY", "validation_id UUID REFERENCES validations(id) ON DELETE CASCADE", "strengths TEXT[]", "weaknesses TEXT[]", "opportunities TEXT[]", "threats TEXT[]"]
    },
    {
      tableName: "competitors",
      description: "Tracked incumbents and rival profiles per validation",
      columns: ["id UUID PRIMARY KEY", "validation_id UUID REFERENCES validations(id)", "competitor_name VARCHAR(255)", "market_share VARCHAR(50)", "threat_level INT"]
    }
  ],

  authFlow: [
    "1. Client triggers OAuth2 PKCE flow via Supabase Auth (Google / GitHub provider).",
    "2. User receives JWT containing User ID and assigned role metadata.",
    "3. Supabase Auth sets secure HttpOnly cookie for seamless session state.",
    "4. Express API checks Authorization header against Supabase JWT secret.",
    "5. Row Level Security (RLS) policies restrict database read/writes strictly to auth.uid()."
  ],

  aiFlow: [
    "1. User submits startup prompt + industry/region metadata via client Validation Modal.",
    "2. Frontend posts payload to backend endpoint `/api/validate`.",
    "3. Express backend constructs structured prompt with Strict JSON Schema (`responseMimeType: application/json`).",
    "4. @google/genai SDK invokes Gemini 3.6 Flash (`gemini-3.6-flash`) with user agent 'aistudio-build'.",
    "5. Gemini generates standard 11-section JSON validation report.",
    "6. Server verifies payload integrity, calculates confidence score, and returns output to client.",
    "7. Frontend stores result in local state and history store."
  ],

  userFlow: [
    "Step 1: User lands on Dashboard and clicks 'New Validation' or picks a sample prompt.",
    "Step 2: User provides startup idea details (Industry, Target Region, Pitch text).",
    "Step 3: Loading indicator demonstrates Gemini 3.6 Flash processing.",
    "Step 4: Geometric Balance dashboard populates Executive Summary, Score Gauge, SWOT, TAM, Competitors, and Verdict.",
    "Step 5: User reviews detailed tabs (ICP, Revenue Tiers, GTM, Risk Matrix).",
    "Step 6: User exports report to PDF, copies JSON, or saves to Archive history."
  ],

  recommendedLibraries: [
    { name: "@google/genai", purpose: "Official TypeScript SDK for Gemini API calls" },
    { name: "express", purpose: "Node.js web framework for proxy API endpoints" },
    { name: "motion", purpose: "Smooth layout animations and tab transition effects" },
    { name: "lucide-react", purpose: "Clean geometric icon set" },
    { name: "tailwindcss", purpose: "Utility-first CSS styling engine" }
  ],

  roadmap: [
    {
      phase: "Phase 1",
      title: "Core AI Engine & UI (Completed)",
      duration: "Weeks 1-2",
      milestones: ["Gemini 3.6 Flash integration", "Geometric Balance UI design system", "11-section validation report generator", "Local storage archive repository"]
    },
    {
      phase: "Phase 2",
      title: "Database & Auth Integration",
      duration: "Weeks 3-4",
      milestones: ["Supabase PostgreSQL integration", "Row Level Security policies", "User authentication (OAuth)", "PDF document export engine"]
    },
    {
      phase: "Phase 3",
      title: "Real-time Competitor Intelligence",
      duration: "Weeks 5-6",
      milestones: ["Google Search grounding integration", "Live web competitor scraper", "Financial model spreadsheet exporter", "Shareable public report links"]
    }
  ]
};
