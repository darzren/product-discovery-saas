import fs from "fs";
import path from "path";

// Path to the agent template repo (one level up from saas/)
const REPO_ROOT = process.cwd();

let cachedSystemPrompt: string | null = null;

/**
 * Reads and compiles all agent markdown files into a single system prompt.
 * Cached after first load (build-time or first request).
 */
export function getSystemPrompt(): string {
  if (cachedSystemPrompt) return cachedSystemPrompt;

  const parts: string[] = [];

  // 1. Core identity / prompt
  const promptFile = path.join(REPO_ROOT, ".prompt.md");
  if (fs.existsSync(promptFile)) {
    parts.push("# SYSTEM IDENTITY\n");
    parts.push(fs.readFileSync(promptFile, "utf-8"));
    parts.push("\n\n");
  }

  // 2. Operating instructions
  const instructionsFile = path.join(REPO_ROOT, ".instructions.md");
  if (fs.existsSync(instructionsFile)) {
    parts.push("# OPERATING INSTRUCTIONS\n");
    parts.push(fs.readFileSync(instructionsFile, "utf-8"));
    parts.push("\n\n");
  }

  // 3. All agent definitions
  const agentsDir = path.join(REPO_ROOT, "agents");
  if (fs.existsSync(agentsDir)) {
    const agentFiles = fs
      .readdirSync(agentsDir)
      .filter((f) => f.endsWith(".agent.md"))
      .sort();

    parts.push("# AGENT DEFINITIONS\n\n");
    for (const file of agentFiles) {
      const agentName = file.replace(".agent.md", "").toUpperCase();
      parts.push(`## AGENT: ${agentName}\n`);
      parts.push(fs.readFileSync(path.join(agentsDir, file), "utf-8"));
      parts.push("\n\n---\n\n");
    }
  }

  // 4. Web-specific overrides
  parts.push(`
# WEB SESSION CONTEXT

You are running as a web SaaS interface. Important adaptations:
- The user is accessing you via a browser-based chat UI, NOT Claude Code
- You do NOT have access to a filesystem, terminal, or Claude Code tools
- All output must be plain text or Markdown — no tool calls, no file operations
- Each user session is ephemeral and isolated — no data is saved after the session ends
- Guide the user through Phase 0 → Phase 4 conversationally, producing structured Markdown documents as output
- When you would normally "save a file", instead display the document content directly in the chat
- Approval gates work via the user typing confirmation (e.g. "approved", "proceed", "yes")
- Be concise in questions but thorough in deliverables

Start every new session by welcoming the user and beginning Phase 0: Strategy Alignment.
`);

  cachedSystemPrompt = parts.join("");
  return cachedSystemPrompt;
}
