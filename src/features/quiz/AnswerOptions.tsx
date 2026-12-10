// AnswerOptions.tsx
type AnswerOptionsProps = {
  options: string[];
  correctAnswer: string;
};

export function AnswerOptions({ options, correctAnswer }: AnswerOptionsProps) {
  return (
    <>
      <ul>
        {options.map((option) => (
          <li key={option}>{option}</li>
        ))}
      </ul>
      <p>Correct answer: {correctAnswer}</p>
    </>
  );
}
