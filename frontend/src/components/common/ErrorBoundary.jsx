import React, { Component } from "react";
import { AlertCircle, RefreshCw, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Top-level application Error Boundary.
 * Catches unhandled runtime errors in React component tree, preventing blank white screens.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("[ErrorBoundary caught an error]:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = "/dashboard";
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen w-full flex items-center justify-center p-6 bg-background text-foreground">
          <div className="max-w-md w-full p-8 rounded-3xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-md text-center space-y-5 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto shadow-inner">
              <AlertCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-tight">Something went wrong</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                An unexpected interface error occurred. Your study progress is safely persisted.
              </p>
            </div>

            {import.meta.env.DEV && this.state.error && (
              <div className="text-left bg-muted/50 p-3 rounded-xl border border-border/50 max-h-40 overflow-y-auto text-xs font-mono text-muted-foreground">
                <p className="font-semibold text-destructive">{this.state.error.toString()}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={this.handleReset}
                className="w-full sm:w-auto gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Try Again
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={this.handleReload}
                className="w-full sm:w-auto gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reload
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={this.handleGoHome}
                className="w-full sm:w-auto gap-1.5 cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" /> Dashboard
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
