// Carries a machine picked elsewhere on the home page (fleet cards, size guide) into the booking form.
// The form may not be running yet when the visitor taps, so the pick is also kept until it is read.
export const PICK_EVENT = "bh:pick-machine";

type Pick = { name: string; category?: string };

let waiting: Pick | null = null;

export function pickMachine(name: string, category?: string) {
  waiting = { name, category };
  window.dispatchEvent(new CustomEvent(PICK_EVENT));
}

export function takePick(): Pick | null {
  const pick = waiting;
  waiting = null;
  return pick;
}
