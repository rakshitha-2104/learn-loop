import { Link } from "react-router-dom";

function QuizCard({
  title,
  subject,
  difficulty,
  questions
}) {

  return (
    <div className="quiz-card-small">

      <h2>{title}</h2>

      <p>
        Subject: {subject}
      </p>

      <p>
        Difficulty: {difficulty}
      </p>

      <p>
        Questions: {questions}
      </p>

      <Link to="/quiz">
        <button>
          Start Quiz
        </button>
      </Link>

    </div>
  );
}

export default QuizCard;