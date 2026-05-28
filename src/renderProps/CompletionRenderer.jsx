function CompletionRenderer({
  habits,
  render
}) {
  const completed =
    habits.filter(
      (habit) => habit.completed
    ).length;

  return render(
    completed,
    habits.length
  );
}

export default CompletionRenderer;