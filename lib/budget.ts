// Budgetmotorn: vanlig kod räknar, aldrig AI:n.

export type Upplagg = "basvaror-vecka-1" | "jamnt";

export type Veckoplan = {
  friHandling: number; // kr för hela månaden
  matbudget: number; // kr kvar till mat för hela månaden
  veckor: number[]; // kr per vecka, 4 veckor
};

const VECKOR = 4;

/** Föreslaget belopp till fri handling: 15 % av budgeten,
 *  avrundat till närmaste 50 kr, minst 100 kr och högst 800 kr. */
export function foreslagenFriHandling(manadsbudget: number): number {
  if (!Number.isFinite(manadsbudget) || manadsbudget <= 0) return 0;
  const raw = Math.round((manadsbudget * 0.15) / 50) * 50;
  return Math.min(Math.min(800, Math.max(100, raw)), Math.floor(manadsbudget / 2));
}

/** Delar upp månaden. Med "basvaror-vecka-1" får vecka 1 en tredjedel av
 *  matbudgeten (basvaror som räcker hela månaden), resten delas lika. */
export function veckoplan(
  manadsbudget: number,
  friHandling: number,
  upplagg: Upplagg,
): Veckoplan {
  const budget = Math.max(0, Math.floor(manadsbudget || 0));
  const fri = Math.min(budget, Math.max(0, Math.floor(friHandling || 0)));
  const mat = budget - fri;

  let veckor: number[];
  if (upplagg === "basvaror-vecka-1") {
    const v1 = Math.round(mat / 3);
    const ovriga = mat - v1;
    const per = Math.floor(ovriga / (VECKOR - 1));
    veckor = [v1, per, per, ovriga - per * (VECKOR - 2)];
  } else {
    const per = Math.floor(mat / VECKOR);
    veckor = [per, per, per, mat - per * (VECKOR - 1)];
  }
  return { friHandling: fri, matbudget: mat, veckor };
}
