import React, { useEffect, useState } from "react";

export default function TicketsView() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/tickets")
      .then(res => res.json())
      .then(data => setTickets(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Support Tickets</h1>

      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-3 text-left">Ticket ID</th>
            <th className="p-3 text-left">User ID</th>
            <th className="p-3 text-left">Question</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Assigned To</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map(t => (
            <tr key={t._id} className="border-b hover:bg-gray-50">
              <td className="p-3 font-mono">{t.ticket_id}</td>

              {/* ✅ USER ID */}
              <td className="p-3 text-sm text-gray-700">
                {t.user_id || "Guest"}
              </td>

              {/* ✅ QUESTION */}
              <td className="p-3 max-w-md break-words">
                {t.question}
              </td>

              <td className="p-3 capitalize">{t.status}</td>

              <td className="p-3">
                {t.assigned_employee?.name || "Not Assigned"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
