export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export const CEFR_LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export type Skill = 'listening' | 'reading' | 'grammar' | 'writing';

export const SKILLS: Skill[] = ['listening', 'reading', 'grammar', 'writing'];

/* ---------- Grammar ---------- */

export type GrammarQType =
  | 'multiple-choice'
  | 'error-correction'
  | 'transformation'
  | 'choose-correct';

export interface GrammarQuestion {
  id: string;
  level: CefrLevel;
  topic: string;
  type: GrammarQType;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

/* ---------- Reading ---------- */

export type ReadingQType = 'multiple-choice' | 'true-false' | 'completion' | 'vocab';

export interface ReadingQuestion {
  id: string;
  type: ReadingQType;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  level: CefrLevel;
  genre: string;
  text: string;
  questions: ReadingQuestion[];
}

/* ---------- Listening ---------- */

export interface ListeningQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ListeningScript {
  id: string;
  title: string;
  level: CefrLevel;
  speed: 'slow' | 'medium' | 'fast';
  /** Each line is spoken with an alternating synthetic voice. */
  lines: { voice: 0 | 1; text: string }[];
  questions: ListeningQuestion[];
}

/* ---------- Writing ---------- */

export interface WritingTask {
  id: string;
  level: CefrLevel;
  type: string;
  prompt: string;
  promptAr: string;
  minWords: number;
  maxWords: number;
  modelAnswer: string;
  tips: string[];
}

/* ---------- Session / results ---------- */

export interface AnswerRecord {
  questionId: string;
  level: CefrLevel;
  topic: string;
  correct: boolean;
}

export type SkillStatus = 'pending' | 'active' | 'complete';

export interface SkillProgress {
  status: SkillStatus;
  questionIds: string[];
  answers: AnswerRecord[];
  /** Ability estimate on 0..5 scale (index into CEFR_LEVELS). */
  ability: number;
}

export interface WritingSubmission {
  taskId: string;
  text: string;
  wordCount: number;
  submittedAt: number;
}

export interface TestProgress {
  version: 1;
  startedAt: number;
  updatedAt: number;
  skills: Record<Skill, SkillProgress>;
  writing: WritingSubmission | null;
  /** Index of the question within the active skill's questionIds list. */
  currentIndex: number;
}

export interface SkillResult {
  skill: Skill;
  score: number;
  level: CefrLevel;
  ability: number;
  accuracy: number;
  answered: number;
}

export interface WritingResult {
  score: number;
  level: CefrLevel;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  issues: { find: string; replace: string; note: string }[];
  metrics: {
    words: number;
    sentences: number;
    avgSentenceLength: number;
    lexicalDiversity: number;
    linkers: number;
    paragraphs: number;
  };
  correctedText: string;
  modelAnswer: string;
}

export interface TestResult {
  id: string;
  completedAt: number;
  overallScore: number;
  overallLevel: CefrLevel;
  skills: SkillResult[];
  writing: WritingResult;
  writingTaskId: string;
  strengths: string[];
  weaknesses: string[];
  plan: PlanDay[];
  interfaceLang: 'en' | 'ar';
}

export interface PlanDay {
  day: number;
  focus: Skill;
  activity: string;
  minutes: number;
}
