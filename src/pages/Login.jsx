// Om fel inloggningsuppgifter anges, visa felmeddelandet som fås av APIet
// ”Invalid credentials”. Ni får tydliggöra det på klienten om ni vill.
// ○ Vid lyckad inlogg, skall man spara token tillsammans med annan info,
// såsom id, user & avatar i state och/eller session-/localStorage.
// • Ni behöver decoda token, se decode-jwt eller snippet
// ○ Man ska kunna ladda om sidan och fortfarande vara inloggad.
// ○ Visa användarnamn och avatar någonstans på sidan när man är
// inloggad. Notis: Avatar är i databasen en varchar(255) som kan
// representera en sträng, en URL till en bild exempelvis
// https://i.pravatar.cc/200
// ○ Fixa en CSP policy på klienten som tillåter en eller flera domäner ni vitlistar för
// bilder – utifrån den avatar URL ni valt förslagsvis (testa så allt fungerar):
// <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src
// 'self' https://i.pravatar.cc https://freeimage.host;">
// ○ Redirecta till Chat.jsx vid lyckad inloggning

import { useState, useContext } from "react";
import { loginUser } from "../services/apiClient";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await loginUser(username, password);
    if (data.error) {
      setError(data.message || "Felaktiga inloggningsuppgifter");
    } else {
      login(data.token);
      navigate("/chat");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Användarnamn" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Lösenord" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Logga in</button>
      {error && <p>{error}</p>}
    </form>
  );
}
