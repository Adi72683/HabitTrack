import { useState, useCallback } from "react";
import "./App.css";

import HabitForm from "./components/HabitForm/HabitForm";
import HabitList from "./components/HabitList/HabitList";
import Progress from "./components/Progress/Progress";
import FilterBar from "./components/FilterBar/FilterBar";

import CompletionRenderer from "./renderProps/CompletionRenderer";
import withAuth from "./hoc/withAuth";
import useHabitStats from "./hooks/useHabitStats";

function App() {
  const [habits, setHabits] = useState([]);
  const [filter, setFilter] = useState("all");

  const addHabit = useCallback((text) => {
    if (!text.trim()) return;

    const newHabit = {
      id: Date.now(),
      text,
      completed: false,
    };

    setHabits((prev) => [
      ...prev,
      newHabit,
    ]);
  }, []);

  const deleteHabit = useCallback((id) => {
    setHabits((prev) =>
      prev.filter(
        (habit) => habit.id !== id
      )
    );
  }, []);

  const toggleHabit = useCallback((id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completed: !habit.completed,
            }
          : habit
      )
    );
  }, []);

  // Custom Hook
  const stats = useHabitStats(habits);

  // Filter Logic
  const filteredHabits = habits.filter(
    (habit) => {
      if (filter === "completed")
        return habit.completed;

      if (filter === "pending")
        return !habit.completed;

      return true;
    }
  );

 return (
  <div className="app">
    <h1>Habit Tracker</h1>

    <Progress
        completed={stats.completed}
        total={stats.total}
      />


    <CompletionRenderer
      habits={habits}
      render={(completed, total) => (
        <h3>
          Completed: {completed}/{total}
        </h3>
      )}
    />

    <HabitForm
      addHabit={addHabit}
    />

    <FilterBar
      filter={filter}
      setFilter={setFilter}
    />

    <HabitList
      habits={filteredHabits}
      deleteHabit={deleteHabit}
      toggleHabit={toggleHabit}
    />
  </div>
);}

export default withAuth(App);