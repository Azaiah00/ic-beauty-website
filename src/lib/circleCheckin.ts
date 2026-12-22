/**
 * The H.A.I.R. Circle 5-Minute Check-In (Iisha's survey for Circle members, pinned in Skool).
 * One list of questions, shared by the member form (/circle/check-in) and the owner dashboard,
 * so the dashboard can line up a member's "Before the program" and "Day 90" scores.
 */
export const CHECKIN_FORM = "circle-checkin";
export const CHECKIN_PATH = "/circle/check-in";
export const STAGES = ["Before the program", "Day 90"] as const;

export const RATINGS = [
  { key: "q-confidence-caring-for-hair", short: "Confidence", q: "How confident are you in caring for your hair?" },
  { key: "q-understanding-hair-and-scalp-needs", short: "Understanding", q: "How well do you understand your hair and scalp's needs?" },
  { key: "q-consistency-with-routine", short: "Consistency", q: "How consistent are you with your hair care routine?" },
  { key: "q-satisfaction-with-relationship-with-hair", short: "Satisfaction", q: "How satisfied are you with your relationship with your hair?" },
  { key: "q-empowered-to-make-hair-decisions", short: "Empowerment", q: "How empowered do you feel to make your own hair care decisions?" },
] as const;

export const REFLECTIONS = [
  { key: "q-three-words-for-my-hair-today", q: "What three words describe your relationship with your hair today?" },
  { key: "q-biggest-hair-challenge-right-now", q: "What is your biggest challenge with your hair right now?" },
  { key: "q-what-would-make-me-proud", q: "What would make you feel proud of your hair wellness journey?" },
] as const;
