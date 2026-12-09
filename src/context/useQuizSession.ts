import { useContext } from "react";
import {
  QuizSessionContext,
  type QuizSessionContextValue,
} from "./quizSession";

export function useQuizSession(): QuizSessionContextValue {
  const context = useContext(QuizSessionContext);

  if (!context) {
    throw new Error("useQuizSession must be used within QuizSessionProvider");
  }

  return context;
}
