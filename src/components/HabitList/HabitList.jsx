import HabitCard from "../HabitCard/HabitCard";
import "./HabitList.css";

function HabitList({
  habits,
  toggleHabit,
  deleteHabit
}) {
  if (habits.length === 0) {
    return (
      <p className="empty-text">
        No habits found
      </p>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      ))}
    </div>
  );
}

export default HabitList;