import { calculateMatchScore } from '@/lib/ats-matcher';

export type RoastHeat = 'mild' | 'medium' | 'savage';

export interface BuzzwordHit {
  phrase: string;
  count: number;
  whyBad: string;
  replacement: string;
}

export interface BulletRoast {
  original: string;
  issues: string[];
  roastComment: string;
  rewrite: string;
  severity: 'high' | 'medium' | 'low';
}

export interface SectionAudit {
  id: 'contact' | 'summary' | 'experience' | 'skills' | 'education';
  label: string;
  status: 'pass' | 'warn' | 'fail';
  score: number;
  roast: string;
  fix: string;
}

export interface CategoryScore {
  key: 'impact' | 'buzzwords' | 'verbs' | 'structure';
  label: string;
  score: number;
  summary: string;
}

export interface SixSecondTest {
  decision: 'Instant Pass' | 'Maybe Pile' | '6-Second Rejection';
  headline: string;
  readTimeSeconds: number;
  estimatedPages: number;
  wordCount: number;
  bulletCount: number;
  quantifiedBulletPct: number;
  firstImpression: string;
}

export interface RoastReport {
  heat: RoastHeat;
  overallScore: number;
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' | 'F';
  verdictTitle: string;
  verdictSubtitle: string;
  roastMonologue: string;
  sixSecondTest: SixSecondTest;
  categories: CategoryScore[];
  sections: SectionAudit[];
  buzzwords: BuzzwordHit[];
  bulletRoasts: BulletRoast[];
  redFlags: string[];
  quickWins: string[];
  jdMatch: {
    hasJd: boolean;
    score: number;
    matched: string[];
    missing: string[];
  };
  strengths: string[];
}

interface ClicheEntry {
  phrase: string;
  re: RegExp;
  whyBad: string;
  replacement: string;
}

const CLICHE_DICTIONARY: ClicheEntry[] = [
  {
    phrase: 'responsible for',
    re: /\bresponsible for\b/gi,
    whyBad: 'Reads like a copy-pasted job description, not something you actually achieved.',
    replacement: 'Replace with an ownership verb: "Led", "Built", "Owned", or "Delivered".',
  },
  {
    phrase: 'duties included',
    re: /\bduties included\b/gi,
    whyBad: 'Tells recruiters what you were supposed to do, not whether you were any good at it.',
    replacement: 'Lead directly with outcomes: "Managed 12 enterprise accounts, growing retention 18%."',
  },
  {
    phrase: 'team player',
    re: /\bteam[- ]player\b/gi,
    whyBad: 'Zero-evidence fluff. Everyone claims this, so recruiters skip straight past it.',
    replacement: 'Show collaboration with proof: "Partnered with 4 engineers & 2 designers to ship..."',
  },
  {
    phrase: 'hardworking / hard-working',
    re: /\bhard[- ]?working\b/gi,
    whyBad: 'Unverifiable self-praise that wastes prime top-of-page real estate.',
    replacement: 'Prove effort via output: "Shipped 14 production releases ahead of Q3 deadline."',
  },
  {
    phrase: 'detail-oriented',
    re: /\bdetail[- ]oriented\b/gi,
    whyBad: 'The #1 most overused filler phrase on LinkedIn and resumes.',
    replacement: 'Demonstrate accuracy: "Audited 2,500+ monthly invoices, cutting billing errors by 94%."',
  },
  {
    phrase: 'results-driven',
    re: /\bresults[- ]?(driven|oriented)\b/gi,
    whyBad: 'Empty label if the bullets underneath lack actual numbers and results.',
    replacement: 'Delete the adjective and put a real revenue, speed, or conversion metric first.',
  },
  {
    phrase: 'self-starter',
    re: /\bself[- ]starter\b/gi,
    whyBad: 'Buzzword cliché that sounds like a 2012 template.',
    replacement: 'Prove initiative: "Initiated automated QA pipeline that saved 9 hrs/week."',
  },
  {
    phrase: 'go-getter',
    re: /\bgo[- ]getter\b/gi,
    whyBad: 'Sounds dated and vague; hiring managers want concrete wins.',
    replacement: 'Describe a goal you beat: "Exceeded Q4 sales quota by 132% ($480K ARR)."',
  },
  {
    phrase: 'think outside the box',
    re: /\bthink(ing)? outside the box\b/gi,
    whyBad: 'Instant eye-roll cliché that signals weak writing.',
    replacement: 'Explain the creative fix: "Redesigned onboarding flow, lifting Day-7 retention 22%."',
  },
  {
    phrase: 'synergy',
    re: /\bsynerg(y|ies|istic)\b/gi,
    whyBad: 'Corporate jargon bingo word with zero concrete meaning.',
    replacement: 'Name the actual cross-team outcome you drove.',
  },
  {
    phrase: 'passionate',
    re: /\bpassionate(\s+about)?\b/gi,
    whyBad: 'Filler word unless backed by shipped projects, open-source work, or metrics.',
    replacement: 'Lead with years of experience + domain impact instead.',
  },
  {
    phrase: 'fast learner / quick learner',
    re: /\b(fast|quick) learner\b/gi,
    whyBad: 'Tells instead of shows; recruiters assume everyone should learn on the job.',
    replacement: 'Show speed: "Ramped on Kubernetes & Terraform in 3 weeks to migrate 8 services."',
  },
  {
    phrase: 'excellent communication skills',
    re: /\b(excellent|strong|great) communication( skills)?\b/gi,
    whyBad: 'Claimed on 90% of resumes, yet proves nothing on its own.',
    replacement: 'Prove it: "Presented quarterly product roadmaps to VP-level stakeholders."',
  },
  {
    phrase: 'problem solver',
    re: /\bproblem[- ]solver\b/gi,
    whyBad: 'Every job requires solving problems — name the problem you actually solved.',
    replacement: 'Use: "Resolved recurring checkout timeout bug, recovering $18K/mo in GMV."',
  },
  {
    phrase: 'helped with / assisted with',
    re: /\b(helped|assisted)\s+(with|in|to)\b/gi,
    whyBad: 'Minimizes your contribution and makes you sound like a bystander.',
    replacement: 'State your exact piece: "Built", "Coordinated", "Drafted", or "Automated".',
  },
  {
    phrase: 'worked on',
    re: /\bworked on\b/gi,
    whyBad: 'Way too passive — tells nothing about your scope or impact.',
    replacement: 'Specify what you delivered: "Engineered", "Launched", or "Revamped".',
  },
  {
    phrase: 'references available upon request',
    re: /\breferences available upon request\b/gi,
    whyBad: 'Dead space from 1998. Employers already know they can ask for references.',
    replacement: 'Delete this line completely and reclaim the space for a project or skill.',
  },
  {
    phrase: 'proven track record',
    re: /\bproven track record\b/gi,
    whyBad: 'If the track record is proven, the numbers in your bullets should prove it.',
    replacement: 'Quote the track record directly: "6+ years scaling B2B SaaS revenue..."',
  },
  {
    phrase: 'dynamic',
    re: /\bdynamic\b/gi,
    whyBad: 'Fluff adjective that adds length without substance.',
    replacement: 'Replace with specific role scope, industry, or stack.',
  },
  {
    phrase: 'wearing many hats',
    re: /\bw(ear|ore|earing) many hats\b/gi,
    whyBad: 'Informal cliché that obscures what you are actually senior at.',
    replacement: 'List the 2–3 core functions you owned (e.g., Product, Analytics, Support).',
  },
  {
    phrase: 'hit the ground running',
    re: /\bhit the ground running\b/gi,
    whyBad: 'Tired idiom that wastes words.',
    replacement: 'Cut it and state your top domain qualification.',
  },
  {
    phrase: 'guru / ninja / rockstar',
    re: /\b(guru|ninja|rockstar|wizard)\b/gi,
    whyBad: 'Cringey self-title that makes senior hiring managers wince.',
    replacement: 'Use your real title or specialty (e.g., "Senior Full-Stack Engineer").',
  },
];

