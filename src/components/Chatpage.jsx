// import { useSearchParams } from "react-router-dom";
// import Chat from "../components/chat";

// export default function ChatPage() {
//   const [params] = useSearchParams();
//   const username = params.get("username");
//   const customerId = params.get("customerId");

//   if (!username || !customerId) {
//     return <p style={{ textAlign: "center" }}>⚠️ Please login first!</p>;
//   }

//   return <Chat username={username} customerId={customerId} />;
// }



// import { useEffect, useState, useRef } from "react";
// import io from "socket.io-client";

// let socket;

// export default function Chat({ username, customerId }) {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//     socket = io("http://localhost:3004");

//     // Customer joins room with both ID and name
//     socket.emit("joinRoom", { customerId, name: username });

//     // Receive messages
//     socket.on("newMessage", (msg) => {
//       setMessages((prev) => [...prev, msg]);
//     });

//     return () => socket.disconnect();
//   }, [customerId, username]);

//   const sendMessage = () => {
//     if (input.trim()) {
//       socket.emit("customerMessage", { customerId, text: input });
//       setInput("");
//     }
//   };

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   return (
//     <div className="chat-wrapper">
//       <div className="chat-window">
//         <div className="chat-header">
//           <span>{username}</span> <span className="status">🟢 Online</span>
//         </div>
//         <div className="chat-messages">
//           {messages.map((msg, i) => (
//             <div
//               key={i}
//               className={`message ${
//                 msg.from === "customer" ? "my-message" : "other-message"
//               }`}
//             >
//               <b>{msg.from === "customer" ? "You" : "Admin"}:</b> {msg.text}
//             </div>
//           ))}
//           <div ref={messagesEndRef}></div>
//         </div>
//         <div className="chat-input">
//           <input
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Type a message..."
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//           />
//           <button onClick={sendMessage}>Send</button>
//         </div>
//       </div>
//     </div>
//   );
// }





