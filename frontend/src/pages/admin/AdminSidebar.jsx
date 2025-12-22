import { LayoutDashboard, Ticket, Users, LogOut,Book } from "lucide-react";

export default function AdminSidebar({ currentView, setCurrentView }) {
  const MenuBtn = ({ id, icon, label }) => (
    <button
      onClick={() => setCurrentView(id)}
      className={`w-full text-left flex items-center gap-3 p-3 rounded-lg transition ${
        currentView === id ? "bg-blue-800" : "hover:bg-blue-800"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <aside className="w-64 min-h-screen bg-blue-900 text-white p-6 shadow-xl">
      <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>

      <nav className="flex flex-col gap-4">
        <MenuBtn id="dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
        <MenuBtn id="employees" icon={<Users size={20} />} label="Employees" />
        <MenuBtn id="tickets" icon={<Ticket size={20} />} label="Tickets" />
        <MenuBtn id="knowledge" icon={<Book size={20} />} label="Knowledge Base" />

        <button
          onClick={logout}
          className="flex items-center gap-3 p-3 rounded-lg bg-red-700 hover:bg-red-800"
        >
          <LogOut size={20} /> Logout
        </button>
      </nav>
    </aside>
  );
}
