import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function LanguageSelection() {
  const navigate = useNavigate();

  const {
    language,
    changeLanguage,
    t,
  } = useLanguage();

  const languages = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" },
    { code: "te", name: "తెలుగు", flag: "🇮🇳" },
    { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
    { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
    { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
  ];

  return (
    <div className="language-container">

      <div className="language-card">

        <h1>{t("chooseLanguage")}</h1>

        <p>{t("languageDescription")}</p>

        <div className="language-grid">

          {languages.map((item) => (
            <button
              key={item.code}
              className={
                language === item.code
                  ? "language-button selected"
                  : "language-button"
              }
              onClick={() => changeLanguage(item.code)}
            >
              {item.flag} {item.name}
            </button>
          ))}

        </div>

        <button
          className="continue-button"
          onClick={() => navigate("/dashboard")}
        >
          {t("continue")} →
        </button>

      </div>

    </div>
  );
}

export default LanguageSelection;