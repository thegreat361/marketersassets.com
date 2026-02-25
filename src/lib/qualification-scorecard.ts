export interface VettingSubmission {
  houseName: string;
  emirate: string;
  entities: string;
  sectors: string[];
  sovereigntyStatus: string;
  intendedUse: string;
  timeline: string;
}

export interface ScorecardResult {
  score: number;
  tier: string;
  breakdown: {
    wastaScale: number;
    sovereignty: number;
    legacy: number;
  };
}

export function scoreVettedHouse(submission: VettingSubmission): ScorecardResult {
  let score = 0;

  const entities = parseInt(submission.entities || '0', 10);
  if (entities >= 50) score += 5;
  else if (entities >= 21) score += 4;
  else if (entities >= 6) score += 3;
  else if (entities >= 1) score += 2;

  const wastaKeywords = ['holding', 'group', 'family office', 'al ', 'bin ', 'sheikh', 'maktoum', 'nahyan', 'emirates', 'difc', 'adgm'];
  const nameLower = (submission.houseName || '').toLowerCase();
  wastaKeywords.forEach(kw => { if (nameLower.includes(kw)) score += 1; });
  score = Math.min(score, 5);

  const sovereignty = submission.sovereigntyStatus || '';
  if (sovereignty.includes('strong preference') || sovereignty.includes('owned infrastructure')) score += 3;
  else if (sovereignty.includes('partial')) score += 2;
  else score += 1;

  const use = submission.intendedUse || '';
  if (use.includes('regional network') || use.includes('white-label') || use.includes('ecosystem') || use.includes('gift') || use.includes('allies')) score += 2;
  else if (use.includes('legacy') || use.includes('generations') || use.includes('preservation')) score += 1;

  score = Math.min(score, 10);

  const tier =
    score >= 8 ? 'Alpha – Primary Whale' :
    score >= 6 ? 'High – Strong Alignment' :
    score >= 4 ? 'Medium – Review' :
    'Low – Archive';

  return {
    score,
    tier,
    breakdown: {
      wastaScale: Math.min(entities >= 50 ? 5 : entities >= 21 ? 4 : entities >= 6 ? 3 : 2, 5),
      sovereignty: sovereignty.includes('strong') ? 3 : sovereignty.includes('partial') ? 2 : 1,
      legacy: use.includes('regional') || use.includes('white-label') ? 2 : 1
    }
  };
}
