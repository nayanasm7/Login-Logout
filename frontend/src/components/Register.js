// frontend/src/components/Register.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.withCredentials = true;

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    setMsg("");
    try {
      await axios.post("http://localhost:5000/api/register", { email, password });
      setMsg("Registered! Redirecting to login…");
      setTimeout(() => navigate("/login"), 700);
    } catch (err) {
      setMsg(err?.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: "40px auto" }}>
      <h2>Register</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
      <button onClick={handleRegister} style={{ width: "100%", padding: 10 }}>Sign Up</button>
      {msg && <p>{msg}</p>}
    </div>
  );
}
