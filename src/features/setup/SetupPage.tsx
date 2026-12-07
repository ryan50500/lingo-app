import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateQuiz } from "../../services/quizApi";
import { useQuizSession } from "../../app/QuizSessionContext";

// Collects the user's quiz settings and sends them to the backend.
export function SetupPage() {
  const navigate = useNavigate();
  const { setQuestions } = useQuizSession();

  // Store the user's selected quiz settings.
  const [settings, setSettings] = useState({
    topic: "a completely random topic",
    difficulty: "intermediate",
    questionCount: 10,
  });
  // Runs when the user clicks the Generate Quiz button.
  const handleGenerateQuiz = async () => {
    try {
      // Send the settings to the backend and receive the questions.
      const quizResult = await generateQuiz(settings);
      setQuestions(quizResult.questions);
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
        onChange={(event) =>
          setSettings({
            ...settings,
            difficulty: event.target.value,
          })
        }
      >
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
        <option value="very hard">Very Hard</option>
      </select>
      <button onClick={handleGenerateQuiz}>Generate Quiz</button>
    </div>
  );
}
