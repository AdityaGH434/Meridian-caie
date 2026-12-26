import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_SYLLABUS_TOPICS,
  CAIE_SYLLABUS,
  getSyllabusTopicById,
  getTopicsByLevel,
  getTopicsByPaperComponent,
} from './caie-syllabus';
import { SUBJECTS } from '../data/subjects';
import { PAST_PAPERS } from '../data/papers';
import { KEYWORD_SNIPER_PROMPTS, TRAP_BLITZ_QUESTIONS } from '../data/games';
import { DECODER_SAMPLES } from '../data/decoderSamples';
import { buildDefaultWorkspaceState } from '../utils/caieLogic';
import { CAIE_DOMAIN_ADAPTER } from './cambrillion-data';

test('CAIE syllabus counts and AS/A2 hierarchy match official specs', () => {
  assert.equal(getTopicsByLevel('9701', 'AS').length, 22);
  assert.equal(getTopicsByLevel('9701', 'A2').length, 15);
  assert.equal(CAIE_SYLLABUS['9701'].length, 37);

  assert.equal(getTopicsByLevel('9702', 'AS').length, 11);
  assert.equal(getTopicsByLevel('9702', 'A2').length, 14);
  assert.equal(CAIE_SYLLABUS['9702'].length, 25);

  assert.equal(getTopicsByPaperComponent('9709', 'Paper 1 (Pure 1)').length, 8);
  assert.ok(getTopicsByPaperComponent('9709', 'Paper 2 (Pure 2)').length >= 6);
  assert.equal(getTopicsByPaperComponent('9709', 'Paper 3 (Pure 3)').length, 9);
  assert.equal(getTopicsByPaperComponent('9709', 'Paper 4 (Mechanics)').length, 5);
  assert.equal(getTopicsByPaperComponent('9709', 'Paper 5 (Prob & Stats 1)').length, 5);
  assert.equal(getTopicsByPaperComponent('9709', 'Paper 6 (Prob & Stats 2)').length, 5);

  assert.equal(getTopicsByLevel('9708', 'AS').length, 6);
  assert.equal(getTopicsByLevel('9708', 'A2').length, 5);
  assert.equal(CAIE_SYLLABUS['9708'].length, 11);
});

test('Every syllabus entry includes complete authentic metadata and no duplicate IDs', () => {
  const seen = new Set<string>();
  const allPackIds = new Set(
    CAIE_DOMAIN_ADAPTER.getTopicPacks('9701', true).map((p) => p.id)
  );

  for (const entry of ALL_SYLLABUS_TOPICS) {
    assert.ok(!seen.has(entry.id), `Duplicate topic ID: ${entry.id}`);
    seen.add(entry.id);
    assert.ok(entry.code.length > 0, `Missing code on ${entry.id}`);
    assert.ok(entry.level === 'AS' || entry.level === 'A2');
    assert.ok(entry.paperComponents.length > 0, `Missing paperComponents on ${entry.id}`);
    assert.ok(entry.title.length > 2, `Missing title on ${entry.id}`);
    assert.ok(entry.keySubtopics.length > 0, `Missing keySubtopics on ${entry.id}`);
    assert.ok(entry.examinerTraps.length > 0, `Missing examinerTraps on ${entry.id}`);
    assert.ok(entry.requiredKeywords.length > 0, `Missing requiredKeywords on ${entry.id}`);
    if (entry.recommendedPackId) {
      assert.ok(
        allPackIds.has(entry.recommendedPackId),
        `Invalid recommendedPackId ${entry.recommendedPackId} on ${entry.id}`
      );
    }
  }
});

test('Critical real CAIE examiner nuances are present on exact chapters', () => {
  const chem15 = getSyllabusTopicById('9701-15')!;
  assert.ok(chem15.requiredKeywords.some((k) => k.includes('NaOH(aq)')));
  assert.ok(chem15.requiredKeywords.some((k) => k.includes('NaOH(ethanolic)')));

  const chem16 = getSyllabusTopicById('9701-16')!;
  assert.ok(chem16.examinerTraps.some((t) => t.includes('K2Cr2O7/H+')));
  assert.ok(chem16.examinerTraps.some((t) => t.toLowerCase().includes('distill')));

  const chem30 = getSyllabusTopicById('9701-30')!;
  assert.equal(chem30.title, 'Arenes');

  const phys7 = getSyllabusTopicById('9702-7')!;
  assert.ok(phys7.keySubtopics.length === 5);
  assert.ok(phys7.examinerTraps.some((t) => t.toLowerCase().includes('perpendicular')));

  const phys8 = getSyllabusTopicById('9702-8')!;
  assert.ok(phys8.keySubtopics.length === 4);

  const phys11 = getSyllabusTopicById('9702-11')!;
  assert.ok(phys11.examinerTraps.some((t) => t.includes('uud') && t.includes('udd')));
  assert.ok(phys11.examinerTraps.some((t) => t.includes('β⁻') && t.includes('β⁺')));

  const maths18 = getSyllabusTopicById('9709-1.8')!;
  assert.ok(maths18.requiredKeywords.some((k) => k.includes('π∫y² dx')));
  assert.ok(maths18.requiredKeywords.some((k) => k.includes('π∫x² dy')));

  const maths55 = getSyllabusTopicById('9709-5.5')!;
  assert.ok(maths55.examinerTraps.some((t) => t.includes('np > 5') && t.includes('nq > 5')));

  const econ2 = getSyllabusTopicById('9708-2')!;
  assert.ok(econ2.examinerTraps.some((t) => t.includes('6 KAA + 2 Eval')));
  assert.ok(econ2.examinerTraps.some((t) => t.includes('8 KAA + 4 Eval')));
  assert.ok(econ2.requiredKeywords.includes('ceteris paribus'));
});

test('Zero dangling topicId or 9709 component references across app datasets', () => {
  for (const paper of PAST_PAPERS) {
    assert.ok(
      SUBJECTS[paper.subject].components.includes(paper.component),
      `Paper ${paper.paperCode} has invalid component "${paper.component}"`
    );
    for (const tid of paper.topicsCovered) {
      assert.ok(getSyllabusTopicById(tid), `Paper ${paper.paperCode} invalid topicId ${tid}`);
    }
    for (const q of paper.questions) {
      assert.ok(getSyllabusTopicById(q.topicId), `Question ${q.id} invalid topicId ${q.topicId}`);
    }
  }

  for (const q of TRAP_BLITZ_QUESTIONS) {
    assert.ok(getSyllabusTopicById(q.topicId), `Trap ${q.id} invalid topicId ${q.topicId}`);
  }
  for (const kw of KEYWORD_SNIPER_PROMPTS) {
    assert.ok(getSyllabusTopicById(kw.topicId), `Sniper ${kw.id} invalid topicId ${kw.topicId}`);
  }
  for (const sample of DECODER_SAMPLES) {
    assert.ok(
      getSyllabusTopicById(sample.topicId),
      `Sample ${sample.id} invalid topicId ${sample.topicId}`
    );
  }
  for (const tid of Object.keys(buildDefaultWorkspaceState().weakTopics)) {
    assert.ok(getSyllabusTopicById(tid), `Default weakTopic invalid topicId ${tid}`);
  }
});
