import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="h-screen w-64 bg-blue-900 text-white flex flex-col p-6 fixed">
      <h1 className="text-2xl font-bold mb-8">LeaveEase</h1>
      <nav className="flex flex-col gap-4 flex-1">
        <Link to="/dashboard" className="hover:bg-blue-700 px-4 py-2 rounded">
          Dashboard
        </Link>
        {user?.role === "employee" && (
          <>
            <Link to="/apply-leave" className="hover:bg-blue-700 px-4 py-2 rounded">
              Apply Leave
            </Link>
            <Link to="/leave-history" className="hover:bg-blue-700 px-4 py-2 rounded">
              Leave History
            </Link>
          </>
        )}
        {(user?.role === "manager" || user?.role === "admin") && (
          <Link to="/manage-leaves" className="hover:bg-blue-700 px-4 py-2 rounded">
            Manage Leaves
          </Link>
        )}
        {user?.role === "admin" && (
          <Link to="/admin" className="hover:bg-blue-700 px-4 py-2 rounded">
            Admin Panel
          </Link>
        )}
      </nav>
      <div className="mt-auto">
        <p className="text-sm text-blue-300 mb-2">{user?.name}</p>
        <p className="text-xs text-blue-400 mb-4 capitalize">{user?.role}</p>
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;