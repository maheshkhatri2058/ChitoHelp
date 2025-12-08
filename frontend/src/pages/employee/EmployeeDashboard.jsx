import React, { useEffect, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function EmployeeDashboard() {
  const [tickets, setTickets] = useState([]);
  const [employeeName, setEmployeeName] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Fetching the ticket assigned to particular employee
  useEffect(() => {
    const name = localStorage.getItem("name");
    if (name) setEmployeeName(name);

    fetch("http://localhost:4000/api/employee/tickets", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTickets(data))
      .catch((err) => console.log(err));
  }, []);

  // Update ticket  current assigned ticket status
  const updateStatus = async (ticketId, newStatus) => {
    const res = await fetch(
      `http://localhost:4000/api/employee/tickets/${ticketId}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      }
    );

    const updated = await res.json();

    setTickets((prev) =>
      prev.map((t) => (t._id === updated._id ? updated : t))
    );
  };

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* NAVBAR */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center border-b border-slate-200">
        <h1 className="text-xl font-bold text-slate-800">Employee Dashboard</h1>

        <div className="flex items-center gap-4">
          <span className="text-slate-700 font-medium">
            Welcome, {employeeName || "Employee"} 👋
          </span>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl 
                       hover:bg-red-600 transition-all shadow-sm"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">
          My Assigned Tickets
        </h2>

        {tickets.length === 0 ? (
          <div className="bg-white p-6 rounded-xl text-center shadow text-slate-600">
            You have no assigned tickets yet.
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">

            <table className="min-w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3 text-left">Ticket ID</th>
                  <th className="p-3 text-left">Question</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Update Status</th>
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
                      {t.question}
                    </td>

                    {/* STATUS BADGE */}
                    <td className="p-3 capitalize">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          t.status === "open"
                            ? "bg-yellow-100 text-yellow-700"
                            : t.status === "in_progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {t.status.replace("_", " ")}
                      </span>
                    </td>

                    {/* STATUS UPDATE DROPDOWN */}
                    <td className="p-3">
                      <select
                        className="border border-slate-300 rounded-xl p-2 bg-slate-50 text-slate-700 outline-none 
                                   focus:ring-2 focus:ring-blue-400"
                        value={t.status}
                        onChange={(e) => updateStatus(t._id, e.target.value)}
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}
      </div>
    </div>
  );
}
