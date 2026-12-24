export type Voice = 'waiter' | 'guest' | 'narrator';

export type ActivityId = 'warmup' | 'video' | 'vocabulary' | 'reorder';

export interface SlideMeta {
  id: string;
  title: string;
  /** Short hint shown to teachers from the "Teacher cue" button. */
  cue: string;
  activity?: ActivityId;
}

export type NeighbourTopic = 'music' | 'dog' | 'smell' | 'garage' | 'laundry';

export interface ComplaintPair {
  id: NeighbourTopic;
  complaint: string;
  response: string;
  /** Key word in the response that gives the match away. */
  hint: string;
}

export interface DialogueLine {
  at: number;
  speaker: 'waiter' | 'guest';
  text: string;
}

interface QuestionBase {
  id: string;
  /** Second at which the video pauses to ask the question. */
  at: number;
  /** Second to jump back to when the learner wants to listen again. */
  replayFrom: number;
  prompt: string;
  /** Line of the dialogue that proves the answer. */
  evidence: string;
}

export type VideoQuestion =
  | (QuestionBase & { kind: 'choice'; options: string[]; answer: string })
  | (QuestionBase & { kind: 'gap'; answer: string })
  | (QuestionBase & { kind: 'boolean'; answer: boolean });

export type VocabularyArt =
  | 'undercooked' | 'dish' | 'kitchen' | 'chef' | 'patience'
  | 'offer' | 'freeDrink' | 'bill' | 'removeBill' | 'makeSure';

export interface VocabularyItem {
  id: VocabularyArt;
  word: string;
  meaning: string;
  example: string;
}

export type ApologyMood = 'sorry' | 'happy' | 'upset';

export interface LanguageGroup {
  id: 'apologizing' | 'accepting' | 'refusing';
  title: string;
  description: string;
  speaker: 'waiter' | 'guest';
  mood: ApologyMood;
  opener: string;
  expressions: string[];
  practice: string;
}

export interface Scenario {
  id: 'accepting' | 'refusing';
  title: string;
  mood: ApologyMood;
  waiter: string;
  guest: string;
  question: string;
  outcome: string;
}

export type ReorderArt =
  | 'spicyDish' | 'mistake' | 'sandwich' | 'cold' | 'overcooked' | 'undercooked' | 'wrongOrder';

export interface ReorderSentence {
  id: ReorderArt;
  text: string;
}
