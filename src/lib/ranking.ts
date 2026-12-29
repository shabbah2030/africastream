// Feed ranking v1 — from pre-build doc section 8. Pure function, unit-testable.
export type Candidate = { affinity:number; engagementRate:number; ageHours:number;
  businessRelevance:number; quality:number; diversityBonus:number; penalty:number };
export function feedScore(c: Candidate): number {
  const recency = Math.exp(-c.ageHours / 72);
  return 0.30*c.affinity + 0.25*Math.min(c.engagementRate,1) + 0.15*recency
       + 0.15*c.businessRelevance + 0.10*c.quality + 0.05*c.diversityBonus - c.penalty;
}
export function engagementRate(likes:number,comments:number,shares:number,saves:number,views:number){
  return (likes + 2*comments + 3*shares + 2*saves) / Math.max(views, 50);
}
