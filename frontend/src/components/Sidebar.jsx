import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2>LearnAI</h2>

      <Link to="/dashboard">
        🏠 Dashboard
      </Link>

      <Link to="/subjects">
        📚 Subjects
      </Link>

      <Link to="/quiz">
        📝 Quiz
      </Link>

      <Link to="/progress">
        📊 Progress
      </Link>

      <Link to="/chatbot">
        🤖 AI Tutor
      </Link>

      <Link to="/profile">
        👤 Profile
      </Link>

      <Link to="/login">
        🚪 Logout
      </Link>

    </aside>
  );
}

export default Sidebar;