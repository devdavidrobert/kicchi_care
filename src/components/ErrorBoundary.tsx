import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-cream text-ink-900 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-brand-900/10 shadow-sm p-8 text-center">
            <h1 className="text-2xl font-semibold text-ink-900">Something went wrong</h1>
            <p className="mt-3 text-sm text-ink-700 leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-600 text-white px-6 py-2.5 text-sm font-medium hover:bg-brand-700 cursor-pointer"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
