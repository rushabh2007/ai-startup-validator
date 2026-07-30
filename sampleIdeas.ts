export interface SampleIdea {
  title: string;
  industry: string;
  region: string;
  description: string;
}

export const SAMPLE_IDEAS: SampleIdea[] = [
  {
    title: "Industrial Tool Sharing Platform",
    industry: "Logistics",
    region: "North America",
    description: "Peer-to-peer heavy machinery and specialized industrial tool rental marketplace for small to mid-sized construction firms with IoT tracking.",
  },
  {
    title: "AI B2B Invoice Reconciliation",
    industry: "FinTech",
    region: "Global",
    description: "Automated multi-currency accounts receivable matching using multi-modal LLMs to eliminate manual enterprise bank statement reconciliation.",
  },
  {
    title: "CGM-Synced Personal Nutrition",
    industry: "HealthTech",
    region: "North America & EU",
    description: "AI dietary recommendations and weekly hyper-personalized fresh meal plan delivery synced with continuous glucose monitors.",
  },
  {
    title: "Solar Grid Decentralized Micro-Certificates",
    industry: "CleanTech",
    region: "LATAM & Asia",
    description: "Peer-to-peer solar energy trading protocol and carbon offset micro-certificates for residential rooftop panel owners.",
  },
  {
    title: "Developer API Security Gateway",
    industry: "Cybersecurity",
    region: "Global",
    description: "Real-time prompt injection firewall and data masking proxy for enterprise LLM application deployments.",
  },
];
