// 100% client-side PDF text extraction + heuristic resume parsing.
// Nothing is uploaded: all parsing happens in the user's browser.
import type { ResumeData } from '@/data/demoResume';
import { emptyResume } from '@/data/demoResume';

/* -------------------------------------------------------------------------- */
/*  PDF TEXT EXTRACTION (pdfjs-dist, lazy-loaded, CDN worker fallback)        */
/* -------------------------------------------------------------------------- */

let pdfjsPromise: Promise<any> | null = null;

async function getPdfJs() {
  if (typeof window === 'undefined') {
    throw new Error('PDF parsing is only available in the browser.');
  }
  if (!pdfjsPromise) {
    pdfjsPromise = (async () => {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      // Use a matching CDN worker so we never ship/compile the worker ourselves.
      try {
        const version = (pdfjs as any).version || '4.4.168';
        (pdfjs as any).GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;
      } catch {
        /* worker config is best-effort */
      }
      return pdfjs;
    })();
  }
  return pdfjsPromise;
}

export type PdfExtractResult = {
  text: string;
  pageCount: number;
  hasText: boolean;
};

/** Extract raw text from a PDF File entirely in the browser. */
export async function extractTextFromPdf(file: File): Promise<PdfExtractResult> {
  const buffer = await file.arrayBuffer();
  const pdfjs = await getPdfJs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false }).promise;

  const lines: string[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    let currentLine = '';
    let lastY: number | null = null;

    // Rebuild visual lines using Y coordinates from text items.
    for (const item of content.items as any[]) {
      if (typeof item.str !== 'string') continue;
      const y = item.transform ? Math.round(item.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 3) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = '';
      }
      currentLine += (currentLine && !currentLine.endsWith(' ') ? ' ' : '') + item.str;
      if (y !== null) lastY = y;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
  }

  await doc.destroy();

  const text = lines.join('\n').trim();
  return { text, pageCount: doc.numPages, hasText: text.length > 40 };
}

/* -------------------------------------------------------------------------- */
/*  RESUME PARSER                                                             */
/* -------------------------------------------------------------------------- */

export type ParseResult = {
  data: ResumeData;
  warnings: string[];
};

/**
 * Parse an uploaded PDF resume into the builder's ResumeData shape.
 * Uses heuristics tuned for common single-column resume layouts.
 */
export async function parseResumeFromPdf(file: File): Promise<ParseResult> {
  const { text, hasText } = await extractTextFromPdf(file);
  if (!hasText) {
    return {
      data: emptyResume,
      warnings: [
        'We could not find selectable text in this PDF. It may be a scanned image. Try a text-based PDF or paste your resume into the ATS scanner.',
      ],
    };
  }
  return parseResumeText(text);
}

/** Common section heading keywords mapped to canonical sections. */
const SECTION_PATTERNS: { key: SectionKey; re: RegExp }[] = [
  { key: 'summary', re: /^(professional\s+)?(summary|objective|profile|about(\s+me)?)\b/i },
  { key: 'experience', re: /^(work\s+)?(experience|employment|professional\s+experience|work\s+history)\b/i },
  { key: 'education', re: /^education\b/i },
  { key: 'skills', re: /^(technical\s+)?(skills|core\s+competencies|competencies|expertise)\b/i },
];

type SectionKey = 'summary' | 'experience' | 'education' | 'skills';

const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const PHONE_RE = /(\+?\d{1,3}[\s.-]?)?(\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}/;
const URL_RE = /((https?:\/\/)?(www\.)?(linkedin\.com|github\.com|gitlab\.com|behance\.net|dribbble\.com)\/[^\s|,]+|((https?:\/\/)?(www\.)?[a-z0-9-]+\.(com|io|dev|design|me|net|org)\/?[^\s|,]*))/i;
const LOCATION_RE = /\b([A-Z][a-zA-Z.\-']+(\s[A-Z][a-zA-Z.\-']+)*,\s*(?:[A-Z]{2}|[A-Z][a-z]+))\b/;
const DATE_RANGE_RE =
  /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\d{4})\s*[-–—to]+\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|Present|Current|\d{4})/i;

