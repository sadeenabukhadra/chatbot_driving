"use client";

import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Page() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { role: "user", content: message }];
    setChat(newChat);
    setMessage("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newChat }),
    });

    const data = await res.json();

    setChat([...newChat, { role: "assistant", content: data.reply }]);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-800 to-black p-4">

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="px-8 py-4 rounded-full bg-white/10 text-white"
        >
          Ask Driving Assistant
        </button>
      )}

      {open && (
        <div className="w-full max-w-md h-[600px] bg-white/10 rounded-3xl flex flex-col">

          <div className="p-4 text-white text-center font-bold">
            Driving AI Assistant
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            {chat.map((m, i) => (
              <div key={i} className="text-white">
                {m.content}
              </div>
            ))}
          </div>

          <div className="p-3 flex gap-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 p-2"
            />

            <button onClick={sendMessage}>Send</button>
          </div>

        </div>
      )}

    </div>
  );
}