// Visa alla meddelanden.
// ○ Alla meddelanden som tillhör den inloggade personen, skall visas på höger sida
// ○ Alla andra meddelanden skall visas på vänster sida
// • OBS: Du behöver alltså inte kunna chatta med en annan riktig
// användare, den ”andra” kan du fejka – se här
// ○ Man skall kunna skapa nya meddelanden
// Ni ska sanitera innehållet på något sätt
// ○ Man skall kunna radera befintliga meddelanden

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getMessages, createMessage, deleteMessage } from "../services/apiClient";

export default function Chat() {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (user) {
      loadMessages();
    }
  }, [user]);

  const loadMessages = async () => {
    const data = await getMessages(localStorage.getItem("auth_token"));
    setMessages(data);
  };

  const handleSend = async () => {
    if (!text.trim()) return;
    await createMessage(localStorage.getItem("auth_token"), text);
    setText("");
    loadMessages();
  };

  const handleDelete = async (id) => {
    await deleteMessage(localStorage.getItem("auth_token"), id);
    loadMessages();
  };

  return (
    <div className="chat-container">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={msg.userId === user.id ? "message own" : "message"}
        >
          <p>{msg.text}</p>
          {msg.userId === user.id && (
            <button onClick={() => handleDelete(msg.id)}>X</button>
          )}
        </div>
      ))}
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Skriv ett meddelande" />
      <button onClick={handleSend}>Skicka</button>
    </div>
  );
}
