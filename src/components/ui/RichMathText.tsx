import React, { useMemo } from 'react';
import { parseSciText } from '../../utils/sciText';

interface RichMathTextProps {
  text: string;
  className?: string;
  isEquationBlock?: boolean;
}

function StackedFraction({ num, den }: { num: React.ReactNode; den: React.ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center align-middle mx-1 text-center leading-[1.15] text-[0.95em]">
      <span className="pb-0.5 border-b border-current w-full text-center px-1.5">{num}</span>
      <span className="pt-0.5 w-full text-center px-1.5">{den}</span>
    </span>
  );
}

function renderFormattedSciInline(text: string): React.ReactNode {
  const tokens = parseSciText(text);
  if (tokens.length === 0) return null;
  return (
    <>
      {tokens.map((tok, idx) => {
        if (tok.kind === 'sub') {
          return (
            <sub key={idx} className="text-[0.76em] leading-none align-baseline relative top-[0.22em]">
              {tok.value}
            </sub>
          );
        }
        if (tok.kind === 'sup') {
          return (
            <sup key={idx} className="text-[0.76em] leading-none align-baseline relative -top-[0.36em]">
              {tok.value}
            </sup>
          );
        }
        return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
      })}
    </>
  );
}

const PROSE_WORDS = new Set([
  'and', 'or', 'households', 'firms', 'short', 'long', 'fixed', 'variable',
  'cost', 'benefit', 'true', 'false', 'yes', 'no', 'input', 'output',
  'demand', 'supply', 'price', 'quantity', 'gdp', 'gni', 'nni', 'cpi',
  'profit', 'dividends', 'goods', 'services', 'normal', 'inferior', 'straw',
  'brownish', 'rockets', 'satellites', 'lines', 'per', 'mm', 'soln', 'ppt',
]);

function isNonMathSlash(left: string, right: string): boolean {
  const lTrim = left.trim();
  const rTrim = right.trim();
  if (!lTrim || !rTrim) return true;

  const lLower = lTrim.toLowerCase();
  const rLower = rTrim.toLowerCase();

  if (PROSE_WORDS.has(lLower) && PROSE_WORDS.has(rLower)) return true;
  if (/\b\d{4}\b/.test(lTrim) || /\b\d{4}\b/.test(rTrim)) return true;
  if (/https?:$/i.test(lTrim) || rTrim.startsWith('/')) return true;

  // Reject pairs of lowercase English words (e.g. profit/dividends, and/or)
  if (/^[a-z]{2,}$/.test(lTrim) && /^[a-z]{2,}$/.test(rTrim)) {
    return true;
  }

  // Reject chemical redox couples or reagent pairs if they look like species labels ending in ':'
  if (/:\s*$/.test(rTrim)) return true;

  return false;
}

function hasMatchingOuterParens(expr: string): boolean {
  if (!expr.startsWith('(') || !expr.endsWith(')')) return false;
  let depth = 0;
  for (let i = 0; i < expr.length; i++) {
    if (expr[i] === '(') depth++;
    else if (expr[i] === ')') {
      depth--;
      if (depth === 0 && i < expr.length - 1) return false;
    }
  }
  return depth === 0;
}

function stripOuterParens(expr: string): string {
  const trimmed = expr.trim();
  return hasMatchingOuterParens(trimmed) ? trimmed.slice(1, -1).trim() : trimmed;
}

function hasTopLevelEquals(expr: string): boolean {
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
    else if (ch === '=' && depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      return true;
    }
  }
  return false;
}

function splitAtTopLevel(
  str: string,
  matchSeparatorAt: (s: string, index: number) => number
): Array<{ isSep: boolean; text: string }> {
  const out: Array<{ isSep: boolean; text: string }> = [];
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let bufStart = 0;
  let i = 0;

  while (i < str.length) {
    const ch = str[i];
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
    else if (depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      const sepLen = matchSeparatorAt(str, i);
      if (sepLen > 0) {
        if (i > bufStart) {
          out.push({ isSep: false, text: str.slice(bufStart, i) });
        }
        out.push({ isSep: true, text: str.slice(i, i + sepLen) });
        i += sepLen;
        bufStart = i;
        continue;
      }
    }
    i++;
  }

  if (bufStart < str.length) {
    out.push({ isSep: false, text: str.slice(bufStart) });
  }
  return out;
}

const CLAUSE_SEP_NO_DOT_RE =
  /^(?:;\s*|\s+\|\s+|\s*—\s*|\s+–\s+|:\s+|,\s+|\s+(?:and|or|with|where|when|for|from|into|giving|since|because|if|so|that|using|then|unless|while|whereas|but|versus|vs)\s+)/i;

