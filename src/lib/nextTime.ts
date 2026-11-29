// Clean stopping points and calm "next time" curiosity teasers for the end of a session.
// Designed so stopping feels good (especially once the daily goal is met) while planting a gentle,
// zero-pressure reason to come back tomorrow.

export interface NextTimeInput {
  minutesToday: number;
  goalMinutes: number;
  /** A started unit within a few right answers of levelling up. */
  closeUnit?: { title: string; questions: number; icon: string; kidLabel: string };
  /** Whether the Story Library is open for this child and still has unread stories. */
  hasUnreadStories?: boolean;
  /** An unstarted unit in the child's subjects to spark curiosity when nothing is close to levelling up. */
  freshUnit?: { title: string; emoji: string };
}

export interface NextTimePlan {
  /** Shown when today's learning goal is met so ending screen time feels complete and peaceful. */
  stopLine?: string;
  /** One forward-looking curiosity line for the next session. */
  teaser?: string;
}

/** Maximum questions-away count that still feels "almost there" as a next-session teaser. */
export const TEASER_MAX_QUESTIONS = 3;

export function buildNextTime(input: NextTimeInput): NextTimePlan {
  const stopLine =
    input.goalMinutes > 0 && input.minutesToday >= input.goalMinutes
      ? "✅ Great stopping point — you finished today's learning goal! Come back tomorrow when you're ready."
      : undefined;

  let teaser: string | undefined;
  if (input.closeUnit && input.closeUnit.questions > 0 && input.closeUnit.questions <= TEASER_MAX_QUESTIONS) {
    const { questions, title, icon, kidLabel } = input.closeUnit;
    teaser = `🌱 Next time: ${questions} right ${questions === 1 ? "answer" : "answers"} to grow ${title} into ${icon} ${kidLabel}`;
  } else if (input.hasUnreadStories) {
    teaser = "📖 Next time: a read-along story is waiting on your Just right shelf";
  } else if (input.freshUnit) {
    teaser = `🗺️ Next time: explore ${input.freshUnit.emoji} ${input.freshUnit.title}`;
  }

  return { stopLine, teaser };
}
