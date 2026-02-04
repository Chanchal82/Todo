import { useEffect, useState } from "react";
import api from "../api/axios";

const Todos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch {
      alert("Unauthorized or server error");
    }
  };

  return (
    <div>
      <h2>My Todos</h2>
      {todos.length === 0 && <p>No todos found</p>}
      {todos.map(todo => (
        <div key={todo._id}>
          <p>{todo.title} - {todo.status}</p>
        </div>
      ))}
    </div>
  );
};

export default Todos;
