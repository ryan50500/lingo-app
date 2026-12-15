import { useQuizSession } from "../../context/useQuizSession";
import { QuestionCard } from "./QuestionCard";

export function QuizPage() {
  const { questions } = useQuizSession();

  return (
    <div>
      <h1>Quiz Page</h1>
      <ul>
        {questions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
      </ul>
    </div>
  );
}
