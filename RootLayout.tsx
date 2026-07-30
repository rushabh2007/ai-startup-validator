import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/common/Footer';

interface RootLayoutProps {
  activeTab?: 'dashboard' | 'archive' | 'architecture';
  savedCount?: number;
  onOpenNewModal?: () => void;
}

export const RootLayout: React.FC<RootLayoutProps> = ({
  savedCount = 0,
  onOpenNewModal,
}) => {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-slate-900 select-none">
      <Navbar
        activeTab="dashboard"
        setActiveTab={() => {}}
        onOpenNewModal={onOpenNewModal || (() => {})}
        savedCount={savedCount}
      />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
