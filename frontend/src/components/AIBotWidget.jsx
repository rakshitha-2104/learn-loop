import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sendMessage } from "../services/chatService";

function AIBotWidget({ compact = false }) {
  const { t, language } = useLanguage();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    if (!message.trim() || isLoading) {
      return;
    }

    const userMessage = message.trim();
    setMessage("");

    setMessages((previous) => [
      ...previous,
      { type: "user", text: userMessage },
    ]);

    setIsLoading(true);
    setError("");

    try {
      const response = await sendMessage(userMessage, language);
      setMessages((previous) => [
        ...previous,
        { type: "bot", text: response.reply },
      ]);
    } catch (err) {
      setError(err.message);
      setMessages((previous) => [
        ...previous,
        {
          type: "bot",
          text: t("aiTemporary"),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className={compact ? "ai-widget compact" : "ai-widget"}>
      <div className="ai-widget-header">
        <span className="ai-widget-icon">🤖</span>
        <div>
          <h3>{t("aiTutor")}</h3>
          <p>{t("aiWelcome")}</p>
        </div>
      </div>

      <div className="ai-widget-messages">
        {messages.length === 0 && (
          <div className="bot-message">{t("aiWelcome")}</div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.type === "user" ? "user-message" : "bot-message"
            }
          >
            {msg.text}
          </div>
        ))}

        {isLoading && (
          <div className="bot-message typing-indicator">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </div>
        )}
      </div>

      {error && <p className="ai-widget-error">{error}</p>}

      <div className="ai-widget-input">
        <input
          type="text"
          placeholder={t("askAnything")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading}>
          {isLoading ? "..." : t("send")}
        </button>
      </div>
    </div>
  );
}

export default AIBotWidget;