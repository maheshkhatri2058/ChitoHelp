import React, { useEffect, useState } from "react";

export default function EmployeesView() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/employees")
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Employees</h1>

      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Tickets</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp._id} className="border-b hover:bg-gray-50">
              <td className="p-3">{emp.name}</td>
              <td className="p-3">{emp.role}</td>
              <td className="p-3">{emp.email}</td>
              <td className="p-3">{emp.status}</td>
              <td className="p-3">{emp.assigned_tickets}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
