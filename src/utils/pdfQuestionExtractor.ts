export interface PdfTextItemLike {
  str?: string;
  transform?: number[];
  hasEOL?: boolean;
  width?: number;
}

export interface PdfPageLines {
  pageNumber: number;
  lines: string[];
}

export interface ExtractedPdfQuestion {
  id: string;
  number: number;
  label: string;
  pageNumber: number;
  endPageNumber: number;
  marks: number | null;
  snippet: string;
  text: string;
}

const BOILERPLATE_LINE_RE =
  /^(?:©\s*(?:ucles|cambridge)|ucles\s+\d{4}|turn over|\[?\s*turn over\s*\]?|blank page|this document (?:has|consists of) \d+|permission to reproduce|cambridge (?:assessment )?international education|cambridge international as & a level|read these instructions first|do not open this booklet|candidates answer on the question paper|no additional materials are required|answer all questions|write your name|centre number|candidate number|www\.|papacambridge|bestexamhelp|dynamicpapers|savemyexams|gceguide|\*\s*\d{6,}\s*\*|dcb\s*\(|instructions|information|total mark for this paper)/i;

const PAPER_CODE_FOOTER_RE = /^\d{4}\/\d{2}\/[FMJONS]{1,2}\/[A-Z]\/\d{2}$/i;
const BARE_PAGE_NUM_RE = /^\d{1,2}$/;
const DOTS_ONLY_RE = /^[._\-\s…•]{4,}$/;

/**
 * Reconstructs clean reading-order text lines from PDF.js page.getTextContent() items.
 */
export function reconstructPageLines(items: readonly PdfTextItemLike[]): string[] {
  interface PositionedRun {
    text: string;
    x: number;
    y: number;
    hasEOL: boolean;
  }

  const runs: PositionedRun[] = [];
  for (const item of items) {
    if (typeof item.str !== 'string') continue;
    const text = item.str.replace(/\u00a0/g, ' ');
    if (!text.trim() && !item.hasEOL) continue;
    const x = Array.isArray(item.transform) && item.transform.length >= 6 ? item.transform[4] : 0;
    const y = Array.isArray(item.transform) && item.transform.length >= 6 ? item.transform[5] : 0;
    runs.push({ text, x, y, hasEOL: Boolean(item.hasEOL) });
  }

  if (runs.length === 0) return [];

  // Group runs into rows sharing a similar baseline Y (within 4.5pt tolerance)
  const sorted = [...runs].sort((a, b) => {
    if (Math.abs(a.y - b.y) > 4.5) return b.y - a.y;
    return a.x - b.x;
  });

  const rows: PositionedRun[][] = [];
  for (const run of sorted) {
    if (!run.text.trim()) continue;
    const lastRow = rows[rows.length - 1];
    if (lastRow && Math.abs(lastRow[0].y - run.y) <= 4.5) {
      lastRow.push(run);
    } else {
      rows.push([run]);
    }
  }

  const lines: string[] = [];
  for (const row of rows) {
    row.sort((a, b) => a.x - b.x);
    let line = '';
    for (let i = 0; i < row.length; i += 1) {
      const part = row[i].text.trim();
      if (!part) continue;
      if (!line) {
        line = part;
      } else if (/^[,.;:!?)\]]/.test(part) || /[(\[]$/.test(line)) {
        line += part;
      } else {
        line += ` ${part}`;
      }
    }
    const cleaned = cleanLine(line);
    if (cleaned) lines.push(cleaned);
  }

  return lines;
}

function cleanLine(raw: string): string {
  return raw
    .replace(/\u00ad/g, '')
    .replace(/\.{4,}/g, ' ')
    .replace(/_{4,}/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function isBoilerplateLine(line: string): boolean {
  if (!line) return true;
  if (DOTS_ONLY_RE.test(line)) return true;
  if (PAPER_CODE_FOOTER_RE.test(line)) return true;
  if (BOILERPLATE_LINE_RE.test(line)) return true;
  return false;
}

function isCoverOrBlankPage(lines: readonly string[]): boolean {
  const joined = lines.join(' ').toLowerCase();
  if (!joined.trim()) return true;
  if (joined.includes('blank page') && lines.length < 18) return true;
  if (
    joined.includes('read these instructions first') ||
    joined.includes('additional materials:') ||
    joined.includes('answer all questions') && joined.includes('write your name') ||
    (joined.includes('instructions') && joined.includes('information') && joined.includes('total mark for this paper'))
  ) {
    return true;
  }
  return false;
}

interface QuestionBoundary {
  number: number;
  pageNumber: number;
  remainder: string;
}

function parseExplicitQuestionStart(
  line: string,
  prevNumber: number,
  nextLine: string | undefined
): QuestionBoundary | null {
  // Pattern A: "Question 1 ..." or "Q1. ..." or "Q1 ..."
  const explicitMatch = line.match(/^(?:Question|Q)\s*(\d{1,2})\b\s*[:.)\-]?\s*(.*)$/i);
  if (explicitMatch) {
    const num = Number(explicitMatch[1]);
    if (num >= 1 && num <= 40 && (prevNumber === 0 || (num > prevNumber && num <= prevNumber + 4))) {
      return { number: num, pageNumber: 0, remainder: explicitMatch[2].trim() };
    }
  }

  // Pattern B: "1  2-bromopropane reacts..." or "1 (a) Define enthalpy..." or "2 Fig. 2.1 shows..."
  const numWithBody = line.match(/^(\d{1,2})\s+(.+)$/);
  if (numWithBody) {
    const num = Number(numWithBody[1]);
    const rest = numWithBody[2].trim();
    const isSequential =
      (prevNumber === 0 && num === 1) ||
      (prevNumber > 0 && num > prevNumber && num <= prevNumber + 3);

    // Reject lines that look like measurements, units, years, or paper codes
    const looksLikeQuestionText =
      /^(\([a-zivx]+\)|[A-Z("“‘]|Fig\.|Table|State|Explain|Define|Calculate|Describe|Suggest|Deduce|Show|Find|Solve|Sketch|Draw|Complete|Determine|Compare|Evaluate|Discuss|Assess|Outline|Using|When|A |An |The |In |On |\d+[-–][a-zA-Z])/i.test(
        rest
      ) && !/^(?:cm|mm|m|km|kg|g|s|ms|min|hr|h|J|kJ|mol|dm|K|°C|Pa|kPa|MPa|N|V|A|Ω|Hz|W|eV|of\s+\d+|\/\s*\d{2})\b/i.test(rest);

    const isSubstantial = rest.length >= 6 || /^\([a-zivx]+\)/i.test(rest);
    if (isSequential && num >= 1 && num <= 40 && isSubstantial && looksLikeQuestionText) {
      return { number: num, pageNumber: 0, remainder: rest };
    }
  }

  // Pattern C: bare sequential number line right before "(a)" or question prose
  if (BARE_PAGE_NUM_RE.test(line) && nextLine) {
    const num = Number(line);
    const isExactNext = (prevNumber === 0 && num === 1) || num === prevNumber + 1;
    const nextLooksLikePart =
      /^\([a-zivx]+\)/i.test(nextLine) ||
      /^(?:Fig\.|Table|State|Explain|Define|Calculate|Describe|Suggest|Deduce|Show|Find|Solve|Sketch|Draw|Complete|Determine|Evaluate|Discuss|Assess|Outline|Using|When|A |An |The |In )\b/.test(
        nextLine
      );
    if (isExactNext && num >= 1 && num <= 20 && nextLooksLikePart) {
      return { number: num, pageNumber: 0, remainder: '' };
    }
  }

  return null;
}

function parseMarksFromQuestionText(text: string): number | null {
  // Prefer explicit Cambridge "[Total: N]" / "[Total: N marks]" footer
  const totalMatch = text.match(/\[\s*Total\s*:\s*(\d{1,3})(?:\s*marks?)?\s*\]/i);
  if (totalMatch) {
    const val = Number(totalMatch[1]);
    if (val > 0 && val <= 100) return val;
  }

  // Fallback: sum individual bracketed mark tags like [1], [2], [3], [4]
  let sum = 0;
  let found = false;
  const tagRe = /\[\s*(\d{1,2})\s*(?:marks?)?\s*\]/gi;
  let match: RegExpExecArray | null;
  while ((match = tagRe.exec(text)) !== null) {
    const val = Number(match[1]);
    if (val >= 1 && val <= 25) {
      sum += val;
      found = true;
    }
  }
  if (found && sum > 0) return sum;

  return null;
}

function makeSnippet(text: string, maxLen = 78): string {
  const oneLine = text
    .replace(/\[\s*Total\s*:\s*\d+(?:\s*marks?)?\s*\]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (oneLine.length <= maxLen) return oneLine;
  return `${oneLine.slice(0, maxLen - 1).trimEnd()}…`;
}

/**
 * Extracts real top-level questions (Q1, Q2, Q3, ...) with page numbers and mark
 * allocations from PDF text lines obtained via pdfjs page.getTextContent().
 */
export function extractQuestionsFromPdfPages(
  pages: readonly PdfPageLines[]
): ExtractedPdfQuestion[] {
  interface DraftQuestion {
    number: number;
    pageNumber: number;
    endPageNumber: number;
    lines: string[];
  }

  const drafts: DraftQuestion[] = [];
  let current: DraftQuestion | null = null;
  let lastNum = 0;

  for (const page of pages) {
    const nonEmpty = page.lines.map(cleanLine).filter(Boolean);
    if (isCoverOrBlankPage(nonEmpty)) continue;

    // Filter out obvious page headers/footers and lone top/bottom page numbers
    const filteredLines: string[] = [];
    for (let idx = 0; idx < nonEmpty.length; idx += 1) {
      const line = nonEmpty[idx];
      if (isBoilerplateLine(line)) continue;
      // Skip bare page number at the very top or bottom edge of the page
      if (
        BARE_PAGE_NUM_RE.test(line) &&
        (idx === 0 || idx === nonEmpty.length - 1 || idx === nonEmpty.length - 2)
      ) {
        const nextLine = nonEmpty[idx + 1];
        const looksLikeQ =
          idx === 0 &&
          Number(line) === lastNum + 1 &&
          Boolean(nextLine && /^\([a-z]\)/i.test(nextLine));
        if (!looksLikeQ) continue;
      }
      filteredLines.push(line);
    }

    for (let i = 0; i < filteredLines.length; i += 1) {
      const line = filteredLines[i];
      const nextLine = filteredLines[i + 1];
      const start = parseExplicitQuestionStart(line, lastNum, nextLine);

      if (start) {
        current = {
          number: start.number,
          pageNumber: page.pageNumber,
          endPageNumber: page.pageNumber,
          lines: start.remainder ? [start.remainder] : [],
        };
        drafts.push(current);
        lastNum = start.number;
      } else if (current) {
        current.lines.push(line);
        current.endPageNumber = page.pageNumber;
      }
    }
  }

  // Detect whether this looks like an MCQ paper (no [k] tags anywhere, A/B/C/D options present)
  const anyBracketMarks = drafts.some((d) => parseMarksFromQuestionText(d.lines.join('\n')) !== null);
  const looksLikeMcq =
    !anyBracketMarks &&
    drafts.length >= 5 &&
    drafts.slice(0, 5).some((d) => {
      const joined = d.lines.join('\n');
      return /\bA\s+\S+/.test(joined) && /\bB\s+\S+/.test(joined) && /\bC\s+\S+/.test(joined) && /\bD\s+\S+/.test(joined);
    });

  return drafts
    .map((d) => {
      const rawText = d.lines.join('\n').trim();
      if (!rawText) return null;
      const parsedMarks = parseMarksFromQuestionText(rawText);
      const marks = parsedMarks ?? (looksLikeMcq ? 1 : null);
      // Trim extremely long raw dumps cleanly while preserving question & mark tags
      const trimmedText =
        rawText.length > 2600 ? `${rawText.slice(0, 2600).trimEnd()}\n…` : rawText;

      return {
        id: `q-${d.number}-p${d.pageNumber}`,
        number: d.number,
        label: `Q${d.number}`,
        pageNumber: d.pageNumber,
        endPageNumber: d.endPageNumber,
        marks,
        snippet: makeSnippet(rawText),
        text: trimmedText,
      } satisfies ExtractedPdfQuestion;
    })
    .filter((q): q is ExtractedPdfQuestion => q !== null);
}
