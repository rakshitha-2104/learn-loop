import { Link } from "react-router-dom";

function SubjectCard({
  name,
  icon,
  progress
}) {

  return (
    <div className="subject-card">

      <div className="subject-icon">
        {icon}
      </div>

      <h2>{name}</h2>

      <p>
        Progress: {progress}%
      </p>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: `${progress}%`
          }}
        />

      </div>

      <Link to="/quiz">
        <button>
          Start Quiz
        </button>
      </Link>

    </div>
  );
}

export default SubjectCard;