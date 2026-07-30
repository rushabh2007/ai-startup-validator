import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Variants, motion, AnimatePresence } from 'motion/react';
import { ROUTES } from '../config/routes';
import { HomePage } from '../pages/HomePage';
import { DashboardPage } from '../pages/DashboardPage';
import { ArchivePage } from '../pages/ArchivePage';
import { ArchitecturePage } from '../pages/ArchitecturePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ValidationReport, ValidationHistoryItem } from '../types';

interface AppRoutesProps {
  activeReport: ValidationReport;
  onRegenerate: () => void;
  onExportPdf: () => void;
  isLoading: boolean;
  history: ValidationHistoryItem[];
  onSelectHistoryItem: (item: ValidationHistoryItem) => void;
  onDeleteHistoryItem: (id: string) => void;
  onToggleStarHistoryItem: (id: string) => void;
  onClearAll: () => void;
}

const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.15 } },
};

export const AppRoutes: React.FC<AppRoutesProps> = ({
  activeReport,
  onRegenerate,
  onExportPdf,
  isLoading,
  history,
  onSelectHistoryItem,
  onDeleteHistoryItem,
  onToggleStarHistoryItem,
  onClearAll,
}) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="flex-1 flex flex-col overflow-hidden"
      >
        <Routes location={location}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <DashboardPage
                report={activeReport}
                onRegenerate={onRegenerate}
                onExportPdf={onExportPdf}
                isLoading={isLoading}
              />
            }
          />
          <Route
            path={ROUTES.ARCHIVE}
            element={
              <ArchivePage
                history={history}
                onSelectHistoryItem={onSelectHistoryItem}
                onDeleteHistoryItem={onDeleteHistoryItem}
                onToggleStarHistoryItem={onToggleStarHistoryItem}
                onClearAll={onClearAll}
              />
            }
          />
          <Route path={ROUTES.ARCHITECTURE} element={<ArchitecturePage />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};
