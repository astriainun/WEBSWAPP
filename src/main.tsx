// Polyfill localStorage dynamically to avoid DOMException (SecurityError) in sandboxed browser iframes
try {
  if (typeof window !== "undefined") {
    const storageCheck = window.localStorage;
    storageCheck.setItem("__storage_check__", "1");
    storageCheck.removeItem("__storage_check__");
  }
} catch (e) {
  const polyfillStore: Record<string, string> = {};
  const polyfillStorage = {
    getItem(key: string): string | null {
      return key in polyfillStore ? polyfillStore[key] : null;
    },
    setItem(key: string, value: string): void {
      polyfillStore[key] = value;
    },
    removeItem(key: string): void {
      delete polyfillStore[key];
    },
    clear(): void {
      for (const key in polyfillStore) {
        delete polyfillStore[key];
      }
    },
    get length(): number {
      return Object.keys(polyfillStore).length;
    },
    key(index: number): string | null {
      const keys = Object.keys(polyfillStore);
      return index >= 0 && index < keys.length ? keys[index] : null;
    }
  };
  try {
    Object.defineProperty(window, "localStorage", {
      get() {
        return polyfillStorage;
      },
      configurable: true,
    });
  } catch (err) {
    console.error("Failed to polyfill localStorage", err);
  }
}

import React, { Component, ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import AppRoutes from "./app/AppRoutes.tsx";
import "./styles/index.css";
// import { testConnection } from "./lib/firebase/firebase";

// testConnection();

class GlobalErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error("Global React Error Caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Return children anyway or a null to avoid showing the red UI
      return this.props.children;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")!).render(
  <GlobalErrorBoundary>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </GlobalErrorBoundary>,
);
