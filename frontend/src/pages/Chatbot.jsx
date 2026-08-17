import { useLanguage } from "../context/LanguageContext";
import AIBotWidget from "../components/AIBotWidget";

function Chatbot() {
  const { t } = useLanguage();

  return (
    <div className="chatbot-page">
      <div className="chatbot-card">
        <div className="chatbot-header">
          <h1>🤖 {t("aiTutor")}</h1>
          <p>{t("aiWelcome")}</p>
        </div>

        <AIBotWidget />
      </div>
    </div>
  );
}

export default Chatbot;