import "./Progress.css";

function Progress({
  completed,
  total
}) {
  const percentage =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <h3 className="progress">
      Progress: {percentage}%
    </h3>
  );
}

export default Progress;