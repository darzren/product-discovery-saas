import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { getSystemPrompt } from "@/lib/system-prompt";

export const runtime = "nodejs";
export const maxDuration = 120; // 2 minutes max for long phase outputs

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequest {
  messages: ChatMessage[];
  apiKey: string;
  initiativeName: string;
  initiativeDescription: string;
}

export async function POST(req: NextRequest) {
  let body: ChatRequest;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { messages, apiKey, initiativeName, initiativeDescription } = body;

  // Validate API key format
  if (!apiKey || !apiKey.startsWith("sk-ant-")) {
    return new Response(
      JSON.stringify({
        error: "Invalid API key. It should start with 'sk-ant-'.",
      }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!messages || messages.length === 0) {
    return new Response(JSON.stringify({ error: "No messages provided" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Build system prompt with initiative context injected
  const baseSystemPrompt = getSystemPrompt();
  const systemPrompt = `${baseSystemPrompt}

# CURRENT INITIATIVE CONTEXT
- Initiative Name: ${initiativeName || "Not specified"}
- Initiative Description: ${initiativeDescription || "Not specified"}

Begin with this context in mind. If Phase 0 has not started yet, welcome the user and kick off Phase 0: Strategy Alignment using the initiative details above.
`;

  // Create a per-request Anthropic client using the user's own API key
  const client = new Anthropic({ apiKey });

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = await client.messages.stream({
          model: "claude-sonnet-4-6",
          max_tokens: 4096,
          system: systemPrompt,
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        });

        for await (const chunk of anthropicStream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            const data = JSON.stringify({ text: chunk.delta.text });
            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          }
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "Unknown error";

        // Surface auth errors clearly
        if (errorMessage.includes("401") || errorMessage.includes("auth")) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: "Invalid or expired API key. Please check your Anthropic API key." })}\n\n`
            )
          );
        } else {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: `API error: ${errorMessage}` })}\n\n`
            )
          );
        }
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
