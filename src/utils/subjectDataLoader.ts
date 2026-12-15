import { useEffect, useState } from 'react';
import { ChapterId, ChapterMeta, DisputeCase, DurationEntry, Flashcard, Question, SubjectId } from '../types';
import type { OralQAItem } from '../data/gdtmqtOralQA';

export interface SubjectDataset {
  subject: SubjectId;
  chapters: ChapterMeta[];
  questions: Question[];
  durationTable: DurationEntry[];
  disputeCases: DisputeCase[];
  flashcards: Flashcard[];
  oralQA: OralQAItem[];
}

export function getOralQAChapterId(item: OralQAItem): ChapterId {
  if (item.section.startsWith('Chương 2')) return 'ch2';
  if (item.section.startsWith('Chương 3')) return 'ch3';
  if (item.section.startsWith('Chương 4')) return 'ch4';
  return 'ch1';
}

const datasetCache = new Map<SubjectId, SubjectDataset>();
const inFlightLoads = new Map<SubjectId, Promise<SubjectDataset>>();

export function getCachedSubjectDataset(subject: SubjectId): SubjectDataset | null {
  return datasetCache.get(subject) ?? null;
}

export function loadSubjectDataset(subject: SubjectId): Promise<SubjectDataset> {
  const cached = datasetCache.get(subject);
  if (cached) {
    return Promise.resolve(cached);
  }

  const existing = inFlightLoads.get(subject);
  if (existing) {
    return existing;
  }

  const promise = (async (): Promise<SubjectDataset> => {
    let result: SubjectDataset;

    if (subject === 'gdtmqt') {
      const [mainData, oralData] = await Promise.all([
        import('../data/gdtmqtData'),
        import('../data/gdtmqtOralQA'),
      ]);
      result = {
        subject: 'gdtmqt',
        chapters: mainData.GDTMQT_CHAPTERS,
        questions: mainData.GDTMQT_QUESTIONS,
        durationTable: mainData.GDTMQT_SUMMARY_TABLE,
        disputeCases: mainData.GDTMQT_CASES,
        flashcards: mainData.GDTMQT_FLASHCARDS,
        oralQA: oralData.GDTMQT_ORAL_QA,
      };
    } else if (subject === 'tma301') {
      const m = await import('../data/tma301Data');
      result = {
        subject: 'tma301',
        chapters: m.TMA301_CHAPTERS,
        questions: m.TMA301_QUESTIONS,
        durationTable: m.TMA301_SUMMARY_TABLE,
        disputeCases: m.TMA301_CASES,
        flashcards: m.TMA301_FLASHCARDS,
        oralQA: [],
      };
    } else if (subject === 'imk') {
      const m = await import('../data/imkData');
      result = {
        subject: 'imk',
        chapters: m.IMK_CHAPTERS,
        questions: m.IMK_QUESTIONS,
        durationTable: m.IMK_SUMMARY_TABLE,
        disputeCases: m.IMK_CASES,
        flashcards: m.IMK_FLASHCARDS,
        oralQA: [],
      };
    } else {
      const m = await import('../data/ipLawData');
      result = {
        subject: 'shtt',
        chapters: m.CHAPTERS,
        questions: m.QUESTIONS,
        durationTable: m.DURATION_TABLE,
        disputeCases: m.DISPUTE_CASES,
        flashcards: m.FLASHCARDS,
        oralQA: [],
      };
    }

    datasetCache.set(subject, result);
    return result;
  })();

  inFlightLoads.set(subject, promise);
  promise.finally(() => {
    inFlightLoads.delete(subject);
  });

  return promise;
}

export function useSubjectDataset(subject: SubjectId): {
  dataset: SubjectDataset | null;
  isLoading: boolean;
  error: string | null;
} {
  const [loaded, setLoaded] = useState<SubjectDataset | null>(() => getCachedSubjectDataset(subject));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = getCachedSubjectDataset(subject);
    if (cached) {
      setLoaded(cached);
      setError(null);
      return;
    }

    let cancelled = false;
    setError(null);

    loadSubjectDataset(subject)
      .then((data) => {
        if (!cancelled) {
          setLoaded(data);
        }
      })
      .catch((err) => {
        console.error(`Failed to load dataset for subject "${subject}":`, err);
        if (!cancelled) {
          setError('Không thể tải dữ liệu môn học. Vui lòng thử tải lại trang.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [subject]);

  const dataset = loaded && loaded.subject === subject ? loaded : getCachedSubjectDataset(subject);
  return {
    dataset,
    isLoading: !dataset && !error,
    error,
  };
}
