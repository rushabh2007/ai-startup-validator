import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<Props, State> {
  declare props: Readonly<Props>;
  
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-rose-50 border border-rose-200 text-rose-900 max-w-lg mx-auto my-12 rounded-xs space-y-4">
          <div className="flex items-center gap-2 font-bold uppercase text-xs tracking-wider text-rose-700">
            <AlertTriangle className="w-4 h-4" />
            <span>Component Render Error</span>
          </div>
          <p className="text-xs text-rose-800 font-mono">
            {this.state.error?.message || 'An unexpected UI error occurred.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-rose-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer hover:bg-rose-800 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
