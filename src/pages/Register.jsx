// // Register.jsx: ○ Man behöver registrera sig först. ○ Username måste vara unikt. Om man anger ett username som redan finns, då skall
// man visa felmeddelandet som fås av APIet ”Username or email already exists”
// 
// ○ Har man lyckats registrera användare så ska användaren få feedback om detta
// på något sätt samt automatiskt redirectas till Login.jsx

import { useState } from "react";
import { registerUser } from "../services/apiClient";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await registerUser(username, email, password);
    if (data.error) {
      setError(data.message || "Ett fel uppstod");
    } else {
      alert("Registrering lyckades!");
      navigate("/login");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Användarnamn" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="E-post" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Lösenord" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Registrera</button>
      {error && <p>{error}</p>}
    </form>
  );
}
