import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  // fetch todos
  const fetchTodos = async () => {
    const res = await api.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // add todo
  const addTodo = async () => {
    if (!title.trim()) return alert("Title required");
    await api.post("/todos", { title });
    setTitle("");
    fetchTodos();
  };

  // toggle status
  const toggleTodo = async (id) => {
    await api.put(`/todos/${id}`);
    fetchTodos();
  };

  // delete todo
  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    fetchTodos();
  };

  // logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h2>My Todos</h2>

      <button onClick={logout}>Logout</button>

      <br /><br />

      <input
        placeholder="New todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <hr />

      {todos.length === 0 && <p>No todos found</p>}

      {todos.map((t) => (
        <div key={t._id}>
          <span>
            {t.title} — <b>{t.status}</b>
          </span>

          <button onClick={() => toggleTodo(t._id)}>
            Toggle
          </button>

          <button onClick={() => deleteTodo(t._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
