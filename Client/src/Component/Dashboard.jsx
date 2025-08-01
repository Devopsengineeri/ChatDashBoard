import React from "react";

import { useState } from "react";

function Dashboard() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const handleSend = () => {
    if (message.trim() !== "") {
      setChat([
        ...chat,
        { text: message, time: new Date().toLocaleTimeString() },
      ]);
      setMessage("");
    }
  };

  return (
    <div className="p-6 max-w-lg w-full bg-white shadow-lg rounded-lg mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Chat Dashboard</h2>

      {/* Chat Display */}
      <div className="border p-4 mb-4 h-64 overflow-y-auto bg-gray-50 rounded">
        {chat.length > 0 ? (
          chat.map((msg, index) => (
            <div
              key={index}
              className="p-2 bg-blue-100 rounded mb-2 text-right"
            >
              <p className="text-sm">{msg.text}</p>
              <span className="text-xs text-gray-500">{msg.time}</span>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No messages yet...</p>
        )}
      </div>

      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:border-blue-500 mb-2"
      />

      <button
        onClick={handleSend}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Send
      </button>
    </div>
  );
}

export default Dashboard;
