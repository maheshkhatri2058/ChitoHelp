import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import EmployeesView from "./EmployeesView";
import TicketsView from "./TicketsView";

export default function AdminDashboard() {
  const [currentView, setCurrentView] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Content */}
      <main className="flex-1 p-6">
        {currentView === "dashboard" && (
          <h1 className="text-3xl font-bold">Welcome to Admin Dashboard</h1>
        )}

        {currentView === "employees" && <EmployeesView />}

        {currentView === "tickets" && <TicketsView />}

        {currentView === "logout" && (
          <div className="text-red-600 text-xl font-semibold">Logging out...</div>
        )}
      </main>
    </div>
  );
}
