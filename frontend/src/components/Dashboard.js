// frontend/src/components/Dashboard.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.withCredentials = true;

export default function Dashboard() {
  const [email, setEmail] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/session").then(res => {
      if (res.data.loggedIn) setEmail(res.data.email);
      else navigate("/login");
    });
  }, [navigate]);

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/api/logout");
    navigate("/login");
  };

  if (!email) return null;

  return (
    <div style={{ maxWidth: 480, margin: "40px auto" }}>
      <h2>Welcome, {email}</h2>
      <p>This is a protected dashboard.</p>
      <button onClick={handleLogout} style={{ padding: 10 }}>Logout</button>
    </div>
  );
}
