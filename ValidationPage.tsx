import React from 'react';
import { ValidationModal } from '../components/ValidationModal';

interface ValidationPageProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitValidation: (idea: string, industry: string, region: string, targetStage: string) => void;
  isLoading: boolean;
}

export const ValidationPage: React.FC<ValidationPageProps> = (props) => {
  return <ValidationModal {...props} />;
};
