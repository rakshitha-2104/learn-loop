import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";
import AIBotWidget from "../components/AIBotWidget";

const subjectKeys = {
  Mathematics: "mathematics",
  Science: "science",
  English: "english",
  "Computer Science": "computerScience",
};

const subjectIcons = {
  Mathematics: "📐",
  Science: "🔬",
  English: "📖",
  "Computer Science": "💻",
};

function Subjects() {
  const { t } = useLanguage();

  const [subjects, setSubjects] = useState([]);
  const [progress, setProgress] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const subjectData = await apiRequest("/subjects");
        setSubjects(subjectData);

        try {
          const progressData = await apiRequest("/progress");
          setProgress(progressData);
        } catch {
          setProgress([]);
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadSubjects();
  }, []);

  const getSubjectProgress = (subjectName) => {
    const subjectProgress = progress.filter(
      (item) => item.subject === subjectName
    );

    if (subjectProgress.length === 0) {
      return 0;
    }

    const totalScore = subjectProgress.reduce(
      (total, item) => total + (item.score || 0),
      0
    );

    return Math.round(totalScore / subjectProgress.length);
  };

  if (isLoading) {
    return <p>Loading subjects...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div className="subjects-page">
      <h1>{t("subjects")}</h1>

      <p>{t("exploreSubjects")}</p>

      <div className="subjects-grid">
        {subjects.map((subject) => {
          const translationKey = subjectKeys[subject.name] || subject.name;
          const subjectProgress = getSubjectProgress(subject.name);

          return (
            <div className="subject-card" key={subject.id}>
              <div className="subject-icon">
                {subjectIcons[subject.name] || "📚"}
              </div>

              <h2>{t(translationKey)}</h2>

              <p>
                {t("mastery")}: {subjectProgress}%
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${subjectProgress}%` }}
                />
              </div>

              <Link
                to={`/quiz?subject=${translationKey}&subjectId=${subject.id}`}
                className="start-button"
              >
                {t("startQuiz")}
              </Link>
            </div>
          );
        })}
      </div>

      <div className="dashboard-ai-section">
        <h2 className="dashboard-ai-title">
          🤖 {t("aiTutor")}
        </h2>
        <AIBotWidget compact />
      </div>
    </div>
  );
}

export default Subjects;