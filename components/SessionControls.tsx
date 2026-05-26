"use client";

import { useState } from "react";

interface SessionControlsProps {
  initiativeName: string;
  onNewSession: () => void;
}

export default function SessionControls({ initiativeName, onNewSession }: SessionControlsProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleReset = () => {
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }
    onNewSession();
  };

  return (
    <div className="flex items-center gap-2">
      {/* Initiative name chip */}
      <div className="hidden sm:flex items-center gap-1.5 bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded-full border border-slate-600 max-w-[200px]">
        <svg className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <span className="truncate">{initiativeName}</span>
      </div>

      {/* Reset button */}
      {showConfirm ? (
        <div className="flex items-center gap-2">
          <span className="text-xs text-red-400">Clear all?</span>
          <button
            onClick={() => { onNewSession(); setShowConfirm(false); }}
            className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg transition"
          >
            Yes, clear
          </button>
          <button
            onClick={() => setShowConfirm(false)}
            className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={handleReset}
          className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg
                     border border-slate-600 hover:border-red-500/50 transition flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          New Session
        </button>
      )}
    </div>
  );
}
