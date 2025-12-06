// 
import { LayoutDashboard, Ticket, Users, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminSidebar({ currentView, setCurrentView }) {
  const navigate = useNavigate();

  const MenuBtn = ({ id, icon, label }) => (
    <button
      onClick={() => {
        if (id === "logout") {
          // clear session
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("user");

          // redirect home
          navigate("/");

          return;
        }

        setCurrentView(id);
      }}
      className={`w-full text-left flex items-center gap-3 p-3 rounded-lg transition ${
        currentView === id ? "bg-blue-800" : "hover:bg-blue-800"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <aside className="w-64 min-h-screen bg-blue-900 text-white p-6 shadow-xl">
      <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>

      <nav className="flex flex-col gap-4">
        <MenuBtn id="dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
        <MenuBtn id="employees" icon={<Users size={20} />} label="Employees" />
        <MenuBtn id="tickets" icon={<Ticket size={20} />} label="Tickets" />
        <MenuBtn id="logout" icon={<LogOut size={20} />} label="Logout" />
      </nav>
    </aside>
  );
}
