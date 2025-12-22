import React, { useState } from "react";

export default function AddKnowledgeModal({ onClose }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const save = async () => {
    await fetch("http://localhost:4000/api/admin/knowledge", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({ question, answer })
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-96 shadow-xl">
        <h2 className="text-xl font-bold mb-4">Add Knowledge</h2>

        <input
          className="w-full border p-2 rounded mb-3"
          placeholder="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <textarea
          className="w-full border p-2 rounded mb-3"
          placeholder="Answer"
          rows={4}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button className="px-3 py-1 bg-gray-400 text-white rounded" onClick={onClose}>
            Cancel
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={save}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
