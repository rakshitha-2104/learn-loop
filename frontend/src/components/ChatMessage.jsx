function ChatMessage({
  sender,
  message
}) {

  return (
    <div
      className={
        sender === "user"
          ? "message user-message"
          : "message bot-message"
      }
    >
      {message}
    </div>
  );
}

export default ChatMessage;