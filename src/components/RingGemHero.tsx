import { ClubBackground, type ClubBackgroundVariant } from "./ClubBackground";

/** Compatibility wrapper; the scene construction lives in ClubBackground. */
export function RingGemHero({ variant = "kova" }: { variant?: ClubBackgroundVariant; compact?: boolean }) {
  return <ClubBackground variant={variant} />;
}
