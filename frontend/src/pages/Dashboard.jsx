import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import AIBotWidget from "../components/AIBotWidget";

function Dashboard() {
  const { t } = useLanguage();

  return (
    <div className="dashboard">
      <header className="topbar">
        <h2>{t("appName")}</h2>
        <span>🌍</span>
      </header>

      <main className="dashboard-content">
        <section className="welcome">
          <h1>{t("welcome")}</h1>
          <p>{t("continueLearning")}</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>12</h3>
            <p>{t("quizzesCompleted")}</p>
          </div>

          <div className="stat-card">
            <h3>78%</h3>
            <p>{t("overallProgress")}</p>
          </div>

          <div className="stat-card">
            <h3>85%</h3>
            <p>{t("computerScience")}</p>
          </div>

          <div className="stat-card">
            <h3>72%</h3>
            <p>{t("socialScience")}</p>
          </div>
        </section>

        <section className="dashboard-grid">
          <Link to="/subjects" className="dashboard-card">
            📚
            <h3>{t("subjects")}</h3>
            <p>{t("exploreSubjects")}</p>
          </Link>

          <Link to="/quiz" className="dashboard-card">
            📝
            <h3>{t("quiz")}</h3>
            <p>{t("testKnowledge")}</p>
          </Link>

          <Link to="/progress" className="dashboard-card">
            📊
            <h3>{t("progress")}</h3>
            <p>{t("trackLearning")}</p>
          </Link>

          <Link to="/chatbot" className="dashboard-card">
            🤖
            <h3>{t("aiTutor")}</h3>
            <p>{t("askAITutor")}</p>
          </Link>
        </section>

        <section className="dashboard-ai-section">
          <h2 className="dashboard-ai-title">
            🤖 {t("aiTutor")}
          </h2>
          <AIBotWidget compact />
        </section>
      </main>
    </div>
  );
}

export default Dashboard;