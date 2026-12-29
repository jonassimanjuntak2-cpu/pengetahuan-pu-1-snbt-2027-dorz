import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioTarget } from '../types/exam';
import {
  SpeechChunk,
  detectChunkLanguageSummary,
  isSpeechSupported,
  pickPreferredVoice,
} from '../utils/tts';
import { SpeechStatus } from '../components/AudioNarratorBar';

interface ActivePlaybackMeta {
  key: string;
  target: AudioTarget;
  label: string;
  chunks: SpeechChunk[];
}

export function useSpeechNarrator() {
  const supported = isSpeechSupported();
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [rate, setRate] = useState<number>(1);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [activeTarget, setActiveTarget] = useState<AudioTarget | null>(null);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [activeLangSummary, setActiveLangSummary] = useState<'ID' | 'EN' | 'ID + EN' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const lastMetaRef = useRef<ActivePlaybackMeta | null>(null);
  const chunkIndexRef = useRef<number>(0);
  const sessionTokenRef = useRef<number>(0);
  const rateRef = useRef<number>(1);

  rateRef.current = rate;

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      sessionTokenRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    if (supported) {
      window.speechSynthesis.cancel();
    }
    chunkIndexRef.current = 0;
    setStatus('idle');
    setActiveKey(null);
    setActiveTarget(null);
    setActiveLabel('');
    setActiveLangSummary(null);
    setErrorMessage(null);
  }, [supported]);

  const speakChunkAt = useCallback(
    (meta: ActivePlaybackMeta, index: number, token: number) => {
      if (!supported) return;
      if (token !== sessionTokenRef.current) return;

      if (index >= meta.chunks.length) {
        setStatus('idle');
        setActiveKey(null);
        return;
      }

      const chunk = meta.chunks[index];
      chunkIndexRef.current = index;

      const utterance = new SpeechSynthesisUtterance(chunk.text);
      utterance.lang = chunk.lang;
      utterance.rate = rateRef.current;
      utterance.pitch = 1;

      const preferredVoice = pickPreferredVoice(voicesRef.current, chunk.lang);
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => {
        if (token !== sessionTokenRef.current) return;
        speakChunkAt(meta, index + 1, token);
      };

      utterance.onerror = (event) => {
        if (token !== sessionTokenRef.current) return;
        // 'canceled' and 'interrupted' occur naturally on stop/restart
        if (event.error === 'canceled' || event.error === 'interrupted') return;
        setStatus('error');
        setErrorMessage('Audio gagal diputar pada browser ini. Coba ulangi atau ganti browser.');
      };

      window.speechSynthesis.speak(utterance);
    },
    [supported]
  );

  const play = useCallback(
    (key: string, target: AudioTarget, label: string, chunks: SpeechChunk[]) => {
      if (!supported) {
        setErrorMessage('Web Speech API tidak didukung di browser ini.');
        return;
      }
      if (chunks.length === 0) return;

      // Cancel previous queue cleanly
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;
      window.speechSynthesis.cancel();

      const meta: ActivePlaybackMeta = { key, target, label, chunks };
      lastMetaRef.current = meta;
      chunkIndexRef.current = 0;

      setActiveKey(key);
      setActiveTarget(target);
      setActiveLabel(label);
      setActiveLangSummary(detectChunkLanguageSummary(chunks));
      setErrorMessage(null);
      setStatus('playing');

      // Small delay avoids Chrome speechSynthesis cancellation race condition
      window.setTimeout(() => {
        speakChunkAt(meta, 0, token);
      }, 40);
    },
    [speakChunkAt, supported]
  );

  const pause = useCallback(() => {
    if (!supported || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, [status, supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
    } else if (lastMetaRef.current) {
      play(
        lastMetaRef.current.key,
        lastMetaRef.current.target,
        lastMetaRef.current.label,
        lastMetaRef.current.chunks
      );
    }
  }, [play, status, supported]);

  const repeat = useCallback(() => {
    if (!lastMetaRef.current) return;
    play(
      lastMetaRef.current.key,
      lastMetaRef.current.target,
      lastMetaRef.current.label,
      lastMetaRef.current.chunks
    );
  }, [play]);

  const changeRate = useCallback(
    (newRate: number) => {
      setRate(newRate);
      rateRef.current = newRate;
      if (status === 'playing' && lastMetaRef.current) {
        const meta = lastMetaRef.current;
        const idx = chunkIndexRef.current;
        sessionTokenRef.current += 1;
        const token = sessionTokenRef.current;
        window.speechSynthesis.cancel();
        window.setTimeout(() => {
          speakChunkAt(meta, idx, token);
        }, 40);
      }
    },
    [speakChunkAt, status]
  );

  return {
    supported,
    status,
    rate,
    activeKey,
    activeTarget,
    activeLabel,
    activeLangSummary,
    errorMessage,
    play,
    pause,
    resume,
    stop,
    repeat,
    changeRate,
  };
}
