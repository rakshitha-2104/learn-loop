import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

const subjectToQuizId = {
  mathematics: 1,
  science: 2,
  english: 3,
  computerScience: 4,
  socialScience: 5,
};

function Quiz() {
  const { t, language } = useLanguage();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const subjectKey =
    searchParams.get("subject") || "computerScience";

  const subjectId = searchParams.get("subjectId");

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const quizId = subjectToQuizId[subjectKey] || 4;

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await apiRequest(
          `/quizzes/${quizId}/questions?language=${language}`
        );

        setQuestions(data.questions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadQuestions();
  }, [quizId, language]);

  const handleSelectAnswer = (optionIndex) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = async () => {
    const unanswered = questions.some(
      (_, index) => answers[index] === undefined
    );

    if (unanswered) {
      alert(t("selectAnswer"));
      return;
    }

    if (!subjectId) {
      setError("Please start the quiz from the Subjects page.");
      return;
    }

    try {
      setIsSaving(true);
      setError("");

      const result = await apiRequest(`/quizzes/${quizId}/submit`, {
        method: "POST",
        body: JSON.stringify({
          answers,
          language,
        }),
      });

      const lessons = await apiRequest(
        `/subjects/${subjectId}/lessons`
      );

      if (lessons.length === 0) {
        throw new Error("No lesson is available for this subject.");
      }

      await apiRequest("/progress", {
        method: "POST",
        body: JSON.stringify({
          lesson_id: lessons[0].id,
          completed: true,
          score: result.score,
        }),
      });

      navigate("/quiz-result", {
        state: {
          score: result.score,
          subject: subjectKey,
          correctCount: result.correctCount,
          totalQuestions: result.totalQuestions,
        },
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="quiz-page">
        <div className="quiz-card">
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="quiz-page">
        <div className="quiz-card">
          <p style={{ color: "red" }}>{error}</p>
        </div>
      </div>
    );
  }

  const currentQuiz = questions[currentQuestion];

  return (
    <div className="quiz-page">
      <div className="quiz-card">
        <div className="quiz-header">
          <span>
            {t("question")} {currentQuestion + 1} / {questions.length}
          </span>

          <span>{t(subjectKey)}</span>
        </div>

        <h1>{currentQuiz?.question}</h1>

        <div className="quiz-options">
          {currentQuiz?.options.map((option, index) => (
            <label
              key={index}
              className={
                answers[currentQuestion] === index
                  ? "quiz-option selected"
                  : "quiz-option"
              }
            >
              <input
                type="radio"
                name="answer"
                checked={answers[currentQuestion] === index}
                onChange={() => handleSelectAnswer(index)}
              />

              <span>{option}</span>
            </label>
          ))}
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="quiz-navigation">
          <button
            onClick={handlePrevious}
            className="nav-button"
            disabled={currentQuestion === 0}
          >
            ← {t("previous")}
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button onClick={handleNext} className="nav-button">
              {t("nextQuestion")} →
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="finish-button"
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : t("finishQuiz")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;