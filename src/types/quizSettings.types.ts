export const DIFFICULTIES = ["easy", "medium", "hard", "very hard"] as const;

export type Difficulty = (typeof DIFFICULTIES)[number];

export type QuizSettings = {
  topic: string;
  difficulty: Difficulty;
  questionCount: number;
};
