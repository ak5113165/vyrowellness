// "Build Your Sauna" moves on by itself once a step is complete (founder, 6 Dec 2026):
// cabin → wood → heater → control → accessories. Multi-pick steps (accessories) and
// deselecting an option never advance. These helpers keep that rule testable.

/** Pause before moving on, so the customer sees their pick get its tick first. */
export const AUTO_ADVANCE_MS = 450;

/** 1-based number of the step after `label`, or null when `label` is the last step. */
export function nextStepNumber(steps: readonly string[], label: string): number | null {
  const i = steps.indexOf(label);
  if (i === -1 || i >= steps.length - 1) return null;
  return i + 2;
}
