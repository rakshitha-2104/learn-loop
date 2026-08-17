function ProgressCard({
  title,
  percentage
}) {

  return (
    <div className="progress-card">

      <h3>{title}</h3>

      <p>
        Mastery: {percentage}%
      </p>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`
          }}
        />

      </div>

    </div>
  );
}

export default ProgressCard;