import { useEffect, useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";
import { AuthContext } from "../context/AuthContext";

const SERVER_URL = "http://localhost:3004"; // change if your server URL differs

export default function Chat({ username: propUsername, customerId: propCustomerId }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const username = propUsername || user?.name  || "Guest";
  const customerId = propCustomerId || user?._id || `cust_${Math.floor(Math.random() * 1000000)}`;

  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!customerId) {
      navigate("/login");
      return;
    }

    (async () => {
      try {
        const res = await fetch(`${SERVER_URL}/api/messages/${customerId}`);
        if (res.ok) {
          const data = await res.json();
          setMessages(data || []);
        }
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    })();

    socketRef.current = io(SERVER_URL, { transports: ["websocket", "polling"] });

    socketRef.current.on("connect", () => {
      socketRef.current.emit("joinRoom", { customerId, name: username });
    });

    socketRef.current.on("newMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [customerId, username, navigate]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const payload = { customerId, text };
    socketRef.current?.emit("customerMessage", payload);
    setInput("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      className="chat-container"
      style={{
        background: "#fff",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        display: "flex",
        width: "850px",
        height: "550px",
        overflow: "hidden", // Prevents the entire container from scrolling
        margin: "40px auto",
        position: "relative" // Ensures proper positioning
      }}
    >
      {/* Sidebar */}
      <div
        className="chat-sidebar"
        style={{
          width: "220px",
          background: "#fff",
          borderRight: "1px solid #eee",
          padding: "20px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          flexShrink: 0 // Prevents sidebar from shrinking
        }}
      >
        <img
          src="https://via.placeholder.com/70"
          alt="Admin"
          style={{ 
            width: "70px", 
            height: "70px", 
            borderRadius: "50%", 
            marginBottom: "10px",
            objectFit: "cover"
          }}
        />
        <h5 style={{ margin: "0 0 5px 0", fontWeight: 600, fontSize: "16px" }}>Admin</h5>
        <small style={{ color: "green", fontWeight: 500 }}>Online</small>
      </div>

      {/* Chat Box */}
      <div
        className="chat-box"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#fff",
          height: "100%", // Ensures full height
          minHeight: 0 // Allows flex items to shrink below content size
        }}
      >
        {/* Messages Container - This is the ONLY scrollable area */}
        <div
          className="messages"
          style={{
            flex: 1,
            overflowY: "auto", // Only this container scrolls
            overflowX: "hidden",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            minHeight: 0, // Allows this to shrink and become scrollable
            maxHeight: "100%" // Prevents overflow beyond container
          }}
        >
          {messages.length === 0 && (
            <div 
              style={{
                textAlign: "center",
                color: "#999",
                fontStyle: "italic",
                marginTop: "20px"
              }}
            >
              No messages yet — start the conversation.
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message ${msg.from === "customer" ? "user" : "admin"}`}
              style={{
                maxWidth: "75%",
                padding: "12px 16px",
                borderRadius: "18px",
                lineHeight: 1.4,
                alignSelf: msg.from === "customer" ? "flex-end" : "flex-start",
                background: msg.from === "customer" ? "#0d6efd" : "#f1f1f1",
                color: msg.from === "customer" ? "#fff" : "#333",
                wordWrap: "break-word",
                fontSize: "14px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
              }}
            >
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef}></div>
        </div>

        {/* Input Container - Fixed at bottom */}
        <div
          className="chat-input"
          style={{
            display: "flex",
            gap: "10px",
            borderTop: "1px solid #eee",
            padding: "15px",
            background: "#fff",
            alignItems: "center",
            flexShrink: 0 // Prevents input area from shrinking
          }}
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            style={{
              flex: 1,
              borderRadius: "25px",
              border: "1px solid #ddd",
              padding: "12px 18px",
              outline: "none",
              fontSize: "14px",
              transition: "border-color 0.2s",
              backgroundColor: "#fafafa"
            }}
            onFocus={(e) => e.target.style.borderColor = "#0d6efd"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            style={{
              background: input.trim() ? "#0d6efd" : "#ccc",
              border: "none",
              borderRadius: "50%",
              width: "45px",
              height: "45px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "16px",
              cursor: input.trim() ? "pointer" : "not-allowed",
              transition: "all 0.2s",
              flexShrink: 0
            }}
            onMouseEnter={(e) => {
              if (input.trim()) {
                e.target.style.background = "#0056b3";
                e.target.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              if (input.trim()) {
                e.target.style.background = "#0d6efd";
                e.target.style.transform = "scale(1)";
              }
            }}
          >
            <i className="bi bi-send-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
