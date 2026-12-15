import { createContext } from "react";

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  id: string;
};

export type QuizSessionContextValue = {
  questions: QuizQuestion[];
  setQuestions: (questions: QuizQuestion[]) => void;
};

export const QuizSessionContext = createContext<
  QuizSessionContextValue | undefined
>(undefined);
