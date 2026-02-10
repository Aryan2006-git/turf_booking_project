// import React, { useEffect, useState } from "react";
// import { io } from "socket.io-client";
// import { jwtDecode } from "jwt-decode";

// const socket = io("http://127.0.0.1:5000");

// const Chat = () => {
//   const [message, setMessage] = useState("");
//   const [chat, setChat] = useState([]);
//   const [username, setUsername] = useState("");

//   // Extract username from token
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       try {
//         const decoded = jwtDecode(token);
//         setUsername(decoded.name || decoded.username || decoded.email);
//       } catch (err) {
//         console.error("Invalid token", err);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     socket.on("chat message", (msg) => {
//       setChat((prev) => [...prev, msg]);
//     });

//     return () => socket.off("chat message");
//   }, []);

//   const sendMessage = (e) => {
//     e.preventDefault();
//     if (message.trim()) {
//       const msgData = { sender: username, text: message };
//       socket.emit("chat message", msgData); // ✅ Only emit, let listener add to chat
//       setMessage("");
//     }
//   };

//   return (
//     <div style={styles.chatContainer}>
//       <h3 style={{ textAlign: "center" }}>Chat</h3>
//       <div style={styles.chatBox}>
//         {chat.map((msg, idx) => {
//           const isCurrentUser = msg.sender === username;
//           return (
//             <div
//               key={idx}
//               style={{
//                 ...styles.messageWrapper,
//                 justifyContent: isCurrentUser ? "flex-end" : "flex-start",
//               }}
//             >
//               <div
//                 style={{
//                   ...styles.messageBubble,
//                   backgroundColor: isCurrentUser ? "#d2f8d2" : "#f0f0f0",
//                   alignItems: isCurrentUser ? "flex-end" : "flex-start",
//                 }}
//               >
//                 <div
//                   style={{
//                     ...styles.sender,
//                     textAlign: isCurrentUser ? "right" : "left",
//                   }}
//                 >
//                   {msg.sender}
//                 </div>
//                 <div>{msg.text}</div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//       <form onSubmit={sendMessage} style={styles.inputForm}>
//         <input
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Type a message"
//           style={styles.input}
//         />
//         <button type="submit" style={styles.sendBtn}>Send</button>
//       </form>
//     </div>
//   );
// };

// const styles = {
//   chatContainer: {
//     border: "1px solid #ccc",
//     padding: "10px",
//     width: "300px",
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//   },
//   chatBox: {
//     height: "250px",
//     overflowY: "scroll",
//     display: "flex",
//     flexDirection: "column",
//     gap: "8px",
//     padding: "4px",
//     marginBottom: "10px",
//   },
//   messageWrapper: {
//     display: "flex",
//   },
//   messageBubble: {
//     maxWidth: "70%",
//     padding: "10px",
//     borderRadius: "10px",
//     backgroundColor: "#eee",
//     display: "flex",
//     flexDirection: "column",
//   },
//   sender: {
//     fontSize: "12px",
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: "4px",
//   },
//   inputForm: {
//     display: "flex",
//   },
//   input: {
//     flex: 1,
//     padding: "6px 8px",
//     borderRadius: "4px",
//     border: "1px solid #ccc",
//   },
//   sendBtn: {
//     padding: "6px 12px",
//     marginLeft: "4px",
//     border: "none",
//     borderRadius: "4px",
//     backgroundColor: "#4caf50",
//     color: "#fff",
//     cursor: "pointer",
//   },
// };

// export default Chat;
// import React, { useEffect, useState, useRef } from "react";
// import { io } from "socket.io-client";
// import { jwtDecode } from "jwt-decode";

// const socket = io("http://127.0.0.1:5000");

// const Chat = () => {
//   const [message, setMessage] = useState("");
//   const [chat, setChat] = useState([]);
//   const [username, setUsername] = useState("");
//   const chatBoxRef = useRef(null);

//   // Extract username from token
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       try {
//         const decoded = jwtDecode(token);
//         console.log("Decoded token:", decoded); // Debug token structure
//         const user = decoded.username || decoded.email || decoded.sub || "Anonymous";
//         setUsername(user);
//         console.log("Set username:", user); // Debug username
//       } catch (err) {
//         console.error("Token decoding failed:", err);
//         setUsername("Anonymous");
//       }
//     } else {
//       console.warn("No token found in localStorage");
//       setUsername("Anonymous");
//     }
//   }, []);

//   // Socket listener for incoming messages
// useEffect(() => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     try {
//       const decoded = jwtDecode(token);
//       console.log("Decoded JWT:", decoded); // 🔍 Check the structure
//       setUsername(decoded.name || decoded.username || decoded.email);
//     } catch (err) {
//       console.error("Invalid token", err);
//     }
//   }
// }, []);


//   // Scroll to bottom when new messages are added
//   useEffect(() => {
//     if (chatBoxRef.current) {
//       chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
//     }
//   }, [chat]);

// const sendMessage = (e) => {
//   e.preventDefault();
//   if (message.trim()) {
//     const msgData = {
//       sender: username || "Unknown", // Ensure this is set
//       text: message,
//     };
//     socket.emit("chat message", msgData);
//     setMessage("");
//   }
// };


//   return (
//     <div style={styles.chatContainer}>
//       <h3 style={{ textAlign: "center" }}>Chat</h3>
//       <div style={styles.chatBox} ref={chatBoxRef}>
// {chat.map((msg, idx) => {
//   const isCurrentUser = msg.sender === username;

//   return (
//     <div
//       key={idx}
//       style={{
//         ...styles.messageWrapper,
//         justifyContent: isCurrentUser ? "flex-end" : "flex-start",
//       }}
//     >
//       <div
//         style={{
//           ...styles.messageBubble,
//           backgroundColor: isCurrentUser ? "#d2f8d2" : "#f0f0f0",
//         }}
//       >
//         <div style={{ ...styles.sender, textAlign: isCurrentUser ? "right" : "left" }}>
//           {msg.sender || "Anonymous"}
//         </div>
//         <div>{msg.text}</div>
//       </div>
//     </div>
//   );
// })}

//       </div>
//       <form onSubmit={sendMessage} style={styles.inputForm}>
//         <input
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Type a message"
//           style={styles.input}
//         />
//         <button type="submit" style={styles.sendBtn}>Send</button>
//       </form>
//     </div>
//   );
// };

// const styles = {
//   chatContainer: {
//     border: "1px solid #ccc",
//     padding: "10px",
//     width: "300px",
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//   },
//   chatBox: {
//     height: "250px",
//     overflowY: "scroll",
//     display: "flex",
//     flexDirection: "column",
//     gap: "8px",
//     padding: "4px",
//     marginBottom: "10px",
//   },
//   messageWrapper: {
//     display: "flex",
//     flexDirection: "row",
//   },
//   messageBubble: {
//     maxWidth: "70%",
//     padding: "10px",
//     borderRadius: "10px",
//     display: "flex",
//     flexDirection: "column",
//   },
//   sender: {
//     fontSize: "12px",
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: "4px",
//   },
//   inputForm: {
//     display: "flex",
//   },
//   input: {
//     flex: 1,
//     padding: "6px 8px",
//     borderRadius: "4px",
//     border: "1px solid #ccc",
//   },
//   sendBtn: {
//     padding: "6px 12px",
//     marginLeft: "4px",
//     border: "none",
//     borderRadius: "4px",
//     backgroundColor: "#4caf50",
//     color: "#fff",
//     cursor: "pointer",
//   },
// };

// export default Chat;
import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { jwtDecode } from "jwt-decode";

const socket = io("http://127.0.0.1:5000");

const Chat = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [username, setUsername] = useState("");
  const chatBoxRef = useRef(null);

  // Extract user info from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const name = decoded.name || decoded.username || decoded.email || "Anonymous";
        setUsername(name);
      } catch (err) {
        console.error("Token decoding failed:", err);
        setUsername("Anonymous");
      }
    } else {
      setUsername("Anonymous");
    }
  }, []);

  // Listen for incoming messages
  useEffect(() => {
    socket.on("chat message", (msg) => {
      setChat((prev) => [...prev, msg]);
    });

    return () => socket.off("chat message");
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [chat]);

  // Send message
  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const msgData = { sender: username, text: message };
      socket.emit("chat message", msgData);
      setMessage("");
    }
  };

  return (
    <div style={styles.chatContainer}>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>Live Chat</h3>
      <div style={styles.chatBox} ref={chatBoxRef}>
        {chat.map((msg, idx) => {
          const isCurrentUser = msg.sender === username;
          return (
            <div
              key={idx}
              style={{
                ...styles.messageWrapper,
                justifyContent: isCurrentUser ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.messageBubble,
                  backgroundColor: isCurrentUser ? "#d2f8d2" : "#f0f0f0",
                  borderTopRightRadius: isCurrentUser ? "0" : "16px",
                  borderTopLeftRadius: isCurrentUser ? "16px" : "0",
                }}
              >
                <div
                  style={{
                    ...styles.sender,
                    textAlign: isCurrentUser ? "right" : "left",
                  }}
                >
                  {msg.sender}
                </div>
                <div>{msg.text}</div>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={sendMessage} style={styles.inputForm}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message"
          style={styles.input}
        />
        <button type="submit" style={styles.sendBtn}>Send</button>
      </form>
    </div>
  );
};

const styles = {
  chatContainer: {
    border: "1px solid #ccc",
    padding: "10px",
    width: "300px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
  },
  chatBox: {
    height: "250px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    padding: "4px",
    marginBottom: "10px",
  },
  messageWrapper: {
    display: "flex",
  },
  messageBubble: {
    maxWidth: "70%",
    padding: "10px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  sender: {
    fontSize: "12px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "4px",
  },
  inputForm: {
    display: "flex",
  },
  input: {
    flex: 1,
    padding: "6px 8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  sendBtn: {
    padding: "6px 12px",
    marginLeft: "4px",
    border: "none",
    borderRadius: "4px",
    backgroundColor: "#4caf50",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Chat;
