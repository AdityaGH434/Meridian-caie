import test from 'node:test';
import assert from 'node:assert/strict';
import {
  foldSciUnicodeToAscii,
  formatSciUnicode,
  parseSciText,
} from './sciText';

test('formatSciUnicode upgrades common chemistry, physics, and maths notation', () => {
  assert.equal(formatSciUnicode('H2O and K2Cr2O7'), 'H₂O and K₂Cr₂O₇');
  assert.equal(formatSciUnicode('[Cu(NH3)4(H2O)2]2+'), '[Cu(NH₃)₄(H₂O)₂]²⁺');
  assert.equal(formatSciUnicode('f_o = f_s v / (v ± v_s)'), 'fₒ = fₛ v / (v ± vₛ)');
  assert.equal(formatSciUnicode('8.85 × 10^-12 F m^-1'), '8.85 × 10⁻¹² F m⁻¹');
  assert.equal(formatSciUnicode('1.0 × 10^-14 mol^2 dm^-6'), '1.0 × 10⁻¹⁴ mol² dm⁻⁶');
  assert.equal(formatSciUnicode('9701_s24_qp_22.pdf'), '9701_s24_qp_22.pdf');
});

test('parseSciText emits safe sub and sup tokens for dynamic formulas', () => {
  assert.deepEqual(parseSciText('rate = k[A]^m[B]^n'), [
    { kind: 'text', value: 'rate = k[A]' },
    { kind: 'sup', value: 'm' },
    { kind: 'text', value: '[B]' },
    { kind: 'sup', value: 'n' },
  ]);

  assert.deepEqual(parseSciText('x_{n+1} = F(x_n)'), [
    { kind: 'text', value: 'x' },
    { kind: 'sub', value: 'n+1' },
    { kind: 'text', value: ' = F(x' },
    { kind: 'sub', value: 'n' },
    { kind: 'text', value: ')' },
  ]);

  assert.deepEqual(parseSciText('c_rms and sin^2x'), [
    { kind: 'text', value: 'c' },
    { kind: 'sub', value: 'rms' },
    { kind: 'text', value: ' and sin' },
    { kind: 'sup', value: '2' },
    { kind: 'text', value: 'x' },
  ]);
});

test('parseSciText leaves PDF filenames and snake_case identifiers untouched', () => {
  assert.deepEqual(parseSciText('Open 9701_s24_qp_22.pdf locally'), [
    { kind: 'text', value: 'Open 9701_s24_qp_22.pdf locally' },
  ]);
  assert.deepEqual(parseSciText('matched_local'), [
    { kind: 'text', value: 'matched_local' },
  ]);
});

test('foldSciUnicodeToAscii normalizes subscripts and superscripts for game matching', () => {
  assert.equal(foldSciUnicodeToAscii('[Cu(NH₃)₄(H₂O)₂]²⁺'), '[Cu(NH3)4(H2O)2]2+');
  assert.equal(foldSciUnicodeToAscii('Kₛₚ and fₒ'), 'Ksp and fo');
});
