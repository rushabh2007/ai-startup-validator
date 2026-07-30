import React from 'react';
import { TechArchitectureView } from '../components/TechArchitectureModal';

export const ArchitecturePage: React.FC = () => {
  return (
    <section className="flex-1 p-4 md:p-6 overflow-y-auto bg-transparent relative z-10">
      <TechArchitectureView />
    </section>
  );
};
