import React from "react";

function TodoList({ todos, deleteTodo }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div className="todo-item" key={todo.id}>
          <span>{todo.text}</span>
          <button onClick={() => deleteTodo(todo.id)}>🗑</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