const STRONG_ACTION_VERBS = [
  'accelerated', 'achieved', 'architected', 'automated', 'boosted', 'built', 'consolidated',
  'converted', 'created', 'cut', 'decreased', 'delivered', 'designed', 'developed', 'directed',
  'doubled', 'drove', 'eliminated', 'engineered', 'established', 'exceeded', 'executed',
  'expanded', 'generated', 'grew', 'implemented', 'improved', 'increased', 'initiated',
  'launched', 'led', 'migrated', 'modernized', 'negotiated', 'optimized', 'orchestrated',
  'overhauled', 'owned', 'pioneered', 'produced', 'rebuilt', 'recovered', 'redesigned',
  'reduced', 'refactored', 'resolved', 'revamped', 'saved', 'scaled', 'shipped',
  'simplified', 'slashed', 'spearheaded', 'standardized', 'streamlined', 'transformed', 'tripled',
];

const WEAK_STARTER_RE =
  /^(responsible for|duties included|tasked with|helped|assisted|worked on|participated in|involved in|handled|dealt with|did|made|got|was in charge of|in charge of)\b/i;

const PRONOUN_RE = /\b(I|me|my|myself|we|our|ours)\b/;
const METRIC_RE = /(\d+(\.\d+)?\s*%|\$\s*\d+[\d,.kKmMbB]*|€\s*\d+|£\s*\d+|\b\d+x\b|\b\d{1,3}(,\d{3})+\b|\b\d+\s*\+?\s*(users|customers|clients|engineers|developers|employees|members|people|teams|projects|tickets|requests|leads|deals|stores|schools|patients|hours|hrs|days|weeks|months|years|million|billion|k|m)\b)/i;
const ANY_NUMBER_RE = /\d/;

export const SAMPLE_BAD_RESUME = `Johnathan Doe
Email: johnny_boy_1996_cool@hotmail.com | Phone: (555) 123-4567

OBJECTIVE
Hardworking, detail-oriented, passionate team player seeking a challenging position in a dynamic organization where I can utilize my excellent communication skills and think outside the box to add synergy and grow.

EXPERIENCE
ABC Tech Solutions - Software Developer (2022 - Present)
- Responsible for working on the company web application and fixing bugs.
- Helped with backend APIs and participated in daily standups with the team.
- Duties included writing code, attending meetings, and assisting senior developers with various tasks.
- I was in charge of testing features before deployment and making sure things worked.

Retail Store Inc - Sales Associate (2020 - 2022)
- Assisted customers with finding products and handled cash register duties.
- Worked on keeping the store clean and organized.
- Demonstrated a proven track record of being a fast learner and self-starter wearing many hats.

EDUCATION
State University - B.S. Computer Science (2020)

SKILLS
Microsoft Word, Excel, PowerPoint, HTML, CSS, JavaScript, Problem Solver, Time Management, Fast Learner

References available upon request.`;

