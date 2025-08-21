import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "./Login.css"; 

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", { username, password });
      setUser(res.data.user);
      navigate("/upload");
    } catch (err) {
      alert("Invalid username or password");
    }
  };

  const handleRegister = async () => {
    try {
      await api.post("/register", { username, password });
      alert("User registered! You can now login.");
    } catch (err) {
      alert("Error registering user");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login / Register</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />
          <div className="button-group">
            <button type="submit" className="btn login-btn">Login</button>
            <button type="button" onClick={handleRegister} className="btn register-btn">Register</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
