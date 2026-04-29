import React from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] w-full max-w-2xl mx-auto p-8 glass-card border-red-500/20 rounded-[2rem] text-center mt-12">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle size={40} className="text-red-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Something went wrong</h2>
          <p className="text-gray-400 mb-8 text-lg max-w-md">
            We encountered an unexpected error while rendering the app.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-gradient-to-r from-brand-purple to-brand-orange text-white rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg shadow-brand-purple/20"
          >
            Refresh Application
          </button>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
