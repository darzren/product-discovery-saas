"use client";

import { useState } from "react";

interface InitiativeFormProps {
  onSubmit: (name: string, description: string) => void;
  onBack: () => void;
}

export default function InitiativeForm({ onSubmit, onBack }: InitiativeFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim(), description.trim());
  };

  const examples = [
    "AI-powered expense tracker for SMBs",
    "B2B SaaS onboarding redesign",
    "Mobile loyalty app for retail",
    "Internal HR self-service portal",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-500 mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Start a New Initiative</h1>
          <p className="text-slate-400 text-sm">
            Describe what you&apos;re building — the agent will guide you through the discovery process.
          </p>
        </div>

        {/* Card */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Initiative Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. AI-powered expense tracker for SMBs"
                maxLength={120}
                className="w-full bg-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3
                           border border-slate-600 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20
                           outline-none transition text-sm"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Brief Description{" "}
                <span className="text-slate-500 font-normal">(optional)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What problem does it solve? Who is the target customer? What's the context?"
                rows={3}
                maxLength={600}
                className="w-full bg-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3
                           border border-slate-600 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20
                           outline-none transition text-sm resize-none"
              />
              <p className="text-slate-600 text-xs mt-1">{description.length}/600</p>
            </div>

            {/* Example chips */}
            <div>
              <p className="text-xs text-slate-500 mb-2">Quick examples:</p>
              <div className="flex flex-wrap gap-2">
                {examples.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => setName(ex)}
                    className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-full
                               border border-slate-600 hover:border-brand-500 transition"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium py-3 rounded-lg transition text-sm"
              >
                ← Back
              </button>
              <button
                type="submit"
                disabled={!name.trim()}
                className="flex-[2] bg-brand-500 hover:bg-brand-600 disabled:bg-slate-600 disabled:cursor-not-allowed
                           text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 text-sm"
              >
                Start Discovery
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        <p className="text-slate-600 text-xs text-center mt-4">
          Phase 0: Strategy Alignment will begin automatically.
        </p>
      </div>
    </div>
  );
}
