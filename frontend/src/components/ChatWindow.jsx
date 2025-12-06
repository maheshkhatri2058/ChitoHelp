import React, { useState, useRef, useEffect } from "react";

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! How can I help you today? 😊" }
  ]);

  const [input, setInput] = useState("");
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message to chat window
    setMessages(prev => [...prev, { from: "user", text: input }]);
    
    const userMsg = input;
    setInput("");

    // Get REAL logged-in MongoDB user ID
    const userId = localStorage.getItem("userId");  // IMPORTANT

    try {
      const res = await fetch("http://localhost:4000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          userId: userId   // Send the REAL Mongo user id
        })
      });

      const data = await res.json();

      // Add bot reply
      setMessages(prev => [...prev, { from: "bot", text: data.answer }]);

      // If a ticket was generated
      if (data.ticket) {
        setMessages(prev => [
          ...prev,
          {
            from: "bot",
            text: `📌 Ticket Created: ${data.ticket.ticket_id}`
          }
        ]);
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { from: "bot", text: "Server error. Please try again." }
      ]);
    }
  };

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="p-3 bg-blue-600 text-white flex justify-between items-center">
        <h2 className="font-bold">Chat Assistant</h2>
        <button onClick={onClose}>✖</button>
      </div>

      {/* Chat Body */}
      <div className="flex-1 overflow-y-auto p-3 bg-gray-50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.from === "user" ? "text-right" : "text-left"}
          >
            <p
              className={`inline-block p-2 my-1 rounded-lg ${
                msg.from === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-black"
              }`}
            >
              {msg.text}
            </p>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      {/* Input Box */}
      <div className="p-3 bg-white flex gap-2 border-t">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 border rounded-lg px-3 py-2"
          placeholder="Type message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </div>

    </div>
  );
}
