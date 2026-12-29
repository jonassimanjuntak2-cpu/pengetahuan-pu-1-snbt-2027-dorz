import test from 'node:test';
import assert from 'node:assert/strict';
import { STIMULUS_GROUPS } from '../data/questions';
import {
  buildStimulusSpeechChunks,
  detectChunkLanguageSummary,
  splitTextByLanguage,
} from './tts';

test('splitTextByLanguage separates English phrases from Indonesian prose', () => {
  const chunks = splitTextByLanguage(
    'Lutung jawa termasuk dalam status vulnerable terancam punah menurut IUCN.'
  );
  assert.equal(chunks.length, 3);
  assert.equal(chunks[0].lang, 'id-ID');
  assert.equal(chunks[1].text, 'vulnerable');
  assert.equal(chunks[1].lang, 'en-US');
  assert.equal(chunks[2].lang, 'id-ID');
});

test('buildStimulusSpeechChunks detects mixed ID + EN for Teks 1 and pure ID for Teks 2', () => {
  const teks1Chunks = buildStimulusSpeechChunks(STIMULUS_GROUPS[0]);
  assert.equal(detectChunkLanguageSummary(teks1Chunks), 'ID + EN');

  const teks2Chunks = buildStimulusSpeechChunks(STIMULUS_GROUPS[1]);
  assert.equal(detectChunkLanguageSummary(teks2Chunks), 'ID');
});
