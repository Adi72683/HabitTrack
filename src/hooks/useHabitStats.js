function useHabitStats(habits) {
  const completed =
    habits.filter(
      (habit) => habit.completed
    ).length;

  return {
    completed,
    total: habits.length,
  };
}

export default useHabitStats;