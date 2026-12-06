import type { Block } from "../types";

export type LessonText = {
  title: string;
  lede: string;
  blocks: Block[];
};

export type QuestionText = {
  prompt: string;
  choices: { id: string; text: string }[];
  explanation: string;
};

export type SqlText = {
  title: string;
  prompt: string;
  hint: string;
};

export type CodeText = {
  title: string;
  prompt: string;
  hint: string;
  /** Same length and order as the Swedish exercise's cases. */
  caseLabels: string[];
};

export type JournalText = {
  title: string;
  prompt: string;
  explanation: string;
  /** Same ids and order as the Swedish exercise's accounts. */
  accountLabels: { id: string; label: string }[];
};

export type ChoiceText = {
  title: string;
  intro: string;
  explanation: string;
  artifact?: { label: string; text: string };
  options: { id: string; label: string; text: string }[];
};
