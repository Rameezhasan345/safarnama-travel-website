import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mb-6">
        <Compass className="w-9 h-9" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-700">404 Error</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 mt-2 mb-3">
        Off the Mapped Trail
      </h1>
      <p className="text-slate-600 max-w-md mb-8 text-sm sm:text-base">
        The page you are looking for doesn't exist or has been moved to a new destination.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm shadow-md transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Return to Safarnama Home</span>
      </Link>
    </div>
  );
}
