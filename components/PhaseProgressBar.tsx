"use client";

import type { Phase } from "@/lib/phase-detector";
import { PHASE_LABELS } from "@/lib/phase-detector";

interface PhaseProgressBarProps {
  currentPhase: Phase;
}

export default function PhaseProgressBar({ currentPhase }: PhaseProgressBarProps) {
  const phases = [0, 1, 2, 3, 4] as Phase[];

  return (
    <div className="bg-slate-800 border-b border-slate-700 px-4 py-3">
      <div className="max-w-4xl mx-auto">
        {/* Mobile: compact */}
        <div className="sm:hidden flex items-center gap-2">
          <span className="text-xs text-slate-400">Phase {currentPhase}:</span>
          <span className="text-xs font-semibold text-brand-300">
            {PHASE_LABELS[currentPhase]}
          </span>
          <span className="ml-auto text-xs text-slate-500">
            {currentPhase}/4 complete
          </span>
        </div>

        {/* Desktop: full progress bar */}
        <div className="hidden sm:flex items-center gap-1">
          {phases.map((phase, idx) => {
            const isComplete = phase < currentPhase;
            const isCurrent = phase === currentPhase;
            const isFuture = phase > currentPhase;

            return (
              <div key={phase} className="flex items-center flex-1">
                {/* Step indicator */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                      ${isComplete ? "bg-brand-500 text-white" : ""}
                      ${isCurrent ? "bg-brand-500 text-white ring-4 ring-brand-500/20" : ""}
                      ${isFuture ? "bg-slate-700 text-slate-500" : ""}
                    `}
                  >
                    {isComplete ? (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      phase
                    )}
                  </div>
                  <span
                    className={`mt-1 text-xs whitespace-nowrap transition-all
                      ${isComplete ? "text-brand-400" : ""}
                      ${isCurrent ? "text-brand-300 font-semibold" : ""}
                      ${isFuture ? "text-slate-600" : ""}
                    `}
                  >
                    {PHASE_LABELS[phase]}
                  </span>
                </div>

                {/* Connector line (not after last item) */}
                {idx < phases.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 mb-4 transition-all"
                    style={{
                      background: isComplete
                        ? "rgb(74 108 247)"
                        : "rgb(51 65 85)",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
