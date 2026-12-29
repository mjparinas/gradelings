// The hint for "What is 10 000 less than 300 623?", shared by every grade that asks it.

const PLACES: Record<number, string> = {
  10: "tens",
  100: "hundreds",
  1000: "thousands",
  10000: "ten thousands",
  100000: "hundred thousands",
};

/** True when adding or taking away one `step` changes more than one digit (a 9 going up, or a 0 going down). */
export function stepRegroups(n: number, step: number, more: boolean): boolean {
  return Math.floor(n / step) % 10 === (more ? 9 : 0);
}

/**
 * How to find one `step` more or less than `n`, without giving the answer. "Only one digit changes" is said only
 * when it is true: 300 623 − 10 000 changes two digits, so that hint counts the ten thousands (30 of them) instead.
 */
export function stepHint(n: number, step: number, more: boolean, show: (n: number) => string = String): string {
  const place = PLACES[step];
  if (!stepRegroups(n, step, more)) return `Only the ${place} digit changes. It goes ${more ? "up" : "down"} by 1.`;
  const count = show(Math.floor(n / step));
  const rest = step === 10 ? "The ones digit stays the same." : `The digits after the ${place} stay the same.`;
  return `The ${place} digit is ${more ? 9 : 0}, so more than one digit changes. ${show(n)} has ${count} ${place} in all. What is 1 ${more ? "more" : "less"} than ${count}? ${rest}`;
}
