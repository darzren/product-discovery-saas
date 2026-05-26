"use client";

import { useState } from "react";

interface ApiKeyGateProps {
  onSubmit: (apiKey: string) => void;
}

export default function ApiKeyGate({ onSubmit }: ApiKeyGateProps) {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = key.trim();
    if (!trimmed.startsWith("sk-ant-")) {
      setError("Key must start with sk-ant- — please check and try again.");
      return;
    }
    setError("");
    onSubmit(trimmed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-500 mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.347.284A3.1 3.1 0 0118 17H6a3.1 3.1 0 01-2.79-1.716l-.347-.284z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            {process.env.NEXT_PUBLIC_APP_TITLE || "Product Discovery Agent"}
          </h1>
          <p className="text-slate-400 text-sm">
            AI-powered product discovery from strategy to roadmap
          </p>
        </div>

        {/* Card */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-700">
          <h2 className="text-lg font-semibold text-white mb-1">
            Enter your Anthropic API key
          </h2>
          <p className="text-slate-400 text-sm mb-5">
            Your key is used only in this browser session and is{" "}
            <span className="text-brand-300 font-medium">never stored</span>{" "}
            on our servers.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="sk-ant-api03-..."
                className="w-full bg-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3 pr-12
                           border border-slate-600 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20
                           outline-none transition text-sm font-mono"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
              >
                {showKey ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>

            {error && (
              <p className="text-red-400 text-sm flex items-center gap-1.5">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!key.trim()}
              className="w-full bg-brand-500 hover:bg-brand-600 disabled:bg-slate-600 disabled:cursor-not-allowed
                         text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              Continue
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-700">
            <p className="text-slate-500 text-xs text-center">
              Don&apos;t have a key?{" "}
              <a
                href="https://console.anthropic.com/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-400 hover:text-brand-300 transition underline"
              >
                Get one free at console.anthropic.com
              </a>
            </p>
          </div>
        </div>

        <p className="text-slate-600 text-xs text-center mt-4">
          Sessions are ephemeral — no data is saved when you close this tab.
        </p>
      </div>
    </div>
  );
}
