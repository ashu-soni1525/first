// import { useState } from "react";
// import Chat from "../components/chat";
// export default function ChatPage() {
//   const [username, setUsername] = useState("");
//   const [customerId, setCustomerId] = useState("");
//   const [joined, setJoined] = useState(false);

//   const joinChat = () => {
//     if (!username) return;
//     setCustomerId("cust_" + Math.floor(Math.random() * 10000));
//     setJoined(true);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       {!joined ? (
//         <>
//           <input
//             placeholder="Your Name"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//           <button onClick={joinChat}>Join Chat</button>
//         </>
//       ) : (
//         <Chat username={username} customerId={customerId} />
//       )}
//     </div>
//   );
// }



//new

import React, { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Chat from "../components/chat";
import { AuthContext } from "../context/AuthContext";

function genIdFromEmail(email) {
  if (!email) return `cust_${Math.floor(Math.random() * 1000000)}`;
  // small deterministic hash
  let h = 0;
  for (let i = 0; i < email.length; i++) h = (h << 5) - h + email.charCodeAt(i);
  h = Math.abs(h);
  return "cust_" + h;
}

export default function ChatPage() {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  // If user is not logged in, redirect to login (PrivateRoute optional)
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // Derive username & customerId (priority: location.state -> AuthContext user -> generated)
  const username =
    location.state?.username || user?.name || user?.email || "Guest";
  const customerId =
    location.state?.customerId || user?._id || genIdFromEmail(user?.email);

  if (!user) return null; // or a loader

  // Immediately render Chat with derived props — no join prompt
  return <Chat username={username} customerId={customerId} />;
}
