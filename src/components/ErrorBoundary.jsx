import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#07140f] px-6 text-center text-[#f7f2e7]">
          <div className="glass-panel max-w-md rounded-2xl p-8">
            <h2 className="font-display text-3xl text-gold-soft">A Momentary Pause</h2>
            <p className="mt-3 text-sm text-[#e8dfcb]/80">
              The 3D scene ran into an issue on this device ({this.state.message}). You can reload to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="glass-button mt-6 rounded-full px-6 py-2.5 text-sm font-medium text-gold-soft"
            >
              Reload World
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
