import { useState, type ReactNode } from "react";
import { QuizSessionContext, type QuizQuestion } from "./quizSession";

export function QuizSessionProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  return (
    <QuizSessionContext.Provider value={{ questions, setQuestions }}>
      {children}
    </QuizSessionContext.Provider>
  );
}
