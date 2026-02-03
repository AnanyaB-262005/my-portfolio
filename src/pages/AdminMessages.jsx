import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

import { useNavigate } from "react-router-dom";


export default function AdminMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setMessages(data);
  };
  const navigate = useNavigate();

const handleLogout = async () => {
  await supabase.auth.signOut();
  navigate("/admin-login");
};


  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/admin-login";
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>📩 Contact Messages</h1>
      <button onClick={logout}>Logout</button>

      {messages.map((msg) => (
        <div key={msg.id} style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #333",
          borderRadius: "10px"
        }}>
          <h3>{msg.first_name} {msg.last_name}</h3>
          <p><b>Email:</b> {msg.email}</p>
          <p><b>Phone:</b> {msg.phone}</p>
          <p>{msg.message}</p>
          <small>{new Date(msg.created_at).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
