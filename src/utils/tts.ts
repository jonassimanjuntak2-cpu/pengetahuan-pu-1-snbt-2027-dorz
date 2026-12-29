import { Question, StimulusGroup, TextSegment } from '../types/exam';

export interface SpeechChunk {
  text: string;
  lang: 'id-ID' | 'en-US';
}

/**
 * Known English / Latin terms inside the Indonesian PPU passages so Web Speech API
 * switches voices automatically for natural pronunciation.
 */
const ENGLISH_PATTERNS: RegExp[] = [
  /Convention on International Trade in Endangered Species of Wild Fauna and Flora/gi,
  /Trachypithecus auratus/gi,
  /Appendix II/gi,
  /ethnic group/gi,
  /context clues/gi,
  /vulnerable/gi,
];

/**
 * Splits a plain string into language-tagged Indonesian/English chunks while
 * preserving exact word ordering and spacing.
 */
export function splitTextByLanguage(input: string, defaultLang: 'id-ID' | 'en-US' = 'id-ID'): SpeechChunk[] {
  const cleaned = input.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  if (defaultLang === 'en-US') {
    return [{ text: cleaned, lang: 'en-US' }];
  }

  // Find all non-overlapping English phrase matches
  const matches: Array<{ start: number; end: number; text: string }> = [];
  for (const pattern of ENGLISH_PATTERNS) {
    pattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(cleaned)) !== null) {
      const start = match.index;
      const end = start + match[0].length;
      const overlaps = matches.some((m) => start < m.end && end > m.start);
      if (!overlaps) {
        matches.push({ start, end, text: match[0] });
      }
    }
  }

  if (matches.length === 0) {
    return [{ text: cleaned, lang: 'id-ID' }];
  }

  matches.sort((a, b) => a.start - b.start);

  const chunks: SpeechChunk[] = [];
  let cursor = 0;
  for (const m of matches) {
    const before = cleaned.slice(cursor, m.start).trim();
    if (before) {
      chunks.push({ text: before, lang: 'id-ID' });
    }
    chunks.push({ text: m.text.trim(), lang: 'en-US' });
    cursor = m.end;
  }
  const tail = cleaned.slice(cursor).trim();
  if (tail) {
    chunks.push({ text: tail, lang: 'id-ID' });
  }

  return chunks;
}

/**
 * Converts structured TextSegment arrays into coalesced language-tagged speech chunks.
 */
export function segmentsToSpeechChunks(segments: TextSegment[]): SpeechChunk[] {
  const raw: SpeechChunk[] = [];
  for (const seg of segments) {
    const subChunks = splitTextByLanguage(seg.text, seg.lang ?? 'id-ID');
    raw.push(...subChunks);
  }
  return coalesceChunks(raw);
}

export function coalesceChunks(chunks: SpeechChunk[]): SpeechChunk[] {
  const out: SpeechChunk[] = [];
  for (const c of chunks) {
    const text = c.text.replace(/\[\.\.\.\]/g, ' titik-titik ').replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const prev = out[out.length - 1];
    if (prev && prev.lang === c.lang) {
      prev.text = `${prev.text} ${text}`;
    } else {
      out.push({ text, lang: c.lang });
    }
  }
  return out;
}

export function buildStimulusSpeechChunks(group: StimulusGroup): SpeechChunk[] {
  const raw: SpeechChunk[] = [{ text: `${group.title}.`, lang: 'id-ID' }];

  if (group.kind === 'code_puzzle' && group.codeLines) {
    for (const line of group.codeLines) {
      raw.push({ text: `Kode ${line.code.split('').join(' ')} berarti ${line.meaning}.`, lang: 'id-ID' });
    }
    if (group.instruction) {
      raw.push(...splitTextByLanguage(group.instruction));
    }
    return coalesceChunks(raw);
  }

  if (group.paragraphs) {
    for (const p of group.paragraphs) {
      for (const s of p.sentences) {
        raw.push({ text: `Kalimat ${s.number}.`, lang: 'id-ID' });
        raw.push(...segmentsToSpeechChunks(s.segments));
      }
    }
  }

  return coalesceChunks(raw);
}

export function buildQuestionSpeechChunks(question: Question): SpeechChunk[] {
  const raw: SpeechChunk[] = [{ text: `Soal nomor ${question.number}.`, lang: 'id-ID' }];
  raw.push(...segmentsToSpeechChunks(question.promptSegments));

  if (question.promptSuffix) {
    raw.push(...splitTextByLanguage(question.promptSuffix));
  }

  if (question.options && question.options.length > 0) {
    raw.push({ text: 'Pilihan jawaban.', lang: 'id-ID' });
    for (const opt of question.options) {
      raw.push({ text: `Opsi ${opt.key}.`, lang: 'id-ID' });
      if (opt.htmlSegments) {
        raw.push(...segmentsToSpeechChunks(opt.htmlSegments));
      } else {
        raw.push(...splitTextByLanguage(opt.text));
      }
    }
  }

  return coalesceChunks(raw);
}

export function buildFormalExplanationChunks(question: Question): SpeechChunk[] {
  const raw: SpeechChunk[] = [
    { text: `Pembahasan formal soal nomor ${question.number}.`, lang: 'id-ID' },
    {
      text: `Kunci jawaban yang benar adalah ${question.explanation.correctKey}, yaitu ${question.explanation.correctLabel}.`,
      lang: 'id-ID',
    },
    ...splitTextByLanguage(question.explanation.formal.replace(/[•→]/g, ' ')),
    { text: `Konsep utama: ${question.explanation.coreConcept}`, lang: 'id-ID' },
  ];
  return coalesceChunks(raw);
}

export function buildFastTrickChunks(question: Question): SpeechChunk[] {
  const raw: SpeechChunk[] = [
    { text: `Cara cepat soal nomor ${question.number}.`, lang: 'id-ID' },
    ...splitTextByLanguage(question.explanation.fastTrick.replace(/[•→]/g, ' ')),
  ];
  return coalesceChunks(raw);
}

export function detectChunkLanguageSummary(chunks: SpeechChunk[]): 'ID' | 'EN' | 'ID + EN' {
  const hasId = chunks.some((c) => c.lang === 'id-ID');
  const hasEn = chunks.some((c) => c.lang === 'en-US');
  if (hasId && hasEn) return 'ID + EN';
  if (hasEn) return 'EN';
  return 'ID';
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function pickPreferredVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const preferredNatural = voices.find(
    (v) =>
      v.lang.toLowerCase().startsWith(prefix) &&
      /(google|natural|damayanti|gadiz|ardis|samantha|aria)/i.test(v.name)
  );
  if (preferredNatural) return preferredNatural;
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? null;
}
