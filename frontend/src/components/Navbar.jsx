import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/dashboard" className="logo">
        LearnAI
      </Link>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/subjects">Subjects</Link>
        <Link to="/progress">Progress</Link>
        <Link to="/chatbot">AI Tutor</Link>
      </div>

    </nav>
  );
}

export default Navbar;