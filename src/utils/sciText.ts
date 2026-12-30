export type SciToken =
  | { kind: 'text'; value: string }
  | { kind: 'sub'; value: string }
  | { kind: 'sup'; value: string };

const SUB_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '−': '₋',
  a: 'ₐ',
  e: 'ₑ',
  h: 'ₕ',
  i: 'ᵢ',
  k: 'ₖ',
  l: 'ₗ',
  m: 'ₘ',
  n: 'ₙ',
  o: 'ₒ',
  p: 'ₚ',
  r: 'ᵣ',
  s: 'ₛ',
  t: 'ₜ',
  u: 'ᵤ',
  v: 'ᵥ',
  x: 'ₓ',
};

const SUP_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '−': '⁻',
  i: 'ⁱ',
  n: 'ⁿ',
  x: 'ˣ',
};

// Reverse maps so Cambrillion typing normalization still accepts plain ASCII
const UNICODE_TO_ASCII: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '₊': '+', '₋': '-', '⁺': '+', '⁻': '-',
  'ₐ': 'a', 'ₑ': 'e', 'ₕ': 'h', 'ᵢ': 'i', 'ₖ': 'k',
  'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₒ': 'o', 'ₚ': 'p',
  'ᵣ': 'r', 'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x', 'ᵧ': 'y',
  'ⁿ': 'n', 'ˣ': 'x', 'ⁱ': 'i',
};

export function foldSciUnicodeToAscii(raw: string): string {
  let out = '';
  for (const ch of raw) {
    out += UNICODE_TO_ASCII[ch] ?? ch;
  }
  return out;
}

// Well-known Cambridge scientific formula & symbol replacements (safe word-bounded)
const EXACT_FORMULA_REPLACEMENTS: Array<[RegExp, string]> = [
  // Do NOT touch filenames like 9701_s24_qp_22.pdf or snake_case identifiers
  [/\[Cu\(NH3\)4\(H2O\)2\]2\+/g, '[Cu(NH₃)₄(H₂O)₂]²⁺'],
  [/\bK2Cr2O7\b/g, 'K₂Cr₂O₇'],
  [/\bCr2O72-/g, 'Cr₂O₇²⁻'],
  [/\bCr2O7\^2-/g, 'Cr₂O₇²⁻'],
  [/\bMnO4-/g, 'MnO₄⁻'],
  [/\bMnO4\^-/g, 'MnO₄⁻'],
  [/\bH2SO4\b/g, 'H₂SO₄'],
  [/\bHNO3\b/g, 'HNO₃'],
  [/\bH2O\b/g, 'H₂O'],
  [/\bCO2\b/g, 'CO₂'],
  [/\bSO2\b/g, 'SO₂'],
  [/\bSO3\b/g, 'SO₃'],
  [/\bNO2\b/g, 'NO₂'],
  [/\bNH4\+/g, 'NH₄⁺'],
  [/\bNH3\b/g, 'NH₃'],
  [/\bCl2\b/g, 'Cl₂'],
  [/\bBr2\b/g, 'Br₂'],
  [/\bI2\b/g, 'I₂'],
  [/\bN2\b/g, 'N₂'],
  [/\bO2\b/g, 'O₂'],
  [/\bH2\b/g, 'H₂'],
  [/\bK_sp\b/g, 'Kₛₚ'],
  [/\bKsp\b/g, 'Kₛₚ'],
  [/\bK_p\b/g, 'Kₚ'],
  [/\bKp\b/g, 'Kₚ'],
  [/\bδ\+/g, 'δ⁺'],
  [/\bδ-/g, 'δ⁻'],
  [/δ\+/g, 'δ⁺'],
  [/δ-(?![a-zA-Z])/g, 'δ⁻'],
  [/β-/g, 'β⁻'],
  [/β\+/g, 'β⁺'],
  [/\bf_o\b/g, 'fₒ'],
  [/\bf_s\b/g, 'fₛ'],
  [/\bv_s\b/g, 'vₛ'],
  [/\ba_x\b/g, 'aₓ'],
  [/\bv_x\b/g, 'vₓ'],
  [/\bv_y\b/g, 'vᵧ'],
  [/\bv_a\b/g, 'vₐ'],
  [/\bε0\b/g, 'ε₀'],
  [/\bm s\^-2\b/g, 'm s⁻²'],
  [/\bm s\^-1\b/g, 'm s⁻¹'],
  [/\bkg m\^-3\b/g, 'kg m⁻³'],
  [/\bkg m\^-2\b/g, 'kg m⁻²'],
  [/\bF m\^-1\b/g, 'F m⁻¹'],
  [/\bmol\^2 dm\^-6\b/g, 'mol² dm⁻⁶'],
  [/\bdm\^-3\b/g, 'dm⁻³'],
  [/\bΔH°|\bdH°/g, 'ΔH°'],
];