const DEGREE_RE =
  /\b(Ph\.?D|M\.?S\.?|M\.?A\.?|M\.?B\.?A\.?|B\.?S\.?|B\.?A\.?|B\.?F\.?A\.?|B\.?E\.?|Bachelor(?:'s)?|Master(?:'s)?|Associate(?:'s)?|Doctorate|Diploma)\b[^|\n]*/i;

function normalizeLine(line: string): string {
  return line.replace(/\s+/g, ' ').replace(/^[•▪●◦*·‣\-–]\s*/, '').trim();
}

function detectSection(line: string): SectionKey | null {
  const cleaned = line.replace(/[^a-zA-Z\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned || cleaned.length > 40) return null;
  for (const { key, re } of SECTION_PATTERNS) {
    if (re.test(cleaned)) return key;
  }
  return null;
}

function splitSkills(raw: string): string[] {
  return raw
    .split(/[,|;•▪●◦·\n\/]| {2,}| - /)
    .map((s) => s.replace(/^[\s\-–•▪●◦·]+|[\s.]+$/g, '').trim())
    .filter((s) => s.length > 0 && s.length <= 40 && !/^\d+$/.test(s));
}

/**
 * Heuristic parser: converts raw resume text into our structured ResumeData.
 * Designed to gracefully degrade — unknown content is preserved where useful
 * and missing sections fall back to sensible defaults.
 */
export function parseResumeText(rawText: string): ParseResult {
  const warnings: string[] = [];
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => normalizeLine(l))
    .filter((l) => l.length > 0);

  const data: ResumeData = {
    basics: { name: '', objective: '', email: '', phone: '', website: '', location: '' },
    experience: [],
    education: [],
    skills: [],
    settings: { color: '#000000' },
  };

  if (lines.length === 0) {
    warnings.push('This PDF appears to have no readable text.');
    return { data: emptyResume, warnings };
  }

  /* -------- Group lines into sections -------- */
  const sections: Record<SectionKey | 'header', string[]> = {
    header: [],
    summary: [],
    experience: [],
    education: [],
    skills: [],
  };

  let current: SectionKey | 'header' = 'header';
  for (const line of lines) {
    const detected = detectSection(line);
    if (detected) {
      current = detected;
      continue;
    }
    sections[current].push(line);
  }

  /* -------- Contact details from the header block -------- */
  const headerText = sections.header.join(' \n ');
  const fullText = rawText;

  const emailMatch = fullText.match(EMAIL_RE);
  if (emailMatch) data.basics.email = emailMatch[0].trim();

  const phoneMatch = fullText.match(PHONE_RE);
  if (phoneMatch) data.basics.phone = phoneMatch[0].trim();

  const urlMatch = fullText.match(URL_RE);
  if (urlMatch) data.basics.website = urlMatch[0].replace(/^https?:\/\//, '').trim();

  const locMatch = headerText.match(LOCATION_RE);
  if (locMatch) data.basics.location = locMatch[0].trim();

  /* -------- Name: first plausible header line -------- */
  const nameLine = sections.header.find((line) => {
    const isContact = EMAIL_RE.test(line) || PHONE_RE.test(line) || URL_RE.test(line) || /\d/.test(line);
    const words = line.split(' ').filter(Boolean);
    return !isContact && words.length >= 2 && words.length <= 5 && line.length <= 50;
  });
  if (nameLine) data.basics.name = nameLine;

  /* -------- Summary -------- */
  if (sections.summary.length > 0) {
    data.basics.objective = sections.summary.join(' ').replace(/\s+/g, ' ').trim().slice(0, 900);
  } else {
    // Fallback: header content that isn't contact/name becomes the objective.
    const leftover = sections.header
      .filter((l) => l !== nameLine && !EMAIL_RE.test(l) && !PHONE_RE.test(l) && !URL_RE.test(l))
      .join(' ')
      .trim();
    if (leftover.length > 40) data.basics.objective = leftover.slice(0, 900);
  }

  /* -------- Experience -------- */
  const expBlock = sections.experience;
  if (expBlock.length > 0) {
    type RawExp = { company: string; position: string; date: string; bullets: string[] };
    const jobs: RawExp[] = [];
    let cur: RawExp | null = null;

    const pushJob = () => {
      if (cur && (cur.company || cur.position || cur.bullets.length)) {
        if (!cur.position) cur.position = cur.company;
        jobs.push(cur);
      }
      cur = null;
    };

    for (const line of expBlock) {
      const dateMatch = line.match(DATE_RANGE_RE);
      if (dateMatch) {
        // A dated line usually starts a new role. Everything before the date is company/title.
        pushJob();
        const beforeDate = line.slice(0, line.indexOf(dateMatch[0])).trim();
        const afterDate = line.slice(line.indexOf(dateMatch[0]) + dateMatch[0].length).trim();
        let company = beforeDate;
        let position = afterDate;
        // Handle "Title — Company" / "Company, Title" ordering heuristically.
        if (beforeDate.includes('|')) {
          const [a, b] = beforeDate.split('|').map((s) => s.trim());
          position = a;
          company = b || a;
        } else if (beforeDate.includes(' at ')) {
          const [a, b] = beforeDate.split(/ at /i).map((s) => s.trim());
          position = a;
          company = b || a;
        } else if (beforeDate.includes(' - ')) {
          const parts = beforeDate.split(' - ').map((s) => s.trim());
          company = parts[0];
          position = parts[1] || parts[0];
        } else if (beforeDate.includes(',')) {
          const parts = beforeDate.split(',').map((s) => s.trim());
          company = parts[0];
          position = parts.slice(1).join(', ') || parts[0];
        } else {
          company = beforeDate || 'Company';
          position = afterDate;
        }
        cur = { company: company || 'Company', position: position || '', date: dateMatch[0], bullets: [] };
        if (afterDate && beforeDate) cur.position = afterDate;
        else if (!cur.position) cur.position = cur.company;
      } else if (!cur) {
        // Role with no date yet: treat as company/title text.
        cur = { company: line, position: '', date: '', bullets: [] };
      } else if (/^[•▪●◦*·‣\-–]/.test(line) || line.length > 60) {
        cur.bullets.push(line);
      } else {
        // Short undated line: likely a job title for the current role.
        if (!cur.position) cur.position = line;
        else cur.bullets.push(line);
      }
    }
    pushJob();

    data.experience = jobs.map((j) => ({
      company: j.company,
      position: j.position || '',
      date: j.date,
      description: j.bullets.map((b) => `- ${b.replace(/^[•▪●◦*·‣\-–]\s*/, '')}`).join('\n'),
    }));
  }

  /* -------- Education -------- */
  if (sections.education.length > 0) {
    const eduLines = sections.education;
    const degrees: { school: string; degree: string; date: string; gpa: string }[] = [];
    let pendingSchool = '';

    for (const line of eduLines) {
      const degreeMatch = line.match(DEGREE_RE);
      const yearMatch = line.match(/\b(19|20)\d{2}\b/);
      const gpaMatch = line.match(/(gpa[:,]?\s*)?([0-4]\.\d{1,2})(\s*\/\s*[45]\.0)?/i);

      if (degreeMatch) {
        // The school is often on the same line or the previous one.
        const school = line.replace(degreeMatch[0], '').replace(/[|,–—-]/g, ' ').trim() || pendingSchool;
        degrees.push({
          school: school || pendingSchool || 'Institution',
          degree: degreeMatch[0].replace(/\s+/g, ' ').trim(),
          date: yearMatch ? yearMatch[0] : '',
          gpa: gpaMatch ? gpaMatch[2] : '',
        });
        pendingSchool = '';
      } else if (yearMatch && degrees.length > 0 && !degrees[degrees.length - 1].date) {
        degrees[degrees.length - 1].date = yearMatch[0];
      } else {
        pendingSchool = line;
      }
    }

    data.education = degrees.slice(0, 4);
  }

  /* -------- Skills -------- */
  if (sections.skills.length > 0) {
    const rawSkills = sections.skills.join(', ');
    data.skills = Array.from(new Set(splitSkills(rawSkills))).slice(0, 40);
  }

  /* -------- Graceful fallbacks -------- */
  if (data.experience.length === 0) {
    warnings.push('We could not confidently detect your work experience. Add or edit roles in the editor.');
  }
  if (data.education.length === 0) {
    warnings.push('Your education section was not clearly detected. You can add it manually below.');
  }
  if (!data.basics.name) {
    data.basics.name = 'Your Name';
    warnings.push('We could not detect your name. Update the Name field in the editor.');
  }

  // Ensure array sections exist so the editor never crashes.
  if (data.experience.length === 0) {
    data.experience = [{ company: '', position: '', date: '', description: '' }];
  }
  if (data.education.length === 0) {
    data.education = [{ school: '', degree: '', date: '', gpa: '' }];
  }

  return { data, warnings };
}
