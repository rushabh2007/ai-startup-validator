import React from 'react';
import { ArchiveDrawer } from '../components/ArchiveDrawer';
import { ValidationHistoryItem } from '../types';

interface ArchivePageProps {
  history: ValidationHistoryItem[];
  onSelectHistoryItem: (item: ValidationHistoryItem) => void;
  onDeleteHistoryItem: (id: string) => void;
  onToggleStarHistoryItem: (id: string) => void;
  onClearAll: () => void;
}

export const ArchivePage: React.FC<ArchivePageProps> = (props) => {
  return (
    <section className="flex-1 p-4 md:p-6 overflow-y-auto bg-transparent relative z-10">
      <ArchiveDrawer {...props} />
    </section>
  );
};
