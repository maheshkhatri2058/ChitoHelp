import { useState } from "react";
import ChatWindow from "./ChatWindow";

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat Button */}
      <button 
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        💬
      </button>

      {open && (
        <div className="fixed bottom-20 right-6 w-80 h-96 bg-white shadow-xl rounded-xl overflow-hidden z-50">
          <ChatWindow onClose={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}
