// frontend/src/components/Login.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.withCredentials = true;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setMsg("");
    try {
      await axios.post("http://localhost:5000/api/login", { email, password });
      navigate("/dashboard");
    } catch (err) {
      setMsg(err?.response?.data?.error || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: "40px auto" }}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
      <button onClick={handleLogin} style={{ width: "100%", padding: 10 }}>Login</button>
      {msg && <p>{msg}</p>}
    </div>
  );
}
