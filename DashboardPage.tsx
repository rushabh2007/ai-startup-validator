import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { ExecutiveSummaryCard } from '../components/ExecutiveSummaryCard';
import { ScoreGaugeCard } from '../components/ScoreGaugeCard';
import { SwotGrid } from '../components/SwotGrid';
import { MarketMetricsCard } from '../components/MarketMetricsCard';
import { CompetitorHeatCard } from '../components/CompetitorHeatCard';
import { VerdictCard } from '../components/VerdictCard';
import { DetailedSections } from '../components/DetailedSections';
import { AiThinkingOverlay } from '../components/common/AiThinkingOverlay';
import { ValidationReport } from '../types';
import { Variants, motion, AnimatePresence } from 'motion/react';

interface DashboardPageProps {
  report: ValidationReport;
  onRegenerate: () => void;
  onExportPdf: () => void;
  isLoading: boolean;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export const DashboardPage: React.FC<DashboardPageProps> = ({
  report,
  onRegenerate,
  onExportPdf,
  isLoading,
}) => {
  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-transparent relative z-10">
      {/* Left Active Validation Sidebar */}
      <Sidebar
        report={report}
        onRegenerate={onRegenerate}
        onExportPdf={onExportPdf}
        isRegenerating={isLoading}
      />

      {/* Dashboard Canvas Area */}
      <section className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <AiThinkingOverlay ideaSnippet={report?.idea} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard-content"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="space-y-4"
            >
              {/* Top Bento Row: Executive Summary + Score Gauge */}
              <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-8 flex flex-col">
                  <ExecutiveSummaryCard
                    executiveSummary={report.executiveSummary}
                    problemStatement={report.problemStatement}
                    solution={report.solution}
                  />
                </div>

                <div className="lg:col-span-4 flex flex-col">
                  <ScoreGaugeCard
                    score={report.startupScore?.overallScore}
                    breakdown={report.startupScore?.breakdown}
                    verdict={report.startupScore?.verdict}
                  />
                </div>
              </motion.div>

              {/* Middle Row: SWOT 4-Column Bento */}
              <motion.div variants={itemVariants} className="grid grid-cols-12 gap-4">
                <SwotGrid swot={report.swotAnalysis} />
              </motion.div>

              {/* Bottom Row: Market Size + Competitor Heat + Verdict */}
              <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MarketMetricsCard marketSize={report.marketSize} />
                <CompetitorHeatCard competitorData={report.competitorAnalysis} />
                <VerdictCard
                  verdict={report.startupScore?.verdict}
                  recommendation={report.startupScore?.recommendation}
                />
              </motion.div>

              {/* Expanded Detailed Sections */}
              <motion.div variants={itemVariants}>
                <DetailedSections report={report} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};
