export type Phase = 0 | 1 | 2 | 3 | 4;

export const PHASE_LABELS: Record<Phase, string> = {
  0: "Strategy Alignment",
  1: "Discovery",
  2: "Validation",
  3: "Solution Design",
  4: "Roadmap & Delivery",
};

const PHASE_PATTERNS: { phase: Phase; patterns: RegExp[] }[] = [
  {
    phase: 4,
    patterns: [
      /phase\s*4/i,
      /roadmap\s*[&and]*\s*delivery/i,
      /delivery\s*planning/i,
    ],
  },
  {
    phase: 3,
    patterns: [/phase\s*3/i, /solution\s*design/i, /prototype\s*brief/i],
  },
  {
    phase: 2,
    patterns: [/phase\s*2/i, /validation/i, /assumption\s*(testing|register)/i],
  },
  {
    phase: 1,
    patterns: [
      /phase\s*1/i,
      /discovery/i,
      /customer\s*insight/i,
      /market\s*analysis/i,
    ],
  },
  {
    phase: 0,
    patterns: [
      /phase\s*0/i,
      /strategy\s*alignment/i,
      /strategic\s*alignment/i,
      /business\s*case/i,
    ],
  },
];

/**
 * Detects the current phase from the latest assistant message content.
 * Returns null if no phase marker is found (keeps the current phase).
 */
export function detectPhase(text: string): Phase | null {
  for (const { phase, patterns } of PHASE_PATTERNS) {
    if (patterns.some((p) => p.test(text))) {
      return phase;
    }
  }
  return null;
}

/**
 * Checks if the assistant is presenting an approval gate.
 */
export function isApprovalGate(text: string): boolean {
  return /approval\s*gate|proceed\s*to\s*phase|ready\s*to\s*(advance|move)/i.test(
    text
  );
}
