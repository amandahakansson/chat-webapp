const API_URL = import.meta.env.VITE_API_URL;

export const registerUser = async (username, email, password) => {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  return res.json();
};

export const loginUser = async (username, password) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const getMessages = async (token) => {
  const res = await fetch(`${API_URL}/messages?limit=${import.meta.env.VITE_MESSAGES_LIMIT}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};

export const createMessage = async (token, text) => {
  const res = await fetch(`${API_URL}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ text }),
  });
  return res.json();
};

export const deleteMessage = async (token, id) => {
  const res = await fetch(`${API_URL}/messages/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};
