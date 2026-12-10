import { useQuizSession } from "../../context/useQuizSession";
import { QuestionCard } from "./QuestionCard";

export function QuizPage() {
  const { questions } = useQuizSession();

  return (
    <div>
      <h1>Quiz Page</h1>
      <ul>
        {questions.map((question, index) => (
          <QuestionCard key={index} question={question} />
        ))}
      </ul>
    </div>
  );
}
