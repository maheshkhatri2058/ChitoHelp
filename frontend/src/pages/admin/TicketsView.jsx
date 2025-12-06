import React, { useEffect, useState } from "react";

export default function TicketsView() {
  const [tickets, setTickets] = useState([]);
  const [employees, setEmployees] = useState([]);

  // Fetch all tickets
  useEffect(() => {
    fetch("http://localhost:4000/api/tickets")
      .then(res => res.json())
      .then(data => setTickets(data))
      .catch(err => console.log(err));
  }, []);

  // Fetch all employees (from users collection where role = employee)
  useEffect(() => {
    fetch("http://localhost:4000/api/employees")
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.log(err));
  }, []);

  // Assign ticket to employee
  const assignTicket = async (ticketId, employeeId) => {
    if (!employeeId) return;

    const res = await fetch(`http://localhost:4000/api/tickets/${ticketId}/assign`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employeeId })
    });

    const updated = await res.json();

    // Update table instantly
    setTickets(prev =>
      prev.map(t => (t._id === updated._id ? updated : t))
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tickets</h1>

      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-3 text-left">Ticket ID</th>
            <th className="p-3 text-left">User ID</th>
            <th className="p-3 text-left">Question</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Assigned To</th>
            <th className="p-3 text-left">Assign</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map(t => (
            <tr key={t._id} className="border-b hover:bg-gray-50">
              
              {/* Ticket ID */}
              <td className="p-3">{t.ticket_id}</td>

              {/* User who asked */}
              <td className="p-3">{t.user_id}</td>

              {/* Question text */}
              <td className="p-3">{t.question || "No text"}</td>

              {/* Ticket Status */}
              <td className="p-3 capitalize">{t.status}</td>

              {/* Assigned Employee */}
              <td className="p-3">
                {t.assigned_employee
                  ? t.assigned_employee.name
                  : "Not Assigned"}
              </td>

              {/* Assign Dropdown */}
              <td className="p-3">
                <select
                  onChange={(e) => assignTicket(t._id, e.target.value)}
                  className="border p-2 rounded"
                  defaultValue={t.assigned_employee?._id || ""}
                >
                  <option value="">Assign</option>
                  {employees.map(emp => (
                    <option key={emp._id} value={emp._id}>
                      {emp.name}
                    </option>
                  ))}
                </select>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