export const SAMPLE_GOOD_RESUME = `Maya Lin
Austin, TX | maya.lin@example.com | linkedin.com/in/mayalin | github.com/mayalin

SUMMARY
Senior Full-Stack Engineer with 6+ years building high-throughput TypeScript, React, and Node.js products for 2M+ monthly active users. Reduced cloud latency by 42% and mentored 7 engineers across payments and checkout teams.

WORK EXPERIENCE
StripeFlow Labs — Senior Software Engineer | Jan 2022 – Present
- Architected multi-region checkout API in TypeScript and PostgreSQL, cutting p95 latency from 410ms to 190ms across 1.4M daily requests.
- Led migration from monolith to event-driven AWS Lambda workers, saving $18,500/month in EC2 compute spend.
- Built real-time fraud scoring dashboard in React and Next.js, reducing manual review backlog by 63% for 40+ risk analysts.
- Mentored 5 junior engineers and standardized CI/CD test gates, cutting production rollbacks by 48%.

CloudPulse Inc. — Software Engineer | Jun 2019 – Dec 2021
- Shipped self-serve onboarding and Stripe billing flows that lifted trial-to-paid conversion from 11% to 17.5% (+$620K ARR).
- Automated end-to-end Playwright regression suite covering 120 critical user journeys, trimming QA cycle time by 14 hours/week.

EDUCATION
University of Texas at Austin — B.S. in Computer Science | May 2019 | GPA: 3.85

SKILLS
TypeScript, React, Next.js, Node.js, PostgreSQL, Redis, AWS, Docker, Terraform, GraphQL, Playwright, CI/CD`;

function pickTone(heat: RoastHeat, mild: string, medium: string, savage: string): string {
  if (heat === 'mild') return mild;
  if (heat === 'savage') return savage;
  return medium;
}

function getGrade(score: number): RoastReport['grade'] {
  if (score >= 92) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 78) return 'B+';
  if (score >= 68) return 'B';
  if (score >= 55) return 'C';
  if (score >= 42) return 'D';
  return 'F';
}

function extractBullets(rawText: string): string[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const explicitBullets = lines
    .filter((l) => /^[•▪●◦*·‣\-–—]/.test(l))
    .map((l) => l.replace(/^[•▪●◦*·‣\-–—]\s*/, '').trim())
    .filter((l) => l.length >= 18);

  if (explicitBullets.length >= 3) {
    return explicitBullets;
  }

  // Fallback: sentences or long lines that look like experience/summary statements
  const sentenceLike = lines
    .filter(
      (l) =>
        l.length >= 28 &&
        l.length <= 260 &&
        !/^(email|phone|education|skills|experience|summary|objective|references)/i.test(l) &&
        !/@/.test(l)
    )
    .map((l) => l.replace(/^[•▪●◦*·‣\-–—]\s*/, '').trim());

  return Array.from(new Set([...explicitBullets, ...sentenceLike]));
}