// Case-sensitive lowercase English prose verbs so uppercase symbols (e.g. IS, AR, MR) are never split
const CLAUSE_SEP_VERB_RE =
  /^\s+(?:assumes?|assuming|means?|meaning|shows?|showing|implies|imply|equals?|requires?|requiring|depends?|depending|occurs?|occurring|holds?|applies|apply|causes?|causing|leads?|leading|remains?|becomes?|cannot|is|are|was|were|will|must|should|may|might|does|do|has|have|ignores?|ignoring|treats?|represents?|measures?|determines?|indicates?|states?|gives?|yields?|produces?|tends?|creates?|prevents?|allows?|reduces?|increases?|decreases?|falls?|rises?)\s+/;

function matchClauseSepAt(s: string, idx: number): number {
  const ch = s[idx];
  if (ch === '.' && idx + 1 < s.length && /\s/.test(s[idx + 1])) {
    const before = s.slice(0, idx);
    if (/(?:^|\b)(?:e\.g|i\.e|conc|approx|soln|ppt|dist|perf|comp|vs|max|min|fig|no)$/i.test(before)) {
      return 0;
    }
    const m = s.slice(idx).match(/^\.\s+/);
    return m ? m[0].length : 0;
  }

  const dotSep = s.slice(idx).match(/^\s+·\s+/);
  if (dotSep) {
    const sepLen = dotSep[0].length;
    if (hasTopLevelEquals(s.slice(0, idx)) && hasTopLevelEquals(s.slice(idx + sepLen))) {
      return sepLen;
    }
    return 0;
  }

  const rest = s.slice(idx);
  const m = rest.match(CLAUSE_SEP_NO_DOT_RE);
  if (m) return m[0].length;

  const vm = rest.match(CLAUSE_SEP_VERB_RE);
  return vm ? vm[0].length : 0;
}

const RELATION_SEP_RE = /^(\s*(?:=|≈|≠|≤|≥|<|>|→|⇌|⇒)\s*)/;

const ADD_MUL_SEP_RE = /^(\s+[+−\-±×·]\s+)/;

function findTopLevelSlash(str: string): number {
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
    else if (ch === '/' && depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      // Do not split Unicode subscript fractions like t₁/₂
      const prev = i > 0 ? str[i - 1] : '';
      const next = i + 1 < str.length ? str[i + 1] : '';
      if (/[₀-₉]/.test(prev) && /[₀-₉]/.test(next)) {
        continue;
      }
      return i;
    }
  }
  return -1;
}

function splitTrailingParenGloss(den: string): {
  denCore: string;
  gap: string;
  gloss: string;
} {
  if (!den.endsWith(')')) {
    return { denCore: den, gap: '', gloss: '' };
  }
  let depth = 0;
  let openIdx = -1;
  for (let i = den.length - 1; i >= 0; i--) {
    if (den[i] === ')') depth++;
    else if (den[i] === '(') {
      depth--;
      if (depth === 0) {
        openIdx = i;
        break;
      }
    }
  }
  if (openIdx <= 0) {
    return { denCore: den, gap: '', gloss: '' };
  }
  const before = den.slice(0, openIdx);
  const wsMatch = before.match(/(\s+)$/);
  if (!wsMatch) {
    return { denCore: den, gap: '', gloss: '' };
  }
  const gap = wsMatch[1];
  const inner = den.slice(openIdx + 1, -1).trim();
  const isGloss =
    gap.length >= 2 ||
    inner.includes('=') ||
    /^(?:or|i\.e\.|e\.g\.|note|incl\.|where|since|assuming|for)\b/i.test(inner);

  if (!isGloss) {
    return { denCore: den, gap: '', gloss: '' };
  }
  return {
    denCore: before.slice(0, before.length - gap.length),
    gap,
    gloss: den.slice(openIdx),
  };
}

