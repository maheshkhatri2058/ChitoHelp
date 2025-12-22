import React, { useState, useEffect } from "react";
import AdminSidebar from "./AdminSidebar";
import EmployeesView from "./Employeesview";
import TicketsView from "./TicketsView";
import KnowledgeView from "./KnowledgeView";

export default function AdminDashboard() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [stats, setStats] = useState({
    users: 0,
    employees: 0,
    tickets: 0,
    openTickets: 0
  });
useEffect(() => {
  fetch("http://localhost:4000/api/admin/stats", {
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`
    }
  })
    .then(res => res.json())
    .then(data => setStats(data))
    .catch(err => console.log(err));
}, []);



  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar currentView={currentView} setCurrentView={setCurrentView} />

      <main className="flex-1 p-8">

        {/* DASHBOARD UI INSIDE SAME FILE */}
        {currentView === "dashboard" && (
          <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <div className="grid grid-cols-4 gap-6">
              <StatCard title="Total Users" value={stats.users} color="bg-blue-500" />
              <StatCard title="Employees" value={stats.employees} color="bg-green-500" />
              <StatCard title="Total Tickets" value={stats.tickets} color="bg-yellow-500" />
              <StatCard title="Open Tickets" value={stats.openTickets} color="bg-red-500" />
            </div>
          </div>
        )}

        {currentView === "employees" && <EmployeesView />}
        {currentView === "tickets" && <TicketsView />}
        {currentView === "knowledge" && <KnowledgeView />}

      </main>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div className={`${color} text-white p-6 rounded-lg shadow-lg`}>
      <h2 className="text-lg">{title}</h2>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
