import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#4E5053] px-6 text-center text-[#FAF9F6]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FBBF24]">
            PORTFOLIO RECOVERY
          </p>
          <h1 className="mt-2 font-serif text-3xl">
            Something went wrong loading this view.
          </h1>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#1E2022] px-6 py-2.5 text-xs font-semibold text-[#FBBF24] shadow-md transition-opacity hover:opacity-90"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