function rewriteWeakBullet(line: string): string {
  let core = line
    .replace(/^[•▪●◦*·‣\-–—]\s*/, '')
    .replace(/^(i\s+was\s+|we\s+were\s+)/i, '')
    .replace(
      /^(responsible for|duties included|tasked with|helped with|assisted with|helped to|assisted in|worked on|participated in|involved in|handled|was in charge of|in charge of)\s+/i,
      ''
    )
    .replace(/\b(i|me|my|we|our)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip trailing periods for cleaner formatting
  core = core.replace(/\.+$/, '');

  // Pick a smart opening verb based on domain cues
  const lower = core.toLowerCase();
  let starter = 'Delivered';
  if (/\b(api|code|software|app|feature|system|backend|frontend|database|bug|test)\b/.test(lower)) {
    starter = 'Engineered';
  } else if (/\b(sales|customer|client|revenue|account|quota|deal)\b/.test(lower)) {
    starter = 'Drove';
  } else if (/\b(team|mentor|manage|lead|meeting|standup|stakeholder)\b/.test(lower)) {
    starter = 'Spearheaded';
  } else if (/\b(design|ui|ux|dashboard|page|flow|report)\b/.test(lower)) {
    starter = 'Designed';
  } else if (/\b(process|workflow|automat|clean|organiz|time|cost)\b/.test(lower)) {
    starter = 'Streamlined';
  }

  // Avoid double verb if core already starts with a gerund like "working on" or "fixing"
  core = core
    .replace(/^working on\s+/i, '')
    .replace(/^making sure\s+/i, 'ensuring ')
    .replace(/^writing\s+/i, 'authored ')
    .replace(/^fixing\s+/i, 'resolved ')
    .replace(/^testing\s+/i, 'validated ')
    .replace(/^keeping\s+/i, 'maintained ')
    .replace(/^managing\s+/i, 'managed ')
    .replace(/^building\s+/i, 'built ')
    .replace(/^creating\s+/i, 'created ')
    .replace(/^attending\s+meetings(,|\s+and)?\s*/i, '');

  // Clean up leading verb overlap
  const firstWord = core.split(' ')[0]?.toLowerCase() || '';
  const alreadyStartsWithPastVerb = STRONG_ACTION_VERBS.includes(firstWord) || firstWord.endsWith('ed');

  const body = core.length > 6 ? core : 'core project deliverables';
  const lead = alreadyStartsWithPastVerb
    ? body.charAt(0).toUpperCase() + body.slice(1)
    : `${starter} ${body.charAt(0).toLowerCase() + body.slice(1)}`;

  if (METRIC_RE.test(line)) {
    return `${lead} — verify the scope and put the biggest number near the front.`;
  }
  return `${lead}, improving [key metric] by [X]% across [N]+ [users/projects/accounts].`;
}

export function roastResume(
  rawText: string,
  heat: RoastHeat = 'medium',
  jdText = ''
): RoastReport {
  const text = rawText.trim();
  const textLower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const bullets = extractBullets(text);

  /* ------------------------------------------------------------------ */
  /* 1. Buzzword & Cliché Scan                                          */
  /* ------------------------------------------------------------------ */
  const buzzwords: BuzzwordHit[] = [];
  let totalBuzzwordHits = 0;

  for (const entry of CLICHE_DICTIONARY) {
    const matches = text.match(entry.re);
    if (matches && matches.length > 0) {
      totalBuzzwordHits += matches.length;
      buzzwords.push({
        phrase: entry.phrase,
        count: matches.length,
        whyBad: entry.whyBad,
        replacement: entry.replacement,
      });
    }
  }

  const buzzwordScore = Math.max(0, Math.min(100, 100 - totalBuzzwordHits * 14));

  /* ------------------------------------------------------------------ */
  /* 2. Impact & Metrics Scan                                           */
  /* ------------------------------------------------------------------ */
  const quantifiedBullets = bullets.filter((b) => METRIC_RE.test(b) || ANY_NUMBER_RE.test(b));
  const quantifiedBulletPct =
    bullets.length > 0 ? Math.round((quantifiedBullets.length / bullets.length) * 100) : 0;

  const hasPercent = /%/.test(text);
  const hasDollarOrScale = /([$€£]\s*\d|\b\d+\s*[kKmMbB+]\b|\b\d+x\b)/i.test(text);
  const impactScore = Math.min(
    100,
    Math.round(
      quantifiedBulletPct * 0.65 + (hasPercent ? 20 : 0) + (hasDollarOrScale ? 15 : 0)
    )
  );

  /* ------------------------------------------------------------------ */
  /* 3. Action Verbs & Writing Punch                                    */
  /* ------------------------------------------------------------------ */
  const foundStrongVerbs = STRONG_ACTION_VERBS.filter((v) =>
    new RegExp(`\\b${v}\\b`, 'i').test(textLower)
  );
  const weakStarterBullets = bullets.filter((b) => WEAK_STARTER_RE.test(b));
  const pronounBullets = bullets.filter((b) => PRONOUN_RE.test(b));
  const hasObjectiveHeading = /^\s*objective\b/im.test(text);

  const verbBase = Math.min(100, (foundStrongVerbs.length / 6) * 100);
  const verbPenalty = weakStarterBullets.length * 14 + pronounBullets.length * 10;
  const verbScore = Math.max(0, Math.min(100, Math.round(verbBase - verbPenalty)));

  /* ------------------------------------------------------------------ */
  /* 4. Structure, Contact & ATS Readability                            */
  /* ------------------------------------------------------------------ */
  const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  const email = emailMatch ? emailMatch[0] : '';
  const suspiciousEmail =
    !!email &&
    (/(hotmail|aol|yahoo)\./i.test(email) ||
      /\d{4,}/.test(email.split('@')[0]) ||
      /(cool|boy|girl|69|420|ninja|swag|gamer)/i.test(email.split('@')[0]));

  const hasPhone = /(\+?\d{1,3}[\s.-]?)?(\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}/.test(text);
  const hasLink = /(linkedin\.com|github\.com|gitlab\.com|portfolio|https?:\/\/)/i.test(text);
  const hasExperience = /\b(experience|employment|work history|career history)\b/i.test(text);
  const hasEducation = /\b(education|university|college|b\.?s\.?|b\.?a\.?|m\.?s\.?|m\.?b\.?a\.?|degree)\b/i.test(text);
  const hasSkills = /\b(skills|technologies|tech stack|competencies|tools)\b/i.test(text);
  const hasSummary = /\b(summary|profile|about me|objective)\b/i.test(text);

  const lengthIdeal = wordCount >= 220 && wordCount <= 850;
  const lengthScore =
    lengthIdeal ? 25 : wordCount < 120 ? 5 : wordCount < 220 ? 15 : wordCount > 1100 ? 10 : 18;

  let structureScore = lengthScore;
  if (email && !suspiciousEmail) structureScore += 15;
  else if (email) structureScore += 7;
  if (hasPhone) structureScore += 10;
  if (hasLink) structureScore += 10;
  if (hasExperience) structureScore += 15;
  if (hasEducation) structureScore += 10;
  if (hasSkills) structureScore += 10;
  if (hasSummary && !hasObjectiveHeading) structureScore += 5;
  structureScore = Math.max(0, Math.min(100, structureScore));

  /* ------------------------------------------------------------------ */
  /* 5. Optional JD Match                                               */
  /* ------------------------------------------------------------------ */
  const hasJd = jdText.trim().length > 15;
  const jdResult = hasJd ? calculateMatchScore(text, jdText) : { score: 0, matched: [], missing: [] };

  /* ------------------------------------------------------------------ */
  /* 6. Overall Score & Verdict                                         */
  /* ------------------------------------------------------------------ */
  const baseScore = Math.round(
    impactScore * 0.34 + buzzwordScore * 0.24 + verbScore * 0.22 + structureScore * 0.2
  );
  const overallScore = hasJd
    ? Math.max(5, Math.min(99, Math.round(baseScore * 0.78 + jdResult.score * 0.22)))
    : Math.max(5, Math.min(99, baseScore));

  const grade = getGrade(overallScore);

  let verdictTitle = '';
  let verdictSubtitle = '';
  let roastMonologue = '';
  let decision: SixSecondTest['decision'] = 'Maybe Pile';

  if (overallScore < 45) {
    decision = '6-Second Rejection';
    verdictTitle = pickTone(
      heat,
      'Needs Major Rework Before Applying',
      'The 6-Second Rejection Special',
      'Certified ATS Fire Hazard'
    );
    verdictSubtitle = pickTone(
      heat,
      'You have real potential here, but vague duties and missing numbers are holding you back.',
      'This reads like a job description pasted onto a Word doc with zero proof of impact.',
      'Recruiters are closing this tab faster than you can say "passionate team player."'
    );
    roastMonologue = pickTone(
      heat,
      `Right now your resume scores ${overallScore}/100. The biggest gap is missing measurable results (${quantifiedBulletPct}% of bullets have numbers) and ${totalBuzzwordHits} overused filler phrases. Clean up those bullets and you'll immediately stand out.`,
      `Let's be honest: at ${overallScore}/100, your resume tells recruiters what you were supposed to do instead of what you actually accomplished. Only ${quantifiedBulletPct}% of your bullets contain a number, while ${totalBuzzwordHits} buzzword clichés are soaking up valuable space.`,
      `Ouch — ${overallScore}/100. If buzzwords paid rent, this resume would own a penthouse. You dropped ${totalBuzzwordHits} corporate clichés, put numbers in just ${quantifiedBulletPct}% of your bullets, and basically wrote a bedtime story for an ATS reject bin. Good news: every single line is fixable in 10 minutes below.`
    );
  } else if (overallScore < 72) {
    decision = 'Maybe Pile';
    verdictTitle = pickTone(
      heat,
      'Solid Foundation, Needs Sharper Metrics',
      'Lukewarm & Forgettable (Fixable)',
      'Trapped in Resume Purgatory'
    );
    verdictSubtitle = pickTone(
      heat,
      'You have good building blocks, but a few weak bullets and buzzwords dull your edge.',
      'You look qualified enough to skim, not distinctive enough to beat 200 other applicants.',
      'Not terrible, not memorable — the exact kind of resume that gets "we went with another candidate" at 2 AM.'
    );
    roastMonologue = pickTone(
      heat,
      `You're sitting at ${overallScore}/100. Your structure is decent, but lifting quantified bullets above ${Math.max(quantifiedBulletPct + 25, 60)}% and cutting ${totalBuzzwordHits > 0 ? `the ${totalBuzzwordHits} clichés` : 'passive phrasing'} will push this into interview territory.`,
      `At ${overallScore}/100, you're stuck in the "maybe" pile. A hiring manager spends 6 seconds here and sees some relevant skills, but ${quantifiedBulletPct < 50 ? 'not nearly enough hard metrics' : 'too much generic phrasing'} to rush to schedule a call.`,
      `${overallScore}/100 — congrats, you made it to the "maybe I'll read this after lunch (never)" folder. You've got real experience buried under ${totalBuzzwordHits > 0 ? `${totalBuzzwordHits} tired buzzwords and ` : ''}bullets that sound way too polite about your actual wins. Turn up the numbers and cut the fluff.`
    );
  } else {
    decision = 'Instant Pass';
    verdictTitle = pickTone(
      heat,
      'Strong, Interview-Ready Resume',
      'Sharp & Recruiter-Approved',
      'Annoyingly Competent'
    );
    verdictSubtitle = pickTone(
      heat,
      'Great job! Clear metrics, strong verbs, and ATS-safe structure throughout.',
      'You actually used numbers and strong verbs. You are already ahead of 85% of applicants.',
      'Fine, you actually read the assignment. Still, let’s nitpick the few weak spots left.'
    );
    roastMonologue = pickTone(
      heat,
      `Impressive ${overallScore}/100! ${quantifiedBulletPct}% of your bullets include measurable metrics and buzzwords are minimal. Use the targeted tips below to polish the final 10%.`,
      `Strong ${overallScore}/100. You survived the 6-second test with ${quantifiedBulletPct}% quantified bullets and ${foundStrongVerbs.length} high-impact action verbs. Check the small tweaks below to squeeze out a few more callbacks.`,
      `${overallScore}/100? Honestly, it's frustrating how hard it is to roast this. You actually put numbers in ${quantifiedBulletPct}% of your bullets and avoided most buzzword soup. Still, nobody gets off scot-free — check the nitpicks below.`
    );
  }

  /* ------------------------------------------------------------------ */
  /* 7. Section-by-Section Audits                                       */
  /* ------------------------------------------------------------------ */
  const sections: SectionAudit[] = [
    {
      id: 'contact',
      label: 'Header & Contact Info',
      status: email && !suspiciousEmail && hasPhone && hasLink ? 'pass' : email ? 'warn' : 'fail',
      score: Math.min(100, (email ? (suspiciousEmail ? 20 : 40) : 0) + (hasPhone ? 30 : 0) + (hasLink ? 30 : 0)),
      roast: !email
        ? pickTone(
            heat,
            'No email address was detected in your header.',
            'Missing an email address — recruiters literally cannot contact you.',
            'No email detected. Were you hoping recruiters would reach you by carrier pigeon?'
          )
        : suspiciousEmail
        ? pickTone(
            heat,
            `Your email (${email}) could look more professional.`,
            `That email (${email}) screams 2009 gaming handle or legacy inbox.`,
            `Seriously, "${email}"? Nothing says "hire me for a serious job" like an email from middle school.`
          )
        : !hasLink
        ? pickTone(
            heat,
            'Contact basics look good, though adding a LinkedIn or portfolio link helps.',
            'Email and phone are there, but no LinkedIn, GitHub, or portfolio URL.',
            'Email works, but zero LinkedIn or portfolio link? What are you hiding?'
          )
        : 'Clean, modern header with email, phone, and clickable professional link.',
      fix: suspiciousEmail
        ? 'Switch to a clean firstname.lastname@gmail.com address and include LinkedIn/GitHub.'
        : !hasLink
        ? 'Add a clean LinkedIn URL (and GitHub/portfolio if applicable) right in the top header.'
        : 'Keep your header to 2–3 lines max — no full street address or headshot needed.',
    },
    {
      id: 'summary',
      label: 'Summary vs. Objective',
      status: hasObjectiveHeading ? 'fail' : hasSummary ? 'pass' : 'warn',
      score: hasObjectiveHeading ? 30 : hasSummary ? 90 : 55,
      roast: hasObjectiveHeading
        ? pickTone(
            heat,
            'You used an "Objective" section, which feels a bit outdated today.',
            '"OBJECTIVE" heading detected — recruiters care what you bring them, not what you seek.',
            'An "OBJECTIVE" statement? Did you write this on Windows XP? Nobody cares that you are "seeking a challenging role."'
          )
        : !hasSummary
        ? pickTone(
            heat,
            'Adding a crisp 2–3 line Summary at the top helps frame your experience.',
            'No Summary section detected — you’re making recruiters guess your level in 6 seconds.',
            'Zero summary at the top. You just threw a wall of text at a tired recruiter and hoped for vibes.'
          )
        : 'Modern Summary detected at the top of the resume.',
      fix: 'Use a 2-sentence Summary: [Years + Role] + [Top 2 Specialties] + [1 Signature Quantified Win].',
    },
    {
      id: 'experience',
      label: 'Experience & Bullet Impact',
      status:
        hasExperience && quantifiedBulletPct >= 50 && weakStarterBullets.length === 0
          ? 'pass'
          : hasExperience && bullets.length >= 2
          ? 'warn'
          : 'fail',
      score: Math.round((impactScore + verbScore) / 2),
      roast: !hasExperience
        ? pickTone(
            heat,
            'No clear "Work Experience" heading was found — ATS parsers look for standard labels.',
            'Missing standard "Experience" heading. An ATS parser may drop your job history.',
            'Where is your Work Experience heading? An ATS will look at this and think you’ve never worked a day.'
          )
        : quantifiedBulletPct < 35
        ? pickTone(
            heat,
            `Only ${quantifiedBulletPct}% of your bullets include numbers or metrics.`,
            `Only ${quantifiedBulletPct}% of bullets have metrics — it reads like a list of chores, not achievements.`,
            `${quantifiedBulletPct}% quantified bullets?! "Did stuff and attended meetings" is not an accomplishment.`
          )
        : weakStarterBullets.length > 0
        ? `Found ${weakStarterBullets.length} bullet(s) starting with passive phrases like "Responsible for" or "Helped".`
        : `Solid impact: ${quantifiedBulletPct}% of bullets feature numbers and strong verbs.`,
      fix: 'Use Google’s XYZ formula on every bullet: "Accomplished [X] as measured by [Y], by doing [Z]."',
    },
    {
      id: 'skills',
      label: 'Skills & Keywords',
      status: hasSkills ? (buzzwords.length > 2 ? 'warn' : 'pass') : 'fail',
      score: hasSkills ? (buzzwords.length > 2 ? 65 : 92) : 35,
      roast: !hasSkills
        ? 'No dedicated Skills section found — ATS keyword filters rely heavily on a clean Skills block.'
        : /microsoft (word|office|powerpoint)/i.test(text)
        ? pickTone(
            heat,
            'Listing basic tools like Microsoft Word/PowerPoint takes up space better spent on role skills.',
            'Listing "Microsoft Word" and "PowerPoint" in 2026 signals padding.',
            'You really put "Microsoft Word" in your Skills? Next you’ll list "knows how to breathe" and "uses mouse."'
          )
        : buzzwords.some((b) => /learner|solver|communication/i.test(b.phrase))
        ? 'Soft-skill clichés spotted inside your resume instead of searchable hard skills.'
        : 'Skills section is clearly labeled and easy for both ATS and humans to scan.',
      fix: 'Group hard skills cleanly (Languages, Frameworks, Tools) and remove soft-skill fluff or obvious basics like MS Word.',
    },
    {
      id: 'education',
      label: 'Education & Length',
      status: hasEducation && lengthIdeal ? 'pass' : hasEducation || lengthIdeal ? 'warn' : 'fail',
      score: (hasEducation ? 50 : 15) + (lengthIdeal ? 50 : 25),
      roast: !hasEducation
        ? 'No Education section detected (ignore if intentionally omitted for senior roles, otherwise add it).'
        : !lengthIdeal
        ? wordCount < 220
          ? pickTone(
              heat,
              `At ${wordCount} words, your resume is quite sparse — expand your project and role details.`,
              `Only ${wordCount} words total. This looks half-finished.`,
              `${wordCount} words? That’s not a resume, that’s a tweet thread. Add actual substance.`
            )
          : pickTone(
              heat,
              `At ${wordCount} words, your resume may feel dense for a quick recruiter skim.`,
              `${wordCount} words is getting bloated — trim older bullets so recruiters reach your best wins.`,
              `${wordCount} words?! Nobody is reading your autobiography. Cut the fluff down to 450–700 words.`
            )
        : `Education detected and length (${wordCount} words) fits the sweet spot for a clean skim.`,
      fix: 'Aim for 350–750 words for 1-page resumes (or up to 900 words for 10+ years of experience).',
    },
  ];

  /* ------------------------------------------------------------------ */
  /* 8. Line-by-Line Bullet Roast & Before/After Rewrites               */
  /* ------------------------------------------------------------------ */
  const scoredBullets: BulletRoast[] = bullets.map((b) => {
    const issues: string[] = [];
    if (WEAK_STARTER_RE.test(b)) issues.push('Passive starter ("Responsible for / Helped / Worked on")');
    if (!METRIC_RE.test(b) && !ANY_NUMBER_RE.test(b)) issues.push('Zero measurable metrics (%, $, #)');
    if (PRONOUN_RE.test(b)) issues.push('First-person pronoun ("I / my / we")');
    if (CLICHE_DICTIONARY.some((c) => c.re.test(b))) issues.push('Contains resume cliché / fluff');
    if (b.split(/\s+/).length < 7) issues.push('Too vague / under-explained');
    if (b.split(/\s+/).length > 36) issues.push('Wall-of-text bullet (over 35 words)');

    const severity: BulletRoast['severity'] =
      issues.length >= 2 ? 'high' : issues.length === 1 ? 'medium' : 'low';

    let roastComment = '';
    if (issues.length === 0) {
      roastComment = pickTone(
        heat,
        'Strong bullet with clear action and measurable impact.',
        'Actually decent — strong verb and concrete numbers.',
        'Fine, this bullet actually slaps. Keep it.'
      );
    } else if (WEAK_STARTER_RE.test(b)) {
      roastComment = pickTone(
        heat,
        'Starting with passive phrasing undersells what you personally built or led.',
        'Sounds like you watched other people work. Own the outcome with a stronger verb.',
        'Pure job-description karaoke. Tell me what YOU changed, not what your boss put on your chore chart.'
      );
    } else if (!METRIC_RE.test(b) && !ANY_NUMBER_RE.test(b)) {
      roastComment = pickTone(
        heat,
        'Adding a number, percentage, or team size will make this achievement much more credible.',
        'Did this improve things by 1% or 100%? Without a number, recruiters assume it didn’t matter.',
        'Zero numbers = zero proof. For all I know you did this once on a Friday afternoon and broke prod.'
      );
    } else if (PRONOUN_RE.test(b)) {
      roastComment = pickTone(
        heat,
        'Resumes traditionally omit "I", "me", and "my" for punchier bullets.',
        'Drop "I / my" — resume bullets should start directly with an action verb.',
        'Stop saying "I was" — we already know whose resume it is, your name is at the top.'
      );
    } else {
      roastComment = pickTone(
        heat,
        'Tighten the wording and front-load the most concrete outcome.',
        'Too generic or wordy — trim filler and lead with the business result.',
        'Word salad alert. Cut half these fluff words and get straight to the point.'
      );
    }

    return {
      original: b,
      issues,
      roastComment,
      rewrite: rewriteWeakBullet(b),
      severity,
    };
  });

  // Prioritize the weakest bullets first so the user sees highest-value rewrites
  const bulletRoasts = scoredBullets
    .sort((a, b) => b.issues.length - a.issues.length)
    .slice(0, 6);

  /* ------------------------------------------------------------------ */
  /* 9. Red Flags, Quick Wins & Strengths                               */
  /* ------------------------------------------------------------------ */
  const redFlags: string[] = [];
  if (hasObjectiveHeading) redFlags.push('Outdated "Objective" section instead of a modern Summary.');
  if (totalBuzzwordHits > 0)
    redFlags.push(`${totalBuzzwordHits} buzzword cliché(s) detected (e.g. "${buzzwords[0]?.phrase}").`);
  if (quantifiedBulletPct < 40)
    redFlags.push(`Only ${quantifiedBulletPct}% of bullets have measurable numbers or metrics.`);
  if (weakStarterBullets.length > 0)
    redFlags.push(`${weakStarterBullets.length} bullet(s) start with passive phrases ("Responsible for", "Helped").`);
  if (pronounBullets.length > 0)
    redFlags.push(`First-person pronouns ("I / my / we") used in ${pronounBullets.length} line(s).`);
  if (suspiciousEmail) redFlags.push(`Email address (${email}) looks unprofessional or dated.`);
  if (/references available upon request/i.test(text))
    redFlags.push('Includes "References available upon request" — pure wasted space.');
  if (/microsoft (word|office|powerpoint)/i.test(text))
    redFlags.push('Lists basic office tools (MS Word / PowerPoint) as core skills.');

  const quickWins: string[] = [];
  if (buzzwords.length > 0)
    quickWins.push(`Delete ${buzzwords.slice(0, 3).map((b) => `"${b.phrase}"`).join(', ')} and replace with concrete wins.`);
  if (quantifiedBulletPct < 60)
    quickWins.push('Add at least one number (%, $, time saved, or scale) to your top 4 experience bullets.');
  if (weakStarterBullets.length > 0)
    quickWins.push('Swap "Responsible for / Worked on" for strong verbs like Engineered, Scaled, Automated, or Led.');
  if (hasObjectiveHeading || !hasSummary)
    quickWins.push('Write a punchy 2-line Summary naming your years of experience, core stack, and biggest metric.');
  if (hasJd && jdResult.missing.length > 0)
    quickWins.push(`Weave missing job keywords (${jdResult.missing.slice(0, 4).join(', ')}) naturally into Skills & Experience.`);
  if (quickWins.length === 0)
    quickWins.push('Tailor the top 3 bullets to mirror the exact wording of each target job description.');

  const strengths: string[] = [];
  if (quantifiedBulletPct >= 50)
    strengths.push(`${quantifiedBulletPct}% of your bullets include concrete metrics.`);
  if (foundStrongVerbs.length >= 4)
    strengths.push(`Uses ${foundStrongVerbs.length} strong action verbs (${foundStrongVerbs.slice(0, 4).join(', ')}).`);
  if (buzzwords.length === 0) strengths.push('Zero generic resume buzzwords or clichés detected.');
  if (email && !suspiciousEmail && hasLink)
    strengths.push('Clean, modern header with professional email and profile link.');
  if (lengthIdeal) strengths.push(`Ideal length (${wordCount} words) for a fast recruiter skim.`);

  const readTimeSeconds = Math.max(4, Math.round((wordCount / 230) * 60));
  const estimatedPages = Math.max(1, Math.round((wordCount / 460) * 10) / 10);

  const firstImpression = pickTone(
    heat,
    `In 6 seconds, a recruiter sees ${wordCount} words (~${estimatedPages} page), ${quantifiedBulletPct}% quantified bullets, and ${foundStrongVerbs.length} strong verbs.`,
    `In 6 seconds, a recruiter spots ${totalBuzzwordHits} clichés, ${quantifiedBulletPct}% metric-backed bullets, and ${hasObjectiveHeading ? 'an outdated Objective header' : 'your core structure'}.`,
    `In 6 seconds, a recruiter's eyes hit ${totalBuzzwordHits} buzzwords, ${weakStarterBullets.length} passive chores, and ${quantifiedBulletPct}% actual numbers — and makes a snap call.`
  );

  return {
    heat,
    overallScore,
    grade,
    verdictTitle,
    verdictSubtitle,
    roastMonologue,
    sixSecondTest: {
      decision,
      headline: decision === 'Instant Pass' ? 'Survives the 6-second skim' : decision === 'Maybe Pile' ? 'At risk of getting skipped' : 'Likely rejected in 6 seconds',
      readTimeSeconds,
      estimatedPages,
      wordCount,
      bulletCount: bullets.length,
      quantifiedBulletPct,
      firstImpression,
    },
    categories: [
      {
        key: 'impact',
        label: 'Impact & Metrics',
        score: impactScore,
        summary: `${quantifiedBulletPct}% of bullets include measurable numbers or scale.`,
      },
      {
        key: 'buzzwords',
        label: 'Buzzword Immunity',
        score: buzzwordScore,
        summary:
          totalBuzzwordHits === 0
            ? 'Clean! No cringey clichés found.'
            : `${totalBuzzwordHits} cliché hit(s) weakening your credibility.`,
      },
      {
        key: 'verbs',
        label: 'Action Verb Punch',
        score: verbScore,
        summary: `${foundStrongVerbs.length} strong verb(s) vs. ${weakStarterBullets.length} passive starter(s).`,
      },
      {
        key: 'structure',
        label: 'Structure & ATS',
        score: structureScore,
        summary: `${wordCount} words · ${hasExperience && hasSkills && hasEducation ? 'Core sections intact' : 'Missing key section(s)'}.`,
      },
    ],
    sections,
    buzzwords,
    bulletRoasts,
    redFlags,
    quickWins,
    jdMatch: {
      hasJd,
      score: jdResult.score,
      matched: jdResult.matched,
      missing: jdResult.missing,
    },
    strengths,
  };
}
