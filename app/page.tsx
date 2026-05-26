"use client";

import { useState, useEffect, useCallback } from "react";
import ApiKeyGate from "@/components/ApiKeyGate";
import InitiativeForm from "@/components/InitiativeForm";
import PhaseProgressBar from "@/components/PhaseProgressBar";
import ChatWindow from "@/components/ChatWindow";
import ChatInput from "@/components/ChatInput";
import SessionControls from "@/components/SessionControls";
import { detectPhase } from "@/lib/phase-detector";
import { saveSession, loadSession, clearSession } from "@/lib/session";
import type { Phase } from "@/lib/phase-detector";
import type { Message, SessionState } from "@/lib/session";

type AppStep = "api-key" | "initiative" | "chat";

export default function Home() {
  const [step, setStep] = useState<AppStep>("api-key");
  const [apiKey, setApiKey] = useState("");
  const [initiativeName, setInitiativeName] = useState("");
  const [initiativeDescription, setInitiativeDescription] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentPhase, setCurrentPhase] = useState<Phase>(0);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");

  // Restore session from sessionStorage on mount
  useEffect(() => {
    const saved = loadSession();
    if (saved) {
      setApiKey(saved.apiKey);
      setInitiativeName(saved.initiativeName);
      setInitiativeDescription(saved.initiativeDescription);
      setMessages(saved.messages);
      setCurrentPhase(saved.currentPhase);
      setStep("chat");
    }
  }, []);

  // Persist session whenever key state changes
  useEffect(() => {
    if (step === "chat" && apiKey) {
      const state: SessionState = {
        apiKey,
        initiativeName,
        initiativeDescription,
        messages,
        currentPhase,
      };
      saveSession(state);
    }
  }, [step, apiKey, initiativeName, initiativeDescription, messages, currentPhase]);

  const sendMessage = useCallback(
    async (userText: string, autoMessages?: Message[]) => {
      if (isStreaming) return;

      const newMessages: Message[] = [
        ...(autoMessages ?? messages),
        { role: "user", content: userText },
      ];
      setMessages(newMessages);
      setIsStreaming(true);
      setStreamingContent("");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: newMessages,
            apiKey,
            initiativeName,
            initiativeDescription,
          }),
        });

        if (!res.ok || !res.body) {
          const err = await res.json().catch(() => ({ error: "Unknown error" }));
          const errorMsg = err.error || "Request failed";
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: `⚠️ **Error:** ${errorMsg}` },
          ]);
          setIsStreaming(false);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6).trim();
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              if (parsed.error) {
                fullText += `\n\n⚠️ **Error:** ${parsed.error}`;
              } else if (parsed.text) {
                fullText += parsed.text;
                setStreamingContent(fullText);

                // Detect phase from streaming content
                const detected = detectPhase(fullText);
                if (detected !== null && detected !== currentPhase) {
                  setCurrentPhase(detected);
                }
              }
            } catch {
              // Skip malformed SSE lines
            }
          }
        }

        // Finalize: move streaming content to messages
        if (fullText) {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: fullText },
          ]);
        }
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : "Network error";
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `⚠️ **Network error:** ${errMsg}` },
        ]);
      } finally {
        setIsStreaming(false);
        setStreamingContent("");
      }
    },
    [isStreaming, messages, apiKey, initiativeName, initiativeDescription, currentPhase]
  );

  // Handle API key submission
  const handleApiKey = (key: string) => {
    setApiKey(key);
    setStep("initiative");
  };

  // Handle initiative form submission → go straight to chat and fire first message
  const handleInitiative = (name: string, description: string) => {
    setInitiativeName(name);
    setInitiativeDescription(description);
    setStep("chat");

    // Auto-send the opening message to kick off Phase 0
    const openingMessage = description
      ? `I want to run product discovery for: "${name}"\n\nContext: ${description}`
      : `I want to run product discovery for: "${name}"`;

    // Use empty messages array (fresh session)
    sendMessage(openingMessage, []);
  };

  // Full session reset
  const handleNewSession = () => {
    clearSession();
    setApiKey("");
    setInitiativeName("");
    setInitiativeDescription("");
    setMessages([]);
    setCurrentPhase(0);
    setStreamingContent("");
    setIsStreaming(false);
    setStep("api-key");
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  if (step === "api-key") {
    return <ApiKeyGate onSubmit={handleApiKey} />;
  }

  if (step === "initiative") {
    return (
      <InitiativeForm
        onSubmit={handleInitiative}
        onBack={() => setStep("api-key")}
      />
    );
  }

  // Chat view
  return (
    <div className="flex flex-col h-screen bg-slate-900">
      {/* Top nav */}
      <header className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.347.284A3.1 3.1 0 0118 17H6a3.1 3.1 0 01-2.79-1.716l-.347-.284z" />
            </svg>
          </div>
          <span className="font-semibold text-white text-sm hidden sm:block">
            {process.env.NEXT_PUBLIC_APP_TITLE || "Product Discovery Agent"}
          </span>
        </div>
        <SessionControls
          initiativeName={initiativeName}
          onNewSession={handleNewSession}
        />
      </header>

      {/* Phase progress */}
      <PhaseProgressBar currentPhase={currentPhase} />

      {/* Chat messages */}
      <ChatWindow
        messages={messages}
        streamingContent={streamingContent}
        isStreaming={isStreaming}
      />

      {/* Input */}
      <ChatInput
        onSend={sendMessage}
        disabled={isStreaming}
        placeholder="Reply to the agent… (Shift+Enter for new line)"
      />
    </div>
  );
}
