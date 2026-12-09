import { useQuizSession } from "../../context/useQuizSession";

export function QuizPage() {
  const { questions } = useQuizSession();

  return (
    <div>
      <h1>Quiz Page</h1>
      <ul>
        {questions.map((question, index) => (
          <li key={index}>{question.question}</li>
        ))}
      </ul>
    </div>
  );
}
