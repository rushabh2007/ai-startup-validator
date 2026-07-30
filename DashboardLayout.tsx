import React from 'react';
import { Outlet } from 'react-router-dom';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-slate-50">
      <Outlet />
    </div>
  );
};
