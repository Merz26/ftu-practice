import { Question } from '../types';

/**
 * Detect options that must stay anchored at the bottom of the MCQ options list
 * (such as "Tất cả các đáp án trên đều đúng", "Cả A, B, C", "Không có đáp án nào đúng", etc.)
 */
export function isAnchoredBottomOption(text: string): boolean {
  if (!text) return false;
  // Clean text and remove leading prefixes like "A. ", "a) ", "1. ", etc.
  const clean = text
    .toLowerCase()
    .trim()
    .replace(/^([a-d0-9][\.\)\:\-]\s*)/i, '');

  const anchoredPatterns = [
    /tất cả.*đều đúng/i,
    /tất cả.*đều sai/i,
    /tất cả.*(trên|nêu trên)/i,
    /tất cả\s+(đúng|sai)/i,
    /tất cả\s+[a-d]/i,
    /cả\s+[a-d].*đều đúng/i,
    /cả\s+[a-d].*đều sai/i,
    /cả\s+[a-d].*(và|&|,)\s*[a-d]/i,
    /cả\s+(ba|3|hai|2|bốn|4)\s+(đáp án|phương án|lựa chọn|câu|ý)/i,
    /cả\s+hai/i,
    /không\s+(có\s+)?(đáp án|phương án|lựa chọn|câu|ý)\s+nào\s+đúng/i,
    /không\s+(có\s+)?(đáp án|phương án|lựa chọn|câu|ý)\s+nào\s+sai/i,
    /chưa\s+có\s+đáp án/i,
    /đáp án khác/i,
    /không\s+phương án\s+nào/i,
    /không\s+đáp án\s+nào/i,
    /tất cả các trường hợp trên/i,
    /tất cả các nhận định trên/i,
    /tất cả các ý kiến trên/i,
    /all of the above/i,
    /none of the above/i,
    /all are (correct|true|false)/i,
    /both\s+[a-d]\s*(and|&)\s*[a-d]/i,
    /^[a-d]\s*(and|&)\s*[a-d]/i,
    /neither\s+[a-d]\s+nor\s+[a-d]/i,
  ];

  return anchoredPatterns.some((pattern) => pattern.test(clean));
}

/**
 * Randomize / shuffle multiple choice options for a question while:
 * 1. Preserving the correct option index pointing to the right answer.
 * 2. Keeping "Tất cả A, B, C", "Cả A và B đều đúng", "Không có đáp án nào đúng" anchored at the bottom.
 * If the question is not multiple_choice or has <= 1 options, returns it unchanged.
 */
export function randomizeMCQQuestion(q: Question): Question {
  if (
    q.type !== 'multiple_choice' ||
    !q.options ||
    q.options.length <= 1 ||
    q.correctOptionIndex === undefined
  ) {
    return q;
  }

  const originalOptions = [...q.options];
  const correctOptionText = originalOptions[q.correctOptionIndex];

  // Separate normal options and anchored bottom options
  const normalOptions: string[] = [];
  const anchoredOptions: string[] = [];

  for (const opt of originalOptions) {
    if (isAnchoredBottomOption(opt)) {
      anchoredOptions.push(opt);
    } else {
      normalOptions.push(opt);
    }
  }

  // Shuffle normal options using Fisher-Yates
  const shuffledNormal = [...normalOptions];
  for (let i = shuffledNormal.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffledNormal[i];
    shuffledNormal[i] = shuffledNormal[j];
    shuffledNormal[j] = temp;
  }

  // Anchored options remain at the bottom in their relative order
  const shuffledOptions = [...shuffledNormal, ...anchoredOptions];

  const newCorrectIndex = shuffledOptions.indexOf(correctOptionText);

  return {
    ...q,
    options: shuffledOptions,
    correctOptionIndex: newCorrectIndex >= 0 ? newCorrectIndex : q.correctOptionIndex,
  };
}

/**
 * Randomize all multiple choice questions in a list.
 */
export function randomizeQuestions(questions: Question[]): Question[] {
  return questions.map((q) => randomizeMCQQuestion(q));
}

/**
 * Strip leading question numbering prefixes from a question title
 * (e.g., "Câu 1:", "Phần 1 - Câu 1:", "Tình huống 1:", "Tự luận Chuyên đề 1:", "1.").
 */
export function stripQuestionNumberPrefix(title?: string): string {
  return (title || '')
    .replace(
      /^(?:(?:Phần|Part)\s+\d+\s*[-–—:]\s*)?(?:Câu(?:\s+hỏi)?\s*\d+|Bài(?:\s+tập)?\s*\d+|Tình huống\s*\d+|Tự luận(?:\s+Chuyên đề)?\s*\d+|Question\s*\d+|Q\d+|#\d+|\d{1,3})\s*[:.)]\s*/i,
      ''
    )
    .trim();
}

/**
 * Check whether `content` is already completely represented inside `title`
 * (ignoring leading "Câu X:", markdown bold/italic markers, and whitespace).
 * Truncated titles ending with "..." return false unless exact-matching content.
 */
export function isContentDuplicatedInTitle(title?: string, content?: string): boolean {
  if (!title || !content) return false;
  const norm = (s: string) =>
    s
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

  const strippedTitle = norm(stripQuestionNumberPrefix(title));
  const normContent = norm(content);
  if (!strippedTitle || !normContent) return false;
  if (strippedTitle.endsWith('...') && strippedTitle !== normContent) {
    return false;
  }
  return strippedTitle === normContent;
}
