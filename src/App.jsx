import React, { useState } from "react";
import "./App.css";
import { io } from "socket.io-client";
import { useEffect } from "react";

const App = () => {
  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState([
    {
      id: 1,
      text: "Hello! How can I assist you today?",
      sender: "bot",
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      // Add user's message
      const newConversation = [
        ...conversation,
        { sender: "user", text: message },
      ];
      setConversation(newConversation);
      setMessage("");

      // Emit message to server
      socket.emit("ai-message", message);
      setMessage("");
    }
  };

  useEffect(() => {
    let socketInstance = io("https://aichatbotbackend-9v43.onrender.com/");
    setSocket(socketInstance);

    socketInstance.on("ai-message-response", (response) => {
      setConversation((prev) => [...prev, { sender: "bot", text: response }]);
    });
  }, []);

  return (
    <div className="chat-container">
      <div className="chat-header">AI Chatbot</div>

      <div className="chat-history">
        {conversation.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${
              msg.sender === "user" ? "user-message" : "bot-message"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="send-button" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
};

export default App;
