"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Message } from "@/lib/session";

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export default function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
        ${isUser ? "bg-brand-500 text-white" : "bg-slate-600 text-slate-300"}`}>
        {isUser ? "You" : "AI"}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm
          ${isUser
            ? "bg-brand-500 text-white rounded-tr-sm"
            : "bg-slate-700 text-slate-100 rounded-tl-sm border border-slate-600"
          }
        `}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose prose-sm prose-invert max-w-none
            prose-headings:text-slate-100 prose-headings:font-semibold
            prose-h1:text-lg prose-h2:text-base prose-h3:text-sm
            prose-p:text-slate-200 prose-p:leading-relaxed
            prose-li:text-slate-200
            prose-strong:text-white prose-strong:font-semibold
            prose-code:text-brand-300 prose-code:bg-slate-800 prose-code:rounded prose-code:px-1
            prose-pre:bg-slate-800 prose-pre:border prose-pre:border-slate-600
            prose-blockquote:border-brand-500 prose-blockquote:text-slate-300
            prose-hr:border-slate-600
            prose-table:text-sm
            prose-th:text-slate-300 prose-td:text-slate-200
            [&_table]:border-collapse [&_th]:border [&_th]:border-slate-600 [&_th]:px-3 [&_th]:py-1.5
            [&_td]:border [&_td]:border-slate-600 [&_td]:px-3 [&_td]:py-1.5
          ">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
            {isStreaming && (
              <span className="inline-flex items-center gap-0.5 ml-1">
                <span className="w-1 h-1 bg-brand-400 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1 h-1 bg-brand-400 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1 h-1 bg-brand-400 rounded-full animate-bounce [animation-delay:300ms]" />
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