function renderParenAwareText(
  term: string,
  allowNestedEqCheck: boolean,
  isEquationBlock: boolean,
  keyPrefix: string
): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let plainStart = 0;

  while (i < term.length) {
    if (term[i] === '(') {
      let depth = 1;
      let j = i + 1;
      while (j < term.length && depth > 0) {
        if (term[j] === '(') depth++;
        else if (term[j] === ')') depth--;
        j++;
      }
      if (depth === 0) {
        const inner = term.slice(i + 1, j - 1);
        const isProseAside =
          /^(?:or|e\.g\.|i\.e\.|note|not|where|since|assuming)\b/i.test(inner.trim()) &&
          !inner.includes('=');

        const shouldParseInner =
          inner.includes('/') &&
          !isProseAside &&
          (!allowNestedEqCheck || hasTopLevelEquals(inner));

        if (shouldParseInner) {
          if (i > plainStart) {
            nodes.push(
              <React.Fragment key={`${keyPrefix}-p-${plainStart}`}>
                {renderFormattedSciInline(term.slice(plainStart, i))}
              </React.Fragment>
            );
          }
          const innerEqBlock = !allowNestedEqCheck || isEquationBlock;
          const innerClauses = splitAtTopLevel(inner, matchClauseSepAt);
          let nextIdx = j;
          let postNode: React.ReactNode = null;
          const postScriptMatch = term
            .slice(j)
            .match(/^([_^])(?:\{([^}]+)\}|([+\-−]?[0-9]+)(?![0-9])|([+\-−]?[A-Za-z]{1,4})(?![A-Za-z0-9_]))/);
          if (postScriptMatch) {
            const op = postScriptMatch[1];
            const body = (postScriptMatch[2] ?? postScriptMatch[3] ?? postScriptMatch[4] ?? '').replace(/-/g, '−');
            if (body) {
              postNode =
                op === '_' ? (
                  <sub className="text-[0.76em] leading-none align-baseline relative top-[0.22em]">{body}</sub>
                ) : (
                  <sup className="text-[0.76em] leading-none align-baseline relative -top-[0.36em]">{body}</sup>
                );
              nextIdx += postScriptMatch[0].length;
            }
          }
          nodes.push(
            <React.Fragment key={`${keyPrefix}-g-${i}`}>
              (
              {innerClauses.map((ic, icIdx) =>
                ic.isSep ? (
                  <React.Fragment key={`${keyPrefix}-gs-${i}-${icIdx}`}>{ic.text}</React.Fragment>
                ) : (
                  <React.Fragment key={`${keyPrefix}-gc-${i}-${icIdx}`}>
                    {renderClause(ic.text, innerEqBlock, `${keyPrefix}-in-${i}-${icIdx}`)}
                  </React.Fragment>
                )
              )}
              )
              {postNode}
            </React.Fragment>
          );
          i = nextIdx;
          plainStart = i;
          continue;
        }
        i = j;
        continue;
      }
    }
    i++;
  }

  if (plainStart < term.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-tail-${plainStart}`}>
        {renderFormattedSciInline(term.slice(plainStart))}
      </React.Fragment>
    );
  }
  return nodes;
}

function renderMultiplicativeTerm(
  term: string,
  isEquationBlock: boolean,
  keyPrefix: string
): React.ReactNode {
  if (!term.includes('/')) {
    return renderFormattedSciInline(term);
  }

  const leadMatch = term.match(/^(\s*)/);
  const leadWs = leadMatch ? leadMatch[1] : '';
  const trailMatch = term.match(/([.,;!?]*\s*)$/);
  const trailRaw = trailMatch ? trailMatch[1] : '';
  const coreEnd = term.length - trailRaw.length;
  const core = term.slice(leadWs.length, coreEnd);

  if (!core.includes('/')) {
    return renderFormattedSciInline(term);
  }

  const slashIdx = findTopLevelSlash(core);
  if (slashIdx === -1) {
    return (
      <>
        {leadWs}
        {renderParenAwareText(core, false, isEquationBlock, keyPrefix)}
        {trailRaw}
      </>
    );
  }

  let leftExpr = core.slice(0, slashIdx).trim();
  const rightRaw = core.slice(slashIdx + 1).trim();

  // Keep leading English verb/article lead-ins (e.g. "the ratio E_unknown") outside numerator
  let leftPrefix = '';
  const leadInMatch = leftExpr.match(
    /^((?:(?:the|a|an|for|use|apply|write|where|so|thus|hence|therefore|giving|with|note|that|calculate|find|here)\s+)+(?:ratio\s+)?)/i
  );
  if (leadInMatch && leadInMatch[1].length < leftExpr.length) {
    leftPrefix = leadInMatch[1];
    leftExpr = leftExpr.slice(leftPrefix.length).trim();
  }

  const { denCore, gap, gloss } = splitTrailingParenGloss(rightRaw);

  if (!leftExpr || !denCore || isNonMathSlash(leftExpr, denCore)) {
    return (
      <>
        {leadWs}
        {renderParenAwareText(core, false, isEquationBlock, keyPrefix)}
        {trailRaw}
      </>
    );
  }

  let unarySign = '';
  if ((leftExpr.startsWith('−') || leftExpr.startsWith('-')) && leftExpr.length > 1 && !/\s/.test(leftExpr[1])) {
    unarySign = leftExpr[0];
    leftExpr = leftExpr.slice(1).trim();
  }

  const numClean = stripOuterParens(leftExpr);
  const denClean = stripOuterParens(denCore);

  const numNode = renderFormulaSide(numClean, isEquationBlock, `${keyPrefix}-num`);
  const denNode = renderFormulaSide(denClean, isEquationBlock, `${keyPrefix}-den`);

  return (
    <>
      {leadWs}
      {leftPrefix ? renderFormattedSciInline(leftPrefix) : null}
      {unarySign}
      <StackedFraction num={numNode} den={denNode} />
      {gap}
      {gloss ? renderClause(gloss, isEquationBlock, `${keyPrefix}-gloss`) : null}
      {trailRaw}
    </>
  );
}

function renderFormulaSide(
  side: string,
  isEquationBlock: boolean,
  keyPrefix: string
): React.ReactNode {
  if (!side.includes('/')) {
    return renderFormattedSciInline(side);
  }
  const parts = splitAtTopLevel(side, (s, idx) => {
    const m = s.slice(idx).match(ADD_MUL_SEP_RE);
    return m ? m[0].length : 0;
  });

  return parts.map((part, idx) => {
    if (part.isSep) {
      return <React.Fragment key={`${keyPrefix}-op-${idx}`}>{part.text}</React.Fragment>;
    }
    return (
      <React.Fragment key={`${keyPrefix}-t-${idx}`}>
        {renderMultiplicativeTerm(part.text, isEquationBlock, `${keyPrefix}-t-${idx}`)}
      </React.Fragment>
    );
  });
}

function renderFormulaExpr(
  expr: string,
  isEquationBlock: boolean,
  keyPrefix: string
): React.ReactNode {
  const parts = splitAtTopLevel(expr, (s, idx) => {
    const m = s.slice(idx).match(RELATION_SEP_RE);
    return m ? m[0].length : 0;
  });

  return parts.map((part, idx) => {
    if (part.isSep) {
      const trimmed = part.text.trim();
      return (
        <span key={`${keyPrefix}-rel-${idx}`} className="mx-1.5 font-semibold">
          {trimmed}
        </span>
      );
    }
    return (
      <React.Fragment key={`${keyPrefix}-side-${idx}`}>
        {renderFormulaSide(part.text, isEquationBlock, `${keyPrefix}-side-${idx}`)}
      </React.Fragment>
    );
  });
}

function renderClause(
  clause: string,
  isEquationBlock: boolean,
  keyPrefix: string
): React.ReactNode {
  if (!clause.includes('/')) {
    return renderFormattedSciInline(clause);
  }

  const hasTopEq = hasTopLevelEquals(clause);
  const hasChemArrow = /(?:→|⇌)/.test(clause);
  const allowTopFractions = hasTopEq || (isEquationBlock && !hasChemArrow);

  if (allowTopFractions) {
    return renderFormulaExpr(clause, isEquationBlock, keyPrefix);
  }

  // Outside formula clauses, keep depth-0 slashes literal (e.g. Kc / Kp, SO2 / SO3, NaCl / MgCl2),
  // while still formatting parenthesized equations containing `=` like `(y = ab / c)`.
  if (clause.includes('(') && clause.includes('=')) {
    return renderParenAwareText(clause, true, isEquationBlock, keyPrefix);
  }

  return renderFormattedSciInline(clause);
}

function parseAndRenderRichMath(text: string, isEquationBlock: boolean): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const lineHasChemArrowWithoutEq =
      /(?:→|⇌)/.test(line) && !hasTopLevelEquals(line);
    const effectiveEqBlock = isEquationBlock && !lineHasChemArrowWithoutEq;
    const clauses = splitAtTopLevel(line, matchClauseSepAt);

    const lineContent = clauses.map((c, cIdx) => {
      if (c.isSep) {
        return <React.Fragment key={`l${lineIdx}-s${cIdx}`}>{c.text}</React.Fragment>;
      }
      return (
        <React.Fragment key={`l${lineIdx}-c${cIdx}`}>
          {renderClause(c.text, effectiveEqBlock, `l${lineIdx}-c${cIdx}`)}
        </React.Fragment>
      );
    });

    return (
      <React.Fragment key={`line-${lineIdx}`}>
        {lineIdx > 0 && <br />}
        {lineContent}
      </React.Fragment>
    );
  });
}

export function RichMathText({
  text,
  className,
  isEquationBlock = false,
}: RichMathTextProps) {
  const content = useMemo(
    () => parseAndRenderRichMath(text, isEquationBlock),
    [text, isEquationBlock]
  );
  return <span className={`leading-relaxed ${className || ''}`}>{content}</span>;
}
