import React, { useEffect, useState } from "react";
import AddKnowledgeModal from "../admin/AddKnowledgeModal";
import EditKnowledgeModal from "../admin/EditKnowledgeModal";

export default function KnowledgeView() {
  const [knowledge, setKnowledge] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    loadKnowledge();
  }, []);

  const loadKnowledge = async () => {
    const res = await fetch("http://localhost:4000/api/admin/knowledge", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });

    const data = await res.json();
    setKnowledge(data);
  };

  const deleteKnowledge = async (id) => {
    if (!window.confirm("Delete this entry?")) return;

    await fetch(`http://localhost:4000/api/admin/knowledge/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });

    loadKnowledge();
  };

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Knowledge Base</h1>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          onClick={() => setShowAdd(true)}
        >
          + Add Knowledge
        </button>
      </div>

      <table className="min-w-full bg-white rounded-xl shadow">
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-3 text-left">Question</th>
            <th className="p-3 text-left">Answer</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {knowledge.map(k => (
            <tr key={k._id} className="border-b hover:bg-gray-50">
              <td className="p-3">{k.question}</td>
              <td className="p-3">{k.answer}</td>
              <td className="p-3 flex gap-2">
                <button
                  onClick={() => setEditItem(k)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteKnowledge(k._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Modal */}
      {showAdd && <AddKnowledgeModal onClose={() => { setShowAdd(false); loadKnowledge(); }} />}

      {/* Edit Modal */}
      {editItem && <EditKnowledgeModal item={editItem} onClose={() => { setEditItem(null); loadKnowledge(); }} />}
    </div>
  );
}
