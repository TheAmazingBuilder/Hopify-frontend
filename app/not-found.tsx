import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="w-16 h-16 rounded-3xl bg-teal-500/10 text-teal-500 flex items-center justify-center mb-6">
        <Compass className="w-8 h-8" />
      </div>
      <h1 className="text-2xl font-black text-slate-900 dark:text-white">Page not found</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/app/dashboard"
        className="mt-8 inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-2xl font-bold text-sm transition-all"
      >
        Go to dashboard
      </Link>
    </div>
  );
}
