import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

const subjectKeys = {
  Mathematics: "mathematics",
  Science: "science",
  English: "english",
  "Computer Science": "computerScience",
};

function Progress() {
  const { t } = useLanguage();

  const [subjects, setSubjects] = useState([]);
  const [progress, setProgress] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const [subjectData, progressData] = await Promise.all([
          apiRequest("/subjects"),
          apiRequest("/progress"),
        ]);

        setSubjects(subjectData);
        setProgress(progressData);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadProgress();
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

  const overallProgress =
    progress.length > 0
      ? Math.round(
          progress.reduce(
            (total, item) => total + (item.score || 0),
            0
          ) / progress.length
        )
      : 0;

  if (isLoading) {
    return <p>Loading progress...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div className="progress-page">
      <h1>{t("myProgress")}</h1>

      <div className="overall-progress">
        <h2>{t("overallProgress")}</h2>

        <div className="large-progress-bar">
          <div
            className="large-progress-fill"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <h3>{overallProgress}%</h3>
      </div>

      <div className="progress-list">
        {subjects.map((subject) => {
          const subjectProgress = getSubjectProgress(subject.name);
          const translationKey = subjectKeys[subject.name] || subject.name;

          return (
            <div className="progress-item" key={subject.id}>
              <div className="progress-title">
                <span>{t(translationKey)}</span>
                <span>{subjectProgress}%</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${subjectProgress}%` }}
                />
              </div>

              <p>
                {t("mastery")}: {subjectProgress}%
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Progress;