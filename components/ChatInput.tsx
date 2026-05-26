"use client";

import { useState, useRef, useEffect } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function ChatInput({ onSend, disabled, placeholder }: ChatInputProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }, [text]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Quick reply suggestions for approval gates
  const quickReplies = ["Approved — proceed", "Yes, continue", "Not yet — let me review"];

  return (
    <div className="bg-slate-800 border-t border-slate-700 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Quick replies (shown only when not disabled) */}
        {!disabled && (
          <div className="flex flex-wrap gap-2 mb-3">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                onClick={() => onSend(reply)}
                className="text-xs bg-slate-700 hover:bg-brand-600 text-slate-300 hover:text-white
                           px-3 py-1.5 rounded-full border border-slate-600 hover:border-brand-500 transition"
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-3 items-end">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={
              disabled
                ? "Waiting for response..."
                : placeholder || "Type your message… (Shift+Enter for new line)"
            }
            rows={1}
            className="flex-1 bg-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3
                       border border-slate-600 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20
                       outline-none transition text-sm resize-none disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            onClick={handleSend}
            disabled={disabled || !text.trim()}
            className="flex-shrink-0 w-11 h-11 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-600
                       disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition"
          >
            {disabled ? (
              <svg className="w-5 h-5 text-slate-400 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>

        <p className="text-slate-600 text-xs mt-2 text-center">
          Session is ephemeral — all data is cleared when you close this tab.
        </p>
      </div>
    </div>
  );
}
