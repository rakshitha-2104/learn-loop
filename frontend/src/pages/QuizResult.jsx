import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function QuizResult() {
  const { t } = useLanguage();
  const location = useLocation();

  const score = location.state?.score ?? 0;
  const correctCount = location.state?.correctCount ?? 0;
  const totalQuestions = location.state?.totalQuestions ?? 5;

  return (
    <div className="result-page">
      <div className="result-card">
        <h1>{t("quizCompleted")}</h1>

        <div className="score-circle">{score}%</div>

        <h2>{t("yourScore")}</h2>

        <p className="result-details">
          {correctCount} / {totalQuestions} {t("questions")}
        </p>

        <p>{t("greatJob")}</p>

        <Link to="/dashboard" className="dashboard-button">
          {t("backDashboard")}
        </Link>
      </div>
    </div>
  );
}

export default QuizResult;