/**
 * Convert common plain-ASCII chemistry, physics, and maths patterns into crisp
 * Unicode scientific text while leaving file names and snake_case tokens intact.
 */
export function formatSciUnicode(raw: string): string {
  if (!raw) return raw;
  // Avoid altering pure PDF filenames (e.g. 9701_s24_qp_22.pdf)
  if (/\.pdf\b/i.test(raw) && !/\s/.test(raw)) return raw;

  let out = raw
    .replace(/\b(NaOH|H2SO4|HNO3|K2Cr2O7|HCl|CH3COOH|Na2CO3|NaHCO3|NH3|H2O)\s*\((aq|s|l|g|ethanolic)\)/gi, '$1 ($2)')
    .replace(/([A-Za-z0-9)\]])([⁺⁻¹²³⁴⁰⁺⁻])/g, '$1 $2')
    .replace(/Cδ\+\s*[-–—]\s*Brδ\-/g, 'Cᵟ⁺–Brᵟ⁻')
    .replace(/\b10\^-(\d+)/g, (_, d: string) =>
      `10⁻${[...d].map((c) => SUP_MAP[c] ?? c).join('')}`
    );
  for (const [pattern, replacement] of EXACT_FORMULA_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

/**
 * Parse a string containing Unicode scientific symbols plus optional dynamic
 * `_sub` / `_{sub}` and `^sup` / `^{sup}` markers into typed tokens suitable
 * for rendering safe React `<sub>` and `<sup>` elements without raw HTML injection.
 */
export function parseSciText(raw: string): SciToken[] {
  if (!raw) return [];
  const prepared = formatSciUnicode(raw);
  const tokens: SciToken[] = [];

  // Match `_` or `^` followed by `{...}` or a short scientific sub/sup token,
  // excluding snake_case identifiers with 2+ underscore segments (e.g. 9701_s24_qp_22).
  const scriptRegex =
    /(?<=[A-Za-z0-9\])⟩Δδλ])([_^])(?:\{([^}]+)\}|([+\-−]?[0-9]+)(?![0-9])|([+\-−]?[A-Za-z]{1,4})(?![A-Za-z0-9_]))/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = scriptRegex.exec(prepared)) !== null) {
    const start = match.index;
    const prevChar = start > 0 ? prepared[start - 1] : '';
    const op = match[1];
    const body = match[2] ?? match[3] ?? match[4] ?? '';

    // Guard against breaking filenames like 9701_s24_qp_22 or URLs/snake_case keys
    const aheadSlice = prepared.slice(start, start + 14);
    const behindSlice = prepared.slice(Math.max(0, start - 10), start);
    const looksLikeFileOrKey =
      op === '_' &&
      (/\.(pdf|ts|tsx|json|png)\b/i.test(prepared.slice(start, start + 24)) ||
        /^[a-z0-9]+_/.test(behindSlice.split(/\s/).pop() ?? '') ||
        /_[a-z0-9]+_/.test(aheadSlice));

    // Also skip single-char ASCII identifiers ending in underscore like `foo_bar`
    const looksLikeSnakeWord =
      op === '_' &&
      !match[2] &&
      /^[a-z]{2,}$/.test(prepared.slice(Math.max(0, start - 5), start).split(/[^A-Za-z]/).pop() ?? '') &&
      /^[a-z]{2,}$/.test(body) &&
      !['top', 'rms', 'max', 'min', 'net', 'ext', 'int', 'eq', 'bot'].includes(body);

    if (looksLikeFileOrKey || looksLikeSnakeWord || !body || prevChar === ' ') {
      continue;
    }

    if (start > lastIndex) {
      tokens.push({ kind: 'text', value: prepared.slice(lastIndex, start) });
    }

    const normalizedBody = body.replace(/-/g, '−');
    tokens.push({
      kind: op === '_' ? 'sub' : 'sup',
      value: normalizedBody,
    });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < prepared.length) {
    tokens.push({ kind: 'text', value: prepared.slice(lastIndex) });
  }

  // Merge adjacent text tokens cleanly
  return tokens.reduce<SciToken[]>((acc, tok) => {
    const prev = acc[acc.length - 1];
    if (prev && prev.kind === 'text' && tok.kind === 'text') {
      prev.value += tok.value;
    } else {
      acc.push(tok);
    }
    return acc;
  }, []);
}

export { SUB_MAP };
