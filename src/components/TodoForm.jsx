import { useState } from "react";

function TodoForm({ addTodo }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTodo(task);
    setTask("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2>Add a new task</h2>

      <div className="form-control">
        <input
          type="text"
          placeholder="Enter a task here..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button>Add</button>
      </div>
    </form>
  );
}

export default TodoForm;
