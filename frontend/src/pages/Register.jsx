import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { registerUser } from "../services/authService";

function Register() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError(`${t("fullName")}, ${t("email")} and ${t("password")} are required`);
      return;
    }

    try {
      setIsLoading(true);

      await registerUser({
        full_name: name,
        email,
        password,
        preferred_language: language,
      });

      alert(`${t("register")} successful!`);
      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>{t("appName")}</h1>
        <p>{t("tagline")}</p>

        <h2>{t("register")}</h2>

        <form onSubmit={handleRegister}>
          <label>{t("fullName")}</label>

          <input
            type="text"
            placeholder={t("enterName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>{t("email")}</label>

          <input
            type="email"
            placeholder={t("enterEmail")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>{t("password")}</label>

          <input
            type="password"
            placeholder={t("enterPassword")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Creating..." : t("register")}
          </button>
        </form>

        <p>
          {t("haveAccount")}{" "}
          <Link to="/login">{t("login")}</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;