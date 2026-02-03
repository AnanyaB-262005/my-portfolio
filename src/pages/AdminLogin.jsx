import { useState } from "react";
import { supabase } from "../services/supabaseClient";
import { ADMIN_EMAIL } from "../config/admin";

import { useNavigate } from "react-router-dom";
import "./adminLogin.css";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  // 🔒 Email restriction
  if (email !== ADMIN_EMAIL) {
    setError("Unauthorized access");
    return;
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    setError("Invalid credentials");
  } else {
    navigate("/admin");
  }
};


  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleLogin}>
        <h2>Admin Access</h2>
        <p>Secure dashboard login</p>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <span className="error-text">{error}</span>}

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}
