"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="w-16 h-16 rounded-3xl bg-rose-500/10 text-rose-500 flex items-center justify-center mb-6">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h1 className="text-2xl font-black text-slate-900 dark:text-white">Something went wrong</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md">
        An unexpected error occurred. You can try again, or go back to the dashboard.
      </p>
      <button
        onClick={reset}
        className="mt-8 inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-2xl font-bold text-sm transition-all"
      >
        <RotateCcw className="w-4 h-4" /> Try again
      </button>
    </div>
  );
}
