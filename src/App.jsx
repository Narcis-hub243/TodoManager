import { useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";
import "./style/style.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <Header search={search} setSearch={setSearch} />
      <TodoForm addTodo={addTodo} />
      <TodoList todos={filteredTodos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
