import "./HabitCard.css";

function HabitCard({
  habit,
  toggleHabit,
  deleteHabit
}) {
  return (
    <div className="card">
      <span
        className={
          habit.completed
            ? "completed"
            : ""
        }
      >
        {habit.text}
      </span>

      <div className="buttons">
        <button
          onClick={() =>
            toggleHabit(habit.id)
          }
        >
          Toggle
        </button>

        <button
          className="delete"
          onClick={() =>
            deleteHabit(habit.id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default HabitCard;