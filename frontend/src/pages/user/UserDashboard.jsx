import React, { useEffect, useState } from "react";
import FloatingChatbot from "../../components/FloatingChatbot";
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";

export default function UserDashboard() {
  const [tickets, setTickets] = useState([]);
  const [user, setUser] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem("name");
    if (name) setUser(name);

    fetch("http://localhost:4000/api/user/tickets", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTickets(data))
      .catch((err) => console.log(err));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* TOP NAVBAR */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center border-b border-slate-200">
        <h1 className="text-xl font-bold text-slate-800">User Dashboard</h1>

        <div className="flex items-center gap-4">
          <span className="text-slate-700 font-medium">
            Hi, {user || "User"} 👋
          </span>

          <button
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl 
                       hover:bg-red-600 transition-all shadow-sm"
            onClick={handleLogout}
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">
          My Support Tickets
        </h2>

        {/* If no tickets */}
        {tickets.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow text-center text-slate-600">
            You haven't created any tickets yet.
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
            <table className="min-w-full">
              
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3 text-left">Ticket ID</th>
                  <th className="p-3 text-left">Question</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Assigned To</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((t) => (
                  <tr
                    key={t._id}
                    className="border-b hover:bg-slate-50 transition"
                  >
                    <td className="p-3 font-medium text-slate-700">
                      {t.ticket_id}
                    </td>

                    <td className="p-3 text-slate-700 max-w-lg">
                      {t.question || "No question text"}
                    </td>

                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          t.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : t.status === "resolved"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>

                    <td className="p-3 text-slate-700">
                      {t.assigned_employee
                        ? t.assigned_employee.name
                        : "Not Assigned"}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      <FloatingChatbot />
    </div>
  );
}
