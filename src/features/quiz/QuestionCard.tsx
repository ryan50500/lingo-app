// QuestionCard.tsx
import type { QuizQuestion } from "../../context/quizSession";
import { AnswerOptions } from "./AnswerOptions";

type QuestionCardProps = {
  question: QuizQuestion;
};

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <li>
      {question.question}
      <AnswerOptions
        options={question.options}
        correctAnswer={question.correctAnswer}
      />
    </li>
  );
}
