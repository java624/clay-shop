import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#faf9f7] text-stone-900 flex flex-col items-center justify-center px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500 mb-4 font-semibold">
            Klei Works Studio
          </p>
          <h1
            className="text-4xl md:text-5xl font-light text-stone-900 uppercase mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Something went wrong
          </h1>
          <p className="text-sm text-stone-600 font-light max-w-md mb-8 leading-relaxed">
            An unexpected error interrupted this page. Please reload or return to the studio home page.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-7 py-3 text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors"
            >
              Reload page
            </button>
            <a
              href="/"
              className="px-7 py-3 text-[11px] uppercase tracking-[0.28em] font-semibold border border-stone-300 text-stone-800 hover:border-stone-800 transition-colors"
            >
              Return home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
