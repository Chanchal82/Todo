import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Register = () => {
  const [email, setEmail] = useState(""); // empty by default
  const [password, setPassword] = useState(""); // empty by default
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!email.trim() || !password.trim()) return alert("Email and password required");
    try {
      await api.post("/auth/register", { email, password });
      alert("Registered successfully");
      navigate("/login"); // redirect to login
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input
        placeholder="Enter Email"
        value={email}  // bind value
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Enter Password"
        type="password"
        value={password} // bind value
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
