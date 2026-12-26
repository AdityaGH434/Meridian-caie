import React, { useMemo } from 'react';
import { parseSciText } from '../../utils/sciText';

interface FormattedSciTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders Cambridge chemistry, physics, and maths notation with crisp
 * Unicode characters plus native `<sub>` / `<sup>` elements (zero raw HTML injection).
 */
export function FormattedSciText({ text, className }: FormattedSciTextProps) {
  const tokens = useMemo(() => parseSciText(text), [text]);

  if (tokens.length === 0) return null;

  return (
    <span className={className}>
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
    </span>
  );
}
