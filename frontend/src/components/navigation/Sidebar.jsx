
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = ({ closeSidebar }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    closeSidebar?.();
    navigate("/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-3 transition ${
      isActive
        ? "border-l-4 border-white bg-amber-500 font-semibold text-white"
        : "hover:bg-slate-800"
    }`;

  const handleNavigation = () => closeSidebar?.();

  return (
    <div className="flex h-full w-full flex-col bg-slate-900 p-5 text-white sm:p-6">
      <h2 className="mb-8 text-2xl font-bold">☀️ ArkaAI</h2>

      <nav className="flex-1 space-y-3">
        <NavLink onClick={handleNavigation} to="/dashboard" className={linkClass}>🏠 Dashboard</NavLink>
        <NavLink onClick={handleNavigation} to="/weather" className={linkClass}>🌦️ Weather</NavLink>
        <NavLink onClick={handleNavigation} to="/forecast" className={linkClass}>📈 Forecast</NavLink>
        <NavLink onClick={handleNavigation} to="/recommendations" className={linkClass}>🤖 Recommendations</NavLink>
        <NavLink onClick={handleNavigation} to="/analytics" className={linkClass}>📊 Analytics</NavLink>
        <NavLink onClick={handleNavigation} to="/history" className={linkClass}>📜 History</NavLink>
        <NavLink onClick={handleNavigation} to="/settings" className={linkClass}>⚙️ Settings</NavLink>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-6 w-full rounded-lg bg-amber-500 py-3 font-semibold text-white transition hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-300"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
