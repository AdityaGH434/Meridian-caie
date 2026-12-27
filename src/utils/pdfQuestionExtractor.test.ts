import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractQuestionsFromPdfPages,
  reconstructPageLines,
  type PdfPageLines,
} from './pdfQuestionExtractor';

test('reconstructPageLines groups same-baseline PDF items in left-to-right order', () => {
  const lines = reconstructPageLines([
    { str: '2-bromopropane reacts with NaOH.', transform: [1, 0, 0, 1, 72, 700] },
    { str: '1', transform: [1, 0, 0, 1, 40, 701] },
    { str: '(a)', transform: [1, 0, 0, 1, 56, 680] },
    { str: 'State the mechanism.', transform: [1, 0, 0, 1, 78, 680] },
    { str: '[2]', transform: [1, 0, 0, 1, 510, 680] },
  ]);

  assert.deepEqual(lines, [
    '1 2-bromopropane reacts with NaOH.',
    '(a) State the mechanism. [2]',
  ]);
});

test('extractQuestionsFromPdfPages skips cover page and parses Q1, Q2, Q3 with pages and marks', () => {
  const pages: PdfPageLines[] = [
    {
      pageNumber: 1,
      lines: [
        'Cambridge International AS & A Level',
        'CHEMISTRY 9701/22',
        'READ THESE INSTRUCTIONS FIRST',
        'Write your name, centre number and candidate number on all the work you hand in.',
        'Answer all questions.',
      ],
    },
    {
      pageNumber: 2,
      lines: [
        '2',
        '1 1-bromopropane reacts with warm aqueous NaOH via an SN2 mechanism.',
        '(a) Complete the mechanism showing dipoles and curly arrows. [3]',
        '(b) Explain the difference in rate for 1-iodopropane. [2]',
        '[Total: 5]',
        '© UCLES 2024 9701/22/M/J/24 [Turn over',
      ],
    },
    {
      pageNumber: 3,
      lines: [
        '3',
        '2 (a) Define standard enthalpy change of combustion. [2]',
        '(b) Calculate ΔHc using the bond energies given below. [3]',
        '© UCLES 2024 9701/22/M/J/24',
      ],
    },
    {
      pageNumber: 4,
      lines: [
        '4',
        '3',
        '(a) State Le Chatelier principle. [1]',
        '(b) Predict the effect of increasing pressure on yield. [2]',
        '[Total: 3]',
      ],
    },
  ];

  const extracted = extractQuestionsFromPdfPages(pages);
  assert.equal(extracted.length, 3);

  assert.equal(extracted[0].label, 'Q1');
  assert.equal(extracted[0].pageNumber, 2);
  assert.equal(extracted[0].marks, 5);
  assert.match(extracted[0].text, /1-bromopropane/);

  assert.equal(extracted[1].label, 'Q2');
  assert.equal(extracted[1].pageNumber, 3);
  assert.equal(extracted[1].marks, 5);
  assert.match(extracted[1].text, /enthalpy change of combustion/);

  assert.equal(extracted[2].label, 'Q3');
  assert.equal(extracted[2].pageNumber, 4);
  assert.equal(extracted[2].marks, 3);
  assert.match(extracted[2].text, /Le Chatelier/);
});

test('extractQuestionsFromPdfPages assigns 1 mark for MCQ papers without bracket tags', () => {
  const pages: PdfPageLines[] = [
    {
      pageNumber: 2,
      lines: [
        '1 Which particle has the smallest mass?',
        'A alpha B beta C neutron D proton',
        '2 Which molecule is polar?',
        'A CO2 B BF3 C NH3 D CH4',
        '3 What is the bond angle in H2O?',
        'A 90° B 104.5° C 107° D 109.5°',
        '4 Which oxide is amphoteric?',
        'A Na2O B MgO C Al2O3 D SiO2',
        '5 Which reaction is exothermic?',
        'A melting B boiling C combustion D sublimation',
      ],
    },
  ];

  const extracted = extractQuestionsFromPdfPages(pages);
  assert.equal(extracted.length, 5);
  assert.equal(extracted[0].marks, 1);
  assert.equal(extracted[4].label, 'Q5');
});
