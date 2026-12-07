import { createContext, useContext, useState, type ReactNode } from "react";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

type QuizSessionContextValue = {
  questions: QuizQuestion[];
  setQuestions: (questions: QuizQuestion[]) => void;
};

const QuizSessionContext = createContext<QuizSessionContextValue | undefined>(
  undefined,
);

export function QuizSessionProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  return (
    <QuizSessionContext.Provider value={{ questions, setQuestions }}>
      {children}
    </QuizSessionContext.Provider>
  );
}

export function useQuizSession(): QuizSessionContextValue {
  const context = useContext(QuizSessionContext);

  if (!context) {
    throw new Error("useQuizSession must be used within QuizSessionProvider");
  }

  return context;
}
