export interface FundraisingStage {
  stage: number;
  targetYen: number;
  label: string;
  unlocks: string;
}

export const FUNDRAISING_STAGES: FundraisingStage[] = [
  { stage: 1, targetYen: 50_000, label: "Aero preview", unlocks: "Preview only. No paid bookings." },
  { stage: 2, targetYen: 500_000, label: "Booking enquiries", unlocks: "Booking enquiries open through the desk." },
  { stage: 3, targetYen: 1_000_000, label: "Licence decision", unlocks: "Licence route decision point." },
  { stage: 4, targetYen: 5_000_000, label: "Type 3 establishment", unlocks: "Type 3 establishment fund. Realistic cost may reach ¥8,000,000." },
];

export function fundraisingState(raisedYen: number) {
  const raised = Math.max(0, Math.floor(raisedYen || 0));
  const reached = FUNDRAISING_STAGES.filter((s) => raised >= s.targetYen);
  const next = FUNDRAISING_STAGES.find((s) => raised < s.targetYen) ?? null;
  return {
    raisedYen: raised,
    currentStage: reached.length,
    nextStage: next,
    paidBookingsAllowed: false as const,
    stages: FUNDRAISING_STAGES.map((s) => ({ ...s, reached: raised >= s.targetYen })),
  };
}
