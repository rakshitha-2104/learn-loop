import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";

function Login() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(`${t("email")} and ${t("password")} are required`);
      return;
    }

    try {
      setIsLoading(true);

      const data = await loginUser({ email, password });

      localStorage.setItem("token", data.token);

      login({
        ...data.user,
        name: data.user.full_name,
      });

      navigate("/language");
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

        <h2>{t("login")}</h2>

        <form onSubmit={handleLogin}>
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
            {isLoading ? "Logging in..." : t("login")}
          </button>
        </form>

        <p>
          {t("noAccount")}{" "}
          <Link to="/register">{t("register")}</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;