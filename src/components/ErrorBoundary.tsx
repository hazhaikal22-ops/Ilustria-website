import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Ralat tidak dijangka berlaku.' };
  }

  componentDidCatch(error: Error): void {
    console.error('ILUSTRIA ErrorBoundary:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    let displayText = this.state.message;
    try {
      const parsed = JSON.parse(this.state.message);
      if (parsed?.error) displayText = parsed.error;
    } catch {
      // keep raw message
    }

    return (
      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: '#FFF1D6', color: '#07172F' }}
      >
        <div
          className="max-w-lg w-full p-6 border-2 bg-white space-y-4"
          style={{ borderColor: '#07172F', boxShadow: '6px 6px 0 #D71935' }}
        >
          <h1 className="font-display text-3xl uppercase" style={{ color: '#D71935' }}>
            Ralat Paparan
          </h1>
          <p className="text-sm leading-relaxed">
            Maaf, berlaku masalah semasa memuatkan atau menyimpan data halaman ini.
          </p>
          <p className="text-xs p-3 border bg-[#FFF1D6] break-words" style={{ borderColor: '#07172F' }}>
            {displayText}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="poly-btn px-5 py-2.5 text-sm font-bold"
            style={{ backgroundColor: '#07172F', color: '#FFC629' }}
          >
            Muat Semula Halaman
          </button>
        </div>
      </div>
    );
  }
}
