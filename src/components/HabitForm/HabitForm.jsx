import { useState } from "react";
import "./HabitForm.css";

function HabitForm({ addHabit, inputRef }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addHabit(text);
    setText("");
  };

  return (
    <form
  className="habit-form"
  onSubmit={handleSubmit}
>
  <input
    ref={inputRef}
    value={text}
    onChange={(e) =>
      setText(e.target.value)
    }
    placeholder="Enter habit"
  />

  <button type="submit">
    Add Habit
  </button>
</form>
  );
}

export default HabitForm;