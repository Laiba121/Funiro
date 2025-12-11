import React, { useState, useEffect } from "react";
import Message from "./Message";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000";

export default function Chat() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [messageText, setMessageText] = useState("");
  const [isChatting, setIsChatting] = useState(false);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.on("chatHistory", (msgs) => setMessages(msgs));
    newSocket.on("message", (msg) => setMessages((prev) => [...prev, msg]));

    return () => newSocket.disconnect();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && username.trim()) setIsChatting(true);
  };

  const sendMessage = () => {
    if (!messageText.trim()) return;
    const newMsg = { username, text: messageText };
    socket.emit("sendMessage", newMsg);
    setMessageText("");
  };

  return (
    <div className="max-w-xl mx-auto m-10 p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
       Real-Time Chat
      </h2>

      {!isChatting ? (
        <div className="text-center">
          <input
            type="text"
            placeholder="Enter your full name..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-4/5 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="mt-3 text-gray-500 text-sm">
            Press <b>Enter</b> to start chatting
          </p>
        </div>
      ) : (
        <>
          {/* Message List */}
          <div className="border border-gray-300 rounded-lg p-3 h-80 overflow-y-auto mb-3 bg-gray-50">
            {messages.length === 0 ? (
              <p className="text-center text-gray-400 mt-20">
                No messages yet — start chatting!
              </p>
            ) : (
              messages.map((msg, index) => (
                <Message
                  key={index}
                  username={msg.username}
                  text={msg.text}
                  currentUser={username}
                />
              ))
            )}
          </div>

          {/* Input Box */}
          <div className="flex gap-3">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button
              onClick={sendMessage}
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition-all"
            >
              Send
            </button>
          </div>
        </>
      )}
    </div>
  );
}
