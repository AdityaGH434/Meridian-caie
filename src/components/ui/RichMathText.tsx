import React, { useMemo } from 'react';
import { parseSciText } from '../../utils/sciText';

interface RichMathTextProps {
  text: string;
  className?: string;
}

function StackedFraction({ num, den }: { num: React.ReactNode; den: React.ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center align-middle mx-1.5 text-center leading-none">
      <span className="pb-0.5 border-b border-current w-full text-center px-1">{num}</span>
      <span className="pt-0.5 w-full text-center px-1">{den}</span>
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

function isProseOrDateOrUrlSlash(left: string, right: string): boolean {
  const lTrim = left.trim().toLowerCase();
  const rTrim = right.trim().toLowerCase();
  const proseWords = new Set([
    'and', 'or', 'households', 'firms', 'short', 'long', 'fixed', 'variable',
    'cost', 'benefit', 'true', 'false', 'yes', 'no', 'input', 'output',
    'demand', 'supply', 'price', 'quantity', 'gdp', 'gni', 'nni', 'cpi'
  ]);
  if (proseWords.has(lTrim) && proseWords.has(rTrim)) return true;
  if (/\b\d{4}\b/.test(lTrim) || /\b\d{4}\b/.test(rTrim)) return true;
  if (/https?/.test(lTrim) || /https?/.test(rTrim)) return true;
  if (lTrim.length < 2 || rTrim.length < 2) return false;
  if (/^[a-z]+$/.test(lTrim) && /^[a-z]+$/.test(rTrim) && !/[%Δ\[\]\^+\-0-9=]/.test(left + right)) {
    return true;
  }
  return false;
}

function parseAndRenderFractions(str: string): React.ReactNode {
  const eqRegex = /(\s*(?:=|→|⇌|⇒|≈|≠|>|<|≤|≥)\s*)/g;
  const parts = str.split(eqRegex);

  return parts.map((part, pIdx) => {
    if (/^\s*(?:=|→|⇌|⇒|≈|≠|>|<|≤|≥)\s*$/.test(part)) {
      return <span key={pIdx} className="mx-1.5 font-semibold">{part}</span>;
    }

    const nodes: React.ReactNode[] = [];
    let cur = '';
    let depthParen = 0;
    let depthBracket = 0;
    let depthBrace = 0;

    let i = 0;
    while (i < part.length) {
      const ch = part[i];
      if (ch === '(') depthParen++;
      else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
      else if (ch === '[') depthBracket++;
      else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
      else if (ch === '{') depthBrace++;
      else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);

      if (
        ch === '/' &&
        depthParen === 0 &&
        depthBracket === 0 &&
        depthBrace === 0
      ) {
        const leftExpr = cur;
        let rightEnd = i + 1;
        while (rightEnd < part.length && part[rightEnd] !== ' ' && part[rightEnd] !== '+' && part[rightEnd] !== '-' && part[rightEnd] !== '=' && part[rightEnd] !== ')' && part[rightEnd] !== ']') {
          rightEnd++;
        }
        let rightExpr = part.slice(i + 1, rightEnd);
        if (rightExpr.startsWith('(') && !rightExpr.endsWith(')')) {
          let p = 1;
          let re = rightEnd;
          while (re < part.length && p > 0) {
            if (part[re] === '(') p++;
            else if (part[re] === ')') p--;
            re++;
          }
          rightExpr = part.slice(i + 1, re);
          rightEnd = re;
        }

        if (isProseOrDateOrUrlSlash(leftExpr, rightExpr)) {
          cur += ch;
        } else {
          if (cur) {
            nodes.push(renderFormattedSciInline(cur));
            cur = '';
          }
          const numNode = parseAndRenderFractions(leftExpr.trim());
          const denNode = parseAndRenderFractions(rightExpr.trim());
          nodes.push(<StackedFraction key={`frac-${pIdx}-${i}`} num={numNode} den={denNode} />);
          i = rightEnd - 1;
        }
      } else {
        cur += ch;
      }
      i++;
    }
    if (cur) {
      nodes.push(renderFormattedSciInline(cur));
    }

    return <React.Fragment key={pIdx}>{nodes}</React.Fragment>;
  });
}

export function RichMathText({ text, className }: RichMathTextProps) {
  const content = useMemo(() => parseAndRenderFractions(text), [text]);
  return <span className={`leading-relaxed ${className || ''}`}>{content}</span>;
}
