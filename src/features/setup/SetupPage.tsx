import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateQuiz } from "../../services/quizApi";
import { useQuizSession } from "../../context/useQuizSession";
import {
  DIFFICULTIES,
  type QuizSettings,
} from "../../types/quizSettings.types";

// Collects the user's quiz settings and sends them to the backend.
export function SetupPage() {
  const navigate = useNavigate();
  const { setQuestions } = useQuizSession();

  // Store the user's selected quiz settings.
  const [settings, setSettings] = useState<QuizSettings>({
    topic: "a completely random topic",
    difficulty: "medium",
    questionCount: 10,
  });
  // Runs when the user clicks the Generate Quiz button.
  const handleGenerateQuiz = async () => {
    console.log("the settings should be", settings);
    try {
      // Send the settings to the backend and receive the questions.
      const quizResult = await generateQuiz(settings);
      setQuestions(quizResult);
      navigate("/quiz");

      // We'll use these questions in the quiz flow next.
      console.log("here are the questions:", quizResult);
    } catch (error) {
      console.error("Could not generate quiz:", error);
    }
  };

  return (
    <div>
      <h1>Set up your quiz</h1>
      {/* Let the user choose the quiz difficulty. */}
      <label htmlFor="difficulty">Difficulty:</label>
      <select
        id="difficulty"
        value={settings.difficulty}
        onChange={(event) => {
          const difficulty = DIFFICULTIES.find(
            (value) => value === event.currentTarget.value,
          );

          if (difficulty) {
            setSettings((previous) => ({ ...previous, difficulty }));
          }
        }}
      >
        {DIFFICULTIES.map((difficulty) => (
          <option key={difficulty} value={difficulty}>
            {difficulty}
          </option>
        ))}
      </select>
      <button onClick={handleGenerateQuiz}>Generate Quiz</button>
      <button
        onClick={() =>
          generateQuiz({
            topic: "grammar",
            difficulty: "medium",
            questionCount: 10,
          })
        }
      >
        Test invalid difficulty
      </button>
    </div>
  );
}
